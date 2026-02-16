export const DEPARTMENTS = [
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
] as const;

export const WORK_TYPES = ["BAU", "New"] as const;

export const SCOPE_OPTIONS = ["New", "Update/Refresh", "Unsure"] as const;

export const FUNCTIONS = ["Studio", "Email", "Web"] as const;

export const STATUS_OPTIONS = ["Confirmed", "Tentative"] as const;

export const APPROVAL_STATUSES = ["approved", "pending", "sent_back"] as const;

export const QUARTERS = [
  "Q1 (Apr - Jun)",
  "Q2 (Jul - Sep)",
  "Q3 (Oct - Dec)",
  "Q4 (Jan - Mar)",
] as const;

export const QUARTER_VALUES = ["Q1", "Q2", "Q3", "Q4"] as const;
