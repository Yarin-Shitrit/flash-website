import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Categories
  const categories = [
    { id: 'cat-1', name: 'נייר ומוצרי נייר', slug: 'paper', sortOrder: 1 },
    { id: 'cat-2', name: 'כלי כתיבה', slug: 'writing-tools', sortOrder: 2 },
    { id: 'cat-3', name: 'ריהוט משרדי', slug: 'office-furniture', sortOrder: 3 },
    { id: 'cat-4', name: 'מדפסות ודיו', slug: 'printers-ink', sortOrder: 4 },
    { id: 'cat-5', name: 'תיוק וארגון', slug: 'filing-organization', sortOrder: 5 },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: { id: cat.id, name: cat.name, slug: cat.slug, sortOrder: cat.sortOrder },
    });
  }

  console.log('Seeded categories');

  // Products
  const products = [
    {
      id: 'p-1',
      name: 'דפי A4 לבן 500 יחידות',
      slug: 'a4-white-500',
      description: 'נייר A4 לבן איכותי 80 גרם, 500 דפים בחבילה. מתאים לכל מדפסת.',
      price: 35,
      sku: 'PAP-001',
      categoryId: 'cat-1',
      images: ['https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 200,
      featured: true,
    },
    {
      id: 'p-2',
      name: 'מחברת A5 שורות 120 עמוד',
      slug: 'notebook-a5-120',
      description: 'מחברת איכותית עם כריכה קשה ודפים שורות, 120 עמוד.',
      price: 22,
      compareAtPrice: 28,
      sku: 'PAP-002',
      categoryId: 'cat-1',
      images: ['https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 150,
      featured: false,
    },
    {
      id: 'p-3',
      name: 'פנקס לולאה A5 80 דף',
      slug: 'spiral-a5-80',
      description: 'פנקס לולאה עם דפים מרובעים, 80 דף, מושלם לרשימות.',
      price: 18,
      sku: 'PAP-003',
      categoryId: 'cat-1',
      images: ['https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 80,
      featured: false,
    },
    {
      id: 'p-4',
      name: 'עטי BIC כחול 12 יחידות',
      slug: 'bic-blue-12',
      description: 'עטי כדורית BIC קלאסיים, כתיבה חלקה ואמינה.',
      price: 15,
      sku: 'WRI-001',
      categoryId: 'cat-2',
      images: ['https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 300,
      featured: true,
    },
    {
      id: 'p-5',
      name: 'עפרונות 2B מקצועי סט 6',
      slug: 'pencil-2b-6',
      description: 'סט עפרונות מקצועיים לציור וכתיבה, עץ טבעי.',
      price: 29,
      compareAtPrice: 39,
      sku: 'WRI-002',
      categoryId: 'cat-2',
      images: ['https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 60,
      featured: false,
    },
    {
      id: 'p-6',
      name: 'מרקרים צהוב הדגשה 5 יחידות',
      slug: 'highlighter-5',
      description: 'מרקרים להדגשה עם דיו מהיר ייבוש ולא מוחק.',
      price: 19,
      sku: 'WRI-003',
      categoryId: 'cat-2',
      images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 120,
      featured: false,
    },
    {
      id: 'p-7',
      name: 'כיסא משרדי ארגונומי',
      slug: 'ergonomic-chair',
      description: 'כיסא ארגונומי מקצועי עם גב מתכוונן, תמיכת מותנית ומשענות ידיים.',
      price: 890,
      compareAtPrice: 1100,
      sku: 'FUR-001',
      categoryId: 'cat-3',
      images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 15,
      featured: true,
    },
    {
      id: 'p-8',
      name: 'שולחן עבודה 120×60 ס"מ',
      slug: 'desk-120x60',
      description: 'שולחן עבודה מינימליסטי בגוון לבן, 120×60 ס"מ עם מדף עליון.',
      price: 650,
      sku: 'FUR-002',
      categoryId: 'cat-3',
      images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop'],
      inStock: false,
      stockQuantity: 0,
      featured: false,
    },
    {
      id: 'p-9',
      name: 'מחסנית דיו שחור HP 652',
      slug: 'hp-652-black',
      description: 'מחסנית דיו שחורה מקורית HP 652, מתאים למדפסות DeskJet.',
      price: 79,
      compareAtPrice: 95,
      sku: 'PRI-001',
      categoryId: 'cat-4',
      images: ['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 45,
      featured: false,
    },
    {
      id: 'p-10',
      name: 'נייר צילום מבריק A4 50 יחידות',
      slug: 'photo-paper-a4-50',
      description: 'נייר צילום מבריק 200 גרם, 50 יחידות, לתמונות איכות גבוהה.',
      price: 55,
      sku: 'PRI-002',
      categoryId: 'cat-4',
      images: ['https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 70,
      featured: false,
    },
    {
      id: 'p-11',
      name: 'תיקיות תלייה A4 10 יחידות',
      slug: 'hanging-folder-10',
      description: 'תיקיות תלייה ירוקות לארגון תיוק, 10 יחידות.',
      price: 42,
      sku: 'FIL-001',
      categoryId: 'cat-5',
      images: ['https://images.unsplash.com/photo-1568205631778-6b0f06e2fd21?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 90,
      featured: false,
    },
    {
      id: 'p-12',
      name: 'ארגנייזר שולחני 6 תאים',
      slug: 'desk-organizer-6',
      description: 'ארגנייזר שולחני מפלסטיק מחוזק, 6 תאים לסידור ציוד.',
      price: 68,
      compareAtPrice: 82,
      sku: 'FIL-002',
      categoryId: 'cat-5',
      images: ['https://images.unsplash.com/photo-1560264280-88b68371db39?w=400&h=300&fit=crop'],
      inStock: true,
      stockQuantity: 35,
      featured: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        compareAtPrice: product.compareAtPrice ?? null,
        sku: product.sku,
        categoryId: product.categoryId,
        images: product.images,
        inStock: product.inStock,
        stockQuantity: product.stockQuantity,
        featured: product.featured,
      },
      create: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        compareAtPrice: product.compareAtPrice ?? null,
        sku: product.sku,
        categoryId: product.categoryId,
        images: product.images,
        inStock: product.inStock,
        stockQuantity: product.stockQuantity,
        featured: product.featured,
      },
    });
  }

  console.log('Seeded products');

  // Branches
  const branches = [
    {
      id: 'b-1',
      name: 'פלאש תל אביב מרכז',
      address: 'רחוב דיזנגוף 120',
      city: 'תל אביב',
      phone: '03-601-0001',
      latitude: 32.0793,
      longitude: 34.7746,
      hours: { sunday: '08:00-19:00', monday: '08:00-19:00', tuesday: '08:00-19:00', wednesday: '08:00-19:00', thursday: '08:00-19:00', friday: '08:00-14:00' },
      isActive: true,
      sortOrder: 1,
    },
    {
      id: 'b-2',
      name: 'פלאש ירושלים',
      address: 'רחוב יפו 85',
      city: 'ירושלים',
      phone: '02-601-0002',
      latitude: 31.7849,
      longitude: 35.214,
      hours: { sunday: '08:00-19:00', monday: '08:00-19:00', tuesday: '08:00-19:00', wednesday: '08:00-19:00', thursday: '08:00-19:00', friday: '08:00-14:00' },
      isActive: true,
      sortOrder: 2,
    },
    {
      id: 'b-3',
      name: 'פלאש חיפה',
      address: 'רחוב הנביאים 60',
      city: 'חיפה',
      phone: '04-601-0003',
      latitude: 32.8156,
      longitude: 34.9892,
      hours: { sunday: '08:00-19:00', monday: '08:00-19:00', tuesday: '08:00-19:00', wednesday: '08:00-19:00', thursday: '08:00-19:00', friday: '08:00-14:00' },
      isActive: true,
      sortOrder: 3,
    },
    {
      id: 'b-4',
      name: 'פלאש באר שבע',
      address: 'רחוב הנשיא 40',
      city: 'באר שבע',
      phone: '08-601-0004',
      latitude: 31.2518,
      longitude: 34.7915,
      hours: { sunday: '08:00-18:00', monday: '08:00-18:00', tuesday: '08:00-18:00', wednesday: '08:00-18:00', thursday: '08:00-18:00', friday: '08:00-13:00' },
      isActive: true,
      sortOrder: 4,
    },
    {
      id: 'b-5',
      name: 'פלאש רמת גן',
      address: 'רחוב ביאליק 30',
      city: 'רמת גן',
      phone: '03-601-0005',
      latitude: 32.07,
      longitude: 34.8239,
      hours: { sunday: '08:00-19:00', monday: '08:00-19:00', tuesday: '08:00-19:00', wednesday: '08:00-19:00', thursday: '08:00-19:00', friday: '08:00-14:00' },
      isActive: true,
      sortOrder: 5,
    },
  ];

  for (const branch of branches) {
    await prisma.branch.upsert({
      where: { id: branch.id },
      update: {
        name: branch.name,
        address: branch.address,
        city: branch.city,
        phone: branch.phone,
        latitude: branch.latitude,
        longitude: branch.longitude,
        hours: branch.hours,
        isActive: branch.isActive,
        sortOrder: branch.sortOrder,
      },
      create: {
        id: branch.id,
        name: branch.name,
        address: branch.address,
        city: branch.city,
        phone: branch.phone,
        latitude: branch.latitude,
        longitude: branch.longitude,
        hours: branch.hours,
        isActive: branch.isActive,
        sortOrder: branch.sortOrder,
      },
    });
  }

  console.log('Seeded branches');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
