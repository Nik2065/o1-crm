import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import {
  archivedContactEntries,
  clientFiles,
  contactAnalyticsEntries,
  constructionObjects,
  commercialProposalArchive,
  commercialProposalsInProgress,
  commercialProposalsWithContracts,
  contacts,
  noteEntries,
  organizations,
  potentialClientEntries,
  tasks,
  users
} from "./mockData";

const tabs = [
  { id: "notes", label: "Намётки" },
  { id: "commercial-proposals", label: "Коммерческие предложения" },
  { id: "clients", label: "Организации и контакты" },
  { id: "files", label: "Файлы клиента" },
  { id: "tasks", label: "Задачи" },
  { id: "construction-sites", label: "Строительные объекты" },
  { id: "users", label: "Пользователи" },
  { id: "auth", label: "Вход и доступ" },
  { id: "sales", label: "Продажи:удалить", dividerBefore: true }
];

const salesStages = [
  {
    id: "proposal-discussion",
    title: "Обсуждение КП",
    leads: [{
      id: 1,
      organization: "ООО Ромашка",
      proposal: "43-65-Проект освещения в Ульяновске",
      contract: "32-26 Услуги проектирования",
      activeTasks: 1,
      completedTasks: 3
    }, {
      id: 2,
      organization: "ООО Вектор",
      proposal: "44-12-Модернизация системы вентиляции",
      contract: "33-26 Проектные работы",
      activeTasks: 2,
      completedTasks: 1
    }]
  },
  {
    id: "proposal-sent",
    title: "Выслано КП",
    leads: [{
      id: 3,
      organization: "АО СтройИнвест",
      proposal: "45-08-Проект электроснабжения склада",
      contract: "34-26 Инженерное проектирование",
      activeTasks: 1,
      completedTasks: 2
    }, {
      id: 4,
      organization: "ООО Северный квартал",
      proposal: "45-19-Рабочая документация жилого комплекса",
      contract: "35-26 Разработка документации",
      activeTasks: 2,
      completedTasks: 2
    }]
  },
  {
    id: "documents-signed",
    title: "Документы подписаны",
    leads: [{
      id: 5,
      organization: "ООО Технопарк",
      proposal: "46-03-Проектирование производственного корпуса",
      contract: "36-26 Комплекс проектных услуг",
      activeTasks: 3,
      completedTasks: 2
    }, {
      id: 6,
      organization: "ГК Маяк",
      proposal: "46-11-Обследование инженерных сетей",
      contract: "37-26 Техническое обследование",
      activeTasks: 1,
      completedTasks: 4
    }]
  },
  {
    id: "work-in-progress",
    title: "Ведутся работы",
    leads: [{
      id: 7,
      organization: "ООО Городские решения",
      proposal: "47-02-Проект благоустройства территории",
      contract: "38-26 Проектные работы",
      activeTasks: 4,
      completedTasks: 5
    }, {
      id: 8,
      organization: "ЗАО Энергосервис",
      proposal: "47-15-Реконструкция теплового пункта",
      contract: "39-26 Проектирование инженерных систем",
      activeTasks: 2,
      completedTasks: 6
    }]
  },
  {
    id: "acts-signing",
    title: "На подписании актов",
    leads: [{
      id: 9,
      organization: "ООО Альфа Девелопмент",
      proposal: "48-04-Авторский надзор бизнес-центра",
      contract: "40-26 Авторский надзор",
      activeTasks: 1,
      completedTasks: 8
    }]
  },
  {
    id: "completed",
    title: "Выполнено",
    leads: [{
      id: 10,
      organization: "ООО ПрофСтрой",
      proposal: "48-21-Проект наружного освещения",
      contract: "41-26 Проектирование освещения",
      activeTasks: 0,
      completedTasks: 7
    }, {
      id: 11,
      organization: "ООО Монолит",
      proposal: "49-02-Проект реконструкции офисного здания",
      contract: "42-26 Комплексное проектирование",
      activeTasks: 0,
      completedTasks: 6
    }, {
      id: 12,
      organization: "АО ВолгаСтрой",
      proposal: "49-17-Проект системы пожарной безопасности",
      contract: "43-26 Проектирование систем безопасности",
      activeTasks: 0,
      completedTasks: 5
    }, {
      id: 13,
      organization: "ООО Комфорт Плюс",
      proposal: "50-06-Проект внутреннего освещения бизнес-центра",
      contract: "44-26 Проектирование освещения",
      activeTasks: 0,
      completedTasks: 9
    }]
  },
  {
    id: "rejected",
    title: "Отказ",
    leads: [{
      id: 14,
      organization: "ООО Стандарт",
      proposal: "50-14-Проект реконструкции торгового центра",
      contract: "45-26 Проектные работы",
      activeTasks: 0,
      completedTasks: 2
    }, {
      id: 15,
      organization: "АО РегионСнаб",
      proposal: "50-22-Проектирование складского комплекса",
      contract: "46-26 Инженерное проектирование",
      activeTasks: 0,
      completedTasks: 1
    }, {
      id: 16,
      organization: "ООО Новый формат",
      proposal: "51-03-Проект внутренней отделки офиса",
      contract: "47-26 Проектирование интерьеров",
      activeTasks: 0,
      completedTasks: 3
    }]
  },
  {
    id: "follow-up-later",
    title: "Продолжить работу позже",
    leads: [{
      id: 17,
      organization: "ООО Перспектива",
      proposal: "51-18-Проект модернизации фасада",
      contract: "48-26 Разработка проекта",
      activeTasks: 1,
      completedTasks: 2
    }]
  }
];

function userName(id) {
  return users.find((user) => user.id === id)?.name || "-";
}

function orgName(id) {
  return organizations.find((org) => org.id === id)?.name || "-";
}

function contactName(id) {
  return contacts.find((contact) => contact.id === id)?.name || "-";
}

function getOrganizationIdFromUrl() {
  const value = new URLSearchParams(window.location.search).get("organizationId");
  if (!value) return null;

  const id = Number(value);
  return organizations.some((organization) => organization.id === id) ? id : null;
}

function statusClass(status) {
  const map = {
    "В работе": "text-bg-primary",
    Клиент: "text-bg-success",
    Новый: "text-bg-info",
    Новая: "text-bg-secondary",
    Планируется: "text-bg-info",
    Выполнена: "text-bg-success",
    Строится: "text-bg-primary",
    "Строительство завершено": "text-bg-success",
    Действует: "text-bg-success",
    Завершен: "text-bg-secondary",
    Расторгнут: "text-bg-danger",
    Договор: "text-bg-success",
    Архив: "text-bg-secondary",
    Просрочена: "text-bg-danger",
    Активен: "text-bg-success",
    Приглашен: "text-bg-warning",
    Заблокирован: "text-bg-dark"
  };
  return map[status] || "text-bg-light";
}

function employeeStatusClass(status) {
  return status === "Бывший" ? "employee-status-former" : "employee-status-active";
}

function formatPhoneNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";

  let formatted = `+${digits[0]}`;
  if (digits.length > 1) formatted += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 4) formatted += ")";
  if (digits.length > 4) formatted += ` ${digits.slice(4, 7)}`;
  if (digits.length > 7) formatted += `-${digits.slice(7, 9)}`;
  if (digits.length > 9) formatted += `-${digits.slice(9, 11)}`;

  return formatted;
}

function priorityClass(priority) {
  const map = {
    Высокий: "text-bg-danger",
    Обычный: "text-bg-primary",
    Низкий: "text-bg-secondary"
  };
  return map[priority] || "text-bg-light";
}

function App() {
  const [activeTab, setActiveTab] = useState("notes");

  return (
    <div className="app-shell">
      <AppHeader />
      <div className="app-body">
        <aside className="sidebar">
          <nav className="nav flex-column gap-1" aria-label="Основная навигация">
            {tabs.map((tab) => (
              <React.Fragment key={tab.id}>
                {tab.dividerBefore && <div className="nav-divider" aria-hidden="true" />}
                <button
                  className={`nav-link text-start ${activeTab === tab.id ? "active" : ""}`}
                  type="button"
                  aria-current={activeTab === tab.id ? "page" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              </React.Fragment>
            ))}
          </nav>
        </aside>

        <main className="content">
          {activeTab === "notes" && <NotesPage />}
          {activeTab === "commercial-proposals" && <CommercialProposalsPage />}
          {activeTab === "sales" && <SalesPage />}
          {activeTab === "clients" && <ClientsPage />}
          {activeTab === "files" && <FilesPage />}
          {activeTab === "tasks" && <TasksPage />}
          {activeTab === "construction-sites" && <ConstructionSitesPage />}
          {activeTab === "users" && <UsersPage />}
          {activeTab === "auth" && <AuthPage />}
        </main>
      </div>
      <AppFooter />
    </div>
  );
}

function NotesPage() {
  const [activeNotesTab, setActiveNotesTab] = useState("notes");
  const emptyContact = { name: "", position: "", phone: "", email: "", whatsapp: "", telegram: "" };
  const [contactForm, setContactForm] = useState(emptyContact);
  const [notes, setNotes] = useState(noteEntries);
  const [contactAnalytics, setContactAnalytics] = useState(contactAnalyticsEntries);
  const [showExtraFields, setShowExtraFields] = useState(false);
  const fields = [
    { name: "name", label: "Имя", type: "text", required: true },
    { name: "position", label: "Должность", type: "text" },
    { name: "phone", label: "Номер телефона", type: "tel" },
    { name: "email", label: "Email", type: "email" },
    { name: "whatsapp", label: "WhatsApp", type: "tel" },
    { name: "telegram", label: "Telegram", type: "text" }
  ];

  const addContact = (event) => {
    event.preventDefault();
    const today = new Date();
    const addedAt = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
    const newContact = {
      ...contactForm,
      id: Date.now(),
      addedAt,
      managerId: 1,
      becamePotentialClient: false,
      proposalIssued: false,
      proposalAmount: 0
    };
    setNotes((currentNotes) => [newContact, ...currentNotes]);
    setContactAnalytics((currentEntries) => [newContact, ...currentEntries]);
    setContactForm(emptyContact);
    setShowExtraFields(false);
  };

  const renderField = (field) => (
    <label className="notes-contact-field" htmlFor={`notes-${field.name}`} key={field.name}>
      <span>{field.label}</span>
      <input
        className="form-control"
        id={`notes-${field.name}`}
        type={field.type}
        value={contactForm[field.name]}
        required={field.required || false}
        onChange={(event) => setContactForm({ ...contactForm, [field.name]: event.target.value })}
      />
    </label>
  );

  return (
    <section className="page-section">
      <div className="section-header">
        <h2>Намётки</h2>
      </div>
      <div className="crm-tabs" role="tablist" aria-label="Разделы намёток">
        <button
          id="notes-list-tab"
          className={`crm-tab ${activeNotesTab === "notes" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeNotesTab === "notes"}
          aria-controls="notes-list-panel"
          onClick={() => setActiveNotesTab("notes")}
        >
          Намётки
        </button>
        <button
          id="notes-analytics-tab"
          className={`crm-tab ${activeNotesTab === "analytics" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeNotesTab === "analytics"}
          aria-controls="notes-analytics-panel"
          onClick={() => setActiveNotesTab("analytics")}
        >
          Аналитика по контактам
        </button>
      </div>

      <div
        id="notes-list-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="notes-list-tab"
        hidden={activeNotesTab !== "notes"}
      >
        <div className="row">
          <div className="col-12 col-sm-6 col-md-5 col-lg-5 col-xxl-4">
            <form className="panel notes-contact-form" onSubmit={addContact}>
              <div className="notes-contact-fields">
                {fields.slice(0, 2).map(renderField)}
              </div>
              <div className="notes-contact-actions">
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  aria-expanded={showExtraFields}
                  aria-controls="notes-extra-fields"
                  onClick={() => setShowExtraFields((shown) => !shown)}
                >
                  {showExtraFields ? "Скрыть поля" : "Дополнительные поля"}
                </button>
                <button className="btn btn-primary" type="submit">Добавить</button>
              </div>
              <div id="notes-extra-fields" className="notes-contact-fields notes-contact-extra-fields" hidden={!showExtraFields}>
                {fields.slice(2).map(renderField)}
              </div>
            </form>
          </div>
        </div>

        <div className="notes-tables">
          <NotesContactTable title="Намётки" entries={notes} />
          <NotesContactTable title="Потенциальные клиенты" entries={potentialClientEntries} />
          <NotesContactTable title="Архив" entries={archivedContactEntries} />
        </div>
      </div>
      <div
        id="notes-analytics-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="notes-analytics-tab"
        hidden={activeNotesTab !== "analytics"}
      >
        <ContactAnalytics entries={contactAnalytics} />
      </div>
    </section>
  );
}

function NotesContactTable({ title, entries }) {
  const columns = [
    ["name", "Имя"],
    ["position", "Должность"],
    ["phone", "Номер телефона"],
    ["email", "Email"],
    ["whatsapp", "WhatsApp"],
    ["telegram", "Telegram"]
  ];

  return (
    <section className="notes-table-section">
      <h3>{title}</h3>
      <div className="panel notes-table-panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0 notes-table">
            <thead>
              <tr>{columns.map(([, label]) => <th scope="col" key={label}>{label}</th>)}</tr>
            </thead>
            <tbody>
              {entries.length ? entries.map((entry) => (
                <tr key={entry.id}>
                  {columns.map(([field]) => <td key={field}>{entry[field] || "—"}</td>)}
                </tr>
              )) : (
                <tr><td className="notes-table-empty" colSpan={columns.length}>Пока нет записей</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ContactAnalytics({ entries }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredContacts = entries
    .filter((contact) => (
      (!startDate || contact.addedAt >= startDate) &&
      (!endDate || contact.addedAt <= endDate)
    ))
    .sort((first, second) => second.addedAt.localeCompare(first.addedAt));
  const managerSummary = new Map();

  filteredContacts.forEach((contact) => {
    const summary = managerSummary.get(contact.managerId) || {
      managerId: contact.managerId,
      added: 0,
      potential: 0,
      proposals: 0,
      proposalAmount: 0
    };
    summary.added += 1;
    if (contact.becamePotentialClient) summary.potential += 1;
    if (contact.proposalIssued) {
      summary.proposals += 1;
      summary.proposalAmount += contact.proposalAmount || 0;
    }
    managerSummary.set(contact.managerId, summary);
  });

  const summaryRows = [...managerSummary.values()].sort((first, second) => (
    userName(first.managerId).localeCompare(userName(second.managerId), "ru")
  ));
  const summaryTotals = summaryRows.reduce((totals, summary) => ({
    added: totals.added + summary.added,
    potential: totals.potential + summary.potential,
    proposals: totals.proposals + summary.proposals,
    proposalAmount: totals.proposalAmount + summary.proposalAmount
  }), { added: 0, potential: 0, proposals: 0, proposalAmount: 0 });
  const formatProposalAmount = (amount) => new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(amount);

  return (
    <>
      <div className="toolbar row g-3 align-items-end">
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="contact-analytics-date-field" htmlFor="contact-analytics-start-date">
            <span>Начало периода</span>
            <input
              className="form-control"
              id="contact-analytics-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="contact-analytics-date-field" htmlFor="contact-analytics-end-date">
            <span>Конец периода</span>
            <input
              className="form-control"
              id="contact-analytics-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </div>
      </div>

      <section className="contact-analytics-summary">
        <h3>Итоги за период</h3>
        <div className="panel notes-table-panel">
          <div className="table-responsive">
            <table className="table align-middle mb-0 contact-analytics-summary-table">
              <thead>
                <tr>
                  <th scope="col">Менеджер</th>
                  <th scope="col">Добавлено контактов в намётки</th>
                  <th scope="col">Перешло в потенциальные клиенты</th>
                  <th scope="col">Кол-во клиентов с выставленными КП</th>
                  <th scope="col">Сумма выставленных КП</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((summary) => (
                  <tr key={summary.managerId}>
                    <td>{userName(summary.managerId)}</td>
                    <td>{summary.added}</td>
                    <td>{summary.potential}</td>
                    <td>{summary.proposals}</td>
                    <td>{formatProposalAmount(summary.proposalAmount)}</td>
                  </tr>
                ))}
                <tr className="fw-semibold table-light">
                  <td>Итого</td>
                  <td>{summaryTotals.added}</td>
                  <td>{summaryTotals.potential}</td>
                  <td>{summaryTotals.proposals}</td>
                  <td>{formatProposalAmount(summaryTotals.proposalAmount)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="panel notes-table-panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0 contact-analytics-table">
            <thead>
              <tr>
                <th scope="col">Имя контакта</th>
                <th scope="col">Должность</th>
                <th scope="col">Дата добавления</th>
                <th scope="col">Менеджер который добавил</th>
                <th scope="col">Перешел в потенциальные клиенты</th>
                <th scope="col">Выставлено КП</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.length ? filteredContacts.map((contact) => (
                <tr key={contact.id}>
                  <td className="fw-semibold">{contact.name}</td>
                  <td>{contact.position || "—"}</td>
                  <td>{contact.addedAt.split("-").reverse().join(".")}</td>
                  <td>{userName(contact.managerId)}</td>
                  <td>{contact.becamePotentialClient ? "Да" : "Нет"}</td>
                  <td>{contact.proposalIssued ? "Да" : "Нет"}</td>
                </tr>
              )) : (
                <tr><td className="notes-table-empty" colSpan={6}>За выбранный период контактов нет</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function CommercialProposalsPage() {
  const [activeTab, setActiveTab] = useState("proposals");

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Коммерческие предложения</h2>
        </div>
      </div>

      <div className="crm-tabs" role="tablist" aria-label="Разделы коммерческих предложений">
        <button
          id="commercial-proposals-tab"
          className={`crm-tab ${activeTab === "proposals" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "proposals"}
          aria-controls="commercial-proposals-panel"
          onClick={() => setActiveTab("proposals")}
        >
          КП
        </button>
        <button
          id="commercial-proposals-analytics-tab"
          className={`crm-tab ${activeTab === "analytics" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "analytics"}
          aria-controls="commercial-proposals-analytics-panel"
          onClick={() => setActiveTab("analytics")}
        >
          Аналитика по КП
        </button>
      </div>

      <div
        id="commercial-proposals-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="commercial-proposals-tab"
        hidden={activeTab !== "proposals"}
      >
        <div className="commercial-proposal-lists">
          <CommercialProposalList title="КП в работе" entries={commercialProposalsInProgress} />
          <CommercialProposalList title="КП - Договор" entries={commercialProposalsWithContracts} />
          <CommercialProposalList title="КП-Архив" entries={commercialProposalArchive} />
        </div>
      </div>
      <div
        id="commercial-proposals-analytics-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="commercial-proposals-analytics-tab"
        hidden={activeTab !== "analytics"}
      >
        <CommercialProposalAnalytics entries={commercialProposalAnalyticsEntries} />
      </div>
    </section>
  );
}

const commercialProposalAnalyticsEntries = [
  ...commercialProposalsInProgress.map((proposal) => ({ ...proposal, status: "В работе" })),
  ...commercialProposalsWithContracts.map((proposal) => ({ ...proposal, status: "Договор" })),
  ...commercialProposalArchive.map((proposal) => ({ ...proposal, status: "Архив" }))
];

function CommercialProposalList({ title, entries }) {
  return (
    <section className="commercial-proposal-list">
      <h3>{title}</h3>
      <div className="panel commercial-proposal-table-panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0 commercial-proposal-table">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">№ КП</th>
                <th scope="col">Наименование</th>
                <th scope="col">Организация</th>
                <th scope="col">Дата создания</th>
                <th scope="col">Сумма</th>
                <th scope="col">Договор</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((proposal) => (
                <tr key={proposal.id}>
                  <td>{proposal.id}</td>
                  <td>{proposal.number}</td>
                  <td className="fw-semibold">{proposal.title}</td>
                  <td>{proposal.organization}</td>
                  <td>{proposal.createdAt}</td>
                  <td>{proposal.amount}</td>
                  <td>{proposal.contract || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function CommercialProposalAnalytics({ entries }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const toIsoDate = (date) => date.split(".").reverse().join("-");
  const getAmount = (proposal) => Number(proposal.amount.replace(/\D/g, "")) || 0;
  const formatAmount = (amount) => new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(amount);

  const filteredProposals = entries
    .filter((proposal) => {
      const createdAt = toIsoDate(proposal.createdAt);
      return (!startDate || createdAt >= startDate) && (!endDate || createdAt <= endDate);
    })
    .sort((first, second) => toIsoDate(second.createdAt).localeCompare(toIsoDate(first.createdAt)));

  const managerSummary = new Map();
  filteredProposals.forEach((proposal) => {
    const summary = managerSummary.get(proposal.managerId) || {
      managerId: proposal.managerId,
      created: 0,
      amount: 0,
      contracts: 0
    };
    summary.created += 1;
    summary.amount += getAmount(proposal);
    if (proposal.status === "Договор") summary.contracts += 1;
    managerSummary.set(proposal.managerId, summary);
  });

  const summaryRows = [...managerSummary.values()].sort((first, second) => (
    userName(first.managerId).localeCompare(userName(second.managerId), "ru")
  ));
  const totals = summaryRows.reduce((result, summary) => ({
    created: result.created + summary.created,
    amount: result.amount + summary.amount,
    contracts: result.contracts + summary.contracts
  }), { created: 0, amount: 0, contracts: 0 });
  const conversionRate = (contracts, created) => (
    created ? `${((contracts / created) * 100).toLocaleString("ru-RU", { maximumFractionDigits: 1 })}%` : "0%"
  );

  return (
    <>
      <div className="toolbar row g-3 align-items-end">
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="contact-analytics-date-field" htmlFor="proposal-analytics-start-date">
            <span>Начало периода</span>
            <input
              className="form-control"
              id="proposal-analytics-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="contact-analytics-date-field" htmlFor="proposal-analytics-end-date">
            <span>Конец периода</span>
            <input
              className="form-control"
              id="proposal-analytics-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </div>
      </div>

      <section className="contact-analytics-summary">
        <h3>Итоги за период</h3>
        <div className="panel notes-table-panel">
          <div className="table-responsive">
            <table className="table align-middle mb-0 contact-analytics-summary-table">
              <thead>
                <tr>
                  <th scope="col">Менеджер</th>
                  <th scope="col">Создано КП</th>
                  <th scope="col">Общая сумма КП</th>
                  <th scope="col">Перешло в договор</th>
                  <th scope="col">Конверсия КП в договор</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((summary) => (
                  <tr key={summary.managerId}>
                    <td>{userName(summary.managerId)}</td>
                    <td>{summary.created}</td>
                    <td>{formatAmount(summary.amount)}</td>
                    <td>{summary.contracts}</td>
                    <td>{conversionRate(summary.contracts, summary.created)}</td>
                  </tr>
                ))}
                <tr className="fw-semibold table-light">
                  <td>Итого</td>
                  <td>{totals.created}</td>
                  <td>{formatAmount(totals.amount)}</td>
                  <td>{totals.contracts}</td>
                  <td>{conversionRate(totals.contracts, totals.created)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="panel notes-table-panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0 commercial-proposal-analytics-table">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">№ КП</th>
                <th scope="col">Наименование</th>
                <th scope="col">Организация</th>
                <th scope="col">Дата создания</th>
                <th scope="col">Менеджер</th>
                <th scope="col">Сумма</th>
                <th scope="col">Статус</th>
                <th scope="col">№ договора</th>
              </tr>
            </thead>
            <tbody>
              {filteredProposals.length ? filteredProposals.map((proposal) => (
                <tr key={proposal.id}>
                  <td>{proposal.id}</td>
                  <td>{proposal.number}</td>
                  <td className="fw-semibold">{proposal.title}</td>
                  <td>{proposal.organization}</td>
                  <td>{proposal.createdAt}</td>
                  <td>{userName(proposal.managerId)}</td>
                  <td>{proposal.amount}</td>
                  <td><span className={`badge ${statusClass(proposal.status)}`}>{proposal.status}</span></td>
                  <td>{proposal.contract === "—" ? "—" : proposal.contract}</td>
                </tr>
              )) : (
                <tr><td className="notes-table-empty" colSpan={9}>За выбранный период КП нет</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function SalesPage() {
  const [activeSalesTab, setActiveSalesTab] = useState("leads");
  const [leadBoard, setLeadBoard] = useState(salesStages);
  const [draggedLead, setDraggedLead] = useState(null);
  const [dropTargetStageId, setDropTargetStageId] = useState(null);
  const totalLeads = leadBoard.reduce((total, stage) => total + stage.leads.length, 0);
  const topFunnelStageIds = ["proposal-discussion", "rejected", "follow-up-later"];
  const topFunnelStages = leadBoard.filter((stage) => topFunnelStageIds.includes(stage.id));
  const funnelStages = [
    {
      id: "initial-outcomes",
      title: "Обсуждение КП, отказ и отложенная работа",
      leads: topFunnelStages.flatMap((stage) => stage.leads),
      breakdown: topFunnelStages
    },
    ...leadBoard.filter((stage) => !topFunnelStageIds.includes(stage.id))
  ];

  const moveLead = (leadId, sourceStageId, targetStageId) => {
    if (sourceStageId === targetStageId) return;

    setLeadBoard((currentBoard) => {
      const sourceStage = currentBoard.find((stage) => stage.id === sourceStageId);
      const lead = sourceStage?.leads.find((item) => String(item.id) === String(leadId));
      if (!lead) return currentBoard;

      return currentBoard.map((stage) => {
        if (stage.id === sourceStageId) {
          return { ...stage, leads: stage.leads.filter((item) => String(item.id) !== String(leadId)) };
        }
        if (stage.id === targetStageId) {
          return { ...stage, leads: [...stage.leads, lead] };
        }
        return stage;
      });
    });
  };

  const startLeadDrag = (event, lead, sourceStageId) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(lead.id));
    event.dataTransfer.setData("application/x-crm-source-stage", sourceStageId);
    setDraggedLead({ leadId: String(lead.id), sourceStageId });
  };

  const dropLead = (event, targetStageId) => {
    event.preventDefault();
    const leadId = event.dataTransfer.getData("text/plain");
    const sourceStageId = event.dataTransfer.getData("application/x-crm-source-stage");
    if (leadId && sourceStageId) moveLead(leadId, sourceStageId, targetStageId);
    setDraggedLead(null);
    setDropTargetStageId(null);
  };

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Продажи</h2>
        </div>
      </div>

      <div className="crm-tabs" role="tablist" aria-label="Разделы продаж">
        <button
          id="sales-leads-tab"
          className={`crm-tab ${activeSalesTab === "leads" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeSalesTab === "leads"}
          aria-controls="sales-leads-panel"
          onClick={() => setActiveSalesTab("leads")}
        >
          Работа с лидами
        </button>
        <button
          id="sales-pipeline-tab"
          className={`crm-tab ${activeSalesTab === "pipeline" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeSalesTab === "pipeline"}
          aria-controls="sales-pipeline-panel"
          onClick={() => setActiveSalesTab("pipeline")}
        >
          Воронка продаж
        </button>
      </div>

      <div
        id="sales-leads-panel"
        className="sales-leads-panel"
        role="tabpanel"
        aria-labelledby="sales-leads-tab"
        hidden={activeSalesTab !== "leads"}
      >
        <div className="sales-board" aria-label="Доска работы с лидами">
          {leadBoard.map((stage) => (
            <section
              className={`sales-column ${dropTargetStageId === stage.id ? "sales-column-drop-target" : ""}`}
              key={stage.id}
              aria-labelledby={`sales-stage-${stage.id}`}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDropTargetStageId((current) => current === stage.id ? current : stage.id);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDropTargetStageId(null);
              }}
              onDrop={(event) => dropLead(event, stage.id)}
            >
              <header className="sales-column-header">
                <h3 id={`sales-stage-${stage.id}`}>{stage.title}</h3>
                <span className="sales-column-count" aria-label={`${stage.leads.length} лидов`}>
                  {stage.leads.length}
                </span>
              </header>
              <div className="sales-card-list" role="list">
                {stage.leads.length ? stage.leads.map((lead) => (
                  <article
                    className={`sales-lead-card ${draggedLead?.leadId === String(lead.id) ? "sales-lead-card-dragging" : ""}`}
                    key={lead.id}
                    role="listitem"
                    draggable
                    onDragStart={(event) => startLeadDrag(event, lead, stage.id)}
                    onDragEnd={() => {
                      setDraggedLead(null);
                      setDropTargetStageId(null);
                    }}
                  >
                    <div className="sales-lead-card-grip" aria-hidden="true" />
                    <div className="sales-lead-card-body">
                      <div className="sales-lead-name">
                        <span className="sales-lead-label">Наименование лида</span>
                        <h4>{lead.organization}</h4>
                      </div>
                      <div className="sales-lead-details">
                        <div className="sales-lead-field">
                          <span className="sales-lead-label">КП</span>
                          <span>{lead.proposal}</span>
                        </div>
                        <div className="sales-lead-field">
                          <span className="sales-lead-label">Договор</span>
                          <span>{lead.contract}</span>
                        </div>
                      </div>
                      <div className="sales-lead-tasks">
                        <div><span className="sales-task-dot sales-task-dot-active" />Задач в работе: <strong>{lead.activeTasks}</strong></div>
                        <div><span className="sales-task-dot sales-task-dot-done" />Задач выполнено: <strong>{lead.completedTasks}</strong></div>
                      </div>
                      <label className="sales-lead-move">
                        <span>Переместить в этап</span>
                        <select
                          className="form-select form-select-sm"
                          aria-label={`Переместить лид ${lead.organization} в этап`}
                          value={stage.id}
                          onChange={(event) => moveLead(lead.id, stage.id, event.target.value)}
                        >
                          {leadBoard.map((option) => <option value={option.id} key={option.id}>{option.title}</option>)}
                        </select>
                      </label>
                    </div>
                  </article>
                )) : (
                  <div className="sales-empty-column">Нет карточек</div>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
      <div
        id="sales-pipeline-panel"
        className="panel sales-tab-panel"
        role="tabpanel"
        aria-labelledby="sales-pipeline-tab"
        hidden={activeSalesTab !== "pipeline"}
      >
        <div className="sales-funnel-heading">
          <div>
            <div className="panel-title">Воронка продаж</div>
            <div className="text-secondary">Распределение лидов по статусам</div>
          </div>
          <div className="sales-funnel-total">
            <span>Всего лидов</span>
            <strong>{totalLeads}</strong>
          </div>
        </div>
        <ol className="sales-funnel" aria-label="Лиды по статусам">
          {funnelStages.map((stage, index) => (
            <li
              className="sales-funnel-stage"
              key={stage.id}
              style={{ "--sales-funnel-width": `${100 - index * 7}%` }}
            >
              <div className="sales-funnel-stage-heading">
                <h3>{stage.title}</h3>
                <span className="sales-column-count">{stage.leads.length}</span>
              </div>
              {stage.breakdown ? (
                <div className="sales-funnel-breakdown">
                  {stage.breakdown.map((substage) => (
                    <section className="sales-funnel-substage" key={substage.id}>
                      <div className="sales-funnel-substage-heading">
                        <h4>{substage.title}</h4>
                        <span>{substage.leads.length}</span>
                      </div>
                      {substage.leads.length ? (
                        <ul className="sales-funnel-leads">
                          {substage.leads.map((lead) => <li key={lead.id}>{lead.organization}</li>)}
                        </ul>
                      ) : <p className="sales-funnel-empty">Нет лидов на этом этапе</p>}
                    </section>
                  ))}
                </div>
              ) : stage.leads.length ? (
                <ul className="sales-funnel-leads">
                  {stage.leads.map((lead) => <li key={lead.id}>{lead.organization}</li>)}
                </ul>
              ) : <p className="sales-funnel-empty">Нет лидов на этом этапе</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AppHeader() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-mark" aria-hidden="true">O1</div>
        <div className="brand-copy">
          <h1>CRM система</h1>
          <div className="brand-caption">Только нужное. Ничего лишнего</div>
        </div>
      </div>

      <div className="header-account">
        <div className="account-details">
          <div className="account-name">Анна Мельникова <span className="account-login">(amel1)</span></div>
          <span className="badge text-bg-light border">Руководитель</span>
        </div>
        <button className="btn btn-outline-secondary btn-sm" type="button">Выйти</button>
      </div>
    </header>
  );
}

function AppFooter() {
  return (
    <footer className="app-footer">
      <span>O1 · CRM система</span>
    </footer>
  );
}

function ClientsPage() {
  const [activeTab, setActiveTab] = useState("organizations");
  const [selectedOrganizationId, setSelectedOrganizationId] = useState(getOrganizationIdFromUrl);
  const [contactRecords, setContactRecords] = useState(contacts);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactInModal, setContactInModal] = useState(null);
  const [organizationModal, setOrganizationModal] = useState(null);
  const [organizationCommentRecords, setOrganizationCommentRecords] = useState(() => (
    Object.fromEntries(organizations.map((organization) => [organization.id, organization.comments || []]))
  ));
  const [organizationFileRecords, setOrganizationFileRecords] = useState(clientFiles);
  const [organizationQuery, setOrganizationQuery] = useState({ name: "", channels: "" });
  const [appliedOrganizationQuery, setAppliedOrganizationQuery] = useState({ name: "", channels: "" });
  const [contactQuery, setContactQuery] = useState({ name: "", phone: "" });
  const [appliedContactQuery, setAppliedContactQuery] = useState({ name: "", phone: "" });
  const selectedOrganization = organizations.find((org) => org.id === selectedOrganizationId);

  const addOrganizationContact = (contactData) => {
    if (!selectedOrganization) return;

    setContactRecords((currentContacts) => [
      {
        id: currentContacts.reduce((maxId, contact) => Math.max(maxId, contact.id), 0) + 1,
        organizationId: selectedOrganization.id,
        createdAt: new Date().toLocaleDateString("ru-RU"),
        ...contactData
      },
      ...currentContacts
    ]);
  };

  const openContactModal = (contact = null) => {
    setContactInModal(contact);
    setIsContactModalOpen(true);
  };

  const saveContact = (contactData) => {
    if (contactInModal) {
      setContactRecords((currentContacts) => currentContacts.map((contact) => (
        contact.id === contactInModal.id ? { ...contact, ...contactData } : contact
      )));
    } else {
      addOrganizationContact(contactData);
    }
    setIsContactModalOpen(false);
  };

  const saveOrganizationComment = (text) => {
    if (!selectedOrganization) return;
    setOrganizationCommentRecords((current) => ({
      ...current,
      [selectedOrganization.id]: [
        { id: Date.now(), date: new Date().toLocaleDateString("ru-RU"), text, authorId: 1 },
        ...(current[selectedOrganization.id] || [])
      ]
    }));
    setOrganizationModal(null);
  };

  const saveOrganizationFile = ({ fileName, comment }) => {
    if (!selectedOrganization) return;
    setOrganizationFileRecords((current) => [{
      id: Date.now(),
      organizationId: selectedOrganization.id,
      contactId: null,
      title: fileName,
      comment,
      uploadedById: 1,
      uploadedAt: new Date().toLocaleString("ru-RU")
    }, ...current]);
    setOrganizationModal(null);
  };

  useEffect(() => {
    const syncOrganizationFromUrl = () => setSelectedOrganizationId(getOrganizationIdFromUrl());
    window.addEventListener("popstate", syncOrganizationFromUrl);
    return () => window.removeEventListener("popstate", syncOrganizationFromUrl);
  }, []);

  const navigateToOrganization = (organizationId) => {
    const params = new URLSearchParams(window.location.search);
    const currentId = params.get("organizationId");

    if (organizationId === null) {
      params.delete("organizationId");
    } else {
      params.set("organizationId", String(organizationId));
    }

    const nextId = organizationId === null ? null : String(organizationId);
    if (currentId !== nextId) {
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      window.history.pushState({ organizationId }, "", nextUrl);
    }

    setSelectedOrganizationId(organizationId);
  };

  const filteredOrganizations = useMemo(() => organizations.filter((org) => {
    const linkedContacts = contactRecords.filter((contact) => contact.organizationId === org.id);
    const nameMatches = !appliedOrganizationQuery.name.trim()
      || org.name.toLowerCase().includes(appliedOrganizationQuery.name.trim().toLowerCase());
    const channels = [org.phone, org.email, ...linkedContacts.flatMap((contact) => [contact.phone, contact.email])];
    const channelsMatches = !appliedOrganizationQuery.channels.trim()
      || channels.some((value) => value?.toLowerCase().includes(appliedOrganizationQuery.channels.trim().toLowerCase()));

    return nameMatches && channelsMatches;
  }), [appliedOrganizationQuery, contactRecords]);

  const filteredContacts = useMemo(() => contactRecords.filter((contact) => {
    const nameMatches = !appliedContactQuery.name.trim()
      || contact.name.toLowerCase().includes(appliedContactQuery.name.trim().toLowerCase());
    const phoneMatches = !appliedContactQuery.phone.trim()
      || [contact.phone, contact.secondPhone].some((phone) => phone?.toLowerCase().includes(appliedContactQuery.phone.trim().toLowerCase()));

    return nameMatches && phoneMatches;
  }), [appliedContactQuery, contactRecords]);

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Организации и контакты</h2>
          <p>Ищите организации и контакты на отдельных вкладках.</p>
        </div>
      </div>

      <div className="crm-tabs" role="tablist" aria-label="Тип записей">
        <button
          id="organizations-tab"
          className={`crm-tab ${activeTab === "organizations" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "organizations"}
          aria-controls="organizations-panel"
          onClick={() => setActiveTab("organizations")}
        >
          Организации
        </button>
        <button
          id="contacts-tab"
          className={`crm-tab ${activeTab === "contacts" ? "active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "contacts"}
          aria-controls="contacts-panel"
          onClick={() => setActiveTab("contacts")}
        >
          Контакты
        </button>
      </div>

      <div
        id="organizations-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="organizations-tab"
        hidden={activeTab !== "organizations"}
      >
        {selectedOrganization ? (
          <OrganizationCard
            key={selectedOrganization.id}
            organization={selectedOrganization}
            contacts={contactRecords}
            comments={organizationCommentRecords[selectedOrganization.id] || []}
            files={organizationFileRecords.filter((file) => file.organizationId === selectedOrganization.id)}
            onAddContact={() => openContactModal()}
            onAddComment={() => setOrganizationModal("comment")}
            onUploadFile={() => setOrganizationModal("file")}
            onOpenContact={openContactModal}
            onBack={() => navigateToOrganization(null)}
          />
        ) : (
          <>
          <form
            className="toolbar crm-search-form"
            onSubmit={(event) => {
              event.preventDefault();
              setAppliedOrganizationQuery(organizationQuery);
            }}
          >
            <div className="crm-search-fields">
              <input
                className="form-control"
                aria-label="Наименование организации"
                placeholder="Наименование"
                value={organizationQuery.name}
                onChange={(event) => setOrganizationQuery({ ...organizationQuery, name: event.target.value })}
              />
              <input
                className="form-control"
                aria-label="Телефон или email организации"
                placeholder="Телефон, email"
                value={organizationQuery.channels}
                onChange={(event) => setOrganizationQuery({ ...organizationQuery, channels: event.target.value })}
              />
            </div>
            <button className="btn btn-primary" type="submit">Искать</button>
            <button className="btn btn-primary crm-add-button" type="button">Добавить организацию</button>
          </form>

          <div className="panel">
            <div className="table-responsive">
              <table className="table align-middle mb-0 crm-data-table">
                <thead>
                  <tr>
                    <th scope="col">Id</th>
                    <th scope="col">Наименование</th>
                    <th scope="col">Контакты</th>
                    <th scope="col">Комментарий</th>
                    <th scope="col">Сотрудники</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrganizations.length ? filteredOrganizations.map((org) => {
                    const linkedContacts = contactRecords.filter((contact) => contact.organizationId === org.id);
                    return (
                      <tr key={org.id}>
                        <td>{org.id}</td>
                        <td>
                          <button
                            className="organization-name-link"
                            type="button"
                            onClick={() => navigateToOrganization(org.id)}
                          >
                            {org.name}
                          </button>
                          <div className="small text-secondary">ИНН: {org.inn}</div>
                        </td>
                        <td>
                          <div className="crm-contact-details">
                            <div>{org.phone}</div>
                            <div>{org.email}</div>
                            {linkedContacts.map((contact) => (
                              <div className="crm-contact-detail" key={contact.id}>
                                <span className="fw-semibold">{contact.name}</span>
                                <span>{contact.phone}</span>
                                {contact.secondPhone && <span>{contact.secondPhone}</span>}
                                <span>{contact.email}</span>
                                {contact.messenger && <span>{contact.messenger}</span>}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td>{org.comment || "—"}</td>
                        <td>{userName(org.managerId)}</td>
                      </tr>
                    );
                  }) : (
                    <tr><td className="text-center text-secondary py-4" colSpan="5">Ничего не найдено</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          </>
        )}
      </div>
      <div
        id="contacts-panel"
        className="crm-tab-panel"
        role="tabpanel"
        aria-labelledby="contacts-tab"
        hidden={activeTab !== "contacts"}
      >
          <form
            className="toolbar crm-search-form"
            onSubmit={(event) => {
              event.preventDefault();
              setAppliedContactQuery(contactQuery);
            }}
          >
            <div className="crm-search-fields">
              <input
                className="form-control"
                aria-label="ФИО контакта"
                placeholder="ФИО"
                value={contactQuery.name}
                onChange={(event) => setContactQuery({ ...contactQuery, name: event.target.value })}
              />
              <input
                className="form-control"
                aria-label="Телефон контакта"
                placeholder="Телефон"
                value={contactQuery.phone}
                onChange={(event) => setContactQuery({ ...contactQuery, phone: event.target.value })}
              />
            </div>
            <button className="btn btn-primary" type="submit">Искать</button>
          </form>

          <div className="panel">
            <div className="table-responsive">
              <table className="table align-middle mb-0 crm-data-table">
                <thead>
                  <tr>
                    <th scope="col">Id</th>
                    <th scope="col">ФИО</th>
                    <th scope="col">Контакты</th>
                    <th scope="col">Комментарий</th>
                    <th scope="col">Организация</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.length ? filteredContacts.map((contact) => (
                    <tr key={contact.id}>
                      <td>{contact.id}</td>
                      <td>
                        <div className="contact-name-cell">
                          <button className="contact-name-link" type="button" onClick={() => openContactModal(contact)}>
                            {contact.name}
                          </button>
                          <span className={`employee-status-badge ${employeeStatusClass(contact.employeeStatus)}`}>
                            {contact.employeeStatus || "Действующий"}
                          </span>
                        </div>
                        <div className="small text-secondary">{contact.position}</div>
                      </td>
                      <td>
                        <div className="crm-contact-details">
                          <div>{contact.phone}</div>
                          {contact.secondPhone && <div>{contact.secondPhone}</div>}
                          <div>{contact.email}</div>
                          <div>{contact.messenger || "—"}</div>
                        </div>
                      </td>
                      <td>{contact.comment || "—"}</td>
                      <td>{orgName(contact.organizationId)}</td>
                    </tr>
                  )) : (
                    <tr><td className="text-center text-secondary py-4" colSpan="5">Ничего не найдено</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
      </div>
      {isContactModalOpen && (
        <ContactCardModal
          key={contactInModal?.id || "new-contact"}
          contact={contactInModal}
          relatedTasks={contactInModal
            ? tasks.filter((task) => task.relationType === "Контакт" && task.relationId === contactInModal.id)
            : []}
          comments={contactInModal?.comments || []}
          onClose={() => setIsContactModalOpen(false)}
          onSave={saveContact}
        />
      )}
      {organizationModal && (
        <OrganizationActionModal
          key={organizationModal}
          type={organizationModal}
          onClose={() => setOrganizationModal(null)}
          onSave={organizationModal === "comment" ? saveOrganizationComment : saveOrganizationFile}
        />
      )}
    </section>
  );
}

function OrganizationCard({ organization, contacts: allContacts, comments, files, onAddContact, onAddComment, onUploadFile, onOpenContact, onBack }) {
  const [organizationType, setOrganizationType] = useState(organization.organizationType || "");
  const [customerPriority, setCustomerPriority] = useState(organization.customerPriority || "Низкий");
  const organizationContacts = allContacts.filter((contact) => contact.organizationId === organization.id);
  const organizationContactIds = new Set(organizationContacts.map((contact) => contact.id));
  const organizationTasks = tasks.filter((task) => (
    (task.relationType === "Организация" && task.relationId === organization.id)
    || (task.relationType === "Контакт" && organizationContactIds.has(task.relationId))
  ));
  const organizationObjects = constructionObjects.filter((site) => site.organizationId === organization.id);
  const priorityClass = {
    Высокий: "priority-high",
    Средний: "priority-medium",
    Низкий: "priority-low"
  }[customerPriority] || "priority-low";

  return (
    <div className="organization-card-page">
      <nav className="organization-breadcrumbs" aria-label="Хлебные крошки">
        <button className="organization-breadcrumb-link" type="button" onClick={onBack}>
          Организации
        </button>
        <span aria-hidden="true">→</span>
        <span aria-current="page">{organization.name}</span>
      </nav>

      <section className="panel organization-card-section" aria-labelledby="organization-details-heading">
        <h3 className="panel-title" id="organization-details-heading">Данные организации</h3>
        <div className="organization-fields-grid">
          <label className="organization-field">
            <span>Краткое наименование</span>
            <input className="form-control" value={organization.shortName || organization.name} readOnly />
          </label>
          <label className="organization-field">
            <span>Полное наименование</span>
            <input className="form-control" value={organization.fullName || organization.name} readOnly />
          </label>
          <label className="organization-field">
            <span>ИНН</span>
            <input className="form-control" value={organization.inn || ""} readOnly />
          </label>
          <label className="organization-field">
            <span>Юр. адрес</span>
            <textarea className="form-control" rows="2" value={organization.legalAddress || organization.address || ""} readOnly />
          </label>
          <label className="organization-field">
            <span>Тип организации</span>
            <select
              className="form-select"
              value={organizationType}
              onChange={(event) => setOrganizationType(event.target.value)}
            >
              <option value="">Выберите тип</option>
              <option>Застройщик</option>
              <option>Генпроектировщик</option>
              <option>Генподрядчик</option>
              <option>Конечный заказчик</option>
            </select>
          </label>
          <label className="organization-field">
            <span>Приоритет заказчика</span>
            <select
              className={`form-select organization-priority ${priorityClass}`}
              value={customerPriority}
              onChange={(event) => setCustomerPriority(event.target.value)}
            >
              <option className="priority-option priority-option-high">Высокий</option>
              <option className="priority-option priority-option-medium">Средний</option>
              <option className="priority-option priority-option-low">Низкий</option>
            </select>
          </label>
        </div>
        <h4 className="organization-subsection-title">Строительные объекты</h4>
        <div className="organization-construction-list table-responsive">
          <table className="table align-middle mb-0 organization-construction-table">
            <thead>
              <tr>
                <th scope="col">Наименование</th>
                <th scope="col">Статус</th>
              </tr>
            </thead>
            <tbody>
              {organizationObjects.length ? organizationObjects.map((site) => (
                <tr key={site.id}>
                  <td>{site.name}</td>
                  <td><span className={`badge ${statusClass(site.status)}`}>{site.status}</span></td>
                </tr>
              )) : (
                <tr><td className="text-secondary" colSpan="2">Строительных объектов пока нет</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="organization-related-grid">
        <section className="panel organization-card-section" aria-labelledby="organization-comments-heading">
          <div className="organization-section-heading">
            <h3 className="panel-title" id="organization-comments-heading">Комментарии</h3>
            <button className="btn btn-primary btn-sm" type="button" onClick={onAddComment}>Добавить комментарий</button>
          </div>
          <div className="table-responsive">
            <table className="table align-middle mb-0 organization-comments-table">
            <thead>
              <tr>
                <th scope="col">Дата</th>
                <th scope="col">Комментарий</th>
                <th scope="col">Автор</th>
              </tr>
            </thead>
            <tbody>
              {comments.length ? comments.map((comment) => (
                <tr key={comment.id}>
                  <td>{comment.date}</td>
                  <td>{comment.text}</td>
                  <td>{userName(comment.authorId)}</td>
                </tr>
              )) : (
                <tr><td className="text-secondary" colSpan="3">Комментариев пока нет</td></tr>
              )}
            </tbody>
            </table>
          </div>
        </section>

        <section className="panel organization-card-section" aria-labelledby="organization-tasks-heading">
          <h3 className="panel-title" id="organization-tasks-heading">Связанные задачи</h3>
          <div className="table-responsive">
            <table className="table align-middle mb-0 organization-tasks-table">
              <thead><tr><th scope="col">Задача</th><th scope="col">Статус</th><th scope="col">Ответственный</th></tr></thead>
              <tbody>
                {organizationTasks.length ? organizationTasks.map((task) => (
                  <tr key={task.id}><td>{task.title}</td><td><span className={`badge ${statusClass(task.status)}`}>{task.status}</span></td><td>{userName(task.assigneeId)}</td></tr>
                )) : <tr><td className="text-secondary" colSpan="3">Связанных задач пока нет</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="panel organization-card-section" aria-labelledby="organization-files-heading">
        <div className="organization-section-heading">
          <h3 className="panel-title" id="organization-files-heading">Файлы</h3>
          <button className="btn btn-primary btn-sm" type="button" onClick={onUploadFile}>Загрузить файл</button>
        </div>
        <div className="table-responsive">
          <table className="table align-middle mb-0 organization-files-table">
            <thead><tr><th>Имя файла</th><th>Загрузил</th><th>Дата</th><th>Комментарий</th></tr></thead>
            <tbody>
              {files.length ? files.map((file) => (
                <tr key={file.id}>
                  <td className="fw-semibold">{file.title}</td><td>{userName(file.uploadedById)}</td><td>{file.uploadedAt}</td><td>{file.comment || "—"}</td>
                </tr>
              )) : <tr><td className="text-secondary" colSpan="4">Файлов пока нет</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel organization-card-section" aria-labelledby="organization-contracts-heading">
        <h3 className="panel-title" id="organization-contracts-heading">Договора</h3>
        <div className="table-responsive">
          <table className="table align-middle mb-0 organization-contracts-table">
            <thead><tr><th scope="col">Номер договора</th><th scope="col">Дата договора</th><th scope="col">Статус</th></tr></thead>
            <tbody>
              {organization.previousContracts?.length ? organization.previousContracts.map((contract) => (
                <tr key={contract.id}><td>{contract.number}</td><td>{contract.date}</td><td><span className={`badge ${statusClass(contract.status)}`}>{contract.status}</span></td></tr>
              )) : <tr><td className="text-secondary" colSpan="3">Договоров пока нет</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel organization-card-section" aria-labelledby="organization-contacts-heading">
        <div className="organization-contacts-heading">
          <h3 className="panel-title" id="organization-contacts-heading">Контактные лица</h3>
          <button className="btn btn-primary btn-sm" type="button" onClick={onAddContact}>
            Добавить контактное лицо
          </button>
        </div>
        <div className="table-responsive">
          <table className="table align-middle mb-0 organization-contacts-table">
            <thead>
              <tr>
                <th scope="col">ФИО</th>
                <th scope="col">Телефон / email</th>
                <th scope="col">Должность</th>
                <th scope="col">Роль</th>
                <th scope="col">Дата создания</th>
              </tr>
            </thead>
            <tbody>
              {organizationContacts.length ? organizationContacts.map((contact) => (
                <tr key={contact.id}>
                  <td>
                    <div className="contact-name-cell">
                      <button className="contact-name-link" type="button" onClick={() => onOpenContact(contact)}>
                        {contact.name}
                      </button>
                      <span className={`employee-status-badge ${employeeStatusClass(contact.employeeStatus)}`}>
                        {contact.employeeStatus || "Действующий"}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div>{contact.phone}</div>
                    {contact.secondPhone && <div>{contact.secondPhone}</div>}
                    <div className="small text-secondary">{contact.email}</div>
                  </td>
                  <td>{contact.position}</td>
                  <td>{contact.role || "—"}</td>
                  <td>{contact.createdAt || "—"}</td>
                </tr>
              )) : (
                <tr><td className="text-secondary" colSpan="5">Контактных лиц пока нет</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

function OrganizationActionModal({ type, onClose, onSave }) {
  const [text, setText] = useState("");
  const [comment, setComment] = useState("");
  const [file, setFile] = useState(null);
  const modalRef = useRef(null);
  const isComment = type === "comment";

  useEffect(() => {
    modalRef.current?.querySelector("textarea, input")?.focus();
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [onClose]);

  return (
    <div className="contact-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="contact-modal organization-action-modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="organization-action-heading">
        <header className="contact-modal-header">
          <h2 id="organization-action-heading">{isComment ? "Добавить комментарий" : "Загрузить файл"}</h2>
          <button className="contact-modal-close" type="button" aria-label="Закрыть" onClick={onClose}>×</button>
        </header>
        <form className="organization-action-form" onSubmit={(event) => {
          event.preventDefault();
          if (isComment) onSave(text.trim());
          else if (file) onSave({ fileName: file.name, comment: comment.trim() });
        }}>
          <div className="organization-action-fields">
            {isComment ? (
              <label className="organization-field">
                <span>Текст комментария</span>
                <textarea className="form-control" rows="5" autoFocus required value={text} onChange={(event) => setText(event.target.value)} />
              </label>
            ) : (
              <>
                <label className="organization-field">
                  <span>Файл</span>
                  <input className="form-control" type="file" required onChange={(event) => setFile(event.target.files?.[0] || null)} />
                </label>
                <label className="organization-field">
                  <span>Комментарий</span>
                  <textarea className="form-control" rows="4" value={comment} onChange={(event) => setComment(event.target.value)} />
                </label>
              </>
            )}
          </div>
          <footer className="contact-modal-actions">
            <button className="btn btn-outline-secondary" type="button" onClick={onClose}>Отмена</button>
            <button className="btn btn-primary" type="submit">{isComment ? "Добавить" : "Загрузить"}</button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function ContactCardModal({ contact, relatedTasks, comments, onClose, onSave }) {
  const [formData, setFormData] = useState(() => ({
    name: contact?.name || "",
    phone: contact?.phone ? formatPhoneNumber(contact.phone) : "",
    secondPhone: contact?.secondPhone || "",
    email: contact?.email || "",
    employeeStatus: contact?.employeeStatus || "Действующий",
    position: contact?.position || "",
    role: contact?.role || "ЛПР"
  }));
  const nameInputRef = useRef(null);
  const modalRef = useRef(null);
  const employeeStatusClassName = employeeStatusClass(formData.employeeStatus);

  useEffect(() => {
    nameInputRef.current?.focus();
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = modalRef.current?.querySelectorAll(
          "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])"
        );
        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [onClose]);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  return (
    <div
      className="contact-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={modalRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-card-heading"
      >
        <header className="contact-modal-header">
          <h2 id="contact-card-heading">{contact ? "Карточка контактного лица" : "Новое контактное лицо"}</h2>
          <button className="contact-modal-close" type="button" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        </header>

        <form
          className="contact-modal-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSave(formData);
          }}
        >
          <div className="contact-modal-columns">
            <section className="contact-modal-left" aria-labelledby="contact-fields-heading">
              <h3 className="contact-modal-section-title" id="contact-fields-heading">Данные контактного лица</h3>
              <div className="contact-modal-fields">
                <label className="organization-field">
                  <span>ФИО</span>
                  <input
                    ref={nameInputRef}
                    className="form-control"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                  />
                </label>
                <label className="organization-field">
                  <span>Телефон</span>
                  <input
                    className="form-control"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={18}
                    placeholder="+X (XXX) XXX-XX-XX"
                    value={formData.phone}
                    onChange={(event) => updateField("phone", formatPhoneNumber(event.target.value))}
                  />
                </label>
                <label className="organization-field">
                  <span>Email</span>
                  <input
                    className="form-control"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(event) => updateField("email", event.target.value)}
                  />
                </label>
                <label className="organization-field">
                  <span>Второй телефон</span>
                  <input
                    className="form-control"
                    type="tel"
                    value={formData.secondPhone}
                    onChange={(event) => updateField("secondPhone", event.target.value)}
                  />
                </label>
                <label className="organization-field">
                  <span>Статус сотрудника</span>
                  <select
                    className={`form-select employee-status-select ${employeeStatusClassName}`}
                    value={formData.employeeStatus}
                    onChange={(event) => updateField("employeeStatus", event.target.value)}
                  >
                    <option className="employee-status-option-active">Действующий</option>
                    <option className="employee-status-option-former">Бывший</option>
                  </select>
                </label>
                <label className="organization-field">
                  <span>Должность</span>
                  <input
                    className="form-control"
                    value={formData.position}
                    onChange={(event) => updateField("position", event.target.value)}
                  />
                </label>
                <label className="organization-field contact-role-field">
                  <span>Роль</span>
                  <select
                    className="form-select"
                    value={formData.role}
                    onChange={(event) => updateField("role", event.target.value)}
                  >
                    <option>ЛПР</option>
                    <option>Организатор тендера</option>
                    <option>Закупщик</option>
                    <option>Влияет на принятие решения</option>
                    <option>Участвует в принятии решения</option>
                  </select>
                </label>
              </div>
            </section>

            <aside className="contact-modal-related" aria-label="Связанные данные контакта">
              <section className="contact-related-section" aria-labelledby="contact-tasks-heading">
                <h3 className="contact-modal-section-title" id="contact-tasks-heading">Задачи по контакту</h3>
                <div className="table-responsive">
                  <table className="table align-middle mb-0 contact-tasks-table">
                    <thead>
                      <tr>
                        <th scope="col">Наименование задачи</th>
                        <th scope="col">Дата создания</th>
                        <th scope="col">Ответственный</th>
                        <th scope="col">Статус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {relatedTasks.length ? relatedTasks.map((task) => (
                        <tr key={task.id}>
                          <td>{task.title}</td>
                          <td>{task.createdAt || "—"}</td>
                          <td>{userName(task.assigneeId)}</td>
                          <td><span className={`badge ${statusClass(task.status)}`}>{task.status}</span></td>
                        </tr>
                      )) : (
                        <tr><td className="text-secondary" colSpan="4">Задач по контакту пока нет</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="contact-related-section" aria-labelledby="contact-comments-heading">
                <h3 className="contact-modal-section-title" id="contact-comments-heading">Комментарии по контакту</h3>
                <div className="table-responsive">
                  <table className="table align-middle mb-0 contact-comments-table">
                    <thead>
                      <tr>
                        <th scope="col">Текст комментария</th>
                        <th scope="col">Дата</th>
                        <th scope="col">Автор</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comments.length ? comments.map((comment) => (
                        <tr key={comment.id}>
                          <td>{comment.text}</td>
                          <td>{comment.date}</td>
                          <td>{userName(comment.authorId)}</td>
                        </tr>
                      )) : (
                        <tr><td className="text-secondary" colSpan="3">Комментариев по контакту пока нет</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </aside>
          </div>

          <footer className="contact-modal-actions">
            <button className="btn btn-outline-secondary" type="button" onClick={onClose}>Отмена</button>
            <button className="btn btn-primary" type="submit">
              {contact ? "Сохранить контакт" : "Добавить контакт"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function FilesPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Файлы клиента</h2>
          <p>Хранение КП, договоров и других документов с привязкой к организации, контакту и загрузившему пользователю.</p>
        </div>
        <button className="btn btn-primary btn-sm" type="button">
          Загрузить файл
        </button>
      </div>

      <div className="panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Файл</th>
                <th>Тип</th>
                <th>Клиент</th>
                <th>Контакт</th>
                <th>Загрузил</th>
                <th>Дата</th>
              </tr>
            </thead>
            <tbody>
              {clientFiles.map((file) => (
                <tr key={file.id}>
                  <td>
                    <div className="fw-semibold">{file.title}</div>
                    <div className="small text-secondary">{file.size} · {file.comment}</div>
                  </td>
                  <td>{file.type}</td>
                  <td>{orgName(file.organizationId)}</td>
                  <td>{file.contactId ? contactName(file.contactId) : "-"}</td>
                  <td>{userName(file.uploadedById)}</td>
                  <td>{file.uploadedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function TasksPage() {
  const [status, setStatus] = useState("Все");
  const [assignee, setAssignee] = useState("Все");

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = status === "Все" || task.status === status;
    const assigneeMatch = assignee === "Все" || task.assigneeId === Number(assignee);
    return statusMatch && assigneeMatch;
  });

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Задачи</h2>
          <p>Задачи могут быть связаны с организацией, контактом или оставаться без связи.</p>
        </div>
        <button className="btn btn-primary btn-sm" type="button">
          Создать задачу
        </button>
      </div>

      <div className="toolbar row g-2">
        <div className="col-12 col-md-4">
          <select className="form-select" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>Все</option>
            <option>Новая</option>
            <option>В работе</option>
            <option>Просрочена</option>
            <option>Выполнена</option>
          </select>
        </div>
        <div className="col-12 col-md-4">
          <select className="form-select" value={assignee} onChange={(event) => setAssignee(event.target.value)}>
            <option>Все</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="task-grid">
        {filteredTasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="d-flex justify-content-between gap-3">
              <h3>{task.title}</h3>
              <span className={`badge ${priorityClass(task.priority)}`}>{task.priority}</span>
            </div>
            <p>{task.description}</p>
            <div className="task-meta">
              <span className={`badge ${statusClass(task.status)}`}>{task.status}</span>
              <span>Срок: {task.dueDate}</span>
              <span>Ответственный: {userName(task.assigneeId)}</span>
              <span>{task.relationType}: {relationLabel(task)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConstructionSitesPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Строительные объекты</h2>
        </div>
      </div>

      <div className="panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Наименование</th>
                <th scope="col">Статус</th>
                <th scope="col">Исполнители по проектированию</th>
                <th scope="col">Исполнители по работам</th>
              </tr>
            </thead>
            <tbody>
              {constructionObjects.map((site) => (
                <tr key={site.id}>
                  <td>{site.id}</td>
                  <td className="fw-semibold">{site.name}</td>
                  <td><span className={`badge ${statusClass(site.status)}`}>{site.status}</span></td>
                  <td>{site.designContractors}</td>
                  <td>{site.workContractors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function relationLabel(task) {
  if (task.relationType === "Организация") return orgName(task.relationId);
  if (task.relationType === "Контакт") return contactName(task.relationId);
  return "нет";
}

function UsersPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Пользователи</h2>
          <p>Руководитель добавляет пользователей, назначает роли и управляет статусом доступа.</p>
        </div>
        <button className="btn btn-primary btn-sm" type="button">
          Пригласить пользователя
        </button>
      </div>

      <div className="panel">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Пользователь</th>
                <th>Email</th>
                <th>Роль</th>
                <th>Статус</th>
                <th>Последний вход</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="fw-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`badge ${statusClass(user.status)}`}>{user.status}</span>
                  </td>
                  <td>{user.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function AuthPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h2>Вход и доступ</h2>
          <p>Email и пароль, приглашение нового пользователя и восстановление доступа через почту.</p>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12 col-lg-4">
          <div className="auth-panel">
            <h3>Вход</h3>
            <label className="form-label">Email</label>
            <input className="form-control mb-3" value="anna.melnikova@example.com" readOnly />
            <label className="form-label">Пароль</label>
            <input className="form-control mb-3" type="password" value="password" readOnly />
            <button className="btn btn-primary w-100" type="button">Войти</button>
            <button className="btn btn-link w-100 mt-2" type="button">Сбросить пароль</button>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="auth-panel">
            <h3>Приглашение</h3>
            <label className="form-label">Email пользователя</label>
            <input className="form-control mb-3" value="new.manager@example.com" readOnly />
            <label className="form-label">Роль</label>
            <select className="form-select mb-3" value="Менеджер" disabled>
              <option>Менеджер</option>
              <option>Руководитель</option>
            </select>
            <button className="btn btn-outline-primary w-100" type="button">Отправить приглашение</button>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="auth-panel">
            <h3>Первый вход</h3>
            <label className="form-label">Новый пароль</label>
            <input className="form-control mb-3" type="password" value="password" readOnly />
            <label className="form-label">Повтор пароля</label>
            <input className="form-control mb-3" type="password" value="password" readOnly />
            <button className="btn btn-success w-100" type="button">Задать пароль</button>
          </div>
        </div>
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
