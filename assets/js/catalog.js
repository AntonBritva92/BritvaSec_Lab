window.CYBER_CATALOG = [
  // Рівень 1: База
  {
    id: "01-checklist",
    num: "01",
    title: "Чек-лист базової кібергігієни",
    desc: "Оцінка поточного рівня захисту: паролі, 2FA, оновлення, бекапи та топ-3 дірки, які треба закрити сьогодні.",
    level: 1,
    levelName: "Рівень 1: База",
    tags: ["аудит", "звички"],
    file: "tools/01-checklist.html",
    status: "ready"
  },
  {
    id: "02-passwords",
    num: "02",
    title: "Генератор паролів і Diceware",
    desc: "Створення криптостійких паролів та парольних фраз українською з підрахунком ентропії в бітах.",
    level: 1,
    levelName: "Рівень 1: База",
    tags: ["паролі", "ентропія"],
    file: "tools/02-passwords.html",
    status: "ready"
  },
  {
    id: "03-url-inspector",
    num: "03",
    title: "«Рентген» посилань (URL Inspector)",
    desc: "Розбір підозрілого лінка на складові: реальний домен, фейкові піддомени, трекери та підміна символів (punycode).",
    level: 1,
    levelName: "Рівень 1: База",
    tags: ["URL", "фішинг"],
    file: "tools/03-url-inspector.html",
    status: "ready"
  },
  {
    id: "04-crack-time",
    num: "04",
    title: "Калькулятор злому пароля",
    desc: "Локальна оцінка часу brute-force підбору на звичайному ПК проти GPU-ферми та пошук типових слабких патернів.",
    level: 1,
    levelName: "Рівень 1: База",
    tags: ["brute-force", "паролі"],
    file: "tools/04-crack-time.html",
    status: "ready"
  },
  {
    id: "05-vishing",
    num: "05",
    title: "Квіз проти вішингу",
    desc: "Діалогова імітація дзвінка від «служби безпеки банку» з розбором психологічних маніпуляцій у реальному часі.",
    level: 1,
    levelName: "Рівень 1: База",
    tags: ["соцінженерія", "дзвінки"],
    file: "tools/05-vishing.html",
    status: "ready"
  },

  // Рівень 2: Браузерні API
  {
    id: "06-phishing",
    num: "06",
    title: "Фішинг-симулятор",
    desc: "Реалістичні листи й повідомлення з перевіркою справжніх URL, заголовків та розбором червоних прапорців.",
    level: 2,
    levelName: "Рівень 2: Браузер",
    tags: ["фішинг", "пошта", "telegram"],
    file: "tools/06-phishing.html",
    status: "ready"
  },
  {
    id: "07-exif-cleaner",
    num: "07",
    title: "Інспектор і очищувач EXIF",
    desc: "Витягує з фото модель камери, дату та GPS-координати прямо в браузері й дозволяє завантажити очищену копію.",
    level: 2,
    levelName: "Рівень 2: Браузер",
    tags: ["приватність", "EXIF", "Canvas"],
    file: "tools/07-exif-cleaner.html",
    status: "ready"
  },
  {
    id: "08-permissions",
    num: "08",
    title: "Аудитор дозволів смартфона",
    desc: "Симуляція налаштувань Android/iOS: знайди зайві доступи у додатків (ліхтарик із контактами, калькулятор із мікрофоном).",
    level: 2,
    levelName: "Рівень 2: Браузер",
    tags: ["смартфон", "дозволи"],
    file: "tools/08-permissions.html",
    status: "ready"
  },
  {
    id: "09-fingerprint",
    num: "09",
    title: "Цифровий відбиток браузера",
    desc: "Живе демо даних, які браузер віддає сайтам навіть без cookies і в режимі інкогніто (WebGL, екран, часовий пояс).",
    level: 2,
    levelName: "Рівень 2: Браузер",
    tags: ["анонімність", "WebGL"],
    file: "tools/09-fingerprint.html",
    status: "ready"
  },
  {
    id: "10-quishing",
    num: "10",
    title: "Тренажер QR-фішингу (Quishing)",
    desc: "Інтерактивні кейси з підробленими QR-кодами на паркоматах, у месенджерах та квитанціях із трасуванням редіректів.",
    level: 2,
    levelName: "Рівень 2: Браузер",
    tags: ["QR", "редіректи"],
    file: "tools/10-quishing.html",
    status: "ready"
  },

  // Рівень 3: Механіки
  {
    id: "11-2fa-sim",
    num: "11",
    title: "Симулятор 2FA (SMS vs TOTP vs Passkey)",
    desc: "Запускай SIM-свопінг, AiTM-фішинг і витік паролів проти різних типів автентифікації, щоб побачити, що вистоїть.",
    level: 3,
    levelName: "Рівень 3: Механіки",
    tags: ["MFA", "FIDO2", "атаки"],
    file: "tools/11-2fa-sim.html",
    status: "ready"
  },
  {
    id: "12-osint",
    num: "12",
    title: "OSINT-детектив за 3 хвилини",
    desc: "Збери досьє з відкритого профілю вигаданої людини, щоб зрозуміти, як овершерінг допомагає зламати акаунт.",
    level: 3,
    levelName: "Рівень 3: Механіки",
    tags: ["OSINT", "овершерінг"],
    file: "tools/12-osint.html",
    status: "ready"
  },
  {
    id: "13-webcrypto",
    num: "13",
    title: "Шифрування vs Хешування",
    desc: "Інтерактивна лабораторія на Web Crypto API: Base64, лавинний ефект SHA-256 та симетричне шифрування AES-GCM.",
    level: 3,
    levelName: "Рівень 3: Механіки",
    tags: ["криптографія", "SHA-256", "AES"],
    file: "tools/13-webcrypto.html",
    status: "ready"
  },
  {
    id: "14-evil-twin",
    num: "14",
    title: "Фейковий Wi-Fi у кав'ярні (MITM)",
    desc: "Два екрани поруч: телефон жертви та консоль перехоплення трафіку. Вмикай HTTPS і VPN та дивись, як змінюються пакети.",
    level: 3,
    levelName: "Рівень 3: Механіки",
    tags: ["Wi-Fi", "MITM", "VPN"],
    file: "tools/14-evil-twin.html",
    status: "ready"
  },
  {
    id: "15-backup-321",
    num: "15",
    title: "Конструктор бекапів 3-2-1",
    desc: "Розклади критичні дані по носіях і запусти симуляцію катастроф (шифрувальник, крадіжка ноута, бан хмари).",
    level: 3,
    levelName: "Рівень 3: Механіки",
    tags: ["бекапи", "DRP"],
    file: "tools/15-backup-321.html",
    status: "ready"
  },

  // Рівень 4: Хардкор
  {
    id: "16-ransomware",
    num: "16",
    title: "Симулятор шифрувальника (Sandbox)",
    desc: "Безпечна імітація робочого столу після запуску фейкового рахунку: відпрацюй правильний порядок дій реагування на інцидент.",
    level: 4,
    levelName: "Рівень 4: Хардкор",
    tags: ["ransomware", "IR"],
    file: "tools/16-ransomware.html",
    status: "ready"
  },
  {
    id: "17-prompt-injection",
    num: "17",
    title: "Пісочниця Prompt Injection",
    desc: "Спробуй витягнути секретний токен із корпоративного AI-бота, а потім увімкни захисні фільтри та перевір їхню роботу.",
    level: 4,
    levelName: "Рівень 4: Хардкор",
    tags: ["AI Security", "OWASP LLM"],
    file: "tools/17-prompt-injection.html",
    status: "ready"
  },
  {
    id: "18-ciso-budget",
    num: "18",
    title: "Стратегія «Бюджет кібербезпеки»",
    desc: "12 місяців на посаді менеджера з ІБ: розподіляй бюджет між MFA, навчанням, EDR і бекапами, відбиваючи реальні інциденти.",
    level: 4,
    levelName: "Рівень 4: Хардкор",
    tags: ["ризики", "управління"],
    file: "tools/18-ciso-budget.html",
    status: "ready"
  },
  {
    id: "19-mini-soc",
    num: "19",
    title: "Браузерний міні-SOC",
    desc: "Живий потік логів SIEM: за 2 хвилини відфільтруй шум, знайди реальну атаку й заблокуй зловмисника без даунтайму для офісу.",
    level: 4,
    levelName: "Рівень 4: Хардкор",
    tags: ["SIEM", "логи", "SOC"],
    file: "tools/19-mini-soc.html",
    status: "ready"
  },
  {
    id: "20-ddos-waf",
    num: "20",
    title: "Симулятор DDoS і налаштування WAF",
    desc: "Візуальний потік трафіку на Canvas: крути Rate Limiting і JS-челленджі на льоту, щоб втримати сервер живим.",
    level: 4,
    levelName: "Рівень 4: Хардкор",
    tags: ["DDoS", "WAF", "Canvas"],
    file: "tools/20-ddos-waf.html",
    status: "ready"
  },
  // Звір назви полів (num/level/url/desc тощо) із наявними записами в твоєму catalog.js
{
  id: "21-wifi-router",
  num: "21",
  level: 1,
  title: "Налаштування домашнього Wi-Fi роутера",
  desc: "Імітація веб-панелі роутера: прибери заводські паролі, WPS, віддалений доступ і налаштуй безпечну гостьову мережу.",
  tags: ["#Wi-Fi", "#роутер", "#база"],
  url: "tools/21-wifi-router.html",
  status: "ready"
},
{
  id: "22-ib-audit",
  num: "22",
  level: 3,
  title: "Базовий аудит ІБ (Gap Analysis)",
  desc: "Проведи міні-аудит малого бізнесу по 6 доменах, перевір докази та збери план виправлень у Markdown-звіт.",
  tags: ["#аудит", "#ризики", "#ISO27001"],
  url: "tools/22-ib-audit.html",
  status: "ready"
}
];