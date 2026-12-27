import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/health-101/labs")({
  head: () => ({
    meta: [
      { title: "Labs — Health 101 — Moringa Therapeutics" },
      {
        name: "description",
        content: "Learn about common laboratory panels and the clinical markers they measure.",
      },
      { property: "og:title", content: "Labs — Health 101 — Moringa Therapeutics" },
      {
        property: "og:description",
        content: "Learn about common laboratory panels and the clinical markers they measure.",
      },
    ],
  }),
  component: Labs,
});

const GROUPS = [
  {
    name: "Hematology",
    summary: "Blood cells and their characteristics.",
    tests: "Complete blood count (CBC), hemoglobin, hematocrit, red-cell indices, white-cell differential, and platelets.",
  },
  {
    name: "Iron studies",
    summary: "Iron availability, transport, and storage.",
    tests: "Ferritin, serum iron, transferrin or total iron-binding capacity (TIBC), and transferrin saturation.",
  },
  {
    name: "Metabolic and electrolyte panels",
    summary: "Electrolyte balance, glucose, and selected markers of organ function.",
    tests: "Basic metabolic panel (BMP) and comprehensive metabolic panel (CMP), including sodium, potassium, bicarbonate, glucose, and other panel-dependent measurements.",
  },
  {
    name: "Renal function",
    summary: "Markers used to assess kidney filtration and related function.",
    tests: "Creatinine, estimated glomerular filtration rate (eGFR), blood urea nitrogen (BUN), and urine albumin-to-creatinine ratio (uACR).",
  },
  {
    name: "Hepatic function",
    summary: "Enzymes, proteins, and related markers associated with the liver and biliary system.",
    tests: "ALT, AST, alkaline phosphatase (ALP), bilirubin, albumin, and sometimes GGT.",
  },
  {
    name: "Glycemic markers",
    summary: "Short- and longer-term indicators of blood glucose regulation.",
    tests: "Fasting plasma glucose, hemoglobin A1c (HbA1c), and, in selected contexts, an oral glucose tolerance test (OGTT).",
  },
  {
    name: "Lipid profile",
    summary: "Blood lipids used in cardiovascular risk assessment.",
    tests: "Total cholesterol, LDL-C, HDL-C, and triglycerides; some assessments also include non-HDL cholesterol or apolipoprotein B.",
  },
  {
    name: "Thyroid and endocrine",
    summary: "Hormones and related signals involved in metabolic and endocrine regulation.",
    tests: "TSH and free T4 are common thyroid tests; additional hormones depend on the clinical question.",
  },
  {
    name: "Inflammation and immune markers",
    summary: "Non-specific indicators that may help assess inflammation or immune activity.",
    tests: "C-reactive protein (CRP), high-sensitivity CRP (hs-CRP), erythrocyte sedimentation rate (ESR), and selected blood-cell measurements.",
  },
  {
    name: "Vitamins and micronutrients",
    summary: "Selected measurements of nutrient status.",
    tests: "Examples include vitamin B12, folate, 25-hydroxyvitamin D, and selected mineral measurements when clinically indicated.",
  },
] as const;

function Labs() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <Link
        to="/health-101"
        className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:hover:text-foreground"
      >
        ← Health 101
      </Link>

      <p className="mt-12 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        Health 101 / Labs
      </p>
      <h1 className="mt-5 text-5xl font-semibold leading-tight md:text-6xl">
        Laboratory testing.
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
        Laboratory tests measure substances, cells, proteins, and other indicators
        in blood, urine, and other specimens. The categories below are a guide to
        what common tests measure and the questions they may help clinicians investigate.
      </p>

      <section className="mt-14 grid gap-0 md:grid-cols-2">
        {GROUPS.map((group, index) => (
          <article
            key={group.name}
            className="border-t border-[color:var(--color-hairline)] py-7 md:pr-10"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-3 text-2xl font-medium">{group.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{group.summary}</p>
            <p className="mt-4 text-sm leading-relaxed">{group.tests}</p>
          </article>
        ))}
      </section>

      <aside className="mt-12 border-t border-[color:var(--color-hairline)] pt-8">
        <h2 className="text-xl font-medium">How to interpret a result</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          A laboratory value is only one part of a clinical picture. Interpretation
          depends on the reference interval and method used by the laboratory,
          symptoms, medical history, medications, age, and other results. A value
          outside a reference interval does not automatically establish a diagnosis,
          and a value inside it does not rule out every condition.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Some tests overlap categories. For example, iron studies are often ordered
          to investigate anemia but measure iron storage and transport rather than
          blood-cell counts themselves. The appropriate tests depend on the clinical
          question.
        </p>
      </aside>

      <p className="mt-10 border-t border-[color:var(--color-hairline)] pt-6 text-xs leading-relaxed text-muted-foreground">
        Educational information only. This page does not interpret personal results,
        diagnose disease, or replace advice from a qualified healthcare professional.
      </p>
    </main>
  );
}
