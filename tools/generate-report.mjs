import fs from "fs";
import path from "path";

const root = process.cwd();
const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");

function listFiles(dir, filter = (f) => true, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) listFiles(p, filter, out);
    else if (filter(p)) out.push(p.replace(root + path.sep, ""));
  }
  return out;
}

// package.json
const pkg = JSON.parse(read(path.join(root, "package.json")) || "{}");

// prisma schema
const prismaSchema = read(path.join(root, "prisma", "schema.prisma"));
const modelMatches = prismaSchema.match(/model\s+\w+\s+{/g) || [];
const enumMatches = prismaSchema.match(/enum\s+\w+\s+{/g) || [];

// routes
const appDir = path.join(root, "src", "app");
const pageFiles = listFiles(appDir, (p) => /page\.tsx?$/.test(p));
const apiFiles = listFiles(path.join(appDir, "api"), (p) => /route\.ts$/.test(p));

// components count
const compDir = path.join(root, "src", "components");
const compFiles = listFiles(compDir, (p) => /\.(tsx|ts)$/.test(p));

// env keys (names only)
const envSample = read(path.join(root, ".env")) || read(path.join(root, ".env.example"));
const envKeys = (envSample.match(/^[A-Z0-9_]+=/gm) || []).map((l) => l.replace("=", "").trim());

// quick checks
const hasLead = apiFiles.some((x) => x.includes("api/leads/route.ts"));
const hasSearch = apiFiles.some((x) => x.includes("api/search/route.ts"));
const hasUpload = apiFiles.some((x) => x.includes("api/upload/presign/route.ts"));
const hasImport = apiFiles.some((x) => x.includes("api/vendor/import"));

const scriptsList = Object.keys(pkg.scripts || {}).map((s) => `\`${s}\``).join(", ") || "-";
const pagesList = pageFiles.map((p) => "  - `/" + p.replace("src/app/", "").replace("/page.tsx", "").replace(/index\.tsx$/, "") + "`").join("\n") || "  - (bulunamadı)";
const apiList = apiFiles.map((p) => "  - `/" + p.replace("src/app/", "") + "`").join("\n") || "  - (bulunamadı)";
const envList = envKeys.length ? envKeys.map((k) => `- ${k}`).join("\n") : "- (örnek bulunamadı)";

const md = `# MedicalTour – Otomatik Rapor

**Tarih:** ${new Date().toISOString()}

## 1) Proje Bilgileri
- **package.json name:** \`${pkg.name || "-"}\`
- **Scripts:** ${scriptsList}

## 2) Prisma
- **Model sayısı:** ${modelMatches.length}
- **Enum sayısı:** ${enumMatches.length}

## 3) Rotalar (Next.js App Router)
- **Sayfa dosyaları (${pageFiles.length})**
${pagesList}

- **API dosyaları (${apiFiles.length})**
${apiList}

## 4) Bileşenler
- **components klasörü dosya sayısı:** ${compFiles.length}

## 5) Ortam Değişkenleri (.env)
${envList}

## 6) Kritik Özellikler (hızlı kontrol)
- Lead API: ${hasLead ? "✅" : "❌"}
- Arama API: ${hasSearch ? "✅" : "❌"}
- Yükleme (S3 presign) API: ${hasUpload ? "✅" : "❌"}
- Vendor Import API’leri: ${hasImport ? "✅" : "❌"}

## 7) Öneriler (otomatik)
- Eğer listeler boşsa, **seed** komutunu çalıştırın: \`npm run seed\`.
- Meili yoksa, \`src/lib/search.ts\` içine “demo fallback” ekli olduğundan emin olun.
- UI kalite adımı için aşağıdaki “UI Parlatma Paketi”ni uygulayın.
`;

fs.writeFileSync(path.join(root, "report.md"), md);
console.log("✓ report.md oluşturuldu");


