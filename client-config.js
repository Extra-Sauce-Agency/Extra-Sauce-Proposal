/* ================================================================
   EXTRA SAUCE AGENCY — CLIENT CONFIG
   Edit this file for each new proposal. Nothing else needs to change.
   ================================================================ */

const CLIENT = {

  // ── Hero section ──────────────────────────────────────────────
  prospectName:      'Dentacloud',
  prospectInitials:  'DC',      
  date:           'August 2026',
  engagementType: 'Thought Leadership Content Flywheel',
  tagline:        'Introducing The Sauce Recipe™',

  // ── Overview: headline ────────────────────────────────────────
  overviewTitle:   "This isn't just content.",
  overviewTitleEm: "It's a profitable revenue stream",

  // ── Overview: body paragraphs ─────────────────────────────────
  overviewBody1: `The client has unique thought leadership in this space with their CEO. $650M+ in facilitated practice transactions, 100+ practices sold, and a 90-day close that makes traditional brokers look slow. You have the credibility. What you need next is a content revenue system that turns that credibility into a steady flow of dentists starting their free valuation.`,

  overviewBody2: `The Sauce Recipe is designed to help build a realm of influence around the C-suite team on platforms like LinkedIn, YouTube, and Instagram to pull in curious practice owners.`,

  // ── Overview: three callout cards ────────────────────────────
  callout1Lbl: 'The Asset',
  callout1Val: 'Build a content asset bank of thought leadership content to support Marketing & Sales',

  callout2Lbl: 'The Engine',
  callout2Val: 'Executive-led content engine built around the CEO with only 2-4hrs/mo of their time.',

  callout3Lbl: 'The Outcome',
  callout3Val: 'Our clients see traction within 45 days and revenue within 90 days. On average, clients receive 10-16 sales opportunities/mo from our content engines',

  // ── Section 02: The Typical Problem ─────────────────────────────
  problemTitle:   'Practice owners and partners want to know your C-suite',
  problemTitleEm: 'but your CEO is too busy to waste hours on content.',
  problemBody: `Trust in a decision this big comes from the executive team running the show. The Sauce Recipe™ builds that relationship with only 2-4hrs/mo of the C-suite’s time.`,
  problemBullets: [
    `Dr. John is in the trenches running the business. Closing deals, managing practice transactions, and building partnerships doesn't leave room for a consistent posting schedule. That's not a content problem. It's a time problem, and it's the reason most C-suite teams stay invisible.`,
    `A decision this personal doesn't get made from a logo. A dentist deciding whether to sell their life's work, or a DSO deciding who to trust with the next acquisition, wants to know the person on the other side of that decision before they engage.`,
    `Canva graphics from a template keeps the channels active, but it doesn't put Dr. John or your leadership team in front of anyone. Volume and trusted visibility are two different problems.`,
  ],

  // ── Investment section ────────────────────────────────────────
  // price: plain number, no $ or commas. cadence: 'mo' or 'one-time'
  investTitle:   'The path we’re recommending',
  investTitleEm: 'for you.',
  investBody: `We recommend starting with the thought leadership content engine & building the foundation towards the Webinar/Podcast Revenue Engine.`,

  tiers: [
    {
      name:    'Thought Leadership Revenue Engine',
      price:   5500,
      cadence: 'mo',
      includes: [
        'Content Production (3 x 1hr content calls/mo = 15-20 assets/mo)',
        'Creative Direction & Narrative Development',
        'Distribution Management: LinkedIn, YouTube, Instagram',
        'Performance Measurement',
        'C-suite Personal Brand Development',
        'LinkedIn Outbound & social selling support',
      ],
    },
    {
      name:    'Webinar/Podcast Revenue Engine',
      price:   9500,
      cadence: 'mo',
      includes: [
        'Bi-weekly Podcast or Monthly Webinar Management (~4hrs/mo of CEO’s time)',
        'Creative Direction & Narrative Development',
        'Distribution Management: Social Media, Website, Newsletter',
        'Community Management',
        'Email List Growth Management',
        'High-Value Guest Sourcing',
        'ABM & Sales Enablement',
        'Performance Measurement',
      ],
    },
    {
      name:    'Design & Social Support',
      price:   'Custom Pricing',
      cadence: 'one-time',
      includes: [
        'Manny’s rate: $250/hr, or $4000/mo for 30 hours — content systems and content-led pipeline optimization',
        'Creative Execution: Scoped per project — video production, editing, graphic design, animation',
        'Technical copywriting: Scoped per project — blogs, whitepapers',
      ],
    },
  ],

  // Overrides the auto-summed total in the "First payment" bar. Leave undefined to sum all tiers.
  firstPayment: 5500,

  // Disclaimer shown below the total price bar. Leave as '' to hide.
  disclaimer: '',

  // ── Timeline section ──────────────────────────────────────────
  timelineTitle:   'What the first',
  timelineTitleEm: 'twelve months look like.',
  timeline: [
    {
      period: 'Month 1',
      phase:  'Content Foundation',
      items: [
        'Kickoff call: align on goals, messaging, and content themes',
        '2 x 1hr content calls with the CEO',
        'Audience deep-dive and competitive analysis to find white space',
        'Define core narrative, positioning, and messaging',
        'Content calls repurposed into various formats: short-form videos, carousels, text posts, infographics',
        'Optimize demand capture touchpoints: Founder’s LinkedIn and company socials',
        'Build Tier 1 and Tier 2 buyer lists to target on LinkedIn',
        'Tech stack integration — Slack, Notion, Google Drive, Analytics, CRM',
      ],
    },
    {
      period: 'Months 2-4',
      phase:  'Content Engine',
      items: [
        'Organic content live on LinkedIn, YouTube, and Instagram',
        'Monthly content calls with the CEO',
        'LinkedIn outbound & social selling campaign activated',
        'Content asset bank being built to support Marketing & Sales',
        'Find best-performing organic assets to double down on',
      ],
    },
    {
      period: 'Months 4-6',
      phase:  'Capture Demand',
      items: [
        'Content engagement climbing and traffic flowing to the valuation tool by day 90',
        'Inbound inquiries begin arriving through social discoverability',
        'Outbound reply rates climb as sequences refine and trust is built through content',
      ],
    },
    {
      period: 'Months 6-12',
      phase:  'Scale Efforts',
      items: [
        'Follower growth and engagement compound across every channel',
        'Category leader recognition builds, reply and booking rates rise across sales',
        'Revenue attribution reporting ties pipeline back to content and outbound performance',
        'The system compounds. Assets are built, a library of proof, and keeping you top-of-mind',
        'Paid ads accelerate booked calls at a lower CAC using best-performing organic content.',
      ],
    },
  ],


};
