import { PrismaClient } from '@prisma/client';
import { getCatalogSeedRecords, getCatalogStats } from '../src/feature-catalog';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const stats = getCatalogStats();
  console.log(`Feature catalog: ${stats.totalModules} modules across ${stats.categories} categories`);

  const modulesData = getCatalogSeedRecords();

  for (const module of modulesData) {
    await prisma.platformModule.upsert({
      where: { moduleKey: module.moduleKey },
      update: module,
      create: module,
    });
  }
  console.log(`Seeded ${modulesData.length} platform modules.`);

  const templatesData = [
    {
      name: 'Ecommerce Marketplace',
      slug: 'ecommerce',
      description: 'Sleek storefront, categories browser, shopping cart, vendor panels, and customer checkouts.',
      previewImages: JSON.stringify(['/templates/ecom-1.jpg', '/templates/ecom-2.jpg']),
      category: 'ecommerce',
      tags: JSON.stringify(['store', 'marketplace', 'vendor']),
      basePrice: 99.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'ecommerce', 'shopping-cart', 'payments', 'order-management',
        'reviews', 'analytics', 'inventory', 'marketplace',
      ]),
      isActive: true,
      sortOrder: 1,
    },
    {
      name: 'Learning Management System (LMS)',
      slug: 'lms',
      description: 'Host and stream educational lessons, upload course files, manage quiz logs, and track grades.',
      previewImages: JSON.stringify(['/templates/lms-1.jpg']),
      category: 'education',
      tags: JSON.stringify(['school', 'courses', 'streaming']),
      basePrice: 129.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'lms', 'lms-quizzes', 'lms-certificates', 'payments', 'reviews', 'push-notifications',
      ]),
      isActive: true,
      sortOrder: 2,
    },
    {
      name: 'Hospital Clinic Management',
      slug: 'hospital',
      description: 'Custom portal for scheduling appointments, doctor files, medical records, and digital prescriptions.',
      previewImages: JSON.stringify(['/templates/clinic-1.jpg']),
      category: 'health',
      tags: JSON.stringify(['clinic', 'doctors', 'prescriptions']),
      basePrice: 159.0,
      recommendedModuleIds: JSON.stringify(['authentication', 'booking', 'push-notifications', 'user-profiles']),
      isActive: true,
      sortOrder: 3,
    },
    {
      name: 'Restaurant Ordering & Booking',
      slug: 'restaurant',
      description: 'Browse menus, add food items to order checkouts, and schedule table reservation dates.',
      previewImages: JSON.stringify(['/templates/rest-1.jpg']),
      category: 'food',
      tags: JSON.stringify(['food', 'menu', 'reservations']),
      basePrice: 79.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'ecommerce', 'payments', 'booking', 'reviews', 'shopping-cart',
      ]),
      isActive: true,
      sortOrder: 4,
    },
    {
      name: 'CRM Sales Portal',
      slug: 'crm',
      description: 'Track deals, assign tasks to agents, map revenue flows, and manage client accounts.',
      previewImages: JSON.stringify(['/templates/crm-1.jpg']),
      category: 'business',
      tags: JSON.stringify(['crm', 'sales', 'business']),
      basePrice: 149.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'crm', 'crm-contacts', 'crm-tasks', 'chat', 'analytics',
      ]),
      isActive: true,
      sortOrder: 5,
    },
    {
      name: 'SaaS Starter',
      slug: 'saas-starter',
      description: 'Subscription SaaS template with auth, billing, dashboard, and user management.',
      previewImages: JSON.stringify(['/templates/saas-1.jpg']),
      category: 'saas',
      tags: JSON.stringify(['saas', 'subscription', 'startup']),
      basePrice: 199.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'subscriptions', 'payments', 'admin-dashboard', 'analytics', 'user-profiles',
      ]),
      isActive: true,
      sortOrder: 6,
    },
    {
      name: 'Community Platform',
      slug: 'community',
      description: 'Forums, social feed, groups, and membership-gated content.',
      previewImages: JSON.stringify(['/templates/community-1.jpg']),
      category: 'community',
      tags: JSON.stringify(['community', 'forums', 'social']),
      basePrice: 129.0,
      recommendedModuleIds: JSON.stringify([
        'authentication', 'community-forums', 'social-feed', 'user-groups', 'membership', 'gamification',
      ]),
      isActive: true,
      sortOrder: 7,
    },
  ];

  for (const template of templatesData) {
    await prisma.template.upsert({
      where: { slug: template.slug },
      update: template,
      create: template,
    });
  }
  console.log(`Seeded ${templatesData.length} application templates.`);

  const plansData = [
    {
      name: 'Bronze Cloud Hosting',
      description: 'Standard virtual node deployment with 10GB R2 storage and auto-renewing SSL.',
      type: 'hosting',
      price: 9.0,
      billingType: 'MONTHLY',
      currency: 'USD',
      features: JSON.stringify(['1 vCPU Node', '10GB Storage', 'Free SSL', 'DDoS Protection']),
      isActive: true,
      sortOrder: 1,
    },
    {
      name: 'Silver Pro Hosting',
      description: 'High performance dedicated instance with auto backup services and performance logs.',
      type: 'hosting',
      price: 29.0,
      billingType: 'MONTHLY',
      currency: 'USD',
      features: JSON.stringify(['2 vCPU / 4GB RAM', '50GB Storage', 'Daily Backups', 'Sentry Logs']),
      isActive: true,
      sortOrder: 2,
    },
    {
      name: 'Gold Software Maintenance',
      description: 'Includes regular code dependencies updates, monthly database cleanup and basic support.',
      type: 'maintenance',
      price: 49.0,
      billingType: 'MONTHLY',
      currency: 'USD',
      features: JSON.stringify(['Library Upgrades', 'DB Vacuuming', '24h Ticketing Response', 'Weekly Backups']),
      isActive: true,
      sortOrder: 3,
    },
    {
      name: 'Enterprise Maintenance & Support',
      description: 'Dedicated software engineering support with security audit logs and performance tuning.',
      type: 'maintenance',
      price: 199.0,
      billingType: 'MONTHLY',
      currency: 'USD',
      features: JSON.stringify(['SLA 2h Response', 'Performance Optimization', 'Security Monitoring', 'Perpetual SLA']),
      isActive: true,
      sortOrder: 4,
    },
  ];

  for (const plan of plansData) {
    await prisma.subscriptionPlan.upsert({
      where: { id: plan.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      update: { ...plan },
      create: {
        id: plan.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        ...plan,
      },
    });
  }
  console.log(`Seeded ${plansData.length} subscription plans.`);

  console.log('Database seeding finished successfully!');
}

main()
  .catch(e => {
    console.error('Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
