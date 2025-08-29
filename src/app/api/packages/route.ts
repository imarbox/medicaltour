import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const min = Number(searchParams.get("min") ?? 0);
    const max = Number(searchParams.get("max") ?? 1_000_000_00); // cents
    const country = searchParams.get("country") || undefined;
    const city = searchParams.get("city") || undefined;
    const take = Number(searchParams.get("take") ?? 12);

    const where: any = {
      deletedAt: null,
      active: true,
      provider: {
        deletedAt: null,
        status: "published",
      },
    };

    if (q) {
      where.title = { contains: q, mode: "insensitive" };
    }

    if (min > 0 || max < 1_000_000_00) {
      where.priceFrom = { gte: min, lte: max };
    }

    if (country) {
      where.provider.country = country;
    }

    if (city) {
      where.provider.city = city;
    }

    const data = await db.package.findMany({
      where,
      include: {
        provider: {
          include: {
            reviews: {
              where: { deletedAt: null, status: "PUBLISHED" },
              take: 5,
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take,
    });

    return NextResponse.json({ items: data });
  } catch (error) {
    console.error("Packages API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

