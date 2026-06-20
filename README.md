# OmniReach

**AI-powered multi-channel marketing platform.** Manage WhatsApp, Email, SMS, Telegram, Facebook, and Instagram campaigns from a single dashboard — with real-time inbox, automation workflows, CRM, and built-in AI copywriting.

🌐 **Live:** [omni-reach-delta.vercel.app](https://omni-reach-delta.vercel.app)

---

## Features

### Channels
- **WhatsApp Business API** — send & receive messages via Meta Graph API v19, HMAC-verified webhooks, 24hr session management
- **Email** — transactional and campaign emails via Resend SDK
- **Telegram Bot** — bidirectional messaging, auto-webhook registration
- **SMS** — Twilio integration (credentials ready)
- **Facebook & Instagram** — DM integration (webhook endpoints built, connection ready)
- Per-channel management pages with live stats, webhook URLs, and docs links

### Inbox
- Real-time conversation list via Firestore `onSnapshot`
- Three-panel layout: conversations · chat thread · contact info
- Send messages through the real channel API on submit — optimistic UI with Firestore persistence
- Mark read / change status / filter by channel
- Mobile-first: full-screen chat with back navigation

### Campaigns
- Create multi-step wizard: Details → Channel → Audience → Message → Schedule
- Live delivery chart per campaign (Recharts area series)
- Status filter tabs, search, cost tracking
- Bulk actions

### Automations
- Visual flow builder with drag-and-drop nodes (trigger / action / condition / delay / AI)
- 13 node templates across 4 groups
- Per-node config panel, SVG connector arrows, Yes/No branch labels
- Run history with success rates

### CRM / Contacts
- Segment sidebar, sortable table, bulk select + bulk actions
- Contact detail: LTV, activity timeline, channel history, notes
- Import / export

### Templates
- Build reusable message templates for WhatsApp, Email, SMS, Facebook, Instagram
- Live phone/email/SMS preview as you type
- Variable insertion (`{{first_name}}` etc.)
- WhatsApp template approval flow

### AI Layer
- One-click message generation via OpenAI
- Tone selector (friendly · professional · urgent · empathetic)
- 3 variations returned per prompt, copy or send directly to campaign
- Token usage display

### Analytics
- 5 KPI tiles with trend deltas
- Message volume area chart (Sent · Delivered · Opened · Clicked)
- Channel performance table
- Delivery funnel visualization
- Top campaigns ranked by revenue
- Send-time heatmap (7 days × 8 hours)

### Settings
- Profile, workspace, channels, team, notifications, API & webhooks, security
- 2FA toggle, active sessions management
- API key with show/hide/copy/regenerate
- Notification preferences grid (email · browser · mobile per event type)

### Platform
- Billing & plan comparison (Starter / Growth / Enterprise)
- Usage meters with warning states at 80% and 95%
- Invoice history

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + tw-animate-css |
| UI primitives | Base UI (headless) + custom design system |
| Animations | Framer Motion |
| Charts | Recharts |
| Auth | Firebase Authentication |
| Database | Firestore (real-time listeners) |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Messaging | WhatsApp Business API · Telegram Bot API · Twilio |
| AI | OpenAI |
| Icons | Lucide React |
| Toasts | Sonner |
| Deployment | Vercel |

---

## Project Structure

```
app/
├── (auth)/                   # Login, signup, forgot password, onboarding
├── (dashboard)/              # All authenticated pages
│   ├── dashboard/
│   ├── inbox/
│   ├── campaigns/
│   ├── automations/
│   ├── contacts/
│   ├── templates/
│   ├── analytics/
│   ├── ai/
│   ├── billing/
│   ├── settings/
│   └── channels/[channel]/
└── api/
    ├── ai/compose/           # AI message generation
    ├── send/                 # WhatsApp · Email · Telegram dispatch
    ├── webhooks/             # WhatsApp · Telegram inbound
    └── health/               # Edge health check

components/
├── layout/                   # Sidebar, Topbar, BottomNav
├── dashboard/                # Chart components, stat cards
├── inbox/                    # ChatThread, ConversationList, ContactInfoPanel
├── campaigns/                # Campaign delivery chart
├── automations/              # FlowCanvas
├── auth/                     # BrandPanel, GoogleButton
├── shared/                   # PageHeader, StatCard, EmptyState, etc.
└── ui/                       # Design system primitives

lib/
├── firebase/                 # Firestore service layer + auto-seed
├── hooks/                    # useContacts, useConversations, useCampaigns, useTemplates
├── mock/                     # Fallback data (used when Firestore unavailable)
├── store/                    # Zustand app store
└── utils/                    # Rate limiter, cn helper
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase project with Firestore and Authentication enabled
- Accounts for the channels you want to activate (WhatsApp Business, Resend, Telegram)

### 1. Clone and install

```bash
git clone https://github.com/A-K-M-Asifuzzaman/OmniReach.git
cd OmniReach
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your credentials:

```env
# Firebase — get from Firebase Console → Project Settings
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# WhatsApp Business API — Meta Developer Console
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=          # any secret string, paste same value in Meta console
FACEBOOK_APP_SECRET=

# Email — resend.com
RESEND_API_KEY=

# Telegram — @BotFather
TELEGRAM_BOT_TOKEN=

# SMS — Twilio (optional)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# AI
OPENAI_API_KEY=

# App URL (for sitemap and OG metadata)
NEXT_PUBLIC_APP_URL=https://omni-reach-delta.vercel.app
```

### 3. Deploy Firestore rules and indexes

```bash
firebase deploy --only firestore
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On first login the app auto-seeds your workspace with demo data so every page shows content immediately.

---

## Webhook Setup

### WhatsApp

1. Go to Meta Developer Console → WhatsApp → Configuration → Webhook
2. Set **Callback URL** to `https://your-domain.com/api/webhooks/whatsapp`
3. Set **Verify token** to the value of `WHATSAPP_VERIFY_TOKEN`
4. Subscribe to the `messages` field

### Telegram

Run once after deployment:

```bash
curl "https://api.telegram.org/bot{YOUR_BOT_TOKEN}/setWebhook?url=https://your-domain.com/api/webhooks/telegram"
```

---

## Deploying to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/A-K-M-Asifuzzaman/OmniReach)

1. Import the repo in Vercel
2. Add all environment variables from `.env.local.example`
3. Deploy — Vercel auto-detects Next.js

---

## Security

- All API keys are server-side only — never exposed to the browser
- Firebase `apiKey` is client-safe by design (security enforced via Firestore Rules)
- WhatsApp webhooks verified via HMAC-SHA256 signature (`x-hub-signature-256`)
- Rate limiting on all send routes (60-request sliding window per IP)
- Security headers on all routes: HSTS · X-Frame-Options · CSP referrer · Permissions-Policy
- Firestore Rules enforce `workspaceId` isolation — users can only read/write their own data
- Route protection via `proxy.ts` — unauthenticated requests to `/dashboard/*` redirect to `/login`

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_*` | Yes | Firebase client config (6 vars) |
| `WHATSAPP_ACCESS_TOKEN` | For WhatsApp | Meta permanent access token |
| `WHATSAPP_PHONE_NUMBER_ID` | For WhatsApp | Your WhatsApp Business phone number ID |
| `WHATSAPP_VERIFY_TOKEN` | For WhatsApp | Webhook verification secret |
| `FACEBOOK_APP_SECRET` | For WhatsApp | Used to verify inbound webhook signatures |
| `RESEND_API_KEY` | For Email | Resend API key |
| `TELEGRAM_BOT_TOKEN` | For Telegram | Token from @BotFather |
| `TWILIO_ACCOUNT_SID` | For SMS | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | For SMS | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | For SMS | Your Twilio phone number |
| `OPENAI_API_KEY` | For AI | OpenAI API key |
| `NEXT_PUBLIC_APP_URL` | Recommended | Your deployed URL |

---

## License

MIT
