export const users = [
  {
    id: 1,
    name: "Анна Мельникова",
    email: "anna.melnikova@example.com",
    role: "Руководитель",
    status: "Активен",
    lastLogin: "16.11.2026 09:40"
  },
  {
    id: 2,
    name: "Илья Сафонов",
    email: "ilya.safonov@example.com",
    role: "Менеджер",
    status: "Активен",
    lastLogin: "16.11.2026 10:12"
  },
  {
    id: 3,
    name: "Мария Орлова",
    email: "maria.orlova@example.com",
    role: "Менеджер",
    status: "Приглашен",
    lastLogin: "-"
  },
  {
    id: 4,
    name: "Павел Ким",
    email: "pavel.kim@example.com",
    role: "Менеджер",
    status: "Заблокирован",
    lastLogin: "05.11.2026 17:22"
  }
];

export const organizations = [
  {
    id: 101,
    name: "ООО Ромашка",
    shortName: "Ромашка",
    fullName: "Общество с ограниченной ответственностью «Ромашка»",
    inn: "7701456789",
    phone: "+7 495 120-45-10",
    email: "office@romashka.ru",
    site: "romashka.ru",
    address: "Москва, ул. Лесная, 12",
    legalAddress: "Москва, ул. Лесная, 12",
    organizationType: "Генподрядчик",
    customerPriority: "Высокий",
    status: "В работе",
    managerId: 2,
    comment: "Интересуются внедрением CRM для отдела продаж.",
    previousContracts: [
      { id: 501, number: "ДОГ-24/015", date: "15.03.2024" },
      { id: 502, number: "ДОГ-25/008", date: "02.06.2025" }
    ],
    comments: [
      { id: 601, date: "16.11.2026", text: "Интересуются внедрением CRM для отдела продаж.", authorId: 2 },
      { id: 602, date: "12.11.2026", text: "Отправлено коммерческое предложение.", authorId: 2 }
    ]
  },
  {
    id: 102,
    name: "АО Север Трейд",
    shortName: "Север Трейд",
    fullName: "Акционерное общество «Север Трейд»",
    inn: "7802567781",
    phone: "+7 812 210-30-22",
    email: "info@sever-trade.ru",
    site: "sever-trade.ru",
    address: "Санкт-Петербург, Невский пр., 80",
    legalAddress: "Санкт-Петербург, Невский пр., 80",
    organizationType: "Конечный заказчик",
    customerPriority: "Средний",
    status: "Клиент",
    managerId: 1,
    comment: "Договор на сопровождение до конца года.",
    previousContracts: [
      { id: 503, number: "СТ-2025/10", date: "01.10.2025" }
    ],
    comments: [
      { id: 603, date: "13.11.2026", text: "Договор на сопровождение до конца года.", authorId: 1 }
    ]
  },
  {
    id: 103,
    name: "ИП Волкова Елена",
    shortName: "ИП Волкова",
    fullName: "Индивидуальный предприниматель Волкова Елена",
    inn: "503401234567",
    phone: "+7 916 333-18-44",
    email: "volkova@example.com",
    site: "-",
    address: "Мытищи, Олимпийский пр., 9",
    legalAddress: "Мытищи, Олимпийский пр., 9",
    organizationType: "Конечный заказчик",
    customerPriority: "Низкий",
    status: "Новый",
    managerId: 3,
    comment: "Запросили коммерческое предложение.",
    previousContracts: [],
    comments: [
      { id: 604, date: "16.11.2026", text: "Запросили коммерческое предложение.", authorId: 3 }
    ]
  }
];

export const contacts = [
  {
    id: 201,
    organizationId: 101,
    name: "Дмитрий Кравцов",
    position: "Коммерческий директор",
    role: "ЛПР",
    employeeStatus: "Действующий",
    phone: "+7 925 880-19-45",
    email: "d.kravtsov@romashka.ru",
    messenger: "Telegram @d_kravtsov",
    createdAt: "15.10.2026",
    comments: [
      { id: 701, date: "14.11.2026", text: "Согласовать дату отправки обновленного предложения.", authorId: 2 }
    ]
  },
  {
    id: 202,
    organizationId: 101,
    name: "Ольга Рябова",
    position: "Финансовый менеджер",
    role: "Организатор тендера",
    employeeStatus: "Действующий",
    phone: "+7 925 200-33-55",
    email: "o.ryabova@romashka.ru",
    messenger: "WhatsApp",
    createdAt: "12.11.2026",
    comments: [
      { id: 702, date: "13.11.2026", text: "Направить договор на проверку финансовому отделу.", authorId: 1 }
    ]
  },
  {
    id: 203,
    organizationId: 102,
    name: "Сергей Лапин",
    position: "Руководитель продаж",
    role: "ЛПР",
    employeeStatus: "Действующий",
    phone: "+7 921 450-88-10",
    email: "s.lapin@sever-trade.ru",
    messenger: "Telegram @lapin_sales",
    createdAt: "03.11.2026",
    comments: []
  },
  {
    id: 204,
    organizationId: null,
    name: "Алина Морозова",
    position: "Предприниматель",
    role: "ЛПР",
    employeeStatus: "Действующий",
    phone: "+7 999 140-77-01",
    email: "alina.morozova@example.com",
    messenger: "Telegram @amorozova",
    createdAt: "16.11.2026",
    comments: []
  }
];

export const tasks = [
  {
    id: 301,
    title: "Отправить уточненное КП",
    description: "Обновить стоимость внедрения и отправить Дмитрию.",
    relationType: "Контакт",
    relationId: 201,
    assigneeId: 2,
    authorId: 1,
    createdAt: "10.11.2026",
    dueDate: "2026-11-17",
    priority: "Высокий",
    status: "В работе"
  },
  {
    id: 302,
    title: "Проверить договор сопровождения",
    description: "Сверить дату продления и список услуг.",
    relationType: "Организация",
    relationId: 102,
    assigneeId: 1,
    authorId: 1,
    createdAt: "14.11.2026",
    dueDate: "2026-11-20",
    priority: "Обычный",
    status: "Новая"
  },
  {
    id: 303,
    title: "Позвонить по новому запросу",
    description: "Уточнить потребности и количество пользователей.",
    relationType: "Организация",
    relationId: 103,
    assigneeId: 3,
    authorId: 1,
    createdAt: "14.11.2026",
    dueDate: "2026-11-15",
    priority: "Высокий",
    status: "Просрочена"
  },
  {
    id: 304,
    title: "Подготовить шаблон письма",
    description: "Сделать общий шаблон для отправки КП.",
    relationType: "Без связи",
    relationId: null,
    assigneeId: 2,
    authorId: 2,
    createdAt: "15.11.2026",
    dueDate: "2026-11-22",
    priority: "Низкий",
    status: "Новая"
  }
];

export const constructionObjects = [
  {
    id: 1,
    name: "Жилой комплекс «Северный парк»",
    status: "Планируется",
    designContractors: "ООО «АрхПроект», ООО «ГрадСервис»",
    workContractors: "ООО «МонолитСтрой», ООО «СеверСтрой», ООО «ИнжСети»"
  },
  {
    id: 2,
    name: "Бизнес-центр «Волга»",
    status: "Строится",
    designContractors: "ООО «ГрадПроект», ООО «ПроектПлюс», ООО «ИнжПроект»",
    workContractors: "ООО «ВолгаСтрой», ООО «СтройМонтаж»"
  },
  {
    id: 3,
    name: "Школа № 24",
    status: "Строительство завершено",
    designContractors: "ООО «ПрофПроект», ООО «ШколаПроект»",
    workContractors: "ООО «ТехСтрой», ООО «СтройКонтроль», ООО «Инженерные решения»"
  }
];

export const clientFiles = [
  {
    id: 401,
    organizationId: 101,
    contactId: 201,
    title: "КП Ромашка внедрение CRM v2.pdf",
    type: "Коммерческое предложение",
    uploadedById: 2,
    uploadedAt: "12.11.2026 15:34",
    size: "842 КБ",
    comment: "Отправлено Дмитрию по email после правки стоимости."
  },
  {
    id: 402,
    organizationId: 101,
    contactId: 202,
    title: "Договор Ромашка проект.docx",
    type: "Договор",
    uploadedById: 1,
    uploadedAt: "13.11.2026 11:05",
    size: "128 КБ",
    comment: "Черновик договора для согласования с финансами."
  },
  {
    id: 403,
    organizationId: 102,
    contactId: 203,
    title: "Акт Север Трейд октябрь.pdf",
    type: "Акт",
    uploadedById: 1,
    uploadedAt: "03.11.2026 18:20",
    size: "390 КБ",
    comment: "Закрывающий документ за октябрь."
  },
  {
    id: 404,
    organizationId: 103,
    contactId: null,
    title: "КП Волкова базовый пакет.pdf",
    type: "Коммерческое предложение",
    uploadedById: 3,
    uploadedAt: "16.11.2026 12:18",
    size: "510 КБ",
    comment: "Первичная версия, отправка еще не подтверждена."
  }
];

export const noteEntries = [
  {
    id: 701,
    name: "Андрей Беляев",
    position: "Генеральный директор",
    phone: "+7 (901) 555-01-20",
    email: "a.belyaev@example.com",
    whatsapp: "+7 (901) 555-01-20",
    telegram: "@belyaev_demo"
  },
  {
    id: 702,
    name: "Мария Смирнова",
    position: "Руководитель проектов",
    phone: "+7 (901) 555-02-31",
    email: "m.smirnova@example.com",
    whatsapp: "+7 (901) 555-02-31",
    telegram: "@smirnova_demo"
  },
  {
    id: 703,
    name: "Денис Волков",
    position: "Технический директор",
    phone: "+7 (901) 555-03-42",
    email: "d.volkov@example.com",
    whatsapp: "+7 (901) 555-03-42",
    telegram: "@volkov_demo"
  },
  {
    id: 704,
    name: "Елена Захарова",
    position: "Специалист по закупкам",
    phone: "+7 (901) 555-04-53",
    email: "e.zakharova@example.com",
    whatsapp: "+7 (901) 555-04-53",
    telegram: "@zakharova_demo"
  }
];

export const potentialClientEntries = [
  {
    id: 711,
    name: "Сергей Фомин",
    position: "Коммерческий директор",
    phone: "+7 (901) 555-11-20",
    email: "s.fomin@example.com",
    whatsapp: "+7 (901) 555-11-20",
    telegram: "@fomin_demo"
  },
  {
    id: 712,
    name: "Ольга Миронова",
    position: "Руководитель отдела развития",
    phone: "+7 (901) 555-12-31",
    email: "o.mironova@example.com",
    whatsapp: "+7 (901) 555-12-31",
    telegram: "@mironova_demo"
  },
  {
    id: 713,
    name: "Павел Громов",
    position: "Главный инженер",
    phone: "+7 (901) 555-13-42",
    email: "p.gromov@example.com",
    whatsapp: "+7 (901) 555-13-42",
    telegram: "@gromov_demo"
  }
];

export const archivedContactEntries = [
  {
    id: 721,
    name: "Ирина Козлова",
    position: "Менеджер по развитию",
    phone: "+7 (901) 555-21-20",
    email: "i.kozlova@example.com",
    whatsapp: "+7 (901) 555-21-20",
    telegram: "@kozlova_demo"
  },
  {
    id: 722,
    name: "Михаил Егоров",
    position: "Руководитель строительства",
    phone: "+7 (901) 555-22-31",
    email: "m.egorov@example.com",
    whatsapp: "+7 (901) 555-22-31",
    telegram: "@egorov_demo"
  },
  {
    id: 723,
    name: "Татьяна Лебедева",
    position: "Архитектор",
    phone: "+7 (901) 555-23-42",
    email: "t.lebedeva@example.com",
    whatsapp: "+7 (901) 555-23-42",
    telegram: "@lebedeva_demo"
  }
];
