import type {TranslationDictionary} from './index'
import skhvLogo from '../assets/skhv.jpeg'
import militaryMusicLogo from '../assets/fomus.webp'
import dragoonBandLogo from '../assets/ldk.jpeg'

export const en: TranslationDictionary = {
    appTitle: 'Anthon Haväng',
    languageLabel: 'Language',
    sections: {
        about: {
            label: 'About me',
            title: 'About me',
            bio: 'Train driver turned software engineer, currently working at SJ AB as backend developer. Still driving trains occasionally. Born in 1994, based in Stockholm.\n' +
                '\n' +
                'I have a deep and strong interest in classical music and spend a considerable part of my free time with classical music as a trombonist and euphonium player. \n' +
                '\n' +
                'Deputy commander of the Home Guard Band of Stockholm. \n' +
                '\n' +
                'I\'ve always had an interest in voluntary association work, and as of 2026, I find myself— for the first time since 2012— not involved in any non-profit organization. I\'ve held roles such as secretary, treasurer, and vice chair - mostly in music organizations such as wind bands and orchestras..',
            portraitAlt: 'Portrait photo',
            contactLabel: 'Get in touch on LinkedIn',
        },
        career: {
            label: 'Career',
            title: 'Career',
            entries: [
                {
                    employer: 'SJ AB',
                    logo: '/sj2.png',
                    roles: [
                        {
                            role: 'Software Engineer',
                            period: 'June 2024 – Present',
                            current: true,
                            items: [
                                'Backend development in Kotlin server-side (mainly) as well as Java',
                                'Product development and maintenance of SJ AB\'s digital operational tools for onboard staff (Team Monsoon)',
                                'Scrum Master (2025–2026), responsible for coaching the team in ceremonies, requirement management, and team processes',
                                'CI/CD work and cloud operations through IaC (Terraform) in Azure environment',
                                'Agile delivery in enterprise environments',
                                'Ambassador (one of 20 across all of SJ AB) in "Framtidståget", an initiative for developing SJ AB\'s corporate culture',
                            ],
                        },
                        {
                            role: 'Train Driver (part time)',
                            period: '2021 – Present',
                            current: true,
                            items: [
                                'Serving once a month to maintain Swedish train driver\'s licence',
                            ],
                        },
                        {
                            role: 'Software Engineer Intern',
                            period: 'Sept. 2022 – Jan. 2023',
                            items: [
                                'Four month internship in Team Monsoon as part of a course in the bachelor\'s programme',
                                'Contributed significantly to efficient onboarding upon subsequent employment (2024)',
                            ],
                        },
                        {
                            role: 'Train Driver (full time)',
                            period: 'Aug. 2018 – 2021',
                            items: [
                                'Operating X2, X2C (upgraded X2) and X55, stationed first in Malmö and now Stockholm',
                                'Traffic across almost all of Sweden as well as Denmark (Copenhagen, Kastrup, etc.)',
                                'Operational responsibility for traffic safety, punctuality and customer service',
                            ],
                        },
                    ],
                },
                {
                    employer: 'Swedish Armed Forces',
                    logo: '/fm.png',
                    roles: [
                        {
                            role: 'Deputy Commander',
                            logo: skhvLogo,
                            period: 'Jan. 2026 – Present',
                            current: true,
                            items: [
                                'Deputy commander (ensign) of The Home Guard Band of Stockholm — a military music unit serving state ceremonies, the Changing of the Guards at the Royal Palace, and regimental functions',
                                'Staff management for personnel in the unit',
                                'Planning, coordination and execution of rehearsals and musical engagements',
                                'Participation in operational planning, budget documentation and resource prioritisation',
                                'Support to the commander in strategic decisions and long-term development of the band',
                                'Service 10 days a year, distributed across rehearsal, training and musical missions',
                            ],
                        },
                        {
                            role: 'Substitute military musician',
                            logo: militaryMusicLogo,
                            items: [
                                {text: 'Livgardets dragonmusikkår', logo: dragoonBandLogo},
                            ],
                        },
                        {
                            role: 'Home guard musician',
                            logo: skhvLogo,
                            period: '2011 – 2026',
                            items: [
                                {
                                    text: 'Instruments',
                                    items: ['Trombone', 'Euphonium', 'Bells'],
                                },
                                'Service 8 days a year, distributed across rehearsals, exercises and musical engagements',
                                {
                                    text: 'In service',
                                    items: [
                                        {text: 'The Home Guard Band of Stockholm', period: '2025–present'},
                                        {text: 'The Home Guard Band of Blekinge', period: '2016–2017'},
                                        {text: 'The Home Guard Band of Lund', period: ['2015–2016', '2017–2025']},
                                        {text: 'The Home Guard Band of Göteborg', period: '2014–2015'},
                                        {text: 'The Home Guard Band of Eslöv', period: '2011–2014'},
                                    ],
                                },
                                {
                                    text: 'Substitute assignments',
                                    items: [
                                        'The Home Guard Band of Borås',
                                        'The Home Guard Band of Halland',
                                        'The Home Guard Band of Helsingborg',
                                        'The Home Guard Band of Jönköping/Huskvarna',
                                        'The Home Guard Band of Kristianstad',
                                        'The Home Guard Band of Militärregion Väst',
                                        'The Home Guard Band of Ystad',
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    employer: 'Transdev Sverige AB',
                    logo: '/transdev.jpg',
                    roles: [{
                        role: 'Train Driver',
                        period: 'June 2016 – Aug. 2018',
                        items: [
                            'Operating X31 within the Öresund train traffic',
                            'Drove all routes, including Denmark (Copenhagen, Helsingør, etc.)',
                            'Operational responsibility for traffic safety, punctuality and customer service',
                        ],
                    }],
                },
                {
                    employer: 'Local Act',
                    logo: '/local-act.jpg',
                    roles: [{
                        role: 'Sales Associate',
                        period: '2014',
                        items: [
                            'Selling men\'s clothing and made-to-measure suits',
                        ],
                    }],
                },
            ],
        },
        education: {
            label: 'Education',
            title: 'Education',
            entries: [
                {
                    institution: 'Malmö University',
                    programme: 'Software Development',
                    degree: 'Bachelor of Science in Computer Science with specialization in Computer Systems Development',
                    credits: '180 ECTS',
                    period: '2021 – 2024',
                    logo: '/mau.png',
                    items: [
                        '[Thesis](https://mau.diva-portal.org/smash/record.jsf?pid=diva2%3A1903916&dswid=-8338) on eco-driving tools for train drivers in collaboration with Swedish Transport Administration (Trafikverket)',
                        'Program board representative for TGSYA21H during semesters 1–6. Conducted course evaluations based on ' +
                        'student feedback together with the course and program coordinators after each completed term.',
                    ],
                },
                {
                    institution: 'Trafikverksskolan',
                    programme: 'Train Driver Education',
                    degree: 'Vocational train driver diploma',
                    credits: '220 YH credits',
                    period: '2015 – 2016',
                    logo: '/trv5.png',
                    items: [
                        {
                            text: 'Vocational internships (work-based learning):', items: [
                                'SJ AB (Malmö)',
                                'Hector Rail (Malmö)',
                                'Transdev Sverige AB – Öresundståg (Malmö)',
                            ]
                        },
                    ],
                },
            ],
        },
        techStack: {
            label: 'Tech Stack',
            title: 'Tech Stack',
        },
        links: {
            label: 'Links',
            title: 'Links',
            items: [
                {
                    label: 'LinkedIn',
                    url: 'https://www.linkedin.com/in/havaeng/',
                    logo: '/linkedin.png',
                    description: 'linkedin.com/in/havaeng',
                },
                {
                    label: 'Medalj.com',
                    url: 'https://www.medalj.com/',
                    logo: '/medalj.png',
                    description: 'Community/wiki for Swedish phaleristics, awards, and medals.',
                },
                {
                    label: 'GitHub',
                    url: 'https://github.com/havaeng',
                    logo: '/github.png',
                    description: 'github.com/havaeng',
                },
                {
                    label: 'Bachelor\'s Thesis',
                    url: 'https://mau.diva-portal.org/smash/record.jsf?pid=diva2%3A1903916&dswid=-9987',
                    logo: '/mau.png',
                    description: 'Eco-driving tools for train drivers — Malmö University, 2024',
                },
            ],
        },
        nonProfit: {
            label: 'Non-profit',
            title: 'Non-profit organisations',
            entries: [
                {
                    organisation: 'Swedish Military Music Society',
                    logo: '/mms.png',
                    roles: [
                        {
                            role: 'Board Member',
                            period: '2016 – 2026',
                            items: [
                                'Webmaster 2025 - 2026',
                                'Medal and award manager 2018 - 2024',
                                'Social media manager 2016 - 2018 '
                            ],
                        },
                    ],
                },
                {
                    organisation: 'BRF Bergsspånet',
                    logo: '/brf.jpg',
                    roles: [
                        {
                            role: 'Board member',
                            period: '2023 – 2025',
                            items: [
                                'Secretary'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Seko Klubb SJ Syd',
                    logo: '/seko.png',
                    roles: [
                        {
                            role: 'Auditor',
                            period: '2021 – 2022',
                            items: [
                                'Auditor',
                            ],
                        },
                        {
                            role: 'Board Member',
                            period: '2019 – 2021',
                            items: [
                                'Treasurer'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'The Home Guard Band of Lund',
                    logo: '/hvmus.png',
                    roles: [
                        {
                            role: 'Treasurer',
                            period: '2019 – 2020',
                            items: [
                                'Treasurer'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Göta Brass Band',
                    logo: '/gota.png',
                    roles: [
                        {
                            role: 'Board Member',
                            period: '2016 - 2017',
                            items: [
                                'Secretary'
                            ],
                        },
                        {
                            role: 'Board Member',
                            period: '2014 – 2016',
                            items: [
                                'Vice Chairman'
                            ],
                        },
                        {
                            role: 'Founder',
                            period: '2014',
                        },
                    ],
                },
                {
                    organisation: 'Royal Swedish Cadet Band',
                    logo: '/muk.png',
                    roles: [
                        {
                            role: 'Board Member',
                            period: '2014 – 2016',
                            items: [
                                'Drum major',
                                'Instructor'
                            ],
                        },
                        {
                            role: 'Alternate Member',
                            period: '2013 – 2014',
                        },
                    ],
                },
                {
                    organisation: 'The Home Guard  Band of Eslöv',
                    logo: '/hvmus.png',
                    roles: [
                        {
                            role: 'Alternate Member',
                            period: '2013 – 2014',
                            items: [
                                'Drum major (deputy)',
                                'Program council'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Sjöbo Youth Orchestra',
                    logo: '/suo.png',
                    roles: [
                        {
                            role: 'Board Member',
                            period: '2006 – 2007',
                            items: [
                                'Youth representative',
                                'My first elected position in any non-profit organization!',
                            ],
                        },
                    ],
                },
            ],
        },
    },
}
