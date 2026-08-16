/**
 * Seed script.
 * - Creates the bootstrap admin user (idempotent).
 * - Seeds services, industries, technology, demonstrations and insights
 *   from the central content module so the DB mirrors the site content.
 * - Inserts clearly-marked DEMO leads so the admin dashboard is not empty.
 *
 * Run: npm run seed
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import {
  serviceCategories,
  industries,
  technologyCapabilities,
  demonstrations,
  insightPosts,
} from "../src/lib/content";
import { adminBootstrap } from "../src/lib/config";

const prisma = new PrismaClient();

async function seedAdmin() {
  const email = adminBootstrap.email.toLowerCase();
  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin user already exists: ${email}`);
    return;
  }
  const passwordHash = await bcrypt.hash(adminBootstrap.password, 12);
  await prisma.adminUser.create({
    data: {
      name: adminBootstrap.name,
      email,
      passwordHash,
      role: "super_admin",
      isActive: true,
    },
  });
  console.log(`Created admin user: ${email}`);
  console.log(`Password: (from ADMIN_BOOTSTRAP_PASSWORD in .env)`);
}

async function seedServices() {
  for (const cat of serviceCategories) {
    for (const s of cat.services) {
      await prisma.service.upsert({
        where: { slug: s.slug },
        update: {
          category: cat.name,
          name: s.name,
          description: s.description,
          capabilities: s.capabilities,
          icon: s.icon,
        },
        create: {
          slug: s.slug,
          category: cat.name,
          name: s.name,
          description: s.description,
          capabilities: s.capabilities,
          icon: s.icon,
        },
      });
    }
  }
  console.log(`Seeded ${serviceCategories.reduce((n, c) => n + c.services.length, 0)} services`);
}

async function seedIndustries() {
  for (const ind of industries) {
    await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: {
        name: ind.name,
        tagline: ind.tagline,
        challenges: ind.challenges,
        opportunities: ind.opportunities,
        capabilities: ind.capabilities,
        exampleSolutions: ind.exampleSolutions,
      },
      create: {
        slug: ind.slug,
        name: ind.name,
        tagline: ind.tagline,
        challenges: ind.challenges,
        opportunities: ind.opportunities,
        capabilities: ind.capabilities,
        exampleSolutions: ind.exampleSolutions,
      },
    });
  }
  console.log(`Seeded ${industries.length} industries`);
}

async function seedTechnology() {
  let count = 0;
  for (const cat of technologyCapabilities) {
    for (const t of cat.items) {
      const existing = await prisma.technology.findFirst({
        where: { category: cat.category, name: t.name },
      });
      if (!existing) {
        await prisma.technology.create({
          data: { category: cat.category, name: t.name, description: t.description ?? null },
        });
        count++;
      }
    }
  }
  console.log(`Seeded ${count} technology entries`);
}

async function seedCaseStudies() {
  for (const d of demonstrations) {
    await prisma.caseStudy.upsert({
      where: { slug: d.slug },
      update: {
        title: d.title,
        type: "DEMONSTRATION",
        industry: d.industry,
        challenge: d.challenge,
        approach: d.approach,
        solution: d.solution,
        technology: d.technology,
        outcome: d.outcome,
      },
      create: {
        slug: d.slug,
        title: d.title,
        type: "DEMONSTRATION",
        industry: d.industry,
        challenge: d.challenge,
        approach: d.approach,
        solution: d.solution,
        technology: d.technology,
        outcome: d.outcome,
        publishedAt: new Date(),
      },
    });
  }
  console.log(`Seeded ${demonstrations.length} demonstrations`);
}

async function seedInsights() {
  for (const p of insightPosts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        excerpt: p.excerpt,
        content: p.content,
        category: p.category,
        author: p.author,
        readingMinutes: p.readingMinutes,
        tags: p.tags,
        status: "PUBLISHED",
        publishedAt: new Date(p.date),
      },
      create: {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: p.content,
        category: p.category,
        author: p.author,
        readingMinutes: p.readingMinutes,
        tags: p.tags,
        status: "PUBLISHED",
        publishedAt: new Date(p.date),
      },
    });
  }
  console.log(`Seeded ${insightPosts.length} insights`);
}

async function seedDemoLeads() {
  const existing = await prisma.lead.count();
  if (existing > 0) {
    console.log(`Leads already present (${existing}). Skipping demo leads.`);
    return;
  }

  const demos: Array<Record<string, unknown>> = [
    {
      ref: "SOL-2026-000001",
      status: "QUALIFIED",
      priority: "HIGH",
      source: "linkedin",
      fullName: "Aarav Sharma",
      email: "aarav@example.in",
      phone: "+91 9800000001",
      company: "Northwind Retail",
      country: "India",
      city: "Mumbai",
      projectTitle: "Headless commerce platform",
      projectDescription:
        "We want to rebuild our storefront headless with a modern checkout and admin. The current platform is slow and hard to extend.",
      services: ["Web Application", "Website / E-commerce", "Cloud / DevOps"],
      budget: "₹10 Lakhs – ₹25 Lakhs",
      timeline: "3–6 Months",
      engagement: "Fixed Project",
      cloud: "AWS",
    },
    {
      ref: "SOL-2026-000002",
      status: "PROPOSAL",
      priority: "URGENT",
      source: "google",
      fullName: "Priya Nair",
      email: "priya@example.com",
      phone: "+91 9800000002",
      company: "Lumen Health",
      country: "India",
      city: "Bengaluru",
      projectTitle: "AI patient support assistant",
      projectDescription:
        "We need a grounded AI assistant to answer patient questions from our documentation and hand off to agents with full context.",
      services: ["AI / Generative AI", "AI Agent / Automation"],
      budget: "₹5 Lakhs – ₹10 Lakhs",
      timeline: "1–3 Months",
      engagement: "Dedicated Team",
      cloud: "Azure",
    },
    {
      ref: "SOL-2026-000003",
      status: "NEW",
      priority: "MEDIUM",
      source: "referral",
      fullName: "Rahul Verma",
      email: "rahul@example.com",
      company: "Verma Logistics",
      country: "India",
      city: "Delhi",
      projectTitle: "Dispatch automation",
      projectDescription:
        "Manual dispatch coordination is slow and error-prone. We want to automate routing and notifications.",
      services: ["AI Agent / Automation", "Custom Software"],
      budget: "₹2 Lakhs – ₹5 Lakhs",
      timeline: "1–3 Months",
      engagement: "Fixed Project",
    },
    {
      ref: "SOL-2026-000004",
      status: "CONTACTED",
      priority: "MEDIUM",
      source: "organic",
      fullName: "Sara Khan",
      email: "sara@example.com",
      company: "Bright SaaS",
      country: "United States",
      city: "Austin",
      projectTitle: "Multi-tenant SaaS admin platform",
      projectDescription:
        "We need an admin platform for tenant management, billing, support and operational analytics.",
      services: ["SaaS Product", "Cloud / DevOps"],
      budget: "₹25 Lakhs+",
      timeline: "3–6 Months",
      engagement: "Dedicated Team",
      cloud: "AWS",
    },
    {
      ref: "SOL-2026-000005",
      status: "WON",
      priority: "HIGH",
      source: "linkedin",
      fullName: "Dev Patel",
      email: "dev@example.in",
      company: "Patel Manufacturing",
      country: "India",
      city: "Ahmedabad",
      projectTitle: "Production monitoring dashboard",
      projectDescription:
        "We want real-time visibility into production lines with anomaly detection.",
      services: ["Data & Analytics", "Cloud / DevOps"],
      budget: "₹5 Lakhs – ₹10 Lakhs",
      timeline: "1–3 Months",
      engagement: "Fixed Project",
      contractValue: 850000,
    },
    {
      ref: "SOL-2026-000006",
      status: "LOST",
      priority: "LOW",
      source: "direct",
      fullName: "John Lee",
      email: "john@example.com",
      company: "Lee & Co",
      country: "Singapore",
      projectTitle: "Website redesign",
      projectDescription: "Looking for a modern marketing website with CMS.",
      services: ["Website / E-commerce", "Digital Marketing"],
      budget: "Under ₹50,000",
      timeline: "Immediately",
      engagement: "Fixed Project",
      lostReason: "Budget",
    },
  ];

  for (const d of demos) {
    await prisma.lead.create({
      data: {
        referenceNumber: d.ref as string,
        status: d.status as never,
        priority: d.priority as never,
        source: d.source as string,
        fullName: d.fullName as string,
        email: d.email as string,
        phone: d.phone as string | null ?? null,
        company: d.company as string,
        country: d.country as string,
        city: (d.city as string) ?? null,
        projectTitle: d.projectTitle as string,
        projectDescription: d.projectDescription as string,
        budgetRange: (d.budget as string) ?? null,
        timeline: (d.timeline as string) ?? null,
        engagementType: ((d.engagement as string) ?? "Not Sure")
          .toUpperCase()
          .replace(/ /g, "_") as never,
        cloudPlatform: (d.cloud as string) ?? null,
        consent: true,
        contractValue: d.contractValue ? Number(d.contractValue) : null,
        lostReason: (d.lostReason as string) ?? null,
        createdAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000),
        services: {
          create: (d.services as string[]).map((s) => ({ service: s })),
        },
        activities: { create: [{ type: "CREATED", summary: "Demo lead seeded" }] },
        statusHistory: { create: [{ toStatus: d.status as never }] },
      },
    });
  }
  console.log(`Seeded ${demos.length} demo leads (clearly demo data)`);
}

async function main() {
  console.log("Seeding Solvopus database…");
  await seedAdmin();
  await seedServices();
  await seedIndustries();
  await seedTechnology();
  await seedCaseStudies();
  await seedInsights();
  await seedDemoLeads();
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
