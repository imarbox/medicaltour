# MedicalTour – Otomatik Rapor

**Tarih:** 2025-08-28T22:06:58.795Z

## 1) Proje Bilgileri
- **package.json name:** `medicaltour`
- **Scripts:** `dev`, `build`, `start`, `lint`, `prisma:migrate`, `seed`, `report`

## 2) Prisma
- **Model sayısı:** 15
- **Enum sayısı:** 6

## 3) Rotalar (Next.js App Router)
- **Sayfa dosyaları (14)**
  - `/src\app\account\dashboard\page.tsx`
  - `/src\app\admin\dashboard\page.tsx`
  - `/src\app\admin\moderation\page.tsx`
  - `/src\app\compare\page.tsx`
  - `/src\app\doctors\page.tsx`
  - `/src\app\doctors\[slug]\page.tsx`
  - `/src\app\packages\page.tsx`
  - `/src\app\packages\[slug]\page.tsx`
  - `/src\app\page.tsx`
  - `/src\app\providers\page.tsx`
  - `/src\app\providers\[slug]\page.tsx`
  - `/src\app\trust-center\page.tsx`
  - `/src\app\vendor\dashboard\page.tsx`
  - `/src\app\vendor\import\page.tsx`

- **API dosyaları (13)**
  - `/src\app\api\admin\moderation\package\approve\route.ts`
  - `/src\app\api\admin\moderation\package\reject\route.ts`
  - `/src\app\api\admin\moderation\provider\approve\route.ts`
  - `/src\app\api\admin\moderation\provider\reject\route.ts`
  - `/src\app\api\compare\pdf\route.ts`
  - `/src\app\api\leads\route.ts`
  - `/src\app\api\search\route.ts`
  - `/src\app\api\track\route.ts`
  - `/src\app\api\upload\presign\route.ts`
  - `/src\app\api\vendor\import\commit\route.ts`
  - `/src\app\api\vendor\import\start\route.ts`
  - `/src\app\api\voice\agent\route.ts`
  - `/src\app\api\webhooks\import\route.ts`

## 4) Bileşenler
- **components klasörü dosya sayısı:** 10

## 5) Ortam Değişkenleri (.env)
- (örnek bulunamadı)

## 6) Kritik Özellikler (hızlı kontrol)
- Lead API: ❌
- Arama API: ❌
- Yükleme (S3 presign) API: ❌
- Vendor Import API’leri: ❌

## 7) Öneriler (otomatik)
- Eğer listeler boşsa, **seed** komutunu çalıştırın: `npm run seed`.
- Meili yoksa, `src/lib/search.ts` içine “demo fallback” ekli olduğundan emin olun.
- UI kalite adımı için aşağıdaki “UI Parlatma Paketi”ni uygulayın.
