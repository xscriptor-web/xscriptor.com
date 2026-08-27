"use client";
import { useT } from "@/app/i18n-provider";

export default function TermsClientPage() {
  const t = useT("TermsPage");

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t("section1Title")}</h2>
          <p>{t("section1Text")}</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t("section2Title")}</h2>
          <p>{t("section2Text")}</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t("section3Title")}</h2>
          <p>{t("section3Text")}</p>
        </section>
      </div>
    </div>
  );
}