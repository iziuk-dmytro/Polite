import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { MOCK_CLEAR_NOTICE } from "../model/clear-demo";

import { ClearDemo } from "./clear-demo";

const i18nMocks = vi.hoisted(() => ({
  setLocale: vi.fn(),
  t: (key: string) => key,
}));

vi.mock("@shared/core/i18n", () => ({
  isSupportedLocale: (locale: string) => ["uk", "en"].includes(locale),
  useTranslation: () => ({
    locale: "uk",
    setLocale: i18nMocks.setLocale,
    t: i18nMocks.t,
  }),
}));

describe("ClearDemo", () => {
  beforeEach(() => {
    i18nMocks.setLocale.mockClear();
  });

  it("renders the traceable fictional notice, extracted details, reminder, reply, and safety notice", () => {
    render(<ClearDemo />);

    expect(screen.getByRole("heading", { level: 1, name: "widgets.clear-demo.page-title" })).toBeInTheDocument();
    expect(screen.getByText(MOCK_CLEAR_NOTICE.watermark)).toHaveAttribute("lang", "sk");
    MOCK_CLEAR_NOTICE.sourceLines.forEach((sourceLine) => {
      expect(screen.getByText(sourceLine).closest('[lang="sk"]')).toBeInTheDocument();
    });
    expect(screen.getAllByText(/widgets\.clear-demo\.fields\.source-label/)).toHaveLength(4);
    expect(screen.getByText("widgets.clear-demo.reminder.preview-note")).toBeInTheDocument();
    expect(screen.getByText(MOCK_CLEAR_NOTICE.reply)).toHaveAttribute("lang", "sk");
    expect(screen.getByText("widgets.clear-demo.disclaimer")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "widgets.clear-demo.checklist.legend" })).toBeInTheDocument();
  });

  it("tracks checklist progress and can undo a completed step", () => {
    render(<ClearDemo />);

    const firstStep = screen.getByRole("checkbox", { name: "widgets.clear-demo.checklist.confirm-details" });
    expect(screen.getByText(/0\/3/)).toBeInTheDocument();

    fireEvent.click(firstStep);
    expect(firstStep).toBeChecked();
    expect(screen.getByText(/1\/3/)).toBeInTheDocument();
    expect(screen.getByText("widgets.clear-demo.checklist.confirm-details")).toHaveClass("line-through");

    fireEvent.click(firstStep);
    expect(firstStep).not.toBeChecked();
    expect(screen.getByText(/0\/3/)).toBeInTheDocument();
  });

  it("changes only to a supported interface locale", () => {
    render(<ClearDemo />);

    const languageSelect = screen.getByLabelText("shared.i18n.language-label");
    fireEvent.change(languageSelect, { target: { value: "en" } });
    expect(i18nMocks.setLocale).toHaveBeenCalledWith("en");

    i18nMocks.setLocale.mockClear();
    fireEvent.change(languageSelect, { target: { value: "sk" } });
    expect(i18nMocks.setLocale).not.toHaveBeenCalled();
  });
});
