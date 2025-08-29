import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const country = searchParams.get("country") || undefined;
    const city = searchParams.get("city") || undefined;
    const lang = searchParams.get("lang") || undefined;
    const take = Number(searchParams.get("take") ?? 12);

    const where: any = {
      deletedAt: null,
      status: "published",
    };

    if (q) {
      where.name = { contains: q, mode: "insensitive" };
    }

    if (country) {
      where.country = country;
    }

    if (city) {
      where.city = city;
    }

    if (lang) {
      where.languages = { array_contains: [lang] };
    }

    const data = await db.provider.findMany({
      where,
      include: {
        services: {
          include: {
            service: true,
          },
        },
        accreditations: {
          include: {
            accreditation: true,
          },
        },
        doctors: {
          include: {
            doctor: true,
          },
        },
        packages: {
          where: { deletedAt: null, active: true },
          take: 3,
        },
        reviews: {
          where: { deletedAt: null, status: "PUBLISHED" },
          take: 5,
        },
      },
      orderBy: { ratingAvg: "desc" },
      take,
    });

    return NextResponse.json({ items: data });
  } catch (error) {
    console.error("Providers API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

