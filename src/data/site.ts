export const site = {
  name: 'Tiger Force Group',
  email: 'info@tigerforcegroup.com',
  emailAlt: 'tigerforce007@yahoo.com',
  phones: ['9266972224', '01146091507', '9811165954', '01146241507'],
  phoneDisplay: '9266972224 · 01146091507',
  offices: [
    { label: 'Registered and Delhi office', line: 'K-316, Lado Sarai, New Delhi 110 030' },
    { label: 'Head office', line: 'C-1/2796, Sushant Lok-I, Gurgaon, Haryana' },
    { label: 'Gurgaon office', line: 'GF, Deepak Complex, opposite PNB Bank, Sukhrali, Gurgaon' },
    { label: 'Noida office', line: 'Lane 2, near Chhalera, Sector 44, Noida' },
    { label: 'Rajasthan office', line: '104, Savera Estate, Sunrise Colony, Molaria, Neemrana, Alwar' },
  ],
  websites: ['www.tigerforcegroup.com', 'www.tigerforcesecurity.co'],
};

export const sectors = [
  'Government institutes',
  'Hospitals',
  'Retail',
  'Hotels',
  'Corporates',
  'Logistics and warehouses',
  'Manufacturing',
  'Residential complexes',
] as const;

type Sector = (typeof sectors)[number];

const clientLogoSectors: [string, Sector[]][] = [
  ['Doordarshan', ['Government institutes']],
  ['Apollo Hospitals', ['Hospitals']],
  ['Honda', ['Manufacturing', 'Logistics and warehouses']],
  ['LG Electronics', ['Manufacturing', 'Logistics and warehouses']],
  ['All India Radio', ['Government institutes']],
  ['Ceekay Daikin', ['Manufacturing']],
  ['MTNL', ['Government institutes']],
  ['JCK New Delhi', ['Corporates']],
  ['Indian Oil', ['Government institutes']],
  ['ILJIN Electronics', ['Manufacturing']],
  ['Paras Hospitals', ['Hospitals']],
  ['Datagen Power Systems', ['Manufacturing']],
  ['Secure Meters', ['Manufacturing']],
  ['Shoppers Stop', ['Retail']],
  ['Videocon', ['Manufacturing']],
  ['Gold Star Filters', ['Manufacturing']],
  ['Dixon Technologies', ['Manufacturing']],
  ['Fortis', ['Hospitals']],
  ['House of Pearl', ['Manufacturing']],
  ['Moser Baer', ['Manufacturing']],
  ['Shoppers Stop', ['Retail']],
  ['Delex Cargo', ['Logistics and warehouses']],
  ['Van Heusen', ['Retail']],
  ['Unitech', ['Residential complexes']],
  ['Kapcones', ['Manufacturing']],
  ['Quantum Solutions', ['Corporates']],
  ['Agility Logistics', ['Logistics and warehouses']],
  ['Institute of Chartered Accountants of India', ['Government institutes']],
  ['IREO', ['Residential complexes']],
  ['HT Media', ['Corporates']],
  ['Jamia Millia Islamia', ['Government institutes']],
  ['Sheraton Hotels', ['Hotels']],
  ['National Institute of Open Schooling', ['Government institutes']],
  ['Army College of Medical Sciences', ['Government institutes', 'Hospitals']],
  ['ITC Hotels', ['Hotels']],
  ['Daikin', ['Manufacturing']],
  ['Government of Karnataka', ['Government institutes']],
  ['Aditi Mahavidyalaya', ['Government institutes']],
  ['NSIC', ['Government institutes']],
];

export const clientLogos = clientLogoSectors.map(([name, sectors], index) => ({
  name,
  sectors,
  src: `/media/clients/client-${String(index + 1).padStart(2, '0')}.jpg`,
}));

export const clientsNamed = [
  'Doordarshan, Mandi House, New Delhi',
  'Doordarshan, Khel Gaon CPC, New Delhi',
  'Doordarshan, Pitampura, New Delhi',
  'Prasar Bharati, Akashwani Bhawan, New Delhi',
  'All India Radio, Parliament Street, New Delhi',
  'Indian Oil Corporation',
  'MTNL',
  'Indian Coast Guard (Ministry of Defence)',
  'Nau Sena Bagh, Chanakyapuri, Delhi (Ministry of Defence)',
  'Indian Air Force, Gurgaon (Ministry of Defence)',
  'CWE, New Delhi (Ministry of Defence)',
  'DIPAC, Delhi (Ministry of Defence)',
  'EPFO Office, Gurgaon',
  'Registrar of Cooperative Societies, Delhi',
  'DC Office, Kurukshetra',
  'Army College of Medical Sciences, New Delhi',
  'Institute of Chartered Accountants of India, Delhi',
  'National Small Industries Corporation',
  'National Informatics Centre',
  'National Institute of Open Schooling',
  'Jawaharlal Nehru Stadium',
  'Karnataka Bhawan',
  'Karnal Agricultural, Karnal',
  'Jamia Millia Islamia',
  'Ambedkar University, Delhi',
  'Aditi Mahavidyalaya',
  'Summer Fields School, Gurgaon',
  'Shri Ram Global Pre-School, Gurgaon',
  'Shri Ram Global School, Pre-Primary Wing',
  'Simkins School, Agra',
  'Simkins School, Jaipur House, Agra',
  'Paras Healthcare Pvt Ltd, Gurgaon',
  'Sheetla Eye Hospital, Gurgaon',
  'Fortis Escorts Hospital, Jaipur',
  'Fortis Escorts Heart Institute, New Delhi',
  'Fortis La Femme Hospital, New Delhi',
  'Fortis C-DOC Hospital, New Delhi',
  'Krishna Medicare Hospital, Gurgaon',
  'ITC Sheraton New Delhi',
  'The Stellar Gymkhana, Noida',
  'Shoppers Stop, Unitech Mall, Noida',
  'Shoppers Stop, Select City Walk, New Delhi',
  'Shoppers Stop, Ansal Plaza, New Delhi',
  'Mac Clinque',
  'Hindustan Times, Noida',
  'LG Electronics India Pvt Ltd, Surajpur, Greater Noida',
  'LG Electronics, DLF Phase V, Gurgaon',
  'LG Logistics Factory, Noida',
  'LG Mother Warehouse, Noida',
  'LG Mother Warehouse, Ghaziabad',
  'LG Soft India Ltd, Greater Noida',
  'Helios Photovoltaic, Greater Noida',
  'Daikin Air-Conditioning India Pvt Ltd, Rajasthan',
  'Ceekay Daikin Ltd, Greater Noida',
  'Videocon, Noida',
  'Amber Enterprises Pvt Ltd, Greater Noida',
  'ILJIN Electronics India Pvt Ltd, Noida Phase II',
  'K-Three Electronics Pvt Ltd, Greater Noida',
  'Veira Electronics Pvt Ltd, Noida',
  'Moserbaer Solar Pvt Ltd, Greater Noida',
  'Dixon Technologies',
  'Honda',
  'Secure Meters Ltd, Gurgaon',
  'Dynatech Controls Pvt Ltd, Gurgaon',
  'Goldstar Filter Pvt Ltd, Noida',
  'E-Pack Polymers Ltd, Greater Noida',
  'Sargodha Plast India',
  'Kapcones Pvt Ltd, Gurgaon',
  'Kamna Industries, Sonipat',
  'Kuber-Kundli (Kamna Industries), Sonipat',
  'G.G. Technical Systems & Services Pvt Ltd, Sonipat',
  'Gitanjali Lifestyle Ltd',
  'Pearl Fashion Ltd, Gurgaon',
  'Pearl Lerros Fashion, Gurgaon',
  'Pearl Lerros Fashion, Plot 592, Gurgaon',
  'Ornate Collection Pvt Ltd, Noida',
  'Crest Engineers Pvt Ltd, Noida',
  'Starion Pvt Ltd, Greater Noida',
  'Superware, Agra',
  'Banera Bearing, Units 1 and 2, Agra',
  'Birrola International, Agra',
  'Birrola, Units I and II, Free Ganj, Agra',
  'Linfox Logistics Pvt Ltd, Ludhiana',
  'Agility Logistics, Delhi and Gurgaon',
  'Honda Logistics',
  'DTDC Courier, Noida and Ghaziabad',
  'Delex Cargo Ltd, Delhi',
  'Dascher (India) Pvt Ltd, Delhi',
  'BSC-C&C JV, BR-9, Bihar',
  'C&C Construction Ltd',
  'IREO',
  'DLF Services',
  'Ambience Facilities Pvt Ltd, Gurgaon',
  'Infra 13 Pvt Ltd, Noida',
  'Aralias Building, Gurgaon',
  'Uniworld City Apartments, Gurgaon',
  'Kendriya Vihar Apartments, Gurgaon',
  'Jhanvi Estate Management Services Pvt Ltd',
  'Entity Solutions Ltd, Gurgaon',
  'EON Technologies Pvt Ltd, Gurgaon',
  'JM Morgan Financial Services, New Delhi',
  'JM Morgan Financial Consultancy, New Delhi',
];

export const surveyAssignments = [
  'Dabur India Ltd (corporate office and factory at Sahibabad)',
  'LG Electronics, Surajpur, Noida',
  'Hughes Software',
  'NDPL (Tata)',
  'Hyatt Regency Hotel',
  'Taj Palace Hotel',
  'Taj Mansingh Hotel',
  'Radisson MBD Hotel, Noida',
  'Escorts Hospital, New Delhi',
  'Apollo Hospital, New Delhi',
  'Motorola',
  'Signature Towers',
  'New Holland Tractor, Noida',
  'American Express',
  'Hewlett-Packard Sales Pvt Ltd',
];

export const clientLetters = [
  {
    client: 'National Small Industries Corporation',
    quote:
      'We acknowledge that the services provided by M/s Tiger Force Security Services have been excellent as per our organization’s requirements.',
    detail: '71 skilled and highly skilled manpower, Okhla, September 2022 to September 2024',
    signatory: 'Rajiv Nath, DGM, Admin',
    date: '28 November 2024',
  },
  {
    client: 'National Informatics Centre, Ministry of Electronics and IT',
    quote: 'During the period we found their services excellent as per our Organization requirements.',
    detail: '94 manpower personnel, including accountants, office assistants and MTS, May 2023 to September 2024',
    signatory: 'Krishan Kumar, Deputy Director',
    date: '11 November 2024',
  },
  {
    client: 'Paras Hospitals, Gurgaon',
    quote:
      'The performance of Tiger Force Security Services has been excellent and they are fully familiar with the security requirements of a large hospital. They are well organized and have a good infrastructure.',
    detail: '50 security guards and 5 supervisors at a 250-bed hospital, from July 2007',
    signatory: 'Authorised signatory',
    date: 'July 2011',
  },
  {
    client: 'Jamia Millia Islamia',
    quote: 'During the period we found their services satisfactory as per our University requirements.',
    detail: 'Over 140 security personnel, annual billing above Rs 4 crore, from 21 July 2017',
    signatory: 'Abbas Haider Rizvi, Assistant Registrar (Admn.)',
    date: '2 February 2021',
  },
  {
    client: 'LG Electronics India Pvt Ltd',
    quote: 'The performance of the Tiger Force Security Services has been very good.',
    detail: '195 security guards and 7 supervisors, Greater Noida, from 8 September 2006',
    signatory: 'GM (HR)',
    date: '6 July 2014',
  },
  {
    client: 'Indian Coast Guard',
    quote: 'The Performance of the firm was Very good.',
    detail: '25 security guards at Coast Guard assets, Sectors 23, 24 and 52, Noida, March 2013 to February 2014',
    signatory: 'RK Kadam, Commandant, Commanding Officer, ICGS Delhi',
    date: '26 March 2014',
  },
  {
    client: 'Linfox Logistics (India) Pvt Ltd',
    quote:
      'The Security Company and its security personnel are well disciplined and fully aware of the SOPs pertaining to security of the warehouse.',
    detail: '35 security personnel and 2 supervisors, Khanna, Ludhiana, from 1 October 2012',
    signatory: 'Chandan Singh, Site Manager',
  },
  {
    client: 'Shri Ram Global School, Gurgaon',
    quote: 'The performance of the Tiger Force Security services is excellent.',
    detail: '5 security guards and 1 supervisor, Sector 45, from May 2012',
    signatory: 'Ruchi Misra, Sr. Administrator',
    date: '14 March 2017',
  },
  {
    client: 'Ambedkar University Delhi',
    quote: 'Their performance was good during this period.',
    detail: 'Grew from 61 to 113 security guards, 4 supervisors and 1 gunman, July 2015 to June 2018',
    signatory: 'Dr Lokesh Garg, Deputy Registrar (Estate)',
    date: '16 July 2018',
  },
  {
    client: 'Daikin Airconditioning India Pvt Ltd',
    quote: 'During the period we found their services satisfactory as per our company requirements.',
    detail: '56 security personnel at the R&D and main factories, Neemrana, from April 2013',
    signatory: 'Authorised signatory',
    date: '24 May 2017',
  },
  {
    client: 'Institute of Chartered Accountants of India',
    quote: 'The overall services of the aforesaid agency are satisfactory.',
    detail: 'Security at the headquarters and Vishwas Nagar branch, from July 2015',
    signatory: 'S.S. Sharma, Deputy Secretary (Admn.)',
    date: '16 July 2018',
  },
  {
    client: 'Sports Authority of India, JN Stadium',
    quote: 'The performance of the company M/s. Tiger Force Security Services was found to be satisfactory.',
    detail: '36 security personnel, JN Stadium and Lodhi Road head office, December 2019 to December 2020',
    signatory: 'Sunita Bharal, Administrator, JNS',
    date: '1 February 2021',
  },
  {
    client: 'National Institute of Open Schooling',
    quote: 'During the period the firm had provided satisfactory services as per our institution requirements.',
    detail: '40 skilled manpower, Noida, August 2019 to September 2020',
    signatory: 'Gurdev Singh, Deputy Director (Admn.)',
    date: '29 January 2021',
  },
  {
    client: 'Sheraton New Delhi',
    quote: 'M/S. Tiger Force Security Services … has been providing Security services September 01, 2015 to till date.',
    detail: 'Hotel security, from 1 September 2015',
    signatory: 'Trishna Kaur, Manager Human Resources',
    date: '9 March 2018',
  },
];

export const contractRecord = [
  { client: 'Jamia Millia Islamia', services: 'General manpower', period: 'Sep 2026 to date', deployed: 894, place: 'New Delhi' },
  { client: 'Ministry of Defence, CWE', services: 'Tradesmen', period: 'Sep 2026 to date', deployed: 65, place: 'New Delhi' },
  { client: 'Fortis La Femme Hospital', services: 'Security', period: '2026 to date', deployed: 25, place: 'New Delhi' },
  { client: 'Fortis C-DOC Hospital', services: 'Security', period: '2026 to date', deployed: 5, place: 'New Delhi' },
  { client: 'DC Office, Ministry of Revenue', services: 'Manpower, IT technicians', period: '2026 to date', deployed: 12, place: 'Kurukshetra' },
  { client: 'LG Soft India Ltd', services: 'Security', period: 'Jul 2026 to date', deployed: 25, place: 'Greater Noida' },
  { client: 'Registrar of Cooperative Societies, Central Govt', services: 'Manpower, MTS', period: 'Oct 2025 to date', deployed: 15, place: 'Delhi' },
  { client: 'Ministry of Defence, DIPAC', services: 'Manpower, sweepers', period: 'Oct 2025 to date', deployed: 6, place: 'Delhi' },
  { client: 'EPFO Office, Labour Department', services: 'Manpower, data entry operators', period: 'Jul 2025 to date', deployed: 23, place: 'Gurgaon' },
  { client: 'Fortis Escorts Heart Institute', services: 'Security, manpower', period: 'Apr 2025 to date', deployed: 92, place: 'Delhi' },
  { client: 'Army College of Medical Sciences, Ministry of Education', services: 'Security, housekeeping, horticulture', period: 'Jan 2025 to date', deployed: 52, place: 'Delhi' },
  { client: 'Krishna Medicare Hospital', services: 'Manpower, security, nurses, ward ayahs, housekeeping', period: '2024 to date', deployed: 21, place: 'Gurgaon' },
  { client: 'Institute of Chartered Accountants of India', services: 'Security', period: 'May 2022 to date', deployed: 112, place: 'Delhi and Noida' },
  { client: 'Dixon India Ltd', services: 'Housekeeping', period: '2021 to date', deployed: 13, place: 'Noida' },
  { client: 'Daikin Air-Conditioning India Pvt Ltd', services: 'Security', period: '2013 to date', deployed: 98, place: 'Neemrana, Rajasthan' },
  { client: 'National Informatics Centre, Ministry of Electronics and IT', services: 'Manpower, office assistants, accountants, MTS, drivers', period: '2023 to 2024', deployed: 94, place: 'Delhi' },
  { client: 'National Small Industries Corporation Ltd', services: 'Manpower, faculty, data entry operators', period: '2022 to 2024', deployed: 72, place: 'Delhi' },
  { client: 'Helios Photovoltaic', services: 'Security', period: '2010 to 2025', deployed: 21, place: 'Greater Noida' },
  { client: 'Linfox Logistics India Pvt Ltd', services: 'Security', period: '2013 to 2023', deployed: 42, place: 'Ludhiana and Ghaziabad' },
  { client: 'Karnataka Bhawan, State Govt', services: 'Security', period: '2021 to 2023', deployed: 12, place: 'Delhi' },
  { client: 'Aditi Mahavidyalaya, State Govt', services: 'Security, manpower', period: '2021 to 2023', deployed: 20, place: 'Delhi' },
  { client: 'Institute of Chartered Accountants of India', services: 'Security', period: '2020 to 2022', deployed: 45, place: 'Noida' },
  { client: 'Jamia Millia Islamia, Ministry of Education', services: 'Security', period: '2017 to 2021', deployed: 183, place: 'Delhi' },
  { client: 'Sports Authority of India, Jawaharlal Nehru Stadium', services: 'Security', period: '2019 to 2021', deployed: 32, place: 'Delhi' },
  { client: 'Sheraton New Delhi Hotel', services: 'Security', period: '2010 to 2020', deployed: 48, place: 'Delhi' },
  { client: 'National Institute of Open Schooling', services: 'Manpower, office assistants', period: '2019 to 2020', deployed: 34, place: 'Noida' },
  { client: 'Indian Air Force, Ministry of Defence', services: 'Security', period: '2019', deployed: 28, place: 'Gurgaon' },
  { client: 'Institute of Chartered Accountants of India', services: 'Security', period: '2015 to 2019', deployed: 75, place: 'Delhi' },
  { client: 'Ambedkar University Delhi, State Govt', services: 'Security', period: '2015 to 2019', deployed: 118, place: 'Delhi' },
  { client: 'Indian Navy, Ministry of Defence', services: 'Security', period: '2015 to 2019', deployed: 16, place: 'Delhi' },
  { client: 'LG Electronics India Ltd', services: 'Security', period: '2007 to 2015', deployed: 208, place: 'Greater Noida' },
];

export const aboutLinks = [
  { href: '/brief-profile', label: 'Brief profile' },
  { href: '/vision', label: 'Vision' },
  { href: '/mission', label: 'Mission' },
  { href: '/values', label: 'Values' },
  { href: '/ethos', label: 'Ethos' },
  { href: '/mds-profile', label: 'MD’s profile' },
  { href: '/mds-message', label: 'MD’s message' },
  { href: '/aditya-nanda', label: 'Executive Director' },
  { href: '/why-tiger-force', label: 'Why Tiger Force' },
];

export const socials = [
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
  { name: 'X', href: '#', icon: 'x' },
] as const;

export const serviceLinks = [
  { href: '/security', label: 'Security' },
  { href: '/housekeeping', label: 'Housekeeping' },
  { href: '/manpower', label: 'Manpower' },
];

export type Block =
  | { kind: 'prose'; paragraphs: string[] }
  | { kind: 'list'; items: string[] }
  | { kind: 'defs'; items: { title: string; text: string }[] }
  | { kind: 'figure'; src: string; alt: string; wide?: boolean };

export type Section = {
  heading?: string;
  blocks: Block[];
};

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  lede: string;
  description: string;
  image?: string;
  imageAlt?: string;
  portrait?: boolean;
  sections: Section[];
};

export const articles: Article[] = [
  {
    slug: 'brief-profile',
    title: 'About Tiger Force Group',
    kicker: 'Brief profile',
    lede: 'Tiger Force Group places trained people into security, housekeeping, and manpower, and stays on the site after they arrive.',
    description:
      'Tiger Force Group is a licensed security, housekeeping, and manpower company registered with the Directorate General Resettlement.',
    image: '/media/gallery/picture-1.jpg',
    imageAlt: 'Tiger Force guards assembled outdoors for parade.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Group supplies highly motivated, alert, and responsible people, trained for the post they will actually hold. The company is licensed and registered, and is registered with the Directorate General Resettlement, Ministry of Defence, New Delhi.',
              'The work runs across government and semi-government offices, corporates, and multinational organisations. PSARA licences cover various states.',
              'Clients include Doordarshan, Indian Oil Corporation, All India Radio, MTNL, Army College of Medical Sciences, Ambedkar University, Jamia Millia Islamia, the Institute of Chartered Accountants of India, National Small Industries Corporation, the National Institute of Open Schooling, and Aditi Mahavidyalaya. Private clients include LG Electronics India, Videocon, Honda, Shoppers Stop, Paras Hospital, Sheraton New Delhi Hotel, Stellar Gymkhana, Linfox Logistics, and Daikin Air-Conditioning.',
              'The same standard covers industrial houses, five-star hotels, hospitals, corporate offices, educational institutes, and residential complexes.',
            ],
          },
        ],
      },
      {
        heading: 'Three divisions',
        blocks: [
          {
            kind: 'list',
            items: [
              'Tiger Force Security Services',
              'Tiger Force Housekeeping Services',
              'Tiger Force Manpower Solutions',
            ],
          },
        ],
      },
      {
        heading: 'Training',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Training is treated as part of the service, not a preface to it. People are trained for the assignment, vetted, and verified by the police before deployment. Specific posts get additional training. Qualified training staff run that work.',
            ],
          },
        ],
      },
      {
        heading: 'Deployment',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Pre-deployment, deployment, and post-deployment each have a written procedure. A professional survey of the premises comes first, with a written report and recommendations for security and housekeeping.',
              'Duties and instructions are written for each post. Operational staff supervise by day and by night. The promise is plain: the service that was described is the service that is delivered.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'vision',
    title: 'Our vision',
    kicker: 'Vision',
    lede: 'Touching lives across the globe by providing quality manpower solutions — on the sites where a missed post is felt immediately.',
    description: 'Tiger Force Group’s vision: quality manpower solutions that hold up where people depend on them.',
    image: '/media/gallery/wa.jpg',
    imageAlt: 'A briefing beside trucks at a logistics yard.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Our vision is to touch lives across the globe by providing quality manpower solutions. In practice that means the guard at a hospital entrance, the housekeeping team on a hotel floor, and the desk that a visitor actually meets.',
              'The highest standard in security, housekeeping, and manpower is the work. Clients are treated as partners. Demand is taken as it is, then met with trained people, timely delivery, and constant monitoring.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mission',
    title: 'Our mission',
    kicker: 'Mission',
    lede: 'Tiger Force Group aims to lead in security, housekeeping, and manpower by exceeding what the client expected, and by keeping a workforce worth deploying.',
    description:
      'The Tiger Force mission: quality manpower, constant improvement, and a workforce that is recruited, trained, and retained.',
    image: '/media/gallery/picture-12.jpg',
    imageAlt: 'A firefighting drill during training.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'The mission is to be the security, housekeeping, and manpower company clients return to — by exceeding expectations and delivering durable value. The means are quality manpower, constant improvement, grass-roots attention to the site, and research that changes the procedure.',
              'The other half of the mission is the workforce. Tiger Force sets out to attract, train, retain, and develop strong people by giving them a workplace that is disciplined and fair.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'values',
    title: 'Our values',
    kicker: 'Values',
    lede: 'The principles behind how Tiger Force treats its clients, its staff, and every post it covers.',
    description: 'Tiger Force values: teamwork, response, passion, discipline, trust, value, integrity, research, and custom work.',
    image: '/media/gallery/picture-20.jpg',
    imageAlt: 'Tiger Force staff at a reception desk.',
    sections: [
      {
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Teamwork',
                text: 'Ideas move. People cooperate. Internal teams and clients are treated as mates on the same job.',
              },
              {
                title: 'Response and care',
                text: 'Clients get a fast answer, with respect and attention to what the site actually needs.',
              },
              {
                title: 'Passion',
                text: 'The work is aimed at a result, including the extra mile when the post requires it.',
              },
              {
                title: 'Discipline',
                text: 'Deadlines are kept. Delivery is on time because the roster says so.',
              },
              {
                title: 'Trust',
                text: 'Clients and employees see a transparent account of what is being done.',
              },
              {
                title: 'Value',
                text: 'More of the service, at a fair cost, with the next improvement anticipated rather than requested.',
              },
              {
                title: 'Integrity',
                text: 'Decisions and actions stay honest toward every person they affect.',
              },
              {
                title: 'Research',
                text: 'Procedures are revised against what is changing in security, housekeeping, and manpower.',
              },
              {
                title: 'Custom work',
                text: 'A hospital, a warehouse, and a hotel do not get the same written order. The solution is built for the site.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ethos',
    title: 'Our ethos',
    kicker: 'Ethos',
    lede: 'Understand the requirement first. Survey the site. Then place people — and keep senior staff close while the routine settles.',
    description: 'The Tiger Force ethos: operational support, custom demand, and supervision that continues after deployment.',
    image: '/media/gallery/picture-19.jpg',
    imageAlt: 'Guards posted at an exhibition stand.',
    sections: [
      {
        blocks: [
          {
            kind: 'list',
            items: [
              'An operational support system that stands with the client when the site is under pressure.',
              'Manpower systems revised as the corporate environment changes.',
              'Quality inside the budget, and value that can be pointed at.',
              'The highest standard aimed at in security, housekeeping, and manpower.',
              'Work done as teammates and loyal business partners.',
              'The client’s requirement understood before anyone is placed.',
              'A consistent record of service, not a single good month.',
              'Dedicated people for operations, administration, and HR.',
              'Timely delivery, value for money, and constant monitoring.',
              'A professional survey before deployment, then senior operational staff on the client’s location while the environment, process, and procedures settle.',
              'An honest approach with clients, staff, and personnel. That is what has made the company stand apart.',
              'The welfare and well-being of personnel are looked after, and they are always paid on time. The manpower is the strength of the company.',
              'A team of highly trained officers, with efficient and motivated staff.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mds-profile',
    title: 'Col K. K. Nanda (Retd)',
    kicker: 'MD’s profile',
    lede: 'Managing Director. Thirty-two years in the Indian Army, then two decades building Tiger Force.',
    description:
      'Profile of Col K. K. Nanda (Retd), Managing Director of Tiger Force Security Services.',
    image: '/media/team/kk-nanda.jpg',
    imageAlt: 'Col K. K. Nanda (Retd), Managing Director of Tiger Force Group.',
    portrait: true,
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Security Services is headed by Col K. K. Nanda (Retd), a known name in the security industry. He served in the Army for 32 years, during which he commanded an infantry battalion. He was an instructor at the National Defence Academy, Khadakwasla, Pune, and Chief Instructor at the NCC Women Officer Training School, Gwalior.',
              'Col Nanda works as a security consultant and auditor for multinational companies. He has organised security for major events in the country, including provision of security to Mr Bill Gates, and he specialises in event security. He has written security manuals, trained senior executives from the industry, and set down standard operating procedures across the field. A keen golfer and a good sportsman, he takes an active interest in the development of security in the country.',
              'Before Tiger Force, he was Regional Director of Tops Security for six and a half years and sat on its board. He has handled security for industrial houses, five-star hotels, and LG Electronics, and he has written the security for events including the Hrithik Roshan Nite and the Japan Life show at Jawaharlal Nehru Stadium, the Sansui Movie Awards at Indira Gandhi Stadium, and the International Jewellery Exhibition at ITPO. Celebrity and VVIP cover has included Bill Gates and Cindy Crawford.',
              'He built Tiger Force Group into a disciplined, result-oriented company whose attention stays on the client: a clear security solution, and close support after the people are on post.',
            ],
          },
        ],
      },
      {
        heading: 'Qualifications',
        blocks: [
          {
            kind: 'list',
            items: [
              'PG Diploma in Business Management, IMM, Delhi',
              'PG Diploma in Industrial and Business Management, IMDR, Pune',
              'Two-year Advanced Diploma in System Management, NIIT',
              'Export Marketing Management Course, IIFT',
              'Industrial Security, Fire Protection and Human Resources Management Course',
              'Senior Executive Management Course',
            ],
          },
        ],
      },
      {
        heading: 'Security surveys',
        blocks: [
          {
            kind: 'prose',
            paragraphs: ['Security survey assignments done by Col K. K. Nanda (Retd):'],
          },
          {
            kind: 'list',
            items: surveyAssignments,
          },
        ],
      },
      {
        heading: 'Newspaper clippings',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Business Standard (Weekend), 2 Oct 1999',
                text: '“Security agencies cash in on paranoia.” On security consultancy for large concerns, firms, and institutions: “We assess, identify, make suggestions and if required implement the necessary changes to cover the loopholes that lead to undetected losses,” says security expert Col K. K. Nanda. Each security audit can cost around Rs 1 lakh.',
              },
              {
                title: 'Delhi Times, 17 Nov 2000',
                text: '“The kleptomania puzzle: stealing shoplifting.” K. K. Nanda, a security expert who supplies preventive gadgets to stores such as Crossroads and Shoppers Stop, explains: “Clothing sensors, impregnable gates, closed-circuit television (CCTV) and control panels are all part of the war against shoplifters. Manned by human eyes, these gizmos have brought down the rate of pilferage and kleptomania by 3 percent for Indian industry.”',
              },
              {
                title: 'Express Newsline, 14 Jun 2001',
                text: '“Why farmhouses look like fortresses.” Col (Retd) K. K. Nanda said incidents were rare, usually people trying to jump boundary walls, but affluence made owners insecure. With weekend visits to farmhouses away from town, “As they leave the houses empty most of the time, they need our help,” said Nanda.',
              },
              {
                title: 'Express Newsline, 8 Feb 2002',
                text: '“GPS-enabled van for cash transport in Delhi.” Col (Retd) K. K. Nanda says: “We have completed a market survey in Delhi and will soon apply for permission from the MCD, NDMC and RTO, just like we did with the Brihanmumbai Municipal Corporation in Mumbai before launching the vehicles there.” The vehicles were scheduled to launch in April.',
              },
              {
                title: 'Delhi Times, 18 Feb 2002',
                text: '“Videshi stars reach out for desi security.” K. K. Nanda, a trusted name among security agencies: “Around 400 people fainted; our security personnel made arrangements for them. Handling the security of the likes of Jackson involves immaculate planning and execution.” Cindy Crawford was accorded super security worthy of a supermodel. “Cindy offered the first instance of an Indian company handling the security of a global celebrity,” says Nanda.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mds-message',
    title: 'Managing Director’s message',
    kicker: 'MD’s message',
    lede: 'Col K. K. Nanda (Retd) on two decades of Tiger Force Group.',
    description: 'Message from Col K. K. Nanda (Retd), Managing Director of Tiger Force Group.',
    image: '/media/team/kk-nanda.jpg',
    imageAlt: 'Col K. K. Nanda (Retd), Managing Director of Tiger Force Group.',
    portrait: true,
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'It is a privilege to present Tiger Force Group, and to thank the clients who have stayed with the company through more than two decades of continuous work.',
              'The endeavour has been the highest standard in security, housekeeping, and manpower. Clients are partners. The requirement is understood first, then met in the form the site actually needs.',
              'The client list crosses sectors: LG Electronics India, Videocon, Honda, Shoppers Stop, Paras Hospital, Sheraton New Delhi Hotel, Stellar Gymkhana, Linfox Logistics, and Daikin Air-Conditioning, alongside government and semi-government organisations including Doordarshan, Indian Oil Corporation, All India Radio, MTNL, Army College of Medical Sciences, Ambedkar University, Jamia Millia Islamia, the Institute of Chartered Accountants of India, National Small Industries Corporation, the National Institute of Open Schooling, and Aditi Mahavidyalaya.',
              'Dedicated people cover operations, administration, and HR. Delivery is on time. The service is monitored. A professional survey comes before personnel are placed, and senior operational staff stay at the client’s location in the early days so the environment and the procedures settle.',
              'The approach with clients and with staff has been an honest one. That is what has distinguished the company. Personnel are paid on time. Their welfare is part of the work. Many of the officers come from an army background. The security personnel are the strength of the company.',
              'We look forward to you as a client.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'why-tiger-force',
    title: 'Why Tiger Force',
    kicker: 'Why Tiger Force',
    lede: 'Many companies supply guards and staff. Here is what Tiger Force does differently, from the first survey to supervision after deployment.',
    description:
      'Why organisations choose Tiger Force for security, housekeeping, and manpower.',
    image: '/media/gallery/wa.jpg',
    imageAlt: 'A briefing beside trucks at a logistics yard.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Many companies offer security, housekeeping, and manpower. The useful question is which standard they can actually keep. Tiger Force answers with the Star, its core strength. With conviction and honesty, Tiger Force is among the best and most cost-effective providers of security, housekeeping, and manpower.',
            ],
          },
        ],
      },
      {
        heading: 'Strengths',
        blocks: [
          {
            kind: 'list',
            items: [
              'The client’s vision, culture, and needs are identified before a roster is written.',
              'Key result areas, concerns, and actions are named against those needs.',
              'Security, housekeeping, and manpower are offered as a whole, not as three unrelated vendors.',
              'People on post are motivated, alert, responsible, and trained for the requirement.',
              'An operational support system stays available after deployment.',
              'Procedures are revised as the corporate environment changes.',
              'The company stands with the client in the difficult hour.',
              'Quality is held inside the budget. Value for money is a working rule, not a slogan.',
            ],
          },
        ],
      },
      {
        heading: 'A total service solution',
        blocks: [
          {
            kind: 'list',
            items: [
              'Highly motivated, alert, responsible, and efficient guarding personnel, specially trained to meet your security requirements.',
              'Security of information, besides that of the premises and human resources.',
              'An excellent operational support system.',
              'A constant endeavour to improve security systems in the fast-changing corporate environment.',
              'A security partner who stands by you in every hour of need.',
              'Security equipment that protects your environment and does not hurt the pocket.',
              'Quality within your budget. Value for money.',
            ],
          },
          {
            kind: 'prose',
            paragraphs: [
              '“Our customers form the most important part of our business. Customer satisfaction and customer delight is our key objective.”',
            ],
          },
        ],
      },
      {
        heading: 'Deployment, in three stages',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Pre-deployment',
                text: 'Survey the premises. Write the requirement. Train for the specific post. Verify people before they are sent.',
              },
              {
                title: 'Deployment',
                text: 'Place people against written duties. Put senior operational staff on the location while the routine settles.',
              },
              {
                title: 'Post-deployment',
                text: 'A team stays for the first 24 days to settle the system: briefings, on-the-job training, day supervision, night checks, and a written update to the client.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'security',
    title: 'Security Services',
    kicker: 'Security services',
    lede: 'Uniformed guarding, event security, audit, VIP cover, investigations and night patrol, headed by Col K. K. Nanda (Retd).',
    description:
      'Tiger Force Security Services: guarding, event security, audit, VIP cover, investigations, and night patrol. DGR registered.',
    image: '/media/gallery/picture-19.jpg',
    imageAlt: 'Guards posted at an exhibition stand.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Security Services fields guarding personnel who are motivated, alert, and trained for the requirement in front of them. The company is registered with the Directorate General Resettlement, Ministry of Defence, New Delhi.',
              'Security has been provided to government organisations including Doordarshan, All India Radio, Indian Oil Corporation, and MTNL, and to companies including LG Electronics, Shoppers Stop, Ambience Facilities, JM Morgan Financial Services, Paras Hospital, DLF Services, Videocon, Fortis Escorts Hospital in Jaipur, Stellar Gymkhana, Honda Logistics, C&C Constructions, Daikin, ILJIN Electronics, Army College of Medical Sciences, ITC Sheraton New Delhi, Moserbaer, Hindustan Times, the Indian Coast Guard, Ambedkar University, the Institute of Chartered Accountants of India, and Jamia Millia Islamia.',
              'The division is headed by Col K. K. Nanda (Retd), a security auditor and consultant whose work has been called on by multinational companies. Industrial houses, five-star hotels, hospitals, corporate offices, and residential complexes are covered by experienced, trained staff.',
            ],
          },
        ],
      },
      {
        heading: 'Uniformed guarding',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Selection, recruitment, training, and control are held to a strict criteria. The qualitative requirement of the site decides who is sent.',
            ],
          },
          {
            kind: 'defs',
            items: [
              {
                title: 'Hospitals',
                text: 'Security at Paras Hospital, Gurgaon, Fortis Escorts, and other hospitals, with procedures written for emergency, ICU, lifts, and OPD.',
              },
              {
                title: 'Hotels',
                text: 'Five-star work includes the Sheraton, part of the ITC group. Guards are trained for the porch, vehicle checks, baggage scanning, the time office, and for greeting and guiding guests.',
              },
              {
                title: 'Manufacturing',
                text: 'Gate registers, visitor and employee checks, and material in and out. Sites include Daikin Air-Conditioning, LG Electronics, and Dixon Technologies.',
              },
              {
                title: 'Logistics and warehouses',
                text: 'Incoming material, storage, and distribution, with guards trained not to let material be stacked or released against the procedure. Sites include LG warehouses, Agility Logistics, SD Loditrade, Honda Logistics, and Linfox Logistics.',
              },
            ],
          },
          {
            kind: 'prose',
            paragraphs: ['Uniformed guarding services are provided for:'],
          },
          {
            kind: 'list',
            items: [
              'Industries and manufacturing units',
              'Factories',
              'Corporates',
              'Residential complexes',
              'The hospitality industry',
              'Educational institutions',
              'IT companies',
            ],
          },
        ],
      },
      {
        heading: 'Our deployment system',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'A complete service solution. Every site moves through three written stages: pre-deployment, deployment, and post-deployment.',
            ],
          },
          {
            kind: 'defs',
            items: [
              {
                title: 'Pre-deployment',
                text: 'Selection of security personnel, verification, submission of documents, and training: indoor and on-the-job training, then outdoor training.',
              },
              {
                title: 'Deployment',
                text: 'Acclimatisation to the client facility, the unit taking-over procedure, post-wise instructions (copies to the client, the guards, and at the posts), gate house handling, an operation manual, the record-keeping system of registers, and a checklist.',
              },
              {
                title: 'Post-deployment',
                text: 'Night checks, day supervision, a control mechanism, and monthly reports submitted to the client.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Post-deployment: the first 24 days',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'A facility-monitoring team is deployed for 24 days to systemise, consolidate, and stabilise the site. The team monitors the security system through:',
            ],
          },
          {
            kind: 'list',
            items: [
              'Regular briefing',
              'On-the-job training',
              'Streamlining existing procedures',
              'Mid-course correction',
              'Regular updates to the client, and instructions received from the client',
            ],
          },
          {
            kind: 'prose',
            paragraphs: ['After that, the site is held by:'],
          },
          {
            kind: 'list',
            items: [
              'Day supervision',
              'Night checks',
              'Detailed briefing',
              'Visits by senior staff',
              'A controlled mechanism',
              'Reports to be submitted',
              'Documents to be maintained',
              'Post instructions',
              'Occurrence and incident reports',
              'Liaison with police authorities',
            ],
          },
        ],
      },
      {
        heading: 'Training and supervision',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Personnel are trained for security assignments, vetted, and verified by the police before deployment. Further training covers the client’s specific duties: gate house, authorised entry of people, vehicles, and stores, patrolling, firefighting, first aid, emergencies, documents, communication systems, and manner.',
              'The programme runs 14 days, including 2 days of specialised training for corporate, hospitality, industry, or residential segments. On-the-job training follows, supervised by the training officer and operational officers, focused on the post itself.',
            ],
          },
          {
            kind: 'list',
            items: [
              'Area officers visit a location at least four times a week and sign the daily muster and the unit visit register.',
              'Night checks run at least three times a week, at varied hours, sometimes twice, so the check stays a surprise.',
              'Security personnel are briefed for 15 minutes before duty and debriefed for 15 minutes after.',
              'Senior staff visit on a rhythm: the area officer weekly, the operations manager fortnightly, another senior officer monthly.',
            ],
          },
        ],
      },
      {
        heading: 'Events, audit, and special cover',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Event security runs from the day infrastructure is laid down through the close of the event, including escort of guests and hosts. Assignments have included JCK, Bridal Asia, a B.A. fashion show, Bride and Groom shows, an art and design show, an Indian Oil loud show, the India Gold Fair, a motor car rally, Petrotech Asia — 120 guards across four days — and the Amway Show in 2011.',
              'The division also provides security cover for VIPs and night patrol.',
            ],
          },
        ],
      },
      {
        heading: 'Security equipment',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force secures your environment with security equipment customised to your needs. It can provide:',
            ],
          },
          {
            kind: 'list',
            items: [
              'CCTV surveillance systems',
              'Intrusion detection systems',
              'Access control systems',
              'Fire detection systems',
            ],
          },
        ],
      },
      {
        heading: 'Security consultancy and investigations',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Security consultancy',
                text: 'Security audits and security surveys: an in-depth reading of the premises, and recommendations that reduce risk and cost.',
              },
              {
                title: 'Investigations',
                text: 'Due diligence, personal and matrimonial investigations, pre-employment screening, banking and insurance fraud, asset location, and counter-intelligence.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Comprehensive security solutions through technology',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Group develops, designs, and manages intelligent, site-specific solutions tailored to meet the unique operational needs of every infrastructure.',
            ],
          },
        ],
      },
      {
        heading: 'Face attendance kiosk',
        blocks: [
          { kind: 'figure', src: '/media/tech/face-kiosk.jpg', alt: 'A face-attendance kiosk recognising a person wearing a mask.' },
          {
            kind: 'prose',
            paragraphs: [
              'A smart attendance kiosk: a touchless, face-recognition based cloud attendance system. It works in fast-paced construction sites and stable corporate environments, and is ideal for employees, workers, and daily house-help.',
            ],
          },
          {
            kind: 'list',
            items: [
              'Speedy recognition with dynamic capacity, even with a mask',
              'Better hygiene with touchless biometric authentication',
              'Capture range of 2 metres, with a customisable option',
              'Geofencing technology',
              'Real-time cloud reporting at your fingertips',
              'Easy, fast Android-based setup',
              'Wider pose-angle capture, compatible with leading hardware providers',
              'Low mobile storage memory required',
            ],
          },
        ],
      },
      {
        heading: 'Mobile attendance system',
        blocks: [
          { kind: 'figure', src: '/media/tech/mobile-attendance.jpg', alt: 'Guards marking attendance with selfies on their phones.' },
          {
            kind: 'prose',
            paragraphs: ['Self mobile attendance, or single-site cell attendance, with real time and geofencing.'],
          },
          {
            kind: 'list',
            items: [
              'Guards can use their own mobile to mark attendance, or a single site device is enough to mark attendance of all guards.',
              'AI-powered face recognition and geofenced check-ins ensure guards mark duty only from the site.',
              'Significant cost savings by reducing hardware and device requirements.',
              'Real-time reporting to the correct stakeholders for immediate visibility.',
              'Automated daily reports shared with clients for transparency and accountability.',
            ],
          },
        ],
      },
      {
        heading: 'Guard patrol system',
        blocks: [
          {
            kind: 'figure',
            src: '/media/tech/guard-patrol.jpg',
            alt: 'A warehouse with QR checkpoints at the storage area, perimeter, office, truck apron, parking, and security post.',
            wide: true,
          },
          {
            kind: 'prose',
            paragraphs: [
              'QR checkpoints are placed around the site: storage area, perimeter, office area, truck apron, parking, security post, and the back of the building. Every round goes through three verification steps, and the patrol report is sent by email.',
            ],
          },
          {
            kind: 'defs',
            items: [
              { title: '1. Identity verification', text: 'The guard confirms who is on the round.' },
              { title: '2. Geofencing check', text: 'The check-in is accepted only from the checkpoint location.' },
              { title: '3. Proof collection', text: 'A photo or record is captured at each point as proof of the round.' },
            ],
          },
        ],
      },
      {
        heading: 'Anti-sleep alarm system',
        blocks: [
          { kind: 'figure', src: '/media/tech/anti-sleep.jpg', alt: 'A guard on a night shift at a desk, with a phone beside him.' },
          {
            kind: 'defs',
            items: [
              {
                title: 'Automated wake-up alerts',
                text: 'Scheduled alarms (for example, every 40 minutes) on the guard’s mobile prevent drowsiness and keep the guard alert during long or night shifts.',
              },
              {
                title: 'Face-recognition check',
                text: 'When the alarm rings, the guard verifies identity by face recognition or a selfie, proving the guard is present and awake.',
              },
              {
                title: 'QR location check',
                text: 'The guard then scans QR codes at checkpoints, confirming the right location and active patrolling.',
              },
              {
                title: 'Activity proof',
                text: 'The system asks for checkpoint tasks or checklists, with a real-time photo as proof that duties are being done.',
              },
              {
                title: 'Instant reporting',
                text: 'Verification data, photos, checklist answers, and timestamps sync at once to the command centre, for real-time visibility, accountability, and incident prevention.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Visitor management system',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'The visitor management system digitises and automates the visitor entry process at site gates and receptions. It replaces manual registers with a smart application that records visitor details, captures photos, and maintains secure entry logs.',
              'The guard uses the Gatekeeper app (Tmark), and the host approves on the Host Approver app (Tuser).',
            ],
          },
          {
            kind: 'figure',
            src: '/media/tech/visitor-workflow.jpg',
            alt: 'Visitor workflow: the visitor arrives, the guard sends a request, the entry is logged, the host approves or declines, and the guard allows or denies entry.',
            wide: true,
          },
          {
            kind: 'list',
            items: [
              'The visitor arrives at reception, and the guard asks for personal details and the person to meet.',
              'The visitor enters the details on the kiosk and submits, sending an approval notification to the host.',
              'The host receives an instant notification, with an option to accept or decline.',
              'The visitor is allowed inside on approval. Entry is denied on rejection.',
            ],
          },
        ],
      },
      {
        heading: 'Material movement system',
        blocks: [
          {
            kind: 'figure',
            src: '/media/tech/material-movement.jpg',
            alt: 'Trucks entering and leaving a gate, checked by guards with handheld devices.',
            wide: true,
          },
          {
            kind: 'prose',
            paragraphs: [
              'At the gate, every truck going in or out is recorded against its challan number, driver, material, and truck details.',
            ],
          },
        ],
      },
      {
        heading: 'QR-based vehicle entry and exit system',
        blocks: [
          { kind: 'figure', src: '/media/tech/qr-vehicle.jpg', alt: 'A guard scanning the QR code on a car windscreen at a barrier.' },
          {
            kind: 'prose',
            paragraphs: [
              'Enhance your facility’s security and streamline vehicle management with a QR-based entry and exit system. This cost-effective solution needs no complex hardware installation or ongoing maintenance, and it is easy to use for both administrators and vehicle owners.',
            ],
          },
          {
            kind: 'list',
            items: ['No setup cost', 'No maintenance cost', 'Enhanced security', 'Efficiency', 'User-friendly', 'Scalable'],
          },
        ],
      },
      {
        heading: 'Shift supervisors’ training: firefighting, first aid, and disaster management',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Training forms a very important part of the organisation, and great emphasis is laid on this vital function.',
              'All personnel provided are fully trained in security assignments. They are vetted and duly verified by the police department before deployment, and given additional training for the specific duties at the client’s premises. Special emphasis is laid on gate house handling (including regulation of authorised entries of personnel, vehicles, stores, and equipment), patrolling, firefighting, first aid, handling emergency situations, maintenance of documents, handling of communication systems, and manner, including body language.',
              'Shift supervisors are well trained in firefighting, first aid, and disaster management by recognised institutes. The subjects covered in the in-house training programme are below.',
            ],
          },
        ],
      },
      {
        heading: 'Training of security personnel',
        blocks: [
          {
            kind: 'prose',
            paragraphs: ['All security personnel are well trained, with special focus on:'],
          },
          {
            kind: 'list',
            items: [
              'Gate house handling',
              'Patrolling',
              'Firefighting',
              'First aid',
              'Handling of emergency situations',
              'On-the-job training focused on the specific requirement of your key location',
              'Maintenance of documents',
            ],
          },
        ],
      },
      {
        heading: 'Firefighting',
        blocks: [
          {
            kind: 'list',
            items: [
              'What is fire?',
              'Fire triangle',
              'Stages of fire and causes of fire',
              'Fire classification',
              'Fire prevention',
              'Types of fire extinguishers',
              'Fire evacuation drill',
              'First response team',
            ],
          },
        ],
      },
      {
        heading: 'First aid',
        blocks: [
          {
            kind: 'list',
            items: [
              'What is first aid?',
              'Important issues of first aid',
              'Types of emergencies',
              'Snake bite',
              'Heat stroke',
              'High fever',
              'Drowning',
              'Heart attack',
              'Electric shock',
              'Accident',
              'Fractures',
              'Burns due to fire',
            ],
          },
        ],
      },
      {
        heading: 'Disaster management',
        blocks: [
          {
            kind: 'list',
            items: [
              'Definition',
              'Types of disaster',
              'What to do during earthquakes, floods, and extreme heat',
            ],
          },
        ],
      },
      {
        heading: 'Other training topics',
        blocks: [
          {
            kind: 'prose',
            paragraphs: ['Besides firefighting, first aid, and disaster management, the training covers:'],
          },
          {
            kind: 'list',
            items: [
              'Introduction to the company',
              'What is security?',
              'Shift duties',
              'Static duty and patrolling duty',
              'Behaviour with types of visitor',
              'Gate house handling',
              'Telephone courtesy',
              'Registers to be handled',
              'Basic English speaking',
              'Physical training',
              'Turnout and basic adequacy',
              'Rules of safety',
              'Do’s and don’ts',
              'Emergency response system',
              'Evacuation system',
              'Use of electronic security equipment: HHMD, DFMD, VSM, CCTV cameras, smart cards, and more',
              'Record maintenance system',
              'Statutory compliances: ESI, PF, leave, and more',
              'Cash management services',
              'Vehicle checking and personnel frisking',
            ],
          },
        ],
      },
      {
        heading: 'Other value added services',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Post instructions',
                text: 'These are written for each post, laying down the specific duties of each security person.',
              },
              {
                title: 'Supervision',
                text: 'Regular supervision of the security services at your location, including night checks by our operational staff. Senior staff also visit your location regularly, at least once a week.',
              },
              {
                title: 'Occurrence / incident report',
                text: 'An occurrence book is kept at your location to record all important incidents.',
              },
              {
                title: 'Intelligence and investigation services',
                text: 'A dedicated investigations team provides its services to you at concession rates as and when required.',
              },
              {
                title: 'Provision of extra manpower',
                text: 'Provided at short notice for an emergency or any other requirement of the client.',
              },
              {
                title: 'Liaison with police and civil authorities',
                text: 'Regular liaison with police and civil authorities is maintained. All possible assistance is given to your company, including lodging of an FIR and the follow-up. We act in the spirit of teammates with you.',
              },
              {
                title: 'PF and ESIC',
                text: 'Challan copies are provided to you every month.',
              },
            ],
          },
          {
            kind: 'prose',
            paragraphs: ['Emergency response. In an emergency, the following action is carried out:'],
          },
          {
            kind: 'list',
            items: [
              'The site is visited within one hour of an incident being reported.',
              'Assistance in reporting to the police wherever required.',
              'Coordination with the fire brigade, and an immediate report of the incident to the client.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'housekeeping',
    title: 'Housekeeping Services',
    kicker: 'Housekeeping services',
    lede: 'Custom housekeeping for offices, hospitals, hotels, factories and public areas, with the right chemical for every surface.',
    description:
      'Tiger Force Housekeeping: offices, hospitals, hotels, public areas, factories, malls, IT parks, and warehouses.',
    image: '/media/gallery/housekeeping-team.jpg',
    imageAlt: 'The Tiger Force housekeeping team in uniform at a hospital.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Housekeeping Services offers integrated and customised services to clients seeking increased business value. It brings innovative mechanised technology and the highest degree of capability, competence, and commitment, at a price the site can sustain.',
              'It is committed to quality service for a large customer base and firmly believes in good hygiene. The workspace is kept safe and healthy, so that employees, customers, and visitors have a hygienic environment, and machines are used for proper and speedier cleaning. Chemicals used in building maintenance can harm building systems and finishes, and different surfaces need specific chemicals. The wrong chemical can damage an expensive surface, so green housekeeping techniques are used.',
            ],
          },
        ],
      },
      {
        heading: 'How the service is held',
        blocks: [
          {
            kind: 'list',
            items: [
              'Commercial cleaning is tailored. An office, a ward, and a factory floor are not the same brief.',
              'The company works in an environment-friendly way.',
              'The expectation to beat is the client’s, not an internal checklist alone.',
              'Staff are trained again after the specific gap is identified.',
              'Sites are audited, with a relationship manager assigned.',
            ],
          },
        ],
      },
      {
        heading: 'Sectors we cater to',
        blocks: [
          {
            kind: 'list',
            items: [
              'Offices',
              'Hospitals',
              'Hotels',
              'Public areas',
              'Factories',
              'Shopping malls',
              'IT parks',
              'Warehouses',
            ],
          },
        ],
      },
      {
        heading: 'Our approach',
        blocks: [
          {
            kind: 'list',
            items: [
              'Provide the highest quality cleaning, delivered in a safe, professional, considerate, and harmonious manner.',
              'Provide a safe and secure working environment, and monitor the health of every employee.',
              'Carry out all activities in a sustainable and environmentally conscientious manner.',
            ],
          },
        ],
      },
      {
        heading: 'Our services',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Residential',
                text: 'House cleaning, carpet cleaning, sofa cleaning, bathroom cleaning, apartment maintenance, and servant maid services.',
              },
              {
                title: 'Construction',
                text: 'New building cleaning, portion-wise cleaning, remodelled constructions, construction debris, window cleaning, and marble and tile cleaning.',
              },
              {
                title: 'Commercial',
                text: 'Corporate offices, hotels and restaurants, shopping malls, guest houses, educational institutes, IT parks, warehouses, commercial establishments, and office chair and carpet cleaning.',
              },
              {
                title: 'Industrial',
                text: 'Storage tank cleaning, non-toxic product removal, turnaround service, vacuuming, equipment cleaning, ventilation cleaning and maintenance, factory floor maintenance, sludge removal, and other industrial cleaning.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Key services portfolio',
        blocks: [
          {
            kind: 'list',
            items: [
              'Janitorial services and supplies',
              'State-of-the-art cleaning machinery',
              'Office support, mail room, and reprographics',
              'Pantry management',
              'Integrated pest control management',
              'Physical housekeeping',
              'Front office and console management',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'manpower',
    title: 'Manpower Solutions',
    kicker: 'Manpower solutions',
    lede: 'Front-office, hospitality and back-office staff, headed by Mr Aditya Nanda under the guidance of Col K. K. Nanda (Retd).',
    description:
      'Tiger Force Manpower Solutions: food and beverage, reception, IT desk, back office, accounts, and call centre staff.',
    image: '/media/gallery/picture-20.jpg',
    imageAlt: 'Tiger Force staff at a reception desk.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Manpower Services wing is headed by Mr Aditya Nanda, who specialises in the hospitality industry, under the guidance of Col K. K. Nanda (Retd).',
              'Tiger Force Manpower Solutions provides talent-driven outsourcing of sales and operations for your organisation. The aim is to enhance productivity while reducing the cost in an ever-demanding business world.',
            ],
          },
        ],
      },
      {
        heading: 'We specialise in manpower for',
        blocks: [
          {
            kind: 'list',
            items: [
              'Reception desk service',
              'IT desk solutions',
              'Back-office staff',
              'Accounts executives',
              'Receptionists',
              'Call centre solutions',
              'Food and beverage service',
              'Kitchen stewarding',
              'Computer operators',
            ],
          },
          {
            kind: 'prose',
            paragraphs: ['And many more, matched to the requirement of the organisation.'],
          },
        ],
      },
      {
        heading: 'Who leads the wing',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Mr Nanda has held managerial roles in sales and operations at 32 Mile Stone, DLF, and ITC. He is a B.Com graduate of Delhi University, with an MBA in marketing from NIILM, New Delhi, and a three-year diploma in hotel management from the Institute of Hotel Management, Jaipur.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'aditya-nanda',
    title: 'Aditya Nanda',
    kicker: 'Executive Director',
    lede: 'Executive Director of Tiger Force Group, and head of the manpower wing, with a background in hospitality operations at DLF and ITC.',
    description:
      'Aditya Nanda, Executive Director of Tiger Force Group, heads Tiger Force Manpower Services.',
    image: '/media/gallery/picture-20.jpg',
    imageAlt: 'Tiger Force staff at a reception desk.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Aditya Nanda heads Tiger Force Manpower Services and has handled Tiger Force Security Services as CEO. He worked in managerial positions at 32 Mile Stone, DLF, and ITC from 2001 to 2004, and he specialises in sales and operations.',
              'He believes in efficiency and dedication to duty, and cares for the welfare of the guarding and other personnel of the company.',
            ],
          },
        ],
      },
      {
        heading: 'Qualifications',
        blocks: [
          {
            kind: 'list',
            items: [
              'MBA in Marketing from the Northern Institute for Integrated Learning in Management (NIILM), New Delhi, an A-grade institute of the Usha group',
              'Three-year Diploma in Hotel Management from the Institute of Hotel Management, Catering Technology and Applied Nutrition, Jaipur (under the National Council for Hotel Management, Pusa, New Delhi)',
              'B.Com, Delhi University',
            ],
          },
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
