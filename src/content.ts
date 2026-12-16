// All copy lives here so the page can be re-themed for a product without
// touching layout. Sections read from this file; remove a section by deleting
// it from App.tsx.

export const brand = {
  name: 'Goodstuff-Studio',
  tagline: 'An AI workspace by Goodstuff-Designs.',
}

export const nav = {
  links: [
    { label: 'Features', href: '/#features' },
    { label: 'How it works', href: '/#how' },
    { label: "What's new", href: '/#whatsnew' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Download', href: '/#download' },
  ],
  signIn: { label: 'Goodstuff Designs', href: 'https://goodstuffdesigns.co.za/' },
  cta: { label: 'Download', href: '#download' },
}

export const hero = {
  badge: 'New in 5.7.1: a fourth agent (Hermes), mini apps as real Windows apps, voice dock',
  title: ['An AI workspace that', 'works the way you do.'],
  highlight: 'works the way you do.',
  description:
    'Agents that use your files, drive a real browser and run on a schedule - now followable live from your phone. A fourth agent, Hermes, joins with its own memory and sessions. Mini apps install like real Windows software. Every turn is checkpointed and reversible. Your files stay on your machine. No noise, no jargon.',
  primary: { label: 'Download for Windows', href: '#download' },
  secondary: { label: 'Explore features', href: '#features' },
  footnote: 'Free · Windows 10 & 11 · Installer or portable',
}

export const logos = [
  'Remote access',
  'Hermes',
  'Mini apps',
  'Voice dock',
  'Agents',
  'Inbox',
  'Pipelines',
  'MCP',
  'Checkpoints',
  'VS Code tab',
  'Prompt library',
  'Projects',
  'Notes',
  'Scheduled tasks',
  'Built-in browser',
  'Website & deploy',
  'Steering queue',
  'Any model',
]

export const features = {
  eyebrow: 'Features',
  title: 'Everything in one place. Nothing in your way.',
  description:
    'Choose the problem. The studio handles the rest: agents that use your files, run your projects, and stay on schedule.',
  items: [
    { icon: '📱', title: 'Remote access', description: 'Pair a phone or tablet once with a 6-digit code. The whole workspace streams live over your own network - watch, steer and approve from anywhere.' },
    { icon: '📥', title: 'Inbox & agent journal', description: 'One feed of everything your agents finished: turns, task runs, notes and artifacts - unread-dotted, with a journal of their day.' },
    { icon: '⏮️', title: 'Turn checkpoints', description: 'Every turn quietly snapshots the transcript and your project files. Restore anything - and the restore itself is reversible.' },
    { icon: '⛓️', title: 'Agent pipelines', description: 'Chain prompt steps where each output feeds the next via {{prev}} - on a schedule, with any engine per step.' },
    { icon: '🔌', title: 'MCP servers', description: 'Attach Model Context Protocol servers from Settings; their tools join every agent\'s toolkit as first-class calls.' },
    { icon: '🪟', title: 'Multi-window & search', description: 'Detach any chat into its own native window, and search every transcript and note from one global palette.' },
    { icon: '📝', title: 'Prompt Library', description: '17 seeded, reusable prompts with categories and one-click Use in chat. Edit them or add your own.' },
    { icon: '⌨️', title: 'VS Code tab', description: 'A real code-server for the open project in the right panel - one click to hand it to desktop VS Code.' },
    { icon: '🤖', title: 'Multi-agent workspace', description: 'Built-in agents (Goodstuff, Pi, OpenCode and Hermes) plus your own. Each gets its own model, tools and personality.' },
    { icon: '🧠', title: 'Hermes: fourth agent', description: 'Nous Research\'s Hermes Agent runs as a fully independent environment over ACP - its own loop, native sessions and memory that survive restarts, provisioned from Settings.' },
    { icon: '📱', title: 'Mini apps as real apps', description: 'Mini apps your agents author install as individual Windows apps: Start Menu and Desktop shortcuts, plus an entry in Settings → Apps with a working Uninstall.' },
    { icon: '🔊', title: 'Voice dock', description: 'A hands-free voice loop lives in the chat window with live status, replay and per-turn controls; it drives Hermes conversations too.' },
    { icon: '📁', title: 'Projects & sessions', description: 'Keep chats organised per project, with full history, project files and context that carries over.' },
    { icon: '⚖', title: 'Agent compare', description: 'Run the same task across several agents side by side, then keep the best answer.' },
    { icon: '🎯', title: 'Skills system', description: 'Point the studio at a skills folder and every agent, on every engine, picks up new abilities instantly.' },
    { icon: '⏰', title: 'Scheduled tasks', description: 'Cron-style recurring agent jobs with their own skills, for work that happens while you\'re away.' },
    { icon: '🌐', title: 'Built-in browser', description: 'A real browser panel with a URL bar, back and forward, right next to your chat.' },
    { icon: '👁', title: 'Live preview & dev servers', description: 'Serve and preview project sites instantly - a real site, a real dev server (npm, yarn, pnpm, bun or PHP) or a bundled app.' },
    { icon: '📄', title: 'Files & Office viewer', description: 'Browse the workspace and open PDF, Word, Excel, PowerPoint and Markdown right inside the app - rendered properly.' },
    { icon: '🧬', title: 'Any model', description: 'Hosted models or fully local, with your Ollama models detected automatically. Switch per chat.' },
    { icon: '📎', title: 'Long-chat compaction', description: 'Long sessions stay sharp: context is compacted automatically, with a live token meter.' },
    { icon: '🎨', title: 'Make it yours', description: 'Accent presets, custom themes, fonts and border styles, with a live preview before you save.' },
    { icon: '🌐', title: 'Website & deploy', description: 'Connect a live FTP or FTPS host, browse and edit it right here, then deploy with a dry-run diff of exactly what changes.' },
    { icon: '⏩', title: 'Steering queue', description: 'Send a follow-up while the agent is still working. It queues up and goes out the moment the current reply lands.' },
  ],
}

export const steps = {
  eyebrow: 'Under the hood',
  title: 'Built-in power. Open to any agent.',
  description:
    'At its core, Goodstuff-Studio fires on the pi SDK - speaking to any model provider, orchestrating the tool loop, and streaming output live. OpenCode ships built-in so you can hit the ground running, while ACP lets you dock your favorite external agents - Codex, Cline, Kimi, you name it - straight into the same workspace. Swap agents whenever you want; the vibe stays seamless.',
  items: [
    {
      title: 'pi SDK: the foundation',
      description:
        'Every model, every tool call and every token flows through it. Provider-agnostic, so Anthropic, OpenAI, Google, xAI, Groq, OpenRouter and your local Ollama models all behave the same way.',
    },
    {
      title: 'OpenCode: built in',
      description:
        'A real terminal coding agent with its own server, tools and model config, scoped to your project folder. Auto-detected when the CLI is present. Nothing to configure.',
    },
    {
      title: 'Coding agents: bring your own',
      description:
        'Connect the coding agent of your choice. It plugs into the same loop and works inside your project folder, with no extra setup. Bring your own tools, models and workflows - the studio adapts to how you already work, so nothing about your day-to-day has to change.',
    },
    {
      title: 'Agents over ACP: Hermes, Codex, Cline, Kimi and more',
      description:
        'Nous Research\'s Hermes Agent, plus Codex, Cline, Kimi and others, run as fully independent environments over ACP - their own loop, native sessions and memory that survive restarts, provisioned and health-checked from Settings.',
    },
  ],
}

export const showcase = {
  eyebrow: 'Screenshots',
  title: 'See it working.',
  description: 'Real screens from the app. Click any of them to look closer.',
  tabs: [
    { key: 'inbox', title: 'Home', description: 'Sessions, projects and a fresh chat, one click away.' },
    { key: 'board', title: 'Agents', description: 'Create and manage agents, each with its own model.' },
    { key: 'report', title: 'Settings', description: 'Default model, agent and themes.' },
  ],
}

export const whatsNew = {
  eyebrow: "What's new",
  title: 'Version 5.7.1, in a diff.',
  description:
    'Same workspace, two big arrivals and one small one. A fourth agent, Hermes, joins with its own memory and sessions. Mini apps install like real Windows software. The voice loop moves into the chat window. Nothing to migrate: your chats and projects open exactly as they did.',
  changelog: [
    'hermes: fourth agent over ACP - own loop, native sessions, memory that survives restarts',
    'hermes: provisioner UI in Settings - detect, install, update, health-check',
    'hermes: composer controls - model catalog, reasoning effort, edit-approval policy',
    'hermes: scoped filesystem - reads/writes inside project folder and Hermes home',
    'mini-apps: Start Menu and Desktop shortcuts, standalone windows',
    'mini-apps: per-user Add/Remove-Programs entry with working Uninstall',
    'mini-apps: self-contained uninstaller with registry-first removal and RunOnce fallback',
    'voice: hands-free voice loop lives in the chat window as a VoiceBar dock',
    'voice: live status, replay, per-turn controls, inline errors',
    'voice: drives Hermes conversations too',
  ],
  highlights: [
    {
      title: 'Hermes: fourth agent',
      description:
        'Nous Research\'s Hermes Agent runs as a fully independent environment over ACP - its own loop, native sessions and memory that survive restarts, provisioned from Settings.',
      bullets: [
        'One hermes acp child multiplexes all studio sessions',
        'Native memory (MEMORY.md / USER.md) never touched by app code',
        'Session ids persisted for resume; context rehydrated with session/load',
        'Detect, install, update and health-check from Settings',
        'File reads/writes confined to project folder and Hermes home',
      ],
    },
    {
      title: 'Mini apps: real Windows apps',
      description:
        'Mini apps your agents author install as individual Windows applications, with shortcuts and an uninstall entry in Settings → Apps.',
      bullets: [
        'Start Menu (under Goodstuff Apps) and Desktop shortcuts',
        'Per-user HKCU Add/Remove-Programs entry, no elevation',
        'Self-contained uninstaller: kills only that app\'s instances',
        'Registry-first removal so a running studio cannot resurrect it',
        'RunOnce fallback cleans up lingering files at next sign-in',
      ],
    },
    {
      title: 'Voice dock',
      description:
        'The hands-free voice loop moves into the chat window - live status, replay, per-turn controls and inline errors, with no silent failures.',
      bullets: [
        'VoiceBar dock replaces the composer while voice mode is on',
        'Works inside Hermes chats over the same voice machinery',
        'Points to Hermes native voice when available',
        'Inline errors for mic denied or engine down',
      ],
    },
  ],
  also: [
    'all Version 5 headline features carried forward intact',
    'remote access, trust arc, pipelines and MCP unchanged',
    'data format unchanged - chats and projects open as-is',
    'Hermes starts unprovisioned; install from Settings when wanted',
    'existing mini apps keep working and pick up Windows registration',
  ],
}

export const download = {
  eyebrow: 'Download',
  title: 'Get Goodstuff-Studio.',
  description:
    'Downloads are password-protected. Enter the password once and every version on this page unlocks. Need the password? Ask Goodstuff-Designs.',
  passwordNote: 'Need the password? Ask Goodstuff-Designs at goodstuffdesigns.co.za.',
  beforeInstall: [
    'Windows 10 or 11 (64-bit) · about 500 MB of disk space',
    'Per-user install, so no admin rights needed',
    'Installers are code-signed (self-issued Goodstuff Studio certificate, timestamped). On a machine that hasn\'t trusted it yet, SmartScreen may still appear - choose More info → Run anyway.',
    'Bring your own AI: hosted API keys or a local Ollama install. Both work.',
    'Want the built-in OpenCode coding agent? One-time CLI setup, see the OpenCode setup guide below.',
    'Remote access starts off. Flip it on in Settings → Remote when you want your phone in the loop.',
  ],
  opencodeTitle: 'Set up the OpenCode agent.',
  opencodeDescription:
    'The built-in OpenCode agent edits files and runs commands in your project through its own coding agent. It needs a one-time setup of about two minutes. Run the commands below in a PowerShell window (right-click Start → Terminal).',
  opencodeSteps: [
    { title: 'Install the OpenCode CLI', command: 'irm https://opencode.ai/install.ps1 | iex', note: 'Already installed? Skip this step and check with opencode --version.' },
    { title: 'Sign in', command: 'opencode auth login', note: 'A browser window opens. Sign in or create a free account and follow the prompts.' },
    { title: 'Set a default model', command: 'New-Item -ItemType Directory -Force "$env:USERPROFILE\\.config\\opencode" | Out-Null\nnotepad "$env:USERPROFILE\\.config\\opencode\\opencode.json"', note: 'If Notepad asks to create the file, choose Yes. Paste this in and save: { "model": "opencode/ling-3.1-flash-free" }' },
    { title: 'Restart the app, add your key, pick a free model', command: '', note: 'Fully quit Goodstuff-Studio and start it again. It only looks for the CLI at startup. Then grab a free OpenCode API key at opencode.ai, open Settings, find OpenCode and paste the key. Last, in any chat, open the model picker and choose a free model, e.g. opencode / ling-3.1-flash-free.' },
  ],
  version: '5.7.1',
  password: 'Goodstuff',
  platform: 'Windows 10 · 11',
  license: 'MIT',
  data: 'Local-first',
}

export const faq = {
  title: 'Questions, answered',
  items: [
    { q: 'Is Goodstuff-Studio free?', a: 'Yes. The app is free to download and use. You bring your own AI: hosted API keys or a local Ollama install.' },
    { q: 'What are the system requirements?', a: 'Windows 10 or 11 (64-bit), about 500 MB of disk space. Per-user install, so no admin rights needed.' },
    { q: 'Is my data local?', a: 'Yes. Goodstuff-Studio is local-first: your chats, files and projects stay on your machine.' },
    { q: 'Why does SmartScreen appear?', a: 'Installers are code-signed with a self-issued Goodstuff Studio certificate. On a machine that hasn\'t trusted it yet, SmartScreen may still appear - choose More info → Run anyway.' },
    { q: 'Which models can I use?', a: 'Hosted models (Anthropic, OpenAI, Google, xAI, Groq, OpenRouter) or fully local Ollama models, which are detected automatically. Switch per chat.' },
    { q: 'How do I get the download password?', a: 'Ask Goodstuff-Designs at goodstuffdesigns.co.za.' },
  ],
}

export const cta = {
  title: 'Sign up to our newsletter',
  description: 'Get updates, tips and new features in your inbox.',
  placeholder: 'you@example.com',
  button: 'Sign up',
  success: 'Thank you! Please check your inbox to confirm your subscription.',
}

export const maker = {
  eyebrow: 'The Maker',
  title: 'Built by Goodstuff Designs.',
  subtitle: 'Technology that behaves. Websites that work.',
  description:
    'Goodstuff-Designs is the creator of Goodstuff-Studio: the same team that provides managed IT support, websites, hosting and AI workflow automation for small businesses. Technology that works. Support that stays.',
}

export const footer = {
  blurb: 'Clear systems. Reliable support. Useful progress.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/#features' },
        { label: "What's new", href: '/#whatsnew' },
        { label: 'How it\'s built', href: '/#how' },
        { label: 'Download', href: '/#download' },
        { label: 'OpenCode setup', href: '/#opencode' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Email us', href: 'mailto:admin@goodstuffdesigns.co.za' },
        { label: 'Call now', href: 'tel:+27799374801' },
        { label: 'WhatsApp us', href: 'https://wa.me/27799374801' },
        { label: 'Project Vault', href: 'https://github.com/Code-NameCode/Project-Vault' },
      ],
    },
    {
      title: 'Start a conversation',
      links: [{ label: 'Contact us →', href: 'https://goodstuffdesigns.co.za/contact' }],
    },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Code-NameCode' },
    { label: 'Facebook', href: 'https://www.facebook.com/goodstuffdesigns' },
    { label: 'Instagram', href: 'https://www.instagram.com/goodstuff.designs/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/goodstuff-designs' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Goodstuff-Designs' },
    { label: 'X', href: 'https://x.com/GS_Designs_za' },
  ],
  bottom: [
    { label: 'Privacy', href: 'https://goodstuffdesigns.co.za/privacy' },
    { label: 'Cookies', href: 'https://goodstuffdesigns.co.za/cookie-policy' },
    { label: 'Sitemap', href: 'https://goodstuffdesigns.co.za/sitemap.xml' },
    { label: 'Cookie settings', href: '#' },
  ],
  github: 'https://github.com/Code-NameCode',
  site: 'goodstuffdesigns.co.za',
  legal: `© ${new Date().getFullYear()} Goodstuff Designs`,
}

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Plans & pricing',
  description:
    'Pricing is coming soon. For now, contact Goodstuff Designs for a demo password.',
  billing: { monthly: 'Monthly', yearly: 'Yearly', save: 'save 20%' },
  guarantee: '30-day money-back guarantee on all paid plans.',
  plans: [
    {
      name: 'Free',
      tagline: 'For solo builders.',
      bestFor: 'Solo builders getting started',
      price: { monthly: 35, yearly: 35 },
      cta: { label: 'Download', href: '/#download' },
      features: [
        'Local-first workspace',
        'Unlimited chats & projects',
        'All built-in agents',
        'Bring your own API keys',
        'Community support',
        'Includes ads',
      ],
    },
    {
      name: 'Pro',
      tagline: 'For power users.',
      bestFor: 'Power users and freelancers',
      badge: 'Most popular',
      highlighted: true,
      price: { monthly: 100, yearly: 80 },
      cta: { label: 'Start Pro trial', href: '#' },
      features: [
        'Everything in Free',
        'Cloud sync across devices',
        'Priority model routing',
        'Remote access (phone)',
        'Email support',
        'Ad-free',
      ],
    },
    {
      name: 'Team',
      tagline: 'For small teams.',
      bestFor: 'Small teams shipping together',
      price: { monthly: 200, yearly: 160 },
      perSeat: true,
      cta: { label: 'Start Team trial', href: '#' },
      features: [
        'Everything in Pro',
        'Shared projects & sessions',
        'Admin & usage controls',
        'SSO (SAML)',
        'Priority support',
        'Ad-free',
      ],
    },
    {
      name: 'Enterprise',
      tagline: 'For large orgs.',
      bestFor: 'Large orgs with custom needs',
      price: null,
      cta: { label: 'Contact sales', href: 'https://goodstuffdesigns.co.za/contact' },
      features: [
        'Everything in Team',
        'Custom models & hosting',
        'Dedicated support',
        'SLA & on-prem option',
        'Security review',
        'Ad-free',
      ],
    },
  ],
  comparison: {
    title: 'Compare plans',
    groups: [
      {
        name: 'Core',
        rows: [
          { label: 'Seats', values: ['1', '1', 'Per seat', 'Custom'] },
          { label: 'Local-first workspace', values: [true, true, true, true] },
          { label: 'Unlimited chats & projects', values: [true, true, true, true] },
          { label: 'Built-in agents', values: [true, true, true, true] },
          { label: 'Bring your own API keys', values: [true, true, true, true] },
          { label: 'Cloud sync', values: [false, true, true, true] },
          { label: 'Remote access (phone)', values: [false, true, true, true] },
          { label: 'Ad-free', values: [false, true, true, true] },
        ],
      },
      {
        name: 'Collaboration',
        rows: [
          { label: 'Shared projects & sessions', values: [false, false, true, true] },
          { label: 'Admin & usage controls', values: [false, false, true, true] },
          { label: 'SSO (SAML)', values: [false, false, true, true] },
        ],
      },
      {
        name: 'Security & support',
        rows: [
          { label: 'SLA', values: [false, false, false, true] },
          { label: 'Support', values: ['Community', 'Email', 'Priority', 'Dedicated'] },
        ],
      },
    ],
  },
  faq: [
    { q: 'Can I change plans later?', a: 'Yes. Upgrade or downgrade anytime. Changes apply at the next billing cycle.' },
    { q: 'Is there a free trial?', a: 'Pro and Team include a 14-day trial. No card required to start.' },
    { q: 'Do you offer refunds?', a: 'Yes. 30-day money-back guarantee on all paid plans.' },
    { q: 'What payment methods?', a: 'All major cards via Stripe. Invoice billing for Enterprise.' },
    { q: 'How does yearly billing work?', a: 'Pay once for the year and save 20%. You can switch back to monthly at renewal.' },
    { q: 'How do Team seats work?', a: 'Each seat is billed per user per month. Add or remove seats anytime.' },
    { q: 'Is my data safe?', a: 'Yes. Goodstuff-Studio is local-first: your chats, files and projects stay on your machine.' },
  ],
  enterprise: {
    title: 'Need more than a plan?',
    description:
      'Custom models, hosting and SLAs for larger teams. Talk to us and we will shape a plan around your workflow.',
    cta: { label: 'Contact sales', href: 'https://goodstuffdesigns.co.za/contact' },
  },
}

