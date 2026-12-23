/**
 * Conditions listed on /therapeutics-by-disease, shown in alphabetical order.
 * Each gets its own page at /therapeutics-by-disease/{slug}.
 */
const NAMES = [
  "Alzheimer's Disease",
  "Anemia",
  "Anxiety",
  "Arthritis",
  "Asthma",
  "Cancer",
  "Chronic Kidney Disease",
  "Chronic Obstructive Pulmonary Disease (COPD)",
  "Depression",
  "Fatty Liver Disease",
  "Gastroesophageal Reflux Disease (GERD)",
  "Gout",
  "Heart Disease",
  "High Cholesterol",
  "Hypertension",
  "Hypothyroidism",
  "Irritable Bowel Syndrome (IBS)",
  "Obesity",
  "Osteoporosis",
  "Polycystic Ovary Syndrome (PCOS)",
  "Stroke",
  "Type 2 Diabetes",
];

const slugify = (name: string) =>
  name
    .replace(/\s*\(.*\)/, "")
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-");

export const CONDITIONS = [...NAMES]
  .sort((a, b) => a.localeCompare(b))
  .map((name) => ({ name, slug: slugify(name) }));

export const conditionBySlug = (slug: string) => CONDITIONS.find((c) => c.slug === slug) ?? null;
