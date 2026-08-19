import { promises as fs } from "node:fs";
import process from "node:process";

import {
  buildVector,
  collectIndexableFiles,
  cosineSimilarity,
  DEFAULT_INDEX_PATH,
  INDEX_VERSION,
  parseCommonArgs,
  resolveRepoPath,
  tokenize,
} from "./shared.mjs";
import { buildKnowledgeIndex } from "./index.mjs";

const MAX_FUTURE_CLOCK_SKEW_MILLISECONDS = 60_000;
const MAX_VALIDATION_REASONS = 20;

export async function loadPersistedKnowledgeIndex(indexPath = DEFAULT_INDEX_PATH) {
  let indexText;

  try {
    indexText = await fs.readFile(resolveRepoPath(indexPath), "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new Error(`Knowledge index not found at ${indexPath}. Run \`yarn knowledge:index\` first.`);
    }

    throw new Error(`Could not read knowledge index at ${indexPath}: ${formatError(error)}`);
  }

  try {
    return JSON.parse(indexText);
  } catch (error) {
    throw new Error(`Knowledge index at ${indexPath} is not valid JSON: ${formatError(error)}`);
  }
}

export function validateKnowledgeIndexShape(index) {
  const reasons = [];
  let issueCount = 0;
  const addReason = (reason) => {
    issueCount++;

    if (reasons.length < MAX_VALIDATION_REASONS) {
      reasons.push(reason);
    }
  };

  if (!isRecord(index)) {
    return {
      isValid: false,
      reasons: ["index root is not an object"],
    };
  }

  if (!Number.isInteger(index.version) || index.version < 1) {
    addReason("version must be a positive integer");
  }

  if (!isNonEmptyString(index.retrievalModel)) {
    addReason("retrievalModel must be a non-empty string");
  }

  const corpus = index.corpus;
  let indexedFileSet = null;

  if (!isRecord(corpus)) {
    addReason("corpus must be an object");
  } else {
    if (!isNonNegativeInteger(corpus.fileCount)) {
      addReason("corpus.fileCount must be a non-negative integer");
    }

    if (!isNonNegativeInteger(corpus.chunkCount)) {
      addReason("corpus.chunkCount must be a non-negative integer");
    }

    if (!Array.isArray(corpus.files) || corpus.files.some((filePath) => !isNonEmptyString(filePath))) {
      addReason("corpus.files must contain only non-empty strings");
    } else {
      indexedFileSet = new Set(corpus.files);

      if (indexedFileSet.size !== corpus.files.length) {
        addReason("corpus.files contains duplicate paths");
      }

      if (Number.isInteger(corpus.fileCount) && corpus.fileCount !== corpus.files.length) {
        addReason(`corpus.fileCount is ${String(corpus.fileCount)}; actual file count is ${String(corpus.files.length)}`);
      }
    }
  }

  if (!isRecord(index.idf)) {
    addReason("idf must be an object");
  } else {
    for (const [token, value] of Object.entries(index.idf)) {
      if (token.length === 0) {
        addReason("idf contains an empty token");
      }

      if (!isFiniteNonNegativeNumber(value)) {
        addReason(`idf.${token || "<empty>"} must be a finite non-negative number`);
      }
    }
  }

  if (!Array.isArray(index.chunks)) {
    addReason("chunks must be an array");
  } else {
    if (Number.isInteger(corpus?.chunkCount) && corpus.chunkCount !== index.chunks.length) {
      addReason(`corpus.chunkCount is ${String(corpus.chunkCount)}; actual chunk count is ${String(index.chunks.length)}`);
    }

    const chunkIds = new Set();

    index.chunks.forEach((chunk, chunkIndex) => {
      const chunkLabel = `chunks[${String(chunkIndex)}]`;

      if (!isRecord(chunk)) {
        addReason(`${chunkLabel} must be an object`);
        return;
      }

      for (const fieldName of ["id", "sourcePath", "heading", "authorityLevel", "sourceType"]) {
        if (!isNonEmptyString(chunk[fieldName])) {
          addReason(`${chunkLabel}.${fieldName} must be a non-empty string`);
        }
      }

      if (typeof chunk.content !== "string") {
        addReason(`${chunkLabel}.content must be a string`);
      }

      if (!isPositiveInteger(chunk.startLine)) {
        addReason(`${chunkLabel}.startLine must be a positive integer`);
      }

      if (!isPositiveInteger(chunk.endLine) || (isPositiveInteger(chunk.startLine) && chunk.endLine < chunk.startLine)) {
        addReason(`${chunkLabel}.endLine must be a positive integer at or after startLine`);
      }

      if (!isNonNegativeInteger(chunk.tokenCount)) {
        addReason(`${chunkLabel}.tokenCount must be a non-negative integer`);
      }

      if (isNonEmptyString(chunk.id)) {
        if (chunkIds.has(chunk.id)) {
          addReason(`${chunkLabel}.id duplicates ${chunk.id}`);
        }

        chunkIds.add(chunk.id);
      }

      if (indexedFileSet != null && isNonEmptyString(chunk.sourcePath) && !indexedFileSet.has(chunk.sourcePath)) {
        addReason(`${chunkLabel}.sourcePath is not present in corpus.files`);
      }

      if (!isRecord(chunk.vector)) {
        addReason(`${chunkLabel}.vector must be an object`);
      } else {
        for (const [token, value] of Object.entries(chunk.vector)) {
          if (token.length === 0) {
            addReason(`${chunkLabel}.vector contains an empty token`);
          }

          if (!isFiniteNonNegativeNumber(value)) {
            addReason(`${chunkLabel}.vector.${token || "<empty>"} must be a finite non-negative number`);
          }

          if (isRecord(index.idf) && !Object.hasOwn(index.idf, token)) {
            addReason(`${chunkLabel}.vector.${token || "<empty>"} is missing from idf`);
          }
        }
      }
    });
  }

  if (issueCount > reasons.length) {
    reasons.push(`${String(issueCount - reasons.length)} additional validation issue(s) omitted`);
  }

  return {
    isValid: issueCount === 0,
    reasons,
  };
}

export async function inspectKnowledgeIndexFreshness(index) {
  const validation = validateKnowledgeIndexShape(index);

  if (!validation.isValid) {
    return {
      isFresh: false,
      isValid: false,
      reasons: validation.reasons,
    };
  }

  const reasons = [];

  if (index.version !== INDEX_VERSION) {
    reasons.push(`index version is ${String(index.version)}; expected ${String(INDEX_VERSION)}`);
  }

  const indexedFiles = index.corpus.files;
  const currentFiles = await collectIndexableFiles();
  const indexedFileSet = new Set(indexedFiles);
  const currentFileSet = new Set(currentFiles);
  const addedFiles = currentFiles.filter((filePath) => !indexedFileSet.has(filePath));
  const removedFiles = indexedFiles.filter((filePath) => !currentFileSet.has(filePath));

  if (addedFiles.length > 0 || removedFiles.length > 0) {
    reasons.push(formatCorpusChange(addedFiles, removedFiles));
  }

  const generatedAtMilliseconds = typeof index.generatedAt === "string" ? Date.parse(index.generatedAt) : Number.NaN;

  if (!Number.isFinite(generatedAtMilliseconds)) {
    reasons.push("generatedAt is missing or invalid");
  } else if (generatedAtMilliseconds > Date.now() + MAX_FUTURE_CLOCK_SKEW_MILLISECONDS) {
    reasons.push("generatedAt is unexpectedly far in the future");
  } else {
    const sourceStates = await Promise.all(
      currentFiles.map(async (filePath) => {
        try {
          const fileStat = await fs.stat(resolveRepoPath(filePath));

          return {
            filePath,
            isNewer: fileStat.mtimeMs > generatedAtMilliseconds,
          };
        } catch (error) {
          return {
            error: `could not stat ${filePath}: ${formatError(error)}`,
            filePath,
            isNewer: false,
          };
        }
      }),
    );
    const modifiedFiles = sourceStates.filter((sourceState) => sourceState.isNewer).map((sourceState) => sourceState.filePath);
    const statErrors = sourceStates.flatMap((sourceState) => (sourceState.error ? [sourceState.error] : []));

    reasons.push(...statErrors);

    if (modifiedFiles.length > 0) {
      reasons.push(`source files are newer than the index: ${summarizePaths(modifiedFiles)}`);
    }
  }

  return {
    isFresh: reasons.length === 0,
    isValid: true,
    reasons,
  };
}

export async function requireFreshPersistedKnowledgeIndex(indexPath = DEFAULT_INDEX_PATH) {
  const index = await loadPersistedKnowledgeIndex(indexPath);
  const freshness = await inspectKnowledgeIndexFreshness(index);

  if (!freshness.isFresh) {
    const condition = freshness.isValid ? "stale" : "invalid";

    throw new Error(`Knowledge index at ${indexPath} is ${condition}: ${freshness.reasons.join("; ")}. Run \`yarn knowledge:index\` first.`);
  }

  return index;
}

async function loadOrBuildIndex(indexPath) {
  try {
    const index = await loadPersistedKnowledgeIndex(indexPath);
    const freshness = await inspectKnowledgeIndexFreshness(index);

    if (freshness.isFresh) {
      return index;
    }

    const condition = freshness.isValid ? "stale" : "invalid";

    console.error(`Knowledge index at ${indexPath} is ${condition}: ${freshness.reasons.join("; ")}. Building an in-memory index for this search.`);
  } catch (error) {
    console.error(`${formatError(error)} Building an in-memory index for this search.`);
  }

  return buildKnowledgeIndex();
}

function formatCorpusChange(addedFiles, removedFiles) {
  const changes = [];

  if (addedFiles.length > 0) {
    changes.push(`added ${summarizePaths(addedFiles)}`);
  }

  if (removedFiles.length > 0) {
    changes.push(`removed ${summarizePaths(removedFiles)}`);
  }

  return `corpus file set changed (${changes.join("; ")})`;
}

function summarizePaths(filePaths) {
  const displayedPaths = filePaths.slice(0, 5);
  const remainingCount = filePaths.length - displayedPaths.length;

  return `${displayedPaths.join(", ")}${remainingCount > 0 ? `, +${String(remainingCount)} more` : ""}`;
}

function formatError(error) {
  return error instanceof Error ? error.message : String(error);
}

function isRecord(value) {
  return value != null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.length > 0;
}

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

function isFiniteNonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

export async function searchKnowledgeIndex(query, options = {}) {
  const indexPath = options.indexPath ?? DEFAULT_INDEX_PATH;
  const limit = options.limit ?? 8;
  const index = options.index ?? (await loadOrBuildIndex(indexPath));
  const validation = validateKnowledgeIndexShape(index);

  if (!validation.isValid) {
    throw new Error(`Knowledge index supplied to search is invalid: ${validation.reasons.join("; ")}`);
  }

  const queryTokens = tokenize(query);
  const queryVector = buildVector(queryTokens, index.idf);

  const results = index.chunks
    .map((chunk) => ({
      chunk,
      score: cosineSimilarity(queryVector, chunk.vector),
    }))
    .filter((result) => result.score > 0)
    .sort((currentResult, nextResult) => nextResult.score - currentResult.score)
    .slice(0, limit);

  return {
    query,
    retrievalModel: index.retrievalModel,
    generatedAt: index.generatedAt,
    results,
  };
}

function printResults(searchResult) {
  if (searchResult.results.length === 0) {
    console.log("No matching chunks found.");
    return;
  }

  for (const [resultIndex, result] of searchResult.results.entries()) {
    const { chunk, score } = result;
    const excerpt = chunk.content.replace(/\s+/g, " ").slice(0, 280);

    console.log(`${String(resultIndex + 1)}. ${chunk.sourcePath}:${String(chunk.startLine)} (${score.toFixed(4)})`);
    console.log(`   ${chunk.heading}`);
    console.log(`   authority=${chunk.authorityLevel}; type=${chunk.sourceType}; model=${searchResult.retrievalModel}`);
    console.log(`   ${excerpt}${chunk.content.length > 280 ? "..." : ""}`);
  }
}

async function main() {
  const args = parseCommonArgs(process.argv.slice(2));
  const query = args.queryParts.join(" ").trim();

  if (query.length === 0) {
    console.error('Usage: yarn knowledge:search -- "query" [--limit 8] [--index .ai/project-knowledge/index.json]');
    process.exitCode = 1;
    return;
  }

  const searchResult = await searchKnowledgeIndex(query, {
    indexPath: args.indexPath,
    limit: args.limit,
  });

  printResults(searchResult);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
