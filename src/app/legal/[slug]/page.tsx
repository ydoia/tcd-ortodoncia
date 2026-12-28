import { notFound } from "next/navigation";
import { LEGAL_PAGES } from "@/lib/legal";
import { LegalPageView } from "@/components/DynamicPageViews";

export function generateStaticParams() {
  return Object.keys(LEGAL_PAGES).map((slug) => ({ slug }));
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!LEGAL_PAGES[slug]) notFound();
  return <LegalPageView slug={slug} />;
}
