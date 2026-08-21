import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ClearPage, { generateMetadata } from "./page";

const serverI18nMocks = vi.hoisted(() => ({
  getTranslations: vi.fn(async () => (key: string) => `translated:${key}`),
}));

vi.mock("next-intl/server", () => ({
  getTranslations: serverI18nMocks.getTranslations,
}));

vi.mock("@widgets/clear-demo", () => ({
  ClearDemo: () => <div>Clear demo</div>,
}));

describe("ClearPage", () => {
  it("renders the clear concept widget", () => {
    render(<ClearPage />);

    expect(screen.getByText("Clear demo")).toBeInTheDocument();
  });

  it("builds localized metadata while asking crawlers not to index or follow the concept", async () => {
    await expect(generateMetadata()).resolves.toEqual({
      description: "translated:widgets.clear-demo.concept-badge. translated:widgets.clear-demo.page-description",
      openGraph: {
        description: "translated:widgets.clear-demo.concept-badge. translated:widgets.clear-demo.page-description",
        title: "translated:widgets.clear-demo.page-title",
      },
      robots: { follow: false, index: false },
      title: "translated:widgets.clear-demo.page-title",
    });
    expect(serverI18nMocks.getTranslations).toHaveBeenCalledTimes(1);
  });
});
