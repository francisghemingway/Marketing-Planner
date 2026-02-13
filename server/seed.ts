import { db } from "./db";
import { departments, submissions } from "@shared/schema";
import { sql } from "drizzle-orm";

const DEPARTMENTS = [
  { name: "Brand", division: "Engagement" },
  { name: "CT&LS", division: "Engagement" },
  { name: "EDI", division: "People" },
  { name: "Finance", division: "Finance & Resources" },
  { name: "Fundraising", division: "Fundraising" },
  { name: "Marketing", division: "Engagement" },
  { name: "Patient Information", division: "Engagement" },
  { name: "Patient Services", division: "Engagement" },
  { name: "People Team", division: "People" },
  { name: "PPA", division: "Policy & Public Affairs" },
  { name: "Register Development", division: "Engagement" },
  { name: "Strategy & Planning", division: "Strategy" },
  { name: "Youth & Supporter", division: "Engagement" },
];

const SEED_SUBMISSIONS = [
  {
    activity: "Annual regular giving recruitment via Face to Face campaign",
    deliveryDate: "July - November 2026",
    workType: "BAU",
    scope: "Update/Refresh",
    functionsRequired: ["Studio", "Web"],
    status: "Confirmed",
    emailDetails: null,
    webDetails: "Anthony Nolan main websites - F2F page update",
    studioDetails: "Copy refreshes and minor creative updates for F2F materials as required. Assets previously developed and updated iteratively.",
    generalNotes: "Exact requirements to be decided (eg. storyteller may stay the same)",
    submittedBy: "Sarah Mitchell",
    deptName: "Fundraising",
  },
  {
    activity: "Weekly Lottery Ads 2027 - Recruitment of lottery players via meta ads",
    deliveryDate: "January - February 2027",
    workType: "BAU",
    scope: "New",
    functionsRequired: ["Studio"],
    status: "Confirmed",
    emailDetails: null,
    webDetails: null,
    studioDetails: "Copy and design refresh for existing digital assets as well as new assets to be created in accordance with results analysis",
    generalNotes: "Dependent on final creative sign-off and media scheduling",
    submittedBy: "Tom Reynolds",
    deptName: "Fundraising",
  },
  {
    activity: "Brand guidelines review and updates including partnerships, CT&LS and Marrow",
    deliveryDate: "Quarterly - Apr, Jul, Oct, Jan",
    workType: "BAU",
    scope: "Update/Refresh",
    functionsRequired: ["Studio"],
    status: "Confirmed",
    emailDetails: null,
    webDetails: null,
    studioDetails: "Review and update brand guidelines documentation. Flexible duration. Design and copy support needed.",
    generalNotes: null,
    submittedBy: "Emma Clarke",
    deptName: "Brand",
  },
  {
    activity: "Youth campaign continuation - go live January",
    deliveryDate: "January 2026",
    workType: "New",
    scope: "New",
    functionsRequired: ["Studio", "Email", "Web"],
    status: "Confirmed",
    emailDetails: "Automated email journey supporting campaign launch. Email team to advise on best approach. Approximately 4-6 emails.",
    webDetails: "Campaign landing page required with registration form",
    studioDetails: "Full creative campaign assets - social, print, digital. Continuation of work from Q3.",
    generalNotes: "Continuation of work from Q3 to go live Jan time",
    submittedBy: "India Patel",
    deptName: "Youth & Supporter",
  },
  {
    activity: "Onboarding Journey for cold audiences from future marketing lead gen campaigns",
    deliveryDate: "Q1 2026-27",
    workType: "New",
    scope: "Update/Refresh",
    functionsRequired: ["Studio", "Email"],
    status: "Confirmed",
    emailDetails: "Will reuse the Omaze journey but happy to hear suggestions. Eight emails, automated journey. I will build it.",
    webDetails: null,
    studioDetails: "Copy will need to be reviewed to make sure it is still relevant",
    generalNotes: "This journey will serve cold audiences coming from future marketing lead gen campaign, PS no shows, SLF enquirers, etc",
    submittedBy: "Carlos Fernandez",
    deptName: "Patient Services",
  },
  {
    activity: "Pride 2026 communications and materials",
    deliveryDate: "June 2026",
    workType: "BAU",
    scope: "Update/Refresh",
    functionsRequired: ["Studio", "Web", "Email"],
    status: "Confirmed",
    emailDetails: "Internal and external comms emails for Pride month. Approximately 3 emails.",
    webDetails: "Update Pride page with new content and year-specific messaging",
    studioDetails: "Social media graphics, internal posters, digital assets for Pride month",
    generalNotes: "Align with wider organisational EDI calendar",
    submittedBy: "Amy Dawson",
    deptName: "EDI",
  },
  {
    activity: "Annual Report 2025-26 design and production",
    deliveryDate: "September 2026",
    workType: "BAU",
    scope: "New",
    functionsRequired: ["Studio", "Web"],
    status: "Confirmed",
    emailDetails: null,
    webDetails: "Online version of the annual report with interactive elements",
    studioDetails: "Full design and copy support for print and digital annual report. Major piece of work requiring significant studio time.",
    generalNotes: "Cross-departmental project. Finance and Strategy teams both contributing content.",
    submittedBy: "Kate Brown",
    deptName: "Finance",
  },
  {
    activity: "TC newsletter welcome journey for new HCP subscribers",
    deliveryDate: "Q2 2026-27",
    workType: "New",
    scope: "New",
    functionsRequired: ["Studio", "Email"],
    status: "Tentative",
    emailDetails: "Series of 3 emails delivered across the first month covering basics of AN, how we can support them, and the HCP offering. Marketing Executive can build emails but support from email and data team needed for automation.",
    webDetails: null,
    studioDetails: "Email header and supporting images. Potential copywriting support and proofing for high-value content.",
    generalNotes: "When a HCP signs up to the TC newsletter they automatically receive monthly newsletter. Want to steward audience first.",
    submittedBy: "Eslah Johari",
    deptName: "Patient Services",
  },
  {
    activity: "Organisational strategy refresh - messaging and communications plan",
    deliveryDate: "Q3 2026-27",
    workType: "New",
    scope: "New",
    functionsRequired: ["Studio", "Web", "Email"],
    status: "Tentative",
    emailDetails: "Internal launch email to all staff. External comms to key stakeholders.",
    webDetails: "New strategy page and supporting content across website",
    studioDetails: "Full brand refresh for strategy materials - presentations, documents, infographics",
    generalNotes: "Dependent on strategy sign-off timeline. May shift to later in the year.",
    submittedBy: "Amy Dawson",
    deptName: "Strategy & Planning",
  },
  {
    activity: "Register experience programme ongoing support - donor interventions",
    deliveryDate: "Year round",
    workType: "BAU",
    scope: "Update/Refresh",
    functionsRequired: ["Studio", "Email", "Web"],
    status: "Confirmed",
    emailDetails: "Review of existing Reg Exp emails to update content. Reactive support as needed.",
    webDetails: "Website updates as needed for donor experience improvements",
    studioDetails: "Capacity to be reactive to the needs of our donors, develop interventions that improve donor availability",
    generalNotes: "Ongoing support - capacity needed to be reactive throughout the year",
    submittedBy: "Catherine Hall",
    deptName: "Register Development",
  },
];

export async function seedDatabase() {
  const existingDepts = await db.select().from(departments);
  if (existingDepts.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("Seeding database...");

  const createdDepts = await db.insert(departments).values(DEPARTMENTS).returning();
  const deptMap = new Map(createdDepts.map((d) => [d.name, d.id]));

  for (const sub of SEED_SUBMISSIONS) {
    const departmentId = deptMap.get(sub.deptName);
    if (!departmentId) continue;
    await db.insert(submissions).values({
      departmentId,
      activity: sub.activity,
      deliveryDate: sub.deliveryDate,
      workType: sub.workType,
      scope: sub.scope,
      functionsRequired: sub.functionsRequired,
      status: sub.status,
      emailDetails: sub.emailDetails,
      webDetails: sub.webDetails,
      studioDetails: sub.studioDetails,
      generalNotes: sub.generalNotes,
      submittedBy: sub.submittedBy,
    });
  }

  console.log(`Seeded ${createdDepts.length} departments and ${SEED_SUBMISSIONS.length} submissions`);
}
