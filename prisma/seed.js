// CommonJS seed to avoid ESM loader issues on Windows
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main(){
  // Clean tables for a fresh demo
  await prisma.review.deleteMany({}).catch(()=>{});
  await prisma.lead.deleteMany({}).catch(()=>{});
  await prisma.package.deleteMany({}).catch(()=>{});
  await prisma.providerDoctor.deleteMany({}).catch(()=>{});
  await prisma.doctorSpecialty.deleteMany({}).catch(()=>{});
  await prisma.doctor.deleteMany({}).catch(()=>{});
  await prisma.providerService.deleteMany({}).catch(()=>{});
  await prisma.providerAccreditation.deleteMany({}).catch(()=>{});
  await prisma.provider.deleteMany({}).catch(()=>{});
  await prisma.service.deleteMany({}).catch(()=>{});
  await prisma.accreditation.deleteMany({}).catch(()=>{});

  // Base vocab
  const jci = await prisma.accreditation.upsert({ where:{ code:"JCI"}, update:{}, create:{ code:"JCI", title:"JCI" }});
  const iso = await prisma.accreditation.upsert({ where:{ code:"ISO9001"}, update:{}, create:{ code:"ISO9001", title:"ISO 9001" }});

  const hair = await prisma.service.create({ data:{ slug:"hair-transplant", name:"Hair Transplant" }});
  const dental = await prisma.service.create({ data:{ slug:"dental", name:"Dental Care" }});
  const plastic = await prisma.service.create({ data:{ slug:"plastic-surgery", name:"Plastic Surgery" }});
  const ortho = await prisma.service.create({ data:{ slug:"orthopedics", name:"Orthopedics" }});
  const cardio = await prisma.service.create({ data:{ slug:"cardiology", name:"Cardiology" }});

  // Providers dataset
  const providers = [
    {
      slug: "istanbul-health-clinic",
      name: "Istanbul Health Clinic",
      city: "Istanbul", country: "Turkey", languages:["en","tr"], ratingAvg: 4.6,
      logo: "https://placehold.co/96x96?text=IHC", gallery:["https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=80"],
      accs:[jci.id], services:[hair.id,dental.id,plastic.id]
    },
    {
      slug: "anadolu-medical-center",
      name: "Anadolu Medical Center",
      city: "Istanbul", country: "Turkey", languages:["en","tr"], ratingAvg: 4.8,
      logo: "https://placehold.co/96x96?text=AMC", gallery:["https://images.unsplash.com/photo-1581594693700-0d7fd1c2837c?w=1200&q=80"],
      accs:[jci.id, iso.id], services:[dental.id,plastic.id]
    },
    {
      slug: "emirates-care-clinic",
      name: "Emirates Care Clinic",
      city: "Dubai", country: "UAE", languages:["en","ar"], ratingAvg: 4.5,
      logo: "https://placehold.co/96x96?text=ECC", gallery:["https://images.unsplash.com/photo-1584982751601-97dcc0961a23?w=1200&q=80"],
      accs:[iso.id], services:[hair.id]
    },
    {
      slug: "berlin-smile-dental",
      name: "Berlin Smile Dental",
      city: "Berlin", country: "Germany", languages:["en","de"], ratingAvg: 4.7,
      logo: "https://placehold.co/96x96?text=BSD", gallery:["https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&q=80"],
      accs:[iso.id], services:[dental.id]
    },
    {
      slug: "prague-plastic-surgery",
      name: "Prague Plastic Surgery",
      city: "Prague", country: "Czechia", languages:["en","cs"], ratingAvg: 4.4,
      logo: "https://placehold.co/96x96?text=PPS", gallery:["https://images.unsplash.com/photo-1504814532849-cff240bbc503?w=1200&q=80"],
      accs:[jci.id], services:[plastic.id]
    },
    {
      slug: "bangkok-heart-hospital",
      name: "Bangkok Heart Hospital",
      city: "Bangkok", country: "Thailand", languages:["en","th"], ratingAvg: 4.3,
      logo: "https://placehold.co/96x96?text=BHH", gallery:["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80"],
      accs:[jci.id, iso.id], services:[cardio.id, ortho.id]
    }
  ];

  // Insert providers
  const providerRows = [];
  for (const p of providers){
    const row = await prisma.provider.create({ data:{
      slug: p.slug, name: p.name, country: p.country, city: p.city,
      languages: p.languages, ratingAvg: p.ratingAvg,
      mediaJSON: { logoUrl: p.logo, gallery: p.gallery },
      verified: true, status: "published"
    }});
    for (const accId of p.accs){
      await prisma.providerAccreditation.create({ data:{ providerId: row.id, accreditationId: accId }});
    }
    for (const svcId of p.services){
      await prisma.providerService.create({ data:{ providerId: row.id, serviceId: svcId }});
    }
    providerRows.push(row);
  }

  // Packages per provider
  const packageDefs = [
    { slug:"fue-basic", title:"FUE Basic Package", pricingType:"STARTING_FROM", priceFrom:250000, currency:"EUR", includes:["Consultation","Surgery","Transfers"] },
    { slug:"dhi-premium", title:"DHI Premium Package", pricingType:"STARTING_FROM", priceFrom:320000, currency:"EUR", includes:["Consultation","DHI","Hotel","Transfers"] },
    { slug:"dental-implant", title:"Dental Implant", pricingType:"FIXED", priceFrom:120000, currency:"EUR", includes:["Exam","Implant","Medication"] },
    { slug:"rhinoplasty", title:"Rhinoplasty", pricingType:"STARTING_FROM", priceFrom:280000, currency:"EUR", includes:["Consultation","Surgery","1 night clinic"] },
    { slug:"knee-replacement", title:"Knee Replacement", pricingType:"STARTING_FROM", priceFrom:750000, currency:"EUR", includes:["Consultation","Surgery","Physiotherapy"] },
    { slug:"cardio-checkup", title:"Cardiology Checkup", pricingType:"FIXED", priceFrom:90000, currency:"EUR", includes:["ECG","Echo","Lab tests"] }
  ];
  for (const prov of providerRows){
    const chosen = packageDefs.slice(0, 3); // 3 packages each
    for (const def of chosen){
      await prisma.package.create({ data:{
        slug: `${prov.slug}-${def.slug}`,
        providerId: prov.id,
        title: def.title,
        pricingType: def.pricingType,
        priceFrom: def.priceFrom,
        currency: def.currency,
        includes: def.includes,
        active: true
      }});
    }
  }

  // Doctors and specialties
  const doctors = [
    { slug:"john-doe-md", name:"Dr. John Doe", title:"Plastic Surgeon", langs:["en"], rating:4.7, specs:["Plastic Surgery"] },
    { slug:"ayse-yilmaz-md", name:"Op. Dr. Ayşe Yılmaz", title:"Hair Surgeon", langs:["tr","en"], rating:4.6, specs:["Hair Transplant"] },
    { slug:"mohamed-ali-md", name:"Dr. Mohamed Ali", title:"Dentist", langs:["en","ar"], rating:4.5, specs:["Dental Care"] },
    { slug:"anna-schmidt-md", name:"Dr. Anna Schmidt", title:"Dentist", langs:["en","de"], rating:4.8, specs:["Dental Care"] },
    { slug:"jakub-novak-md", name:"MUDr. Jakub Novák", title:"Plastic Surgeon", langs:["en","cs"], rating:4.4, specs:["Plastic Surgery"] },
    { slug:"somchai-wong-md", name:"Dr. Somchai Wong", title:"Cardiologist", langs:["en","th"], rating:4.3, specs:["Cardiology"] }
  ];
  for (let i=0;i<doctors.length;i++){
    const d = doctors[i];
    const row = await prisma.doctor.create({ data:{
      slug: d.slug, fullName: d.name, title: d.title, languages: d.langs, ratingAvg: d.rating,
      photoUrl: `https://placehold.co/160x160?text=${encodeURIComponent(d.name.split(' ')[1]||'Dr')}`
    }});
    for (const s of d.specs){
      await prisma.doctorSpecialty.create({ data:{ doctorId: row.id, title: s }});
    }
    const attachProv = providerRows[i % providerRows.length];
    await prisma.providerDoctor.create({ data:{ providerId: attachProv.id, doctorId: row.id }});
  }

  // Demo reviews for providers
  for (const prov of providerRows){
    const reviewers = [
      { email:"alice@example.com", rating:5, text:"Amazing care and friendly staff!" },
      { email:"bob@example.com", rating:4, text:"Good experience overall." },
      { email:"carol@example.com", rating:5, text:"Highly recommend this clinic." }
    ];
    for (const r of reviewers){
      await prisma.review.create({ data:{
        entityType: "PROVIDER",
        entityId: prov.id,
        userEmail: r.email,
        rating: r.rating,
        text: r.text,
        status: "PUBLISHED"
      }});
    }
  }
}

main().then(async()=>{
  await prisma.$disconnect();
}).catch(async(e)=>{
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});


