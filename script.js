/* ==========================================================================
   Igor Skorokhod — Portfolio Logic
   - Auto language detection (EN / UA / RU) + manual switcher + ?lang= override
   - Portfolio category filtering + Case Study modal
   - Legacy 3D & Visualization Archive tabs + Lightbox + Lazy Sketchfab embeds
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_lang';

  /* ------------------------------------------------------------------------
     Translations (EN, UA, RU)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      pageTitle: 'Igor Skorokhod — CAD Automation, AutoLISP & Custom Software Engineer',
      nav: {
        services: 'Services',
        portfolio: 'Projects',
        stack: 'Tech Stack',
        archive: '3D Archive',
        contact: 'Contact',
      },
      cta: {
        hireFiverr: 'Hire on Fiverr',
      },
      hero: {
        eyebrow: 'CAD Automation Engineer & Software Developer · 5+ Years Experience',
        title: 'Precision AutoCAD Drafting, AutoLISP Automation & Custom Engineering Software',
        lead: 'I help engineering teams and businesses turn PDFs and sketches into clean DWG/DXF drawings, automate repetitive AutoCAD workflows and BOM-to-Excel exports, and build reliable custom tools, generators, and CRM/ERP platforms.',
        btnProjects: 'View Projects',
        btnGig: 'Featured Fiverr Gig →',
      },
      spec: {
        title: 'ENGINEER PROFILE',
        status: 'AVAILABLE',
        expLabel: 'CAD Experience',
        expValue: '5+ Years',
        coreLabel: 'Primary CAD',
        devLabel: 'Software Stack',
        deliverLabel: 'Deliverables',
        deliverValue: 'DWG, DXF, LSP, Excel, Web Apps',
        langLabel: 'Communication',
      },
      services: {
        kicker: '01 / SERVICES',
        title: 'How I Can Help Your Project',
        subtitle: 'Clean technical deliverables built for production accuracy, speed, and zero manual rework.',
        s1: {
          title: 'AutoCAD 2D Drafting & PDF-to-DWG Conversion',
          desc: 'Accurate redrawing of scanned plans, PDFs, and hand sketches into layered, scaled, production-ready DWG/DXF files.',
          b1: 'Clean layer standards, blocks & annotations',
          b2: 'Exact 1:1 scaling and print-ready layouts (A4–A1)',
          b3: 'Fast turnaround for revisions & batch conversions',
        },
        s2: {
          title: 'AutoLISP & CAD Automation',
          desc: 'Custom AutoLISP / Visual LISP scripts and DCL dialogs that turn hours of repetitive drafting and counting into a single command.',
          b1: 'Automated BOM & quantity takeoff directly to Excel',
          b2: 'Parametric drawing & cross-section generators',
          b3: 'Batch file processing, renaming & QA scripts',
        },
        s3: {
          title: 'Custom Tools, Generators & CRM/ERP',
          desc: 'Tailored desktop utilities, browser-based DXF/PDF engineering generators, and full-featured CRM/ERP platforms for business operations.',
          b1: 'Web-based engineering calculators & DXF exporters',
          b2: 'CRM/ERP systems with RBAC, pipelines & analytics',
          b3: 'Python, C#, PowerShell & HTML/JS automation tools',
        },
      },
      portfolio: {
        kicker: '02 / SELECTED WORK',
        title: 'Featured Engineering & Software Projects',
        subtitle: 'Real production scripts, generators, and business platforms built to solve concrete engineering and workflow bottlenecks.',
        filterAll: 'All',
        filterCad: 'CAD & AutoLISP',
        filterSoftware: 'Software & Web',
        catCad: 'CAD & AutoLISP',
        catSoftware: 'Software & Web',
        resultLabel: 'Result:',
        viewCase: 'Case Study',
      },
      stack: {
        kicker: '03 / CAPABILITIES',
        title: 'Tech Stack & Experience',
        g1: 'CAD & Technical Drafting',
        g2: 'Automation & Desktop',
        g3: 'Web & Backend',
        g4: 'Data, DevOps & 3D',
        expTitle: 'Engineering Mindset, Clean Code',
        expP1: 'With 5+ years in CAD drafting and technical documentation, I understand real drawing standards, layer hygiene, and engineering tolerances — not just software syntax.',
        expP2: 'That combination allows me to bridge CAD and software directly: building scripts, DXF generators, and internal platforms like UnityKit that engineers actually enjoy using.',
        m1: 'Years in CAD',
        m2: 'Custom-Built Tools',
      },
      archive: {
        kicker: '04 / ARCHIVE',
        title: 'Earlier 3D & Visualization Works',
        subtitle: 'Selected renders, hard-surface models, isometric scenes, and interactive Sketchfab models from my previous portfolio.',
        tabVis: 'Visualization',
        tabHs: 'Hard Surface',
        tabIso: 'Isometric',
        tabPractice: 'Practice',
        loadModel: 'Load Interactive 3D Model',
        openSketchfab: 'Open on Sketchfab ↗',
        videoBadge: 'MP4 Animation',
      },
      contact: {
        kicker: '05 / GET IN TOUCH',
        title: 'Need CAD Automation, Drafting, or a Custom Tool?',
        desc: 'Send your PDF/sketch, AutoCAD workflow bottleneck, or software specification. I respond quickly with a clear scope, timeline, and fixed estimate.',
        fiverrProfile: 'Message Me on Fiverr',
        fiverrGig: 'Order Featured Fiverr Gig',
        github: 'Explore GitHub (p-hoenix)',
        telegram: 'Telegram (@Black_phoenix_1)',
      },
      footer: {
        rights: 'CAD Automation & Software Engineering',
      },
      modal: {
        problem: 'Challenge',
        solution: 'Engineering Solution',
        result: 'Result & Impact',
        stack: 'Tech Stack',
        close: 'Close',
        discuss: 'Discuss a Similar Project on Fiverr',
      },
    },

    ua: {
      pageTitle: 'Igor Skorokhod — Автоматизація CAD, AutoLISP та розробка ПЗ',
      nav: {
        services: 'Послуги',
        portfolio: 'Проєкти',
        stack: 'Технології',
        archive: '3D-архів',
        contact: 'Контакти',
      },
      cta: {
        hireFiverr: 'Замовити на Fiverr',
      },
      hero: {
        eyebrow: 'Інженер автоматизації CAD та розробник ПЗ · 5+ років досвіду',
        title: 'Точне 2D-креслення в AutoCAD, автоматизація AutoLISP та інженерне ПЗ',
        lead: 'Допомагаю інженерним командам і бізнесу переводити PDF та ескізи у чисті DWG/DXF-креслення, автоматизувати рутину в AutoCAD і вивантаження специфікацій (BOM) в Excel, а також створювати власні генератори, утиліти та CRM/ERP-платформи.',
        btnProjects: 'Дивитися проєкти',
        btnGig: 'Основний гіг на Fiverr →',
      },
      spec: {
        title: 'ПРОФІЛЬ ІНЖЕНЕРА',
        status: 'ВІЛЬНИЙ ДО ПРОЄКТІВ',
        expLabel: 'Досвід у CAD',
        expValue: '5+ років',
        coreLabel: 'Основний CAD',
        devLabel: 'Стек розробки',
        deliverLabel: 'Формати здачі',
        deliverValue: 'DWG, DXF, LSP, Excel, Web Apps',
        langLabel: 'Комунікація',
      },
      services: {
        kicker: '01 / ПОСЛУГИ',
        title: 'Чим я можу допомогти вашому проєкту',
        subtitle: 'Акуратні технічні рішення, орієнтовані на точність, швидкість та відсутність ручних помилок.',
        s1: {
          title: 'AutoCAD 2D-креслення та конвертація PDF у DWG',
          desc: 'Точне перекреслення сканів, PDF-файлів та ескізів у структуровані, масштабовані та готові до виробництва файли DWG/DXF.',
          b1: 'Чисті стандарти шарів, блоків та анотацій',
          b2: 'Точний масштаб 1:1 та листи готові до друку (A4–A1)',
          b3: 'Швидке опрацювання правок і пакетної конвертації',
        },
        s2: {
          title: 'AutoLISP та автоматизація CAD',
          desc: 'Скрипти AutoLISP / Visual LISP і діалоги DCL, які перетворюють години рутинного креслення й підрахунку на одну команду.',
          b1: 'Автоматичний підрахунок BOM і вивантаження в Excel',
          b2: 'Параметричні генератори креслень та розрізів',
          b3: 'Пакетна обробка файлів, перейменування та перевірка',
        },
        s3: {
          title: 'Кастомні інструменти, генератори та CRM/ERP',
          desc: 'Десктопні утиліти, браузерні DXF/PDF-генератори та повнофункціональні CRM/ERP-системи під процеси компанії.',
          b1: 'Веб-калькулятори та генератори DXF безпосередньо в браузері',
          b2: 'CRM/ERP-платформи з RBAC, воронками та аналітикою',
          b3: 'Інструменти автоматизації на Python, C#, PowerShell і JS',
        },
      },
      portfolio: {
        kicker: '02 / ВИБРАНІ ПРОЄКТИ',
        title: 'Реальні інженерні та програмні кейси',
        subtitle: 'Робочі скрипти, генератори та бізнес-платформи, створені для усунення конкретних вузьких місць у роботі.',
        filterAll: 'Усі',
        filterCad: 'CAD & AutoLISP',
        filterSoftware: 'Софт і Веб',
        catCad: 'CAD & AutoLISP',
        catSoftware: 'Софт і Веб',
        resultLabel: 'Результат:',
        viewCase: 'Детальніше',
      },
      stack: {
        kicker: '03 / КОМПЕТЕНЦІЇ',
        title: 'Стек технологій та досвід',
        g1: 'CAD та креслення',
        g2: 'Автоматизація та десктоп',
        g3: 'Веб та бекенд',
        g4: 'Дані, DevOps і 3D',
        expTitle: 'Інженерне мислення та чистий код',
        expP1: 'Маючи понад 5 років досвіду у CAD-кресленні та технічній документації, я розумію реальні стандарти оформлення, культуру шарів та інженерні вимоги.',
        expP2: 'Це дозволяє поєднувати CAD і розробку напряму: створювати скрипти, генератори DXF та платформи на кшталт UnityKit, якими інженерам справді зручно користуватися.',
        m1: 'Років у CAD',
        m2: 'Власні рішення',
      },
      archive: {
        kicker: '04 / АРХІВ',
        title: 'Попередні 3D-роботи та візуалізація',
        subtitle: 'Вибрані рендери, hard-surface моделі, ізометричні сцени та інтерактивні 3D-моделі на Sketchfab з попереднього портфоліо.',
        tabVis: 'Візуалізація',
        tabHs: 'Hard Surface',
        tabIso: 'Ізометрія',
        tabPractice: 'Практика',
        loadModel: 'Завантажити 3D-модель',
        openSketchfab: 'Відкрити на Sketchfab ↗',
        videoBadge: 'MP4 Анімація',
      },
      contact: {
        kicker: '05 / ЗВʼЯЗАТИСЯ',
        title: 'Потрібна автоматизація CAD, креслення або кастомний софт?',
        desc: 'Надішліть PDF/ескіз, опис рутини в AutoCAD або ТЗ на інструмент. Я оперативно відповім із чітким планом, строками та фіксованою оцінкою.',
        fiverrProfile: 'Написати на Fiverr',
        fiverrGig: 'Перейти до гігу на Fiverr',
        github: 'Переглянути GitHub (p-hoenix)',
        telegram: 'Telegram (@Black_phoenix_1)',
      },
      footer: {
        rights: 'Автоматизація CAD та розробка ПЗ',
      },
      modal: {
        problem: 'Завдання',
        solution: 'Інженерне рішення',
        result: 'Результат',
        stack: 'Стек технологій',
        close: 'Закрити',
        discuss: 'Обговорити подібний проєкт на Fiverr',
      },
    },

    ru: {
      pageTitle: 'Igor Skorokhod — Автоматизация CAD, AutoLISP и разработка ПО',
      nav: {
        services: 'Услуги',
        portfolio: 'Проекты',
        stack: 'Технологии',
        archive: '3D-архив',
        contact: 'Контакты',
      },
      cta: {
        hireFiverr: 'Заказать на Fiverr',
      },
      hero: {
        eyebrow: 'Инженер автоматизации CAD и разработчик ПО · 5+ лет опыта',
        title: 'Точное 2D-черчение в AutoCAD, автоматизация AutoLISP и инженерное ПО',
        lead: 'Помогаю инженерным командам и бизнесу переводить PDF и эскизы в чистые DWG/DXF-чертежи, автоматизировать рутину в AutoCAD и выгрузку спецификаций (BOM) в Excel, а также разрабатывать генераторы, утилиты и CRM/ERP-платформы.',
        btnProjects: 'Смотреть проекты',
        btnGig: 'Основной гиг на Fiverr →',
      },
      spec: {
        title: 'ПРОФИЛЬ ИНЖЕНЕРА',
        status: 'ОТКРЫТ К ЗАКАЗАМ',
        expLabel: 'Опыт в CAD',
        expValue: '5+ лет',
        coreLabel: 'Основной CAD',
        devLabel: 'Стек разработки',
        deliverLabel: 'Форматы сдачи',
        deliverValue: 'DWG, DXF, LSP, Excel, Web Apps',
        langLabel: 'Коммуникация',
      },
      services: {
        kicker: '01 / УСЛУГИ',
        title: 'Чем я могу помочь вашему проекту',
        subtitle: 'Аккуратные технические решения с упором на точность, скорость и отсутствие ручных ошибок.',
        s1: {
          title: 'AutoCAD 2D-черчение и конвертация PDF в DWG',
          desc: 'Точная перерисовка сканов, PDF и эскизов в структурированные, масштабированные и готовые к работе файлы DWG/DXF.',
          b1: 'Чистые стандарты слоёв, блоков и аннотаций',
          b2: 'Точный масштаб 1:1 и листы готовые к печати (A4–A1)',
          b3: 'Быстрое внесение правок и пакетная конвертация',
        },
        s2: {
          title: 'AutoLISP и автоматизация CAD',
          desc: 'Скрипты AutoLISP / Visual LISP и DCL-диалоги, которые превращают часы рутинного черчения и подсчётов в одну команду.',
          b1: 'Автоматический подсчёт BOM и выгрузка в Excel',
          b2: 'Параметрические генераторы чертежей и разрезов',
          b3: 'Пакетная обработка файлов, переименование и контроль',
        },
        s3: {
          title: 'Кастомные утилиты, генераторы и CRM/ERP',
          desc: 'Десктопные утилиты, браузерные DXF/PDF-генераторы и полноценные CRM/ERP-системы под задачи бизнеса.',
          b1: 'Веб-калькуляторы и генераторы DXF прямо в браузере',
          b2: 'CRM/ERP-платформы с RBAC, воронками и аналитикой',
          b3: 'Утилиты автоматизации на Python, C#, PowerShell и JS',
        },
      },
      portfolio: {
        kicker: '02 / ИЗБРАННЫЕ ПРОЕКТЫ',
        title: 'Реальные инженерные и программные кейсы',
        subtitle: 'Рабочие скрипты, генераторы и бизнес-платформы, созданные для решения конкретных производственных задач.',
        filterAll: 'Все',
        filterCad: 'CAD & AutoLISP',
        filterSoftware: 'Софт и Веб',
        catCad: 'CAD & AutoLISP',
        catSoftware: 'Софт и Веб',
        resultLabel: 'Результат:',
        viewCase: 'Подробнее',
      },
      stack: {
        kicker: '03 / КОМПЕТЕНЦИИ',
        title: 'Стек технологий и опыт',
        g1: 'CAD и черчение',
        g2: 'Автоматизация и десктоп',
        g3: 'Веб и бэкенд',
        g4: 'Данные, DevOps и 3D',
        expTitle: 'Инженерный подход и чистый код',
        expP1: 'Имея более 5 лет опыта в CAD-черчении и технической документации, я понимаю реальные стандарты оформления, структуру слоёв и инженерные допуски.',
        expP2: 'Это позволяет связывать CAD и разработку напрямую: создавать скрипты, генераторы DXF и платформы вроде UnityKit, которыми удобно пользоваться каждый день.',
        m1: 'Лет в CAD',
        m2: 'Кастомные решения',
      },
      archive: {
        kicker: '04 / АРХИВ',
        title: 'Предыдущие 3D-работы и визуализация',
        subtitle: 'Избранные рендеры, hard-surface модели, изометрические сцены и интерактивные 3D-модели на Sketchfab из прошлого портфолио.',
        tabVis: 'Визуализация',
        tabHs: 'Hard Surface',
        tabIso: 'Изометрия',
        tabPractice: 'Практика',
        loadModel: 'Загрузить 3D-модель',
        openSketchfab: 'Открыть на Sketchfab ↗',
        videoBadge: 'MP4 Анимация',
      },
      contact: {
        kicker: '05 / СВЯЗАТЬСЯ',
        title: 'Нужна автоматизация CAD, чертежи или кастомный софт?',
        desc: 'Пришлите PDF/эскиз, описание рутины в AutoCAD или ТЗ на инструмент. Я быстро отвечу с понятным планом, сроками и фиксированной оценкой.',
        fiverrProfile: 'Написать на Fiverr',
        fiverrGig: 'Перейти к гигу на Fiverr',
        github: 'Открыть GitHub (p-hoenix)',
        telegram: 'Telegram (@Black_phoenix_1)',
      },
      footer: {
        rights: 'Автоматизация CAD и разработка ПО',
      },
      modal: {
        problem: 'Задача',
        solution: 'Инженерное решение',
        result: 'Результат',
        stack: 'Стек технологий',
        close: 'Закрыть',
        discuss: 'Обсудить похожий проект на Fiverr',
      },
    },
  };

  /* ------------------------------------------------------------------------
     Portfolio Projects Data (Trilingual)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'bom2excel',
      category: 'cad',
      code: 'CMD: BOM2EXCEL',
      stack: ['AutoLISP', 'Visual LISP', 'Excel ActiveX COM', 'CSV Fallback', 'AutoCAD 2021–2026'],
      i18n: {
        en: {
          title: 'BOM2Excel — AutoCAD Quantity Takeoff & Excel Exporter',
          summary: 'One-command AutoLISP utility that extracts blocks, linear lengths, and areas from AutoCAD drawings straight into formatted Excel spreadsheets.',
          outcome: 'Eliminates manual counting and copy-paste errors with live =SUM() formulas and AutoFit columns.',
          problem: 'Engineers spent hours manually counting standard/dynamic blocks and summing line lengths and hatch areas by layer to compile Bills of Materials in Excel.',
          solution: 'Built a Visual LISP + ActiveX COM engine (BOM2EXCEL) that inspects standard & dynamic blocks via EffectiveName, aggregates exact lengths (LINE, LWPOLYLINE, ARC, CIRCLE, SPLINE, ELLIPSE) and areas (closed LWPOLYLINE, HATCH, REGION) per layer, and writes a styled Excel workbook with automatic CSV fallback.',
          result: 'Generates ready-to-send BOM spreadsheets with bold headers, borders, live =SUM() formulas, and zero clipped text in seconds.',
        },
        ua: {
          title: 'BOM2Excel — Автопідрахунок специфікацій AutoCAD в Excel',
          summary: 'AutoLISP-утиліта, яка однією командою рахує блоки, довжини та площі в кресленні AutoCAD і вивантажує готову таблицю в Excel.',
          outcome: 'Повністю виключає ручний підрахунок і помилки переносу завдяки живим формулам =SUM() та автопідбору колонок.',
          problem: 'Інженери витрачали години на ручний підрахунок стандартних і динамічних блоків, довжин ліній та площ штриховок по шарах для формування специфікацій.',
          solution: 'Розроблено скрипт на Visual LISP + Excel ActiveX COM (команда BOM2EXCEL), який збирає динамічні блоки за EffectiveName, сумує точні довжини (LINE, LWPOLYLINE, ARC, CIRCLE, SPLINE, ELLIPSE) та площі (замкнені полілінії, HATCH, REGION) по шарах і формує файл Excel (із резервним CSV).',
          result: 'За секунди створюється відформатована книга Excel із заголовками, межами, живими формулами =SUM() і без обрізаного тексту.',
        },
        ru: {
          title: 'BOM2Excel — Автоподсчёт спецификаций AutoCAD в Excel',
          summary: 'AutoLISP-утилита, которая одной командой подсчитывает блоки, длины и площади в чертеже AutoCAD и выгружает готовую таблицу в Excel.',
          outcome: 'Исключает ручной подсчёт и ошибки переноса за счёт живых формул =SUM() и автоподбора ширины колонок.',
          problem: 'Инженеры тратили часы на ручной подсчёт стандартных и динамических блоков, длин линий и площадей штриховок по слоям при составлении спецификаций.',
          solution: 'Создан инструмент на Visual LISP + Excel ActiveX COM (команда BOM2EXCEL), который учитывает динамические блоки через EffectiveName, суммирует точные длины (LINE, LWPOLYLINE, ARC, CIRCLE, SPLINE, ELLIPSE) и площади (замкнутые полилинии, HATCH, REGION) по слоям и формирует таблицу Excel с резервным экспортом в CSV.',
          result: 'За секунды формируется отформатированный файл Excel с заголовками, границами, живыми формулами =SUM() и без обрезанного текста.',
        },
      },
    },
    {
      id: 'well-passport',
      category: 'cad',
      code: 'CMD: WELLPASSPORT + DXF',
      stack: ['AutoLISP', 'DCL Dialog', 'HTML5 / Vanilla JS', 'DXF Generator', 'AutoCAD / KOMPAS-3D'],
      i18n: {
        en: {
          title: 'Well Passport & Geological Cross-Section Generator',
          summary: 'Dual-mode engineering generator (native AutoCAD LISP + standalone browser app) producing standardized A4 hydrogeological well passports.',
          outcome: 'Cuts drafting time from hours to minutes with instant .dxf (AutoCAD & KOMPAS-3D) and print-ready A4 PDF output.',
          problem: 'Drafting standardized A4 well passports with geological strata, associative hatches, casing construction, and technical tables required repetitive manual CAD work for every borehole.',
          solution: 'Engineered two synchronized tools: a native AutoLISP + DCL command (WELLPASSPORT) generating native HATCH, MTEXT, LWPOLYLINE, and GOST layers inside AutoCAD, plus a zero-install HTML/JS web generator with live A4 preview and direct DXF/PDF export.',
          result: 'Tested across 21m, 45m, and 160m borehole profiles; outputs clean, editable DXF files compatible with AutoCAD 2021–2026 and KOMPAS-3D v21.',
        },
        ua: {
          title: 'Генератор паспорта свердловини та геологічного розрізу',
          summary: 'Подвійний інженерний генератор (нативний AutoLISP + автономний веб-інструмент) для створення стандартних паспортів свердловин А4.',
          outcome: 'Скорочує час оформлення з годин до хвилин із миттєвим експортом у .dxf (AutoCAD / КОМПАС-3D) та PDF.',
          problem: 'Ручне креслення типових паспортів свердловин А4 із геологічними шарами, штриховками, конструкцією колон та таблицями вимагало значних витрат часу на кожен обʼєкт.',
          solution: 'Створено два рішення: нативну команду AutoCAD (WELLPASSPORT) з DCL-діалогом, асоціативними штриховками й оформленням за ГОСТ, а також автономний HTML/JS веб-генератор із живим А4-превʼю та прямим експортом у DXF і PDF.',
          result: 'Перевірено на реальних профілях глибиною 21м, 45м та 160м; генерує чисті редаговані DXF-файли для AutoCAD 2021–2026 та КОМПАС-3D v21.',
        },
        ru: {
          title: 'Генератор паспорта скважины и геологического разреза',
          summary: 'Двойной инженерный генератор (нативный AutoLISP + автономный веб-инструмент) для создания стандартных паспортов скважин А4.',
          outcome: 'Сокращает время оформления с часов до минут с мгновенным экспортом в .dxf (AutoCAD / КОМПАС-3D) и PDF.',
          problem: 'Ручное черчение типовых паспортов скважин А4 с геологическими слоями, штриховками, конструкцией колонн и таблицами отнимало часы на каждый объект.',
          solution: 'Разработаны два решения: нативная команда AutoCAD (WELLPASSPORT) с DCL-диалогом, ассоциативными штриховками и оформлением по ГОСТ, а также автономный HTML/JS веб-генератор с живым предпросмотром А4 и прямым экспортом в DXF/PDF.',
          result: 'Проверено на профилях глубиной 21м, 45м и 160м; генерирует чистые редактируемые DXF-файлы для AutoCAD 2021–2026 и КОМПАС-3D v21.',
        },
      },
    },
    {
      id: 'batch-cad-renamer',
      category: 'cad',
      code: 'CLI: KOMPAS BATCH',
      stack: ['Python 3', 'PowerShell', 'Batch CLI', 'Filesystem Automation'],
      i18n: {
        en: {
          title: 'Batch CAD Drawing Renamer (KOMPAS-3D Archives)',
          summary: 'Safe recursive batch utility that standardizes exported CAD file names according to their parent assembly and project folder structure.',
          outcome: 'Renames hundreds of nested CAD deliverables in seconds with dry-run preview and collision protection.',
          problem: 'Bulk exports from CAD assemblies often produce generic template filenames across nested folders, causing confusion during client handover and archiving.',
          solution: 'Developed both Python and PowerShell CLI utilities with UTF-8 console support, recursive traversal, dry-run preview mode, and automatic duplicate detection.',
          result: 'Zero accidental overwrites and instant, consistent naming across multi-folder engineering documentation packages.',
        },
        ua: {
          title: 'Пакетний перейменовувач CAD-креслень (архіви КОМПАС-3D)',
          summary: 'Безпечна рекурсивна утиліта для автоматичного перейменування вивантажених CAD-файлів відповідно до структури папок проєкту.',
          outcome: 'Перейменовує сотні креслень за секунди з режимом попереднього перегляду (dry-run) та захистом від колізій.',
          problem: 'Масовий експорт збірок у CAD часто створює шаблонні імена файлів у вкладених папках, що ускладнює передачу документації замовнику.',
          solution: 'Створено CLI-утиліти на Python та PowerShell із підтримкою UTF-8, рекурсивним обходом, режимом предперегляду без змін та перевіркою конфліктів імен.',
          result: 'Повна відсутність випадкових перезаписів і єдиний стандарт іменування для великих пакетів документації.',
        },
        ru: {
          title: 'Пакетный переименовщик CAD-чертежей (архивы КОМПАС-3D)',
          summary: 'Безопасная рекурсивная утилита для массового переименования выгруженных CAD-файлов по структуре папок проекта.',
          outcome: 'Переименовывает сотни чертежей за секунды с режимом предпросмотра (dry-run) и защитой от коллизий.',
          problem: 'Массовый экспорт сборок из CAD часто создаёт шаблонные имена файлов во вложенных папках, что приводит к путанице при сдаче и архивировании.',
          solution: 'Реализованы утилиты на Python и PowerShell с поддержкой UTF-8, рекурсивным обходом директорий, безопасным режимом предпросмотра и проверкой дубликатов.',
          result: 'Исключены случайные перезаписи и обеспечено единое именование для крупных пакетов инженерной документации.',
        },
      },
    },
    {
      id: 'unitykit-crm',
      category: 'software',
      code: 'PLATFORM: UNITYKIT',
      stack: ['PHP 8.1+ (MVC)', 'MySQL / MariaDB', 'FastRoute', 'HTML5 / CSS3 / JS', 'Docker'],
      i18n: {
        en: {
          title: 'UnityKit — Custom CRM & ERP Platform',
          summary: 'Lightweight, modular CRM & ERP platform built to manage clients, Kanban deal pipelines, projects, documents, finances, and internal knowledge.',
          outcome: 'Unifies sales, project delivery, finance tracking, and document templates under one fast role-based interface.',
          problem: 'Growing service and engineering companies outgrow spreadsheets yet find bloated off-the-shelf ERPs slow, expensive, and rigid.',
          solution: 'Architected a custom MVC web platform in native PHP 8.1+, MySQL, FastRoute, and Vanilla JS with Kanban boards, RBAC permissions, document generator, internal wiki, finance module, and Docker deployment.',
          result: 'Production-deployed system handling end-to-end client lifecycle from lead intake to project delivery and financial reporting.',
        },
        ua: {
          title: 'UnityKit — Платформа CRM та ERP',
          summary: 'Легка модульна CRM/ERP-платформа для управління клієнтами, Kanban-воронкою угод, проєктами, документами, фінансами та базою знань.',
          outcome: 'Обʼєднує продажі, ведення проєктів, фінансовий облік і генерацію документів у єдиній швидкій системі з RBAC.',
          problem: 'Компанії швидко переростають таблиці Excel, але готові корпоративні ERP виявляються занадто важкими, дорогими та негнучкими.',
          solution: 'Спроєктовано кастомну MVC-платформу на PHP 8.1+, MySQL, FastRoute та Vanilla JS із Kanban-дошкою угод, рольовим доступом, генератором документів, внутрішньою базою знань, модулем фінансів та Docker-деплоєм.',
          result: 'Промислова система, що покриває повний цикл роботи з клієнтом — від першого контакту до реалізації проєкту та фінансової звітності.',
        },
        ru: {
          title: 'UnityKit — Платформа CRM и ERP',
          summary: 'Лёгкая модульная CRM/ERP-платформа для управления клиентами, Kanban-воронкой сделок, проектами, документами, финансами и базой знаний.',
          outcome: 'Объединяет продажи, ведение проектов, финансовый учёт и генерацию документов в единой быстрой системе с RBAC.',
          problem: 'Растущие компании перерастают таблицы Excel, а типовые корпоративные ERP оказываются слишком тяжёлыми, дорогими и негибкими.',
          solution: 'Спроектирована кастомная MVC-платформа на PHP 8.1+, MySQL, FastRoute и Vanilla JS с Kanban-доской сделок, ролевым доступом, генератором документов, внутренней базой знаний, модулем финансов и Docker-развёртыванием.',
          result: 'Рабочая система, закрывающая полный цикл работы с клиентом — от первого лида до сдачи проекта и финансовой отчётности.',
        },
      },
    },
    {
      id: 'leadflow-crm',
      category: 'software',
      code: 'API: FASTAPI + DOCKER',
      stack: ['Python', 'FastAPI', 'Pydantic', 'Jinja2', 'SQLite', 'Docker', 'Nginx', 'Pytest'],
      i18n: {
        en: {
          title: 'LeadFlow CRM — FastAPI Lead Pipeline & Analytics',
          summary: 'Containerized lead management web application with public REST intake API, strict manager RBAC isolation, full audit logging, and KPI dashboard.',
          outcome: 'Turnkey deployment with automated tests, real-time conversion analytics, and complete field-level audit history.',
          problem: 'Sales teams needed a fast, self-hosted lead tracker that captures website submissions automatically and prevents managers from seeing each other’s leads.',
          solution: 'Built a FastAPI + Pydantic backend with public webhook intake (POST /api/public/leads), interactive status stepper, role-based access, chronological audit log, and production Docker + Nginx rate-limited configs.',
          result: 'Zero lost leads, transparent conversion metrics per manager, and one-command server deployment.',
        },
        ua: {
          title: 'LeadFlow CRM — Система обліку лідів на FastAPI',
          summary: 'Контейнеризована CRM із публічним REST API для прийому заявок, суворою ізоляцією менеджерів (RBAC), журналом аудиту та KPI-дашбордом.',
          outcome: 'Готовий Docker/Nginx-деплой, автотести на Pytest, аналітика конверсії та повна історія змін кожного ліда.',
          problem: 'Відділу продажів потрібна була швидка self-hosted система, яка автоматично приймає заявки з сайту й розмежовує доступ між менеджерами.',
          solution: 'Реалізовано бекенд на FastAPI + Pydantic із публічним API (POST /api/public/leads), інтерактивним степером статусів, журналом аудиту змін, KPI-дашбордом і конфігами Docker + Nginx.',
          result: 'Жодної втраченої заявки, прозора статистика конверсії по менеджерах і розгортання на сервері однією командою.',
        },
        ru: {
          title: 'LeadFlow CRM — Система учёта лидов на FastAPI',
          summary: 'Контейнеризованная CRM с публичным REST API для приёма заявок, строгой изоляцией менеджеров (RBAC), журналом аудита и KPI-дашбордом.',
          outcome: 'Готовый Docker/Nginx-деплой, автотесты на Pytest, аналитика конверсии и полная история изменений каждого лида.',
          problem: 'Отделу продаж требовалась быстрая self-hosted система для автоматического приёма заявок с сайта и строгого разграничения доступа между менеджерами.',
          solution: 'Разработан бэкенд на FastAPI + Pydantic с публичным API (POST /api/public/leads), интерактивным степпером статусов, журналом аудита изменений, KPI-дашбордом и конфигурацией Docker + Nginx.',
          result: 'Ни одной потерянной заявки, прозрачная статистика конверсии по менеджерам и развёртывание на сервере одной командой.',
        },
      },
    },
    {
      id: 'quota-monitor',
      category: 'software',
      code: 'APP: PYQT6 DESKTOP',
      stack: ['Python', 'PyQt6', 'Windows System Tray', 'Toast Notifications', 'PyInstaller'],
      i18n: {
        en: {
          title: 'AI Quota & Usage Desktop Monitor',
          summary: 'Native Windows desktop application for tracking real-time AI model usage quotas, reset timers, and low-balance threshold alerts.',
          outcome: 'Runs quietly in the system tray with custom vector circular progress rings and anti-spam Windows toast alerts.',
          problem: 'Power users working across multiple AI models had no lightweight way to monitor 5-hour and weekly quota limits without interrupting their workflow.',
          solution: 'Created a dark-themed PyQt6 application featuring custom-drawn circular progress indicators, background polling, configurable warning thresholds with cooldown protection, and Windows Registry autostart.',
          result: 'Instant visibility into remaining model capacity and timely low-quota notifications packaged as a standalone Windows executable.',
        },
        ua: {
          title: 'AI Quota & Usage — Десктопний монітор квот',
          summary: 'Нативний Windows-додаток на PyQt6 для відстеження лімітів AI-моделей у реальному часі, таймерів скидання та системних попереджень.',
          outcome: 'Працює у системному треї з векторними круговими індикаторами та нативними Windows-сповіщеннями.',
          problem: 'Активним користувачам AI-моделей бракувало легкого інструменту для контролю 5-годинних і тижневих лімітів без перемикання вікон.',
          solution: 'Розроблено тёмний PyQt6-інтерфейс із круговими векторними індикаторами квот, фоновим моніторингом, гнучкими порогами сповіщень (з cooldown-захистом) та інтеграцією в автозапуск Windows.',
          result: 'Миттєвий контроль залишку квот і своєчасні попередження у компактному десктоп-додатку.',
        },
        ru: {
          title: 'AI Quota & Usage — Десктопный монитор квот',
          summary: 'Нативное Windows-приложение на PyQt6 для мониторинга лимитов AI-моделей в реальном времени, таймеров сброса и системных уведомлений.',
          outcome: 'Работает в системном трее с векторными круговыми индикаторами и нативными Windows-уведомлениями.',
          problem: 'Активным пользователям AI-моделей не хватало лёгкого инструмента для контроля 5-часовых и недельных квот без переключения окон.',
          solution: 'Создано тёмное PyQt6-приложение с векторными круговыми индикаторами, фоновым мониторингом, настраиваемыми порогами предупреждений (с cooldown-защитой) и автозапуском Windows.',
          result: 'Мгновенный контроль оставшихся лимитов и своевременные уведомления в виде автономного десктоп-приложения.',
        },
      },
    },
    {
      id: 'work-timer',
      category: 'software',
      code: 'WIDGET: VECTOR LED',
      stack: ['Python', 'Custom Vector 7-Segment UI', 'JSON Persistence', 'Desktop Widget'],
      i18n: {
        en: {
          title: '7-Segment Floating Work Timer',
          summary: 'Minimalist always-on-top desktop time tracker with authentic vector 7-segment LED geometry, compact clock mode, and session history.',
          outcome: 'Distraction-free time tracking with instant compact/full toggling, custom color presets, and daily session logs.',
          problem: 'Standard browser timers get buried under CAD and IDE windows, making it hard to track focused billable sessions accurately.',
          solution: 'Built a transparent frameless Python desktop widget with beveled vector 7-segment digits, inactive ghost segments, double-click compact mode, custom color palette, and JSON session history.',
          result: 'Lightweight daily productivity tool with persistent settings and effortless keyboard/mouse control.',
        },
        ua: {
          title: 'Плаваючий 7-сегментний таймер робочого часу',
          summary: 'Мінімалістичний плаваючий віджет поверх вікон із векторним 7-сегментним LED-циферблатом, компактним режимом та історією сесій.',
          outcome: 'Зручний облік робочого часу без відволікань із пресетами кольорів і збереженням історії по датах.',
          problem: 'Браузерні таймери губляться під вікнами CAD та IDE, що заважає точно рахувати тривалість робочих сесій.',
          solution: 'Створено прозорий безрамковий Python-віджет із векторною 7-сегментною геометрією, компактним режимом по подвійному кліку, налаштуванням кольорів та JSON-сховищем історії.',
          result: 'Легкий щоденний інструмент для обліку часу з автозбереженням налаштувань та сесій.',
        },
        ru: {
          title: 'Плавающий 7-сегментный таймер рабочего времени',
          summary: 'Минималистичный плавающий виджет поверх окон с векторным 7-сегментным LED-циферблатом, компактным режимом и историей сессий.',
          outcome: 'Удобный учёт рабочего времени без отвлечений с цветовыми пресетами и сохранением истории по датам.',
          problem: 'Браузерные таймеры теряются под окнами CAD и IDE, мешая точно отслеживать длительность рабочих сессий.',
          solution: 'Разработан прозрачный безрамочный Python-виджет с векторной 7-сегментной геометрией, компактным режимом по двойному клику, палитрой цветов и JSON-историей сессий.',
          result: 'Лёгкий повседневный инструмент учёта времени с автосохранением прогресса и настроек.',
        },
      },
    },
  ];

  /* ------------------------------------------------------------------------
     Adapted Legacy Portfolio Archive Data
     ------------------------------------------------------------------------ */
  const ARCHIVE_DATA = {
    visualization: Array.from({ length: 9 }, (_, i) => {
      const n = String(i + 1).padStart(2, '0');
      return {
        type: 'image',
        src: `images/Visualization/gallery-Visualization-${n}-970x524.jpg`,
        label: `Visualization #${n}`,
      };
    }),
    hardsurface: Array.from({ length: 11 }, (_, i) => {
      const n = String(i + 1).padStart(2, '0');
      return {
        type: 'image',
        src: `images/HS/gallery-nature-${n}-970x524.jpg`,
        label: `Hard Surface #${n}`,
      };
    }),
    isometric: Array.from({ length: 8 }, (_, i) => {
      const n = String(i + 1).padStart(2, '0');
      return {
        type: 'image',
        src: `images/isometric/gallery-fashion-${n}-970x524.jpg`,
        label: `Isometric #${n}`,
      };
    }),
    practice: [
      {
        type: 'video',
        src: 'images/Practice/0001-0180_1.mp4',
        poster: 'images/Practice/gallery-city-01-970x524.jpg',
        label: '3D Animation Loop',
      },
      ...Array.from({ length: 8 }, (_, i) => {
        const n = String(i + 1).padStart(2, '0');
        return {
          type: 'image',
          src: `images/Practice/gallery-city-${n}-970x524.jpg`,
          label: `Practice #${n}`,
        };
      }),
    ],
    sketchfab: [
      { id: '7c2ec7bcd5a94dc8a482b6a5773b5260', label: 'Sketchfab Model #01' },
      { id: '3f99005c08fd4fbdbde571b61b0899cd', label: 'Sketchfab Model #02' },
      { id: 'ae5e1a7c8b6b4cc3888acf28598bc894', label: 'Sketchfab Model #03' },
      { id: '2d32f5967ea84b5dbc6a40396ff3c062', label: 'Sketchfab Model #04' },
      { id: '5e34a6d7256141afb2697884646e1f15', label: 'Sketchfab Model #05' },
      { id: '44c309c1ac9f4caf8c83ff31ff419786', label: 'Sketchfab Model #06' },
    ],
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let currentLang = detectInitialLanguage();
  let currentFilter = 'all';
  let currentArchiveTab = 'visualization';
  let activeProjectId = null;
  let lightboxItems = [];
  let lightboxIndex = 0;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'ua' || urlLang === 'uk') return 'ua';
    if (urlLang === 'ru') return 'ru';
    if (urlLang === 'en') return 'en';

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }

    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (const raw of langs) {
      const code = String(raw).toLowerCase();
      if (code.startsWith('uk') || code.startsWith('ua')) return 'ua';
      if (code.startsWith('ru')) return 'ru';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  function t(path) {
    const parts = path.split('.');
    let node = I18N[currentLang] || I18N.en;
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return path;
      }
    }
    return node;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Language Application
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, persist) {
    if (!I18N[lang]) return;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Ignore storage errors
      }
    }

    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderProjects();
    renderArchive();
    if (activeProjectId) {
      populateProjectModal(activeProjectId);
    }
  }

  /* ------------------------------------------------------------------------
     Portfolio Rendering & Filtering
     ------------------------------------------------------------------------ */
  function updateCounts() {
    const all = PROJECTS.length;
    const cad = PROJECTS.filter((p) => p.category === 'cad').length;
    const sw = PROJECTS.filter((p) => p.category === 'software').length;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    set('count-all', all);
    set('count-cad', cad);
    set('count-software', sw);

    // Sync archive tab counts dynamically
    document.querySelectorAll('#archive-tabs [data-archive]').forEach((btn) => {
      const key = btn.getAttribute('data-archive');
      const countEl = btn.querySelector('.filter-count');
      if (countEl && ARCHIVE_DATA[key]) {
        countEl.textContent = String(ARCHIVE_DATA[key].length);
      }
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list = currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === currentFilter);

    grid.innerHTML = list.map((project) => {
      const copy = project.i18n[currentLang] || project.i18n.en;
      const isCad = project.category === 'cad';
      const catLabel = isCad ? t('portfolio.catCad') : t('portfolio.catSoftware');
      const catClass = isCad ? 'project-cat--cad' : 'project-cat--software';

      const tagsHtml = project.stack
        .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
        .join('');

      return `
        <article class="project-card" data-project-id="${escapeHtml(project.id)}">
          <div class="project-top">
            <span class="project-cat ${catClass}">${escapeHtml(catLabel)}</span>
            <span class="project-code">${escapeHtml(project.code)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(copy.title)}</h3>
          <p class="project-summary">${escapeHtml(copy.summary)}</p>
          <p class="project-outcome">
            <strong>${escapeHtml(t('portfolio.resultLabel'))}</strong> ${escapeHtml(copy.outcome)}
          </p>
          <div class="tech-tags">${tagsHtml}</div>
          <div class="project-footer">
            <button type="button" class="project-detail-btn" data-open-project="${escapeHtml(project.id)}">
              <span>${escapeHtml(t('portfolio.viewCase'))}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Project Case Study Modal
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');

  function populateProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const copy = project.i18n[currentLang] || project.i18n.en;
    const isCad = project.category === 'cad';

    const catEl = document.getElementById('modal-cat');
    catEl.textContent = isCad ? t('portfolio.catCad') : t('portfolio.catSoftware');
    catEl.className = `project-cat ${isCad ? 'project-cat--cad' : 'project-cat--software'}`;

    document.getElementById('modal-title').textContent = copy.title;
    document.getElementById('modal-problem').textContent = copy.problem;
    document.getElementById('modal-solution').textContent = copy.solution;
    document.getElementById('modal-result').textContent = copy.result;

    document.getElementById('modal-stack').innerHTML = project.stack
      .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join('');
  }

  function openProjectModal(projectId) {
    activeProjectId = projectId;
    populateProjectModal(projectId);
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    activeProjectId = null;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Legacy 3D & Visualization Archive + Lightbox
     ------------------------------------------------------------------------ */
  function renderArchive() {
    const container = document.getElementById('archive-container');
    if (!container) return;

    if (currentArchiveTab === 'sketchfab') {
      const models = ARCHIVE_DATA.sketchfab;
      container.innerHTML = `
        <div class="sketchfab-grid">
          ${models.map((m) => `
            <div class="sketchfab-card">
              <div class="sketchfab-stage" data-sketchfab-id="${escapeHtml(m.id)}">
                <span class="project-code">${escapeHtml(m.label)}</span>
                <button type="button" class="btn btn-secondary btn-sm" data-load-sketchfab="${escapeHtml(m.id)}">
                  ${escapeHtml(t('archive.loadModel'))}
                </button>
              </div>
              <div class="sketchfab-meta">
                <span>${escapeHtml(m.label)}</span>
                <a href="https://sketchfab.com/models/${escapeHtml(m.id)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(t('archive.openSketchfab'))}
                </a>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    const items = ARCHIVE_DATA[currentArchiveTab] || [];
    container.innerHTML = `
      <div class="archive-grid">
        ${items.map((item, idx) => {
          if (item.type === 'video') {
            return `
              <button type="button" class="archive-item" data-lightbox-index="${idx}" aria-label="${escapeHtml(item.label)}">
                <img src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.label)}" loading="lazy" />
                <div class="archive-caption">
                  <span>${escapeHtml(item.label)}</span>
                  <span>${escapeHtml(t('archive.videoBadge'))}</span>
                </div>
              </button>
            `;
          }
          return `
            <button type="button" class="archive-item" data-lightbox-index="${idx}" aria-label="${escapeHtml(item.label)}">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.label)}" loading="lazy" />
              <div class="archive-caption">
                <span>${escapeHtml(item.label)}</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  const lightboxModal = document.getElementById('lightbox-modal');

  function renderLightboxItem() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    const mediaEl = document.getElementById('lightbox-media');
    const captionEl = document.getElementById('lightbox-caption');

    if (item.type === 'video') {
      mediaEl.innerHTML = `<video src="${escapeHtml(item.src)}" controls autoplay loop muted playsinline></video>`;
    } else {
      mediaEl.innerHTML = `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.label)}" />`;
    }
    captionEl.textContent = `${item.label} (${lightboxIndex + 1} / ${lightboxItems.length})`;
  }

  function openLightbox(items, index) {
    lightboxItems = items;
    lightboxIndex = index;
    renderLightboxItem();
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.getElementById('lightbox-media').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Language switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'), true);
      });
    });

    // Mobile nav toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('primary-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Portfolio filters
    const filterBar = document.getElementById('portfolio-filters');
    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentFilter = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('[data-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProjects();
      });
    }

    // Open project modal
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      projectsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open-project]');
        if (btn) {
          openProjectModal(btn.getAttribute('data-open-project'));
        }
      });
    }

    // Close project modal
    document.getElementById('modal-close').addEventListener('click', closeProjectModal);
    document.getElementById('modal-close-btn').addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });

    // Archive tabs
    const archiveTabs = document.getElementById('archive-tabs');
    if (archiveTabs) {
      archiveTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-archive]');
        if (!btn) return;
        currentArchiveTab = btn.getAttribute('data-archive');
        archiveTabs.querySelectorAll('[data-archive]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderArchive();
      });
    }

    // Archive clicks (Lightbox or Sketchfab lazy load)
    const archiveContainer = document.getElementById('archive-container');
    if (archiveContainer) {
      archiveContainer.addEventListener('click', (e) => {
        const sfBtn = e.target.closest('[data-load-sketchfab]');
        if (sfBtn) {
          const id = sfBtn.getAttribute('data-load-sketchfab');
          const stage = sfBtn.closest('.sketchfab-stage');
          if (stage && id) {
            stage.innerHTML = `<iframe title="Sketchfab 3D Model" src="https://sketchfab.com/models/${encodeURIComponent(id)}/embed?autostart=1" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>`;
          }
          return;
        }

        const itemBtn = e.target.closest('[data-lightbox-index]');
        if (itemBtn) {
          const idx = Number(itemBtn.getAttribute('data-lightbox-index'));
          const items = ARCHIVE_DATA[currentArchiveTab] || [];
          if (items[idx]) {
            openLightbox(items, idx);
          }
        }
      });
    }

    // Lightbox controls
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => {
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightboxItem();
    });
    document.getElementById('lightbox-next').addEventListener('click', () => {
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightboxItem();
    });
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (projectModal.classList.contains('is-open')) closeProjectModal();
        if (lightboxModal.classList.contains('is-open')) closeLightbox();
      } else if (lightboxModal.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') {
          lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
          renderLightboxItem();
        } else if (e.key === 'ArrowRight') {
          lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
          renderLightboxItem();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  updateCounts();
  bindEvents();
  applyLanguage(currentLang, false);
})();
