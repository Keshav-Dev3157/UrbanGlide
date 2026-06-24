# Urban Glide Relocation — Landing Page & Form Blueprint

> **Document purpose:** Single source of truth for building the Urban Glide Relocation (UGR) conversion landing page. Hand this to the Antigravity agent and to the client for final sign-off before development.
>
> **Status:** Phase 1 (MVP — conversion-focused). Phase 2 items listed at the end.
> **Last updated:** Draft for client review.

---

## 1. The Core Goal

One page. One job: **turn paid ad traffic into qualified WhatsApp leads.**

The closed-loop funnel:

```
Meta / Outbound Ad
        ↓
Landing Page (this build)
        ↓
Adaptive Qualifying Form (B2C / B2B)
        ↓
Pre-filled WhatsApp message → UGR (+91 90224 95243)
        ↓
Manual follow-up → Fixed quote → Booking
```

Every design and copy decision serves this single path. The page must also let a skeptical visitor quickly verify that UGR is **real, trustworthy, and professional** — without ever pulling them away from the form.

---

## 2. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router)** | SEO server-rendering, fast, room to grow into a full site |
| Styling | **Tailwind CSS** | Slick, consistent, fast design iteration |
| Form logic | React state (client component) | Adaptive multi-step branching |
| Lead delivery | **WhatsApp deep link (`wa.me`)** | No backend needed for Phase 1 |
| Hosting | Vercel (recommended) | Zero-config Next.js deploys |
| Fonts | Plus Jakarta Sans (headings), DM Sans (body) | Via `next/font` |

**Rationale:** Running flexibility + faster design updates + slick, consistent UI = Next.js + Tailwind. SEO server-rendering means UGR can rank for "packers and movers Pune" etc. from day one.

---

## 3. Brand & Visual System

### Color Palette
| Token | Hex | Use |
|---|---|---|
| Ink / Black | `#0D0D0D` | Primary text, headings, dark sections |
| Orange (Brand) | `#E8450A` | CTAs, accents, active states, highlights |
| White | `#FFFFFF` | Background, breathing room |
| Light Grey | `#F5F5F5` | Section dividers, card backgrounds |
| Mid Grey | `#6B6B6B` | Secondary text, captions |

### Typography
- **Headings:** Plus Jakarta Sans, weight 800 — big, confident, tight tracking
- **Body:** DM Sans, weight 400–500 — clean, readable
- **Hierarchy:** H1 large and punchy → H2 section titles → body relaxed line-height

### Design Feel
**Clean & minimal, premium.** Generous whitespace, restrained orange accents used only where they drive the eye (CTAs, active form states). High contrast. Rounded corners (subtle, not bubbly). Fast — no heavy animations, no bloat. Everything points the visitor toward the form.

### Design Principles
- Mobile-first (70%+ of ad traffic is mobile)
- The form is always one tap away
- No fake social proof, ever — only real numbers, real claims
- Speed over decoration: every asset optimized, no layout shift

---

## 4. Page Structure

> No traditional navbar. Just the logo. The page flows top-to-bottom toward conversion.

### Section 1 — Header (minimal)
- **Logo only** (top-left)
- Sticky **"Get Free Quote"** button (top-right on mobile, scrolls to form)
- No menu links — nothing to distract or click away

### Section 2 — Hero (with the Form)
The hero is the centerpiece. Two-column on desktop, stacked on mobile:

- **Left column (conviction):**
  - H1 headline — leads on trust + transparent pricing *(final copy TBD with client — see §7)*
  - Sub-headline — the UGR promise (no hidden charges, on-time, safe)
  - Trust strip: real stats only — e.g. *years in business · cities served · moves completed* `[NUMBERS — TBD from client]`
- **Right column (the Form):**
  - The adaptive multi-step form sits **right here in the hero** — visible immediately on landing
  - This is where the ad-clicker starts the moment they arrive

### Section 3 — How It Works
3-step visual strip:
1. **Tell us about your move** (fill the form)
2. **Get a fixed quote on WhatsApp** (no hidden charges)
3. **We handle the move** (safe, tracked, on time)

Kills the "what happens after I submit?" objection.

### Section 4 — Why Urban Glide (Trust Builders)
Icon + short-copy grid. Built on UGR's real differentiators:
- **Transparent, fixed pricing** — no surprises
- **GPS-tracked moves** — know where your goods are
- **Trained, verified crew** — handled with care
- **Insurance coverage** — protected end to end

*(Final list to confirm with client — keep only true claims.)*

### Section 5 — What We Move (Services)
Clean icon grid showing breadth (also seeds SEO keywords):
- Household Shifting
- Car & Bike Transport
- Office Relocation
- Employee Relocation
- Warehousing & Storage
- Domestic & International Courier

Each with a one-line description. Visual, scannable, no clutter.

### Section 6 — Coverage Areas
Text + simple visual: **Pune · Mumbai · Jalgaon · Pan-India**.
Pure SEO play for geo long-tail ("packers and movers Pune to Mumbai" etc.).

### Section 7 — Footer
- Logo
- Phone · Email · WhatsApp link
- Coverage cities (text, SEO)
- Copyright line
- No fluff

---

## 5. THE FORM — Adaptive Qualifying Funnel

> The form is the product. Goal: collect **full qualifying info** so UGR can give a **fixed price without a callback**. 5–6 steps. Branches at entry.

### Form-wide rules
- **Progress indicator** at top (Step X of Y)
- **One question-group per step** — feels light, not like a long form
- **Back button** available from Step 2 onward
- Validation before advancing
- Mobile-optimized tap targets
- On final submit → fire pre-filled WhatsApp message to **+91 90224 95243**

---

### STEP 1 — Who's Moving? *(Branch point)*
Two large tap-to-select cards on one screen:

- **🧑‍🤝‍🧑 Individual / Family** → B2C path
- **🏢 Business / Corporate** → B2B path

---

## 5A. B2C PATH (Individual / Family)

### STEP 2 — What do you need? *(Inline accordion — NO new screen)*
Three top-level cards. **Tapping a card expands its sub-options inline (dropdown/accordion)** — the user picks sub-options without leaving the screen. Multi-select supported.

**Card 1 — Packers & Movers** *(ready now)*
Expands inline to reveal sub-options (multi-select):
- 🏠 Household Shifting
- 🚗 Car / Bike Transport
- 📦 Warehousing & Storage
- 📬 Courier — Domestic
- ✈️ Courier — International
- 🏢 Office / Shop Relocation (small)

**Card 2 — `[CATEGORY 2 — TBD]`** *(structure ready; name + sub-options added after client call)*
Expands inline → `[SUB-OPTIONS — TBD]`

**Card 3 — `[CATEGORY 3 — TBD]`** *(structure ready; name + sub-options added after client call)*
Expands inline → `[SUB-OPTIONS — TBD]`

> **Interaction note for dev:** Each card behaves like an accordion. Tap card → it expands in place revealing checkboxes for its sub-options. Other cards stay collapsed but visible. No screen change at Step 2. This keeps the funnel feeling fast and everything in view.

### STEP 3 — Move Details
- **Moving From** → dropdown: Pune · Mumbai · Jalgaon · Other
- **Moving To** → text input (city)
- **Preferred Move Date** → date picker
- **Floor at pickup** → Ground / 1–3 / 4–7 / 8+
- **Lift available?** → Yes / No / Not sure

### STEP 4 — Volume *(adapts to Step 2 selections)*
- If **Household** → Home size: 1BHK / 2BHK / 3BHK / 4BHK+ / Villa / PG (few items)
- If **Car/Bike** → Vehicle: Hatchback / Sedan / SUV / Bike / Multiple
- If **Courier** → Weight: Under 5kg / 5–20kg / 20–50kg / 50kg+
- If **Warehouse** → Duration: Under 1 mo / 1–3 mo / 3–6 mo / 6 mo+

*(Show only the volume questions relevant to what they selected.)*

### STEP 5 — Special Requirements *(multi-select, optional but qualifying)*
- Need packing material & service
- Fragile / valuable items (piano, antiques, art)
- Insurance cover needed
- Help at destination (unpacking / assembly)
- Weekend / holiday move

### STEP 6 — Contact & Confirm
- Full Name
- WhatsApp Number
- Confirm city of move (auto-filled from Step 3, editable)
- **CTA: "Get My Free Quote on WhatsApp"**

---

## 5B. B2B PATH (Business / Corporate)

> Structure below is the working draft. **Client to review/tweak** — confirm fields and add any missing service types before final build. Mark unconfirmed items as TBD.

### STEP 2 — What service do you need? *(single-select tiles, or inline accordion if sub-options exist)*
- 🏢 Office Relocation
- 👥 Employee Relocation
- 🚚 Supply Chain & Distribution
- 📦 Warehousing
- 📬 Courier (Domestic / International)
- 🔁 Ongoing Logistics Contract
- `[ADDITIONAL B2B CATEGORIES — TBD with client]`

### STEP 3 — Company & Move Details
- Company Name
- Your Role → HR / Admin / Operations / Owner / Other
- Moving From → city
- Moving To → city / "Pan-India / Multiple Locations"
- Expected date / timeline

### STEP 4 — Scale & Volume *(adapts to Step 2)*
- Office Relocation → No. of employees: Under 20 / 20–100 / 100–500 / 500+
- Employee Relocation → Monthly volume: 1–5 / 5–20 / 20–50 / 50+ per month
- Distribution → No. of vehicles / trips `[ranges TBD]`
- Courier → Monthly shipment frequency `[ranges TBD]`
- Warehousing → Storage area (sqft range)

### STEP 5 — Requirements & Timeline
- Urgency → Within 1 week / 1–4 weeks / 1–3 months / Planning ahead
- Need formal quotation / contract? → Yes / No
- Currently using another logistics provider? → Yes / No / First time outsourcing

### STEP 6 — Contact & Confirm
- Contact Name
- WhatsApp / Business Number
- Work Email (optional — for formal quote)
- **CTA: "Request a Business Quote"**

---

## 6. WhatsApp Lead Delivery

On final submit, build a pre-filled WhatsApp message and open `wa.me`.

- **Destination number:** `+91 90224 95243`
- **Account type:** `[CONFIRM with client — personal WhatsApp or WhatsApp Business?]`
- **Link format:** `https://wa.me/919022495243?text=<URL-encoded message>`

### Message template — B2C
```
New Relocation Lead — Urban Glide

Type: Individual / Family
Service(s): {selected sub-options}
From: {city}  →  To: {city}
Move date: {date}
Floor (pickup): {floor} | Lift: {yes/no}
Volume: {home size / vehicle / weight / duration}
Special: {requirements}
---
Name: {name}
WhatsApp: {number}
```

### Message template — B2B
```
New Business Lead — Urban Glide

Type: Business / Corporate
Company: {company name}
Service: {service}
Role: {role}
From: {city}  →  To: {city}
Scale: {employees / volume / sqft}
Urgency: {urgency} | Quote/Contract: {yes/no}
---
Contact: {name}
Number: {number}
Email: {email}
```

---

## 7. SEO Setup

Built into the page structure, server-rendered via Next.js.

- **Page title:** `Packers and Movers in Pune | Household & Office Relocation | Urban Glide`
- **Meta description:** Targeting Pune/Mumbai movers + transparent pricing + free quote
- **H1 / H2 hierarchy** naturally containing: *packers and movers, household shifting, car transport, office relocation, logistics, Pune, Mumbai*
- **Services section** = naturally keyword-rich
- **Coverage section** = geo long-tail keywords
- **Alt text** on all images/icons
- **Fast load** — optimized fonts (`next/font`), no layout shift, lean JS
- **Structured data** (Phase 2): LocalBusiness / MovingCompany schema

---

## 8. Open Items — Client to Confirm

- [ ] Hero headline angle: **fear** ("Tired of hidden charges & damaged goods?") vs **aspiration** ("Your move, handled perfectly")
- [ ] Real trust numbers (years in business, cities served, moves completed)
- [ ] Final list of "Why UGR" trust points (true claims only)
- [ ] **Step 2, Category 2** — name + sub-options
- [ ] **Step 2, Category 3** — name + sub-options
- [ ] B2B path — confirm fields, ranges, and any missing service types
- [ ] WhatsApp: personal or Business account?
- [ ] Logo files + any brand assets

---

## 9. Phase 2 (Later — Not in MVP)

Deliberately excluded now to keep Phase 1 lean, fast, and conversion-focused:
- Testimonials (only with real names + photos)
- FAQ section
- Pricing calculator
- Blog / content for SEO
- Partner / client logos
- Live chat
- Backend lead storage (CRM / Google Sheet) in addition to WhatsApp
- LocalBusiness structured data markup

---

*End of blueprint.*
