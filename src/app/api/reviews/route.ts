import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const providerId = searchParams.get("providerId") || undefined;
    const packageId = searchParams.get("packageId") || undefined;
    const take = Number(searchParams.get("take") ?? 10);

    const where: any = {
      deletedAt: null,
      status: "PUBLISHED",
    };

    if (providerId) {
      where.entityType = "PROVIDER";
      where.entityId = providerId;
    }

    if (packageId) {
      where.entityType = "PACKAGE";
      where.entityId = packageId;
    }

    const [items, totalCount] = await Promise.all([
      db.review.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take,
      }),
      db.review.count({ where }),
    ]);

    // Calculate rating breakdown
    const ratingBreakdown = await db.review.groupBy({
      by: ["rating"],
      _count: { rating: true },
      where,
    });

    const breakdown = ratingBreakdown.reduce((acc, item) => {
      acc[item.rating] = item._count.rating;
      return acc;
    }, {} as Record<number, number>);

    return NextResponse.json({
      items,
      totalCount,
      breakdown,
    });
  } catch (error) {
    console.error("Reviews API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

