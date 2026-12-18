export const insightTopics = ["AI & Adoption", "Workforce Intelligence", "Leadership", "Governance", "Future of Work"] as const;
export const insightGeographies = ["Global", "UK", "Sri Lanka"] as const;
export const insightFormats = ["Article", "Perspective", "Research Note", "White Paper", "Research", "Framework", "Guide"] as const;
export const insightStatuses = ["Draft", "Published"] as const;
export const regionalThemes = ["Data & Trust", "Workforce & Growth", "AI & Transformation"] as const;
export const insightRegions = ["Buckinghamshire"] as const;

export type InsightTopic = (typeof insightTopics)[number];
export type InsightGeography = (typeof insightGeographies)[number];
export type InsightFormat = (typeof insightFormats)[number];
export type InsightStatus = (typeof insightStatuses)[number];
export type RegionalTheme = (typeof regionalThemes)[number];
export type InsightRegion = (typeof insightRegions)[number];

export interface InsightDownload {
    file: string;
    label: string;
    version?: string;
}

export interface InsightReference {
    label: string;
    url: string;
}

export interface InsightResearchMetadata {
    methodology?: string;
    sampleSize?: string;
    fieldworkDates?: string;
    respondentProfile?: string;
    businessSize?: string;
    sector?: string;
    findings?: string[];
    limitations?: string;
}

export interface InsightLongFormMetadata {
    executiveSummary?: string;
    keyFindings?: string[];
    sections?: string[];
}

export interface InsightRegulatoryMetadata {
    jurisdiction: string;
    reviewStatus?: string;
    disclaimer?: string;
}

interface InsightBase {
    title: string;
    displayTitle?: string;
    regionalTitle?: string;
    slug: string;
    subtitle?: string;
    summary?: string;
    published?: string;
    updated?: string;
    author?: string;
    readTime?: string;
    topic: InsightTopic;
    secondaryTopics?: InsightTopic[];
    geography: InsightGeography;
    region?: InsightRegion;
    theme?: RegionalTheme;
    audience: string[];
    format: InsightFormat;
    featured: boolean;
    status: InsightStatus;
    version?: string;
    download?: InsightDownload;
    references?: InsightReference[];
    advisoryPath?: { label: string; href: string };
    research?: InsightResearchMetadata;
    longForm?: InsightLongFormMetadata;
    regulatory?: InsightRegulatoryMetadata;
}

export interface PublishedInsight extends InsightBase {
    status: "Published";
    summary: string;
    published: string;
    author: string;
    readTime?: string;
}

export interface DraftInsight extends InsightBase {
    status: "Draft";
}

export type Insight = PublishedInsight | DraftInsight;

export type EditorialInsight = Insight & { summary: string; author: string };

export const ghostsInsight: EditorialInsight = {
    title: "The ghosts of 1987: why doesn’t time saved with AI always reach the bottom line?",
    slug: "the-ghosts-of-1987",
    summary: "AI is helping people get through their work faster. I’m increasingly interested in what happens to the time we save, who decides how it is used and whether the business is any better off as a result.",
    author: "Gishan Nissanka",
    readTime: "10 min read",
    topic: "AI & Adoption",
    secondaryTopics: ["Workforce Intelligence", "Leadership"],
    geography: "Global",
    audience: ["Business leaders", "HR leaders"],
    format: "Article",
    featured: false,
    status: "Draft",
};

export const insightRecords: Insight[] = [
    ghostsInsight,
    {
        title: "The illusion of human control: are we quietly outsourcing judgement to AI?",
        slug: "illusion-of-human-control",
        summary: "AI is helping organisations make decisions faster. But are we strengthening human judgement or gradually losing the ability to exercise it? Drawing on an Oxford seminar and practical workplace examples, Gishan Nissanka explores the implications for AI governance, leadership and workforce capability.",
        published: "2026-12-10",
        author: "Gishan Nissanka",
        readTime: "10 min read",
        topic: "Governance",
        secondaryTopics: ["Leadership", "Workforce Intelligence"],
        geography: "Global",
        audience: ["Business leaders", "HR leaders"],
        format: "Article",
        featured: false,
        status: "Published",
    },
    {
        title: "Buckinghamshire's AI readiness: the opportunity, the skills gap and what businesses need to do next",
        regionalTitle: "Buckinghamshire's AI readiness",
        slug: "buckinghamshire-ai-readiness",
        subtitle: "What Buckinghamshire's 2026 Local Skills Improvement Plan tells us about AI adoption, workforce readiness and the challenge facing local businesses.",
        summary: "What the county's Local Skills Improvement Plan reveals about AI adoption, workforce capability and the opportunity for local businesses.",
        published: "2026-12-01",
        author: "Gishan Nissanka",
        readTime: "8 min read",
        topic: "AI & Adoption",
        geography: "UK",
        region: "Buckinghamshire",
        theme: "AI & Transformation",
        audience: ["Business leaders", "SMEs", "HR leaders"],
        format: "Perspective",
        featured: false,
        status: "Published",
        references: [
            { label: "Buckinghamshire Local Skills Improvement Plan (LSIP 2.0), 2026–2029, Buckinghamshire Business First. Particularly pages 3, 12 and 14, and the priority sector analysis.", url: "https://bbf.uk.com/business-support/local-skills-improvement-plan" },
            { label: "Buckinghamshire Local Skills Improvement Plan 2.0, Annex A: Further Explanatory Information on Skills Needs, Buckinghamshire Business First.", url: "https://d1theeqoo0tk1x.cloudfront.net/aa/1783613581-97aa5c422a033c3074fb3839ad823a77-download.pdf" },
            { label: "Buckinghamshire's Economic Growth Plan, Buckinghamshire Growth Board, May 2026 version.", url: "https://media.buckinghamshire.gov.uk/documents/GD002638_Buckinghamshire_Economic_Strategy_Digital_May_2026.pdf" },
        ],
    },
    {
        title: "Using AI Safely at Work: 10 Practical Questions Answered",
        slug: "safe-ai-at-work",
        summary: "Clear answers to ten common questions about ChatGPT, Copilot, sensitive information, governance, HR use cases and measuring value.",
        published: "2026-07-31",
        updated: "2026-07-31",
        author: "Gishan Nissanka",
        readTime: "12 min read",
        topic: "AI & Adoption",
        geography: "Global",
        audience: ["Employees", "HR leaders", "Business leaders"],
        format: "Guide",
        featured: true,
        status: "Published",
        references: [
            { label: "OpenAI — Business data privacy, security and compliance", url: "https://openai.com/business-data/" },
            { label: "UK Government — Guidance to civil servants on use of generative AI", url: "https://www.gov.uk/government/publications/guidance-to-civil-servants-on-use-of-generative-ai/guidance-to-civil-servants-on-use-of-generative-ai" },
            { label: "ICO — Accountability and governance implications of AI", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/what-are-the-accountability-and-governance-implications-of-ai/" },
            { label: "Microsoft — Enterprise data protection in Microsoft 365 Copilot", url: "https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection" },
            { label: "NCSC — Guidelines for secure AI system development", url: "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/introduction" },
        ],
        advisoryPath: { label: "Explore AI & Transformation", href: "/advisory/ai-strategy/" },
    },
    {
        title: "PDPA for CHROs",
        subtitle: "What Sri Lankan HR leaders need to prepare before 1 January 2027",
        slug: "pdpa-for-chros",
        summary: "A practical guide to the employee-data, governance, technology and leadership questions Sri Lankan CHROs should address before key provisions of the PDPA come into operation.",
        published: "2026-10-03",
        updated: "2026-10-03",
        author: "Gishan Nissanka",
        topic: "Governance",
        geography: "Sri Lanka",
        theme: "Data & Trust",
        audience: ["CHROs", "HR leaders", "Business leaders"],
        format: "Guide",
        featured: false,
        status: "Published",
        download: {
            file: "/resources/sri-lanka/pdpa-for-chros-infographic.png",
            label: "Download the PDPA for CHROs infographic",
        },
        references: [
            { label: "Personal Data Protection Act, No. 9 of 2022 — Data Protection Authority of Sri Lanka", url: "https://www.dpa.gov.lk/acts/Data%20Protection%20Act%20SL%20-%20English%20(2).pdf" },
            { label: "Personal Data Protection (Amendment) Act, No. 22 of 2025", url: "https://www.dpa.gov.lk/acts/22-2025_E_251104_201549%20%281%29.pdf" },
            { label: "Extraordinary Gazette No. 2498/16 — 22 July 2026", url: "https://www.documents.gov.lk/view/egz/egz_2026.html" },
            { label: "Data Protection Authority of Sri Lanka", url: "https://www.dpa.gov.lk/" },
        ],
        advisoryPath: { label: "Explore AI & Transformation", href: "/advisory/ai-strategy/" },
        regulatory: {
            jurisdiction: "Sri Lanka",
            reviewStatus: "Published",
            disclaimer: "This guide is intended to support practical organisational thinking and does not constitute legal advice. Organisations should obtain appropriate legal advice on their specific obligations under Sri Lankan law.",
        },
    },
    {
        title: "Think Different. Think AI.",
        subtitle: "What two weeks in Sri Lanka taught me about moving from AI ambition to execution",
        slug: "think-different-think-ai-sri-lanka",
        summary: "A field view from two weeks in Sri Lanka on moving from AI ambition to execution through work design, ownership, governance, capability and measurement.",
        published: "2026-10-26",
        author: "Gishan Nissanka",
        readTime: "10 min read",
        topic: "AI & Adoption",
        geography: "Sri Lanka",
        theme: "AI & Transformation",
        audience: ["Business leaders", "HR leaders", "Technology leaders"],
        format: "Article",
        featured: false,
        status: "Published",
        references: [
            { label: "Sri Lanka National AI Strategy — Ministry of Digital Economy", url: "https://web.archive.org/web/20251023002513id_/https://mode.gov.lk/assets/files/National_AI_strategy_for_Sri_Lanka-08a88c78d541a0746aeb8c71ed312231.pdf" },
            { label: "Sri Lanka Budget Speech 2026", url: "https://www.media.gov.lk/media-gallery/latest-news/3497-full-budget-speech-2026" },
            { label: "Sri Lanka launches UNESCO’s AI Readiness Assessment Methodology", url: "https://www.unesco.org/en/articles/sri-lanka-launches-unescos-ai-readiness-assessment-methodology-ram" },
            { label: "Microsoft and LinkedIn 2024 Work Trend Index", url: "https://news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/" },
            { label: "Data Protection Authority of Sri Lanka — commencement notice", url: "https://dpa.gov.lk/notice.php?q=2025" },
            { label: "CIPM National HR Conference 2026 opens with call to strengthen human capabilities alongside AI — Daily FT", url: "https://www.ft.lk/hr/CIPM-s-National-HR-Conference-2026-opens-with-call-to-strengthen-human-capabilities-alongside-AI/47-798955" },
        ],
        advisoryPath: { label: "Explore AI & Transformation", href: "/advisory/ai-strategy/" },
    },
    {
        title: "Measuring AI governance: what boards should ask for instead of a policy",
        subtitle: "A policy shows intent. Evidence shows control.",
        slug: "measuring-ai-governance-board-scorecard",
        summary: "A practical board-level guide to measuring whether AI governance is working, with evidence, scorecard questions and a 90-day starting point.",
        published: "2026-11-08",
        author: "Gishan Nissanka",
        readTime: "10 min read",
        topic: "Governance",
        geography: "Global",
        audience: ["Board members", "Executive leaders", "Risk and governance leaders"],
        format: "Article",
        featured: false,
        status: "Published",
        references: [
            { label: "Microsoft and LinkedIn — 2024 Work Trend Index", url: "https://news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/" },
            { label: "PagerDuty — Shadow AI Workplace Survey 2026", url: "https://www.pagerduty.com/newsroom/shadow-ai-workplace-survey-2026/" },
            { label: "Samsung bans generative AI use after employee data leaks — Bloomberg", url: "https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak" },
            { label: "Harvard Business School — Navigating the Jagged Technological Frontier", url: "https://aiinstitute.hbs.edu/navigating-the-jagged-technological-frontier/" },
            { label: "Harvard Business School — Is AI Making Your Team Lazy?", url: "https://aiinstitute.hbs.edu/is-ai-making-your-team-lazy/" },
            { label: "Australian Government — Targeted Compliance Framework Assurance Review", url: "https://www.dewr.gov.au/assuring-integrity-targeted-compliance-framework/resources/targeted-compliance-framework-assurance-review-final-report" },
            { label: "Deloitte to partially refund Australian government for report errors — Associated Press", url: "https://apnews.com/article/ab54858680ffc4ae6555b31c8fb987f3" },
            { label: "Overriding of Drug Safety Alerts in Computerized Physician Order Entry", url: "https://doi.org/10.1016/j.ijmedinf.2005.08.008" },
            { label: "EU AI Act — Regulation (EU) 2024/1689", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng" },
            { label: "Digital Omnibus on AI — Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng" },
            { label: "European Commission — First harmonised standard supporting the AI Act", url: "https://digital-strategy.ec.europa.eu/en/library/first-harmonised-standard-supporting-ai-act-published-official-journal" },
            { label: "ISO/IEC 42001:2023 — AI management systems", url: "https://www.iso.org/standard/42001" },
            { label: "Sri Lanka Personal Data Protection Act, No. 9 of 2022", url: "https://www.dpa.gov.lk/acts/Data%20Protection%20Act%20SL%20-%20English%20%282%29.pdf" },
            { label: "Data Protection Authority of Sri Lanka — commencement notice", url: "https://www.dpa.gov.lk/notice.php" },
        ],
        advisoryPath: { label: "Explore AI & Transformation", href: "/advisory/ai-strategy/" },
    },
    {
        title: "Hard data, soft content: why your HR AI needs organisational intelligence",
        slug: "hr-ai-organisational-intelligence",
        summary: "HR AI works when employee data and organisational knowledge connect. A practical look at data foundations, governed content, RAG and workforce intelligence.",
        published: "2026-11-17",
        author: "Gishan Nissanka",
        topic: "Workforce Intelligence",
        secondaryTopics: ["AI & Adoption"],
        geography: "UK",
        audience: ["HR leaders", "Technology leaders", "Business leaders"],
        format: "Article",
        featured: false,
        status: "Published",
        references: [
            { label: "GOV.UK — Eligibility to claim unfair dismissal", url: "https://www.gov.uk/dismiss-staff/eligibility-to-claim-unfair-dismissal" },
            { label: "The Employment Rights Act 2025 (Commencement No. 4 and Transitional and Saving Provisions) Regulations 2026", url: "https://www.legislation.gov.uk/uksi/2026/559/made/data.html" },
            { label: "McKinsey Global Institute — The social economy: Unlocking value and productivity through social technologies", url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-social-economy" },
            { label: "Gartner — Data Quality: Why It Matters and How to Achieve It", url: "https://www.gartner.com/en/data-analytics/topics/data-quality" },
            { label: "Oxford Economics — The Cost of Brain Drain", url: "https://www.oxfordeconomics.com/resource/the-cost-of-brain-drain/" },
            { label: "ICO — A brief guide to international transfers", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-brief-guide-to-international-transfers/" },
        ],
        advisoryPath: { label: "Explore Workforce Intelligence", href: "/advisory/workforce-intelligence/" },
    },
    {
        title: "Why Experience Alone Does Not Prepare Leaders for Difficult Conversations",
        displayTitle: "Why experience alone does not prepare leaders for difficult conversations",
        subtitle: "Deliberate practice can help leaders move from knowing what to say to being ready for what happens next.",
        slug: "difficult-conversations-deliberate-practice",
        summary: "Why leadership experience alone is not enough. How deliberate practice and AI-enabled rehearsal can help leaders prepare for difficult conversations.",
        published: "2026-11-26",
        author: "Gishan Nissanka",
        topic: "Leadership",
        secondaryTopics: ["AI & Adoption"],
        geography: "Global",
        audience: ["Business leaders", "HR leaders", "Leadership development teams"],
        format: "Article",
        featured: false,
        status: "Published",
        advisoryPath: { label: "Explore Leadership Advisory & Development", href: "/advisory/leadership/" },
    },
    {
        title: "What Sri Lankan Companies Can Learn From GDPR",
        slug: "what-sri-lankan-companies-can-learn-from-gdpr",
        topic: "Governance",
        geography: "Sri Lanka",
        theme: "Data & Trust",
        audience: [],
        format: "Article",
        featured: false,
        status: "Draft",
        regulatory: { jurisdiction: "Sri Lanka" },
    },
    {
        title: "Beyond HR Reporting",
        subtitle: "How People Intelligence Could Unlock Sri Lanka’s Next Chapter of Growth",
        slug: "beyond-hr-reporting-sri-lanka",
        topic: "Workforce Intelligence",
        geography: "Sri Lanka",
        theme: "Workforce & Growth",
        audience: [],
        format: "White Paper",
        featured: false,
        status: "Draft",
        research: {},
        longForm: {},
    },
    {
        title: "AI, Employee Data and PDPA",
        subtitle: "What Sri Lankan Leaders Need to Know",
        slug: "ai-employee-data-and-pdpa",
        topic: "Governance",
        secondaryTopics: ["AI & Adoption"],
        geography: "Sri Lanka",
        theme: "Data & Trust",
        audience: [],
        format: "Guide",
        featured: false,
        status: "Draft",
        regulatory: { jurisdiction: "Sri Lanka" },
    },
    {
        title: "Sri Lanka Workforce Intelligence Pulse 2026",
        slug: "sri-lanka-workforce-intelligence-pulse-2026",
        topic: "Workforce Intelligence",
        geography: "Sri Lanka",
        theme: "Workforce & Growth",
        audience: [],
        format: "Research",
        featured: false,
        status: "Draft",
        research: {},
        longForm: {},
    },
    {
        title: "Where Should a Buckinghamshire SME Start With AI?",
        slug: "where-should-a-buckinghamshire-sme-start-with-ai",
        topic: "AI & Adoption",
        geography: "UK",
        region: "Buckinghamshire",
        audience: [],
        format: "Guide",
        featured: false,
        status: "Draft",
    },
    {
        title: "AI Governance for SMEs Without a Compliance Department",
        slug: "ai-governance-for-smes-without-a-compliance-department",
        topic: "Governance",
        geography: "UK",
        region: "Buckinghamshire",
        audience: [],
        format: "Guide",
        featured: false,
        status: "Draft",
    },
    {
        title: "When Does a Growing Business Need Better Workforce Data?",
        slug: "when-does-a-growing-business-need-better-workforce-data",
        topic: "Workforce Intelligence",
        geography: "UK",
        region: "Buckinghamshire",
        audience: [],
        format: "Article",
        featured: false,
        status: "Draft",
    },
    {
        title: "AI Adoption Without a Large Transformation Budget",
        slug: "ai-adoption-without-a-large-transformation-budget",
        topic: "AI & Adoption",
        geography: "UK",
        region: "Buckinghamshire",
        audience: [],
        format: "Article",
        featured: false,
        status: "Draft",
    },
    {
        title: "Buckinghamshire SME AI Pulse 2026",
        slug: "buckinghamshire-sme-ai-pulse-2026",
        topic: "AI & Adoption",
        geography: "UK",
        region: "Buckinghamshire",
        audience: [],
        format: "Research",
        featured: false,
        status: "Draft",
        research: {},
        longForm: {},
    },
];

// Public listings, routes and schema must consume this filtered collection, never insightRecords.
export const insights = insightRecords.filter((insight): insight is PublishedInsight => insight.status === "Published");
export const featuredInsight = insights.find((insight) => insight.featured) ?? insights[0];

// Only the explicitly authorised article is available in the review build.
// Ordinary production builds, including main, continue to exclude all drafts.
export const ghostsReviewActive = ghostsInsight.status === "Draft" && (
    process.env.WORKERS_CI_BRANCH === "content/ghosts-of-1987" ||
    (!process.env.WORKERS_CI_BRANCH && (
        import.meta.env.DEV || process.env.NISSANKA_ARTICLE_REVIEW === "ghosts-of-1987"
    ))
);

export function formatInsightDate(value: string): string {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
