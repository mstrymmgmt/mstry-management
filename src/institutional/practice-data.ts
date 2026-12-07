import type { DivisionSlug } from "./capabilities";
export const practices: Record<DivisionSlug, { image: string; imageAlt: string; position?: string }> = {
  "private-office": {
    "image": "/institutional-media/office.webp",
    "imageAlt": "Quiet walnut and limestone room with a long desk in natural light",
    "position": "center 58%"
  },
  "corporate-advisory": {
    "image": "/institutional-media/boardroom.webp",
    "imageAlt": "A quiet limestone boardroom with a long oak table",
    "position": "center 55%"
  },
  "capital-and-assets": {
    "image": "/institutional-media/architecture.webp",
    "imageAlt": "Limestone facades and dark glass in a fictional financial district"
  },
  "risk-and-governance": {
    "image": "/institutional-media/interior.webp",
    "imageAlt": "Limestone stairs beside dark timber and a bronze rail",
    "position": "center 63%"
  },
  "global-intelligence": {
    "image": "/institutional-media/panorama.webp",
    "imageAlt": "Commercial docks and a distant financial district at dawn"
  },
  "sports-management": {
    "image": "/institutional-media/stadium.webp",
    "imageAlt": "Unbranded stadium seating, a steel roof and pitch viewed from a shaded concourse"
  }
};
export const narratives = [
  {
    "title": "Business Management",
    "challenge": "Leadership teams lose time to coordination, reporting gaps, vendor follow-up, and operating noise.",
    "solution": "MSTRY builds the management layer that keeps the business moving without pulling founders into every operational detail.",
    "body": "Structured operating support for founders, investors, agencies, e-commerce operators, holding companies, consultants, and international teams.",
    "strategicValue": "Creates control, cadence, and visibility around the work that usually slows growth.",
    "outcomes": [
      "Operating rhythm",
      "Executive reporting",
      "Back-office control",
      "Multi-country coordination"
    ],
    "points": [
      "Back-office coordination",
      "Executive support",
      "Operating cadence",
      "Multi-country control"
    ],
    "id": "business-management",
    "division": "corporate-advisory",
    "href": "/capabilities/corporate-advisory#business-management"
  },
  {
    "title": "Strategic Consulting",
    "challenge": "Growth decisions become expensive when strategy, market intelligence, and execution planning are disconnected.",
    "solution": "We help leadership clarify the opportunity, prioritize the right moves, and translate decisions into practical execution plans.",
    "body": "Executive advisory for market entry, organizational growth, transformation, positioning, and high-stakes decision support.",
    "strategicValue": "Improves decision quality before capital, time, and reputation are committed.",
    "outcomes": [
      "Market clarity",
      "Strategic roadmap",
      "Decision framework",
      "Leadership alignment"
    ],
    "points": [
      "Market entry",
      "Growth strategy",
      "Transformation planning",
      "Leadership reporting"
    ],
    "id": "strategic-consulting",
    "division": "corporate-advisory",
    "href": "/capabilities/corporate-advisory#strategic-consulting"
  },
  {
    "title": "Business Development and Investment Readiness",
    "challenge": "Growth opportunities stall when revenue drivers, positioning, investor logic, and execution ownership are unclear.",
    "solution": "MSTRY supports opportunity review, commercial path design, investor presentation, relationship coordination, and readiness for strategic conversations.",
    "body": "Support for founders, investors, family offices, and holding groups evaluating growth opportunities, assets, partnerships, and market-entry vehicles.",
    "strategicValue": "Turns complex opportunities into cleaner decision cases, stronger commercial narratives, and more credible execution paths.",
    "outcomes": [
      "Growth pathway",
      "Opportunity review",
      "Investor materials",
      "Commercial narrative"
    ],
    "points": [
      "Business development",
      "Investment readiness",
      "Asset review",
      "Investor materials"
    ],
    "id": "investment-readiness",
    "division": "corporate-advisory",
    "href": "/capabilities/corporate-advisory#investment-readiness"
  },
  {
    "title": "Strategic Partnerships",
    "challenge": "High-value partnerships rarely happen without positioning, relationship logic, and disciplined follow-through.",
    "solution": "We map, structure, and coordinate strategic relationships across corporate, investment, sports, media, technology, and international markets.",
    "body": "Partnership development for organizations that need access, credibility, commercial frameworks, and long-term relationship value.",
    "strategicValue": "Converts relationship potential into business development leverage.",
    "outcomes": [
      "Partner pipeline",
      "Alliance strategy",
      "Commercial framework",
      "Negotiation support"
    ],
    "points": [
      "Alliance mapping",
      "Partner outreach",
      "Commercial frameworks",
      "Negotiation support"
    ],
    "id": "partnerships",
    "division": "corporate-advisory",
    "href": "/capabilities/corporate-advisory#partnerships"
  },
  {
    "title": "Sports Management",
    "challenge": "Sports opportunities require professional structure across talent, clubs, brands, events, and international relationships.",
    "solution": "MSTRY operates a dedicated sports division inside a broader business management platform, connecting performance, commercial value, and execution.",
    "body": "Sports management for talent development, club relationships, events, representation support, sponsorship strategy, and premium positioning.",
    "strategicValue": "Gives sports mandates the same strategic discipline as business and investment work.",
    "outcomes": [
      "Talent pathway",
      "Club relationships",
      "Commercial positioning",
      "Event strategy"
    ],
    "points": [
      "Talent pathways",
      "Club partnerships",
      "Event strategy",
      "Performance planning"
    ],
    "id": "sports-management",
    "division": "sports-management",
    "href": "/capabilities/sports-management#sports-management"
  },
  {
    "title": "Project Management",
    "challenge": "Strategic initiatives fail when ownership, timeline, risk, and stakeholder communication are not managed tightly.",
    "solution": "We provide project management discipline for launches, operational scale-ups, market entry, partnerships, and complex delivery mandates.",
    "body": "Program management for leaders who need execution control, vendor coordination, milestone visibility, and accountable delivery.",
    "strategicValue": "Protects momentum by turning strategy into managed progress.",
    "outcomes": [
      "Milestone control",
      "Risk visibility",
      "Vendor governance",
      "Stakeholder reporting"
    ],
    "points": [
      "PMO structure",
      "Milestone control",
      "Vendor coordination",
      "Execution reporting"
    ],
    "id": "project-management",
    "division": "corporate-advisory",
    "href": "/capabilities/corporate-advisory#project-management"
  }
] as const;
export const narrativeCrossLinks: Record<DivisionSlug, readonly string[]> = {
  "private-office": [
    "business-management",
    "investment-readiness"
  ],
  "corporate-advisory": [
    "sports-management"
  ],
  "capital-and-assets": [
    "investment-readiness",
    "sports-management",
    "project-management"
  ],
  "risk-and-governance": [
    "business-management",
    "partnerships",
    "project-management"
  ],
  "global-intelligence": [
    "strategic-consulting",
    "investment-readiness"
  ],
  "sports-management": [
    "partnerships",
    "project-management"
  ]
};
export const operationalMapping: { name: string; divisions: readonly DivisionSlug[] }[] = [
  {
    "name": "Executive office support",
    "divisions": [
      "corporate-advisory",
      "private-office"
    ]
  },
  {
    "name": "International market entry",
    "divisions": [
      "corporate-advisory",
      "global-intelligence"
    ]
  },
  {
    "name": "Business setup and structuring",
    "divisions": [
      "corporate-advisory",
      "risk-and-governance"
    ]
  },
  {
    "name": "Back-office management",
    "divisions": [
      "corporate-advisory",
      "private-office"
    ]
  },
  {
    "name": "Investment readiness",
    "divisions": [
      "capital-and-assets",
      "corporate-advisory"
    ]
  },
  {
    "name": "Strategic partnership development",
    "divisions": [
      "corporate-advisory"
    ]
  },
  {
    "name": "Project management office",
    "divisions": [
      "corporate-advisory",
      "risk-and-governance"
    ]
  },
  {
    "name": "Corporate reporting",
    "divisions": [
      "corporate-advisory",
      "risk-and-governance"
    ]
  },
  {
    "name": "Operational scaling",
    "divisions": [
      "corporate-advisory"
    ]
  },
  {
    "name": "Government and professional liaison",
    "divisions": [
      "corporate-advisory",
      "risk-and-governance"
    ]
  },
  {
    "name": "Sports talent pathways",
    "divisions": [
      "sports-management",
      "corporate-advisory"
    ]
  },
  {
    "name": "Club and athlete coordination",
    "divisions": [
      "sports-management",
      "corporate-advisory"
    ]
  },
  {
    "name": "Workflow optimization",
    "divisions": [
      "corporate-advisory"
    ]
  },
  {
    "name": "Multi-country operating control",
    "divisions": [
      "corporate-advisory",
      "global-intelligence"
    ]
  },
  {
    "name": "Leadership decision support",
    "divisions": [
      "corporate-advisory",
      "global-intelligence"
    ]
  }
];
