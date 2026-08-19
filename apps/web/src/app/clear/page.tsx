import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";

import { ClearDemo } from "@widgets/clear-demo";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations();
  const description = `${t("widgets.clear-demo.concept-badge")}. ${t("widgets.clear-demo.page-description")}`;
  const title = t("widgets.clear-demo.page-title");

  return {
    description,
    openGraph: {
      description,
      title,
    },
    robots: {
      follow: false,
      index: false,
    },
    title,
  };
};

export default function ClearPage(): React.ReactElement {
  return <ClearDemo />;
}
