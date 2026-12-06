import gothenburgPoster from '../assets/events/gothenburg_event_andraMaj.png';
import stockholmMarchPoster from '../assets/events/stockholm_event_firstMars.png';
import stockholmAprilPoster from '../assets/events/stockholm_evet_19April.png';

export const chapterEvents = {
  sv: {
    'chapter-west': {
      events: [
        {
          id: 'event-gothenburg-2026-05-02',
          title: 'AFA Event #4: Inspirationsdag Göteborg',
          date: '2 maj 2026',
          location: 'Krokslätts Fabriker, Mölndal',
          paragraphs: [
            'En dag fylld av motivation, karriärutveckling, CV-tips och entreprenörskap. Välkommen till Göteborg!',
            'Nu är det dags för årets fjärde event och den här gången återvänder vi till Göteborg! Under dagen kommer fokus att ligga på inspiration och personlig utveckling, med föreläsningar om karriär, CV-byggande och entreprenörskap inom flera spännande branscher.',
            'Ta med dig någon du vill inspirera. Du får ta med upp till tre gäster. Kom i god tid, då sena ankomster inte garanteras insläpp.',
            'Vi ser verkligen fram emot att komma tillbaka till Göteborg och lära känna fler av er! Start kl. 13:00.',
          ],
          bullets: [
            'Intro och mingel - välkommen och lär känna varandra',
            'Föreläsningar om karriär - bygg, AI, projektledning och fler branscher',
            'Gruppmatchning och idégenerering - samarbete och kreativt tänkande',
            'Middag och mingel med utsikt - avslutning med mat och nätverkande',
          ],
          closing: 'Anmäl dig via Discord. Ange eventuella gäster, upp till tre personer. Sista anmälningsdag: 1 maj 2026.',
          image: {
            src: gothenburgPoster,
            alt: 'Affisch för AFA Väst Inspirationsdag Göteborg den 2 maj 2026',
          },
        },
      ],
    },
    'chapter-stockholm': {
      events: [
        {
          id: 'event-stockholm-2026-04-19',
          title: 'AFA Event #3: Entreprenörskap Acceleration',
          date: '19 april 2026',
          location: 'Kistatornet',
          paragraphs: [
            'Vi tar nästa steg och gör det från toppen. Välkommen till en dag av action på sista våningen i Kistatornet.',
            'Ta gärna med en person som inte har studerat på universitet eller någon med minst fem års erfarenhet inom exempelvis vård, industri, försvar, IT eller juridik.',
          ],
          bullets: [
            'Intro och mingel',
            'Deep dive i AI-applikationer och startups',
            'Gruppmatchning och idégenerering',
            'Pitch-tävling',
            'Middag och mingel med utsikt över Stockholm',
          ],
          closing:
            'Anmäl dig genom att reagera med ✅ och markera din gäst med 1️⃣, 2️⃣ eller 3️⃣.',
          image: {
            src: stockholmAprilPoster,
            alt: 'Affisch för AFA Stockholm Entreprenörskap Acceleration den 19 april 2026',
          },
        },
        {
          id: 'event-stockholm-2026-03-01',
          title: 'Entreprenörskapsdagen',
          date: '1 mars 2026',
          location: 'Luntmakargatan 22, Stockholm',
          paragraphs: [
            'Platserna var begränsade och medlemmar fick informationen före resten av gruppen för att vi skulle kunna planera rätt.',
            'Agenda presenterades på plats.',
            'Det bjöds på snacks och dryck, och gruppen åkte vidare till restaurang runt 17:00 för att hinna till iftar.',
            'Ta med laptop.',
            'Anmäl dig genom att reagera med ✅ så att mängden snacks kan planeras.',
          ],
          image: {
            src: stockholmMarchPoster,
            alt: 'Affisch för AFA Stockholm Entreprenörskapsdagen den 1 mars 2026',
          },
        },
        {
          id: 'event-stockholm-2026-02-08',
          title: 'Entreprenörskap & Karriär',
          date: '8 februari 2026',
          location: 'Norrtullsgatan 2, Stockholm',
          paragraphs: [
            'Fysisk träff i Stockholm för nätverkande, CV-pepp och entreprenörssamtal på djupet.',
            'Agenda: isbrytare, feedback på CV och LinkedIn samt erfarenhetsutbyte.',
            'Det bjöds på snacks och dryck, och senare på kvällen beställdes gemensam mat från en afghansk restaurang.',
            'Ta med laptop eller CV, leende och gott humör.',
            'Anmäl dig genom att reagera med ✅ så att gruppen kan planera rätt.',
          ],
        },
      ],
    },
  },
  en: {
    'chapter-west': {
      events: [
        {
          id: 'event-gothenburg-2026-05-02',
          title: 'AFA Event #4: Inspiration Day Gothenburg',
          date: 'May 2, 2026',
          location: 'Krokslätts Fabriker, Mölndal',
          paragraphs: [
            'A day filled with motivation, career development, CV tips, and entrepreneurship. Welcome to Gothenburg!',
            'It is time for the fourth event of the year and this time we are returning to Gothenburg! The day will focus on inspiration and personal development, with talks on careers, CV building, and entrepreneurship across several exciting industries.',
            'Bring someone you want to inspire. You may bring up to three guests. Please arrive on time, as late arrivals are not guaranteed entry.',
            'We are truly looking forward to returning to Gothenburg and getting to know more of you! Start at 13:00.',
          ],
          bullets: [
            'Intro and mingling - welcome and get to know each other',
            'Career talks - construction, AI, project management and more',
            'Group matching and idea generation - collaboration and creative thinking',
            'Dinner and networking with a view - closing with food and connections',
          ],
          closing: 'Register via Discord. Include any guests, up to three people. Registration deadline: May 1, 2026.',
          image: {
            src: gothenburgPoster,
            alt: 'Poster for the AFA West Inspiration Day Gothenburg on May 2, 2026',
          },
        },
      ],
    },
    'chapter-stockholm': {
      events: [
        {
          id: 'event-stockholm-2026-04-19',
          title: 'AFA Event #3: Entrepreneurship Acceleration',
          date: 'April 19, 2026',
          location: 'Kistatornet',
          paragraphs: [
            'We are taking the next step and doing it from the top. Welcome to a full day of action on the top floor of Kistatornet.',
            'Bring someone who has not studied at university yet, or someone with at least five years of experience in fields such as healthcare, industry, defence, IT, or law.',
          ],
          bullets: [
            'Introduction and mingling',
            'Deep dive into AI applications and startups',
            'Group matching and idea generation',
            'Pitch competition',
            'Dinner and networking with a view over Stockholm',
          ],
          closing: 'Register via Discord.',
          image: {
            src: stockholmAprilPoster,
            alt: 'Poster for the AFA Stockholm Entrepreneurship Acceleration event on April 19, 2026',
          },
        },
        {
          id: 'event-stockholm-2026-03-01',
          title: 'Entrepreneurship Day',
          date: 'March 1, 2026',
          location: 'Luntmakargatan 22, Stockholm',
          paragraphs: [
            'Places were limited, so members received the information before the rest of the group so planning could be done correctly.',
            'The agenda was presented on site.',
            'Snacks and drinks were provided, and the group later continued to a restaurant around 17:00 to arrive in time for iftar.',
            'Bring a laptop.',
            'Register via Discord.',
          ],
          image: {
            src: stockholmMarchPoster,
            alt: 'Poster for the AFA Stockholm Entrepreneurship Day on March 1, 2026',
          },
        },
        {
          id: 'event-stockholm-2026-02-08',
          title: 'Entrepreneurship & Career',
          date: 'February 8, 2026',
          location: 'Norrtullsgatan 2, Stockholm',
          paragraphs: [
            'An in-person event in Stockholm focused on networking, CV support, and deeper entrepreneurship discussions.',
            'Agenda: icebreakers, feedback on CVs and LinkedIn, and shared experience exchange.',
            'Snacks and drinks were provided, and later in the evening the group ordered food together from an Afghan restaurant.',
            'Bring a laptop or CV, a smile, and a good mood.',
            'Register via Discord.',
          ],
        },
      ],
    },
  },
  fa: {
    'chapter-west': {
      events: [
        {
          id: 'event-gothenburg-2026-05-02',
          title: 'رویداد AFA شماره ۴: روز الهام‌بخش گوتنبرگ',
          date: '۲ می ۲۰۲۶',
          location: 'Krokslätts Fabriker, Mölndal',
          paragraphs: [
            'یک روز پر از انگیزه، پیشرفت شغلی، نکات CV و کارآفرینی. به گوتنبرگ خوش آمدید!',
            'زمان چهارمین رویداد سال رسیده است و این بار به گوتنبرگ برمی‌گردیم! تمرکز روز بر الهام‌بخشی و پیشرفت شخصی خواهد بود، با سخنرانی‌هایی درباره شغل، ساختن CV و کارآفرینی در صنایع مختلف هیجان‌انگیز.',
            'کسی را که می‌خواهید الهام ببخشید با خود بیاورید. می‌توانید تا سه مهمان همراه داشته باشید. لطفاً به موقع برسید، زیرا ورود دیرهنگام تضمین نمی‌شود.',
            'ما واقعاً مشتاق بازگشت به گوتنبرگ و آشنایی بیشتر با شما هستیم! شروع ساعت ۱۳:۰۰.',
          ],
          bullets: [
            'معرفی و آشنایی - خوش‌آمدگویی و شناختن یکدیگر',
            'سخنرانی‌های شغلی - ساختمان، هوش مصنوعی، مدیریت پروژه و بیشتر',
            'تطبیق گروهی و تولید ایده - همکاری و تفکر خلاق',
            'شام و شبکه‌سازی با منظره - پایان با غذا و ارتباطات',
          ],
          closing: 'از طریق Discord ثبت‌نام کنید. مهمانان خود را مشخص کنید، تا سه نفر. آخرین مهلت ثبت‌نام: ۱ می ۲۰۲۶.',
          image: {
            src: gothenburgPoster,
            alt: 'پوستر روز الهام‌بخش AFA غرب در گوتنبرگ، ۲ می ۲۰۲۶',
          },
        },
      ],
    },
    'chapter-stockholm': {
      events: [
        {
          id: 'event-stockholm-2026-04-19',
          title: 'رویداد AFA شماره ۳: شتاب‌دهی در کارآفرینی',
          date: '۱۹ اپریل ۲۰۲۶',
          location: 'Kistatornet',
          paragraphs: [
            'ما قدم بعدی را برمی‌داریم و از بالا انجام می‌دهیم. به یک روز پر از فعالیت در طبقه آخر Kistatornet خوش آمدید.',
            'کسی را بیاورید که هنوز در دانشگاه تحصیل نکرده است، یا کسی با حداقل پنج سال تجربه در زمینه‌هایی مانند بهداشت، صنعت، دفاع، فناوری اطلاعات یا حقوق.',
          ],
          bullets: [
            'معرفی و آشنایی',
            'بررسی عمیق برنامه‌های هوش مصنوعی و استارتاپ‌ها',
            'تطبیق گروهی و تولید ایده',
            'مسابقه ارائه ایده',
            'شام و شبکه‌سازی با منظره‌ای از استکهلم',
          ],
          closing: 'از طریق Discord ثبت‌نام کنید.',
          image: {
            src: stockholmAprilPoster,
            alt: 'پوستر رویداد شتاب‌دهی در کارآفرینی AFA استکهلم در ۱۹ اپریل ۲۰۲۶',
          },
        },
        {
          id: 'event-stockholm-2026-03-01',
          title: 'روز کارآفرینی',
          date: '۱ مارس ۲۰۲۶',
          location: 'Luntmakargatan 22, Stockholm',
          paragraphs: [
            'ظرفیت محدود بود، بنابراین اعضا قبل از بقیه گروه اطلاعات را دریافت کردند تا برنامه‌ریزی درست انجام شود.',
            'برنامه در محل ارائه شد.',
            'تنقلات و نوشیدنی ارائه شد و گروه بعداً حدود ساعت ۱۷:۰۰ به رستوران رفت تا به موقع برای افطار برسد.',
            'لپ‌تاپ همراه بیاورید.',
            'از طریق Discord ثبت‌نام کنید.',
          ],
          image: {
            src: stockholmMarchPoster,
            alt: 'پوستر روز کارآفرینی AFA استکهلم در ۱ مارس ۲۰۲۶',
          },
        },
        {
          id: 'event-stockholm-2026-02-08',
          title: 'کارآفرینی و اشتغال‌زایی',
          date: '۸ فبروری ۲۰۲۶',
          location: 'Norrtullsgatan 2, Stockholm',
          paragraphs: [
            'یک رویداد حضوری در استکهلم با تمرکز بر شبکه‌سازی، حمایت CV و بحث‌های عمیق‌تر کارآفرینی.',
            'برنامه: یخ‌شکنی، بازخورد در مورد CV و LinkedIn، و تبادل تجربه.',
            'تنقلات و نوشیدنی ارائه شد و بعداً در شب گروه با هم از یک رستوران افغانستانی غذا سفارش دادند.',
            'لپ‌تاپ یا CV، لبخند و روحیه خوب همراه بیاورید.',
            'از طریق Discord ثبت‌نام کنید.',
          ],
        },
      ],
    },
  },
};
