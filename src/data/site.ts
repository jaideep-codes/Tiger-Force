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
              'Clients include Doordarshan, Indian Oil Corporation, All India Radio, MTNL, Army College of Medical Sciences, Ambedkar University, Jamia Millia Islamia, the Institute of Chartered Accountants of India, National Small Industries Corporation, the National Institute of Open Schooling, and Aditi Mahavidyalaya. Private clients include LG Electronics India, Videocon, Honda, Shoppers Stop, Paras Hospital, Stellar Gymkhana, Linfox Logistics, and Daikin Air-Conditioning.',
              'The same standard covers industrial houses, five-star hotels, hospitals, corporate offices, educational institutes, and residential complexes.',
            ],
          },
        ],
      },
      {
        heading: 'Three Wings',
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
    title: 'Our Vision',
    kicker: 'Vision',
    lede: 'One Standard At Every Post.',
    description: 'Tiger Force Group’s vision: one standard at every post, in security, housekeeping and manpower.',
    image: '/media/gallery/wa.jpg',
    imageAlt: 'A briefing beside trucks at a logistics yard.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Security, Housekeeping And Manpower Are Held To One Standard. It Is Felt At The Guard On A Hospital Entrance, The Housekeeping Team On A Hotel Floor, And The Desk A Visitor Actually Meets.',
              'Clients Are Partners. The Requirement Is Met With Trained People, Timely Delivery, And Constant Monitoring.',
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
    title: 'Our Values',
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
                title: 'Response And Care',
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
                title: 'Custom Work',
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
    title: 'Our Ethos',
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
    lede: 'Uniformed guarding, event security, audit, VIP cover, investigations and night patrol, headed by Col K. K. Nanda (Retd).',
    description:
      'Tiger Force Security Services: guarding, event security, audit, VIP cover, investigations, and night patrol. DGR registered.',
    image: '/media/gallery/lobby-inspection.jpg',
    imageAlt: 'Tiger Force guards on inspection in a corporate lobby.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Tiger Force Security Services fields guarding personnel who are motivated, alert, and trained for the requirement in front of them. The company is registered with the Directorate General Resettlement, Ministry of Defence, New Delhi.',
              'Security has been provided to government organisations including Doordarshan, All India Radio, Indian Oil Corporation, and MTNL, and to companies including LG Electronics, Shoppers Stop, Ambience Facilities, JM Morgan Financial Services, Paras Hospital, DLF Services, Videocon, Fortis Escorts Hospital in Jaipur, Stellar Gymkhana, Honda Logistics, C&C Constructions, Daikin, ILJIN Electronics, Army College of Medical Sciences, Moserbaer, Hindustan Times, the Indian Coast Guard, Ambedkar University, the Institute of Chartered Accountants of India, and Jamia Millia Islamia.',
              'The wing is headed by Col K. K. Nanda (Retd), a security auditor and consultant whose work has been called on by multinational companies. Industrial houses, five-star hotels, hospitals, corporate offices, and residential complexes are covered by experienced, trained staff.',
            ],
          },
        ],
      },
      {
        heading: 'Uniformed Guarding',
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
                text: 'Five-star hotels are covered at the porch, with vehicle checks, baggage scanning, the time office, and greeting and guiding guests.',
              },
              {
                title: 'Manufacturing',
                text: 'Gate registers, visitor and employee checks, and material in and out. Sites include Daikin Air-Conditioning, LG Electronics, and Dixon Technologies.',
              },
              {
                title: 'Logistics And Warehouses',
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
              'Industrial units',
              'Warehouses',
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
        heading: 'Our Deployment System',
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
                title: 'Pre-Deployment',
                text: 'Selection of security personnel, verification, submission of documents, and training: indoor and on-the-job training, then outdoor training.',
              },
              {
                title: 'Deployment',
                text: 'Acclimatisation to the client facility, the unit taking-over procedure, post-wise instructions (copies to the client, the guards, and at the posts), gate house handling, an operation manual, the record-keeping system of registers, and a checklist.',
              },
              {
                title: 'Post-Deployment',
                text: 'Night checks, day supervision, a control mechanism, and monthly reports submitted to the client.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Post-Deployment: The First 24 Days',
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
        heading: 'Training And Supervision',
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
        heading: 'Events, Audit, And Special Cover',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'Event security runs from the day infrastructure is laid down through the close of the event, including escort of guests and hosts. Assignments have included JCK, Bridal Asia, a B.A. fashion show, Bride and Groom shows, an art and design show, an Indian Oil loud show, the India Gold Fair, a motor car rally, Petrotech Asia — 120 guards across four days — and the Amway Show in 2011.',
              'The wing also provides security cover for VIPs and night patrol.',
            ],
          },
        ],
      },
      {
        heading: 'Security Equipment',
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
        heading: 'Security Consultancy And Investigations',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Security Consultancy',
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
        heading: 'Comprehensive Security Solutions Through Technology',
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
        heading: 'Face Attendance Kiosk',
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
        heading: 'Mobile Attendance System',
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
        heading: 'Guard Patrol System',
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
              { title: '1. Identity Verification', text: 'The guard confirms who is on the round.' },
              { title: '2. Geofencing Check', text: 'The check-in is accepted only from the checkpoint location.' },
              { title: '3. Proof Collection', text: 'A photo or record is captured at each point as proof of the round.' },
            ],
          },
        ],
      },
      {
        heading: 'Anti-Sleep Alarm System',
        blocks: [
          { kind: 'figure', src: '/media/tech/anti-sleep.jpg', alt: 'A guard on a night shift at a desk, with a phone beside him.' },
          {
            kind: 'defs',
            items: [
              {
                title: 'Automated Wake-Up Alerts',
                text: 'Scheduled alarms (for example, every 40 minutes) on the guard’s mobile prevent drowsiness and keep the guard alert during long or night shifts.',
              },
              {
                title: 'Face-Recognition Check',
                text: 'When the alarm rings, the guard verifies identity by face recognition or a selfie, proving the guard is present and awake.',
              },
              {
                title: 'QR Location Check',
                text: 'The guard then scans QR codes at checkpoints, confirming the right location and active patrolling.',
              },
              {
                title: 'Activity Proof',
                text: 'The system asks for checkpoint tasks or checklists, with a real-time photo as proof that duties are being done.',
              },
              {
                title: 'Instant Reporting',
                text: 'Verification data, photos, checklist answers, and timestamps sync at once to the command centre, for real-time visibility, accountability, and incident prevention.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Visitor Management System',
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
        heading: 'Material Movement System',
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
        heading: 'QR-Based Vehicle Entry And Exit System',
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
        heading: 'Shift Supervisors’ Training: Firefighting, First Aid, And Disaster Management',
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
        heading: 'Training Of Security Personnel',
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
        heading: 'First Aid',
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
        heading: 'Disaster Management',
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
        heading: 'Other Training Topics',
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
              'Cash management services',
              'Vehicle checking and personnel frisking',
            ],
          },
        ],
      },
      {
        heading: 'Other Value Added Services',
        blocks: [
          {
            kind: 'defs',
            items: [
              {
                title: 'Post Instructions',
                text: 'These are written for each post, laying down the specific duties of each security person.',
              },
              {
                title: 'Supervision',
                text: 'Regular supervision of the security services at your location, including night checks by our operational staff. Senior staff also visit your location regularly, at least once a week.',
              },
              {
                title: 'Occurrence / Incident Report',
                text: 'An occurrence book is kept at your location to record all important incidents.',
              },
              {
                title: 'Intelligence And Investigation Services',
                text: 'A dedicated investigations team provides its services to you at concession rates as and when required.',
              },
              {
                title: 'Provision Of Extra Manpower',
                text: 'Provided at short notice for an emergency or any other requirement of the client.',
              },
              {
                title: 'Liaison With Police And Civil Authorities',
                text: 'Regular liaison with police and civil authorities is maintained. All possible assistance is given to your company, including lodging of an FIR and the follow-up. We act in the spirit of teammates with you.',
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
