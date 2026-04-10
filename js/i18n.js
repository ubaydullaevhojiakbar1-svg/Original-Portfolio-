/* ============================================================
   I18N.JS — Internationalization (EN / UZ / RU / DE)
   ============================================================ */

const translations = {
  en: {
    // Nav
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",

    // Hero
    hero_badge: "Available for work",
    hero_greeting: "Hello, I'm",
    hero_role_prefix: "Full Stack",
    hero_desc: "I craft exceptional digital experiences with cutting-edge technology. Passionate about clean code, scalable architecture and stunning UIs.",
    hero_cta_projects: "View Projects",
    hero_cta_contact: "Let's Talk",
    stat_exp: "Years Exp.",
    stat_projects: "Projects",
    stat_clients: "Clients",
    scroll_down: "Scroll",

    // Services
    services_tag: "What I Do",
    services_title: "Specialized in",
    service1_title: "Frontend Dev",
    service1_desc: "Pixel-perfect, responsive interfaces with React, Vue & modern CSS.",
    service2_title: "Backend Dev",
    service2_desc: "Scalable REST APIs and microservices with Node.js, Python & Django.",
    service3_title: "Database & DevOps",
    service3_desc: "PostgreSQL, MongoDB, Redis, Docker, CI/CD pipelines on AWS & GCP.",
    service4_title: "Mobile Apps",
    service4_desc: "Cross-platform mobile applications with React Native & Expo.",

    // CTA
    cta_title: "Ready to build something amazing?",
    cta_btn: "Start a Project",

    // Footer
    footer_copy: "© 2024 Hojiakbar. Crafted with passion.",

    // About
    about_tag: "About Me",
    about_title: "The Developer Behind the Code",
    avatar_badge: "Full Stack Dev",
    about_h2: "Passionate Developer & Creative Problem Solver",
    about_p1: "Hi! I'm Hojiakbar, a Full Stack Developer from Tashkent, Uzbekistan with over 3 years of experience building modern web applications. I specialize in turning complex problems into elegant, user-friendly solutions.",
    about_p2: "My journey in tech started with curiosity about how websites work, and it grew into a passion for crafting exceptional digital products. I love working across the entire stack — from designing beautiful UIs to architecting robust backends.",
    about_p3: "When I'm not coding, I'm contributing to open-source projects, learning new technologies, or experimenting with UI/UX design. I speak Uzbek, Russian, English, and German, which helps me collaborate with teams and clients worldwide.",
    about_cv: "Download CV",
    about_skills_btn: "View Skills",
    exp_tag: "Experience",
    exp_title: "My Journey",
    current: "Current",
    education: "Education",
    job1_title: "Senior Full Stack Developer",
    job1_desc: "Lead development of enterprise-level SaaS platform serving 10k+ users. Architected microservices with Node.js, managed React frontend, deployed on AWS.",
    job2_title: "Full Stack Developer",
    job2_desc: "Built 15+ client websites and web applications. Worked with Django REST Framework, Vue.js, Docker and CI/CD pipelines on GitLab.",
    job3_title: "Junior Frontend Developer",
    job3_desc: "Developed responsive UI components, converted Figma designs to pixel-perfect HTML/CSS, and optimized web performance.",
    edu_title: "B.Sc. Computer Science",
    edu_desc: "Graduated with honors in Computer Science. Focus on software engineering, algorithms, and distributed systems.",
    values_tag: "Philosophy",
    values_title: "What Drives Me",
    val1_title: "Clean Code",
    val1_desc: "I write code as if the next developer is a senior with a grudge — readable, maintainable, and well-documented.",
    val2_title: "Performance First",
    val2_desc: "Speed is a feature. Every millisecond matters, and I obsess over making things fast and efficient.",
    val3_title: "User Centered",
    val3_desc: "Technology exists to serve people. I always keep the end user's experience at the center of every decision.",
    val4_title: "Always Learning",
    val4_desc: "The tech world evolves daily. Staying curious and continuously learning is not optional — it's essential.",

    // Skills
    skills_tag: "Technical Skills",
    skills_title: "My Tech Stack",
    filter_all: "All",
    filter_frontend: "Frontend",
    filter_backend: "Backend",
    filter_devops: "DevOps",
    filter_tools: "Tools",
    expert: "Expert",
    advanced: "Advanced",
    intermediate: "Intermediate",
    tech_tag: "Technology Cloud",

    // Projects
    projects_tag: "My Work",
    projects_title: "Featured Projects",
    projects_sub: "A collection of real-world applications built with modern technologies.",
    filter_web: "Web App",
    filter_mobile: "Mobile",
    filter_api: "API / Backend",
    filter_oss: "Open Source",
    featured: "Featured",
    proj1_title: "SaaS Analytics Dashboard",
    proj1_desc: "Enterprise SaaS platform with real-time analytics, multi-tenant architecture, role-based access, and interactive data visualizations. Serving 10k+ active users.",
    proj2_title: "Fitness Tracker App",
    proj2_desc: "Cross-platform mobile app for tracking workouts, nutrition, and progress. Features AI-powered workout recommendations and social challenges.",
    proj3_title: "RESTful Microservices API",
    proj3_desc: "High-performance microservices API gateway with JWT authentication, rate limiting, caching with Redis and automated API documentation.",
    proj4_title: "Real-time Chat Platform",
    proj4_desc: "Open-source real-time messaging platform with rooms, file sharing, reactions and end-to-end encryption. 500+ GitHub stars.",
    proj5_title: "E-Commerce Platform",
    proj5_desc: "Full-featured online store with product management, Stripe payments, inventory tracking, admin dashboard and automated email notifications.",
    proj6_title: "Dev CLI Toolkit",
    proj6_desc: "Open-source CLI tool for scaffolding full-stack projects with best practices baked in. 1k+ weekly NPM downloads.",
    live_demo: "Live Demo",
    source_code: "Code",
    view_docs: "Docs",
    view_npm: "NPM",
    github_cta_title: "See more on GitHub",
    github_cta_sub: "I regularly contribute to open-source and push new projects.",
    github_btn: "@hojiakbar-dev",

    // Contact
    contact_tag: "Get in Touch",
    contact_title: "Let's Work Together",
    contact_sub: "Have a project in mind? I'd love to hear about it. Let's create something great.",
    contact_info_title: "Say Hello",
    contact_info_desc: "Whether you have a project, a question, or just want to connect — my inbox is always open. I'll get back to you within 24 hours.",
    email_label: "Email",
    location_label: "Location",
    avail_title: "Currently Available",
    avail_sub: "Open to freelance, full-time & contract opportunities",
    form_name: "Your Name",
    form_email: "Email Address",
    form_subject: "Subject",
    form_budget: "Budget Range",
    budget_select: "Select budget...",
    budget_1: "Under $1,000",
    budget_2: "$1,000 – $5,000",
    budget_3: "$5,000 – $15,000",
    budget_4: "$15,000+",
    form_message: "Message",
    form_submit: "Send Message",
    success_title: "Message Sent!",
    success_desc: "Thanks for reaching out. I'll get back to you within 24 hours.",
    send_another: "Send Another",
    timezone_title: "Timezone & Availability",
    work_hours: "Mon – Fri, 9:00 AM – 7:00 PM",
    response_time: "Response within 24h",
    speaks: "Speaks: UZ · RU · EN · DE",

    // Form validation
    err_name_req: "Please enter your name",
    err_name_short: "Name must be at least 2 characters",
    err_email_req: "Please enter your email",
    err_email_invalid: "Please enter a valid email",
    err_subject_req: "Please enter a subject",
    err_message_req: "Please enter your message",
    err_message_short: "Message must be at least 20 characters",
  },

  uz: {
    // Nav
    nav_home: "Bosh sahifa",
    nav_about: "Men haqimda",
    nav_skills: "Ko'nikmalar",
    nav_projects: "Loyihalar",
    nav_contact: "Aloqa",

    // Hero
    hero_badge: "Ish uchun mavjud",
    hero_greeting: "Salom, men",
    hero_role_prefix: "Full Stack",
    hero_desc: "So'nggi texnologiyalar yordamida ajoyib raqamli tajribalar yarataman. Toza kod, kengaytiriladigan arxitektura va chiroyli UI dizayniga ishtiyoqliman.",
    hero_cta_projects: "Loyihalar",
    hero_cta_contact: "Bog'laning",
    stat_exp: "Yil tajriba",
    stat_projects: "Loyihalar",
    stat_clients: "Mijozlar",
    scroll_down: "Aylanmoq",

    // Services
    services_tag: "Nima qilaman",
    services_title: "Mutaxassislik sohalari",
    service1_title: "Frontend Dasturlash",
    service1_desc: "React, Vue va zamonaviy CSS yordamida moslashuvchan interfeyslar.",
    service2_title: "Backend Dasturlash",
    service2_desc: "Node.js, Python va Django yordamida kengaytiriladigan API va mikroservislar.",
    service3_title: "Ma'lumotlar bazasi va DevOps",
    service3_desc: "PostgreSQL, MongoDB, Redis, Docker, AWS va GCP'da CI/CD.",
    service4_title: "Mobil Ilovalar",
    service4_desc: "React Native va Expo yordamida ko'p platformali mobil ilovalar.",

    // CTA
    cta_title: "Ajoyib narsa yaratishga tayyormisiz?",
    cta_btn: "Loyihani boshlash",

    // Footer
    footer_copy: "© 2024 Hojiakbar. Muhabbat bilan yaratilgan.",

    // About
    about_tag: "Men haqimda",
    about_title: "Kod orqasidagi dasturchi",
    avatar_badge: "Full Stack Dasturchi",
    about_h2: "Ishtiyoqli dasturchi va ijodiy muammolarni hal qiluvchi",
    about_p1: "Salom! Men Hojiakbar, Toshkent, O'zbekistondan Full Stack Dasturchi bo'lib, zamonaviy veb ilovalar yaratishda 3 yildan ortiq tajribaga egaman.",
    about_p2: "Veb saytlar qanday ishlashini bilish qiziqishi bilan texnologiyaga bo'lgan yo'lim boshlandi va bu ajoyib raqamli mahsulotlar yaratishga bo'lgan ehtiroslarga aylandi.",
    about_p3: "Dastulash bilan band bo'lmaganimda, ochiq kodli loyihalarga hissa qo'shaman, yangi texnologiyalarni o'rganaman yoki UI/UX dizaynini sinab ko'raman.",
    about_cv: "CV yuklab olish",
    about_skills_btn: "Ko'nikmalar",
    exp_tag: "Tajriba",
    exp_title: "Mening yo'lim",
    current: "Joriy",
    education: "Ta'lim",
    job1_title: "Katta Full Stack Dasturchi",
    job1_desc: "10 000+ foydalanuvchiga xizmat ko'rsatuvchi korporativ SaaS platformasini boshqardim. Node.js microservislari, React frontend va AWS joylashtirishni boshqardim.",
    job2_title: "Full Stack Dasturchi",
    job2_desc: "15+ mijoz veb saytlari va ilovalarini qurdim. Django, Vue.js, Docker va GitLab CI/CD bilan ishladim.",
    job3_title: "Junior Frontend Dasturchi",
    job3_desc: "Moslashuvchan UI komponentlarini ishlab chiqdim, Figma dizaynlarini HTML/CSS ga o'zgartirdim.",
    edu_title: "Kompyuter fanlari bo'yicha bakalavr",
    edu_desc: "Kompyuter fanlaridan faxriy diplom bilan tamomlagan. Dasturiy ta'minot muhandisligi, algoritmlar va taqsimlangan tizimlar.",
    values_tag: "Falsafa",
    values_title: "Meni nima harakatga keltiradi",
    val1_title: "Toza Kod",
    val1_desc: "O'qilishi, qo'llab-quvvatlanishi va yaxshi hujjatlashtirilishi uchun kodni ehtiyotkorlik bilan yozaman.",
    val2_title: "Avval Unumdorlik",
    val2_desc: "Tezlik – bu xususiyat. Har bir millisekund muhim, men narsalarni tez va samarali qilishga intilaman.",
    val3_title: "Foydalanuvchiga yo'naltirilgan",
    val3_desc: "Texnologiya odamlarga xizmat qilish uchun mavjud. Har bir qaror markazida oxirgi foydalanuvchi tajribasini ushlayman.",
    val4_title: "Doimo o'rganish",
    val4_desc: "Texnologiya dunyosi har kuni rivojlanadi. Qiziquvchan bo'lib qolish va doimiy o'rganish majburiydir.",

    // Skills
    skills_tag: "Texnik Ko'nikmalar",
    skills_title: "Texnologiya to'plami",
    filter_all: "Hammasi",
    filter_frontend: "Frontend",
    filter_backend: "Backend",
    filter_devops: "DevOps",
    filter_tools: "Vositalar",
    expert: "Ekspert",
    advanced: "Ilg'or",
    intermediate: "O'rta",
    tech_tag: "Texnologiya buluti",

    // Projects
    projects_tag: "Ishlarim",
    projects_title: "Tanlangan loyihalar",
    projects_sub: "Zamonaviy texnologiyalar yordamida qurilgan real dunyo ilovalar to'plami.",
    filter_web: "Veb Ilova",
    filter_mobile: "Mobil",
    filter_api: "API / Backend",
    filter_oss: "Ochiq kodli",
    featured: "Tanlangan",
    proj1_title: "SaaS Analitika Paneli",
    proj1_desc: "10 000+ foydalanuvchiga xizmat ko'rsatuvchi korporativ SaaS platforma. Real vaqt analitikasi, ko'p ijarachilik arxitekturasi.",
    proj2_title: "Jismoniy Mashqlar Kuzatuvchisi",
    proj2_desc: "Mashqlar, ovqatlanish va rivojlanishni kuzatish uchun ko'p platformali mobil ilova. AI tavsiyanomali.",
    proj3_title: "RESTful Mikroservislar API",
    proj3_desc: "JWT autentifikatsiya, so'rovlar cheklash, Redis keshlash bilan yuqori unumdorli API shlyuzi.",
    proj4_title: "Real Vaqt Chat Platformasi",
    proj4_desc: "Xonalar, fayl ulashish va shifrlash bilan ochiq kodli real vaqt xabar almashish platformasi. 500+ GitHub yulduzi.",
    proj5_title: "Elektron Tijorat Platformasi",
    proj5_desc: "Mahsulot boshqaruvi, Stripe to'lovlari, inventarizatsiya kuzatuvi va admin paneli bilan to'liq onlayn do'kon.",
    proj6_title: "Ishlab Chiqish CLI Vositasi",
    proj6_desc: "Full-stack loyihalar uchun asos yaratish CLI vositasi. Haftasiga 1000+ NPM yuklanish.",
    live_demo: "Jonli Demo",
    source_code: "Kod",
    view_docs: "Hujjatlar",
    view_npm: "NPM",
    github_cta_title: "GitHub'da ko'proq ko'ring",
    github_cta_sub: "Ochiq kodga muntazam hissa qo'shaman va yangi loyihalar chiqaraman.",
    github_btn: "@hojiakbar-dev",

    // Contact
    contact_tag: "Bog'laning",
    contact_title: "Birgalikda ishlaylik",
    contact_sub: "Loyihangiz bormi? Eshitishdan xursand bo'laman. Keling, ajoyib narsa yarataylik.",
    contact_info_title: "Salom ayting",
    contact_info_desc: "Loyiha, savol yoki shunchaki bog'lanishni xohlasangiz — pochtam doim ochiq. 24 soat ichida javob beraman.",
    email_label: "Elektron pochta",
    location_label: "Joylashuv",
    avail_title: "Hozir mavjud",
    avail_sub: "Freelance, to'liq vaqt va shartnoma imkoniyatlariga ochiq",
    form_name: "Ismingiz",
    form_email: "Elektron pochta",
    form_subject: "Mavzu",
    form_budget: "Byudjet hajmi",
    budget_select: "Byudjetni tanlang...",
    budget_1: "$1,000 dan kam",
    budget_2: "$1,000 – $5,000",
    budget_3: "$5,000 – $15,000",
    budget_4: "$15,000+",
    form_message: "Xabar",
    form_submit: "Xabar yuborish",
    success_title: "Xabar yuborildi!",
    success_desc: "Murojaat uchun rahmat. 24 soat ichida javob beraman.",
    send_another: "Yana yuborish",
    timezone_title: "Vaqt mintaqasi va mavjudligi",
    work_hours: "Dush – Juma, 9:00 – 19:00",
    response_time: "24 soat ichida javob",
    speaks: "Tillar: UZ · RU · EN · DE",

    err_name_req: "Iltimos, ismingizni kiriting",
    err_name_short: "Ism kamida 2 ta belgidan iborat bo'lishi kerak",
    err_email_req: "Iltimos, elektron pochtangizni kiriting",
    err_email_invalid: "Iltimos, to'g'ri elektron pochtani kiriting",
    err_subject_req: "Iltimos, mavzu kiriting",
    err_message_req: "Iltimos, xabaringizni kiriting",
    err_message_short: "Xabar kamida 20 ta belgidan iborat bo'lishi kerak",
  },

  ru: {
    // Nav
    nav_home: "Главная",
    nav_about: "Обо мне",
    nav_skills: "Навыки",
    nav_projects: "Проекты",
    nav_contact: "Контакт",

    // Hero
    hero_badge: "Открыт для работы",
    hero_greeting: "Привет, я",
    hero_role_prefix: "Full Stack",
    hero_desc: "Создаю исключительные цифровые продукты с использованием передовых технологий. Увлечён чистым кодом, масштабируемой архитектурой и потрясающим UI.",
    hero_cta_projects: "Проекты",
    hero_cta_contact: "Связаться",
    stat_exp: "Лет опыта",
    stat_projects: "Проекты",
    stat_clients: "Клиенты",
    scroll_down: "Прокрутка",

    // Services
    services_tag: "Что я делаю",
    services_title: "Специализация",
    service1_title: "Frontend-разработка",
    service1_desc: "Идеальные адаптивные интерфейсы с React, Vue и современным CSS.",
    service2_title: "Backend-разработка",
    service2_desc: "Масштабируемые REST API и микросервисы на Node.js, Python и Django.",
    service3_title: "БД и DevOps",
    service3_desc: "PostgreSQL, MongoDB, Redis, Docker, CI/CD пайплайны на AWS и GCP.",
    service4_title: "Мобильные приложения",
    service4_desc: "Кроссплатформенные мобильные приложения с React Native и Expo.",

    // CTA
    cta_title: "Готовы создать что-то удивительное?",
    cta_btn: "Начать проект",

    // Footer
    footer_copy: "© 2024 Hojiakbar. Создано с душой.",

    // About
    about_tag: "Обо мне",
    about_title: "Разработчик за кодом",
    avatar_badge: "Full Stack Разработчик",
    about_h2: "Увлечённый разработчик и творческий решатель задач",
    about_p1: "Привет! Я Хожиакбар, Full Stack разработчик из Ташкента, Узбекистан, с более чем 3-летним опытом создания современных веб-приложений.",
    about_p2: "Мой путь в технологиях начался с любопытства о том, как работают сайты, и вырос в страсть к созданию исключительных цифровых продуктов.",
    about_p3: "Когда я не пишу код, я вношу вклад в open-source проекты, изучаю новые технологии или экспериментирую с UI/UX дизайном.",
    about_cv: "Скачать резюме",
    about_skills_btn: "Навыки",
    exp_tag: "Опыт",
    exp_title: "Мой путь",
    current: "Текущий",
    education: "Образование",
    job1_title: "Senior Full Stack Разработчик",
    job1_desc: "Руководил разработкой корпоративной SaaS-платформы для 10 000+ пользователей. Микросервисы на Node.js, React frontend, деплой на AWS.",
    job2_title: "Full Stack Разработчик",
    job2_desc: "Создал 15+ клиентских сайтов и веб-приложений. Работал с Django, Vue.js, Docker и GitLab CI/CD.",
    job3_title: "Junior Frontend Разработчик",
    job3_desc: "Разрабатывал адаптивные UI-компоненты, конвертировал Figma-макеты в пиксельно-точный HTML/CSS.",
    edu_title: "Бакалавр компьютерных наук",
    edu_desc: "Окончил с отличием. Акцент на программной инженерии, алгоритмах и распределённых системах.",
    values_tag: "Философия",
    values_title: "Что меня движет",
    val1_title: "Чистый Код",
    val1_desc: "Пишу код так, как будто следующий разработчик — строгий сеньор: читаемый и хорошо задокументированный.",
    val2_title: "Производительность прежде всего",
    val2_desc: "Скорость — это фича. Каждая миллисекунда важна, и я одержим тем, чтобы всё работало быстро.",
    val3_title: "Ориентация на пользователя",
    val3_desc: "Технологии существуют для людей. Опыт конечного пользователя всегда в центре каждого решения.",
    val4_title: "Постоянное обучение",
    val4_desc: "Технологический мир развивается ежедневно. Оставаться любопытным и постоянно учиться — не опция, это необходимость.",

    // Skills
    skills_tag: "Технические Навыки",
    skills_title: "Мой технологический стек",
    filter_all: "Все",
    filter_frontend: "Frontend",
    filter_backend: "Backend",
    filter_devops: "DevOps",
    filter_tools: "Инструменты",
    expert: "Эксперт",
    advanced: "Продвинутый",
    intermediate: "Средний",
    tech_tag: "Облако технологий",

    // Projects
    projects_tag: "Мои работы",
    projects_title: "Избранные проекты",
    projects_sub: "Коллекция реальных приложений, созданных с современными технологиями.",
    filter_web: "Веб-приложение",
    filter_mobile: "Мобильные",
    filter_api: "API / Backend",
    filter_oss: "Open Source",
    featured: "Избранное",
    proj1_title: "SaaS Аналитическая Панель",
    proj1_desc: "Корпоративная SaaS-платформа с аналитикой в режиме реального времени, мультитенантной архитектурой. 10 000+ пользователей.",
    proj2_title: "Трекер Фитнеса",
    proj2_desc: "Кроссплатформенное мобильное приложение для отслеживания тренировок, питания и прогресса. AI-рекомендации.",
    proj3_title: "RESTful Микросервисы API",
    proj3_desc: "Высокопроизводительный API-шлюз с JWT-аутентификацией, ограничением запросов, Redis кэшированием.",
    proj4_title: "Платформа чатов в реальном времени",
    proj4_desc: "Open-source платформа обмена сообщениями с комнатами, шифрованием, реакциями. 500+ звёзд на GitHub.",
    proj5_title: "Платформа электронной коммерции",
    proj5_desc: "Полноценный интернет-магазин с управлением товарами, Stripe платежами и панелью администратора.",
    proj6_title: "Dev CLI Инструментарий",
    proj6_desc: "Open-source CLI инструмент для создания шаблонов full-stack проектов. 1000+ загрузок в неделю на NPM.",
    live_demo: "Демо",
    source_code: "Код",
    view_docs: "Документация",
    view_npm: "NPM",
    github_cta_title: "Больше на GitHub",
    github_cta_sub: "Регулярно вношу вклад в open-source и публикую новые проекты.",
    github_btn: "@hojiakbar-dev",

    // Contact
    contact_tag: "Связаться",
    contact_title: "Давайте работать вместе",
    contact_sub: "Есть проект? Буду рад услышать. Создадим что-то отличное вместе.",
    contact_info_title: "Скажите привет",
    contact_info_desc: "Есть проект, вопрос или просто хотите связаться — мой почтовый ящик всегда открыт. Отвечу в течение 24 часов.",
    email_label: "Эл. почта",
    location_label: "Местоположение",
    avail_title: "Сейчас доступен",
    avail_sub: "Открыт для фриланса, полной занятости и контрактов",
    form_name: "Ваше имя",
    form_email: "Адрес эл. почты",
    form_subject: "Тема",
    form_budget: "Бюджет",
    budget_select: "Выберите бюджет...",
    budget_1: "До $1 000",
    budget_2: "$1 000 – $5 000",
    budget_3: "$5 000 – $15 000",
    budget_4: "$15 000+",
    form_message: "Сообщение",
    form_submit: "Отправить сообщение",
    success_title: "Сообщение отправлено!",
    success_desc: "Спасибо за обращение. Отвечу в течение 24 часов.",
    send_another: "Отправить ещё",
    timezone_title: "Часовой пояс и доступность",
    work_hours: "Пн – Пт, 9:00 – 19:00",
    response_time: "Ответ в течение 24 часов",
    speaks: "Языки: UZ · RU · EN · DE",

    err_name_req: "Пожалуйста, введите ваше имя",
    err_name_short: "Имя должно содержать не менее 2 символов",
    err_email_req: "Пожалуйста, введите вашу эл. почту",
    err_email_invalid: "Пожалуйста, введите корректную эл. почту",
    err_subject_req: "Пожалуйста, введите тему",
    err_message_req: "Пожалуйста, введите ваше сообщение",
    err_message_short: "Сообщение должно содержать не менее 20 символов",
  },

  de: {
    // Nav
    nav_home: "Startseite",
    nav_about: "Über mich",
    nav_skills: "Fähigkeiten",
    nav_projects: "Projekte",
    nav_contact: "Kontakt",

    // Hero
    hero_badge: "Verfügbar für Projekte",
    hero_greeting: "Hallo, ich bin",
    hero_role_prefix: "Full Stack",
    hero_desc: "Ich erschaffe außergewöhnliche digitale Erlebnisse mit modernster Technologie. Leidenschaftlich für sauberen Code, skalierbare Architektur und beeindruckende UIs.",
    hero_cta_projects: "Projekte ansehen",
    hero_cta_contact: "Kontakt aufnehmen",
    stat_exp: "Jahre Erfahrung",
    stat_projects: "Projekte",
    stat_clients: "Kunden",
    scroll_down: "Scrollen",

    // Services
    services_tag: "Was ich tue",
    services_title: "Spezialisiert auf",
    service1_title: "Frontend-Entwicklung",
    service1_desc: "Pixelgenaue, responsive Interfaces mit React, Vue und modernem CSS.",
    service2_title: "Backend-Entwicklung",
    service2_desc: "Skalierbare REST APIs und Microservices mit Node.js, Python & Django.",
    service3_title: "Datenbanken & DevOps",
    service3_desc: "PostgreSQL, MongoDB, Redis, Docker, CI/CD-Pipelines auf AWS & GCP.",
    service4_title: "Mobile Apps",
    service4_desc: "Plattformübergreifende mobile Anwendungen mit React Native & Expo.",

    // CTA
    cta_title: "Bereit, etwas Großartiges zu bauen?",
    cta_btn: "Projekt starten",

    // Footer
    footer_copy: "© 2024 Hojiakbar. Mit Leidenschaft entwickelt.",

    // About
    about_tag: "Über mich",
    about_title: "Der Entwickler hinter dem Code",
    avatar_badge: "Full Stack Entwickler",
    about_h2: "Leidenschaftlicher Entwickler & kreativer Problemlöser",
    about_p1: "Hallo! Ich bin Hojiakbar, ein Full Stack Entwickler aus Taschkent, Usbekistan, mit über 3 Jahren Erfahrung im Entwickeln moderner Webanwendungen.",
    about_p2: "Mein Weg in der Technik begann mit Neugier darüber, wie Websites funktionieren, und wurde zu einer Leidenschaft für außergewöhnliche digitale Produkte.",
    about_p3: "Wenn ich nicht programmiere, trage ich zu Open-Source-Projekten bei, lerne neue Technologien oder experimentiere mit UI/UX-Design.",
    about_cv: "Lebenslauf herunterladen",
    about_skills_btn: "Fähigkeiten ansehen",
    exp_tag: "Erfahrung",
    exp_title: "Mein Werdegang",
    current: "Aktuell",
    education: "Ausbildung",
    job1_title: "Senior Full Stack Entwickler",
    job1_desc: "Leitete die Entwicklung einer Enterprise SaaS-Plattform für 10.000+ Benutzer. Microservices mit Node.js, React-Frontend, Deployment auf AWS.",
    job2_title: "Full Stack Entwickler",
    job2_desc: "Baute 15+ Kundenwebsites und Webanwendungen. Arbeitete mit Django, Vue.js, Docker und GitLab CI/CD.",
    job3_title: "Junior Frontend Entwickler",
    job3_desc: "Entwickelte responsive UI-Komponenten, konvertierte Figma-Designs in pixelgenaues HTML/CSS.",
    edu_title: "B.Sc. Informatik",
    edu_desc: "Mit Auszeichnung abgeschlossen. Schwerpunkt Software Engineering, Algorithmen und verteilte Systeme.",
    values_tag: "Philosophie",
    values_title: "Was mich antreibt",
    val1_title: "Sauberer Code",
    val1_desc: "Ich schreibe Code, als ob der nächste Entwickler ein kritischer Senior wäre: lesbar, wartbar und gut dokumentiert.",
    val2_title: "Performance zuerst",
    val2_desc: "Geschwindigkeit ist ein Feature. Jede Millisekunde zählt, und ich bin besessen davon, Dinge schnell und effizient zu machen.",
    val3_title: "Nutzerorientiert",
    val3_desc: "Technologie existiert, um Menschen zu dienen. Die Erfahrung des Endnutzers steht bei jeder Entscheidung im Mittelpunkt.",
    val4_title: "Immer lernen",
    val4_desc: "Die Technologiewelt entwickelt sich täglich. Neugierig zu bleiben und kontinuierlich zu lernen ist keine Option – es ist unerlässlich.",

    // Skills
    skills_tag: "Technische Fähigkeiten",
    skills_title: "Mein Tech-Stack",
    filter_all: "Alle",
    filter_frontend: "Frontend",
    filter_backend: "Backend",
    filter_devops: "DevOps",
    filter_tools: "Werkzeuge",
    expert: "Experte",
    advanced: "Fortgeschritten",
    intermediate: "Mittelstufe",
    tech_tag: "Technologie-Wolke",

    // Projects
    projects_tag: "Meine Arbeit",
    projects_title: "Ausgewählte Projekte",
    projects_sub: "Eine Sammlung praxisnaher Anwendungen, die mit modernen Technologien entwickelt wurden.",
    filter_web: "Web-App",
    filter_mobile: "Mobil",
    filter_api: "API / Backend",
    filter_oss: "Open Source",
    featured: "Empfohlen",
    proj1_title: "SaaS Analytics Dashboard",
    proj1_desc: "Enterprise SaaS-Plattform mit Echtzeit-Analytics, Multi-Tenant-Architektur und interaktiven Datenvisualisierungen. 10.000+ aktive Nutzer.",
    proj2_title: "Fitness-Tracker App",
    proj2_desc: "Plattformübergreifende Mobile App zum Verfolgen von Workouts, Ernährung und Fortschritten. KI-gestützte Empfehlungen.",
    proj3_title: "RESTful Microservices API",
    proj3_desc: "Hochleistungs-Microservices-API-Gateway mit JWT-Authentifizierung, Rate Limiting und Redis-Caching.",
    proj4_title: "Echtzeit-Chat-Plattform",
    proj4_desc: "Open-Source Echtzeit-Messaging-Plattform mit Räumen, Dateifreigabe und Ende-zu-Ende-Verschlüsselung. 500+ GitHub-Sterne.",
    proj5_title: "E-Commerce-Plattform",
    proj5_desc: "Vollständiger Online-Shop mit Produktverwaltung, Stripe-Zahlungen, Inventarverfolgung und Admin-Dashboard.",
    proj6_title: "Dev CLI Toolkit",
    proj6_desc: "Open-Source CLI-Tool für das Scaffolding von Full-Stack-Projekten. 1.000+ wöchentliche NPM-Downloads.",
    live_demo: "Live Demo",
    source_code: "Code",
    view_docs: "Dokumentation",
    view_npm: "NPM",
    github_cta_title: "Mehr auf GitHub",
    github_cta_sub: "Ich trage regelmäßig zu Open-Source bei und veröffentliche neue Projekte.",
    github_btn: "@hojiakbar-dev",

    // Contact
    contact_tag: "Kontakt aufnehmen",
    contact_title: "Lass uns zusammenarbeiten",
    contact_sub: "Hast du ein Projekt im Sinn? Ich würde gerne davon hören. Lass uns gemeinsam etwas Großartiges schaffen.",
    contact_info_title: "Sag Hallo",
    contact_info_desc: "Ob Projekt, Frage oder einfach nur in Kontakt treten – mein Posteingang ist immer offen. Ich antworte innerhalb von 24 Stunden.",
    email_label: "E-Mail",
    location_label: "Standort",
    avail_title: "Derzeit verfügbar",
    avail_sub: "Offen für Freelance, Vollzeit & Vertragsangebote",
    form_name: "Dein Name",
    form_email: "E-Mail-Adresse",
    form_subject: "Betreff",
    form_budget: "Budgetrahmen",
    budget_select: "Budget auswählen...",
    budget_1: "Unter $1.000",
    budget_2: "$1.000 – $5.000",
    budget_3: "$5.000 – $15.000",
    budget_4: "$15.000+",
    form_message: "Nachricht",
    form_submit: "Nachricht senden",
    success_title: "Nachricht gesendet!",
    success_desc: "Danke für die Kontaktaufnahme. Ich melde mich innerhalb von 24 Stunden.",
    send_another: "Weitere senden",
    timezone_title: "Zeitzone & Verfügbarkeit",
    work_hours: "Mo – Fr, 9:00 – 19:00 Uhr",
    response_time: "Antwort innerhalb von 24 Stunden",
    speaks: "Sprachen: UZ · RU · EN · DE",

    err_name_req: "Bitte gib deinen Namen ein",
    err_name_short: "Der Name muss mindestens 2 Zeichen haben",
    err_email_req: "Bitte gib deine E-Mail-Adresse ein",
    err_email_invalid: "Bitte gib eine gültige E-Mail-Adresse ein",
    err_subject_req: "Bitte gib einen Betreff ein",
    err_message_req: "Bitte gib deine Nachricht ein",
    err_message_short: "Die Nachricht muss mindestens 20 Zeichen haben",
  }
};

// ============================================================
// I18n Engine
// ============================================================
let currentLang = localStorage.getItem('portfolio_lang') || 'en';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) ||
         (translations['en'] && translations['en'][key]) ||
         key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else if (el.tagName === 'OPTION') {
        el.textContent = val;
      } else {
        el.textContent = val;
      }
    }
  });
  document.documentElement.lang = currentLang;
  updateLangButtons();
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  applyTranslations();

  // Trigger custom event for pages that need to re-render dynamic content
  document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();

  // Language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
});

// Export for other scripts
window.i18n = { t, setLanguage, currentLang: () => currentLang };
