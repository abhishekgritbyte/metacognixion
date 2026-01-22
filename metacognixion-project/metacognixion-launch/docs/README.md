# MetaCognixion US Market Launch System

Complete deployment package for MetaCognixion's US market launch including:
- **Next.js Application** - Atlas AI onboarding agent with Google Calendar + GoHighLevel integration
- **Webflow CMS Structure** - Complete site architecture with seed data
- **Documentation** - Setup guides for all integrations

## Quick Start

```bash
cd nextjs-app
npm install
cp .env.example .env.local
# Configure environment variables
npm run db:generate
npm run db:push
npm run dev
```

## Architecture

```
WEBFLOW SITE ──► ATLAS WIDGET ──► NEXT.JS API
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
              PostgreSQL      Google Calendar     GoHighLevel
              (Leads)         (Bookings)          (CRM)
```

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/chat` | POST | Atlas AI conversation |
| `/api/voice/start` | POST | Voice session init |
| `/api/voice/ssml` | POST | SSML generation |
| `/api/availability` | GET/POST | Calendar slots |
| `/api/book` | POST | Create booking |
| `/api/lead/submit` | POST | Full lead submission |

## Google Calendar Setup

1. Create service account in Google Cloud Console
2. Enable Calendar API
3. Create JSON key and base64 encode: `cat key.json | base64 -w 0`
4. Create 3 calendars (Emergency, Government, Discovery)
5. Share each with service account email
6. Copy calendar IDs to env vars

## GoHighLevel Setup

1. Get API key from Settings > Business Profile > API
2. Create pipeline with stages: Emergency Intake, Gov Briefing, Discovery, Qualified
3. Copy stage IDs and pipeline ID to env vars

## Webflow Integration

Add to site footer:
```html
<script>window.METACOGNIXION_API_BASE='https://atlas.metacognixion.com';</script>
<script src="https://atlas.metacognixion.com/widget.js" defer></script>
```

## Environment Variables

See `.env.example` for complete list. Required:
- `DATABASE_URL` - PostgreSQL connection
- `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` - LLM provider
- `GCAL_SERVICE_ACCOUNT_JSON_BASE64` - Google credentials
- `GCAL_*_CALENDAR_ID` - Calendar IDs (3)
- `GHL_API_KEY`, `GHL_LOCATION_ID`, `GHL_PIPELINE_ID` - GoHighLevel

## Security

- Rate limiting: 30 chat, 10 booking, 5 lead submissions per minute
- CORS: Configure `ALLOWED_ORIGINS`
- PII: Masked in logs, encrypted at rest
- Keys: Never commit, rotate quarterly

## Testing

```bash
npm test              # Run tests
npm run test:coverage # With coverage
```

## Deployment

```bash
# Vercel
vercel

# Database
npm run db:migrate  # Production
npm run db:push     # Development
```

## Support

- Technical: tech@metacognixion.com
- Emergency: (888) 555-META
