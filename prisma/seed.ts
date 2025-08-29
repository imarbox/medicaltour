const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Create test providers
  const provider1 = await prisma.provider.create({
    data: {
      slug: 'istanbul-medical-center',
      name: 'Istanbul Medical Center',
      type: 'CLINIC',
      country: 'Turkey',
      city: 'Istanbul',
      address: 'Taksim Square, Istanbul',
      phones: ['+90 212 555 0123'],
      emails: ['info@istanbulmedical.com'],
      languages: ['EN', 'TR', 'AR'],
      website: 'https://istanbulmedical.com',
      description: 'Leading medical center in Istanbul with international accreditation',
      logoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop',
      ratingAvg: 4.8,
      reviewsCount: 127,
      verified: true,
      status: 'published',
    },
  });

  const provider2 = await prisma.provider.create({
    data: {
      slug: 'antalya-dental-clinic',
      name: 'Antalya Dental Clinic',
      type: 'CLINIC',
      country: 'Turkey',
      city: 'Antalya',
      address: 'Konyaalti Beach, Antalya',
      phones: ['+90 242 555 0456'],
      emails: ['contact@antalyadental.com'],
      languages: ['EN', 'TR', 'DE'],
      website: 'https://antalyadental.com',
      description: 'Premium dental clinic with modern technology',
      logoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=150&auto=format&fit=crop',
      ratingAvg: 4.7,
      reviewsCount: 89,
      verified: true,
      status: 'published',
    },
  });

  const provider3 = await prisma.provider.create({
    data: {
      slug: 'bangkok-beauty-hospital',
      name: 'Bangkok Beauty Hospital',
      type: 'HOSPITAL',
      country: 'Thailand',
      city: 'Bangkok',
      address: 'Sukhumvit Road, Bangkok',
      phones: ['+66 2 555 0789'],
      emails: ['hello@bangkokbeauty.com'],
      languages: ['EN', 'TH', 'CN'],
      website: 'https://bangkokbeauty.com',
      description: 'Specialized beauty and cosmetic surgery hospital',
      logoUrl: 'https://images.unsplash.com/photo-1594824475545-9d0c7c495d55?q=80&w=150&auto=format&fit=crop',
      ratingAvg: 4.9,
      reviewsCount: 203,
      verified: true,
      status: 'published',
    },
  });

  // Create test packages
  await prisma.package.create({
    data: {
      slug: 'hair-transplant-istanbul',
      providerId: provider1.id,
      title: 'Hair Transplant in Istanbul',
      pricingType: 'STARTING_FROM',
      priceFrom: 150000, // 1500 EUR in cents
      currency: 'EUR',
      includes: ['FUE/DHI technique', 'Hotel accommodation', 'Airport transfer', 'Post-op care'],
      excludes: ['Flights', 'Personal expenses'],
      duration: '5 days',
      images: [
        'https://images.unsplash.com/photo-1591195853828-11db57a95f5b?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1600&auto=format&fit=crop'
      ],
      active: true,
    },
  });

  await prisma.package.create({
    data: {
      slug: 'dental-implants-antaly',
      providerId: provider2.id,
      title: 'Dental Implants in Antalya',
      pricingType: 'STARTING_FROM',
      priceFrom: 80000, // 800 EUR in cents
      currency: 'EUR',
      includes: ['Titanium implants', 'Crowns', 'Hotel stay', 'Transportation'],
      excludes: ['Flights', 'Meals'],
      duration: '7 days',
      images: [
        'https://images.unsplash.com/photo-1520012218364-1bdda3b9d64f?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=1600&auto=format&fit=crop'
      ],
      active: true,
    },
  });

  await prisma.package.create({
    data: {
      slug: 'rhinoplasty-bangkok',
      providerId: provider3.id,
      title: 'Rhinoplasty in Bangkok',
      pricingType: 'STARTING_FROM',
      priceFrom: 200000, // 2000 EUR in cents
      currency: 'EUR',
      includes: ['Surgery', 'Hospital stay', 'Follow-up care', 'Translation services'],
      excludes: ['Flights', 'Accommodation'],
      duration: '10 days',
      images: [
        'https://images.unsplash.com/photo-1606813907291-76c8448f29de?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1559087867-ce4c91325525?q=80&w=1600&auto=format&fit=crop'
      ],
      active: true,
    },
  });

  await prisma.package.create({
    data: {
      slug: 'teeth-whitening-istanbul',
      providerId: provider1.id,
      title: 'Teeth Whitening in Istanbul',
      pricingType: 'FIXED',
      priceFrom: 45000, // 450 EUR in cents
      currency: 'EUR',
      includes: ['Professional whitening', 'Take-home kit', 'Consultation'],
      excludes: ['Hotel', 'Transportation'],
      duration: '1 day',
      images: [
        'https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=1600&auto=format&fit=crop'
      ],
      active: true,
    },
  });

  // Create test reviews
  await prisma.review.create({
    data: {
      entityType: 'PROVIDER',
      entityId: provider1.id,
      userEmail: 'john.doe@example.com',
      userName: 'John Doe',
      userCountry: 'UK',
      rating: 5,
      text: 'Excellent experience! The staff was professional and the results exceeded my expectations.',
      status: 'PUBLISHED',
    },
  });

  await prisma.review.create({
    data: {
      entityType: 'PROVIDER',
      entityId: provider1.id,
      userEmail: 'sarah.smith@example.com',
      userName: 'Sarah Smith',
      userCountry: 'Germany',
      rating: 4,
      text: 'Very good service. The clinic is clean and modern. Would recommend!',
      status: 'PUBLISHED',
    },
  });

  await prisma.review.create({
    data: {
      entityType: 'PROVIDER',
      entityId: provider2.id,
      userEmail: 'mike.johnson@example.com',
      userName: 'Mike Johnson',
      userCountry: 'USA',
      rating: 5,
      text: 'Amazing dental work! The doctor was very skilled and the facilities were top-notch.',
      status: 'PUBLISHED',
    },
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });



