export const APK_CONFIG = {
  // Hosted via GitHub Releases (upload `meeCrebit-v1.0.apk` to the latest release of Uttham68/meeCrebit).
  downloadUrl: 'https://github.com/Uttham68/meeCrebit/releases/latest/download/meeCrebit-v1.0.apk',
  fileName: 'meeCrebit-v1.0.apk',
  version: 'v1.0',
  minAndroid: 'Android 7.0+',
  permissionsNote: 'Zero internet permission',
  supportEmail: 'support@meecrebit.app',
}

export const DEVELOPER_INFO = {
  name: 'Uttham',
  role: 'Indie Android & Full-Stack Developer',
  portfolioUrl: 'https://updevr.netlify.app',
  portfolioLabel: 'updevr.netlify.app',
  upiId: 'uttham@kotakbank',
  bio: 'Building calm, privacy-first software that works seamlessly offline and respects your data. meeCrebit was crafted so anyone can track every rupee without bank logins, cloud sync, or ads.',
  stack: ['Kotlin', 'Jetpack Compose', 'On-Device ML', 'AES-256 GCM'],
}

export interface FeatureCardItem {
  id: string
  badge: string
  title: string
  description: string
  image: string
  alt: string
}

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: 'budget-planner',
    badge: 'BUDGETING',
    title: 'Monthly Budget Planner',
    description: 'Set category caps, copy last month in one tap, and watch live daily Safe-to-Spend pace update automatically.',
    image: '/screenshots/cards/plan-budgets.png',
    alt: 'meeCrebit Plan Monthly Budgets bottom sheet with presets and category allocations',
  },
  {
    id: 'custom-categories',
    badge: 'PERSONALIZATION',
    title: 'Custom Categories & Auto-Learn',
    description: 'Add, rename, recolor, or hide categories. Change a merchant once and future SMS automatically remember.',
    image: '/screenshots/cards/manage-categories.png',
    alt: 'meeCrebit Manage Categories sheet showing custom colored categories',
  },
  {
    id: 'quick-add-banks',
    badge: 'SMART ENTRY',
    title: 'Auto-Detected Banks & Splits',
    description: 'Only the banks actually found in your SMS appear as quick chips, with split-bill sharing built right in.',
    image: '/screenshots/cards/quick-add-banks.png',
    alt: 'meeCrebit Add Transaction dialog with auto-detected bank account chips',
  },
  {
    id: 'notif-listener',
    badge: 'REAL-TIME',
    title: 'Payment App Notification Listener',
    description: 'Capture ₹1+ alerts from GPay, PhonePe, Paytm, bank apps, and emails offline with smart cross-source deduplication.',
    image: '/screenshots/4.png',
    alt: 'meeCrebit Settings showing Android setup guide, biometric lock, and notification guard',
  },
  {
    id: 'hold-to-wipe',
    badge: 'SAFETY',
    title: 'Encrypted Vault & Hold-to-Wipe',
    description: 'Save everything into a single AES-256 GCM file before updating, and guard resets with an intentional 1.8s hold.',
    image: '/screenshots/cards/hold-to-wipe.png',
    alt: 'meeCrebit Hold-to-Wipe confirmation dialog protecting local ledger data',
  },
  {
    id: 'onboarding-tour',
    badge: 'FIRST RUN',
    title: 'Guided Onboarding & Coach Marks',
    description: 'Clean welcome tour, one-tap SMS setup, starter budget picker, and interactive spotlight tips on Home.',
    image: '/screenshots/cards/onboarding-vault.png',
    alt: 'meeCrebit first-time user onboarding welcome screen',
  },
]

export const SCREENSHOTS = {
  hero: {
    src: '/screenshots/1.png',
    alt: 'meeCrebit home dashboard showing Safe to Spend Today, monthly spends, budget progress, and weekly bar chart',
  },
  offlineFirst: {
    src: '/screenshots/2.png',
    alt: 'meeCrebit offline transaction receipt details extracted automatically from SMS with split and recategorize options',
  },
  smartBudgets: {
    src: '/screenshots/3.png',
    alt: 'meeCrebit unified Insights and Budgets screen showing monthly overview, category share bar, and weekly breakdown',
  },
  zeroAds: {
    src: '/screenshots/4.png',
    alt: 'meeCrebit settings showing Android setup guide, dark appearance, biometric vault lock, and notification guard',
  },
}

export interface FeatureShowcase {
  id: string
  eyebrow: string
  titleLines: string[]
  description: string
  highlights: string[]
  screenshot: { src: string; alt: string }
}

export const FEATURES: FeatureShowcase[] = [
  {
    id: 'offline-first',
    eyebrow: '01 / PRIVACY',
    titleLines: ['Offline.', 'First.'],
    description:
      'Auto SMS parsing, local privacy, zero bank logins required. Every rupee stays inside your phone — we never even request internet permission.',
    highlights: [
      'On-device SMS parser',
      'Auto bank & UPI payer detection',
      'AES-256 encrypted local backups',
    ],
    screenshot: SCREENSHOTS.offlineFirst,
  },
  {
    id: 'smart-budgets',
    eyebrow: '02 / CLARITY',
    titleLines: ['Smart.', 'Budgets.'],
    description:
      'Category limits, daily pace bars, and instant spending insights. See exactly what is safe to spend today with self-transfers automatically excluded.',
    highlights: [
      'Safe-to-Spend daily pace',
      'Unified Insights & Budgets',
      'Self-transfer auto-exclusion',
    ],
    screenshot: SCREENSHOTS.smartBudgets,
  },
  {
    id: 'zero-ads',
    eyebrow: '03 / CRAFT',
    titleLines: ['Zero.', 'Ads.'],
    description:
      'Clean CSV exports and pure distraction-free utility. No credit-score upsells, no loan banners, no trackers — just a calm ledger that respects your time.',
    highlights: [
      'One-tap CSV statements',
      'Biometric vault lock',
      'Auto-learning categories',
    ],
    screenshot: SCREENSHOTS.zeroAds,
  },
]

export interface ComparisonCard {
  badge: string
  title: string
  subtitle: string
  points: string[]
  highlight?: boolean
}

export const COMPARISON_CARDS: ComparisonCard[] = [
  {
    badge: 'SPREADSHEETS',
    title: 'Manual Entry',
    subtitle: 'Easy to forget by Day 4',
    points: [
      'Copy-pasting every UPI spend',
      'No daily safe-to-spend pace',
      'Hours lost reconciling SMS',
    ],
  },
  {
    badge: 'MEECREBIT.',
    title: '100% Offline Vault',
    subtitle: 'Automatic & private by design',
    points: [
      'Zero internet permission required',
      'Auto-parses banks & payer names',
      'Smart budgets & self-transfer filter',
    ],
    highlight: true,
  },
  {
    badge: 'CLOUD APPS',
    title: 'Ad-Filled Trackers',
    subtitle: 'Your inbox leaves your phone',
    points: [
      'Loan offers & credit-score popups',
      'Requires cloud account login',
      'Exports locked behind paywalls',
    ],
  },
]

export interface Testimonial {
  initials: string
  name: string
  role: string
  quote: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: 'AR',
    name: 'Arjun Reddy',
    role: 'Software Engineer · Hyderabad',
    quote:
      'Finally an Indian SMS expense tracker that asks for zero bank passwords and zero internet. It even catches my Kotak card spends and payer names cleanly.',
  },
  {
    initials: 'PM',
    name: 'Priya Menon',
    role: 'Product Designer · Bengaluru',
    quote:
      'The OLED UI feels genuinely calm compared to noisy fintech apps. Safe-to-Spend today plus self-transfer filtering fixed my monthly budget math overnight.',
  },
  {
    initials: 'KS',
    name: 'Karthik Sharma',
    role: 'Founder · Pune',
    quote:
      'Exporting a clean CSV statement without hitting a paywall or dismissing loan popups is refreshing. Encrypted local backup before updating the APK is a great touch.',
  },
]

export const AVATAR_STACK = [
  { initials: 'AR', label: 'Arjun', x: -16, y: -8 },
  { initials: 'PM', label: 'Priya', x: -8, y: 6 },
  { initials: 'KS', label: 'Karthik', x: 0, y: -10 },
  { initials: 'SN', label: 'Sneha', x: 8, y: 6 },
  { initials: 'VR', label: 'Vikram', x: 16, y: -8 },
]

export const PLAY_PROTECT_STEPS = [
  {
    step: '01',
    title: 'Open Google Play Store',
    detail: 'Tap your profile picture in the top-right corner and select Play Protect.',
  },
  {
    step: '02',
    title: 'Open Play Protect Settings',
    detail: 'Tap the gear (⚙️) icon at the top right of the Play Protect screen.',
  },
  {
    step: '03',
    title: 'Turn Off Scan Temporarily',
    detail: 'Toggle off "Scan apps with Play Protect" and confirm so the signed APK installs smoothly.',
  },
  {
    step: '04',
    title: 'Install & Re-Enable Anytime',
    detail: 'Install meeCrebit-v1.0.apk, then turn Play Protect back on afterward if you prefer.',
  },
]

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Turn Off Play Protect',
    detail:
      'Play Store → Profile → Play Protect → ⚙️ → toggle off "Scan apps with Play Protect" before installing.',
  },
  {
    step: '02',
    title: 'Download Signed APK',
    detail:
      'Click Get app to download meeCrebit-v1.0.apk directly onto your Android device (Android 7.0+).',
  },
  {
    step: '03',
    title: 'Allow Unknown Apps',
    detail:
      'Tap the downloaded APK and grant "Install unknown apps" permission for your browser or Files app once.',
  },
  {
    step: '04',
    title: 'Grant Read-Only SMS',
    detail:
      'Complete the quick onboarding flow to auto-track bank & UPI alerts 100% locally with zero cloud uploads.',
  },
]

export type LegalDocKey = 'privacy' | 'terms' | 'disclaimer'

export interface LegalSection {
  heading: string
  body: string
}

export interface LegalDocument {
  key: LegalDocKey
  title: string
  updated: string
  sections: LegalSection[]
}

export const LEGAL_DOCS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    updated: 'Last updated: December 30, 2026',
    sections: [
      {
        heading: '1. Zero Internet Permission & 100% On-Device Storage',
        body: 'meeCrebit does not request Android INTERNET permission. All parsed SMS transactions, budgets, categories, bills, goals, and split records are stored exclusively in your phone’s local SQLite/Room database.',
      },
      {
        heading: '2. Why SMS Access Is Requested',
        body: 'Read-only SMS access (READ_SMS / RECEIVE_SMS) is used strictly on-device to detect bank debit/credit alerts, UPI transactions, payer names, and balances. Personal chats, OTPs, promotional messages, and failed alerts are ignored and never uploaded or shared.',
      },
      {
        heading: '3. Backups & Biometric Security',
        body: 'Encrypted .meecrebit backups use AES-256 GCM with a passphrase you choose. We do not have access to your passphrase or backup files. Optional biometric lock uses Android’s native hardware-backed BiometricPrompt.',
      },
      {
        heading: '4. No Analytics, Ads, or Third-Party SDKs',
        body: 'meeCrebit contains zero advertising SDKs, zero tracking pixels, zero analytics collectors, and zero account registration requirements. Uninstalling the app removes all local app data unless you manually saved a backup file.',
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    updated: 'Last updated: December 30, 2026',
    sections: [
      {
        heading: '1. License & Permitted Use',
        body: 'meeCrebit is provided as a personal offline finance tracking utility for Android devices. You may install the signed APK for personal, non-commercial use. Redistributing modified APKs or misrepresenting authorship is not permitted.',
      },
      {
        heading: '2. Accuracy of Automated SMS Parsing',
        body: 'Bank and UPI SMS formats vary across institutions and change without notice. While meeCrebit uses on-device parsing rules and local learning to maximize accuracy, you remain responsible for reviewing transactions and budgets before making financial decisions.',
      },
      {
        heading: '3. Data Responsibility & App Updates',
        body: 'Because meeCrebit stores data solely on your device, we cannot recover lost data if your phone is lost, wiped, or uninstalled. Always create an encrypted .meecrebit backup from Settings before changing devices or installing major updates.',
      },
      {
        heading: '4. Direct APK Installation & Play Protect',
        body: 'Because meeCrebit is distributed directly via this website rather than the Google Play Store, Android may require temporarily turning off Google Play Protect and allowing unknown apps from your browser during installation.',
      },
      {
        heading: '5. Limitation of Liability',
        body: 'meeCrebit is provided “as is” without warranties of any kind. To the maximum extent permitted by law, the creator is not liable for financial losses, missed bill reminders, or data loss arising from use of the app.',
      },
    ],
  },
  disclaimer: {
    key: 'disclaimer',
    title: 'Copyright & Disclaimers',
    updated: 'Last updated: December 30, 2026',
    sections: [
      {
        heading: '1. Copyright Notice',
        body: '© 2026 meeCrebit. All rights reserved. The meeCrebit brand name, stacked logo mark, UI design, landing page, and original application source code are protected under applicable copyright laws.',
      },
      {
        heading: '2. Independent App — No Bank Affiliation',
        body: 'meeCrebit is an independent personal finance tool and is NOT affiliated with, endorsed by, or sponsored by HDFC Bank, SBI, ICICI Bank, Axis Bank, Kotak Mahindra Bank, NPCI, UPI, Google Pay, PhonePe, Paytm, or any other financial institution. All bank and service names appear solely for descriptive compatibility.',
      },
      {
        heading: '3. Not Financial, Tax, or Legal Advice',
        body: 'Calculations shown in meeCrebit—including Safe-to-Spend daily pace, spending insights, self-transfer exclusions, and CSV exports—are informational budgeting aids only and do not constitute certified financial, accounting, tax, or legal advice.',
      },
      {
        heading: '4. Android & Google Play Protect Notice',
        body: 'Android and Google Play Protect are trademarks of Google LLC. Direct APK installs outside the Play Store trigger standard Play Protect warnings; always verify you are downloading the APK strictly from the official meeCrebit website.',
      },
    ],
  },
}
