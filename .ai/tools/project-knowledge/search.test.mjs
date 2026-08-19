import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { collectIndexableFiles, INDEX_VERSION } from "./shared.mjs";
import { requireFreshPersistedKnowledgeIndex, searchKnowledgeIndex, validateKnowledgeIndexShape } from "./search.mjs";

function createMinimalIndex() {
  return {
    version: INDEX_VERSION,
    generatedAt: new Date().toISOString(),
    retrievalModel: "local-tfidf-cosine",
    embeddingProvider: "none",
    corpus: {
      fileCount: 1,
      chunkCount: 1,
      files: ["AGENTS.md"],
    },
    idf: {
      polite: 1,
    },
    chunks: [
      {
        id: "agents-document-1",
        sourcePath: "AGENTS.md",
        heading: "Document",
        startLine: 1,
        endLine: 1,
        content: "Polite",
        authorityLevel: "instruction",
        sourceType: "project-instruction",
        tokenCount: 1,
        vector: {
          polite: 1,
        },
      },
    ],
  };
}

test("index shape validation rejects missing vectors and non-finite weights", () => {
  const missingVectorIndex = createMinimalIndex();
  delete missingVectorIndex.chunks[0].vector;

  const missingVectorValidation = validateKnowledgeIndexShape(missingVectorIndex);

  assert.equal(missingVectorValidation.isValid, false);
  assert.match(missingVectorValidation.reasons.join("; "), /chunks\[0\]\.vector must be an object/);

  const nonFiniteIndex = createMinimalIndex();
  nonFiniteIndex.idf.polite = Number.POSITIVE_INFINITY;
  nonFiniteIndex.chunks[0].vector.polite = Number.NaN;

  const nonFiniteValidation = validateKnowledgeIndexShape(nonFiniteIndex);

  assert.equal(nonFiniteValidation.isValid, false);
  assert.match(nonFiniteValidation.reasons.join("; "), /idf\.polite must be a finite non-negative number/);
  assert.match(nonFiniteValidation.reasons.join("; "), /vector\.polite must be a finite non-negative number/);
});

test("invalid persisted index rebuilds for search and fails cleanly for evaluation", async (context) => {
  const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), "polite-knowledge-test-"));
  const indexPath = path.join(temporaryDirectory, "invalid-index.json");

  context.after(async () => {
    await fs.rm(temporaryDirectory, { force: true, recursive: true });
  });

  const files = await collectIndexableFiles();
  const invalidIndex = createMinimalIndex();
  invalidIndex.generatedAt = new Date(Date.now() + 3_600_000).toISOString();
  invalidIndex.corpus.files = files;
  invalidIndex.corpus.fileCount = files.length;
  delete invalidIndex.chunks[0].vector;

  await fs.writeFile(indexPath, `${JSON.stringify(invalidIndex)}\n`, "utf8");

  await assert.rejects(
    requireFreshPersistedKnowledgeIndex(indexPath),
    /Knowledge index .* is invalid: chunks\[0\]\.vector must be an object.*Run `yarn knowledge:index` first/,
  );

  const warnings = [];
  const originalConsoleError = console.error;

  try {
    console.error = (...values) => warnings.push(values.join(" "));

    const searchResult = await searchKnowledgeIndex("Vercel production workflow", {
      indexPath,
      limit: 1,
    });

    assert.equal(searchResult.retrievalModel, "local-tfidf-cosine");
    assert.equal(searchResult.results.length, 1);
  } finally {
    console.error = originalConsoleError;
  }

  assert.match(warnings.join("\n"), /is invalid: chunks\[0\]\.vector must be an object/);
  assert.match(warnings.join("\n"), /Building an in-memory index for this search/);
});
