export const profile = {
  name: 'Vikas Dubey',
  firstName: 'Vikas',
  lastName: 'Dubey',
  title: 'Senior React Native Engineer',
  location: 'Indore, India',
  availability: 'Open to Remote',
  phone: '+91-7581048000',
  email: 'vikasdubeysu9090@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vikas-dubey-a58b97194/',
  github: 'https://github.com/SKYLARK-13',
  resumeUrl: '/Vikas_Dubey_Resume.pdf',
  portrait: '/vikas-dubey-portrait.jpg',
  summary:
    'Senior React Native engineer with 5.5+ years at Walkover, building B2B mobile apps used by 1,000+ businesses and production SDKs for MSG91 and Giddh. Built 3 production apps and 5 SDKs from scratch, led a team of 3, and owned releases to Google Play, the App Store, npm and pub.dev. Strongest where the JavaScript layer ends: native Android/iOS modules, SIP/WebRTC calling and mobile security. Looking for a Senior React Native role.',
  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'Indore Institute of Science and Technology',
    cgpa: '9.0',
    years: '2018–2022',
  },
}

export const stats = [
  { value: '5.5', suffix: '+', label: 'Years experience' },
  { value: '1,000', suffix: '+', label: 'Businesses served' },
  { value: '3', suffix: '', label: 'Production B2B apps' },
  { value: '5', suffix: '', label: 'SDKs shipped' },
]

export const personalInfos = [
  { label: 'First name', value: 'Vikas' },
  { label: 'Last name', value: 'Dubey' },
  { label: 'Location', value: 'Indore, India' },
  { label: 'Availability', value: 'Open to Remote' },
  { label: 'Phone', value: '+91-7581048000', href: 'tel:+917581048000' },
  {
    label: 'Email',
    value: 'vikasdubeysu9090@gmail.com',
    href: 'mailto:vikasdubeysu9090@gmail.com',
    wide: true,
  },
  {
    label: 'LinkedIn',
    value: 'vikas-dubey',
    href: 'https://www.linkedin.com/in/vikas-dubey-a58b97194/',
  },
  {
    label: 'GitHub',
    value: 'SKYLARK-13',
    href: 'https://github.com/SKYLARK-13',
  },
  { label: 'Languages', value: 'English, Hindi' },
]

export const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { name: 'TypeScript', level: 92 },
      { name: 'JavaScript', level: 95 },
      { name: 'Kotlin', level: 72 },
      { name: 'Swift', level: 70 },
      { name: 'Dart', level: 78 },
    ],
  },
  {
    title: 'Mobile & Architecture',
    skills: [
      { name: 'React Native', level: 96 },
      { name: 'New Architecture', level: 84 },
      { name: 'Hermes', level: 86 },
      { name: 'Expo', level: 80 },
      { name: 'Flutter', level: 80 },
    ],
  },
  {
    title: 'State & Realtime',
    skills: [
      { name: 'Redux Toolkit', level: 90 },
      { name: 'Zustand', level: 82 },
      { name: 'Native modules', level: 90 },
      { name: 'WebRTC / SIP', level: 88 },
      { name: 'Socket.IO / FCM', level: 90 },
    ],
  },
  {
    title: 'Platform & Quality',
    skills: [
      { name: 'SDK architecture', level: 92 },
      { name: 'VAPT / SSL pinning', level: 84 },
      { name: 'Detox / Jest', level: 82 },
      { name: 'Fastlane / GHA', level: 88 },
      { name: 'Firebase suite', level: 85 },
    ],
  },
]

export const skillCatalog = [
  {
    title: 'Languages',
    skills: [
      'TypeScript',
      'JavaScript',
      'Kotlin',
      'Swift',
      'Objective-C',
      'Java',
      'Dart',
      'C++',
      'HTML5',
      'CSS3',
    ],
  },
  {
    title: 'Mobile & Architecture',
    skills: [
      'React Native',
      'New Architecture (Fabric, TurboModules, JSI)',
      'Hermes',
      'Expo',
      'Flutter',
      'React.js',
      'React Navigation',
      'Reanimated',
      'Native Modules',
      'In-App Purchases',
    ],
  },
  {
    title: 'State & Data',
    skills: [
      'Redux',
      'Redux Toolkit',
      'Redux Saga',
      'Redux Thunk',
      'Zustand',
      'Context API',
      'GraphQL',
      'TanStack Query (React Query)',
      'REST APIs',
      'Realm',
      'SQLite',
      'AsyncStorage',
    ],
  },
  {
    title: 'Real-Time & Calling',
    skills: [
      'WebRTC',
      'SIP (JsSIP)',
      'VoIP Push',
      'CallKit/CallKeep',
      'Socket.IO',
      'FCM',
      'WebView',
      'WireGuard VPN',
    ],
  },
  {
    title: 'SDKs, Releases & Security',
    skills: [
      'SDK Architecture',
      'npm',
      'pub.dev',
      'Google Play',
      'App Store',
      'OTA (CodePush)',
      'Custom Native HTTP Clients',
      'VAPT Remediation',
      'SSL/Public-Key Pinning',
      'Root & Tamper Detection',
      'Biometric Auth',
    ],
  },
  {
    title: 'Testing, CI/CD & Monitoring',
    skills: [
      'Jest',
      'React Native Testing Library',
      'Detox',
      'GitHub Actions',
      'Fastlane',
      'Firebase Crashlytics',
      'Firebase Analytics',
      'Firebase Remote Config',
      'Sentry',
      'LogRocket',
      'Mixpanel',
      'BugSnag',
    ],
  },
  {
    title: 'Tools',
    skills: [
      'Android Studio',
      'Xcode',
      'VS Code',
      'Reactotron',
      'Flipper',
      'Postman',
      'Proxyman',
      'Git',
    ],
  },
]

export const experience = {
  role: 'Software Developer – React Native & Mobile SDKs (Team Lead)',
  company: 'Walkover',
  location: 'Indore, India',
  period: 'Jun 2021 – Present',
  highlights: [
    'Led a team of 3 developers across 3 production B2B React Native apps (Hello agent contact-center support app, Giddh, Giddh Expense) used by 1,000+ businesses, and 5 SDKs built from scratch across 8 repositories, from first commit to release.',
    'Built the MSG91 SendOTP SDK as a ready-made verification widget with invisible OTP/SNA verification, biometric authentication, Truecaller verification and theming. Client apps use it without building any auth UI; about 1K weekly npm downloads.',
    'Fixed SNA verification failing on HTTP redirects, which had left invisible OTP unused. Wrote a custom low-level rawFetch client in native Android and iOS code to control redirects directly. Invisible verification went from 0 to about 40% of monthly OTP traffic.',
    'Built the Hello Chat Widget SDK (WebView, Cobrowse), the In-App Push Notification SDK (FCM, Socket.IO, WebView) for push delivery, real-time events, in-app notifications and template previews, and the SendOTP Flutter SDK, published on pub.dev.',
    'Built SIP/WebRTC calling in the Hello app using JsSIP, with an in-app WireGuard VPN written as native modules. Added incoming-call handling for killed and closed apps, where calls were earlier missed completely: VoIP push on iOS and FCM on Android wake the app, CallKit and CallKeep show the native call screen, and the WebRTC session connects on answer, with call-state sync and automatic SIP reconnection.',
    'Cut application load time by 80% with Socket.IO, Realm and AsyncStorage plus screen-level caching, so returning users see loaded data immediately. Reduced startup lag by 50%, trimmed unnecessary re-renders and raised frame rate from 40 to a steady 60 FPS. Redesigned the Hello app UI with dynamic theming (about 70% of users chose the dark theme) and improved iPad responsiveness by 40%.',
    'Integrated in-app purchases and subscriptions in the iOS app end to end: plans in App Store Connect, purchase and subscription state handling, and sandbox testing before release.',
    'Fixed high and low severity VAPT findings across React Native apps: root and compromised-device detection, hooking-framework detection, SSL certificate and public-key pinning, and Android permission hardening. Cleared the security retest.',
    'Managed about 2 production releases a month across Google Play, App Store, npm and pub.dev, with GitHub Actions and Fastlane handling builds and delivery. Used Firebase Crashlytics to find and fix top crash causes, reaching about 97% crash-free users.',
    'Set up OTA updates with CodePush and Firebase Remote Config so fixes and config changes reach users without a store release. Wrote end-to-end tests with Detox.',
  ],
}

export const projects = [
  {
    id: 'sendotp-rn',
    name: 'SendOTP React Native SDK',
    type: 'SDK',
    emoji: '🔐',
    accent: '#ffb400',
    blurb: 'Ready-made verification widget with invisible OTP/SNA, biometric auth, Truecaller, and theming — about 1K weekly npm downloads.',
    tags: ['npm', 'OTP', 'Native'],
    links: [
      {
        label: 'npm',
        href: 'https://www.npmjs.com/package/@msg91comm/sendotp-react-native',
      },
    ],
  },
  {
    id: 'hello-sdk',
    name: 'Hello Chat Widget SDK',
    type: 'SDK',
    emoji: '💬',
    accent: '#4cc9f0',
    blurb: 'WebView and Cobrowse chat widget for embedding Hello into React Native apps.',
    tags: ['npm', 'WebView', 'Chat'],
    links: [
      {
        label: 'npm',
        href: 'https://www.npmjs.com/package/@msg91comm/react-native-hello-sdk',
      },
    ],
  },
  {
    id: 'sendotp-flutter',
    name: 'SendOTP Flutter SDK',
    type: 'SDK',
    emoji: '🦋',
    accent: '#54d2a0',
    blurb: 'Flutter counterpart of SendOTP, published on pub.dev.',
    tags: ['pub.dev', 'Flutter', 'OTP'],
    links: [
      {
        label: 'pub.dev',
        href: 'https://pub.dev/packages/sendotp_flutter_sdk',
      },
    ],
  },
  {
    id: 'hello-app',
    name: 'Hello: Chatbot & Shared Inbox',
    type: 'App',
    emoji: '📱',
    accent: '#ff6b6b',
    blurb: 'B2B agent contact-center support app with chat, shared inbox, and VoIP calling — Google Play and App Store.',
    tags: ['React Native', 'VoIP', 'B2B'],
    links: [
      {
        label: 'Android',
        href: 'https://play.google.com/store/apps/details?id=com.hellornapp',
      },
      {
        label: 'iOS',
        href: 'https://apps.apple.com/us/app/hello-chatbot-shared-inbox/id1635375551',
      },
    ],
  },
  {
    id: 'giddh-app',
    name: 'Giddh: Accounting & Billing',
    type: 'App',
    emoji: '📒',
    accent: '#a78bfa',
    blurb: 'B2B accounting and billing app used by businesses — live on Google Play and the App Store.',
    tags: ['React Native', 'IAP', 'Realm'],
    links: [
      {
        label: 'Android',
        href: 'https://play.google.com/store/apps/details?id=com.app.Giddh',
      },
      {
        label: 'iOS',
        href: 'https://apps.apple.com/in/app/giddh-accounting-billing-app/id1491003438',
      },
    ],
  },
  {
    id: 'giddh-expense',
    name: 'Giddh Expense',
    type: 'App',
    emoji: '💸',
    accent: '#f59e0b',
    blurb: 'B2B petty cash and expense tracking companion — live on Google Play and the App Store.',
    tags: ['React Native', 'Expense', 'Stores'],
    links: [
      {
        label: 'Android',
        href: 'https://play.google.com/store/apps/details?id=com.giddh.petty.cash',
      },
      {
        label: 'iOS',
        href: 'https://apps.apple.com/kw/app/giddh-expense/id6503641717',
      },
    ],
  },
]

export const navItems = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'about', label: 'About', icon: '◉' },
  { id: 'skills', label: 'Skills', icon: '◎' },
  { id: 'experience', label: 'Experience', icon: '▤' },
  { id: 'portfolio', label: 'Portfolio', icon: '▦' },
  { id: 'contact', label: 'Contact', icon: '✉' },
]
