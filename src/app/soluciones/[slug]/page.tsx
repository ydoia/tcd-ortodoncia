import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLUTIONS } from "@/lib/data";
import { SolucionDetailView } from "@/components/DynamicPageViews";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sol = SOLUTIONS.find((s) => s.slug === slug);
  if (!sol) return {};
  return {
    title: `${sol.name} · ${sol.short}`,
    description: sol.claim,
  };
}

export default async function SolucionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sol = SOLUTIONS.find((s) => s.slug === slug);
  if (!sol) notFound();
  return <SolucionDetailView slug={slug} />;
}
