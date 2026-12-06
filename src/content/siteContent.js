import { chapterEvents } from './chapterEvents';
import eventApril19Image1 from '../assets/IMG_20260419_232456_132.jpg';
import eventApril19Image2 from '../assets/IMG_20260419_232456_1321.jpg';

function withChapterEvents(language, items) {
  return items.map((item) => ({
    ...item,
    ...(chapterEvents[language][item.id] ?? {}),
  }));
}

export const siteContent = {
  sv: {
    navigation: {
      about: 'Om oss',
      chapters: 'Lokalavdelningar',
      purpose: 'Syfte & mål',
      policy: 'Regler & policy',
      news: 'Nyheter',
      contact: 'Kontakta oss',
      support: 'Stöd oss',
      engage: 'Engagera dig',
    },
    navigationHints: {
      about: 'vilka vi är',
      purpose: 'tio mål',
      policy: 'våra regler',
      chapters: 'fyra regioner',
      support: 'bidra ekonomiskt',
      engage: 'bli aktiv',
      news: 'senaste nytt',
      contact: 'nå oss',
    },
    navigationGroups: {
      'who-we-are': 'Vem vi är',
      'get-involved': 'Engagera dig',
      'follow': 'Följ oss',
    },
    header: {
      brandName: 'AFA',
      utilityLinks: [
        { label: 'Stöd oss', target: 'support' },
        { label: 'Kontakt', target: 'contact' },
      ],
      languageToggle: 'EN',
      languageToggleAria: 'Byt till engelska',
      themeToggleAria: 'Byt tema',
      themeLabels: {
        dark: 'Light',
        light: 'Dark',
      },
      themeOptions: {
        light: 'Ljus',
        dark: 'Mörk',
      },
      menuButtonLabel: 'Meny',
      menuButtonAria: 'Öppna sektionsmenyn',
      menuTitle: 'Navigera',
    },
    hero: {
      eyebrow: '',
      title: 'AFA',
      subtitle: 'Akademiker från Afghanistan',
      tagline: 'Connecting Minds, Empowering Futures.',
      lead:
        'AFA samlar svenska akademiker med rötter i Afghanistan i ett professionellt nätverk för kunskapsutbyte, yrkesmässig utveckling och långsiktig gemenskap.',
      body: '',
      primaryAction: {
        label: 'Läs om AFA',
        target: 'about',
      },
      secondaryAction: {
        label: 'Se våra mål',
        target: 'purpose',
      },
      socialLabel: 'Sociala medier',
      socialPrompt: 'Följ och anslut till oss på sociala medier',
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      meetingLabel: 'Möten',
      meetingInfo: 'Torsdagar kl. 19:00, varannan vecka.',
    },
    sidebar: {
      eyebrow: 'Regional närvaro',
      title: 'AFA:s lokalavdelningar',
      text: '',
      chapters: [
        { label: 'AFA Stockholm', target: 'chapter-stockholm', accent: 'ocean' },
        { label: 'AFA Västra Götaland', target: 'chapter-west', accent: 'violet' },
        { label: 'AFA Skåne', target: 'chapter-south', accent: 'sun' },
        { label: 'AFA Norrland', target: 'chapter-norrland', accent: 'frost' },
      ],
    },
    news: {
      id: 'news',
      eyebrow: '',
      title: 'Nyheter',
      intro: '',
      items: [
        {
          date: '19 april 2026',
          title: 'Tack för en fantastisk dag!',
          text: 'Vi är djupt tacksamma för alla er som var med och bidrog till att göra dagen så speciell.',
          images: [
            { src: eventApril19Image1, alt: 'Bilder från AFA-evenemang 19 april 2026' },
            { src: eventApril19Image2, alt: 'Bilder från AFA-evenemang 19 april 2026' },
          ],
          body: [
            'Vi vill rikta ett varmt tack till er alla som bidrog till en fantastisk dag! Det är tack vare er närvaro och engagemang som dagen blev så minnesvärd och fylld av glädje.',
          ],
          link: { label: 'Besök vårt Instagram för fler bilder och videos', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        },
        {
          date: '2 maj 2026',
          upcoming: true,
          title: 'AFA Event #4: Inspirationsdag Göteborg',
          text:
            'Nästa stopp är Göteborg: en dag fylld av karriärsamtal, CV-tips och entreprenörskap på Krokslätts Fabriker i Mölndal. Start kl. 13:00. Du får ta med upp till tre gäster. Anmäl dig via Discord senast 1 maj.',
        },
        {
          date: 'Kommande',
          upcoming: true,
          title: 'Seminarier och mentorskap under planering',
          text:
            'Kommande initiativ kommer att presenteras som professionella aktiviteter med fokus på nätverk, karriärstöd och kunskapsdelning.',
        },
      ],
    },
    about: {
      id: 'about',
      eyebrow: 'Om AFA',
      title: 'Akademiker från Afghanistan',
      intro:
        'Akademiker från Afghanistan (AFA) är ett professionellt nätverk som samlar studenter, akademiker, forskare och yrkesverksamma som delar en passion för lärande, utveckling och att göra positiv skillnad.',
      paragraphs: [
        'AFA grundades i Sverige och fungerar som en brygga mellan utbildning, karriär och gemenskap. Vi tror på kraften i kunskapsdelning, samarbete och ömsesidigt stöd.',
        'Här kan du höra om andras karriärvägar och hitta inspiration till rätt yrke för dig.',
        'Oavsett om du är student som utforskar din väg, en forskare som tänjer på gränserna eller yrkesverksam som vill växa är AFA din plattform för att knyta kontakter, inspirera, lära och utvecklas.',
      ],
      highlights: [],
      focusAreasTitle: 'Vad vi gör',
      focusAreas: [
        {
          icon: 'graduation',
          title: 'Professionell utveckling',
          description: 'Workshops, mentorskap och resurser för att hjälpa dig växa i din karriär.',
        },
        {
          icon: 'community',
          title: 'Nätverk & gemenskap',
          description: 'Event och träffar som kopplar samman likasinnade över hela Sverige.',
        },
        {
          icon: 'book',
          title: 'Kunskapsdelning',
          description: 'En plats för att utbyta idéer, forskning och expertis.',
        },
        {
          icon: 'lightbulb',
          title: 'Innovation & ledarskap',
          description: 'Uppmuntrar entreprenörskap, kreativitet och nya initiativ.',
        },
        {
          icon: 'globe',
          title: 'Positiv påverkan',
          description: 'Stödjer utbildning och utveckling både lokalt och globalt.',
        },
      ],
    },
    purpose: {
      id: 'purpose',
      eyebrow: '',
      title: 'Syfte och mål',
      intro:
        'Målen ska presenteras som ett tydligt arbetsprogram, inte som marknadsförande slogans. Nummerordning och god läsbarhet är viktigare än dekorativa boxar.',
      goals: [
        { title: 'Hjälpa akademiker att hitta jobb', description: 'Stötta akademiker i Sverige att hitta eller byta jobb.' },
        { title: 'CV och jobbsökning', description: 'Stötta varandra med CV och jobbsökning.' },
        { title: 'Bygga kompetens', description: 'Bygga kompetens inom gruppen.' },
        { title: 'Marknadsföra gruppen', description: 'Nå ut till andra typer av akademiker, t.ex. sjuksköterskor och yrkeshögskolestudenter.' },
        { title: 'Stötta småföretagare', description: 'Fungera som ett moderbolag som stöttar småföretagare och startups.' },
        { title: 'Hjälpa unga med utbildningsval', description: 'För medlemmar under 20 år kan vi få ekonomiskt stöd via kommunen, t.ex. genom Studiefrämjandet.' },
        { title: 'Stöd till hemlandet', description: 'Exempelvis bidra till skolavgifter eller bygga en skola.' },
        { title: 'Erbjuda kurser', description: 'Kurser inom olika ämnen där medlemmar lär av varandra, t.ex. via YouTube.' },
        { title: 'Skapa nätverk', description: 'Bygga ett nätverk med andra akademiker.' },
        { title: 'Föreläsa för företag', description: 'Det kan vara svårt att "skala upp", men våra berättelser kan inspirera andra och även nästa generation.' },
        { title: 'YouTube-kanal', description: 'Intervjua varandra (t.ex. "Tabaghe 16" för startups), med fokus på olika yrken varje vecka.' },
        { title: 'Startup Hackathon', description: 'Anordna ett hackathon på en helg, en satsning för framtiden.' },
      ],
    },
    chapters: {
      id: 'chapters',
      eyebrow: '',
      title: 'Lokalavdelningar',
      intro: '',
      items: withChapterEvents('sv', [
        {
          id: 'chapter-stockholm',
          label: '',
          title: 'AFA Stockholm',
          accent: 'ocean',
          summary:
            'Fokus på nätverk, seminarier och professionella mötesplatser i Stockholmsregionen.',
        },
        {
          id: 'chapter-west',
          label: '',
          title: 'AFA Västra Götaland',
          accent: 'violet',
          summary:
            'Samlar medlemmar i västra Sverige kring karriärfrågor, lokala initiativ och regional samverkan med Göteborg som centrum.',
        },
        {
          id: 'chapter-south',
          label: '',
          title: 'AFA Skåne',
          accent: 'sun',
          summary:
            'Skapar utrymme för kunskapsutbyte, medlemsaktiviteter och professionella kontakter i södra Sverige.',
        },
        {
          id: 'chapter-norrland',
          label: '',
          title: 'AFA Norrland',
          accent: 'frost',
          summary:
            'Binder samman akademiker i norra Sverige och stärker kontaktytor över större geografiska avstånd.',
        },
      ]),
    },
    policy: {
      id: 'policy',
      eyebrow: '',
      title: 'Regler och policy',
      intro:
        'Policysektionen ska vara enkel att läsa och signalera trygghet, seriositet och professionella ramar för gemenskapen.',
      rules: [
        { title: 'Respekt & hövlighet', description: 'Behandla alla med vänlighet och respekt. Ingen diskriminering, hat eller trakasserier tolereras. Använd ett vårdat språk och undvik förolämpningar.' },
        { title: 'Relevanta inlägg', description: 'Håll diskussionerna akademiska, professionella och konstruktiva. Politik och andra kontroversiella ämnen bör undvikas. Om du delar resurser, se till att de är relevanta och hjälpsamma.' },
        { title: 'Ingen spam eller reklam', description: 'Ingen reklam för personliga projekt eller tjänster utan tillstånd från administratörer. Inga kedjebrev, massutskick eller irrelevanta länkar.' },
        { title: 'Konstruktiva diskussioner', description: 'Uppmuntra varandra och bidra med positiva insikter. Kritik är välkommen om den är konstruktiv och respektfull. Lyssna på andras perspektiv och diskutera på ett moget sätt.' },
        { title: 'Sekretess & trygghet', description: 'Ingen delning av känsliga eller personliga uppgifter. Respektera medlemmarnas anonymitet om de väljer att vara privata.' },
        { title: 'Ingen diskriminering eller splittring', description: 'Nätverket är en gemenskap för alla afghanska studenter och yrkesverksamma, oavsett kön, etnicitet eller bakgrund. Vi respekterar mångfald och arbetar för en inkluderande miljö.' },
        { title: 'Ingen missanvändning av nätverket', description: 'Nätverket är inte en plattform för dejting eller personliga relationer. Ingen olämplig kontakt eller trakasserier av andra medlemmar tolereras. Använd inte nätverket för oseriösa syften eller annat som strider mot dess syfte.' },
      ],
    },
    contact: {
      id: 'contact',
      eyebrow: '',
      title: 'Kontakta oss',
      intro: '',
      channels: [
        { label: 'E-post', hint: 'Skriv till oss', icon: 'email', href: 'mailto:Academicsfromafghanistan@gmail.com' },
        { label: 'Discord', hint: 'Gå med i communityt', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', hint: 'Följ oss', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', hint: 'Koppla upp dig', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
    },
    support: {
      id: 'support',
      eyebrow: '',
      title: 'Stöd oss',
      intro:
        'AFA växer tack vare engagerade människor. Oavsett om du vill dela din expertis, samarbeta med oss eller bidra ekonomiskt, ditt stöd hjälper oss att nå fler.',
      items: [
        { label: 'Ekonomiskt stöd', detail: 'Kommer snart' },
        { label: 'Dela kompetens', detail: 'Kommer snart' },
        { label: 'Samarbeta', detail: 'Kommer snart' },
      ],
    },
    engage: {
      id: 'engage',
      eyebrow: '',
      title: 'Engagera dig',
      intro:
        'Vill du göra skillnad? Gå med som medlem, engagera dig som volontär eller stötta andra genom mentorskap. Tillsammans skapar vi förändring.',
      items: [
        { label: 'Bli medlem', detail: 'Kommer snart' },
        { label: 'Volontär', detail: 'Kommer snart' },
        { label: 'Mentorskap', detail: 'Kommer snart' },
      ],
    },
    footer: {
      title: 'AFA',
      tagline: 'Connecting Minds, Empowering Futures.',
      overviewTitle: 'Om AFA',
      overviewLinks: [
        { label: 'Om oss', target: 'about' },
        { label: 'Syfte & mål', target: 'purpose' },
        { label: 'Lokalavdelningar', target: 'chapters' },
      ],
      participateTitle: 'Delta',
      participateLinks: [
        { label: 'Nyheter', target: 'news' },
        { label: 'Stöd oss', target: 'support' },
        { label: 'Engagera dig', target: 'engage' },
      ],
      contactTitle: 'Kontakt',
      contactDetails: [
        'Academicsfromafghanistan@gmail.com',
      ],
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      copyright: '© 2026 AFA. Alla rättigheter förbehållna.',
    },
  },
  en: {
    navigation: {
      about: 'About Us',
      chapters: 'Local Chapters',
      purpose: 'Purpose & Goals',
      policy: 'Rules & Policy',
      news: 'News',
      contact: 'Contact Us',
      support: 'Support Us',
      engage: 'Get Involved',
    },
    navigationHints: {
      about: 'who we are',
      purpose: 'our 10 goals',
      policy: 'our standards',
      chapters: 'four regions',
      support: 'fund our work',
      engage: 'join us',
      news: 'latest updates',
      contact: 'reach the team',
    },
    navigationGroups: {
      'who-we-are': 'Who We Are',
      'get-involved': 'Get Involved',
      'follow': 'Follow',
    },
    header: {
      brandName: 'AFA',
      utilityLinks: [
        { label: 'Support Us', target: 'support' },
        { label: 'Contact', target: 'contact' },
      ],
      languageToggle: 'SV',
      languageToggleAria: 'Switch to Swedish',
      themeToggleAria: 'Toggle theme',
      themeLabels: {
        dark: 'Light',
        light: 'Dark',
      },
      themeOptions: {
        light: 'Light',
        dark: 'Dark',
      },
      menuButtonLabel: 'Menu',
      menuButtonAria: 'Open section menu',
      menuTitle: '',
    },
    hero: {
      eyebrow: '',
      title: 'AFA',
      subtitle: 'Academics for Afghanistan',
      tagline: 'Connecting Minds, Empowering Futures.',
      lead:
        'AFA brings together academics from Afghanistan in Sweden through a professional network focused on knowledge exchange, career development, and long-term community.',
      body: '',
      primaryAction: {
        label: 'Learn About AFA',
        target: 'about',
      },
      secondaryAction: {
        label: 'See Our Goals',
        target: 'purpose',
      },
      socialLabel: 'Social media',
      socialPrompt: 'Join us on social media',
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      meetingLabel: 'Meetings',
      meetingInfo: 'Thursdays at 19:00, every other week.',
    },
    sidebar: {
      eyebrow: 'Regional presence',
      title: 'AFA Local Chapters',
      text: '',
      chapters: [
        { label: 'AFA Stockholm', target: 'chapter-stockholm', accent: 'ocean' },
        { label: 'AFA Västra Götaland', target: 'chapter-west', accent: 'violet' },
        { label: 'AFA Skåne', target: 'chapter-south', accent: 'sun' },
        { label: 'AFA Norrland', target: 'chapter-norrland', accent: 'frost' },
      ],
    },
    news: {
      id: 'news',
      eyebrow: '',
      title: 'News',
      intro: '',
      items: [
        {
          date: 'April 19, 2026',
          title: 'Thank you for an amazing day!',
          text: 'We are deeply grateful for everyone who was there and helped make the day so special.',
          images: [
            { src: eventApril19Image1, alt: 'Photos from the AFA event on April 19, 2026' },
            { src: eventApril19Image2, alt: 'Photos from the AFA event on April 19, 2026' },
          ],
          body: [
            'We want to extend a warm thank you to all of you who contributed to a fantastic day! It is thanks to your presence and engagement that the day became so memorable and full of joy.',
          ],
          link: { label: 'Visit our Instagram for more photos and videos', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        },
        {
          date: 'May 2, 2026',
          upcoming: true,
          title: 'AFA Event #4: Inspiration Day Gothenburg',
          text:
            'Next stop is Gothenburg: a full day of career talks, CV tips, and entrepreneurship at Krokslätts Fabriker in Mölndal. Doors open at 13:00. You may bring up to three guests. Register via Discord by May 1.',
        },
        {
          date: 'Coming soon',
          upcoming: true,
          title: 'Seminars and mentorship in preparation',
          text:
            'Upcoming initiatives will be presented as professional activities focused on networking, career support, and knowledge sharing.',
        },
      ],
    },
    about: {
      id: 'about',
      eyebrow: 'About AFA',
      title: 'Academics from Afghanistan',
      intro:
        'Academics from Afghanistan (AFA) is a professional network that brings together students, academics, researchers, and professionals who share a passion for learning, growth, and making a positive impact.',
      paragraphs: [
        'Founded in Sweden, AFA serves as a bridge between education, career, and community. We believe in the power of knowledge sharing, collaboration, and mutual support.',
        'Here you can hear about others\' career paths and find inspiration for the right profession for you.',
        'Whether you are a student exploring your path, a researcher pushing boundaries, or a professional looking to grow, AFA is your platform to connect, inspire, learn, and thrive.',
      ],
      highlights: [],
      focusAreasTitle: 'What We Do',
      focusAreas: [
        {
          icon: 'graduation',
          title: 'Professional Development',
          description: 'Workshops, mentorships, and resources to help you grow in your career.',
        },
        {
          icon: 'community',
          title: 'Networking & Community',
          description: 'Events and meetups that connect like-minded individuals across Sweden.',
        },
        {
          icon: 'book',
          title: 'Knowledge Sharing',
          description: 'A space to exchange ideas, research, and expertise.',
        },
        {
          icon: 'lightbulb',
          title: 'Innovation & Leadership',
          description: 'Encouraging entrepreneurship, creativity, and new initiatives.',
        },
        {
          icon: 'globe',
          title: 'Positive Impact',
          description: 'Supporting education and development both locally and globally.',
        },
      ],
    },
    purpose: {
      id: 'purpose',
      eyebrow: '',
      title: 'Purpose and Goals',
      intro:
        'The goals should read like a structured work program rather than promotional slogans. Numbering and readability matter more than decorative boxes.',
      goals: [
        { title: 'Help academics find jobs', description: 'Support academics in Sweden to find or change jobs.' },
        { title: 'CV and job search', description: 'Support each other with CVs and job searching.' },
        { title: 'Build competence', description: 'Build competence within the group.' },
        { title: 'Market the group', description: 'Reach out to other types of academics, e.g. nurses and vocational college students.' },
        { title: 'Support small businesses', description: 'Function as a parent company that supports small business owners and startups.' },
        { title: 'Help young people with education', description: 'For members under 20, we can receive financial support through the municipality, e.g. via Studiefrämjandet.' },
        { title: 'Support the homeland', description: 'For example, contribute to school fees or build a school.' },
        { title: 'Offer courses', description: 'Courses in various subjects where members learn from each other, e.g. via YouTube.' },
        { title: 'Create networks', description: 'Build a network with other academics.' },
        { title: 'Lecture for companies', description: 'It can be difficult to "scale up", but our stories can inspire others and even the next generation.' },
        { title: 'YouTube channel', description: 'Interview each other (e.g. "Tabaghe 16" for startups), focusing on different professions each week.' },
        { title: 'Startup Hackathon', description: 'Organize a hackathon over a weekend, an investment for the future.' },
      ],
    },
    chapters: {
      id: 'chapters',
      eyebrow: '',
      title: 'Local Chapters',
      intro: '',
      items: withChapterEvents('en', [
        {
          id: 'chapter-stockholm',
          label: '',
          title: 'AFA Stockholm',
          accent: 'ocean',
          summary:
            'Focused on networking, seminars, and professional meeting points in the Stockholm region.',
        },
        {
          id: 'chapter-west',
          label: '',
          title: 'AFA Västra Götaland',
          accent: 'violet',
          summary:
            'Brings together members in western Sweden around careers, local initiatives, and regional collaboration, based in Gothenburg.',
        },
        {
          id: 'chapter-south',
          label: '',
          title: 'AFA Skåne',
          accent: 'sun',
          summary:
            'Creates space for knowledge exchange, member activities, and professional contacts in southern Sweden.',
        },
        {
          id: 'chapter-norrland',
          label: '',
          title: 'AFA Norrland',
          accent: 'frost',
          summary:
            'Connects academics in northern Sweden and strengthens collaboration across greater geographic distances.',
        },
      ]),
    },
    policy: {
      id: 'policy',
      eyebrow: '',
      title: 'Rules and Policy',
      intro:
        'The policy section should be easy to read and signal safety, seriousness, and professional expectations for the network.',
      groups: [
        {
          title: 'Respect & courtesy',
          items: [
            'Treat everyone with kindness and respect.',
            'No discrimination, hate, or harassment is tolerated.',
            'Use considerate language and avoid insults.',
          ],
        },
        {
          title: 'Relevant posts',
          items: [
            'Keep discussions academic, professional, and constructive.',
            'Politics and other controversial topics should be avoided.',
            'If you share resources, make sure they are relevant and helpful.',
          ],
        },
        {
          title: 'No spam or advertising',
          items: [
            'No promotion of personal projects or services without permission from administrators.',
            'No chain letters, mass messages, or irrelevant links.',
          ],
        },
        {
          title: 'Constructive discussions',
          items: [
            'Encourage each other and contribute with positive insights.',
            'Criticism is welcome if it is constructive and respectful.',
            'Listen to others\' perspectives and discuss in a mature manner.',
          ],
        },
        {
          title: 'Privacy & safety',
          items: [
            'No sharing of sensitive or personal information.',
            'Respect members\' anonymity if they choose to stay private.',
          ],
        },
        {
          title: 'No discrimination or division',
          items: [
            'The network is a community for all Afghan students and professionals, regardless of gender, ethnicity, or background.',
            'We respect diversity and work towards an inclusive environment.',
          ],
        },
        {
          title: 'No misuse of the network',
          items: [
            'The network is not a platform for dating or personal relationships.',
            'No inappropriate contact or harassment of other members is tolerated.',
            'Do not use the network for inappropriate purposes or anything that conflicts with its mission.',
          ],
        },
      ],
    },
    contact: {
      id: 'contact',
      eyebrow: '',
      title: 'Contact Us',
      intro: '',
      channels: [
        { label: 'Email', hint: 'Write to us', icon: 'email', href: 'mailto:Academicsfromafghanistan@gmail.com' },
        { label: 'Discord', hint: 'Join the community', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', hint: 'Follow us', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', hint: 'Connect with us', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
    },
    support: {
      id: 'support',
      eyebrow: '',
      title: 'Support Us',
      intro:
        'AFA grows thanks to dedicated people. Whether you want to share your expertise, collaborate with us, or contribute financially, your support helps us reach more people.',
      items: [
        { label: 'Financial support', detail: 'Coming soon' },
        { label: 'Share expertise', detail: 'Coming soon' },
        { label: 'Collaborate', detail: 'Coming soon' },
      ],
    },
    engage: {
      id: 'engage',
      eyebrow: '',
      title: 'Get Involved',
      intro:
        'Want to make a difference? Join as a member, get involved as a volunteer, or support others through mentorship. Together we create change.',
      items: [
        { label: 'Become a member', detail: 'Coming soon' },
        { label: 'Volunteer', detail: 'Coming soon' },
        { label: 'Mentorship', detail: 'Coming soon' },
      ],
    },
    footer: {
      title: 'AFA',
      tagline: 'Connecting Minds, Empowering Futures.',
      overviewTitle: 'About AFA',
      overviewLinks: [
        { label: 'About Us', target: 'about' },
        { label: 'Purpose & Goals', target: 'purpose' },
        { label: 'Local Chapters', target: 'chapters' },
      ],
      participateTitle: 'Participate',
      participateLinks: [
        { label: 'News', target: 'news' },
        { label: 'Support Us', target: 'support' },
        { label: 'Get Involved', target: 'engage' },
      ],
      contactTitle: 'Contact',
      contactDetails: [
        'Academicsfromafghanistan@gmail.com',
      ],
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      copyright: '© 2026 AFA. All rights reserved.',
    },
  },
  fa: {
    navigation: {
      about: 'درباره ما',
      chapters: 'شاخه‌های محلی',
      purpose: 'آرمان‌ها و هدف‌ها',
      policy: 'رهنمودها و قوانین شبکه',
      news: 'تازه‌ها و رویدادها',
      contact: 'پیوند با ما',
      support: 'حمایت از ما',
      engage: 'به ما بپیوندید',
    },
    navigationHints: {
      about: 'ما کی هستیم',
      purpose: 'ده هدف',
      policy: 'رهنمودهای ما',
      chapters: 'چهار منطقه',
      support: 'کمک مالی',
      engage: 'عضو شوید',
      news: 'تازه‌ها و رویدادها',
      contact: 'با ما در تماس شوید',
    },
    navigationGroups: {
      'who-we-are': 'ما کی هستیم',
      'get-involved': 'به ما بپیوندید',
      'follow': 'ما را دنبال کنید',
    },
    header: {
      brandName: 'AFA',
      utilityLinks: [
        { label: 'حمایت از ما', target: 'support' },
        { label: 'تماس', target: 'contact' },
      ],
      languageToggle: 'SV',
      languageToggleAria: 'تغییر زبان',
      themeToggleAria: 'تغییر رنگ',
      themeLabels: {
        dark: 'روشن',
        light: 'تاریک',
      },
      themeOptions: {
        light: 'روشن',
        dark: 'تاریک',
      },
      menuButtonLabel: 'فهرست',
      menuButtonAria: 'باز کردن فهرست',
      menuTitle: 'راهنما',
    },
    hero: {
      eyebrow: '',
      title: 'AFA',
      subtitle: 'دانشگاهی‌های افغانستانی',
      tagline: 'پیوند ذهن‌ها، توانمندسازی آینده.',
      lead:
        'AFA دانشگاهی‌های افغانستانی مقیم سویدن را در یک شبکه مسلکی گرد هم می‌آورد و بر تبادل دانش، پیشرفت شغلی و همبستگی درازمدت تمرکز دارد.',
      body: '',
      primaryAction: {
        label: 'درباره AFA بخوانید',
        target: 'about',
      },
      secondaryAction: {
        label: 'اهداف ما را ببینید',
        target: 'purpose',
      },
      socialLabel: 'شبکه‌های اجتماعی',
      socialPrompt: 'ما را در شبکه‌های اجتماعی دنبال کنید',
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      meetingLabel: 'جلسات',
      meetingInfo: 'پنجشنبه‌ها ساعت ۱۹:۰۰، هر دو هفته یکبار.',
    },
    sidebar: {
      eyebrow: 'حضور منطقه‌ای',
      title: 'شاخه‌های محلی AFA',
      text: '',
      chapters: [
        { label: 'AFA استکهلم', target: 'chapter-stockholm', accent: 'ocean' },
        { label: 'AFA Västra Götaland', target: 'chapter-west', accent: 'violet' },
        { label: 'AFA Skåne', target: 'chapter-south', accent: 'sun' },
        { label: 'AFA شمال سویدن', target: 'chapter-norrland', accent: 'frost' },
      ],
    },
    news: {
      id: 'news',
      eyebrow: '',
      title: 'تازه‌ها و رویدادها',
      intro: '',
      items: [
        {
          date: '۱۹ اپریل ۲۰۲۶',
          title: 'سپاس از روز فوق‌العاده!',
          text: 'ما از همه شما که حضور داشتید و این روز را خاص ساختید، سپاسگزاریم.',
          images: [
            { src: eventApril19Image1, alt: 'تصاویر از رویداد AFA در ۱۹ اپریل ۲۰۲۶' },
            { src: eventApril19Image2, alt: 'تصاویر از رویداد AFA در ۱۹ اپریل ۲۰۲۶' },
          ],
          body: [
            'می‌خواهیم از همه شما که در این روز فوق‌العاده سهم گرفتید، تشکر کنیم! به خاطر حضور و مشارکت شماست که این روز به یادماندنی و پر از شادی شد.',
          ],
          link: { label: 'برای تصاویر و ویدیوهای بیشتر Instagram ما را ببینید', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        },
        {
          date: '۲ می ۲۰۲۶',
          upcoming: true,
          title: 'رویداد AFA شماره ۴: روز الهام‌بخش گوتنبرگ',
          text:
            'مقصد بعدی گوتنبرگ است: یک روز کامل با گفتگوهای شغلی، نکات CV و کارآفرینی در Krokslätts Fabriker در Mölndal. ساعت ۱۳:۰۰ آغاز می‌شود. می‌توانید تا سه مهمان همراه بیاورید. تا ۱ می از طریق Discord ثبت‌نام کنید.',
        },
        {
          date: 'به زودی',
          upcoming: true,
          title: 'سمینارها و برنامه‌های راهنمایی در حال برنامه‌ریزی',
          text:
            'برنامه‌های آینده به عنوان فعالیت‌های مسلکی با تمرکز بر شبکه‌سازی، حمایت شغلی و تبادل دانش معرفی خواهند شد.',
        },
      ],
    },
    about: {
      id: 'about',
      eyebrow: 'درباره AFA',
      title: 'دانشگاهی‌های افغانستانی',
      intro:
        'دانشگاهی‌های افغانستانی (AFA) یک شبکه مسلکی است که محصلان، دانشگاهیان، پژوهشگران و متخصصان را که علاقه‌مند به یادگیری، پیشرفت و ایجاد تأثیر مثبت هستند، گرد هم می‌آورد.',
      paragraphs: [
        'AFA در سویدن پایه‌گذاری شده و پلی است میان آموزش، اشتغال و اجتماع. ما به قدرت تبادل دانش، همکاری و حمایت متقابل باور داریم.',
        'اینجا می‌توانید از مسیرهای شغلی دیگران بشنوید و الهام بگیرید برای یافتن شغل مناسب برای خود.',
        'چه دانشجو باشید که مسیر خود را جستجو می‌کنید، چه پژوهشگر که مرزها را می‌شکنید، یا متخصصی که به دنبال رشد هستید، AFA بستر شما برای ارتباط، الهام‌بخشی، یادگیری و پیشرفت است.',
      ],
      highlights: [],
      focusAreasTitle: 'فعالیت‌های ما',
      focusAreas: [
        {
          icon: 'graduation',
          title: 'پیشرفت مسلکی',
          description: 'کارگاه‌ها، راهنمایی و منابع برای کمک به رشد شغلی شما.',
        },
        {
          icon: 'community',
          title: 'شبکه‌سازی و اجتماع',
          description: 'رویدادها و دیدارها که افراد هم‌فکر را در سراسر سویدن به هم پیوند می‌دهد.',
        },
        {
          icon: 'book',
          title: 'تبادل دانش',
          description: 'فضایی برای تبادل ایده‌ها، پژوهش و تخصص.',
        },
        {
          icon: 'lightbulb',
          title: 'نوآوری و رهبری',
          description: 'تشویق کارآفرینی، خلاقیت و ابتکارات نو.',
        },
        {
          icon: 'globe',
          title: 'تأثیر مثبت',
          description: 'حمایت از آموزش و پیشرفت در سطح محلی و جهانی.',
        },
      ],
    },
    purpose: {
      id: 'purpose',
      eyebrow: '',
      title: 'آرمان‌ها و هدف‌ها',
      intro:
        'اهداف باید به عنوان یک برنامه کاری ساختاریافته خوانده شوند، نه شعارهای تبلیغاتی. شماره‌گذاری و خوانایی مهم‌تر از جعبه‌های تزئینی است.',
      goals: [
        { title: 'کمک به یافتن کار', description: 'کمک به دانشگاهیان در سویدن برای یافتن یا تغییر کار.' },
        { title: 'CV و جستجوی کار', description: 'حمایت از یکدیگر در نوشتن CV و جستجوی کار.' },
        { title: 'افزایش توانایی‌ها', description: 'افزایش توانایی‌ها در گروه.' },
        { title: 'شناساندن و معرفی گروه', description: 'رسیدن به انواع دیگر دانشگاهیان، مانند پرستاران و محصلان مسلکی.' },
        { title: 'حمایت از کسب‌وکارهای کوچک', description: 'عمل کردن به عنوان شرکت مادر که از صاحبان کسب‌وکار کوچک و استارتاپ‌ها حمایت می‌کند.' },
        { title: 'کمک به جوانان در انتخاب رشته تحصیلی', description: 'برای اعضای زیر ۲۰ سال، می‌توانیم از طریق شاروالی کمک مالی دریافت کنیم، مثلاً از طریق Studiefrämjandet.' },
        { title: 'حمایت از پروژه‌های ساخت وطن', description: 'مثلاً کمک به هزینه‌های مکتب یا ساختن یک مکتب.' },
        { title: 'ارائه کورس‌های آموزشی', description: 'کورس‌ها در موضوعات مختلف که اعضا از یکدیگر می‌آموزند، مثلاً از طریق YouTube.' },
        { title: 'ساختن و گسترش شبکه', description: 'ساختن و گسترش شبکه با سایر دانشگاهیان.' },
        { title: 'سخنرانی در ادارات و شرکت‌ها', description: 'ممکن است "توسعه دادن" دشوار باشد، اما داستان‌ها و گذشته ما می‌توانند به دیگران و حتی نسل بعدی الهام ببخشند.' },
        { title: 'کانال YouTube', description: 'مصاحبه با یکدیگر (مثلاً "طبقه ۱۶" برای استارتاپ‌ها)، با تمرکز بر مشاغل و پیشه‌های مختلف هر هفته.' },
        { title: 'هکاتون، استارتاپ و کاروبار نوپا', description: 'برگزاری یک هکاتون در یک آخر هفته، سرمایه‌گذاری برای آینده.' },
      ],
    },
    chapters: {
      id: 'chapters',
      eyebrow: '',
      title: 'شاخه‌های محلی',
      intro: '',
      items: withChapterEvents('fa', [
        {
          id: 'chapter-stockholm',
          label: '',
          title: 'AFA استکهلم',
          accent: 'ocean',
          summary:
            'تمرکز بر شبکه‌سازی، سمینارها و نقاط ملاقات مسلکی در منطقه استکهلم.',
        },
        {
          id: 'chapter-west',
          label: '',
          title: 'AFA Västra Götaland',
          accent: 'violet',
          summary:
            'گردآوری اعضا در غرب سویدن در زمینه شغل، ابتکارات محلی و همکاری منطقه‌ای با مرکزیت یوتبوری.',
        },
        {
          id: 'chapter-south',
          label: '',
          title: 'AFA Skåne',
          accent: 'sun',
          summary:
            'ایجاد فضا برای تبادل دانش، فعالیت‌های اعضا و تماس‌های مسلکی در جنوب سویدن.',
        },
        {
          id: 'chapter-norrland',
          label: '',
          title: 'AFA شمال سویدن',
          accent: 'frost',
          summary:
            'پیوند دانشگاهیان در شمال سویدن و تقویت همکاری در فاصله‌های جغرافیایی بزرگ.',
        },
      ]),
    },
    policy: {
      id: 'policy',
      eyebrow: '',
      title: 'رهنمودها و قوانین شبکه',
      intro:
        'بخش رهنمودها باید خوانا باشد و ایمنی، جدیت و چشم‌داشت‌های مسلکی شبکه را نشان دهد.',
      groups: [
        {
          title: 'احترام و ادب',
          items: [
            'با همه با مهربانی و احترام رفتار کنید.',
            'هیچ گونه تبعیض، کینه‌توزی یا آزار پذیرفتنی نیست.',
            'از زبان شایسته کار بگیرید و از ناسزاگویی بپرهیزید.',
          ],
        },
        {
          title: 'پست‌های بجا',
          items: [
            'گفتگوها را اکادمیک، مسلکی و سازنده نگه دارید.',
            'از سیاست و موضوعات جنجال‌برانگیز بپرهیزید.',
            'اگر منبعی به اشتراک می‌گذارید، ببینید که با موضوع پیوند داشته و سودمند باشد.',
          ],
        },
        {
          title: 'بدون هرزنامه و آگهی',
          items: [
            'آگهی پروژه‌ها یا خدمات شخصی بدون اجازهٔ گردانندگان روا نیست.',
            'نامه‌های زنجیره‌ای، پیام‌های انبوه یا پیوندهای بیرون از موضوع پذیرفته نیست.',
          ],
        },
        {
          title: 'گفتگوهای سازنده',
          items: [
            'همدیگر را دلگرم بسازید و با دیدگاه‌های سودمند سهم بگیرید.',
            'انتقاد خوش‌آمد است، اگر سازنده و با ادب باشد.',
            'به دیدگاه‌های دیگران گوش دهید و با پختگی گفتگو کنید.',
          ],
        },
        {
          title: 'حریم خصوصی و ایمنی',
          items: [
            'معلومات حساس یا شخصی را به اشتراک نگذارید.',
            'اگر اعضا می‌خواهند ناشناس بمانند، حریم خصوصی شان را پاس بدارید.',
          ],
        },
        {
          title: 'بدون تبعیض و جدایی‌افگنی',
          items: [
            'شبکه‌ای است برای همهٔ محصلان و کارشناسان افغانستانی، از هر جنسیت، قوم و پیشینه.',
            'ما گوناگونی را ارج می‌گذاریم و برای یک محیط فراگیر کار می‌کنیم.',
          ],
        },
        {
          title: 'کاربرد نادرست از شبکه ممنوع می‌باشد',
          items: [
            'شبکه بستری برای آشنایی یا رابطه‌های شخصی نیست.',
            'هیچ تماس نابجا یا آزار دیگر اعضا پذیرفتنی نیست.',
            'از شبکه برای هدف‌های غیرجدی یا کاری که با آرمان آن ناسازگار است کار نگیرید.',
          ],
        },
      ],
    },
    contact: {
      id: 'contact',
      eyebrow: '',
      title: 'پیوند با ما',
      intro: '',
      channels: [
        { label: 'ایمیل', hint: 'به ما بنویسید', icon: 'email', href: 'mailto:Academicsfromafghanistan@gmail.com' },
        { label: 'Discord', hint: 'به شبکه بپیوندید', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', hint: 'ما را دنبال کنید', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', hint: 'با ما ارتباط برقرار کنید', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
    },
    support: {
      id: 'support',
      eyebrow: '',
      title: 'حمایت از ما',
      intro:
        'AFA به لطف افراد متعهد رشد می‌کند. چه بخواهید تخصص خود را به اشتراک بگذارید، با ما همکاری کنید یا کمک مالی کنید، حمایت شما به ما کمک می‌کند تا به افراد بیشتری دست یابیم.',
      items: [
        { label: 'حمایت مالی', detail: 'به زودی' },
        { label: 'اشتراک تخصص', detail: 'به زودی' },
        { label: 'همکاری', detail: 'به زودی' },
      ],
    },
    engage: {
      id: 'engage',
      eyebrow: '',
      title: 'به ما بپیوندید',
      intro:
        'می‌خواهید کاری ارزشمند انجام دهید؟ عضو شوید، داوطلب شوید یا با رهبری و رهنمایی، پشتیبان دیگران باشید. با هم دگرگونی می‌آوریم.',
      items: [
        { label: 'عضو شوید', detail: 'به زودی' },
        { label: 'داوطلب', detail: 'به زودی' },
        { label: 'راهنمایی', detail: 'به زودی' },
      ],
    },
    footer: {
      title: 'AFA',
      tagline: 'پیوند ذهن‌ها، توانمندسازی آینده.',
      overviewTitle: 'درباره AFA',
      overviewLinks: [
        { label: 'درباره ما', target: 'about' },
        { label: 'آرمان‌ها و هدف‌ها', target: 'purpose' },
        { label: 'شاخه‌های محلی', target: 'chapters' },
      ],
      participateTitle: 'مشارکت',
      participateLinks: [
        { label: 'تازه‌ها و رویدادها', target: 'news' },
        { label: 'حمایت از ما', target: 'support' },
        { label: 'همکاری با ما', target: 'engage' },
      ],
      contactTitle: 'تماس',
      contactDetails: [
        'Academicsfromafghanistan@gmail.com',
      ],
      socialLinks: [
        { label: 'Discord', icon: 'discord', href: 'https://discord.gg/9RSMFK6W' },
        { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/academics_from_afghanistan/' },
        { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/109980083' },
      ],
      copyright: '© ۲۰۲۶ AFA. تمام حقوق محفوظ است.',
    },
  },
};
