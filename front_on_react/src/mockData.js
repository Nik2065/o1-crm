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
      { id: 501, number: "ДОГ-24/015", date: "15.03.2024", status: "Завершен" },
      { id: 502, number: "ДОГ-25/008", date: "02.06.2025", status: "Действует" }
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
      { id: 503, number: "СТ-2025/10", date: "01.10.2025", status: "Расторгнут" }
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
    type: "Подготовить КП",
    description: "Обновить стоимость внедрения и отправить Дмитрию.",
    relationType: "Контакт",
    relationId: 201,
    assigneeId: 2,
    authorId: 1,
    createdAt: "10.11.2026",
    dueDate: "2026-11-17",
    priority: "Высокий",
    status: "В работе",
    completedAt: ""
  },
  {
    id: 302,
    title: "Проверить договор сопровождения",
    type: "Прочее",
    description: "Сверить дату продления и список услуг.",
    relationType: "Организация",
    relationId: 102,
    assigneeId: 1,
    authorId: 1,
    createdAt: "14.11.2026",
    dueDate: "2026-11-20",
    priority: "Обычный",
    status: "Новая",
    completedAt: ""
  },
  {
    id: 303,
    title: "Позвонить по новому запросу",
    type: "Звонок",
    description: "Уточнить потребности и количество пользователей.",
    relationType: "Организация",
    relationId: 103,
    assigneeId: 3,
    authorId: 1,
    createdAt: "14.11.2026",
    dueDate: "2026-11-15",
    priority: "Высокий",
    status: "На паузе",
    completedAt: ""
  },
  {
    id: 304,
    title: "Подготовить шаблон письма",
    type: "Прочее",
    description: "Сделать общий шаблон для отправки КП.",
    relationType: "Без связи",
    relationId: null,
    assigneeId: 2,
    authorId: 2,
    createdAt: "15.11.2026",
    dueDate: "2026-11-22",
    priority: "Низкий",
    status: "Завершена",
    completedAt: "2026-11-18"
  },
  {
    id: 305,
    title: "Согласовать время встречи",
    description: "Встреча перенесена по просьбе клиента.",
    type: "Встреча",
    relationType: "Организация",
    relationId: 101,
    assigneeId: 2,
    authorId: 1,
    createdAt: "16.11.2026",
    dueDate: "2026-11-19",
    priority: "Низкий",
    status: "Отменена",
    completedAt: ""
  },
  {
    id: 306,
    title: "Подтвердить время встречи с заказчиком",
    type: "Звонок",
    description: "Связаться с заказчиком и подтвердить время встречи.",
    relationType: "Организация",
    relationId: 101,
    assigneeId: 1,
    authorId: 2,
    createdAt: "12.12.2026",
    dueDate: "2026-12-12",
    priority: "Обычный",
    status: "В работе",
    completedAt: ""
  },
  {
    id: 307,
    title: "Подготовить материалы к презентации",
    type: "Прочее",
    description: "Собрать материалы по проекту для презентации клиенту.",
    relationType: "Организация",
    relationId: 102,
    assigneeId: 2,
    authorId: 1,
    createdAt: "12.12.2026",
    dueDate: "2026-12-13",
    priority: "Обычный",
    status: "Новая",
    completedAt: ""
  },
  {
    id: 308,
    title: "Подтвердить требования по проекту",
    type: "Звонок",
    description: "Уточнить у контактного лица требования к проекту.",
    relationType: "Контакт",
    relationId: 201,
    assigneeId: 2,
    authorId: 1,
    createdAt: "24.11.2026",
    dueDate: "2026-11-26",
    priority: "Обычный",
    status: "Завершена",
    completedAt: "2026-11-26"
  },
  {
    id: 309,
    title: "Сообщить о сроках подготовки КП",
    type: "Звонок",
    description: "Связаться с заказчиком и сообщить срок отправки предложения.",
    relationType: "Контакт",
    relationId: 202,
    assigneeId: 1,
    authorId: 2,
    createdAt: "25.11.2026",
    dueDate: "2026-11-27",
    priority: "Обычный",
    status: "Завершена",
    completedAt: "2026-11-27"
  },
  {
    id: 310,
    title: "Встреча по проекту освещения",
    type: "Встреча",
    description: "Обсудить этапы и сроки проектирования.",
    relationType: "Организация",
    relationId: 101,
    assigneeId: 2,
    authorId: 1,
    createdAt: "27.11.2026",
    dueDate: "2026-11-28",
    priority: "Обычный",
    status: "Завершена",
    completedAt: "2026-11-28"
  },
  {
    id: 311,
    title: "Встреча с командой Север Трейд",
    type: "Встреча",
    description: "Согласовать исходные данные и распределение работ.",
    relationType: "Организация",
    relationId: 102,
    assigneeId: 3,
    authorId: 1,
    createdAt: "30.11.2026",
    dueDate: "2026-12-01",
    priority: "Обычный",
    status: "Завершена",
    completedAt: "2026-12-01"
  }
];

export const constructionObjects = [
  {
    id: 1,
    organizationId: 102,
    name: "Жилой комплекс «Северный парк»",
    status: "Планируется",
    designContractors: "ООО «АрхПроект», ООО «ГрадСервис»",
    workContractors: "ООО «МонолитСтрой», ООО «СеверСтрой», ООО «ИнжСети»"
  },
  {
    id: 2,
    organizationId: 101,
    name: "Бизнес-центр «Волга»",
    status: "Строится",
    designContractors: "ООО «ГрадПроект», ООО «ПроектПлюс», ООО «ИнжПроект»",
    workContractors: "ООО «ВолгаСтрой», ООО «СтройМонтаж»"
  },
  {
    id: 3,
    organizationId: 103,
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

export const commercialProposalsInProgress = [
  {
    id: 801,
    number: "КП-2026-041",
    title: "Проект освещения в Ульяновске",
    organization: "ООО Ромашка",
    createdAt: "24.11.2026",
    managerId: 2,
    amount: "1 450 000 ₽",
    contract: "—"
  },
  {
    id: 802,
    number: "КП-2026-046",
    title: "Модернизация системы вентиляции",
    organization: "ООО Вектор",
    createdAt: "27.11.2026",
    managerId: 3,
    amount: "2 180 000 ₽",
    contract: "—"
  }
];

export const commercialProposalsWithContracts = [
  {
    id: 803,
    number: "КП-2026-033",
    title: "Проектирование производственного корпуса",
    organization: "ООО Технопарк",
    createdAt: "15.11.2026",
    managerId: 2,
    amount: "3 750 000 ₽",
    contract: "36-26 Комплекс проектных услуг"
  },
  {
    id: 804,
    number: "КП-2026-034",
    title: "Обследование инженерных сетей",
    organization: "ГК Маяк",
    createdAt: "16.11.2026",
    managerId: 3,
    amount: "980 000 ₽",
    contract: "37-26 Техническое обследование"
  },
  {
    id: 805,
    number: "КП-2026-038",
    title: "Проект благоустройства территории",
    organization: "ООО Городские решения",
    createdAt: "20.11.2026",
    managerId: 4,
    amount: "2 640 000 ₽",
    contract: "38-26 Проектные работы"
  }
];

export const commercialProposalArchive = [
  {
    id: 806,
    number: "КП-2026-012",
    title: "Реконструкция торгового центра",
    organization: "ООО Стандарт",
    createdAt: "08.10.2026",
    managerId: 2,
    amount: "4 300 000 ₽",
    contract: "—"
  },
  {
    id: 807,
    number: "КП-2026-014",
    title: "Проектирование складского комплекса",
    organization: "АО РегионСнаб",
    createdAt: "12.10.2026",
    managerId: 3,
    amount: "3 100 000 ₽",
    contract: "—"
  },
  {
    id: 808,
    number: "КП-2026-017",
    title: "Проект внутренней отделки офиса",
    organization: "ООО Новый формат",
    createdAt: "16.10.2026",
    managerId: 4,
    amount: "1 280 000 ₽",
    contract: "—"
  },
  {
    id: 809,
    number: "КП-2026-019",
    title: "Проект системы пожарной безопасности",
    organization: "АО ВолгаСтрой",
    createdAt: "21.10.2026",
    managerId: 2,
    amount: "860 000 ₽",
    contract: "—"
  },
  {
    id: 810,
    number: "КП-2026-022",
    title: "Авторский надзор бизнес-центра",
    organization: "ООО Альфа Девелопмент",
    createdAt: "28.10.2026",
    managerId: 3,
    amount: "720 000 ₽",
    contract: "—"
  },
  {
    id: 811,
    number: "КП-2026-025",
    title: "Проект наружного освещения",
    organization: "ООО ПрофСтрой",
    createdAt: "02.11.2026",
    managerId: 4,
    amount: "1 090 000 ₽",
    contract: "—"
  },
  {
    id: 812,
    number: "КП-2026-028",
    title: "Проект реконструкции офисного здания",
    organization: "ООО Монолит",
    createdAt: "05.11.2026",
    managerId: 2,
    amount: "2 950 000 ₽",
    contract: "—"
  },
  {
    id: 813,
    number: "КП-2026-030",
    title: "Проект модернизации фасада",
    organization: "ООО Перспектива",
    createdAt: "09.11.2026",
    managerId: 3,
    amount: "1 870 000 ₽",
    contract: "—"
  },
  {
    id: 814,
    number: "КП-2026-032",
    title: "Рабочая документация жилого комплекса",
    organization: "ООО Северный квартал",
    createdAt: "12.11.2026",
    managerId: 4,
    amount: "5 200 000 ₽",
    contract: "—"
  }
];

export const contactAnalyticsEntries = [
  {
    id: 901,
    name: "Андрей Беляев",
    position: "Генеральный директор",
    addedAt: "2026-11-24",
    managerId: 2,
    becamePotentialClient: false,
    proposalIssued: false,
    proposalAmount: 0
  },
  {
    id: 902,
    name: "Мария Смирнова",
    position: "Руководитель проектов",
    addedAt: "2026-11-25",
    managerId: 1,
    becamePotentialClient: true,
    proposalIssued: false,
    proposalAmount: 0
  },
  {
    id: 903,
    name: "Денис Волков",
    position: "Технический директор",
    addedAt: "2026-11-26",
    managerId: 2,
    becamePotentialClient: true,
    proposalIssued: true,
    proposalAmount: 1250000
  },
  {
    id: 904,
    name: "Елена Захарова",
    position: "Специалист по закупкам",
    addedAt: "2026-11-27",
    managerId: 1,
    becamePotentialClient: false,
    proposalIssued: true,
    proposalAmount: 480000
  },
  {
    id: 905,
    name: "Сергей Фомин",
    position: "Коммерческий директор",
    addedAt: "2026-11-28",
    managerId: 3,
    becamePotentialClient: true,
    proposalIssued: true,
    proposalAmount: 2200000
  },
  {
    id: 906,
    name: "Ольга Миронова",
    position: "Руководитель отдела развития",
    addedAt: "2026-12-01",
    managerId: 2,
    becamePotentialClient: false,
    proposalIssued: false,
    proposalAmount: 0
  },
  {
    id: 907,
    name: "Павел Громов",
    position: "Главный инженер",
    addedAt: "2026-12-02",
    managerId: 1,
    becamePotentialClient: true,
    proposalIssued: false,
    proposalAmount: 0
  },
  {
    id: 908,
    name: "Ирина Козлова",
    position: "Менеджер по развитию",
    addedAt: "2026-10-03",
    managerId: 1,
    becamePotentialClient: false,
    proposalIssued: false,
    proposalAmount: 0
  },
  {
    id: 909,
    name: "Михаил Егоров",
    position: "Руководитель строительства",
    addedAt: "2026-10-20",
    managerId: 2,
    becamePotentialClient: true,
    proposalIssued: true,
    proposalAmount: 900000
  },
  {
    id: 910,
    name: "Татьяна Лебедева",
    position: "Архитектор",
    addedAt: "2026-11-03",
    managerId: 3,
    becamePotentialClient: false,
    proposalIssued: true,
    proposalAmount: 650000
  }
];
