/**
 * Built-in product categories shown on the public site.
 *
 * Content describes the equipment MachineGate sources and the checks we run.
 * Technical figures come from manufacturer catalogues; prices and certificates
 * are confirmed per project. Never put supplier names or model codes here.
 * Categories added in the admin "Machinery" section are merged in at runtime.
 */

export type CategoryModel = {
  name: string;
  image?: string;
  tag?: string;
  specs: string[];
};

export type MediaItem = { type: 'image' | 'video'; src: string; poster?: string; caption: string; position?: string };

export type MachineryCategory = {
  slug: string;
  name: string;
  eyebrow?: string;
  short: string;
  overview: string;
  image?: string;
  imageAlt?: string;
  machines: string[];
  buyers: string[];
  checks: string[];
  models?: CategoryModel[];
  alsoAvailable?: string[];
  media?: MediaItem[];
  note?: string;
  adminId?: string;
};

export const machineryCategories: MachineryCategory[] = [
  {
    slug: 'wood-pallet-machines',
    name: 'Wood pallet machines',
    eyebrow: 'Wood processing',
    short: 'Pallet production, wood chippers, multi-blade saws and timber processing.',
    overview:
      'Equipment for pallet plants and wood processors, from a first nailing station to a full line with chippers and multi-blade saws. We size the line to your daily output, your timber and the pallet standards your customers demand, then check every machine on the factory floor before it ships.',
    image: '/media/wood-chipper-inspection.jpg',
    imageAlt: 'Buyer and MachineGate team inspecting an industrial wood chipper in China',
    machines: [
      'Stringer and block pallet nailing machines',
      'Pallet block cutting and sawdust block presses',
      'Stringer notching and corner cutting machines',
      'Multi-blade rip saws and round-log multi-blade saws',
      'Drum wood chippers and wood crushers',
      'Pallet dismantling, repair and stacking equipment',
    ],
    buyers: ['Pallet manufacturers', 'Pallet recyclers', 'Sawmills adding a pallet line', 'Timber and packaging companies'],
    checks: [
      'Pallet dimensions and standard confirmed before the order (EUR, GMA or custom)',
      'Blade specification, spacers and spare blade sets agreed up front',
      'Chipper rotor, knives and infeed size checked against your raw material',
      'Trial run with your board or log sizes, filmed for your approval',
      'Motors, pneumatics and electrics checked against the specification',
      'Safety guarding and emergency stops verified on the machine',
    ],
    media: [
      { type: 'image', src: '/media/wood-chipper-inspection.jpg', caption: 'Wood chipper inspection with an overseas buyer' },
      { type: 'image', src: '/media/drum-chipper-inspection.jpg', caption: 'Drum chipper check before packing' },
      { type: 'image', src: '/media/wood-chipper-wide.jpg', caption: 'Reviewing the line layout on the factory floor' },
      { type: 'video', src: '/media/drum-chipper-running.mp4', poster: '/media/drum-chipper-running-poster.jpg', caption: 'Drum chipper running, with chips carried away on the conveyor' },
      { type: 'image', src: '/media/drum-chipper-workshop.jpg', caption: 'Drum wood chipper on the factory floor' },
      { type: 'video', src: '/media/drum-chipper-walkaround.mp4', poster: '/media/drum-chipper-walkaround-poster.jpg', caption: 'Drum chipper walk-around: infeed conveyor, body and drive' },
    ],
  },
  {
    slug: 'roll-forming',
    name: 'Roll forming machines',
    eyebrow: 'Metal building products',
    short: 'Roofing sheet, step tile, purlin, stud and deck profile lines.',
    overview:
      'Single and double-layer roll forming lines for metal roofing and building products, built to your profile drawing and coil specification. We match the machine to the steel you actually run, not the brochure sample, and test it with real coil before you pay the balance.',
    image: '/media/inspection-line.jpg',
    imageAlt: 'Overseas buyer inspecting a roll forming line in China',
    machines: [
      'Corrugated and trapezoidal (IBR) roofing sheet lines',
      'Glazed step-tile roof lines',
      'Double and triple-layer combined machines',
      'C / Z purlin and light-gauge steel stud lines',
      'Floor deck, ridge cap, gutter and downpipe machines',
      'Decoilers, pre-cutters, stackers and auto-packing',
    ],
    buyers: ['Roofing sheet manufacturers', 'Steel service centres', 'Building-product distributors', 'Contractors starting in-house production'],
    checks: [
      'Profile drawing confirmed against your coil width, thickness and steel grade',
      'Roller material, hardening and chrome plating confirmed in writing',
      'Test run with sample coil and measured profile dimensions',
      'Cut-length tolerance and line speed checked on the floor',
      'PLC, inverter and hydraulic component brands verified',
      'Voltage, frequency and plug standard set for your country',
    ],
    media: [
      { type: 'video', src: '/media/roll-forming-inspection.mp4', poster: '/media/roll-forming-inspection-poster.jpg', caption: 'Hydraulic cutting station check' },
      { type: 'image', src: '/media/inspection-rollers.jpg', caption: 'Roller and forming station inspection' },
      { type: 'image', src: '/media/inspection-samples.jpg', caption: 'Profile samples checked against the drawing' },
      { type: 'video', src: '/media/roll-forming-floor.mp4', poster: '/media/roll-forming-floor-poster.jpg', caption: 'Walking the production floor with the buyer' },
    ],
  },
  {
    slug: 'hematology-analyzers',
    name: 'Hematology analyzers',
    eyebrow: 'Laboratory & IVD equipment',
    short: '3-part and 5-part automated analyzers, veterinary models and reagents.',
    overview:
      'Fully automatic hematology analyzers for hospitals, private laboratories, clinics and veterinary practices, supplied with matching reagents. We help distributors and laboratories choose the right throughput, confirm registration documents for their country and arrange reagent supply that keeps the analyzer running.',
    image: '/media/hem-5part.jpg',
    imageAlt: '5-part differential automated hematology analyzer',
    machines: [
      '3-part differential analyzers, single and dual chamber',
      '5-part differential analyzers',
      'Veterinary hematology analyzers',
      'Diluent, lyse, rinse and cleaning reagents',
    ],
    buyers: ['Medical equipment distributors', 'Hospital and private laboratories', 'Clinics and diagnostic centres', 'Veterinary hospitals and distributors'],
    checks: [
      'Registration and certificate status confirmed for your country before quoting',
      'Software language, units and reference ranges set for your market',
      'Reagent compatibility, shelf life and pack sizes confirmed in writing',
      'Analyzer powered on and QC run checked before packing',
      'Spare parts, service manual and remote support arrangements agreed',
    ],
    models: [
      {
        name: '5-part differential analyzer',
        tag: '60 tests / hour',
        image: '/media/hem-5part.jpg',
        specs: [
          '5-part WBC differential, 29 parameters including 4 research parameters',
          '3 DIFF scatter plots and 1 BASO scatter plot, plus 2 histograms',
          'Up to 60 tests per hour',
          'Separate basophil channel (2 leukocyte test channels)',
          'Sheath-flow technology for RDW-CV and RDW-SD accuracy',
          'Supports external barcode scanner and laser, inkjet or dot-matrix printers',
          'Interface in English, French, Spanish, Portuguese, Russian and more',
        ],
      },
      {
        name: '3-part analyzer, dual chamber',
        tag: '70 samples / hour',
        image: '/media/hem-3part.jpg',
        specs: [
          '3-part WBC differential, 24 parameters including 3 histograms',
          'Up to 70 samples per hour with dual-channel counter',
          'Impedance counting and SFT method for hemoglobin',
          '10.4-inch touchscreen, mouse and keyboard supported',
          'Automatic diluting, mixing, rinsing, clog clearing and probe cleaning',
          'Built-in thermal printer, barcode scanner and LIS connection supported',
          'Open reagent system, closed system optional',
        ],
      },
      {
        name: '3-part analyzer, single chamber',
        tag: '40 samples / hour',
        specs: [
          '3-part WBC differential, 24 parameters including 3 histograms',
          'Up to 40 samples per hour, single-channel counter',
          '8.4-inch touchscreen, mouse and keyboard supported',
          'Automatic diluting, mixing, rinsing, clog clearing and probe cleaning',
          'Built-in thermal printer, barcode scanner and LIS connection supported',
          'Open reagent system, closed system optional',
        ],
      },
      {
        name: 'Veterinary 3-part analyzer',
        tag: '12 species',
        specs: [
          '12 preset species including dog, cat, horse, cow, sheep, pig, rabbit and poultry, plus 5 user-defined',
          '3-part WBC differential, 24 parameters including 3 histograms',
          'Up to 40 samples per hour',
          '8.4-inch colour screen showing all parameters at once',
          'Built-in thermal printer, barcode scanner and LIS connection supported',
        ],
      },
      {
        name: 'Hematology reagents',
        tag: '3-part and 5-part',
        specs: [
          '3-part reagent sets: diluent, rinse, lyse and E-Z cleaner',
          '5-part reagent sets: diluent, LD lyse, LH lyse and E-Z cleaner',
          'Large and small pack sizes for high and low-volume labs',
          'Shelf life and storage conditions confirmed per batch',
        ],
      },
    ],
    alsoAvailable: [
      'Semi-automatic and fully automatic chemistry analyzers',
      'Fluorescence immunoassay (POCT) analyzers',
      'Coagulation analyzers',
      'HbA1c analyzers',
      'ELISA readers and washers',
      'Urine and electrolyte analyzers',
    ],
    note:
      'Medical device registration rules differ by country (for example FDA, TGA, CE-IVDR, SFDA or national registration). We confirm the certificate status of each model for your market in writing before any quotation is accepted.',
  },
  {
    slug: 'biomass-pellet-lines',
    name: 'Biomass & wood pellet lines',
    eyebrow: 'Renewable energy',
    short: 'Crushing, drying, pelletising, cooling and bagging.',
    overview:
      'Complete pellet plants and single machines for sawdust, wood chips, straw and agricultural residue. We plan the line around your raw material moisture and the pellet quality your market expects.',
    image: '/media/pellet-line-layout.jpg',
    imageAlt: '3D layout of a complete biomass pellet production line',
    machines: [
      'Hammer mills and wood crushers',
      'Rotary drum dryers',
      'Ring-die pellet mills',
      'Counter-flow coolers and screens',
      'Bagging, weighing and conveying systems',
      'Turnkey line layout and installation planning',
    ],
    buyers: ['Wood pellet producers', 'Sawmills using residue', 'Farms and agri-processors', 'Energy and heating companies'],
    checks: [
      'Raw material, moisture and target capacity reviewed before quoting',
      'Die hole size and compression ratio agreed for your material',
      'Line layout checked against your building footprint',
      'Wear parts list and spare die and roller sets quoted separately',
      'Electrical cabinet built to your local voltage and frequency',
    ],
    media: [
      { type: 'video', src: '/media/pellet-mill-inspection.mp4', poster: '/media/pellet-mill-inspection-poster.jpg', caption: 'Ring-die pellet mill inspection' },
      { type: 'video', src: '/media/pellets-conveyor.mp4', poster: '/media/pellets-conveyor-poster.jpg', caption: 'Finished pellets on the cooling conveyor' },
      { type: 'image', src: '/media/pellet-line-layout.jpg', caption: 'Complete line layout planned before production' },
      { type: 'image', src: '/media/ring-die-pellet-mill.jpg', caption: 'Vertical ring-die pellet mill on the factory floor' },
      { type: 'video', src: '/media/pellet-mill-output.mp4', poster: '/media/pellet-mill-output-poster.jpg', caption: 'Fresh pellets coming off the ring die' },
      { type: 'image', src: '/media/ring-dies.jpg', caption: 'Spare ring dies at the workshop' },
      { type: 'image', src: '/media/rotary-drum-dryer.jpg', caption: 'Rotary drum dryer in the workshop' },
      { type: 'video', src: '/media/chips-to-hammer-mill.mp4', poster: '/media/chips-to-hammer-mill-poster.jpg', caption: 'Wood chips conveyed to the hammer mill' },
      { type: 'image', src: '/media/pellet-line-layout-full.jpg', caption: 'Line layout from chipping and drying to pelletising and bagging' },
      { type: 'image', src: '/media/pellets-in-hand.jpg', caption: 'Checking finished pellets by hand', position: '50% 45%' },
    ],
  },
  {
    slug: 'poultry-equipment',
    name: 'Poultry farming equipment',
    eyebrow: 'Agriculture',
    short: 'Layer, broiler and duck cage systems with feeding, water and climate control.',
    overview:
      'Complete poultry house equipment for layer, broiler, duck and brooding operations: stacked cage systems, automatic feeding and egg collection, drinking lines, manure removal and environmental control. We help you plan the house layout and bird capacity before any steel is cut.',
    image: '/media/poultry-layer-house.jpg',
    imageAlt: 'Stacked layer cage system inside a poultry house',
    machines: [
      'Stacked layer cage systems with automatic egg collection',
      'Broiler cage systems with harvesting',
      'Duck cage systems',
      'Brooding cages for chicks',
      'Nipple drinking lines, filters, regulators and dosing pumps',
      'Belt manure removal systems',
      'Fans, cooling pads, air inlets, lighting and climate controllers',
    ],
    buyers: ['Commercial egg and broiler farms', 'Integrators expanding capacity', 'Agricultural equipment dealers', 'Farm construction contractors'],
    checks: [
      'House dimensions and bird capacity calculated before quoting',
      'Wire gauge and galvanising method confirmed in writing',
      'Feeding, drinking and manure systems matched to the cage layout',
      'Climate control sized for your local summer and winter conditions',
      'Container loading plan and installation drawings reviewed',
    ],
    media: [
      { type: 'image', src: '/media/poultry-layer-house.jpg', caption: 'Stacked layer cage house' },
      { type: 'image', src: '/media/poultry-broiler-house.jpg', caption: 'Broiler cage system' },
      { type: 'image', src: '/media/poultry-layer-cage.jpg', caption: 'Automatic egg collection end' },
      { type: 'image', src: '/media/poultry-farm-exterior.jpg', caption: 'Poultry houses with feed silo and cooling pads' },
    ],
  },
  {
    slug: 'fiber-laser-cutting',
    name: 'Fiber laser cutting machines',
    eyebrow: 'Metal fabrication',
    short: 'Sheet, tube and combined laser cutting systems.',
    overview:
      'Fiber laser cutters for sheet metal and tube work, from open-bed machines to enclosed exchange-table systems. We make sure the laser source, cutting head and controller are the brands you were promised.',
    image: '/media/laser-factory-walk-poster.jpg',
    imageAlt: 'Walking a fiber laser cutting machine factory floor in China',
    machines: [
      'Open-bed sheet laser cutters',
      'Enclosed exchange-table laser cutters',
      'Tube and profile laser cutters',
      'Handheld laser welding and cleaning machines',
    ],
    buyers: ['Sheet metal fabricators', 'Steel structure workshops', 'Signage and cabinet makers', 'Machinery builders'],
    checks: [
      'Laser source, cutting head and CNC controller brands verified on the machine',
      'Cutting samples run on your material and thickness',
      'Bed size, table exchange and chiller capacity checked',
      'Software language, licence and training arrangements confirmed',
      'Crating and moisture protection for sea freight supervised',
    ],
    media: [{ type: 'video', src: '/media/laser-factory-walk.mp4', poster: '/media/laser-factory-walk-poster.jpg', caption: 'Laser cutting factory visit' }],
  },
  {
    slug: 'custom-sourcing',
    name: 'Other industrial equipment',
    eyebrow: 'On request',
    short: 'If it is built in China, we can find it, check it and ship it.',
    overview:
      'Agricultural machinery, packaging, plastics, CNC, food processing, construction equipment and more. Send us your requirement and we will shortlist suitable manufacturers, compare quotations and verify the factory before you commit.',
    machines: [
      'Agricultural machinery and tractor implements',
      'Packaging and filling machines',
      'Plastic extrusion and recycling equipment',
      'CNC machining and metalworking equipment',
      'Food processing machinery',
      'Spare parts and production line upgrades',
    ],
    buyers: ['Manufacturers expanding capacity', 'Machinery importers and distributors', 'Project contractors', 'Start-ups building a first line'],
    checks: [
      'Factory existence, business licence and export history checked',
      'Specification gaps flagged before you pay a deposit',
      'Production progress photos and video at agreed milestones',
      'Pre-shipment inspection against the signed technical agreement',
      'Loading supervision and export documents reviewed',
    ],
  },
];

export function getCategory(slug: string) {
  return machineryCategories.find((c) => c.slug === slug);
}

export const services = [
  {
    slug: 'machinery-risk-review',
    name: 'Machinery Risk Review',
    short: 'A second opinion on a quotation or supplier before you pay a deposit.',
  },
  {
    slug: 'factory-verification',
    name: 'Factory Verification',
    short: 'We visit the factory and confirm it is real, capable and actually builds your machine.',
  },
  {
    slug: 'video-factory-visit',
    name: 'Video Factory Visit',
    short: 'A paid live tour of the factory and your machine on WeChat or WhatsApp video.',
  },
  {
    slug: 'production-monitoring',
    name: 'Production Monitoring',
    short: 'Photo and video updates at agreed milestones so delays surface early.',
  },
  {
    slug: 'fat-support',
    name: 'FAT Support',
    short: 'We run or attend the factory acceptance test on your behalf, live on video.',
  },
  {
    slug: 'loading-supervision',
    name: 'Loading Supervision',
    short: 'Packing, lashing and container loading checked before the doors close.',
  },
];
