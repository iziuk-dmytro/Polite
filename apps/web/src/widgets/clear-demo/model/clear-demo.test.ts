import { describe, expect, it } from "vitest";

import { translate } from "@shared/core/i18n";

import { MOCK_CLEAR_NOTICE, toggleClearChecklistStep } from "./clear-demo";

describe("clear demo model", () => {
  it("adds and removes checklist steps without mutating the current selection", () => {
    const completedSteps = ["confirm-details"] as const;
    const withPaymentReview = toggleClearChecklistStep(completedSteps, "review-payment");

    expect(withPaymentReview).toEqual(["confirm-details", "review-payment"]);
    expect(completedSteps).toEqual(["confirm-details"]);
    expect(toggleClearChecklistStep(withPaymentReview, "confirm-details")).toEqual(["review-payment"]);
  });

  it("keeps every cited fragment traceable to the centralized fictional source", () => {
    const sourceText = MOCK_CLEAR_NOTICE.sourceLines.join(" ");

    expect(MOCK_CLEAR_NOTICE.sourceLines).toHaveLength(3);
    expect(MOCK_CLEAR_NOTICE.fields.map((field) => field.id)).toEqual(["amount", "deadline", "reference", "action"]);
    MOCK_CLEAR_NOTICE.fields.forEach((field) => {
      expect(sourceText).toContain(field.sourceFragment);
    });
  });

  it("freezes the fixture and its nested collections", () => {
    expect(Object.isFrozen(MOCK_CLEAR_NOTICE)).toBe(true);
    expect(Object.isFrozen(MOCK_CLEAR_NOTICE.checklist)).toBe(true);
    expect(Object.isFrozen(MOCK_CLEAR_NOTICE.fields)).toBe(true);
    expect(Object.isFrozen(MOCK_CLEAR_NOTICE.sourceLines)).toBe(true);
    expect(MOCK_CLEAR_NOTICE.fields.every((field) => Object.isFrozen(field))).toBe(true);
  });

  it("discloses hosting requests and locale-cookie storage without overstating privacy", () => {
    const englishPrivacyNote = translate("widgets.clear-demo.privacy-note", "en");
    const ukrainianPrivacyNote = translate("widgets.clear-demo.privacy-note", "uk");

    expect(englishPrivacyNote).toContain("standard requests to its host");
    expect(englishPrivacyNote).toContain("locale-preference cookie");
    expect(englishPrivacyNote).not.toContain("make network requests");
    expect(ukrainianPrivacyNote).toContain("стандартні запити до хостингу");
    expect(ukrainianPrivacyNote).toContain("cookie з вибраною локаллю");
    expect(ukrainianPrivacyNote).not.toContain("не надсилає запитів у мережу");
  });

  it("asks users to verify only details visible in the fictional source", () => {
    expect(translate("widgets.clear-demo.checklist.confirm-details", "en")).toContain("sender");
    expect(translate("widgets.clear-demo.checklist.confirm-details", "uk")).toContain("відправника");
  });
});
