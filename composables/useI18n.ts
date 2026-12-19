export type Locale = 'ru' | 'ua' | 'en'

type Dict = Record<string, any>

const messages: Record<Locale, Dict> = {
  ru: {
    nav: {
      services: 'Услуги',
      work: 'Проекты',
      process: 'Процесс',
      about: 'О нас',
      contact: 'Контакты',
      cta: 'Обсудить проект',
      menuOpen: 'Открыть меню',
      home: 'Twist — на главную'
    },
    hero: {
      eyebrow: 'Digital-агентство разработки',
      line1: 'ПРОДУКТЫ,',
      line2: 'КОТОРЫЕ',
      line3: 'ЗАКРУЧИВАЮТ',
      line3b: 'БИЗНЕС.',
      lead: 'Twist разрабатывает сайты, Telegram-ботов, CRM и кастомные системы. Не просто пишем код — проектируем решения, которые экономят время, приводят клиентов и дают бизнесу рычаг роста.',
      cta: 'Обсудить задачу',
      cta2: 'Смотреть кейсы',
      stat1Value: '50+',
      stat1Label: 'запущенных проектов',
      stat2Value: '4',
      stat2Label: 'направления экспертизы',
      stat3Value: '24/7',
      stat3Label: 'на связи с клиентом',
      scroll: 'Скролл',
      note: 'Сайты • Боты • CRM • Автоматизация'
    },
    marquee: ['ВЕБ-РАЗРАБОТКА', 'TELEGRAM-БОТЫ', 'CRM-СИСТЕМЫ', 'АВТОМАТИЗАЦИЯ', 'UX/UI ДИЗАЙН', 'ТЕХПОДДЕРЖКА'],
    services: {
      eyebrow: 'Что мы делаем',
      title1: 'НЕ ПРОСТО ДЕЛАЕМ',
      title2: 'САЙТЫ И БОТОВ',
      lead: 'Мы берём бизнес-задачу и превращаем её в рабочий цифровой инструмент. От прототипа и дизайна до запуска, интеграций и поддержки.',
      items: [
        {
          title: 'Сайты и веб-сервисы',
          description: 'Лендинги, корпоративные сайты и веб-приложения с характером. Быстрые, адаптивные, заточенные под конверсию и доверие.',
          tags: ['Landing', 'Корпоративный сайт', 'Web-app']
        },
        {
          title: 'Telegram-боты',
          description: 'Боты, которые продают, консультируют, принимают заявки и снимают рутину с команды. Подключаем оплату, CRM и любые нужные сервисы.',
          tags: ['Продажи', 'Поддержка', 'Интеграции']
        },
        {
          title: 'CRM и автоматизация',
          description: 'Настраиваем CRM под реальные процессы: воронки, заявки, статусы, уведомления и аналитика. Меньше хаоса — больше контроля.',
          tags: ['Воронки', 'Аналитика', 'Процессы']
        },
        {
          title: 'Кастомная разработка',
          description: 'Когда шаблон не подходит — проектируем решение с нуля. MVP, внутренние панели, интеграции, нестандартная логика под ваш бизнес.',
          tags: ['MVP', 'Под ключ', 'Интеграции']
        }
      ]
    },
    work: {
      eyebrow: 'Избранные проекты',
      title1: 'КЕЙСЫ,',
      title2: 'А НЕ ПРОСТО КАРТИНКИ',
      lead: 'Каждый проект — это задача бизнеса, которую мы упаковали в понятный и рабочий продукт. Вот несколько направлений, с которыми мы работаем.',
      ctaLabel: 'Хотите такой же результат для своего бизнеса?',
      cta: 'Обсудить ваш проект',
      items: [
        { name: 'NOVA STORE', category: 'E-commerce', type: 'Web', description: 'Интернет-магазин для бренда одежды: каталог, корзина, мобильный UX и акцент на продажу с первого экрана.' },
        { name: 'PULSE BOT', category: 'Telegram-бот', type: 'Bot', description: 'Бот для салона услуг: запись, напоминания, сбор заявок и автоматическая передача лидов менеджеру.' },
        { name: 'IRON CRM', category: 'CRM-система', type: 'CRM', description: 'CRM для отдела продаж: воронка, статусы сделок, контроль менеджеров и прозрачная аналитика.' },
        { name: 'VOLT APP', category: 'Веб-сервис', type: 'Product', description: 'Сервис бронирования с личным кабинетом, онлайн-оплатой и уведомлениями для клиентов и администраторов.' }
      ]
    },
    process: {
      eyebrow: 'Как мы работаем',
      title1: 'ПРОЦЕСС',
      title2: 'БЕЗ ХАОСА',
      lead: 'Прозрачные этапы, понятная коммуникация и контроль результата. Вы всегда знаете, что уже сделано и что будет дальше.',
      cta: 'Начать с брифа',
      steps: [
        { title: 'Погружаемся в задачу', description: 'Изучаем бизнес, цели и аудиторию. Задаём неудобные, но полезные вопросы, чтобы предложить решение, а не просто «сделать красиво».' },
        { title: 'Проектируем решение', description: 'Продумываем структуру, логику и интерфейс. Согласовываем план, сроки и приоритеты ещё до старта разработки.' },
        { title: 'Разрабатываем и тестируем', description: 'Собираем продукт, подключаем интеграции и проверяем каждый сценарий. Показываем прогресс по этапам, без сюрпризов.' },
        { title: 'Запускаем и усиливаем', description: 'Помогаем с релизом, обучаем команду и остаёмся на связи. Продукт должен работать, а не просто «быть готовым».' }
      ]
    },
    about: {
      eyebrow: 'О студии',
      title1: 'МЫ — ',
      title1b: 'TWIST',
      title2: 'ДЕЛАЕМ СЛОЖНОЕ',
      title3: 'ПРОСТЫМ.',
      p1: 'Twist — агентство разработки, которое помогает бизнесу расти через цифровые инструменты. Мы создаём сайты, Telegram-ботов, CRM и кастомные системы, которые экономят время команды и приносят реальные заявки.',
      p2: 'Нам важно не «сдать проект», а сделать продукт, которым удобно пользоваться и который решает задачу. Поэтому мы говорим прямо, предлагаем честные решения и держим фокус на результате.',
      values: [
        { title: 'Скорость', text: 'Работаем оперативно, без потери качества и здравого смысла.' },
        { title: 'Честность', text: 'Предлагаем то, что реально нужно бизнесу, а не лишнее.' },
        { title: 'Вовлечённость', text: 'Относимся к продукту как к своему и думаем на шаг вперёд.' }
      ],
      badge: 'С 2024',
      note: 'Digital products'
    },
    contact: {
      eyebrow: 'Контакты',
      title1: 'ДАВАЙТЕ',
      title2: 'ЗАКРУТИМ',
      title3: 'ВАШ ПРОЕКТ',
      lead: 'Расскажите о задаче — предложим решение, оценим сроки и подскажем лучший формат работы. Без лишней бюрократии.',
      mailLabel: 'Почта',
      tgLabel: 'Telegram',
      timeLabel: 'Время ответа',
      timeValue: 'Обычно в течение 2–4 часов',
      nameLabel: 'Имя',
      namePlaceholder: 'Как к вам обращаться',
      contactLabel: 'Контакт',
      contactPlaceholder: 'Telegram, телефон или email',
      serviceLabel: 'Что нужно сделать',
      serviceOptions: ['Сайт', 'Telegram-бот', 'CRM', 'Автоматизация', 'Другое'],
      messageLabel: 'О проекте',
      messagePlaceholder: 'Коротко опишите задачу, цели и сроки',
      consent: 'Нажимая кнопку, вы соглашаетесь на обработку данных для связи по проекту.',
      send: 'Отправить заявку',
      sent: 'Заявка готова',
      sentNote: 'Спасибо! Мы подготовили черновик письма в вашем почтовом клиенте. Если он не открылся, напишите нам в Telegram.'
    },
    footer: {
      description: 'Агентство разработки цифровых продуктов. Сайты, боты, CRM и решения под задачи вашего бизнеса.',
      navTitle: 'Навигация',
      contactTitle: 'На связи',
      cta: 'Начать проект',
      rights: 'Все права защищены.',
      made: 'Сделано с характером.'
    }
  },
  ua: {
    nav: {
      services: 'Послуги',
      work: 'Проєкти',
      process: 'Процес',
      about: 'Про нас',
      contact: 'Контакти',
      cta: 'Обговорити проєкт',
      menuOpen: 'Відкрити меню',
      home: 'Twist — на головну'
    },
    hero: {
      eyebrow: 'Digital-агенція розробки',
      line1: 'ПРОДУКТИ,',
      line2: 'ЯКІ',
      line3: 'ЗАКРУЧУЮТЬ',
      line3b: 'БІЗНЕС.',
      lead: 'Twist розробляє сайти, Telegram-ботів, CRM та кастомні системи. Ми не просто пишемо код — проєктуємо рішення, які економлять час, приводять клієнтів і дають бізнесу важіль росту.',
      cta: 'Обговорити задачу',
      cta2: 'Дивитись кейси',
      stat1Value: '50+',
      stat1Label: 'запущених проєктів',
      stat2Value: '4',
      stat2Label: 'напрями експертизи',
      stat3Value: '24/7',
      stat3Label: 'на звʼязку з клієнтом',
      scroll: 'Скрол',
      note: 'Сайти • Боти • CRM • Автоматизація'
    },
    marquee: ['ВЕБ-РОЗРОБКА', 'TELEGRAM-БОТИ', 'CRM-СИСТЕМИ', 'АВТОМАТИЗАЦІЯ', 'UX/UI ДИЗАЙН', 'ТЕХПІДТРИМКА'],
    services: {
      eyebrow: 'Що ми робимо',
      title1: 'НЕ ПРОСТО РОБИМО',
      title2: 'САЙТИ ТА БОТІВ',
      lead: 'Ми беремо бізнес-задачу і перетворюємо її на робочий цифровий інструмент. Від прототипу й дизайну до запуску, інтеграцій та підтримки.',
      items: [
        {
          title: 'Сайти та веб-сервіси',
          description: 'Лендінги, корпоративні сайти й веб-застосунки з характером. Швидкі, адаптивні, заточені під конверсію та довіру.',
          tags: ['Landing', 'Корпоративний сайт', 'Web-app']
        },
        {
          title: 'Telegram-боти',
          description: 'Боти, які продають, консультують, приймають заявки й знімають рутину з команди. Підключаємо оплату, CRM та будь-які потрібні сервіси.',
          tags: ['Продажі', 'Підтримка', 'Інтеграції']
        },
        {
          title: 'CRM та автоматизація',
          description: 'Налаштовуємо CRM під реальні процеси: воронки, заявки, статуси, сповіщення й аналітика. Менше хаосу — більше контролю.',
          tags: ['Воронки', 'Аналітика', 'Процеси']
        },
        {
          title: 'Кастомна розробка',
          description: 'Коли шаблон не підходить — проєктуємо рішення з нуля. MVP, внутрішні панелі, інтеграції, нестандартна логіка під ваш бізнес.',
          tags: ['MVP', 'Під ключ', 'Інтеграції']
        }
      ]
    },
    work: {
      eyebrow: 'Обрані проєкти',
      title1: 'КЕЙСИ,',
      title2: 'А НЕ ПРОСТО КАРТИНКИ',
      lead: 'Кожен проєкт — це бізнес-задача, яку ми упаковуємо в зрозумілий і робочий продукт. Ось кілька напрямів, з якими ми працюємо.',
      ctaLabel: 'Хочете такий самий результат для свого бізнесу?',
      cta: 'Обговорити ваш проєкт',
      items: [
        { name: 'NOVA STORE', category: 'E-commerce', type: 'Web', description: 'Інтернет-магазин для бренду одягу: каталог, кошик, мобільний UX і акцент на продаж з першого екрану.' },
        { name: 'PULSE BOT', category: 'Telegram-бот', type: 'Bot', description: 'Бот для салону послуг: запис, нагадування, збір заявок і автоматична передача лідів менеджеру.' },
        { name: 'IRON CRM', category: 'CRM-система', type: 'CRM', description: 'CRM для відділу продажів: воронка, статуси угод, контроль менеджерів і прозора аналітика.' },
        { name: 'VOLT APP', category: 'Веб-сервіс', type: 'Product', description: 'Сервіс бронювання з особистим кабінетом, онлайн-оплатою та сповіщеннями для клієнтів і адміністраторів.' }
      ]
    },
    process: {
      eyebrow: 'Як ми працюємо',
      title1: 'ПРОЦЕС',
      title2: 'БЕЗ ХАОСУ',
      lead: 'Прозорі етапи, зрозуміла комунікація та контроль результату. Ви завжди знаєте, що вже зроблено і що буде далі.',
      cta: 'Почати з брифу',
      steps: [
        { title: 'Занурюємось у задачу', description: 'Вивчаємо бізнес, цілі та аудиторію. Ставимо незручні, але корисні запитання, щоб запропонувати рішення, а не просто «зробити красиво».' },
        { title: 'Проєктуємо рішення', description: 'Продумуємо структуру, логіку та інтерфейс. Узгоджуємо план, строки й пріоритети ще до старту розробки.' },
        { title: 'Розробляємо й тестуємо', description: 'Збираємо продукт, підключаємо інтеграції та перевіряємо кожен сценарій. Показуємо прогрес по етапах, без сюрпризів.' },
        { title: 'Запускаємо та підсилюємо', description: 'Допомагаємо з релізом, навчаємо команду і залишаємося на звʼязку. Продукт має працювати, а не просто «бути готовим».' }
      ]
    },
    about: {
      eyebrow: 'Про студію',
      title1: 'МИ — ',
      title1b: 'TWIST',
      title2: 'РОБИМО СКЛАДНЕ',
      title3: 'ПРОСТИМ.',
      p1: 'Twist — агенція розробки, яка допомагає бізнесу рости через цифрові інструменти. Ми створюємо сайти, Telegram-ботів, CRM і кастомні системи, які економлять час команди та приносять реальні заявки.',
      p2: 'Нам важливо не «здати проєкт», а зробити продукт, яким зручно користуватися і який вирішує задачу. Тому ми говоримо прямо, пропонуємо чесні рішення і тримаємо фокус на результаті.',
      values: [
        { title: 'Швидкість', text: 'Працюємо оперативно, без втрати якості й здорового глузду.' },
        { title: 'Чесність', text: 'Пропонуємо те, що реально потрібно бізнесу, а не зайве.' },
        { title: 'Залученість', text: 'Ставимось до продукту як до власного і думаємо на крок уперед.' }
      ],
      badge: 'З 2024',
      note: 'Digital products'
    },
    contact: {
      eyebrow: 'Контакти',
      title1: 'ДАВАЙТЕ',
      title2: 'ЗАКРУТИМО',
      title3: 'ВАШ ПРОЄКТ',
      lead: 'Розкажіть про задачу — запропонуємо рішення, оцінимо строки та підкажемо найкращий формат роботи. Без зайвої бюрократії.',
      mailLabel: 'Пошта',
      tgLabel: 'Telegram',
      timeLabel: 'Час відповіді',
      timeValue: 'Зазвичай протягом 2–4 годин',
      nameLabel: 'Імʼя',
      namePlaceholder: 'Як до вас звертатися',
      contactLabel: 'Контакт',
      contactPlaceholder: 'Telegram, телефон або email',
      serviceLabel: 'Що потрібно зробити',
      serviceOptions: ['Сайт', 'Telegram-бот', 'CRM', 'Автоматизація', 'Інше'],
      messageLabel: 'Про проєкт',
      messagePlaceholder: 'Коротко опишіть задачу, цілі та строки',
      consent: 'Натискаючи кнопку, ви погоджуєтесь на обробку даних для звʼязку щодо проєкту.',
      send: 'Надіслати заявку',
      sent: 'Заявку готово',
      sentNote: 'Дякуємо! Ми підготували чернетку листа у вашому поштовому клієнті. Якщо він не відкрився, напишіть нам у Telegram.'
    },
    footer: {
      description: 'Агенція розробки цифрових продуктів. Сайти, боти, CRM та рішення під задачі вашого бізнесу.',
      navTitle: 'Навігація',
      contactTitle: 'На звʼязку',
      cta: 'Почати проєкт',
      rights: 'Всі права захищені.',
      made: 'Зроблено з характером.'
    }
  },
  en: {
    nav: {
      services: 'Services',
      work: 'Work',
      process: 'Process',
      about: 'About',
      contact: 'Contact',
      cta: "Let's talk",
      menuOpen: 'Open menu',
      home: 'Twist — home'
    },
    hero: {
      eyebrow: 'Digital product agency',
      line1: 'PRODUCTS',
      line2: 'THAT',
      line3: 'TWIST YOUR',
      line3b: 'BUSINESS.',
      lead: 'Twist builds websites, Telegram bots, CRMs and custom systems. We don’t just write code — we design solutions that save time, bring in leads and give your business real leverage.',
      cta: 'Discuss your project',
      cta2: 'View cases',
      stat1Value: '50+',
      stat1Label: 'projects launched',
      stat2Value: '4',
      stat2Label: 'core expertise areas',
      stat3Value: '24/7',
      stat3Label: 'in touch with clients',
      scroll: 'Scroll',
      note: 'Websites • Bots • CRM • Automation'
    },
    marquee: ['WEB DEVELOPMENT', 'TELEGRAM BOTS', 'CRM SYSTEMS', 'AUTOMATION', 'UX/UI DESIGN', 'TECH SUPPORT'],
    services: {
      eyebrow: 'What we do',
      title1: 'NOT JUST WEBSITES',
      title2: 'AND BOTS',
      lead: 'We take a business problem and turn it into a working digital tool. From prototype and design to launch, integrations and ongoing support.',
      items: [
        {
          title: 'Websites & web services',
          description: 'Landing pages, corporate websites and web apps with character. Fast, responsive, and built to convert visitors into customers.',
          tags: ['Landing', 'Corporate site', 'Web app']
        },
        {
          title: 'Telegram bots',
          description: 'Bots that sell, support, collect leads and remove routine from your team. We connect payments, CRMs and any services you need.',
          tags: ['Sales', 'Support', 'Integrations']
        },
        {
          title: 'CRM & automation',
          description: 'We set up CRMs around real processes: pipelines, leads, statuses, notifications and analytics. Less chaos — more control.',
          tags: ['Pipelines', 'Analytics', 'Workflows']
        },
        {
          title: 'Custom development',
          description: 'When templates don’t fit, we build from scratch. MVPs, internal dashboards, integrations and non-standard logic tailored to your business.',
          tags: ['MVP', 'Turnkey', 'Integrations']
        }
      ]
    },
    work: {
      eyebrow: 'Selected work',
      title1: 'CASES,',
      title2: 'NOT JUST PRETTY SCREENS',
      lead: 'Every project is a business problem packaged into a clear, working product. Here are a few directions we build for.',
      ctaLabel: 'Want the same result for your business?',
      cta: 'Discuss your project',
      items: [
        { name: 'NOVA STORE', category: 'E-commerce', type: 'Web', description: 'An online store for a clothing brand: catalog, cart, mobile-first UX and a strong sell from the first screen.' },
        { name: 'PULSE BOT', category: 'Telegram bot', type: 'Bot', description: 'A bot for a service business: bookings, reminders, lead capture and automatic handoff to managers.' },
        { name: 'IRON CRM', category: 'CRM system', type: 'CRM', description: 'A sales CRM with pipeline stages, deal statuses, team control and transparent analytics.' },
        { name: 'VOLT APP', category: 'Web service', type: 'Product', description: 'A booking service with personal accounts, online payments and notifications for clients and admins.' }
      ]
    },
    process: {
      eyebrow: 'How we work',
      title1: 'A PROCESS',
      title2: 'WITHOUT CHAOS',
      lead: 'Clear stages, honest communication and measurable outcomes. You always know what’s done and what comes next.',
      cta: 'Start with a brief',
      steps: [
        { title: 'Dive into the task', description: 'We learn your business, goals and audience. We ask the uncomfortable but useful questions to propose a solution, not just “make it pretty”.' },
        { title: 'Design the solution', description: 'We map structure, logic and interface. Plan, timeline and priorities are agreed before development starts.' },
        { title: 'Build and test', description: 'We build the product, connect integrations and test every scenario. Progress is shared in stages — no surprises.' },
        { title: 'Launch and grow', description: 'We help with release, train your team and stay in touch. The product should work, not just “be finished”.' }
      ]
    },
    about: {
      eyebrow: 'About the studio',
      title1: 'WE ARE ',
      title1b: 'TWIST',
      title2: 'WE MAKE COMPLEX',
      title3: 'SIMPLE.',
      p1: 'Twist is a development agency that helps businesses grow through digital tools. We build websites, Telegram bots, CRMs and custom systems that save your team time and bring real leads.',
      p2: 'What matters to us is not “delivering a project”, but making a product that’s easy to use and actually solves the problem. That’s why we speak plainly, offer honest solutions and stay focused on results.',
      values: [
        { title: 'Speed', text: 'We move fast without sacrificing quality or common sense.' },
        { title: 'Honesty', text: 'We suggest what your business actually needs — nothing extra.' },
        { title: 'Ownership', text: 'We treat the product like our own and think one step ahead.' }
      ],
      badge: 'Since 2024',
      note: 'Digital products'
    },
    contact: {
      eyebrow: 'Contact',
      title1: "LET'S",
      title2: 'TWIST',
      title3: 'YOUR PROJECT',
      lead: 'Tell us about your task — we’ll suggest a solution, estimate the timeline and recommend the best format. No unnecessary bureaucracy.',
      mailLabel: 'Email',
      tgLabel: 'Telegram',
      timeLabel: 'Response time',
      timeValue: 'Usually within 2–4 hours',
      nameLabel: 'Name',
      namePlaceholder: 'How should we call you?',
      contactLabel: 'Contact',
      contactPlaceholder: 'Telegram, phone or email',
      serviceLabel: 'What do you need?',
      serviceOptions: ['Website', 'Telegram bot', 'CRM', 'Automation', 'Other'],
      messageLabel: 'About the project',
      messagePlaceholder: 'Briefly describe the task, goals and timeline',
      consent: 'By clicking the button, you agree to data processing so we can contact you about the project.',
      send: 'Send request',
      sent: 'Request ready',
      sentNote: 'Thanks! We prepared a draft email in your mail client. If it didn’t open, message us on Telegram.'
    },
    footer: {
      description: 'A digital product agency. Websites, bots, CRMs and solutions built around your business goals.',
      navTitle: 'Navigation',
      contactTitle: 'Get in touch',
      cta: 'Start a project',
      rights: 'All rights reserved.',
      made: 'Made with character.'
    }
  }
}

export const useI18n = () => {
  const locale = useState<Locale>('locale', () => 'ru')

  const setLocale = (l: Locale) => {
    locale.value = l
    if (process.client) {
      localStorage.setItem('twist-locale', l)
      document.documentElement.lang = l === 'ua' ? 'uk' : l
    }
  }

  const initLocale = () => {
    if (!process.client) return
    const saved = localStorage.getItem('twist-locale') as Locale | null
    if (saved && ['ru', 'ua', 'en'].includes(saved)) {
      locale.value = saved
    } else {
      const n = (navigator.language || '').toLowerCase()
      if (n.startsWith('uk')) locale.value = 'ua'
      else if (n.startsWith('en')) locale.value = 'en'
      else locale.value = 'ru'
    }
    document.documentElement.lang = locale.value === 'ua' ? 'uk' : locale.value
  }

  const t = (path: string): any => {
    const parts = path.split('.')
    let cur: any = messages[locale.value]
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in cur) cur = cur[p]
      else {
        // fallback to ru
        let fb: any = messages.ru
        for (const fp of parts) {
          if (fb && typeof fb === 'object' && fp in fb) fb = fb[fp]
          else return path
        }
        return fb
      }
    }
    return cur
  }

  return { locale, setLocale, initLocale, t }
}
