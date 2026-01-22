# MetaCognixion US Market Launch System - Folder Tree

```
metacognixion-launch/
├── nextjs-app/                          # Next.js 14+ App Router Application
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/
│   │   │   │   └── route.ts             # B1: Atlas AI Agent (text)
│   │   │   ├── voice/
│   │   │   │   ├── start/
│   │   │   │   │   └── route.ts         # B2: Voice session start
│   │   │   │   └── ssml/
│   │   │   │       └── route.ts         # B2: SSML formatter
│   │   │   ├── availability/
│   │   │   │   └── route.ts             # B3: Google Calendar FreeBusy
│   │   │   ├── book/
│   │   │   │   └── route.ts             # B3: Calendar event creation
│   │   │   └── lead/
│   │   │       └── submit/
│   │   │           └── route.ts         # B5: Lead submission endpoint
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   ├── llm.ts                       # Provider-agnostic LLM adapter
│   │   ├── ghl.ts                       # B4: GoHighLevel CRM integration
│   │   ├── gcal.ts                      # Google Calendar service
│   │   ├── atlas-prompts.ts             # Atlas AI system prompts
│   │   ├── rate-limit.ts                # Rate limiting
│   │   ├── db.ts                        # Prisma client
│   │   └── utils.ts                     # Shared utilities
│   ├── components/
│   │   └── chat-widget.tsx              # React chat widget (for reference)
│   ├── types/
│   │   ├── lead.ts                      # Lead types and Zod schemas
│   │   ├── chat.ts                      # Chat types
│   │   └── booking.ts                   # Booking types
│   ├── prisma/
│   │   └── schema.prisma                # B7: Database models
│   ├── public/
│   │   └── widget.js                    # B6: Embeddable widget script
│   ├── tests/
│   │   ├── routing.test.ts              # Routing logic tests
│   │   └── schemas.test.ts              # Zod validation tests
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
│
├── webflow-cms/                         # A: Webflow CMS Structure & Content
│   ├── sitemap.md                       # Site map documentation
│   ├── collections/
│   │   ├── services.csv                 # Services collection seed data
│   │   ├── industries.csv               # Industries collection seed data
│   │   ├── scenarios.csv                # Scenarios collection seed data
│   │   ├── proof.csv                    # Proof/Partners seed data
│   │   ├── testimonials.csv             # Testimonials seed data
│   │   └── insights.csv                 # Blog posts seed data
│   ├── cms-schema.md                    # CMS field definitions
│   ├── pages/
│   │   ├── home.md                      # Home page copy
│   │   ├── services.md                  # Services page copy
│   │   ├── government.md                # Government landing page
│   │   ├── emergency.md                 # Emergency Takeover page
│   │   ├── about.md                     # About page copy
│   │   └── contact.md                   # Contact page copy
│   ├── hero-animation-spec.md           # Home hero animation specification
│   └── build-checklist.md               # Webflow build steps
│
├── docs/
│   ├── README.md                        # Complete setup documentation
│   ├── google-setup.md                  # Google service account instructions
│   ├── ghl-setup.md                     # GoHighLevel API configuration
│   ├── webflow-embed.md                 # Widget embedding guide
│   └── email-templates.md               # B8: Email/SMS templates
│
└── FOLDER_TREE.md                       # This file
```

## Quick Reference

### API Endpoints
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/chat` | POST | Atlas AI agent conversation |
| `/api/voice/start` | POST | Initialize voice session |
| `/api/voice/ssml` | POST | Generate SSML output |
| `/api/availability` | GET | Fetch calendar slots |
| `/api/book` | POST | Create calendar event |
| `/api/lead/submit` | POST | Full lead submission |

### Environment Variables Required
- `DATABASE_URL` - Postgres connection string
- `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` - LLM provider
- `GCAL_SERVICE_ACCOUNT_JSON_BASE64` - Google service account
- `GCAL_EMERGENCY_CALENDAR_ID` - Emergency calendar
- `GCAL_GOV_CALENDAR_ID` - Government briefing calendar
- `GCAL_DISCOVERY_CALENDAR_ID` - Discovery call calendar
- `GHL_API_KEY` - GoHighLevel API key
- `GHL_LOCATION_ID` - GoHighLevel location
- `GHL_PIPELINE_ID` - Sales pipeline ID
