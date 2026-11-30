import type {TranslationDictionary} from './index'
import skhvLogo from '../assets/skhv.jpeg'
import militaryMusicLogo from '../assets/fomus.webp'
import dragoonBandLogo from '../assets/ldk.jpeg'

export const sv: TranslationDictionary = {
    appTitle: 'Anthon Haväng',
    languageLabel: 'Språk',
    sections: {
        about: {
            label: 'Om mig',
            title: 'Om mig',
            bio: 'Tidigare lokförare och sedermera systemutvecklare. Arbetar för närvarande som software engineer (backend) på SJ AB. Kör fortfarande tåg då och då. Född 1994, verksam i Stockholm. \n' +
                '\n' +
                'Jag har ett djupt och starkt intresse för klassisk musik och tillbringar en stor del av min fritid med klassisk musik som eufonist och trombonist.\n' +
                '\n' +
                'Ställföreträdande chef för Hemvärnets Musikkår Stockholm.\n' +
                '\n' +
                'Jag har alltid haft ett intresse för ideellt arbete, och sedan 2026 befinner jag mig – för första gången sedan 2012 – i en situation helt utan engagemang i någon ideell organisation. Jag har haft roller som sekreterare, kassör och vice ordförande – mestadels i musikrelaterade föreningar som blåsorkestrar och brassband, men även en BRF.',
            portraitAlt: 'Porträttfoto',
            contactLabel: 'Hör av dig på LinkedIn',
        },
        career: {
            label: 'Erfarenhet',
            title: 'Arbetslivserfarenhet',
            entries: [
                {
                    employer: 'SJ AB',
                    logo: '/sj2.png',
                    roles: [
                        {
                            role: 'Software Engineer',
                            period: 'Juni 2024 – nuvarande',
                            current: true,
                            items: [
                                'Backendutveckling, främst i Kotlin (server-side), men även Java',
                                'Produktutveckling och förvaltning av SJ:s digitala ombordverktyg för produktionspersonal (Team Monsoon)',
                                'Scrum Master (2025–2026) med ansvar för att coacha teamet i ceremonier, kravhantering och team-processer',
                                'CI/CD-arbete och förvaltning av cloud-infra genom IaC (Terraform) i Azure-miljö',
                                'Agilt arbete och leverans i större organisationer',
                                'Ambassadör (en av 20 på hela SJ AB) inom "Framtidståget", ett initiativ för vidareutveckling av SJ AB:s företagskultur',
                            ],
                        },
                        {
                            role: 'Lokförare (deltid)',
                            period: '2021 – nuvarande',
                            current: true,
                            items: [
                                'Tjänstgöring en (1) gång i månaden för att upprätthålla lokförarlicens/kompetens',
                            ],
                        },
                        {
                            role: 'Software Engineer (praktik)',
                            period: 'Sept. 2022 – Jan. 2023',
                            items: [
                                'Praktik under 4 månader i Team Monsoon som del av kandidatprogram',
                                'Bidrog starkt till effektiv onboarding vid efterföljande anställning (2024)',
                            ],
                        },
                        {
                            role: 'Lokförare (heltid)',
                            period: 'Aug. 2018 – 2021',
                            items: [
                                'Framförande av X2 och X55, stationerad först i Malmö och sedan Stockholm',
                                'Trafik i nästan hela Sverige samt till Danmark (Köpenhamn, Kastrup m.fl.)',
                                'Operativt ansvar för trafiksäkerhet, punktlighet och kundbemötande',
                            ],
                        },
                    ],
                },
                {
                    employer: 'Försvarsmakten',
                    logo: '/fm.png',
                    roles: [
                        {
                            role: 'Ställföreträdande chef',
                            logo: skhvLogo,
                            period: 'Jan. 2026 – nuvarande',
                            current: true,
                            items: [
                                'Ställföreträdande chef (fänrik, hemvärnsbefäl) för musikkåren vid 29. hemvärnsbataljonen, Södertörnsgruppen, Militärregion Mitt - \"Hemvärnets musikkår Stockholm\"',
                                'Musikkåren är ett krigsförband som i normalläge, vid säkerhetspolitisk kris och under väpnat angrepp understödjer andra förbands själavårds- och personalvårdsfunktioner samt medverkar vid förbandsceremonier, högtidligheter, statsceremonier och högvakt vid Kungl. Slottet i Stockholm',
                                'Personalansvar för anställda i förbandet',
                                'Planering, samordning och genomförande av repetitioner och musikinsatser',
                                'Verksamhetsplanering, budgetunderlag och resursprioritering',
                                'Stöd till chef i strategiska beslut och utveckling av musikkårens långsiktiga verksamhet',
                                'Tjänstgöring 10 dygn per år, fördelat på repetitioner, övningar, utbildningar och musikinsatser',
                            ],
                        },
                        {
                            role: 'Militärmusiker (vikariat)',
                            logo: militaryMusicLogo,
                            items: [
                                {text: 'Livgardets dragonmusikkår', logo: dragoonBandLogo},
                            ],
                        },
                        {
                            role: 'Hemvärnsmusiker',
                            logo: skhvLogo,
                            period: '2011 – 2026',
                            items: [
                                {
                                    text: 'Instrument',
                                    items: ['Trombon', 'Eufonium', 'Lyra'],
                                },
                                'Tjänstgöring 8 dygn per år, fördelat på repetitioner, övningar och musikinsatser',
                                {
                                    text: 'Inskriven',
                                    items: [
                                        {text: 'Hemvärnets musikkår Stockholm', period: '2025–nuvarande'},
                                        {text: 'Hemvärnets musikkår Blekinge', period: '2016–2017'},
                                        {text: 'Hemvärnets musikkår Lund', period: ['2015–2016', '2017–2025']},
                                        {text: 'Hemvärnets musikkår Göteborg', period: '2014–2015'},
                                        {text: 'Hemvärnets musikkår Eslöv', period: '2011–2014'},
                                    ],
                                },
                                {
                                    text: 'Vikarie',
                                    items: [
                                        'Hemvärnets musikkår Borås',
                                        'Hemvärnets musikkår Halland',
                                        'Hemvärnets musikkår Helsingborg',
                                        'Hemvärnets musikkår Jönköping/Huskvarna',
                                        'Hemvärnets musikkår Kristianstad',
                                        'Hemvärnets musikkår Militärregion Väst',
                                        'Hemvärnets musikkår Ystad',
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
                        role: 'Lokförare',
                        period: 'Juni 2016 – Aug. 2018',
                        items: [
                            'Framförande av X31 inom Öresundstågstrafiken',
                            'Körde samtliga sträckor, inklusive Danmark (Köpenhamn, Helsingör m.fl.)',
                            'Operativt ansvar för trafiksäkerhet, punktlighet och kundbemötande',
                        ],
                    }],
                },
                {
                    employer: 'Local Act',
                    logo: '/local-act.jpg',
                    roles: [{
                        role: 'Säljare',
                        period: '2014',
                        items: [
                            'Försäljning av herrkläder samt made to measure-kostymer i butik på Nova Lund, Lund.',
                        ],
                    }],
                },
            ],
        },
        education: {
            label: 'Utbildning',
            title: 'Utbildning',
            entries: [
                {
                    institution: 'Malmö universitet',
                    programme: 'Systemutvecklare',
                    degree: 'Kandidatexamen i Datavetenskap med inriktning mot systemutveckling',
                    credits: '180 hp',
                    period: '2021 – 2024',
                    logo: '/mau.png',
                    items: [
                        '[Uppsatsarbete](https://mau.diva-portal.org/smash/record.jsf?pid=diva2%3A1903916&dswid=-8338) inom eco-driving för lokförare i samarbete med Trafikverket',
                        'Programrådsrepresentant för TGSYA21H under termin 1 - 6. Kursutvärdering tillsammans med kurs- och ' +
                        'programansvarig efter varje avslutad termin.',
                    ],
                },
                {
                    institution: 'Trafikverksskolan',
                    programme: 'Lokförarutbildning',
                    degree: 'Yrkeshögskoleexamen inriktning Lokförare',
                    credits: '220 YH-poäng',
                    period: '2015 – 2016',
                    logo: '/trv5.png',
                    items: [
                        {
                            text: 'LIA-praktik (lärande i arbete):', items: [
                                'SJ AB, 5 veckor, Malmö',
                                'Hector Rail, 10 veckor, Malmö - varav två veckor av bangårdspraktik i Hallsberg',
                                'Transdev Sverige AB (Öresundståg), 5 veckor, Malmö',
                            ]
                        },
                    ],
                },
            ],
        },
        techStack: {
            label: 'Teknikstack',
            title: 'Teknikstack',
        },
        links: {
            label: 'Länkar',
            title: 'Länkar',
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
                    description: 'Community/wiki för faleristik, utmärkelser och medaljer.',
                },
                {
                    label: 'GitHub',
                    url: 'https://github.com/havaeng',
                    logo: '/github.png',
                    description: 'github.com/havaeng',
                },
                {
                    label: 'Kandidatuppsats',
                    url: 'https://mau.diva-portal.org/smash/record.jsf?pid=diva2%3A1903916&dswid=-9987',
                    logo: '/mau.png',
                    description: 'Eco-driving-verktyg för lokförare — Malmö universitet, 2024',
                },
            ],
        },
        nonProfit: {
            label: 'Ideellt arbete',
            title: 'Förtroendeuppdrag',
            entries: [
                {
                    organisation: 'Militärmusiksamfundet',
                    logo: '/mms.png',
                    roles: [
                        {
                            role: 'Ledamot',
                            period: '2016 – 2026',
                            items: [
                                'Webbansvarig 2025 - 2026',
                                'Medalj- och utmärkelseansvarig 2018 - 2024',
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
                            role: 'Ledamot',
                            period: '2023 – 2025',
                            items: [
                                'Sekreterare'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Seko Klubb SJ Syd',
                    logo: '/seko.png',
                    roles: [
                        {
                            role: 'Revisor',
                            period: '2021 – 2022',
                            items: [
                                'Revisor',
                            ],
                        },
                        {
                            role: 'Ledamot',
                            period: '2019 – 2021',
                            items: [
                                'Kassör'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Hemvärnets musikkår Lund',
                    logo: '/hvmus.png',
                    roles: [
                        {
                            role: 'Ledamot',
                            period: '2019 – 2020',
                            items: [
                                'Kassör'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Göta Brass Band',
                    logo: '/gota.png',
                    roles: [
                        {
                            role: 'Ledamot',
                            period: '2016 - 2017',
                            items: [
                                'Sekreterare'
                            ],
                        },
                        {
                            role: 'Vice ordförande',
                            period: '2014 – 2016',
                            items: [
                                'Vice ordförande'
                            ],
                        },
                        {
                            role: 'Grundare',
                            period: '2014',
                        },
                    ],
                },
                {
                    organisation: 'Marinens ungdomsmusikkår',
                    logo: '/muk.png',
                    roles: [
                        {
                            role: 'Ledamot',
                            period: '2014 – 2016',
                            items: [
                                'Flaggtrumslagare',
                                'Instruktör'
                            ],
                        },
                        {
                            role: 'Suppleant',
                            period: '2013 – 2014',
                        },
                    ],
                },
                {
                    organisation: 'Hemvärnets musikkår Eslöv',
                    logo: '/hvmus.png',
                    roles: [
                        {
                            role: 'Suppleant',
                            period: '2013 – 2014',
                            items: [
                                'Hemvärnstrumslagare (vik)',
                                'Programråd'
                            ],
                        },
                    ],
                },
                {
                    organisation: 'Sjöbo ungdomsorkester',
                    logo: '/suo.png',
                    roles: [
                        {
                            role: 'Ledamot',
                            period: '2006 – 2007',
                            items: [
                                'Ungdomsrepresentant',
                                'Mitt första förtroendeuppdrag!',
                            ],
                        },
                    ],
                },
            ],
        },
    },
}
