import { NextResponse } from "next/server";
import { TCD_TARIFAS } from "@/lib/tarifas";

/**
 * Public catalog endpoint returning all 521 TCD appliances grouped by family/subcategory
 * with all prices completely stripped out for unauthenticated visitors.
 */
export async function GET() {
  const publicCategories = TCD_TARIFAS.map((cat) => ({
    category: cat.category,
    groups: cat.groups.map((g) => ({
      subcategory: g.subcategory,
      items: g.items.map((it) => ({
        name: it.name,
        price: "",
      })),
    })),
  }));

  return NextResponse.json(
    { ok: true, categories: publicCategories },
    { headers: { "Cache-Control": "public, max-age=300" } }
  );
}
