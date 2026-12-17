export type ServiceContent = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  video?: string;
  whenToUse: string[];
  includes: { t: string; d: string }[];
  deliverable: string;
  callout: { t: string; d: string };
  cta: string;
};

export const serviceContent: Record<string, ServiceContent> = {
  'machinery-risk-review': {
    slug: 'machinery-risk-review',
    name: 'Machinery Risk Review',
    eyebrow: 'Before you pay a deposit',
    title: 'A second opinion before money moves.',
    intro: 'Send us the quotation, the supplier name and your specification. We tell you what is missing, what looks wrong and what to ask before you commit.',
    image: '/media/inspection-samples.jpg',
    whenToUse: ['You have a quotation but have never worked with this supplier', 'The price looks too good to be true', 'The specification is vague or only in Chinese', 'You are comparing several quotations that do not line up'],
    includes: [
      { t: 'Supplier background check', d: 'Business registration, years trading, export history and whether they actually manufacture.' },
      { t: 'Quotation line-by-line review', d: 'Missing items, optional extras priced as standard, unclear brands and vague capacity claims.' },
      { t: 'Specification gap analysis', d: 'Power supply, material, tolerances and components checked against what you need.' },
      { t: 'Certificate check', d: 'Whether the certificates shown are real, current and actually cover the machine offered.' },
    ],
    deliverable: 'A written report with a clear risk rating and the questions to send the supplier.',
    callout: { t: 'Most problems start in the quotation', d: 'The cheapest time to fix a misunderstanding is before the deposit. After it, you are negotiating from a weaker position.' },
    cta: 'Request a risk review',
  },
  'factory-verification': {
    slug: 'factory-verification',
    name: 'Factory Verification',
    eyebrow: 'On-site audit',
    title: 'We visit the factory so you know it is real.',
    intro: 'Many “factories” online are trading companies. We go in person, confirm the supplier really builds your machine and assess whether they can deliver it.',
    image: '/media/wood-chipper-wide.jpg',
    whenToUse: ['First order with a new supplier', 'Large order value or long lead time', 'Supplier will not do a live video tour', 'You need a factory audit for your own compliance'],
    includes: [
      { t: 'Physical site visit', d: 'Address, buildings, workshop size and production equipment confirmed and photographed.' },
      { t: 'Production capability', d: 'Whether your machine type is being built on site, and by whom.' },
      { t: 'Quality control systems', d: 'Incoming parts checks, in-process QC, test equipment and records.' },
      { t: 'Management interview', d: 'Lead times, capacity, export experience and after-sales support, asked face to face in Mandarin.' },
    ],
    deliverable: 'A photo and video report with our honest assessment and a recommendation.',
    callout: { t: 'Trader or manufacturer?', d: 'Buying through a trader is not always wrong, but you should know it. We tell you what you are actually dealing with.' },
    cta: 'Book a factory verification',
  },
  'production-monitoring': {
    slug: 'production-monitoring',
    name: 'Production Monitoring',
    eyebrow: 'During manufacturing',
    title: 'See your machine being built, not just finished.',
    intro: 'Delays and shortcuts are easiest to fix while the machine is still in pieces. We visit at agreed milestones and send you what we see.',
    image: '/media/inspection-rollers.jpg',
    video: '/media/roll-forming-inspection.mp4',
    whenToUse: ['Lead times of more than four weeks', 'Custom or non-standard machines', 'Previous experience with late deliveries', 'Components you specified by brand'],
    includes: [
      { t: 'Milestone visits', d: 'Frame, machining, assembly and electrical stages checked against the schedule.' },
      { t: 'Component verification', d: 'Motors, PLCs, hydraulics and bearings checked against the brands in your agreement.' },
      { t: 'Early defect spotting', d: 'Welding, machining and finishing issues raised before they are painted over.' },
      { t: 'Engineer liaison', d: 'Your technical questions explained to the factory engineers in Mandarin, answers back in English.' },
    ],
    deliverable: 'Dated photo and video updates at every milestone, with any issues flagged immediately.',
    callout: { t: 'No surprises at shipment', d: 'A two-week delay discovered at week two is manageable. Discovered at shipment, it costs you a season.' },
    cta: 'Set up production monitoring',
  },
  'video-factory-visit': {
    slug: 'video-factory-visit',
    name: 'Video Factory Visit',
    eyebrow: 'Paid service · WeChat or WhatsApp video',
    title: 'Walk the factory floor without flying to China.',
    intro: 'We go to the factory in person and take you round on a live WeChat or WhatsApp video call. You see the workshop and the machine you are considering, ask your own questions, and we translate between you and the engineers.',
    image: '/media/laser-factory-walk-poster.jpg',
    video: '/media/laser-factory-walk.mp4',
    whenToUse: ['Before you shortlist a supplier', 'When you want to see a machine running before you order', 'When travelling to China is not practical', 'When you want to meet the team who will build your machine'],
    includes: [
      { t: 'Booked at your time', d: 'We agree a slot that suits your time zone and confirm the factory and the machine to be shown in advance.' },
      { t: 'Live walk-through', d: 'Workshop, production line, finished machines and the machine you asked about, shown live rather than as a pre-recorded video.' },
      { t: 'Translation on the call', d: 'We translate between you and the factory engineers in English and Mandarin, so nothing gets lost.' },
      { t: 'Your questions covered', d: 'Send your questions before the call and we make sure each one is answered while we are there.' },
    ],
    deliverable: 'Notes after the call: what you saw, the answers you got and the points still open.',
    callout: { t: 'Paid per visit, quoted upfront', d: 'The fee depends on where the factory is and the travel involved. We confirm it in writing before we book.' },
    cta: 'Book a video factory visit',
  },
  'fat-support': {
    slug: 'fat-support',
    name: 'FAT Support',
    eyebrow: 'Factory acceptance test',
    title: 'The last check before you release the balance.',
    intro: 'If you cannot travel to China, we attend the factory acceptance test for you, run it to your checklist and stream the critical parts live.',
    image: '/media/inspection-line.jpg',
    video: '/media/roll-forming-floor.mp4',
    whenToUse: ['Before paying the final balance', 'Any machine that must hit a capacity or tolerance', 'When you cannot travel to China', 'When the factory proposes a video-only test'],
    includes: [
      { t: 'Test protocol', d: 'Agreed with you in advance: what to run, with which material, and what “pass” means.' },
      { t: 'Live video', d: 'You watch critical test phases in real time and ask for anything to be re-run.' },
      { t: 'Performance and safety', d: 'Output, dimensions, tolerances, guarding, emergency stops and interlocks verified.' },
      { t: 'Punch list', d: 'Every item that needs fixing, documented, re-checked and signed off before shipment.' },
    ],
    deliverable: 'A signed FAT report with measurements, photos and video, ready to support your payment decision.',
    callout: { t: 'Never pay the balance without it', d: 'A passed FAT is your evidence. Once the balance is paid, your leverage is gone.' },
    cta: 'Schedule FAT support',
  },
  'loading-supervision': {
    slug: 'loading-supervision',
    name: 'Loading Supervision',
    eyebrow: 'At the container',
    title: 'Packed right, loaded right, sealed right.',
    intro: 'Most transit damage is caused before the container leaves the factory. We are there when your machine is packed, lifted, lashed and sealed.',
    image: '/media/inspection-samples.jpg',
    whenToUse: ['Every sea shipment of heavy machinery', 'Mixed loads of machines and spare parts', 'Long sea routes or humid climates', 'Shipments that must match a letter of credit'],
    includes: [
      { t: 'Packing and protection', d: 'Anti-rust treatment, moisture barriers and crating checked before loading.' },
      { t: 'Container condition', d: 'Floor, walls, doors and seals inspected for damage, holes and leaks.' },
      { t: 'Lashing and blocking', d: 'Heavy items secured so nothing can move at sea.' },
      { t: 'Quantity check', d: 'Every item counted against the packing list, including spare parts and tools.' },
    ],
    deliverable: 'A loading report with photos of every stage and the container seal number.',
    callout: { t: 'The cheapest insurance you can buy', d: 'One afternoon of supervision costs far less than a damaged machine and an insurance claim.' },
    cta: 'Book loading supervision',
  },
};
