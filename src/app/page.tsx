import { HomeClient } from "@/components/HomeClient";
import { db } from "@/lib/db";

export default async function HomePage() {
  const [packages, providers] = await Promise.all([
    db.package.findMany({
      where: { deletedAt: null, active: true },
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
      take: 6,
    }),
    db.provider.findMany({
      where: { deletedAt: null, status: "published" },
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
      take: 6,
    }),
  ]);

  return <HomeClient packages={packages} providers={providers} />;
}

