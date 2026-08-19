"use client";

import { useState } from "react";

import { type TLocale, isSupportedLocale, useTranslation } from "@shared/core/i18n";
import { Select } from "@shared/ui";

import { MOCK_CLEAR_NOTICE, type TClearChecklistStepId, toggleClearChecklistStep } from "../model/clear-demo";

const LANGUAGE_SELECT_ID = "clear-interface-language";
const LANGUAGE_OPTIONS: readonly { labelKey: "shared.i18n.locale-option-en" | "shared.i18n.locale-option-uk"; locale: TLocale }[] = [
  { labelKey: "shared.i18n.locale-option-uk", locale: "uk" },
  { labelKey: "shared.i18n.locale-option-en", locale: "en" },
];

export const ClearDemo = ((): React.ReactElement => {
  const { locale, setLocale, t } = useTranslation();
  const [completedStepIds, setCompletedStepIds] = useState<readonly TClearChecklistStepId[]>([]);

  const handleLocaleChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const nextLocale = event.target.value;

    if (isSupportedLocale(nextLocale)) {
      setLocale(nextLocale);
    }
  };

  const handleChecklistChange = (stepId: TClearChecklistStepId): void => {
    setCompletedStepIds((currentStepIds) => toggleClearChecklistStep(currentStepIds, stepId));
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-5 text-slate-950 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-slate-50 shadow-2xl shadow-black/30">
        <header className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 px-5 pb-10 pt-5 text-white sm:px-10 sm:pb-14 sm:pt-8">
          <div aria-hidden="true" className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-cyan-300/20 blur-2xl" />

          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
                {t("widgets.clear-demo.concept-badge")}
              </span>
              <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-amber-950">{t("widgets.clear-demo.fictional-badge")}</span>
            </div>

            <label className="flex flex-col gap-1 text-xs font-medium text-indigo-100" htmlFor={LANGUAGE_SELECT_ID}>
              {t("shared.i18n.language-label")}
              <Select
                className="border-white/25 bg-white/95 text-slate-900 focus:ring-white"
                id={LANGUAGE_SELECT_ID}
                onChange={handleLocaleChange}
                value={locale}>
                {LANGUAGE_OPTIONS.map((languageOption) => (
                  <option key={languageOption.locale} value={languageOption.locale}>
                    {t(languageOption.labelKey)}
                  </option>
                ))}
              </Select>
            </label>
          </div>

          <div className="relative mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">{t("widgets.clear-demo.product-name")}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{t("widgets.clear-demo.page-title")}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-50 sm:text-lg">{t("widgets.clear-demo.page-description")}</p>
          </div>

          <div
            className="relative mt-7 flex gap-3 rounded-2xl border border-white/20 bg-slate-950/25 p-4 text-sm leading-6 text-white backdrop-blur-sm"
            role="note">
            <span aria-hidden="true" className="mt-0.5 text-lg">
              ◌
            </span>
            <p>{t("widgets.clear-demo.privacy-note")}</p>
          </div>
        </header>

        <div className="grid gap-6 px-4 py-6 sm:px-8 sm:py-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          <section aria-labelledby="clear-source-heading" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">{t("widgets.clear-demo.source.eyebrow")}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-950" id="clear-source-heading">
                  {t("widgets.clear-demo.source.title")}
                </h2>
              </div>
              <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{MOCK_CLEAR_NOTICE.languageCode}</span>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-rose-700" lang="sk">
                {MOCK_CLEAR_NOTICE.watermark}
              </p>
              <p className="mt-3 font-semibold text-slate-900" lang="sk">
                {MOCK_CLEAR_NOTICE.sender}
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-700" lang="sk">
                {MOCK_CLEAR_NOTICE.sourceLines.map((sourceLine, sourceLineIndex) => (
                  <li className="grid grid-cols-[1.75rem_1fr] gap-2" key={sourceLine}>
                    <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                      {sourceLineIndex + 1}
                    </span>
                    <span>{sourceLine}</span>
                  </li>
                ))}
              </ol>
            </div>

            <details className="group mt-5 rounded-2xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer list-none font-semibold text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
                <span className="flex items-center justify-between gap-3">
                  {t("widgets.clear-demo.source.trace-title")}
                  <span aria-hidden="true" className="text-violet-600 transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t("widgets.clear-demo.source.trace-description")}</p>
            </details>
          </section>

          <div className="space-y-6">
            <section aria-labelledby="clear-summary-heading" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">{t("widgets.clear-demo.summary.eyebrow")}</p>
              <h2 className="mt-2 text-xl font-bold text-slate-950" id="clear-summary-heading">
                {t("widgets.clear-demo.summary.title")}
              </h2>
              <p className="mt-3 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">{t("widgets.clear-demo.summary.explanation")}</p>

              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                {MOCK_CLEAR_NOTICE.fields.map((field) => (
                  <div className="rounded-2xl border border-slate-200 p-4" key={field.id}>
                    <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{t(field.labelKey)}</dt>
                    <dd className="mt-1 text-base font-bold text-slate-950">{t(field.valueKey)}</dd>
                    <dd className="mt-2 text-xs leading-5 text-slate-500">
                      <span className="font-semibold text-violet-700">{t("widgets.clear-demo.fields.source-label")}: </span>
                      <q lang="sk">{field.sourceFragment}</q>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="clear-actions-heading" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-700">{t("widgets.clear-demo.actions.eyebrow")}</p>
                  <h2 className="mt-2 text-xl font-bold text-slate-950" id="clear-actions-heading">
                    {t("widgets.clear-demo.actions.title")}
                  </h2>
                </div>
                <p aria-live="polite" className="shrink-0 text-sm font-bold text-sky-700">
                  {completedStepIds.length}/{MOCK_CLEAR_NOTICE.checklist.length} {t("widgets.clear-demo.checklist.progress-label")}
                </p>
              </div>

              <fieldset className="mt-5 space-y-2">
                <legend className="sr-only">{t("widgets.clear-demo.checklist.legend")}</legend>
                {MOCK_CLEAR_NOTICE.checklist.map((step) => {
                  const isCompleted = completedStepIds.includes(step.id);

                  return (
                    <label
                      className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-3 text-sm leading-6 transition hover:border-sky-300 hover:bg-sky-50/50"
                      key={step.id}>
                      <input
                        checked={isCompleted}
                        className="mt-1 h-5 w-5 rounded border-slate-300 accent-sky-600 focus:ring-2 focus:ring-sky-500"
                        onChange={() => handleChecklistChange(step.id)}
                        type="checkbox"
                      />
                      <span className={isCompleted ? "text-slate-500 line-through" : "text-slate-800"}>{t(step.labelKey)}</span>
                    </label>
                  );
                })}
              </fieldset>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <article className="rounded-2xl bg-sky-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-700">{t("widgets.clear-demo.reminder.label")}</p>
                  <p className="mt-2 font-bold text-slate-950">
                    <time dateTime="2026-09-29T09:00:00+02:00">{t("widgets.clear-demo.reminder.time")}</time>
                  </p>
                  <p className="mt-1 text-sm leading-5 text-slate-600">{t("widgets.clear-demo.reminder.description")}</p>
                  <p className="mt-2 text-xs font-semibold text-sky-800">{t("widgets.clear-demo.reminder.preview-note")}</p>
                </article>

                <article className="rounded-2xl bg-violet-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-violet-700">{t("widgets.clear-demo.reply.label")}</p>
                  <blockquote className="mt-2 text-sm leading-6 text-slate-800" lang="sk">
                    {MOCK_CLEAR_NOTICE.reply}
                  </blockquote>
                  <p className="mt-2 text-xs font-semibold text-violet-800">{t("widgets.clear-demo.reply.preview-note")}</p>
                </article>
              </div>
            </section>
          </div>
        </div>

        <footer className="border-t border-slate-200 bg-white px-5 py-6 sm:px-8">
          <p className="mx-auto max-w-4xl text-center text-xs leading-5 text-slate-500">{t("widgets.clear-demo.disclaimer")}</p>
        </footer>
      </div>
    </main>
  );
}) satisfies React.FC;
