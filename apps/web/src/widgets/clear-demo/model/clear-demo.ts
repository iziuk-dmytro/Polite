import type { TTranslationKey } from "@shared/core/i18n";

export type TClearChecklistStepId = "confirm-details" | "review-payment" | "choose-action";

interface IClearDemoField {
  id: "action" | "amount" | "deadline" | "reference";
  labelKey: TTranslationKey;
  sourceFragment: string;
  valueKey: TTranslationKey;
}

interface IClearDemoChecklistStep {
  id: TClearChecklistStepId;
  labelKey: TTranslationKey;
}

interface IClearDemoNotice {
  checklist: readonly IClearDemoChecklistStep[];
  fields: readonly IClearDemoField[];
  languageCode: string;
  reply: string;
  sender: string;
  sourceLines: readonly string[];
  watermark: string;
}

// TODO(POLITE-CLEAR-001): Replace this fixture only after the product and safety gates approve real document processing.
export const MOCK_CLEAR_NOTICE = Object.freeze({
  checklist: Object.freeze([
    Object.freeze({
      id: "confirm-details",
      labelKey: "widgets.clear-demo.checklist.confirm-details",
    }),
    Object.freeze({
      id: "review-payment",
      labelKey: "widgets.clear-demo.checklist.review-payment",
    }),
    Object.freeze({
      id: "choose-action",
      labelKey: "widgets.clear-demo.checklist.choose-action",
    }),
  ]),
  fields: Object.freeze([
    Object.freeze({
      id: "amount",
      labelKey: "widgets.clear-demo.fields.amount-label",
      sourceFragment: "vo výške 24,60 €",
      valueKey: "widgets.clear-demo.fields.amount-value",
    }),
    Object.freeze({
      id: "deadline",
      labelKey: "widgets.clear-demo.fields.deadline-label",
      sourceFragment: "najneskôr do 30. 09. 2026",
      valueKey: "widgets.clear-demo.fields.deadline-value",
    }),
    Object.freeze({
      id: "reference",
      labelKey: "widgets.clear-demo.fields.reference-label",
      sourceFragment: "variabilný symbol 20260819",
      valueKey: "widgets.clear-demo.fields.reference-value",
    }),
    Object.freeze({
      id: "action",
      labelKey: "widgets.clear-demo.fields.action-label",
      sourceFragment: "Prosíme o úhradu poplatku",
      valueKey: "widgets.clear-demo.fields.action-value",
    }),
  ]),
  languageCode: "SK",
  reply:
    "Dobrý deň, ďakujem za správu. Prosím, potvrďte, že suma 24,60 € a variabilný symbol 20260819 patria k tejto ukážkovej výzve. Po overení vám odpoviem. Ďakujem.",
  sender: "Javor Domové služby — fiktívna ukážka",
  sourceLines: Object.freeze([
    "Ide o cvičné oznámenie k poplatku za údržbu spoločných priestorov.",
    "Prosíme o úhradu poplatku vo výške 24,60 € najneskôr do 30. 09. 2026.",
    "Pri platbe uveďte variabilný symbol 20260819. Ak ste už platbu uhradili, túto ukážku ignorujte.",
  ]),
  watermark: "Ukážka · Nie je to skutočný doklad",
} as const satisfies IClearDemoNotice);

export const toggleClearChecklistStep = (
  completedStepIds: readonly TClearChecklistStepId[],
  stepId: TClearChecklistStepId,
): readonly TClearChecklistStepId[] =>
  completedStepIds.includes(stepId) ? completedStepIds.filter((completedStepId) => completedStepId !== stepId) : [...completedStepIds, stepId];
