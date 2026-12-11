// Facts and channels of Школа Ерудит — only from veon/client.json (C-001…C-010, company.contacts, socials).
export const school = {
  name: "Школа Ерудит",
  phone: "+38 096 243 24 65",
  tel: "tel:+380962432465",
  email: "hello@erudyt.org",
  mailMeeting: "mailto:hello@erudyt.org?subject=" + encodeURIComponent("Запис на зустріч"),
  telegram: "https://t.me/erudytschool",
  whatsapp: "https://wa.me/380962432465",
  instagram: "https://www.instagram.com/erudytschool/",
  facebook: "https://www.facebook.com/erudyt",
  city: "Львів",
  street: "вул. Зелена, 95а",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Зелена, 95а"),
  days: "Пн–Пт",
  hours: "9:00–18:00",
  licence: "АЕ 287771",
} as const;

// C-006: 16 villages, sorted by the Ukrainian alphabet and grouped by first letter (a book index).
export const villages = [
  "Кротошин", "Солонка", "Зубра", "Пасіки-Зубрицькі", "Малечковичі", "Сокільники", "Скнилів", "Оброшино",
  "Конопниця", "Зимна Вода", "Рудно", "Рясне-Руське", "Підрясне", "Брюховичі", "Малехів", "Винники",
].sort((a, b) => a.localeCompare(b, "uk"));

export const chapters = [
  { id: "pravyla", num: "I", title: "Правила" },
  { id: "navchannia", num: "II", title: "Навчання" },
  { id: "pidviz", num: "III", title: "Підвіз" },
  { id: "povsiakdennia", num: "IV", title: "Тиждень" },
  { id: "vstup", num: "V", title: "Вартість і вступ" },
  { id: "kontakty", num: "VI", title: "Вихідні дані" },
] as const;
