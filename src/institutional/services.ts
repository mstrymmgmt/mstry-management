import "server-only";
import type { DivisionSlug } from "./capabilities";
type Practice = { name: string; headline: string; intro: string; approach: string; boundary: string;
  groups: { name: string; work: string; services: string[] }[]; related: DivisionSlug[] };
export const serviceScope: Record<DivisionSlug, Practice> = {
  "private-office": {
    "name": "Private Office",
    "headline": "Beyond business. Across generations.",
    "intro": "Dedicated management and representation for private clients whose personal, commercial and international affairs call for continuity.",
    "approach": "We agree which responsibilities to take on, who may act and what information can be shared. A dedicated point of contact keeps reporting, advisers and daily administration aligned without displacing decisions that belong to the client.",
    "boundary": "MSTRY manages and coordinates within the client’s mandate. Regulated banking, investment management, custody, fiduciary, legal, tax and immigration work remains with the appropriately qualified provider.",
    "related": [
      "capital-and-assets",
      "risk-and-governance"
    ],
    "groups": [
      {
        "name": "Private Client Management",
        "work": "Agree responsibility, reporting and access to information before work begins.",
        "services": [
          "Comprehensive private client management",
          "Dedicated client representation",
          "Personal and commercial representation"
        ]
      },
      {
        "name": "Financial & Asset Administration",
        "work": "Maintain records and coordinate reporting, expenses and authorised payment instructions without holding client funds.",
        "services": [
          "Financial administration",
          "Consolidated financial reporting",
          "International asset oversight",
          "Private banking relationship coordination"
        ]
      },
      {
        "name": "Property & International Affairs",
        "work": "Coordinate operating responsibilities across properties and jurisdictions.",
        "services": [
          "Property and estate management",
          "Relocation and residency coordination with qualified specialists"
        ]
      },
      {
        "name": "Professional Coordination",
        "work": "Bring the relevant professionals into one coherent administrative process.",
        "services": [
          "Coordination with external legal counsel",
          "Coordination with tax and accounting advisers",
          "Succession and inheritance administration support",
          "Philanthropy and foundation administration"
        ]
      },
      {
        "name": "Private Client Support",
        "work": "Keep practical arrangements and sensitive records in clear ownership.",
        "services": [
          "Private concierge services",
          "Coordination with security providers",
          "Confidential document administration"
        ]
      }
    ]
  },
  "corporate-advisory": {
    "name": "Corporate Advisory",
    "headline": "Strategy with purpose. Execution with responsibility.",
    "intro": "Corporate strategy, management and operational execution for organisations facing growth, transition or complex delivery.",
    "approach": "A decision is only the beginning. We set out who owns delivery, where leadership needs to intervene and how progress will be reported. Work can range from a defined assignment to ongoing management within an agreed authority.",
    "boundary": "Corporate advice and management remain within scope. Where work requires legal, insolvency, valuation or other specialist authority, appropriately qualified providers retain that responsibility.",
    "related": [
      "risk-and-governance",
      "global-intelligence"
    ],
    "groups": [
      {
        "name": "Strategy & Leadership",
        "work": "Clarify the decision, report against agreed priorities and align leadership around execution.",
        "services": [
          "Strategic consulting",
          "Outsourced executive management",
          "Business plans and feasibility studies",
          "Corporate performance monitoring",
          "Financial and operational management reviews"
        ]
      },
      {
        "name": "Operations & Execution",
        "work": "Establish ownership, milestones, operating cadence and vendor accountability.",
        "services": [
          "Business management",
          "Operational management",
          "Project management",
          "Procurement and vendor management",
          "Operational restructuring"
        ]
      },
      {
        "name": "Growth & Commercial Development",
        "work": "Translate a commercial objective into a plan with named responsibilities.",
        "services": [
          "Business development",
          "International business expansion",
          "Franchise development",
          "Strategic partnerships",
          "Government and institutional liaison"
        ]
      },
      {
        "name": "Transactions & Corporate Development",
        "work": "Coordinate preparation, counterparties and information flow while preserving client decision rights.",
        "services": [
          "Mergers and acquisitions coordination",
          "Business sale and disposal coordination",
          "Commercial negotiations",
          "Company formation and structuring coordination",
          "Coordination with valuation specialists"
        ]
      },
      {
        "name": "Organisational Development",
        "work": "Help leadership manage changes to structure, capacity and reputation.",
        "services": [
          "Executive recruitment coordination",
          "Operational turnaround and recovery",
          "Brand development and positioning",
          "Marketing and communications management"
        ]
      }
    ]
  },
  "capital-and-assets": {
    "name": "Capital & Assets",
    "headline": "Opportunity through perspective.",
    "intro": "Commercial opportunity assessment, transaction coordination and asset oversight, with responsibilities defined before commitments are made.",
    "approach": "We separate the operating case from the assumptions behind it. That means identifying the information a client needs, coordinating specialist review and maintaining visibility over the work before and after a decision.",
    "boundary": "The practice does not offer discretionary investment management, securities brokerage, custody, regulated capital raising or licensed financial advice. Where work requires authorisation, independently qualified professionals are responsible for it.",
    "related": [
      "corporate-advisory",
      "global-intelligence",
      "sports-management"
    ],
    "groups": [
      {
        "name": "Commercial Opportunities",
        "work": "Frame the operating case and prepare the information needed for a client decision.",
        "services": [
          "Commercial opportunity sourcing",
          "Commercial assessment of investment opportunities",
          "Investment readiness",
          "Commercial investment research",
          "Sports-related commercial opportunities"
        ]
      },
      {
        "name": "Transactions",
        "work": "Agree the transaction workstreams, information requests and reporting timetable.",
        "services": [
          "Commercial due diligence coordination",
          "Business acquisition coordination",
          "Commercial transaction project management",
          "Coordination with valuation specialists"
        ]
      },
      {
        "name": "Asset Oversight",
        "work": "Maintain operating visibility and consolidated reporting without exercising investment discretion.",
        "services": [
          "Asset performance oversight",
          "Portfolio administration and reporting",
          "International asset coordination",
          "Alternative asset administration"
        ]
      },
      {
        "name": "Real Estate & Development",
        "work": "Coordinate property information, project oversight and feasibility work with relevant specialists.",
        "services": [
          "Real estate acquisition coordination",
          "Commercial property oversight",
          "Real estate development coordination",
          "Commercial and financial feasibility analysis"
        ]
      },
      {
        "name": "Capital Relationships",
        "work": "Coordinate information and timelines with the client’s banking and financial professionals.",
        "services": [
          "Project financing documentation and coordination",
          "Private banking relationship coordination",
          "Administrative coordination with qualified financial specialists"
        ]
      }
    ]
  },
  "risk-and-governance": {
    "name": "Risk & Governance",
    "headline": "Protecting what matters.",
    "intro": "Institutional oversight, commercial risk management and coordination where accountability cannot be left ambiguous.",
    "approach": "We make risks, decision rights and escalation points visible. MSTRY coordinates the work a board, leadership team or client entrusts to it and keeps external specialists aligned with the mandate.",
    "boundary": "MSTRY is not a law firm and does not provide regulated legal or insurance advice. Qualified external counsel and other authorised specialists retain responsibility for their professional work.",
    "related": [
      "private-office",
      "corporate-advisory",
      "global-intelligence"
    ],
    "groups": [
      {
        "name": "Governance & Oversight",
        "work": "Set responsibilities, reporting lines and escalation routes for leadership.",
        "services": [
          "Corporate governance",
          "Stakeholder management",
          "Operational risk monitoring"
        ]
      },
      {
        "name": "Commercial Risk",
        "work": "Assess commercial exposure, verify counterparties and identify matters needing specialist work.",
        "services": [
          "Commercial risk assessments",
          "Commercial counterparty verification",
          "Corporate background research",
          "Commercial due diligence",
          "Fraud risk prevention"
        ]
      },
      {
        "name": "Legal Affairs Coordination",
        "work": "Manage information, instructions and deadlines around the work of qualified counsel.",
        "services": [
          "Legal affairs coordination",
          "External legal counsel coordination",
          "Dispute administration and coordination",
          "Settlement administration with external counsel",
          "Contract administration",
          "Administrative review of commercial documentation"
        ]
      },
      {
        "name": "Crisis & Reputation",
        "work": "Prepare escalation and communications responsibilities before pressure obscures them.",
        "services": [
          "Corporate crisis management",
          "Reputation management"
        ]
      },
      {
        "name": "Professional & Regulatory Coordination",
        "work": "Organise specialist inputs and keep responsibility with the appropriate authority.",
        "services": [
          "Administrative compliance coordination",
          "Insurance relationship administration",
          "Government and professional liaison"
        ]
      }
    ]
  },
  "global-intelligence": {
    "name": "Global Intelligence",
    "headline": "Understanding a changing world.",
    "intro": "Client-specific research and commercial intelligence to inform decisions across markets, industries and operating environments.",
    "approach": "Each assignment starts with the decision the client needs to make. We define the market and comparison, document where the evidence is weak and distinguish what sources show from what we infer.",
    "boundary": "Client-specific research is distinct from the published editorial work of MSTRY Insights. It supports commercial judgement; it does not constitute regulated investment, legal or other professional advice.",
    "related": [
      "corporate-advisory",
      "capital-and-assets",
      "risk-and-governance"
    ],
    "groups": [
      {
        "name": "Market & Economic Intelligence",
        "work": "Describe the conditions shaping a market and where comparisons break down.",
        "services": [
          "International market research",
          "Economic research",
          "Geopolitical analysis",
          "Emerging market research",
          "Business environment assessments"
        ]
      },
      {
        "name": "Industry & Competitive Research",
        "work": "Examine sector structure, operating models and public indicators of commercial performance.",
        "services": [
          "Industry research",
          "Competitive intelligence",
          "Commercial performance research",
          "Commercial intelligence"
        ]
      },
      {
        "name": "International Opportunities",
        "work": "Compare entry routes, operating requirements and commercial feasibility.",
        "services": [
          "International opportunity assessments",
          "International market entry research",
          "Commercial feasibility studies",
          "Commercial research on investment-related markets"
        ]
      },
      {
        "name": "Corporate Intelligence",
        "work": "Use authorised sources to examine counterparties and public commercial activity.",
        "services": [
          "Corporate background research",
          "Counterparty research",
          "Media monitoring",
          "Public social media research",
          "Reputation intelligence"
        ]
      },
      {
        "name": "Bespoke Research",
        "work": "Prepare a decision-specific brief with accessible sources, limitations and implications.",
        "services": [
          "Client-specific intelligence reports",
          "Strategic decision support"
        ]
      }
    ]
  },
  "sports-management": {
    "name": "Sports Management",
    "headline": "Beyond the field of play.",
    "intro": "A dedicated practice for clubs, sporting organisations, athletes and partners whose ambitions require operating and commercial discipline.",
    "approach": "We look at how a sporting objective connects to operations, commercial relationships and delivery. Whether the work concerns a club, an academy or a partnership, we agree who owns the decisions and what needs to be in place to carry them through.",
    "boundary": "MSTRY provides management and commercial coordination within authorised mandates. Licensed agent work, regulated transactions and specialist advice are not offered as direct services.",
    "related": [
      "corporate-advisory",
      "capital-and-assets"
    ],
    "groups": [
      {
        "name": "Sports Organisations",
        "work": "Connect club operations, business planning and commercial development.",
        "services": [
          "Sports organisation management",
          "Football club management",
          "Commercial development",
          "Sports business planning",
          "Club operational assessments"
        ]
      },
      {
        "name": "Acquisitions & Opportunities",
        "work": "Coordinate operating and commercial assessment and involve the appropriate specialists.",
        "services": [
          "Football club acquisition coordination",
          "Commercial assessment of sports opportunities",
          "Sports-related due diligence",
          "International sports opportunities"
        ]
      },
      {
        "name": "Athlete & Talent Affairs",
        "work": "Support business affairs and development pathways without assuming a licensed agent role.",
        "services": [
          "Athlete business affairs",
          "Talent development coordination",
          "Commercial representation within agreed mandates"
        ]
      },
      {
        "name": "Commercial Partnerships",
        "work": "Coordinate the commercial relationship and the responsibilities attached to it.",
        "services": [
          "International sports partnerships",
          "Sponsorship coordination",
          "Commercial rights coordination",
          "Coordination with clubs, institutions and sporting organisations"
        ]
      },
      {
        "name": "Sports Development",
        "work": "Establish project responsibilities around facilities, academies and events.",
        "services": [
          "Academy development",
          "Sporting infrastructure development",
          "Sports project management",
          "Event strategy"
        ]
      }
    ]
  }
};
export const serviceLabel = (service: string) => service;
