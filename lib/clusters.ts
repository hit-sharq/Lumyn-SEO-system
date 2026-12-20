import { content } from './content'

export type ClusterId =
  | 'business-website'
  | 'seo-foundations'
  | 'kenya-digital-economy'
  | 'lumyn-case-studies'
  | 'studio-process'
  | 'engineering-deep-dives'
  | 'digital-marketing'

export type Cluster = {
  id: ClusterId
  name: string
  /** Slug of the pillar article. Supporting articles should link up to it. */
  pillar: string | null
  description: string
  /** Search intent the cluster is built to capture. */
  intent: 'commercial' | 'informational' | 'navigational' | 'brand'
  /** Slugs published so far, in publish order. */
  members: string[]
}

export const CLUSTERS: Record<ClusterId, Cluster> = {
  'business-website': {
    id: 'business-website',
    name: 'Building a Business Website',
    pillar: 'why-kenyan-business-needs-professional-website-2026',
    description:
      'Everything a Kenyan business owner needs to decide, budget for and commission a business website.',
    intent: 'commercial',
    members: [
      'why-kenyan-business-needs-professional-website-2026',
      'website-cost-kenya-2026',
      'custom-website-vs-wordpress-kenya',
      'how-to-choose-web-development-company-kenya',
      'website-vs-social-media-kenya',
      '10-features-every-business-website-should-have',
      'wordpress-vs-laravel-vs-nextjs-kenya',
      'php-8-upgrade-guide-kenya-wordpress',
      'business-banking-kenya-sme-2026',
      'crypto-law-kenya-business-guide',
      'pakakumi-kenya-crash-game-platform',
    ],
  },
  'seo-foundations': {
    id: 'seo-foundations',
    name: 'SEO Foundations',
    pillar: 'seo-for-kenyan-businesses-beginners-guide',
    description: 'Search visibility fundamentals for Kenyan businesses and the teams that serve them.',
    intent: 'informational',
    members: ['seo-for-kenyan-businesses-beginners-guide', 'get-your-business-on-google-kenya', 'how-ai-transforming-seo-2026', 'seo-digital-marketing-trends-2027-kenya', 'generative-engine-optimization-geo-guide', 'ai-visibility-tracking-brands', 'ai-seo-automation-tools', 'google-business-profile-kenya-2026'],
  },
  'kenya-digital-economy': {
    id: 'kenya-digital-economy',
    name: "Kenya's Digital Economy",
    pillar: 'state-of-digital-business-kenya-2026',
    description: 'Data and analysis on Kenya digital infrastructure, payments and market behaviour.',
    intent: 'informational',
    members: [
      'state-of-digital-business-kenya-2026',
      'building-digital-products-for-africa',
      'mpesa-integration-lessons',
      'mpesa-changing-ecommerce-kenya',
      'accept-mpesa-payments-website-kenya',
      'paybill-vs-till-number-kenya',
      'spot-fake-websites-mpesa-scams-kenya',
      'kenya-digital-economy-2027',
      'payments-integrations-comparison-kenya',
    ],
  },
  'lumyn-case-studies': {
    id: 'lumyn-case-studies',
    name: 'Lumyn Case Studies',
    pillar: 'why-we-built-enkaji',
    description: 'Project stories and post-mortems. Highest trust value per word, weakest search volume.',
    intent: 'brand',
    members: ['why-we-built-enkaji', 'why-we-built-dwell-ke'],
  },
  'studio-process': {
    id: 'studio-process',
    name: 'Inside the Studio',
    pillar: null,
    description: 'How Lumyn works. Not search-led, supports sales conversations directly.',
    intent: 'brand',
    members: ['the-lumyn-studio-system'],
  },
  'digital-marketing': {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    pillar: 'meta-ads-vs-google-ads-kenya',
    description: 'Paid acquisition, advertising costs, and measurement for Kenyan businesses.',
    intent: 'commercial',
    members: [
      'facebook-instagram-advertising-cost-kenya-2026',
      'google-ads-small-business-kenya-beginners-guide',
      'meta-ads-vs-google-ads-kenya',
      'how-to-measure-ads-working-kenya',
      'running-ads-across-media-channels-kenya',
      'reverse-engineering-seo-media-buys-kenya',
      'content-marketing-kenya-smes-2026',
    ],
  },
  'engineering-deep-dives': {
    id: 'engineering-deep-dives',
    name: 'Engineering Deep Dives',
    pillar: 'is-php-dead-2026-kenya',
    description: 'Technical authority content that demonstrates engineering credibility.',
    intent: 'informational',
    members: ['is-php-dead-2026-kenya'],
  },
}

/**
 * Planned articles from Lumyn_SEO_and_Brand_Awareness_Content_Strategy.docx.
 * Deliberately kept out of `content` so unwritten entries never generate routes.
 *
 * `docRef` points at the section 10 priority number or the section it came from,
 * so the strategy document and this roadmap stay reconcilable.
 */
export type PlannedArticle = {
  slug: string
  title: string
  cluster: ClusterId
  purpose: string
  docRef: string
  /** Rank within the cluster. 1 = write next. */
  priority: number
  /** Cross-cluster links to add at publish time. */
  linksTo?: string[]
}

export const ROADMAP: PlannedArticle[] = [
  // --- Batch 1: SEO cluster, Lumyn's own expertise ---
  {
    slug: 'seo-for-kenyan-businesses-beginners-guide',
    title: "SEO for Kenyan Businesses: A Practical Beginner's Guide",
    cluster: 'seo-foundations',
    purpose: 'Pillar for the SEO cluster. Target the beginner who cannot yet name what SEO is.',
    docRef: 'priority #5',
    priority: 1,
  },
  {
    slug: 'get-your-business-on-google-kenya',
    title: 'How to Get Your Business on Google in Kenya',
    cluster: 'seo-foundations',
    purpose: 'Local search and Google Business Profile. Ties directly to service enquiries.',
    docRef: 'priority #6',
    priority: 2,
    linksTo: ['seo-for-kenyan-businesses-beginners-guide'],
  },

  // --- Batch 2: case studies, trust ---
  {
    slug: 'why-we-built-enkaji',
    title: 'Why We Built Enkaji: Building a B2B Marketplace for Kenya',
    cluster: 'lumyn-case-studies',
    purpose: 'First case study. Use the section 8 framework already defined in the strategy doc.',
    docRef: 'priority #11',
    priority: 3,
  },
  {
    slug: 'why-we-built-dwell-ke',
    title: 'Why We Built Dwell KE',
    cluster: 'lumyn-case-studies',
    purpose: 'PropTech case study. Contrasts with Enkaji to show range.',
    docRef: 'priority #12',
    priority: 4,
  },

  // --- Batch 3: cost consolidation (see notes below) ---
  {
    slug: 'custom-software-development-cost-kenya',
    title: 'How Much Does Custom Software Development Cost in Kenya?',
    cluster: 'business-website',
    purpose:
      'Single pillar covering custom software, e-commerce, web app and mobile app pricing as sections. Replaces four separate cost articles from doc section 9 that would otherwise cannibalise each other.',
    docRef: 'priority #8 + doc s9 siblings',
    priority: 5,
    linksTo: ['website-cost-kenya-2026'],
  },

  // --- Batch 4: remaining priority items ---
  {
    slug: 'mpesa-changing-ecommerce-kenya',
    title: 'How M-Pesa Is Changing E-Commerce in Kenya',
    cluster: 'kenya-digital-economy',
    purpose: 'Local authority. Supports the payments expertise shown in the M-Pesa lessons article.',
    docRef: 'priority #10',
    priority: 6,
    linksTo: ['mpesa-integration-lessons'],
  },
  {
    slug: 'website-vs-web-app-vs-mobile-app',
    title: 'Website, Web App or Mobile App: What Does Your Business Need?',
    cluster: 'business-website',
    purpose: 'Commercial. Sits naturally between the cost and choose-a-company articles.',
    docRef: 'priority #15',
    priority: 7,
    linksTo: ['custom-website-vs-wordpress-kenya', 'how-to-choose-web-development-company-kenya'],
  },

  // --- Batch 5: Ads & paid acquisition (new from user request) ---
  {
    slug: 'facebook-instagram-advertising-cost-kenya-2026',
    title: 'How Much Does Facebook and Instagram Advertising Cost in Kenya (2026)',
    cluster: 'digital-marketing',
    purpose: 'Paid acquisition cost transparency. Complements SEO cluster with Meta Ads pricing reality.',
    docRef: 'user-request',
    priority: 8,
    linksTo: ['meta-ads-vs-google-ads-kenya', 'how-to-measure-ads-working-kenya'],
  },
  {
    slug: 'google-ads-small-business-kenya-beginners-guide',
    title: 'How to Run Google Ads for a Small Business in Kenya: Beginner\'s Guide',
    cluster: 'digital-marketing',
    purpose: 'Practical Google Ads setup for Kenyan SMEs. Fills the paid-search gap in the SEO cluster.',
    docRef: 'user-request',
    priority: 9,
    linksTo: ['seo-for-kenyan-businesses-beginners-guide', 'meta-ads-vs-google-ads-kenya'],
  },
  {
    slug: 'meta-ads-vs-google-ads-kenya',
    title: 'Meta Ads vs Google Ads: Which Is Better for Kenyan Businesses?',
    cluster: 'digital-marketing',
    purpose: 'Decision framework comparing the two main paid channels for local businesses.',
    docRef: 'user-request',
    priority: 10,
    linksTo: ['facebook-instagram-advertising-cost-kenya-2026', 'google-ads-small-business-kenya-beginners-guide'],
  },
  {
    slug: 'how-to-measure-ads-working-kenya',
    title: 'How to Measure Whether Your Ads Are Actually Working (Without Being a Marketer)',
    cluster: 'digital-marketing',
    purpose: 'Attribution basics for non-technical founders. Connects ad spend to business outcomes.',
    docRef: 'user-request',
    priority: 11,
    linksTo: ['google-ads-small-business-kenya-beginners-guide', 'meta-ads-vs-google-ads-kenya'],
  },

  // --- Batch 6: M-Pesa & payments practical guides ---
  {
    slug: 'accept-mpesa-payments-website-kenya',
    title: 'How to Accept M-Pesa Payments on Your Website in Kenya',
    cluster: 'kenya-digital-economy',
    purpose: 'Step-by-step integration guide. Extends the M-Pesa lessons article into implementation.',
    docRef: 'user-request',
    priority: 12,
    linksTo: ['mpesa-integration-lessons', 'paybill-vs-till-number-kenya'],
  },
  {
    slug: 'paybill-vs-till-number-kenya',
    title: 'Paybill vs Till Number: Which Should Your Business Use?',
    cluster: 'kenya-digital-economy',
    purpose: 'Decision guide for M-Pesa merchant account types. High-intent commercial query.',
    docRef: 'user-request',
    priority: 13,
    linksTo: ['accept-mpesa-payments-website-kenya', 'mpesa-integration-lessons'],
  },
  {
    slug: 'spot-fake-websites-mpesa-scams-kenya',
    title: 'How to Spot Fake Websites and M-Pesa Scams Before You Pay',
    cluster: 'kenya-digital-economy',
    purpose: 'Trust & safety content. Addresses the 40% YoY fraud rise cited in state-of-digital-business.',
    docRef: 'user-request',
    priority: 14,
    linksTo: ['state-of-digital-business-kenya-2026', 'accept-mpesa-payments-website-kenya'],
  },

  // --- Batch 7: Business website practical guides ---
  {
    slug: 'why-website-when-you-have-whatsapp-kenya',
    title: 'Why Your Business Needs a Website When You Already Have WhatsApp',
    cluster: 'business-website',
    purpose: 'Direct rebuttal to the common objection. Extends website-vs-social-media-kenya.',
    docRef: 'user-request',
    priority: 15,
    linksTo: ['website-vs-social-media-kenya', 'why-kenyan-business-needs-professional-website-2026'],
  },
  {
    slug: 'professional-email-domain-kenya',
    title: 'How to Get a Professional Email With Your Own Domain in Kenya',
    cluster: 'business-website',
    purpose: 'Low-effort credibility signal. Practical setup guide for Google Workspace/Zoho/Outlook.',
    docRef: 'user-request',
    priority: 16,
    linksTo: ['why-kenyan-business-needs-professional-website-2026', '10-features-every-business-website-should-have'],
  },

  // --- Batch 8: Trending topics (December 2026) ---
  {
    slug: 'kenya-ai-data-privacy-regulation-2026',
    title: 'Kenya\'s New AI Data Privacy Rules: What Sending Customer Data to ChatGPT Means for Your Business',
    cluster: 'kenya-digital-economy',
    purpose: 'Breaking: ODPC says sending customer data to AI tools abroad is a cross-border transfer. Compliance guide for Kenyan businesses using AI.',
    docRef: 'trending-dec-2026',
    priority: 17,
    linksTo: ['state-of-digital-business-kenya-2026', 'spot-fake-websites-mpesa-scams-kenya'],
  },
  {
    slug: 'pesalink-api-vs-mpesa-2026',
    title: 'Pesalink Opens API to Fintechs: Flat KES 20 Fee Challenges M-Pesa Dominance',
    cluster: 'kenya-digital-economy',
    purpose: 'Pesalink\'s new API lets apps move money bank-to-bank without M-Pesa. Cost comparison, integration guide, and what it means for payment architecture.',
    docRef: 'trending-dec-2026',
    priority: 18,
    linksTo: ['accept-mpesa-payments-website-kenya', 'paybill-vs-till-number-kenya', 'mpesa-integration-lessons'],
  },
  {
    slug: 'ai-roi-boardroom-kenya-2027',
    title: 'AI ROI Over Hype: What Kenyan CIOs Are Telling Boards for 2027 Budgets',
    cluster: 'engineering-deep-dives',
    purpose: 'CITO Summit insights: boards demand measurable AI value, not tool counts. Framework for proving AI payoff in Kenyan enterprises.',
    docRef: 'trending-dec-2026',
    priority: 19,
    linksTo: ['is-php-dead-2026-kenya', 'how-ai-transforming-seo-2026'],
  },
  {
    slug: 'cybersecurity-ai-attacks-kenya-2026',
    title: 'Quarterly Scans Are Dead: How AI-Powered Attacks Are Changing Kenyan Cybersecurity',
    cluster: 'engineering-deep-dives',
    purpose: 'I&M Bank CIO warns traditional vulnerability management is obsolete. Practical guidance for Kenyan teams adapting to AI-era threats.',
    docRef: 'trending-dec-2026',
    priority: 20,
    linksTo: ['is-php-dead-2026-kenya', 'mpesa-integration-lessons'],
  },
  {
    slug: 'ict-amendment-bill-2026-kenya',
    title: 'Kenya ICT Amendment Bill 2026: What Platform Businesses, ISPs, and Device Importers Need to Know',
    cluster: 'kenya-digital-economy',
    purpose: 'Bill nearing Parliament covers 9 reform areas including digital platforms, devices, competition. Actionable compliance preview for affected businesses.',
    docRef: 'trending-dec-2026',
    priority: 21,
    linksTo: ['state-of-digital-business-kenya-2026', 'kenya-digital-economy-2027'],
  },
  {
    slug: 'saas-local-billing-mpesa-kenya',
    title: 'Pay for SaaS in Shillings: Asana, M-Pesa, and the Rise of Local-Currency Billing in Kenya',
    cluster: 'kenya-digital-economy',
    purpose: 'Asana now accepts M-Pesa via Novotech Works. What local billing means for Kenyan SMEs buying global software, and which platforms support it.',
    docRef: 'trending-dec-2026',
    priority: 22,
    linksTo: ['accept-mpesa-payments-website-kenya', 'state-of-digital-business-kenya-2026'],
  },
  {
    slug: 'electric-mobility-kenya-spiro-battery-swap',
    title: 'Spiro Raises Battery Swap to KES 330: The Real Cost of Electric Boda Bodas in Kenya',
    cluster: 'kenya-digital-economy',
    purpose: 'Electric mobility leader Spiro increases swap fees. Unit economics, rider impact, and what it signals for Kenya\'s EV transition.',
    docRef: 'trending-dec-2026',
    priority: 23,
    linksTo: ['state-of-digital-business-kenya-2026', 'mpesa-changing-ecommerce-kenya'],
  },
  {
    slug: 'visa-fintech-accelerator-kenya-2026',
    title: 'Four Kenyan Startups Graduate Visa Africa Fintech Accelerator: Alumni Now at $150M+ Raised',
    cluster: 'lumyn-case-studies',
    purpose: 'Cloud9 Money, Pretium, Triply, Zeraki in latest cohort. Visa accelerator alumni portfolio hits $1.5B valuation. Signal for Kenyan fintech trajectory.',
    docRef: 'trending-dec-2026',
    priority: 24,
    linksTo: ['why-we-built-enkaji', 'why-we-built-dwell-ke', 'mpesa-changing-ecommerce-kenya'],
  },
  {
    slug: 'africa-tech-summit-2027-preview',
    title: 'Africa Tech Summit Nairobi 2027: AI Enterprise, Cross-Border Fintech, and Why It Matters for Kenyan Builders',
    cluster: 'kenya-digital-economy',
    purpose: 'ATS Nairobi returns Feb 2027 with Moniepoint, PawaPay, MetaMap. Four tracks, 2000+ delegates. Strategic preview for local founders and investors.',
    docRef: 'trending-dec-2026',
    priority: 25,
    linksTo: ['state-of-digital-business-kenya-2026', 'kenya-digital-economy-2027', 'visa-fintech-accelerator-kenya-2026'],
  },
]

/**
 * Cut from the strategy doc. Listed so the reasoning survives the next revision.
 */
export const CUT_FROM_PLAN: { title: string; docRef: string; reason: string }[] = [
  {
    title: 'How Kenyan SMEs Can Build a Strong Digital Presence',
    docRef: 'priority #13',
    reason:
      'Overlaps the live "Why Every Kenyan Business Needs a Professional Website". Writing both splits signals across two posts targeting one intent.',
  },
  {
    title: 'Technology Trends Kenyan Businesses Should Watch in 2026',
    docRef: 'doc s6',
    reason:
      'Generic listicle with no proprietary data or angle Lumyn owns. Competes with better-funded publishers on their terms.',
  },
  {
    title: 'Why Mobile-First Websites Matter in Kenya',
    docRef: 'doc s6',
    reason: 'Listed twice in the doc (s4 and s6). Duplicated topic.',
  },
  {
    title: 'Next.js vs WordPress: What Should You Use for a Business Website?',
    docRef: 'doc s4',
    reason: 'Already published as "Custom Website vs WordPress".',
  },
  {
    title: 'Kenya Growing Digital Economy: What Businesses Need to Know',
    docRef: 'doc s6',
    reason: 'Already published as "The State of Digital Business in Kenya in 2026".',
  },
  {
    title: 'How Much Does an E-Commerce Website Cost in Kenya?',
    docRef: 'doc s9',
    reason: 'Absorbed as a section of the consolidated software-cost pillar.',
  },
  {
    title: 'How Much Does a Web Application Cost in Kenya?',
    docRef: 'doc s9',
    reason: 'Absorbed as a section of the consolidated software-cost pillar.',
  },
  {
    title: 'How Much Does a Mobile App Cost in Kenya?',
    docRef: 'doc s9',
    reason: 'Absorbed as a section of the consolidated software-cost pillar.',
  },
]

// --- helpers ---

export function getCluster(id: string): Cluster | undefined {
  return CLUSTERS[id as ClusterId]
}

export function getClusterArticles(id: ClusterId) {
  return CLUSTERS[id].members
    .map((slug) => content.find((item) => item.slug === slug))
    .filter((item): item is (typeof content)[number] => item !== undefined)
}

export function getPillar(id: ClusterId) {
  const slug = CLUSTERS[id].pillar
  if (!slug) return undefined
  return content.find((item) => item.slug === slug)
}

/**
 * Articles that should link back to this one: its cluster siblings, plus any
 * explicit cross-cluster links declared on the roadmap.
 */
export function getPlannedLinks(slug: string): string[] {
  const planned = ROADMAP.find((item) => item.slug === slug)
  if (!planned) return []
  return planned.linksTo ?? []
}

export function nextUp(count = 1): PlannedArticle[] {
  return [...ROADMAP].sort((a, b) => a.priority - b.priority).slice(0, count)
}
