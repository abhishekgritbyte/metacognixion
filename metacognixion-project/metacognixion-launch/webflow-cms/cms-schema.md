# MetaCognixion Webflow CMS Schema

## Collections Overview

| Collection | Purpose | Template Page |
|------------|---------|---------------|
| Services | Core service offerings | /services/{slug} |
| Industries | Target verticals | /industries/{slug} |
| Scenarios | Use cases/situations | /scenarios/{slug} |
| Proof | Case studies & partners | /proof/{slug} |
| Testimonials | Client quotes | N/A (component) |
| Insights | Blog/thought leadership | /insights/{slug} |
| Team | Leadership profiles | /about#{slug} |

---

## 1. Services Collection

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Display name |
| Slug | Slug | Yes | URL-safe identifier |
| Headline | Plain Text | Yes | H1 for landing |
| Subheadline | Plain Text | Yes | Supporting tagline |
| Description | Rich Text | Yes | Full description |
| Icon | Image | Yes | SVG or PNG icon |
| Hero Image | Image | No | Background/hero |
| Features | Rich Text | Yes | Bullet features |
| Use Cases | Multi-Reference → Scenarios | No | Related scenarios |
| Industries | Multi-Reference → Industries | No | Target industries |
| CTA Text | Plain Text | Yes | Button text |
| CTA Link | Link | Yes | Button destination |
| Priority | Number | Yes | Sort order (1=first) |
| Is Featured | Switch | No | Show on homepage |
| Meta Title | Plain Text | Yes | SEO title |
| Meta Description | Plain Text | Yes | SEO description |

---

## 2. Industries Collection

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Industry name |
| Slug | Slug | Yes | URL identifier |
| Headline | Plain Text | Yes | Landing H1 |
| Description | Rich Text | Yes | Full content |
| Icon | Image | Yes | Industry icon |
| Hero Image | Image | No | Background |
| Challenges | Rich Text | Yes | Industry pain points |
| Solutions | Multi-Reference → Services | Yes | Relevant services |
| Proof Points | Multi-Reference → Proof | No | Related case studies |
| Compliance Notes | Rich Text | No | Regulatory info |
| CTA Text | Plain Text | Yes | Primary CTA |
| Priority | Number | Yes | Sort order |
| Meta Title | Plain Text | Yes | SEO |
| Meta Description | Plain Text | Yes | SEO |

---

## 3. Scenarios Collection

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Scenario name |
| Slug | Slug | Yes | URL identifier |
| Headline | Plain Text | Yes | Problem statement |
| Description | Rich Text | Yes | Full scenario |
| Icon | Image | No | Visual indicator |
| Urgency Level | Option | Yes | emergency/urgent/standard |
| Timeline | Plain Text | Yes | "72 hours", "2 weeks" |
| Recommended Services | Multi-Reference → Services | Yes | Solutions |
| Success Story | Reference → Proof | No | Related case study |
| CTA Text | Plain Text | Yes | Action button |
| Priority | Number | Yes | Sort order |

**Urgency Level Options:**
- `emergency` - Immediate response
- `urgent` - Within days
- `standard` - Normal timeline

---

## 4. Proof Collection

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Project/client name |
| Slug | Slug | Yes | URL identifier |
| Type | Option | Yes | case_study/partner/certification |
| Client Name | Plain Text | No | Company name (anonymized OK) |
| Industry | Reference → Industries | Yes | Sector |
| Headline | Plain Text | Yes | Achievement summary |
| Challenge | Rich Text | Yes | Problem faced |
| Solution | Rich Text | Yes | What we did |
| Results | Rich Text | Yes | Outcomes/metrics |
| Services Used | Multi-Reference → Services | Yes | Services involved |
| Logo | Image | No | Client/partner logo |
| Featured Image | Image | No | Project visual |
| Testimonial | Reference → Testimonials | No | Related quote |
| Is Featured | Switch | No | Homepage display |
| Is Public | Switch | Yes | Can show details |
| Meta Title | Plain Text | Yes | SEO |
| Meta Description | Plain Text | Yes | SEO |

**Type Options:**
- `case_study` - Full project story
- `partner` - Strategic partner
- `certification` - Compliance/cert

---

## 5. Testimonials Collection

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Internal identifier |
| Quote | Plain Text | Yes | The testimonial text |
| Author Name | Plain Text | Yes | Person's name |
| Author Title | Plain Text | Yes | Job title |
| Author Company | Plain Text | No | Company name |
| Author Photo | Image | No | Headshot |
| Industry | Reference → Industries | No | Sector |
| Service | Reference → Services | No | Related service |
| Is Featured | Switch | No | Homepage display |
| Rating | Number | No | 1-5 stars |
| Date | Date | No | When given |

---

## 6. Insights Collection (Blog)

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Title | Plain Text | Yes | Article title |
| Slug | Slug | Yes | URL identifier |
| Excerpt | Plain Text | Yes | 160 char summary |
| Body | Rich Text | Yes | Full content |
| Featured Image | Image | Yes | Hero/thumbnail |
| Author | Plain Text | Yes | Writer name |
| Author Photo | Image | No | Headshot |
| Category | Option | Yes | ai/blockchain/xr/lms/industry |
| Tags | Plain Text | No | Comma-separated |
| Related Services | Multi-Reference → Services | No | Relevant services |
| Published Date | Date | Yes | Publication date |
| Is Featured | Switch | No | Homepage/featured |
| Read Time | Number | No | Minutes to read |
| Meta Title | Plain Text | Yes | SEO title |
| Meta Description | Plain Text | Yes | SEO description |

**Category Options:**
- `ai` - AI & Machine Learning
- `blockchain` - Blockchain & Web3
- `xr` - Extended Reality
- `lms` - Learning & Education
- `industry` - Industry Insights
- `company` - Company News

---

## 7. Team Collection (Optional)

| Field Name | Field Type | Required | Notes |
|------------|-----------|----------|-------|
| Name | Plain Text | Yes | Full name |
| Slug | Slug | Yes | Anchor ID |
| Title | Plain Text | Yes | Job title |
| Bio | Rich Text | Yes | Biography |
| Photo | Image | Yes | Professional photo |
| LinkedIn | Link | No | Profile URL |
| Is Leadership | Switch | Yes | C-suite/directors |
| Priority | Number | Yes | Display order |

---

## Static Pages (Not CMS)

| Page | URL | Purpose |
|------|-----|---------|
| Home | / | Main landing |
| Services | /services | Services overview |
| Government | /government | Gov landing |
| Education | /education | Edu landing |
| Enterprise | /enterprise | Enterprise landing |
| About | /about | Company info |
| Contact | /contact | Contact form |
| Emergency | /emergency | Urgent takeover |
| Privacy | /privacy | Privacy policy |
| Terms | /terms | Terms of service |

---

## Webflow Embed Code

Add to site-wide custom code (before </body>):

```html
<!-- MetaCognixion Atlas Widget -->
<script>
  window.METACOGNIXION_API_BASE = 'https://atlas.metacognixion.com';
</script>
<script src="https://atlas.metacognixion.com/widget.js" defer></script>
```
