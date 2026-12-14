export const site = {
  name: 'Tiger Force Group',
  email: 'info@tigerforcegroup.com',
  emailAlt: 'tigerforce007@yahoo.com',
  phones: ['9266972224', '01146091507', '9811165954', '01146241507'],
  phoneDisplay: '9266972224 · 01146091507',
  offices: [
    { label: 'Registered And Delhi Office', line: 'K-316, Lado Sarai, New Delhi 110 030' },
    { label: 'Head Office', line: 'C-1/2796, Sushant Lok-I, Gurgaon, Haryana' },
    { label: 'Gurgaon Office', line: 'GF, Deepak Complex, opposite PNB Bank, Sukhrali, Gurgaon' },
    { label: 'Noida Office', line: 'Lane 2, near Chhalera, Sector 44, Noida' },
    { label: 'Rajasthan Office', line: '104, Savera Estate, Sunrise Colony, Molaria, Neemrana, Alwar' },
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

export const clientLogos = clientLogoSectors
  .map(([name, sectors], index) => ({
    name,
    sectors,
    src: `/media/clients/client-${String(index + 1).padStart(2, '0')}.jpg`,
  }))
  .filter((logo) => !/sheraton/i.test(logo.name));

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
  },
  {
    client: 'National Informatics Centre, Ministry of Electronics and IT',
    quote: 'During the period we found their services excellent as per our Organization requirements.',
  },
  {
    client: 'Paras Hospitals, Gurgaon',
    quote:
      'The performance of Tiger Force Security Services has been excellent and they are fully familiar with the security requirements of a large hospital. They are well organized and have a good infrastructure.',
  },
  {
    client: 'Jamia Millia Islamia',
    quote: 'During the period we found their services satisfactory as per our University requirements.',
  },
  {
    client: 'LG Electronics India Pvt Ltd',
    quote: 'The performance of the Tiger Force Security Services has been very good.',
  },
  {
    client: 'Indian Coast Guard',
    quote: 'The Performance of the firm was Very good.',
  },
  {
    client: 'Linfox Logistics (India) Pvt Ltd',
    quote:
      'The Security Company and its security personnel are well disciplined and fully aware of the SOPs pertaining to security of the warehouse.',
  },
  {
    client: 'Shri Ram Global School, Gurgaon',
    quote: 'The performance of the Tiger Force Security services is excellent.',
  },
  {
    client: 'Ambedkar University Delhi',
    quote: 'Their performance was good during this period.',
  },
  {
    client: 'Daikin Airconditioning India Pvt Ltd',
    quote: 'During the period we found their services satisfactory as per our company requirements.',
  },
  {
    client: 'Institute of Chartered Accountants of India',
    quote: 'The overall services of the aforesaid agency are satisfactory.',
  },
  {
    client: 'Sports Authority of India, JN Stadium',
    quote: 'The performance of the company M/s. Tiger Force Security Services was found to be satisfactory.',
  },
  {
    client: 'National Institute of Open Schooling',
    quote: 'During the period the firm had provided satisfactory services as per our institution requirements.',
  },
];

export const aboutLinks = [
  { href: '/brief-profile', label: 'Brief Profile' },
  { href: '/vision', label: 'Vision' },
  { href: '/mission', label: 'Mission' },
  { href: '/values', label: 'Values' },
  { href: '/ethos', label: 'Ethos' },
  { href: '/mds-profile', label: 'MD’S Profile' },
  { href: '/mds-message', label: 'MD’S Message' },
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

// Gallery, Clients and Documents read as one group for the previous/next doors at the foot of each page.
export const showcasePages = [
  {
    href: '/gallery',
    title: 'Gallery',
    lede: 'Guards in uniform, teams on post, and training in the field.',
    image: '/media/gallery/lobby-formation.jpg',
  },
  {
    href: '/clients',
    title: 'Clients',
    lede: 'Government organisations, universities, hospitals, hotels, manufacturers and logistics companies.',
    image: '/media/hero/team-salute.jpg',
  },
  {
    href: '/documents',
    title: 'Documents',
    lede: 'The group profile, to read online or download.',
    image: '/media/docs/group-profile-cover.jpg',
    portrait: true,
  },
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
    kicker: 'Brief Profile',
    lede: 'Licensed security, housekeeping and manpower, registered with the Directorate General Resettlement.',
    description:
      'Tiger Force Group offers trained personnel for security, housekeeping and manpower, and is registered with the Directorate General Resettlement, Ministry of Defence.',
    image: '/media/gallery/picture-1.jpg',
    imageAlt: 'Tiger Force guards assembled outdoors for parade.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'We take pleasure in introducing you to TIGER FORCE GROUP, which offers you highly motivated, alert, responsible and efficient personnel specially trained to meet your security, housekeeping and manpower requirements along with other solutions.',
              'We are a well-recognized licensed, registered company and are also registered with DGR (Directorate General Resettlement, Ministry of Defence, New Delhi). We have been continuously and competently providing the best of our services in the field of Security, Housekeeping and Manpower to a number of Govt./ Semi Govt./ Corporates and Multi National Organizations. We have been providing security services to a number of Govt./semi Govt. organizations like Doordarshan, Indian Oil Corporation, All India Radio, MTNL, Army College of Medical Sciences, Ambedkar University, Jamia Millia Islamia University, Institute of Chartered Accountants of India, National Small Industries Corporation Ltd., National Institute of Open Schooling, Aditi Mahavidyalaya etc. and to other prestigious companies like LG Electronics India Pvt Ltd., Videocon, Honda, Shoppers Stop, Paras Hospital, Sheraton New Delhi Hotel, Stellar Gymkhana, Linfox Logistics India Pvt Ltd, Daikin Air-Conditioning India Pvt Ltd etc.',
              'Our clients also include a large number of industrial houses, five-star hotels, hospitals, corporate houses, educational institutes and residential complexes, being taken care of through a team of experienced and well-trained staff.',
              'Our customers form the most important part of our business. Customer satisfaction and customer delight is our key objective.',
            ],
          },
        ],
      },
      {
        heading: 'Three Wings',
        blocks: [
          {
            kind: 'prose',
            paragraphs: ['Tiger Force Group has the following three wings:'],
          },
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
    ],
  },
  {
    slug: 'vision',
    title: 'Our Vision',
    kicker: 'Vision',
    lede: 'Touching lives across the globe by providing them quality manpower solutions.',
    description: 'Tiger Force Group’s vision: touching lives across the globe by providing them quality manpower solutions.',
    image: '/media/gallery/wa.jpg',
    imageAlt: 'A briefing beside trucks at a logistics yard.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Touching lives across the globe by providing them quality manpower solutions.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mission',
    title: 'Our Mission',
    kicker: 'Mission',
    lede: 'Tiger Force Group strives to be number one security, housekeeping and manpower solution provider.',
    description:
      'Tiger Force Group’s mission: to lead in security, housekeeping and manpower, and to attract, train, retain and develop the best people in the industry.',
    image: '/media/gallery/picture-12.jpg',
    imageAlt: 'A firefighting drill during training.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Group strives to be number one security, housekeeping and manpower solution provider by exceeding customer expectations and delivering maximum sustainable stakeholder’s value, through provision of quality manpower solutions, constant innovation, practicing grass root thinking and by coupling knowledge of research and insight.',
              'We would attract, train, retain and develop the best of human resources available in the industry by offering them a positive nurturing environment.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'values',
    title: 'Our Values',
    kicker: 'Values',
    lede: 'The principles behind how Tiger Force treats its clients, its staff, and every post it covers.',
    description:
      'Tiger Force values: team work, response and care, passion, discipline, trust, value delivery, integrity, respecting research, and flexibility to customize.',
    image: '/media/gallery/picture-20.jpg',
    imageAlt: 'Tiger Force staff at a reception desk.',
    sections: [
      {
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Team Work',
                text: 'Exchange of ideas, mutual co-operation and working as team mates with both external and internal customers is our basic ethos.',
              },
              {
                title: 'Response & Care',
                text: 'We respond to our clients with speed, showing mutual respect, concern and empathy.',
              },
              {
                title: 'Passion',
                text: 'We dream & work towards it, even if it means going an extra mile.',
              },
              {
                title: 'Discipline',
                text: 'We adhere strictly to deadlines to ensure timely deliverance.',
              },
              {
                title: 'Trust',
                text: 'We maintain transparency towards our clients and employees.',
              },
              {
                title: 'Value Delivery',
                text: 'We strive in exceeding customer expectation by providing more benefits at less cost, anticipating the innovation required and by behaving pro actively.',
              },
              {
                title: 'Integrity',
                text: 'We constantly ensure an honest approach towards every one and our decisions and actions are fair.',
              },
              {
                title: 'Respecting Research',
                text: 'We strive hard constantly to research and improve our system by keeping in touch with the latest developments happening in the field of security, housekeeping and manpower services.',
              },
              {
                title: 'Flexibility to Customize',
                text: 'We believe in giving specialized solution in accordance to the specific needs of various clients so that the result provided to them is totally customized and efficient.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ethos',
    title: 'Our Ethos',
    kicker: 'Ethos',
    lede: 'Tiger Force Group has an excellent operational support system and is a partner who stands by its client in every hour of need.',
    description: 'The Tiger Force ethos: operational support, quality within budget, and a team that stands by its clients.',
    image: '/media/gallery/picture-19.jpg',
    imageAlt: 'Guards posted at an exhibition stand.',
    sections: [
      {
        blocks: [
          {
            kind: 'list',
            items: [
              'Tiger Force Group has an excellent operational support system and is a partner who stands by its client in every hour of need.',
              'It is our constant endeavour to improve manpower systems in the fast-changing corporate environment.',
              'Tiger Force Group means quality within your budget and value for money.',
              'It has been our continuous endeavour to constantly strive to achieve the highest standards and best of quality services in the field of security, housekeeping and manpower solutions.',
              'It is our ethos to work as team mates and loyal business partners with all our clients. To understand the requirement of the client is foremost thing in our mind and we cater to their customized demand and need.',
              'We have been continuously and consistently giving our clients the best of services.',
              'We have a team of dedicated well trained professionals catering to all the operational, administration, HR and other needs of the clients.',
              'We believe in timely deliverance, value for money and constant monitoring of our services. We believe in first understanding the client’s requirement and then carrying out professional surveys, before placing our personnel.',
              'We always place our senior operational team at client location in the initial stages for consolidation of the overall environment, process & procedures.',
              'We have always followed a honest approach with our clients as well as our staff & other personnel and that is what has paid us and made us stand apart.',
              'We take pride in taking care of the welfare and well-being of our personnel and always pay them on time. Our manpower is our strength.',
              'We have a team of highly trained officers, efficient and motivated staff.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mds-profile',
    title: 'Col K. K. Nanda (Retd.)',
    kicker: 'MD’S Profile',
    lede: 'Managing Director of Tiger Force Group. Thirty-two years in the Indian Army, then private security leadership and two decades building the group.',
    description:
      'Profile of Col K. K. Nanda (Retd.), Managing Director of Tiger Force Group.',
    image: '/media/team/kk-nanda.jpg',
    imageAlt: 'Col K. K. Nanda (Retd.), Managing Director of Tiger Force Group.',
    portrait: true,
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Col K. K. Nanda (Retd.), Managing Director of Tiger Force Group, is a distinguished military veteran and an accomplished security professional with over three decades of experience in military leadership, security management, risk assessment and organisational development.',
              'A veteran of the Indian Army, Col Nanda served for 32 years, during which he commanded an Infantry Battalion and held important instructional appointments at the National Defence Academy, Khadakwasla, Pune, and as Chief Instructor at the NCC Women Officer Training School, Gwalior. His military career instilled in him the principles of discipline, integrity, operational preparedness and leadership by example — values that continue to define the ethos of Tiger Force Group.',
              'Following his distinguished military service, Col Nanda held senior leadership responsibilities in the private security industry. He served as Regional Director of Tops Security for six and a half years and was also a member of its Board. During this period, he was associated with the management of security operations for leading industrial organisations, five-star hotels, multinational companies and major public events.',
            ],
          },
        ],
      },
      {
        heading: 'Leadership at Tiger Force Group',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Under the leadership of Col K. K. Nanda (Retd.), Tiger Force Group has evolved into a professionally managed organisation delivering integrated security, housekeeping, manpower and facility management services to corporate, industrial and institutional clients.',
              'His vision has been to build an organisation that combines the discipline and operational precision of the armed forces with the service orientation, accountability and responsiveness expected by modern businesses.',
              'As Managing Director, he provides strategic direction to the organisation, with a strong emphasis on operational excellence, client confidence, workforce discipline and continuous improvement. He has played a pivotal role in establishing the company’s operational framework, strengthening supervisory systems, developing standard operating procedures and nurturing a culture of responsibility across its teams.',
              'Col Nanda believes that effective security is not merely about deploying personnel, but about understanding risks, anticipating vulnerabilities and creating a dependable system of protection. This philosophy is reflected in Tiger Force’s approach to client engagement, security planning, personnel training, deployment management and ongoing operational support.',
              'His leadership continues to guide the organisation’s growth, with a focus on building long-term client relationships, maintaining professional standards and developing Tiger Force into a trusted partner for organisations seeking reliable and comprehensive support services.',
            ],
          },
        ],
      },
      {
        heading: 'Security Expertise & Professional Accomplishments',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Col Nanda is widely experienced in security consultancy, security audits, event security planning, industrial security and executive protection. He has conducted security assessments for multinational companies, developed security manuals and standard operating procedures, and trained senior executives and security professionals in risk awareness and preventive security management.',
              'He has also been associated with the planning and execution of security arrangements for several prominent national and international events, including the Hrithik Roshan Nite, Japan Life Show at Jawaharlal Nehru Stadium, Sansui Movie Awards at Indira Gandhi Stadium and the International Jewellery Exhibition at ITPO.',
              'His assignments have included security arrangements for prominent international personalities such as Bill Gates and Cindy Crawford, reflecting his experience in managing high-profile security requirements involving meticulous planning, coordination and execution.',
              'A recognised voice in the security industry, Col Nanda has been featured in leading publications including Business Standard, Delhi Times and Express Newsline, where he has shared his perspectives on security consultancy, loss prevention, residential security and emerging security requirements.',
            ],
          },
        ],
      },
      {
        heading: 'Qualifications & Professional Development',
        blocks: [
          {
            kind: 'list',
            items: [
              'Post Graduate Diploma in Business Management — IMM, Delhi',
              'Post Graduate Diploma in Industrial and Business Management — IMDR, Pune',
              'Advanced Diploma in System Management — NIIT',
              'Export Marketing Management Course — Indian Institute of Foreign Trade (IIFT)',
              'Industrial Security, Fire Protection and Human Resources Management Course',
              'Senior Executive Management Course',
            ],
          },
          {
            kind: 'prose',
            paragraphs: [
              'Col K. K. Nanda (Retd.) continues to bring together military experience, industry knowledge and a strong commitment to professional security management. His leadership remains central to Tiger Force Group’s philosophy of delivering dependable services through disciplined people, robust systems and a client-first approach.',
            ],
          },
        ],
      },
      {
        heading: 'Newspaper Clippings',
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
    title: 'Managing Director’S Message',
    kicker: 'MD’S Message',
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
              'It gives me a great sense of pride and pleasure to present Tiger Force Group. At the outset, I would like to thank all our esteemed clients for their continuous support over the past nineteen years — two decades.',
              'It has been our continuous endeavour to achieve the highest standards, and the best quality of service, in security, housekeeping and manpower.',
              'It is our ethos to work as teammates and loyal business partners with all our clients. Understanding the requirement of the client is foremost in our mind, and we cater to their customised demand.',
              'We have consistently given our clients the best of our services in security, housekeeping and manpower. It is our proud privilege to have many prestigious and distinguished clients, covering every vertical and sector in these fields.',
              'Our clients include LG Electronics India Pvt. Ltd., Videocon, Honda, Shoppers Stop, Paras Hospital, Sheraton New Delhi Hotel, Stellar Gymkhana, Linfox Logistics India Pvt. Ltd. and Daikin Air-Conditioning India Pvt. Ltd., as well as government and semi-government organisations such as Doordarshan, Indian Oil Corporation, All India Radio, MTNL, Army College of Medical Sciences, Ambedkar University, Jamia Millia Islamia, the Institute of Chartered Accountants of India, National Small Industries Corporation, the National Institute of Open Schooling and Aditi Mahavidyalaya, to name a few.',
              'We have a team of dedicated, well-trained professionals catering to the operational, administration, HR and other needs of our clients.',
              'We believe in timely delivery, value for money and constant monitoring of our services. We first understand the client’s requirement, then carry out a professional security survey, before placing our personnel. We always place our senior operational team at the client location in the initial stages, so that the environment, process and procedures in security, housekeeping and manpower can settle.',
              'We have always followed an honest approach with our clients as well as with our staff and personnel. That is what has paid us, and made us stand apart.',
              'We take pride in the welfare and wellbeing of our personnel, and we always pay them on time. Our security personnel are our strength.',
              'We have a team of highly trained officers and staff, many of them from an army background.',
              'We look forward to you as our valued client.',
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
    image: '/media/gallery/team-salute.jpg',
    imageAlt: 'A Tiger Force team saluting outdoors at a client site.',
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
        heading: 'A Total Service Solution',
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
        heading: 'Deployment, In Three Stages',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Pre-Deployment',
                text: 'Survey the premises. Write the requirement. Train for the specific post. Verify people before they are sent.',
              },
              {
                title: 'Deployment',
                text: 'Place people against written duties. Put senior operational staff on the location while the routine settles.',
              },
              {
                title: 'Post-Deployment',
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
    kicker: 'Security Services',
    lede: 'Highly motivated, alert, responsible and efficient guarding personnel, with event security and security audit and consultancy.',
    description:
      'Tiger Force Security Services: uniformed guarding, event security, and security audit and consultancy. Registered with the Directorate General Resettlement, Ministry of Defence.',
    image: '/media/gallery/lobby-inspection.jpg',
    imageAlt: 'Tiger Force guards on inspection in a corporate lobby.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Security Services offers highly motivated, alert, responsible and efficient guarding personnel, specially trained to meet your security requirements, along with event security and security audit and consultancy. The company is registered with the Directorate General Resettlement, Ministry of Defence, New Delhi, and is headed by Col. K. K. Nanda (Retd.).',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'housekeeping',
    title: 'Housekeeping Services',
    kicker: 'Housekeeping Services',
    lede: 'Custom housekeeping for offices, hospitals, hotels, industrial units, warehouses and public areas, with the right chemical for every surface.',
    description:
      'Tiger Force Housekeeping: offices, hospitals, hotels, public areas, industrial units, malls, IT parks, and warehouses.',
    image: '/media/gallery/housekeeping-team.jpg',
    imageAlt: 'The Tiger Force housekeeping team in uniform, on a black background.',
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
          {
            kind: 'figure',
            src: '/media/housekeeping-hospital.jpg',
            alt: 'Housekeeping staff mopping a hospital corridor.',
            wide: true,
          },
        ],
      },
      {
        heading: 'How The Service Is Held',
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
        heading: 'Sectors We Cater To',
        blocks: [
          {
            kind: 'list',
            items: [
              'Offices',
              'Hospitals',
              'Hotels',
              'Public areas',
              'Industrial units',
              'Shopping malls',
              'IT parks',
              'Warehouses',
            ],
          },
        ],
      },
      {
        heading: 'Our Approach',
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
        heading: 'Our Services',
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
        heading: 'Key Services Portfolio',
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
    kicker: 'Manpower Solutions',
    lede: 'Front-Office, Hospitality And Back-Office Staff, Matched To The Organisation.',
    description:
      'Tiger Force Manpower Solutions: food and beverage, reception, IT desk, back office, accounts, and call centre staff.',
    image: '/media/manpower-front.jpg',
    imageAlt: 'Tiger Force manpower staff: reception, office, and back-office employees.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Manpower Solutions provides talent-driven outsourcing of sales and operations for your organisation. The aim is to enhance productivity while reducing the cost in an ever-demanding business world.',
            ],
          },
        ],
      },
      {
        heading: 'We Specialise In Manpower For',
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
        heading: 'About The Leadership',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Mr. Aditya Nanda, Executive Director of Tiger Force Group, leads the manpower wing under the guidance of Col K. K. Nanda (Retd). He brings over 25 years across hospitality, sales, and service operations.',
              'His earlier roles with InterContinental Hotels, DLF Limited, and ITC Hotels Limited shaped a customer-centric approach to business development and commercial operations. He holds a B.Com from Delhi University, a Hotel Management qualification from IHM Jaipur, and a postgraduate Business Management qualification from NIILM (Usha Group).',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'aditya-nanda',
    title: 'Mr. Aditya Nanda',
    kicker: 'Executive Director',
    lede: 'Executive Director of Tiger Force Group. Over 25 years across hospitality and corporate leadership; with the group since 2007.',
    description:
      'Profile of Mr. Aditya Nanda, Executive Director of Tiger Force Group.',
    image: '/media/team/aditya-nanda.jpg',
    imageAlt: 'Mr. Aditya Nanda, Executive Director of Tiger Force Group.',
    portrait: true,
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Mr. Aditya Nanda is a seasoned business leader with over 25 years of professional experience spanning hospitality, business management, sales and service operations. With a strong foundation in the hospitality industry and extensive experience in corporate leadership, he brings a strategic, customer-centric and results-oriented approach to business growth and operational excellence.',
              'He began his professional journey in the hospitality sector, working with reputed organisations including InterContinental Hotels, DLF Limited and ITC Hotels Limited, where he held various positions in sales and management. His experience with these organisations provided him with valuable insights into customer service, business development, relationship management and commercial operations.',
              'Since joining Tiger Force Group in 2007, Mr. Nanda has been instrumental in the organisation’s growth and development. Over the years, he has contributed significantly to expanding the company’s client portfolio, strengthening business operations and establishing long-term relationships with corporate clients and institutions.',
              'As Executive Director of Tiger Force Group, he provides strategic direction and leadership across the organisation’s diverse service offerings, including security services, housekeeping, manpower solutions and facility management. His focus remains on enhancing service quality, developing professional teams, strengthening operational systems and building a sustainable, professionally managed organisation.',
              'With a vision for sustainable growth and organisational excellence, he is committed to positioning Tiger Force Group as a trusted, reliable and professionally managed service partner for businesses and institutions across India.',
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
              'Bachelor of Commerce, Delhi University',
              'Hotel Management, Institute of Hotel Management, Jaipur',
              'Postgraduate qualification in Business Management, Northern Institute for Integrated Learning in Management (NIILM), under the Usha Group',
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
