import type { L10n } from '../lib/i18n';

/**
 * Sitedeki bütün metinler ve veriler burada. Bileşenlere sabit metin yazma.
 *
 * İçerik kuralı (PROFILE.md — "Kamuya açık konumlandırma kuralı"):
 * kamuya açık metinlerde PHP ve Laravel adı geçmez. Geniş teknoloji yetkinliği
 * gerektiğinde genel ifade kullanılır.
 */

export const profile = {
  name: 'Ömer Faruk Taşdemir',
  /** Header ve favicon'da kullanılan monogram. */
  monogram: 'ÖFT',
  role: {
    en: 'Team Lead · Go Backend Engineer',
    tr: 'Team Lead · Go Backend Geliştirici',
  } satisfies L10n,
  /**
   * Hero başlığı (H1). İsim künyede ve sayfa başlığında geçtiği için buraya
   * ne yaptığı yazılır — dergi kapağındaki manşet gibi.
   */
  headline: {
    en: 'I build backend systems that stay reliable.',
    tr: 'Güvenilir backend sistemleri kuruyorum.',
  } satisfies L10n,
  /** Hero sağ sütunu: kısa tanıtım. */
  intro: {
    en: 'Backend-focused software engineer with 5+ years of professional experience building reliable web applications, APIs and data-driven systems. I work primarily with Go and PostgreSQL, and I contribute across other stacks when a project needs full delivery.',
    tr: '5 yılı aşkın profesyonel deneyime sahip, backend odaklı bir yazılım geliştiricisiyim. Ağırlıklı olarak Go ve PostgreSQL ile güvenilir web uygulamaları, API’ler ve veri odaklı sistemler geliştiriyorum. Proje uçtan uca teslim gerektirdiğinde diğer teknoloji yığınlarında da çalışıyorum.',
  } satisfies L10n,
  /** İletişim bölümündeki uzun paragraf. */
  about: {
    en: 'I care about clear scope, secure data handling and delivery in small, testable steps. Before writing code I separate the work into scope and risks; I protect existing data, plan migrations carefully and document the setup, deployment and operational checks that come after.',
    tr: 'Net kapsamı, güvenli veri yönetimini ve test edilebilir küçük aşamalar hâlinde teslimi önemsiyorum. Koda başlamadan önce işi kapsam ve risklere ayırıyorum; mevcut veriyi koruyor, geçişleri dikkatle planlıyor ve kurulum, yayın ve işletme kontrollerini belgeliyorum.',
  } satisfies L10n,
} as const;

/**
 * Hero'nun altındaki tek satırlık künye. Kutu veya sayaç değil; virgülle
 * ayrılmış düz bilgi — sayfanın geri kalanıyla aynı sakinlikte.
 */
export const heroFacts: ReadonlyArray<L10n> = [
  { en: '5+ years of professional work', tr: '5 yılı aşkın profesyonel deneyim' },
  { en: 'Isparta, Türkiye', tr: 'Isparta, Türkiye' },
  { en: 'Available for freelance', tr: 'Freelance projelere açık' },
];

/* --------------------------------------------------------------------------
   Gezinme
   -------------------------------------------------------------------------- */

export const nav: ReadonlyArray<{ id: string; label: L10n }> = [
  { id: 'work', label: { en: 'Work', tr: 'Projeler' } },
  { id: 'skills', label: { en: 'Skills', tr: 'Yetkinlikler' } },
  { id: 'experience', label: { en: 'Experience', tr: 'Deneyim' } },
  { id: 'contact', label: { en: 'Contact', tr: 'İletişim' } },
];

/* --------------------------------------------------------------------------
   Projeler
   -------------------------------------------------------------------------- */

/** Filtre grupları; `all` her zaman ilk sırada durur. */
export const workFilters: ReadonlyArray<{ id: WorkGroup | 'all'; label: L10n }> = [
  { id: 'all', label: { en: 'All', tr: 'Tümü' } },
  { id: 'api', label: { en: 'Backend & APIs', tr: 'Backend & API' } },
  { id: 'apps', label: { en: 'Desktop & mobile', tr: 'Masaüstü & mobil' } },
  { id: 'ml', label: { en: 'Data & ML', tr: 'Veri & makine öğrenmesi' } },
];

export type WorkGroup = 'api' | 'apps' | 'ml';

export interface Project {
  id: string;
  title: string;
  group: WorkGroup;
  summary: L10n;
  /** Kart üzerindeki teknoloji rozetleri. Kısa tut; dört-beş taneyi geçme. */
  tags: readonly string[];
  /** Herkese açık depo adresi. Kapalı projelerde `null`. */
  href: string | null;
}

export const projects: readonly Project[] = [
  {
    id: 'kurban-video',
    title: 'Kurban Video',
    group: 'api',
    summary: {
      en: 'Multi-tenant platform that delivers qurban videos to their shareholders. Videos arrive through a Telegram bot, pass through a RabbitMQ queue for QR detection and FFmpeg processing, and are announced by SMS and WhatsApp. I am its top contributor.',
      tr: 'Kurban videolarını hissedarlarına ulaştıran çok kiracılı platform. Videolar Telegram botuyla alınıyor, RabbitMQ kuyruğunda QR tespiti ve FFmpeg işlemesinden geçiyor, SMS ve WhatsApp ile bildiriliyor. Projenin en çok katkı veren geliştiricisiyim.',
    },
    tags: ['Go', 'PostgreSQL', 'RabbitMQ', 'AWS S3', 'Vue.js'],
    href: null,
  },
  {
    id: 'hayrat-hesabim',
    title: 'Hayrat Hesabım',
    group: 'api',
    summary: {
      en: 'Central identity and single sign-on service running in production: OpenID Connect, OTP sign-in, a scoped management API and an audit log. I am its top contributor.',
      tr: 'Canlıda çalışan merkezi kimlik ve tek oturum açma servisi: OpenID Connect, OTP ile giriş, yetkisi sınırlandırılmış yönetim API’si ve denetim kaydı. Projenin en çok katkı veren geliştiricisiyim.',
    },
    tags: ['Go', 'PostgreSQL', 'Redis', 'OpenID Connect'],
    href: null,
  },
  {
    id: 'hay360',
    title: 'Hay360',
    group: 'api',
    summary: {
      en: 'Enterprise management system for non-profit work, built by a larger team. I develop features in the donation, reporting, sponsorship and signature approval modules.',
      tr: 'Sivil toplum çalışmaları için kalabalık bir ekiple geliştirilen kurumsal yönetim sistemi. Bağış, raporlama, sponsorluk ve imza onay modüllerinde geliştirme yapıyorum.',
    },
    tags: ['Go', 'PostgreSQL', 'Redis', 'Vue.js'],
    href: null,
  },
  {
    id: 'vazifedar',
    title: 'Vazifedar',
    group: 'apps',
    summary: {
      en: 'In-house task assignment and tracking: a native macOS app in SwiftUI, a Go backend and a Vue admin panel. I built the macOS app and its backend, and distribute it through Homebrew.',
      tr: 'Kurum içi görev atama ve takip sistemi: SwiftUI ile yazılmış macOS uygulaması, Go backend’i ve Vue yönetim paneli. macOS uygulamasını ve backend’ini geliştirdim, Homebrew ile dağıtıyorum.',
    },
    tags: ['Go', 'SwiftUI', 'macOS', 'PostgreSQL'],
    href: null,
  },
  {
    id: 'matbaa',
    title: 'Matbaa Yönetim Sistemi',
    group: 'api',
    summary: {
      en: 'Production management for a printing house, from work orders to station tracking, backed by a large automated test suite. I built most of it on my own; it is currently in pilot.',
      tr: 'İş emirlerinden istasyon takibine kadar matbaa üretimini yöneten, geniş bir otomatik test setiyle korunan sistem. Büyük bölümünü tek başıma geliştirdim; şu an pilot aşamasında.',
    },
    tags: ['Go', 'PostgreSQL', 'Vue.js', 'Docker'],
    href: null,
  },
  {
    id: 'awqatsalah',
    title: 'AwqatSalah Cookbook',
    group: 'api',
    summary: {
      en: 'Client examples for the Diyanet AwqatSalah API across five language stacks, all held to one shared technical contract: token caching, quota-aware authentication and secure secret handling.',
      tr: 'Diyanet AwqatSalah API’sini beş ayrı teknoloji yığınıyla kullanan örnek koleksiyonu. Hepsi tek bir teknik sözleşmeye bağlı: token önbelleği, kota farkındalıklı kimlik doğrulama ve gizli bilgi yönetimi.',
    },
    tags: ['Go', 'JavaScript', 'Python', 'REST'],
    href: 'https://github.com/omerfruk/AwqatSalah-Cookbook',
  },
  {
    id: 'xray-landmark',
    title: 'X-Ray Landmark Detection',
    group: 'ml',
    summary: {
      en: 'Deep learning pipeline for anatomical landmark detection on radiographs, built with PyTorch and MONAI alongside evaluation metrics and reproducible training scripts.',
      tr: 'Röntgen görüntülerinde anatomik nokta tespiti için derin öğrenme hattı. PyTorch ve MONAI ile kurulu; değerlendirme metrikleri ve tekrarlanabilir eğitim betikleri içeriyor.',
    },
    tags: ['Python', 'PyTorch', 'MONAI'],
    href: 'https://github.com/omerfruk/xray_landmark',
  },
];

/* --------------------------------------------------------------------------
   Yetkinlikler — hepsi PROFILE.md'de doğrulanmış maddelerden gelir.
   -------------------------------------------------------------------------- */

/**
 * Yetkinlik maddesi: ürün/teknoloji adları olduğu gibi kalır (Go, PostgreSQL),
 * açıklama niteliğindekiler iki dilde yazılır ("Role-based authorization").
 */
export type SkillItem = string | L10n;

export const skillGroups: ReadonlyArray<{ title: L10n; items: readonly SkillItem[] }> = [
  {
    title: { en: 'Backend', tr: 'Backend' },
    items: [
      'Go',
      { en: 'REST API design', tr: 'REST API tasarımı' },
      'Fiber',
      'WebSocket',
      { en: 'Role-based authorization', tr: 'Rol bazlı yetkilendirme' },
      { en: 'Tenant isolation', tr: 'Kurum bazlı izolasyon' },
      { en: 'Audit logging', tr: 'Audit log' },
    ],
  },
  {
    title: { en: 'Data', tr: 'Veri' },
    items: [
      'PostgreSQL',
      { en: 'Data modeling', tr: 'Veri modelleme' },
      { en: 'Migrations & seeds', tr: 'Migration ve seed' },
      'MongoDB',
      'SQLite',
      'Firebase Firestore',
    ],
  },
  {
    title: { en: 'Delivery', tr: 'Teslim' },
    items: [
      'Docker & Compose',
      { en: 'Automated tests', tr: 'Otomatik testler' },
      { en: 'Health & smoke checks', tr: 'Health ve smoke check' },
      'Cloudflare Pages',
      'Netlify',
      'PWA & Service Worker',
    ],
  },
  {
    title: { en: 'Clients & frontend', tr: 'İstemci & frontend' },
    items: ['Vue.js', 'TypeScript', 'React', 'SwiftUI (macOS)', 'Python'],
  },
];

/* --------------------------------------------------------------------------
   Deneyim ve eğitim — LinkedIn ile doğrulanmış kayıtlar.
   -------------------------------------------------------------------------- */

export interface TimelineEntry {
  org: string;
  title: L10n;
  /** Ekranda görünen tarih aralığı. */
  period: L10n;
  meta: L10n;
  /** Devam eden kayıt; küçük bir işaretle belirtilir. */
  current?: boolean;
}

export const experience: readonly TimelineEntry[] = [
  {
    org: 'Hay Teknoloji ve Yazılım A.Ş.',
    title: {
      en: 'Team Lead, Backend Engineer · Full-time',
      tr: 'Team Lead, Backend Geliştirici · Tam zamanlı',
    },
    period: { en: 'Jan 2021 — present', tr: 'Ocak 2021 — devam' },
    meta: { en: 'Isparta, Türkiye', tr: 'Isparta, Türkiye' },
    current: true,
  },
  {
    org: '2sworks Technologies',
    title: { en: 'Full Stack Developer · Part-time', tr: 'Full Stack Developer · Yarı zamanlı' },
    period: { en: 'Sep 2023 — Feb 2026', tr: 'Eylül 2023 — Şubat 2026' },
    meta: { en: 'Remote', tr: 'Uzaktan' },
  },
  {
    org: 'UniPubs',
    title: { en: 'Back End Developer · Freelance', tr: 'Back End Developer · Serbest' },
    period: { en: 'Mar 2023 — Jul 2023', tr: 'Mart 2023 — Temmuz 2023' },
    meta: { en: 'Remote', tr: 'Uzaktan' },
  },
  {
    org: 'Nozzle — Ship Management Software',
    title: { en: 'Frontend Developer · Part-time', tr: 'Frontend Developer · Yarı zamanlı' },
    period: { en: 'Jan 2023 — Jun 2023', tr: 'Ocak 2023 — Haziran 2023' },
    meta: { en: 'Remote', tr: 'Uzaktan' },
  },
];

export const education: readonly TimelineEntry[] = [
  {
    org: 'Süleyman Demirel Üniversitesi',
    title: {
      en: 'MSc, Computer Engineering',
      tr: 'Bilgisayar Mühendisliği, Yüksek Lisans',
    },
    period: { en: 'Aug 2023 — Oct 2026', tr: 'Ağustos 2023 — Ekim 2026' },
    meta: { en: 'Isparta, Türkiye', tr: 'Isparta, Türkiye' },
  },
  {
    org: 'Kütahya Dumlupınar Üniversitesi',
    title: { en: 'BSc, Computer Engineering', tr: 'Bilgisayar Mühendisliği, Lisans' },
    period: { en: 'Sep 2017 — Jun 2022', tr: 'Eylül 2017 — Haziran 2022' },
    meta: { en: 'Kütahya, Türkiye', tr: 'Kütahya, Türkiye' },
  },
];

/* --------------------------------------------------------------------------
   İletişim
   -------------------------------------------------------------------------- */

/**
 * İndirilebilir özgeçmiş (public/cv/). Herkese açık sürümdür: telefon ve kişisel
 * gmail adresi PDF'te de yer almaz.
 */
export const cv = {
  en: '/cv/omer-faruk-tasdemir-cv-en.pdf',
  tr: '/cv/omer-faruk-tasdemir-cv-tr.pdf',
} satisfies L10n;

export const contact = {
  /**
   * Cloudflare Email Routing ile gmail hesabına yönleniyor (bkz. DEPLOY.md).
   * Alan adının kendi adresi olduğu için kamuya açık sayfada bu kullanılır;
   * gmail adresi sitede geçmez.
   */
  email: 'info@omerfruk.com',
  location: { en: 'Isparta, Türkiye', tr: 'Isparta, Türkiye' } satisfies L10n,
  availability: {
    en: 'Open to freelance work up to 30 hours per week.',
    tr: 'Haftada 30 saate kadar freelance projelere açığım.',
  } satisfies L10n,
  /**
   * Telefon numarası bilinçli olarak kapalı: herkese açık bir sayfadaki numara
   * spam toplayıcılarının ilk hedefi oluyor. Yayınlamak istersen numarayı yaz
   * (`'+90 554 513 7809'`); iletişim bölümü satırı kendiliğinden ekler.
   */
  phone: null as string | null,
  links: [
    { label: 'GitHub', handle: '@omerfruk', href: 'https://github.com/omerfruk' },
    {
      label: 'LinkedIn',
      handle: 'ömer-faruk-taşdemir',
      href: 'https://www.linkedin.com/in/%C3%B6mer-faruk-ta%C5%9Fdemir-255114183/',
    },
    { label: 'Arc', handle: '@omerfruk', href: 'https://arc.dev/@omerfruk' },
  ],
} as const;

/* --------------------------------------------------------------------------
   Bölüm başlıkları ve serbest metinler
   -------------------------------------------------------------------------- */

export const copy = {
  skipToContent: { en: 'Skip to content', tr: 'İçeriğe geç' },
  openMenu: { en: 'Open menu', tr: 'Menüyü aç' },
  closeMenu: { en: 'Close menu', tr: 'Menüyü kapat' },
  langSwitchLabel: { en: 'Türkçe', tr: 'English' },
  langSwitchTitle: { en: 'Switch to Turkish', tr: 'Switch to English' },

  heroPrimaryCta: { en: 'Get in touch', tr: 'İletişime geç' },
  cvCta: { en: 'Download CV (PDF)', tr: 'CV’yi indir (PDF)' },
  heroSecondaryCta: { en: 'See the work', tr: 'Projelere bak' },

  workEyebrow: { en: 'Selected work', tr: 'Seçili projeler' },
  workTitle: {
    en: 'Systems I have built, with my team and on my own.',
    tr: 'Ekibimle ve tek başıma kurduğum sistemler.',
  },
  workDescription: {
    en: 'Most of these are company projects in private repositories, so they are described rather than linked. The public ones carry their source.',
    tr: 'Çoğu kapalı depodaki şirket projeleri olduğu için bağlantı yerine açıklama veriliyor. Herkese açık olanlarda kaynak koda ulaşabilirsin.',
  },
  workPrivate: { en: 'Private repository', tr: 'Kapalı depo' },
  workViewRepo: { en: 'View repository', tr: 'Depoyu görüntüle' },
  workFilterLabel: { en: 'Filter projects by area', tr: 'Projeleri alana göre filtrele' },
  workEmpty: { en: 'Nothing listed in this area yet.', tr: 'Bu alanda henüz kayıt yok.' },

  skillsEyebrow: { en: 'Capabilities', tr: 'Yetkinlikler' },
  skillsTitle: {
    en: 'What I reach for, and what I have shipped with.',
    tr: 'Kullandığım ve teslim ettiğim teknolojiler.',
  },
  skillsDescription: {
    en: 'Go, PostgreSQL and Vue.js carry five years of professional use each. The rest is drawn from work that shipped, not from a reading list.',
    tr: 'Go, PostgreSQL ve Vue.js’in her biri beş yıllık profesyonel kullanıma dayanıyor. Geri kalanı okuma listesinden değil, teslim edilmiş işlerden geliyor.',
  },

  experienceEyebrow: { en: 'Experience', tr: 'Deneyim' },
  experienceTitle: { en: 'Where I have worked.', tr: 'Çalıştığım yerler.' },
  educationTitle: { en: 'Education', tr: 'Eğitim' },
  currentBadge: { en: 'Current', tr: 'Sürüyor' },

  contactEyebrow: { en: 'Contact', tr: 'İletişim' },
  contactTitle: {
    en: 'Tell me about the system you need built.',
    tr: 'Kurulmasını istediğin sistemi anlat.',
  },
  contactEmailLabel: { en: 'Email', tr: 'E-posta' },
  contactPhoneLabel: { en: 'Phone', tr: 'Telefon' },
  contactLocationLabel: { en: 'Location', tr: 'Konum' },
  contactElsewhere: { en: 'Elsewhere', tr: 'Diğer profiller' },

  footerNote: {
    en: 'Built with React, Tailwind CSS and Cloudflare Pages. Source on GitHub.',
    tr: 'React, Tailwind CSS ve Cloudflare Pages ile kuruldu. Kaynak kodu GitHub’da.',
  },
  footerRights: { en: 'All rights reserved.', tr: 'Tüm hakları saklıdır.' },
  backToTop: { en: 'Back to top', tr: 'Başa dön' },
} as const;

/** Sayfa başlığı ve açıklaması — prerender her dil için buradan okur. */
export const meta = {
  title: {
    en: 'Ömer Faruk Taşdemir — Backend Engineer · Go, PostgreSQL, REST APIs',
    tr: 'Ömer Faruk Taşdemir — Backend Geliştirici · Go, PostgreSQL, REST API',
  } satisfies L10n,
  description: {
    en: 'Backend engineer with 5+ years of experience building reliable APIs and data-driven systems with Go, PostgreSQL and Docker. Based in Isparta, Türkiye; available for freelance work.',
    tr: 'Go, PostgreSQL ve Docker ile güvenilir API’ler ve veri odaklı sistemler kuran, 5 yılı aşkın deneyimli backend geliştirici. Isparta merkezli; freelance projelere açık.',
  } satisfies L10n,
  siteUrl: 'https://omerfruk.com',
} as const;

export const repoUrl = 'https://github.com/omerfruk/omerfruk.com';
