// All page copy lives here. Source: "offer 9 (1).pdf" (positioning, services, system, promise,
// team, pricing) plus the earlier ad copy (case studies, qualifier). No em or en dashes.

export type BrandIcon = 'google' | 'chatgpt' | 'claude' | 'meta' | 'instagram' | 'gemini' | 'perplexity' | 'youtube' | 'whatsapp' | 'hubspot' | 'analytics' | 'googleads';

export const tagline = 'Design. Technology. Marketing. Growth.';

export const nav = [
  { href: '#results', label: 'Results' },
  { href: '#services', label: 'Services' },
  { href: '#system', label: 'Growth system' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export const hero = {
  chip: 'Growth partner for architecture, interior design and real estate firms',
  title: 'A ₹1 Cr to ₹10 Cr project pipeline. Every month.',
  sub: 'One integrated growth system combining website redesign, technology, branding, conversion rate optimisation, performance marketing and AI-powered search visibility.',
  primary: 'Check if your firm qualifies',
  secondary: 'See results',
  note: '60 seconds. 6 quick questions.',
  panel: {
    label: 'Case study 02',
    firm: 'Interior and architecture firm',
    stats: [
      { value: '₹3.5 Cr', label: 'Project pipeline' },
      { value: '720+', label: 'Enquiries' },
      { value: '75', label: 'Days' },
    ],
    ranks: [
      { icon: 'google' as BrandIcon, rank: '#1', text: 'Best interior designers' },
      { icon: 'chatgpt' as BrandIcon, rank: '#1', text: 'Interior designers' },
      { icon: 'google' as BrandIcon, rank: '#2', text: 'Top design firms' },
    ],
  },
};

export const sources = {
  line: 'Your next client is searching here. We make sure they find you.',
  items: [
    { icon: 'google' as BrandIcon, label: 'Google' },
    { icon: 'chatgpt' as BrandIcon, label: 'ChatGPT' },
    { icon: 'claude' as BrandIcon, label: 'Claude' },
    { icon: 'gemini' as BrandIcon, label: 'Gemini' },
    { icon: 'perplexity' as BrandIcon, label: 'Perplexity' },
    { icon: 'meta' as BrandIcon, label: 'Meta Ads' },
    { icon: 'instagram' as BrandIcon, label: 'Instagram' },
  ],
};

export const results = {
  title: 'Results first.',
  mute: '₹19.9 Cr in project pipeline across four firms.',
  cta: 'Get results like these',
  cases: [
    { name: 'Interior design firm', pipe: 1.2, enq: 350, qual: 45, spend: '₹45K', spendN: 45e3, days: 60,
      ranks: [['google', '#1 Google', 'Best Interior Designers in their city'], ['chatgpt', '#1 ChatGPT', 'Best Interior Designers in their city']] },
    { name: 'Interior and architecture firm', pipe: 3.5, enq: 720, qual: 90, spend: '₹85K', spendN: 85e3, days: 75,
      ranks: [['google', '#1 Google', 'Best Interior Designers in their city'], ['chatgpt', '#1 ChatGPT', 'Interior Designers in their city'], ['google', '#2 Google', 'Top Interior Design Firms in their city']] },
    { name: 'Architecture firm', pipe: 5.2, enq: 480, qual: 65, spend: '₹1.2L', spendN: 1.2e5, days: 90,
      ranks: [['google', '#1 Google', 'Best Architects in their city'], ['chatgpt', '#1 ChatGPT', 'Architecture Firms in their city'], ['chatgpt', '#2 ChatGPT', 'Residential Architects in their city']] },
    { name: 'Design firm', pipe: 10, enq: 1200, qual: 150, spend: '₹2.5L', spendN: 2.5e5, days: 120,
      ranks: [['google', '#1 Google', 'Best Interior Designers in their city'], ['chatgpt', '#1 ChatGPT', 'Best Architecture Firms in their city'], ['google', '#2 Google', 'Top Design Firms in their city']] },
  ] as { name: string; pipe: number; enq: number; qual: number; spend: string; spendN: number; days: number; ranks: [BrandIcon, string, string][] }[],
};

export const services = {
  title: 'What we do.',
  mute: 'Design, technology and marketing under one roof.',
  lead: 'We help architecture, interior design and real estate firms generate 100+ qualified project enquiries every month through Meta Ads, Google, ChatGPT and other AI search platforms, while building the digital infrastructure and conversion systems needed to turn those enquiries into high-value, signed projects.',
  items: [
    { icon: 'layout', title: 'Website Redesign', text: 'Premium, conversion-focused websites that communicate your expertise, showcase your portfolio and build trust with high-value buyers.' },
    { icon: 'code', title: 'Technology & Development', text: 'High-performance websites, custom web solutions, integrations, CRM workflows and marketing automation.' },
    { icon: 'megaphone', title: 'Performance Marketing', text: 'Meta Ads and Google Ads campaigns targeting buyers with genuine project requirements and budgets.', brands: ['meta', 'google'] as BrandIcon[] },
    { icon: 'search', title: 'SEO & AI Search Visibility', text: 'Improve rankings across Google, ChatGPT, Gemini and Perplexity for high-intent searches.', brands: ['google', 'chatgpt', 'gemini', 'perplexity'] as BrandIcon[] },
    { icon: 'palette', title: 'Creative & Brand Strategy', text: 'Strategic positioning, premium creatives, landing pages and messaging that differentiate your firm.' },
    { icon: 'filter', title: 'Lead Qualification & Conversion', text: 'Systems to screen enquiries by budget, location, project requirements, timeline and decision-making authority.' },
  ] as { icon: string; title: string; text: string; brands?: BrandIcon[] }[],
};

export const system = {
  title: 'One integrated growth system.',
  mute: 'From online discovery to signed projects.',
  lead: "We don't just generate leads. We build the complete digital growth infrastructure that takes your firm from online discovery to qualified enquiries and signed projects.",
  flow: [
    { name: 'Website', text: 'Positioning and portfolio that earn trust', icon: 'layout' },
    { name: 'Traffic', text: 'Meta Ads, Google and AI search', icon: 'radar' },
    { name: 'Enquiries', text: '100+ project enquiries a month', icon: 'inbox' },
    { name: 'Qualification', text: 'Budget, timeline and authority screened', icon: 'filter' },
    { name: 'Site Visits', text: 'Booked with decision makers', icon: 'pin' },
    { name: 'Signed Projects', text: '₹1 Cr to ₹10 Cr monthly pipeline', icon: 'signed' },
  ],
  flowTitle: 'From discovery to signature',
  channels: [
    { icon: 'meta' as BrandIcon, label: 'Meta Ads', tick: 38 },
    { icon: 'instagram' as BrandIcon, label: 'Instagram', tick: 21 },
    { icon: 'google' as BrandIcon, label: 'Google Search', tick: 27 },
    { icon: 'chatgpt' as BrandIcon, label: 'ChatGPT', tick: 12 },
    { icon: 'gemini' as BrandIcon, label: 'Gemini', tick: 6 },
    { icon: 'perplexity' as BrandIcon, label: 'Perplexity', tick: 4 },
  ],
  leads: [
    ['Villa interiors, 4BHK', 'Budget ₹40 to 60 L, starts in 30 days'],
    ['Office fit-out, 6,000 sq ft', 'Budget ₹1.2 Cr, owner on call'],
    ['Luxury residence, new build', 'Budget ₹3 Cr, site ready'],
    ['Penthouse interiors', 'Budget ₹75 L, within 2 months'],
  ],
  coreMsgs: ['Qualifying enquiry', 'Checking budget', 'Confirming timeline'],
  caption: 'Live view of the Essor system. Sample enquiry.',
  steps: [
    { n: '1.0', nav: 'Website', title: 'A website that earns ₹1 crore trust', text: 'Premium, conversion-focused websites that communicate your expertise, showcase your portfolio and build trust with high-value buyers.' },
    { n: '1.1', nav: 'Traffic', title: 'Performance marketing that reaches real buyers', text: 'Meta Ads and Google Ads campaigns targeting buyers with genuine project requirements and budgets. Not random leads.' },
    { n: '1.2', nav: 'Search visibility', title: 'Rank where high-intent clients search', text: 'Rankings across Google, ChatGPT, Gemini and Perplexity for searches like "best luxury interior designers" and "best architects for villas".' },
    { n: '1.3', nav: 'Qualification', title: 'Only qualified projects reach your desk', text: 'Every enquiry is screened by budget, location, project requirements, timeline and decision-making authority before it reaches you.' },
  ],
  stepCta: 'Book a free call',
};

export const firms = {
  title: 'Built for firms that design and build.',
  lead: 'A ₹15 lakh apartment and a ₹10 crore villa need different strategies. We build yours around your project values, city and competition.',
  cta: 'Check eligibility',
  items: [
    { title: 'Interior design firms', text: 'Residential and commercial interiors, from ₹15 lakh apartments to luxury villas.', img: '/photo/interior.jpg', alt: 'Bright living room opening onto misty hills', q: 'Best luxury interior designers near me', engine: 'chatgpt' as BrandIcon },
    { title: 'Architecture firms', text: 'Residential and commercial architecture, including ₹2 to 10 crore builds.', img: '/photo/house.jpg', alt: 'Concrete house on a misty hillside', q: 'Best architects for villas in Bangalore', engine: 'google' as BrandIcon },
    { title: 'Real estate firms', text: 'Developers and premium residential projects that need serious, qualified buyers.', img: '/photo/tower.jpg', alt: 'Residential tower with curved planted balconies', q: 'Premium 3BHK apartments near the city centre', engine: 'google' as BrandIcon },
    { title: 'Luxury and turnkey studios', text: 'Villa designers and design-build companies delivering end to end.', img: '/photo/court.jpg', alt: 'Limestone villa courtyard with an olive tree', q: 'Turnkey villa design and build company', engine: 'chatgpt' as BrandIcon },
  ],
};

export const promise = {
  chip: 'Our promise',
  title: ['Miss the target and we keep working.', 'At no extra cost.'],
  text: 'If we miss the agreed monthly target of qualified, project-ready enquiries, we continue working at no additional cost until we achieve it, subject to the agreed engagement terms.',
  cta: 'Check if your firm qualifies',
  facts: [
    { icon: 'users', title: '50+', text: 'Marketing and technology specialists' },
    { icon: 'sliders', title: 'No fixed budget', text: 'We start from your current spend and goals' },
    { icon: 'target', title: 'One system', text: 'Website, traffic, enquiries, qualification and conversion' },
  ],
};

export type Cell = string | boolean;
export const pricing = {
  title: 'Engagement plans.',
  mute: 'Three depths of growth. One integrated system.',
  note: 'All plans: 6 month minimum engagement. Meta Ads spend is billed separately.',
  plans: [
    { id: 'authority', name: 'Authority', depth: 1, icon: 'badge', price: '₹50,000', for: 'For firms building a credible, findable presence.', outcome: 'Be found and trusted when clients search for firms like yours.',
      highlights: [['web', 'Full website redesign'], ['rank', 'Google, ChatGPT & Claude ranking + GBP'], ['ads', '3 Meta Ads campaigns'], ['social', '10 social posts a month'], ['crm', 'CRM + WhatsApp lead automation setup'], ['calls', 'Monthly reporting and strategy call']] },
    { id: 'dominance', name: 'Dominance', depth: 2, icon: 'trending', price: '₹90,000', for: 'For firms ready to scale enquiries.', outcome: 'Own high-intent search in your city and fill your pipeline every month.', featured: true,
      highlights: [['plus', 'Everything in Authority'], ['ads', '5 Meta Ads campaigns + retargeting'], ['social', '16 social posts + reels a month'], ['crm', 'CRM setup + WhatsApp follow-up flows'], ['youtube', 'YouTube "Best firms in [city]" every quarter'], ['calls', 'Fortnightly strategy calls']] },
    { id: 'flagship', name: 'Flagship', depth: 3, icon: 'crown', price: '₹1,50,000', for: 'For firms targeting ₹10 Cr+ pipelines.', outcome: 'A dedicated growth team running every channel, end to end.',
      highlights: [['web', 'Premium, case-study-led website'], ['ads', 'Full funnel Meta Ads + creative testing'], ['social', 'Full content production + monthly shoot day'], ['crm', 'CRM + WhatsApp automation fully built and managed'], ['youtube', 'YouTube "Best firms in [city]" every month'], ['calls', 'Weekly calls + dedicated strategist']] },
  ] as { id: string; name: string; price: string; for: string; outcome: string; featured?: boolean; depth: number; icon: string; highlights: [string, string][] }[],
  compareTitle: 'Compare plans',
  groups: [
    { name: 'Website & technology', icon: 'web', rows: [
      ['web', 'Full website redesign', true, true, 'Premium, case-study-led'],
      ['shield', 'Hosting, maintenance & security', true, true, true],
    ] },
    { name: 'Search visibility', icon: 'rank', rows: [
      ['rank', 'Google, ChatGPT & Claude ranking + GBP', true, true, true],
      ['youtube', 'YouTube: "Best firms in [city]"', 'Add-on', '1 per quarter', '1 per month'],
    ] },
    { name: 'Marketing', icon: 'ads', rows: [
      ['meta', 'Meta Ads management', '3 campaigns', '5 campaigns + retargeting', 'Full funnel + creative testing'],
      ['social', 'Social media', '10 posts', '16 posts + reels', 'Full content production + monthly shoot day'],
    ] },
    { name: 'Conversion', icon: 'crm', rows: [
      ['crm', 'CRM + WhatsApp lead automation', 'Setup', 'Setup + follow-up flows', 'Fully built and managed'],
    ] },
    { name: 'Partnership', icon: 'calls', rows: [
      ['calls', 'Reporting and strategy calls', 'Monthly', 'Fortnightly', 'Weekly + dedicated strategist'],
      ['clock', 'Minimum engagement', '6 months', '6 months', '6 months'],
    ] },
  ] as { name: string; icon: string; rows: [string, string, Cell, Cell, Cell][] }[],
  footnote: 'Meta Ads spend is billed separately and paid directly to the platform.',
};

// PLACEHOLDERS: replace with the real team (photo in /public/team, name, designation).
export const team = {
  title: 'The team behind your growth.',
  mute: 'Strategy, design, technology and performance under one roof.',
  members: [
    { name: 'Team member', role: 'Founder & CEO', photo: '' },
    { name: 'Team member', role: 'Co-Founder', photo: '' },
    { name: 'Team member', role: 'Head of Performance Marketing', photo: '' },
    { name: 'Team member', role: 'Head of Design & Technology', photo: '' },
  ],
  extra: { value: '50+', text: 'Specialists across design, technology, SEO and performance marketing' },
};

export const qualify = {
  title: 'See if your firm qualifies.',
  mute: '60 seconds. 6 quick questions.',
  steps: [
    { title: 'Answer 6 questions', text: 'Your firm, projects and goals' },
    { title: 'We review your market', text: 'Spend, project values, competitors' },
    { title: 'Get your growth plan', text: 'Built around your firm' },
  ],
  questions: [
    { name: 'role', q: 'What is your role?', opts: [['Founder / Owner', 1], ['Managing Director', 1], ['Partner', 1], ['Principal Architect', 1], ['Design Director', 1], ['Marketing Head', 1], ['Other', 0]] },
    { name: 'projects', q: 'How many projects does your firm handle a year?', opts: [['Under 5', 0], ['5 to 10', 1], ['10 to 25', 1], ['25 to 50', 1], ['50+', 1]] },
    { name: 'pipeline', q: 'What is your target monthly project sales pipeline?', opts: [['₹50 Lakhs+', 1], ['₹1 Cr+', 1], ['₹3 Cr+', 1], ['₹5 Cr+', 1], ['₹10 Cr+', 1], ['Not sure yet', 0]] },
    { name: 'spend', q: 'What is your current monthly marketing or ad spend?', opts: [['Under ₹25,000', 0], ['₹25,000 to ₹50,000', 0], ['₹50,000 to ₹1 Lakh', 1], ['₹1 to 3 Lakhs', 1], ['₹3 to 5 Lakhs', 1], ['₹5 Lakhs+', 1]] },
    { name: 'value', q: 'What is the average value of your projects?', opts: [['Under ₹5 Lakhs', 0], ['₹5 to 15 Lakhs', 1], ['₹15 to 30 Lakhs', 1], ['₹30 to 50 Lakhs', 1], ['₹50 Lakhs to ₹1 Cr', 1], ['₹1 Cr+', 1]] },
    { name: 'soon', q: 'How soon do you want more projects?', opts: [['Within 30 days', 1], ['1 to 3 months', 1], ['3 to 6 months', 0], ['Just exploring', 0]] },
  ] as { name: string; q: string; opts: [string, number][] }[],
  contact: {
    legend: 'Where should we send your growth plan?',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', auto: 'name' },
      { name: 'email', label: 'Business email', type: 'email', auto: 'email' },
      { name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel' },
      { name: 'firm', label: 'Firm name', type: 'text', auto: 'organization' },
      { name: 'site', label: 'Website or portfolio', type: 'text', auto: 'url' },
      { name: 'city', label: 'City', type: 'text', auto: 'address-level2' },
      { name: 'competitors', label: 'Top 3 competitors in your city', type: 'text', auto: 'off', wide: true, placeholder: 'Names or websites' },
    ],
  },
  next: 'We review your details and reach out to understand your current marketing spend, project values, enquiry volume and growth targets.',
  trust: [
    { icon: 'shield', text: 'Guaranteed enquiry target' },
    { icon: 'clock', text: 'Takes 60 seconds' },
    { icon: 'lock', text: 'Your details stay private' },
  ],
  ok: { title: 'Your firm looks like a strong fit.', text: 'Thanks! Your firm appears to be a potential fit for our growth programme. Our team will review your details and contact you shortly to discuss your project acquisition and growth targets.' },
  no: { title: 'Thank you for your interest.', text: 'Based on the information provided, your firm may not currently be the right fit for our growth programme.' },
};

export const faq = {
  title: 'Questions,',
  mute: 'answered plainly.',
  items: [
    { q: 'Do I have to commit to a fixed marketing budget?', a: 'No. We first understand your current spend, pipeline, services, competition and goals. Then we build the strategy around you.' },
    { q: 'What is the minimum engagement?', a: 'Every plan runs for a minimum of 6 months. That is the time a complete growth system needs to compound across website, search and ads.' },
    { q: 'Is ad spend included in the plan?', a: 'No. Meta Ads spend is billed separately and paid directly to the platform. Your plan covers strategy, creative, management and optimisation.' },
    { q: 'How fast will enquiries start?', a: 'Our case studies reached 350 to 1,200+ enquiries within 60 to 120 days. Your timeline depends on your market, project values and current visibility.' },
    { q: "What if you don't hit the target?", a: 'We continue working at no additional cost until the agreed monthly target of qualified, project-ready enquiries is met, subject to the agreed engagement terms.' },
    { q: 'What happens after I submit?', a: 'Our team reviews your details and reaches out to understand your business, project values and growth targets.' },
  ],
};

export const footer = {
  title: 'Ready to build your ₹10 Cr project pipeline?',
  sub: 'See if your firm qualifies. 60 seconds, 6 quick questions.',
  cta: 'Work with us',
  cols: [
    { k: 'Growth for', links: [['#firms', 'Architecture firms'], ['#firms', 'Interior design firms'], ['#firms', 'Real estate firms']] },
    { k: 'What we do', links: [['#services', 'Website redesign'], ['#services', 'Technology & development'], ['#services', 'Performance marketing'], ['#services', 'SEO & AI search visibility']] },
    { k: 'Explore', links: [['#results', 'Results'], ['#system', 'Growth system'], ['#pricing', 'Pricing'], ['#faq', 'FAQ']] },
  ] as { k: string; links: [string, string][] }[],
  legal: '© 2026 Essor. All rights reserved.',
};
