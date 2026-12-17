/**
 * Buyer questions shown on product-line and service pages, and published as FAQPage
 * structured data so search engines and AI answer engines can quote them.
 *
 * Rules: the first sentence answers the question on its own (answer engines quote it).
 * Everything must match what MachineGate actually does. No prices, lead times,
 * certificates or capacities that are not confirmed per project. No supplier names.
 */

export type Faq = { question: string; answer: string };

const shared = {
  certificates: (machine: string): Faq => ({
    question: `Do your ${machine} come with CE or other certificates?`,
    answer:
      'It depends on the model and the manufacturer, so we confirm it per machine before you order. We check that any certificate offered is genuine, current and actually covers the machine being quoted, and we tell you in writing what is and is not covered for your country.',
  }),
  price: (machine: string): Faq => ({
    question: `How much does a ${machine} from China cost?`,
    answer:
      'The price depends on capacity, configuration, component brands and your country\'s electrical and safety requirements, so we quote per project rather than publish a price list. Send your requirement and we come back with a written quotation that shows exactly what is included.',
  }),
  voltage: {
    question: 'Can the machine be built for our voltage and power supply?',
    answer:
      'Yes. Voltage, frequency and plug standard are set for your country in the technical agreement before production starts, and we check them on the machine at the factory before it is packed.',
  },
};

export const categoryFaqs: Record<string, Faq[]> = {
  'wood-pallet-machines': [
    {
      question: 'How do I buy a wood pallet machine from China safely?',
      answer:
        'Agree the pallet standard, daily output and timber sizes in a written technical agreement, verify the factory, and only pay the balance after a trial run. MachineGate handles each step from Qingdao: shortlisting manufacturers, negotiating, inspecting the machine on the factory floor and supervising loading.',
    },
    {
      question: 'Which machines do I need to start a pallet production line?',
      answer:
        'A basic line needs board cutting, block or stringer preparation and a nailing station; larger plants add multi-blade saws, chippers or block presses for waste wood, and stacking equipment. We size the line to your daily output, your timber and the pallet standards your customers ask for, such as EUR, GMA or custom sizes.',
    },
    {
      question: 'Can you build pallet nailing machines for EUR or GMA pallets?',
      answer:
        'Yes. The pallet dimensions and standard (EUR, GMA or a custom size) are confirmed before the order, and the trial run at the factory is done with your board sizes and filmed for your approval.',
    },
    shared.price('pallet nailing machine or pallet line'),
    {
      question: 'What do you check on a wood chipper or multi-blade saw before shipping?',
      answer:
        'For chippers we check the rotor, knives and infeed size against your raw material; for multi-blade saws we agree the blade specification, spacers and spare blade sets up front. Motors, pneumatics, electrics, guarding and emergency stops are checked on every machine.',
    },
    shared.certificates('pallet machines'),
  ],
  'roll-forming': [
    {
      question: 'How do I choose the right roll forming machine from China?',
      answer:
        'Start from your profile drawing and the coil you actually run: width, thickness and steel grade. The machine, roller material and cutting system are then matched to that coil, and we test it with real coil at the factory before you pay the balance.',
    },
    {
      question: 'What roll forming machines can you source?',
      answer:
        'Corrugated and trapezoidal (IBR) roofing sheet lines, glazed step-tile lines, double and triple-layer machines, C/Z purlin and light-gauge steel stud lines, floor deck, ridge cap, gutter and downpipe machines, plus decoilers, stackers and auto-packing.',
    },
    {
      question: 'What should I check before paying the balance on a roll forming line?',
      answer:
        'Check the formed profile against your drawing, the cut-length tolerance, the line speed, and that the PLC, inverter and hydraulic components are the brands in your agreement. Roller material, hardening and chrome plating should be confirmed in writing before production.',
    },
    shared.price('roll forming machine'),
    shared.voltage,
    shared.certificates('roll forming machines'),
  ],
  'hematology-analyzers': [
    {
      question: 'Can you supply hematology analyzers registered for my country?',
      answer:
        'We confirm the registration and certificate status of each model for your market in writing before any quotation is accepted. Medical device rules differ by country (for example FDA, TGA, CE-IVDR or national registration), and not every model is registered everywhere.',
    },
    {
      question: 'What is the difference between a 3-part and a 5-part hematology analyzer?',
      answer:
        'A 3-part analyzer separates white blood cells into three groups and suits clinics and smaller labs; a 5-part analyzer separates five groups, including a basophil channel, for more detailed results in hospital and private laboratories. The models we source run up to about 40 to 70 samples per hour depending on type.',
    },
    {
      question: 'Do you supply reagents for the analyzers?',
      answer:
        'Yes. Matching diluent, lyse, rinse and cleaning reagents are supplied for 3-part and 5-part models, in large and small pack sizes. Reagent compatibility, shelf life and pack sizes are confirmed in writing, and shelf life is confirmed per batch.',
    },
    {
      question: 'Do you have veterinary hematology analyzers?',
      answer:
        'Yes. The veterinary 3-part analyzer has 12 preset species, including dog, cat, horse, cow, sheep, pig, rabbit and poultry, plus user-defined profiles.',
    },
    {
      question: 'Can the analyzer software be set to our language?',
      answer:
        'Software language, units and reference ranges are set for your market before shipping. Available interface languages depend on the model and include English, French, Spanish, Portuguese and Russian on the 5-part analyzer.',
    },
    {
      question: 'Do you work with medical equipment distributors?',
      answer:
        'Yes. Distributors are a main part of our hematology work. We help choose models and throughput for your customers, confirm registration documents, and arrange reagent supply, spare parts and service manuals.',
    },
  ],
  'biomass-pellet-lines': [
    {
      question: 'How do I plan a biomass pellet plant?',
      answer:
        'Start with your raw material and its moisture content, the output you need and the pellet quality your market expects. That decides whether the line needs crushing and drying before the pellet mill, and how cooling and bagging are sized.',
    },
    {
      question: 'Can one pellet line handle sawdust, wood chips and straw?',
      answer:
        'Some lines can, but raw materials behave very differently in the pellet mill, so we plan the line around the material you will actually use most. Tell us all the materials you have and we confirm with the manufacturer what the line can process.',
    },
    shared.price('biomass pellet plant'),
    shared.voltage,
    shared.certificates('pellet machines'),
  ],
  'poultry-equipment': [
    {
      question: 'What poultry equipment can you source from China?',
      answer:
        'Stacked layer cage systems with automatic egg collection, broiler cage systems, duck cages, brooding cages, nipple drinking lines, belt manure removal, and fans, cooling pads, lighting and climate controllers.',
    },
    {
      question: 'How do you size a poultry house?',
      answer:
        'House dimensions and bird capacity are calculated before quoting, then feeding, drinking and manure systems are matched to the cage layout and the climate control is sized for your local summer and winter conditions.',
    },
    {
      question: 'What should I check on poultry cages before shipping?',
      answer:
        'Wire gauge and galvanising method should be confirmed in writing, and the container loading plan and installation drawings reviewed before the equipment leaves the factory.',
    },
    shared.price('poultry cage system'),
  ],
  'fiber-laser-cutting': [
    {
      question: 'How do I avoid getting the wrong components on a fiber laser from China?',
      answer:
        'Write the laser source, cutting head and CNC controller brands into the agreement, then verify them on the machine before shipping. We check these on the factory floor and run cutting samples on your material and thickness.',
    },
    {
      question: 'Which fiber laser machines can you source?',
      answer:
        'Open-bed sheet laser cutters, enclosed exchange-table machines, tube and profile laser cutters, and handheld laser welding and cleaning machines.',
    },
    shared.price('fiber laser cutting machine'),
    shared.voltage,
  ],
  'custom-sourcing': [
    {
      question: 'Can you source a machine that is not listed on your site?',
      answer:
        'Yes. Send us your requirement and we shortlist suitable Chinese manufacturers, compare quotations, check the factory exists and has export experience, and inspect the machine against the signed technical agreement before shipping.',
    },
    {
      question: 'What kinds of other equipment do you source?',
      answer:
        'Agricultural machinery and tractor implements, packaging and filling machines, plastic extrusion and recycling equipment, CNC and metalworking machines, food processing machinery, spare parts and production line upgrades.',
    },
  ],
};

export const serviceFaqs: Record<string, Faq[]> = {
  'machinery-risk-review': [
    {
      question: 'How can I check a Chinese machinery supplier before paying a deposit?',
      answer:
        'Send us the quotation, the supplier name and your specification. We check the supplier\'s registration, years trading and export history, review the quotation line by line, flag specification gaps and check whether the certificates shown are real and cover the machine.',
    },
    {
      question: 'What do I get from a machinery risk review?',
      answer: 'A written report with a clear risk rating and the questions to send the supplier before you commit.',
    },
  ],
  'factory-verification': [
    {
      question: 'How do I know if a Chinese supplier is a real factory or a trading company?',
      answer:
        'Visit in person or have someone do it for you. We go to the site, confirm the address, workshop and production equipment, check whether your machine type is built there and by whom, and interview management in Mandarin.',
    },
    {
      question: 'What is included in a factory verification report?',
      answer: 'Photos and video of the site, an assessment of production capability and quality control, and our honest recommendation.',
    },
  ],
  'production-monitoring': [
    {
      question: 'How can I monitor machine production in China from overseas?',
      answer:
        'Agree milestones in advance and have someone visit at each one. We check frame, machining, assembly and electrical stages, verify motors, PLCs, hydraulics and bearings against your agreement, and send dated photos and video.',
    },
  ],
  'video-factory-visit': [
    {
      question: 'Can I visit a Chinese factory without travelling to China?',
      answer:
        'Yes. We go to the factory in person and take you round on a live WeChat or WhatsApp video call, translating between you and the engineers. You see the workshop and the machine you are considering and ask your own questions.',
    },
    {
      question: 'How much does a video factory visit cost?',
      answer: 'It is paid per visit. The fee depends on where the factory is and the travel involved, and we confirm it in writing before we book.',
    },
  ],
  'fat-support': [
    {
      question: 'What is a factory acceptance test (FAT) for machinery?',
      answer:
        'A factory acceptance test is the final check of a machine at the factory before the balance is paid and it ships. Output, dimensions, tolerances and safety functions are tested against an agreed protocol, and any faults are fixed before shipment.',
    },
    {
      question: 'Can someone attend the FAT in China for me?',
      answer:
        'Yes. We attend for you, run the test to your checklist, stream the critical parts live so you can ask for anything to be re-run, and send a signed FAT report with measurements, photos and video.',
    },
  ],
  'loading-supervision': [
    {
      question: 'Why use container loading supervision for machinery?',
      answer:
        'Most transit damage is caused before the container leaves the factory. We check anti-rust treatment, moisture protection and crating, the container condition, lashing and blocking, and count every item against the packing list.',
    },
  ],
};
