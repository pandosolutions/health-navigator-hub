export interface DietaryToxin {
  slug: string;
  title: string;
  subtitle: string;
  tier: "Tier 1" | "Tier 2";
  classification: string;
  source: string;
  dose: string;
  effect: string;
  evidence: string;
  marginOfExposure: string;
  doseResponse: string;
  regulatoryStatus: string;
  caveat: string;
  references: { label: string; url: string }[];
}

export const DIETARY_TOXINS: DietaryToxin[] = [
  {
    slug: "processed-meat",
    title: "Processed meat (nitrite-cured)",
    subtitle: "The food as consumed, not the individual additive",
    tier: "Tier 1",
    classification: "IARC Group 1 — established human carcinogen",
    source: "Bacon, ham, hot dogs, deli meats and cured sausages.",
    dose: "About 50 g per day is a commonly used unit of intake in prospective cohort analyses. This is a real-world dietary exposure, not an experimental high dose; individual intake varies.",
    effect: "Increased colorectal cancer risk.",
    evidence: "IARC found sufficient human evidence that eating processed meat causes colorectal cancer. Multiple independent prospective cohorts and evidence on carcinogenic compounds formed during processing and cooking support the evaluation.",
    marginOfExposure: "Not applicable as a conventional high-dose-to-low-dose extrapolation: the association has been measured at ordinary dietary intake in human studies.",
    doseResponse: "Yes. IARC reported an estimated 18% increase in relative colorectal cancer risk for each additional 50 g of processed meat consumed daily. Risk generally rises as intake increases.",
    regulatoryStatus: "Processed meat is legally sold in the US and EU; there is no general prohibition on consumption. Public-health and cancer-prevention guidance advises limiting intake.",
    caveat: "Group 1 describes confidence that the exposure causes cancer, not how large the risk is. An 18% relative increase is not an 18-percentage-point increase in lifetime risk; the absolute change depends on baseline risk and intake. The contributions of nitrite, heme iron, salt, and heterocyclic amines or polycyclic aromatic hydrocarbons formed during cooking remain difficult to separate.",
    references: [
      { label: "IARC — Q&A on red and processed meat and cancer", url: "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf" },
    ],
  },
  {
    slug: "alcohol",
    title: "Alcohol (ethanol)",
    subtitle: "An evidence benchmark, not an EWG-listed item",
    tier: "Tier 1",
    classification: "IARC Group 1 — established human carcinogen",
    source: "Beer, wine and spirits.",
    dose: "Increased risk of certain cancers can be detected at around one drink per day or less. In the US, a standard drink contains about 14 g of pure ethanol.",
    effect: "Alcohol consumption causes cancers of the mouth, pharynx, larynx, esophagus, liver, colorectum and female breast.",
    evidence: "IARC Group 1, based on sufficient evidence in humans. Acetaldehyde, produced during alcohol metabolism, can damage DNA by forming adducts. Genetic evidence involving alcohol-metabolizing enzymes such as ALDH2 supports the causal relationship, particularly for esophageal cancer, although it does not eliminate every possible source of confounding.",
    marginOfExposure: "Not applicable as a conventional animal-to-human extrapolation: the cancer risk is observed at doses people consume.",
    doseResponse: "Risk generally increases with consumption; a risk-free threshold has not been established for breast cancer.",
    regulatoryStatus: "Legal for adults, subject to applicable labeling, taxation and sale restrictions.",
    caveat: "Alcohol is included as a comparison anchor to illustrate what Tier 1 human evidence looks like, rather than as an item on the EWG food-additive list. Its inclusion does not imply that other substances in the same tier have the same magnitude of risk.",
    references: [
      { label: "National Cancer Institute — Alcohol and cancer risk", url: "https://www.cancer.gov/about-cancer/causes-prevention/risk/alcohol/alcohol-fact-sheet" },
      { label: "National Cancer Institute — Tobacco and alcohol monograph, chapter 5", url: "https://cancercontrol.cancer.gov/sites/default/files/2026-10/59633_NCI_Mon24_Chapter5_Final_FORMATTED_v4_508.pdf" },
    ],
  },
  {
    slug: "sodium-nitrite",
    title: "Sodium nitrite (E250)",
    subtitle: "A curing additive with a conditional carcinogenicity classification",
    tier: "Tier 2",
    classification: "IARC Group 2A — conditional on endogenous nitrosation",
    source: "Cured and processed meat; added to inhibit microbial growth, including the risk of botulism, and to preserve color and flavor.",
    dose: "The acceptable daily intake (ADI) is 0–0.07 mg/kg body weight/day, expressed as nitrite ion. Exposure from approved additive uses is generally within the ADI, although some high-exposure groups may approach or exceed it, particularly when all dietary sources are included.",
    effect: "Under conditions that favor endogenous nitrosation in the stomach, nitrite can contribute to the formation of N-nitroso compounds. Colorectal and gastric cancer are concerns under investigation; the independent cancer effect of added sodium nitrite is not established in humans.",
    evidence: "IARC Group 2A applies to ingested nitrate or nitrite under conditions that result in endogenous nitrosation. Evidence in humans for nitrite itself is limited (including for gastric cancer), with mechanistic support for nitrosation and animal evidence for some resulting compounds.",
    marginOfExposure: "Potentially narrow relative to the ADI for some high consumers. The ADI is a regulatory daily-exposure benchmark, not a measured cancer-effect dose or a formal cancer margin of exposure.",
    doseResponse: "Suggested for some endpoints in observational cohorts. NutriNet-Santé reported associations between additive nitrite intake and prostate cancer; its colorectal cancer estimates were imprecise and not statistically significant. A causal dose-response for isolated nitrite, separate from the meat matrix, has not been demonstrated.",
    regulatoryStatus: "Permitted under specified limits in the US and EU. The EU revised its maximum permitted nitrite and nitrate levels in 2023, with lower limits phased in from 2025 for many meat products.",
    caveat: "The Group 2A classification is conditional, not a blanket classification of nitrite in all situations. Naturally occurring vegetable nitrate is a different dietary context and has not shown the same association in the cited cohort. The effects of nitrite in cured meats are difficult to separate from the established processed-meat risk described in Tier 1.",
    references: [
      { label: "IARC — Ingested nitrate and nitrite, Monographs Vol. 94", url: "https://publications.iarc.who.int/112" },
      { label: "EFSA — Re-evaluation of nitrites and nitrates as food additives", url: "https://www.efsa.europa.eu/en/press/news/170615" },
      { label: "Chazelas et al. — NutriNet-Santé cohort (2022)", url: "https://pubmed.ncbi.nlm.nih.gov/35303088/" },
      { label: "European Commission — Regulation (EU) 2023/2108", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R2108" },
    ],
  },
];

export const DIETARY_TOXIN_SECTIONS = [
  { key: "source", title: "Source of toxin" },
  { key: "dose", title: "Dose consumed by humans" },
  { key: "effect", title: "Effect" },
  { key: "evidence", title: "Evidence strength" },
  { key: "marginOfExposure", title: "Margin of exposure" },
  { key: "doseResponse", title: "Dose-response gradient" },
  { key: "regulatoryStatus", title: "Regulatory status" },
  { key: "caveat", title: "Key caveat" },
] as const;
