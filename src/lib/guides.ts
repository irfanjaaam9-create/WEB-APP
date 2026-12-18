/**
 * Buyer guides: practical, long-form pages that answer what importers search for before
 * they request a quotation. Each guide links to the product line or service it supports.
 *
 * Rules: written from how MachineGate actually works. No prices, tariff rates, lead times,
 * certificates or statistics unless verified and dated. No supplier names.
 */
import type { Faq } from '@/lib/faq-content';

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  title: string;
  /** <title> tag, without the brand suffix. */
  metaTitle: string;
  description: string;
  /** ISO date the guide content last changed. */
  updated: string;
  image: string;
  imageAlt: string;
  /** Product line or service this guide supports (internal links). */
  related: { label: string; href: string }[];
  /** Answer-first summary shown at the top: the part search and AI answers quote. */
  summary: string;
  sections: GuideSection[];
  faqs: Faq[];
};

export const guides: Guide[] = [
  {
    slug: 'how-to-import-machinery-from-china',
    title: 'How to import machinery from China: a step-by-step guide for buyers',
    metaTitle: 'How to Import Machinery from China: Step-by-Step Buyer Guide',
    description:
      'The steps to buy industrial machinery from China with less risk: specification, supplier checks, quotation review, payment terms, inspection, FAT, loading and shipping.',
    updated: '2026-12-18',
    image: '/media/inspection-line.jpg',
    imageAlt: 'Overseas buyer inspecting a roll forming line at a factory in China',
    related: [
      { label: 'Machinery Risk Review', href: '/machinery-risk-review' },
      { label: 'Factory Verification', href: '/factory-verification' },
      { label: 'FAT Support', href: '/fat-support' },
      { label: 'Loading Supervision', href: '/loading-supervision' },
    ],
    summary:
      'To import machinery from China safely, write a clear technical specification, verify that the supplier really builds the machine, compare quotations line by line, tie payments to inspection milestones, run a factory acceptance test before paying the balance, and supervise packing and container loading. Most expensive problems start with a vague specification or a balance paid before testing.',
    sections: [
      {
        heading: '1. Write the specification before you ask for prices',
        paragraphs: [
          'A quotation can only be compared with another if both answer the same specification. Before contacting suppliers, write down what the machine must produce, from which material, and under which conditions in your factory.',
        ],
        list: [
          'Output: pieces, metres or tonnes per hour or per shift, and how many shifts you run',
          'Material: type, grade, thickness or size range, and moisture where it matters (timber, biomass)',
          'Power supply: voltage, frequency and plug or connection standard in your country',
          'Key components you care about: motors, PLC, hydraulics, laser source, cutting head',
          'Space: floor area, height and access for installation',
          'Standards or rules your market applies, such as safety guarding or medical device registration',
        ],
      },
      {
        heading: '2. Check the supplier is real and builds your machine',
        paragraphs: [
          'Many listings that call themselves factories are trading companies. That is not always a problem, but you should know who actually builds the machine, because that company controls quality and delivery.',
          'Check the business registration, how long the company has traded and its export history. Ask for a live video of the workshop and the machine type you want, being built or tested. When the order value is large, or the supplier avoids a live video, have someone visit in person.',
        ],
      },
      {
        heading: '3. Compare quotations line by line',
        paragraphs: [
          'Cheap quotations often leave things out rather than being cheaper for the same machine. Put the quotations side by side against your specification.',
        ],
        table: {
          head: ['Check', 'What to look for'],
          rows: [
            ['Scope', 'Which machines, tooling, spare parts and manuals are included, and which are listed as optional'],
            ['Components', 'Brand and model for motors, PLC, inverter, hydraulics and other critical parts, written in the quotation'],
            ['Capacity', 'Output stated for your material and size, not a best-case figure'],
            ['Power and safety', 'Your voltage and frequency, guarding and emergency stops'],
            ['Testing', 'Whether a factory test with your material is included before shipment'],
            ['Delivery terms', 'Incoterm (for example FOB or CIF), packing method and what happens if delivery is late'],
          ],
        },
      },
      {
        heading: '4. Tie payments to milestones you can check',
        paragraphs: [
          'A common structure is a deposit to start production and the balance before shipment. Whatever terms you agree, make the balance depend on a passed factory acceptance test against the signed technical agreement. Once the balance is paid, you have very little leverage left.',
        ],
      },
      {
        heading: '5. Monitor production, then run a factory acceptance test (FAT)',
        paragraphs: [
          'For custom machines or long lead times, check progress at agreed milestones: frame, machining, assembly and electrical. Problems are cheapest to fix before the machine is painted and assembled.',
          'The factory acceptance test is the final check. Agree in advance what will be run, with which material, and what counts as a pass. Measure output, dimensions and tolerances, and test every safety function. Anything that fails goes on a written punch list and is re-checked before shipment.',
        ],
      },
      {
        heading: '6. Supervise packing and container loading',
        paragraphs: [
          'Much transit damage happens before the container leaves the factory. Check anti-rust treatment, moisture protection and crating, the container condition, lashing and blocking, and count every item against the packing list, including spare parts and tools. Record the container seal number.',
        ],
      },
      {
        heading: '7. Prepare for arrival and installation',
        paragraphs: [
          'Ask your customs broker which documents and import rules apply to the machine in your country before it ships, so the commercial invoice, packing list and any certificates match. Agree installation support, training, spare parts and remote support with the supplier in writing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is it safe to buy machinery directly from a Chinese supplier?',
        answer:
          'It can be, if you verify the supplier, agree a written technical specification and only pay the balance after a factory acceptance test. The risk comes from vague specifications, unverified suppliers and paying in full before testing.',
      },
      {
        question: 'Do I need to travel to China to inspect a machine?',
        answer:
          'No. A sourcing partner can attend the factory test for you, stream it live on video and send a written report with measurements, photos and video before you pay the balance.',
      },
      {
        question: 'Who handles customs in my country?',
        answer:
          'Import customs is normally handled by your own customs broker or freight forwarder. Ask them early which documents and rules apply, so the shipping documents from China match.',
      },
    ],
  },
  {
    slug: 'roll-forming-machine-buying-checklist',
    title: 'Roll forming machine buying checklist: what to confirm before you order',
    metaTitle: 'Roll Forming Machine Buying Checklist: What to Confirm Before Ordering',
    description:
      'A practical checklist for buying a roofing sheet, purlin or deck roll forming machine from China: profile drawing, coil specification, rollers, cutting, controls and factory testing.',
    updated: '2026-12-18',
    image: '/media/inspection-rollers.jpg',
    imageAlt: 'Roller stations of a roll forming machine being inspected',
    related: [
      { label: 'Roll forming machines', href: '/equipment/roll-forming' },
      { label: 'FAT Support', href: '/fat-support' },
    ],
    summary:
      'Before ordering a roll forming machine, confirm the exact profile drawing, the coil width, thickness and steel grade you will run, the roller material and surface treatment, the cutting system and tolerance, the PLC and hydraulic component brands, your power supply, and a test run with real coil at the factory before paying the balance.',
    sections: [
      {
        heading: 'Start from the profile drawing',
        paragraphs: [
          'The profile drawing defines the machine. Send a dimensioned drawing of the finished sheet or section, including rib height, pitch, effective cover width and tolerances. If you are copying a profile already on your market, send a physical sample or a precise drawing of it, not a photo.',
        ],
      },
      {
        heading: 'Match the machine to the coil you actually run',
        list: [
          'Coil width and the thickness range, minimum to maximum',
          'Steel grade and yield strength: high-strength steel needs a stronger machine than mild steel',
          'Coating: galvanised, galvalume or pre-painted, which affects roller finish and handling',
          'Coil weight and inner diameter, which decide the decoiler',
        ],
        paragraphs: [
          'A machine tested on soft, thin sample coil can struggle with the harder or thicker coil you buy locally. Ask for the test run to use coil matching your specification.',
        ],
      },
      {
        heading: 'Rollers, frame and drive',
        list: [
          'Roller material, hardening and chrome plating, confirmed in writing',
          'Number of forming stations for your profile',
          'Frame type and shaft diameter',
          'Drive type (chain or gearbox) and main motor power',
        ],
      },
      {
        heading: 'Cutting, controls and output',
        list: [
          'Cutting method (hydraulic post-cut or other) and the cut-length tolerance you need',
          'PLC, inverter, encoder and hydraulic component brands written in the contract',
          'Line speed for your profile and thickness',
          'Operator panel language',
          'Run-out table, stacker or auto-packing if you need them',
        ],
      },
      {
        heading: 'Power, safety and shipping',
        list: [
          'Voltage, frequency and plug standard set for your country',
          'Guarding and emergency stops on the machine',
          'Spare rollers or blades, tools and the manual included',
          'Packing method for sea freight and container loading plan',
        ],
      },
      {
        heading: 'What to check at the factory test',
        ordered: true,
        list: [
          'Run real coil to your specification',
          'Measure the formed profile against the drawing at several points',
          'Check cut-length accuracy over a series of sheets',
          'Check line speed and that the cutting station keeps up',
          'Confirm component brands on the machine match the contract',
          'Record everything on video before releasing the balance',
        ],
      },
    ],
    faqs: [
      {
        question: 'What information does a supplier need to quote a roll forming machine?',
        answer:
          'A dimensioned profile drawing, the coil width, thickness range and steel grade, the line speed and cutting method you want, your power supply, and any extras such as a stacker or auto-packing.',
      },
      {
        question: 'Can one roll forming machine make two different profiles?',
        answer:
          'Yes, double-layer and some combined machines produce two or three profiles on one frame. They save floor space but cost more and run one profile at a time, so they suit buyers who switch profiles regularly.',
      },
    ],
  },
  {
    slug: 'how-to-start-a-wood-pallet-production-line',
    title: 'How to plan a wood pallet production line: machines, sizing and inspection',
    metaTitle: 'How to Plan a Wood Pallet Production Line: Machines & Sizing',
    description:
      'What machines a pallet plant needs, how to size the line to your output and pallet standard, and what to check on nailing machines, saws and chippers before they ship.',
    updated: '2026-12-18',
    image: '/media/wood-chipper-inspection.jpg',
    imageAlt: 'Buyer inspecting an industrial wood chipper at a factory in China',
    related: [
      { label: 'Wood pallet machines', href: '/equipment/wood-pallet-machines' },
      { label: 'Factory Verification', href: '/factory-verification' },
    ],
    summary:
      'A wood pallet line is planned from three inputs: the pallet types and standards your customers order, your daily output target, and the timber you can buy. Those decide whether you need board cutting and multi-blade saws, block cutting or block presses, a manual, semi-automatic or automatic nailing station, and a chipper for waste wood.',
    sections: [
      {
        heading: 'Start with the pallets your customers order',
        paragraphs: [
          'List every pallet type you will make: stringer or block pallets, EUR, GMA or custom sizes, and any heat treatment or marking your customers require. A line built for one standard pallet is simpler and faster than one that must switch between many sizes.',
        ],
      },
      {
        heading: 'Machines in a typical pallet plant',
        table: {
          head: ['Stage', 'Machines', 'Decides'],
          rows: [
            ['Board preparation', 'Multi-blade rip saws, round-log multi-blade saws, cross-cut saws', 'Board sizes and how much timber you can process'],
            ['Blocks and stringers', 'Block cutting machines, sawdust block presses, stringer notchers', 'Whether you buy blocks or make them'],
            ['Assembly', 'Stringer or block pallet nailing machines', 'Daily output and pallet types'],
            ['Finishing', 'Corner cutting, stacking, marking', 'Labour per pallet'],
            ['Waste wood', 'Drum chippers and wood crushers', 'What happens to offcuts and old pallets'],
            ['Repair and recycling', 'Dismantling and repair equipment', 'Whether you add a used-pallet business'],
          ],
        },
      },
      {
        heading: 'Size the line to your output',
        paragraphs: [
          'Work out how many pallets you need per shift, then check that every stage can keep up with the nailing station. A fast nailing machine is wasted if board cutting or block supply is the bottleneck. Ask the manufacturer for the output of each machine with your board sizes, not the brochure maximum.',
        ],
      },
      {
        heading: 'What to check before the machines ship',
        list: [
          'Pallet dimensions and standard confirmed before the order',
          'Blade specification, spacers and spare blade sets for multi-blade saws',
          'Chipper rotor, knives and infeed size checked against your raw material',
          'Trial run with your board or log sizes, filmed for your approval',
          'Motors, pneumatics and electrics against the specification',
          'Guarding and emergency stops on every machine',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I buy pallet blocks or make them myself?',
        answer:
          'It depends on volume and raw material. Making blocks from sawdust or offcuts with a block press uses waste wood, but adds a machine and drying. At lower volumes, buying blocks is often simpler.',
      },
      {
        question: 'Can one nailing machine make EUR and GMA pallets?',
        answer:
          'Some machines can be adjusted for several sizes, but changeovers take time. Confirm with the manufacturer which sizes a specific machine handles and how long a changeover takes.',
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
