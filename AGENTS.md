# Genesis · Landlord (Figma Make)

Clickable prototype of the **Landlord** portal (signed in as the landlord Margaret Okafor). It uses the same design system as the Supervisor (`sadaqat786921/genesis-supervisor-platform`) and Office Admin (`sadaqat786921/genesis-officeadmin-platform`) portals for Landlord Service Plans (LSP): the client-approved design **"Dashboard Variation 04"** (Figma: Genesis page, node 342:2369, and the "Genesis · Design System" section). React 19 + Vite + TypeScript, running inside Figma Make.

## Do not redesign
The client has approved this design. When editing:
- Keep the layout: a 264px white sidebar card on the left (logo, 5 menu groups, live counts, the user at the bottom), with content on the right inside 24px page padding and 20px gaps between blocks.
- Keep the colours, font, radii and shadows listed below. Use the CSS variables in `src/styles/app.css` and never hard-code new colours.
- Keep the existing classes and components (`.card`, `.kpi`, `.chip`, `.btn`, `Drawer`, `Modal`, `Tabs` and so on). Add new screens by reusing them.
- Do not add Tailwind's base reset (preflight). `src/index.css` loads only Tailwind's theme and utilities, on purpose.
- Tailwind utilities are switched on, so never name a custom class after a Tailwind utility (`outline`, `ring`, `shadow`, `border`, `hidden`…). That is why the outline button uses the class `.btn.line` and the dashboard ring uses `.gring`.
- Do not swap the icon set (lucide-react, stroke width 1.8) or the font (Montserrat).
- Images are relative paths under `public/images/` (`images/home1.jpg`). Keep them as normal git files, not LFS.
- Besides React, only two packages are needed: `react-router-dom` and `lucide-react`. If an import fails, add the missing package to package.json — never delete screens or swap libraries.
- Routing uses `HashRouter`. Paths look like `#/landlords/L1`.

## Design tokens (`src/styles/app.css`)
| Token | Value |
|---|---|
| Font | Montserrat 400/500/600/700/800 (self-hosted in `src/fonts`, loaded by `src/styles/fonts.css` — no font package needed) |
| Page background | `#F3F5F9` |
| Surface (cards) | `#FFFFFF`, border `#E9EDF3`, radius 22, padding 20, shadow `0 8px 24px rgba(15,24,40,.04)` |
| Brand navy | `#153D91` (hover `#0F3279`, subtle `#EEF3FC`) |
| Deep navy (hero / inverse) | `#001649` |
| Accent green | `#5BAF00` |
| Text | primary `#0F1828`, secondary `#475467`, tertiary `#667085`, placeholder `#98A2B3` |
| Status | ok `#3C7300` / `#E8F4DB` · warning `#B54708` / `#FEF0C7` · error `#C8102E` / `#FDE8EB` · info `#0B6FB8` / `#E0F2FE` |
| Radius | 6, 8, 10, 12 (buttons and inputs), 14, 20 (sidebar), 22 (cards), 24 (hero), 999 (chips) |
| Type | H1 24/800 · H2 15/700 · metric 26/800 · body 13/500 · small 12.5/500 · caption 11/500 · hero number 56/800 |

## Landlord rules (this portal)
- Signed in as `ME` = `L1`, Margaret Okafor (`src/data.ts`). Demo login: any email/password, code `123456`. "First time? Set your password" shows the welcome-email password setup; "Forgot password?" sends a reset link. 5 wrong codes lock the account.
- The store (`src/store.tsx`, `SCOPE`) loads only her records: her homes, their tenants, rent, repairs, certificates, inspections, her invoices and lease payments. Occupiers of a home leased to LSP are LSP's tenants, so they are not shown. On a leased home she only sees owner repairs (roof and structure).
- Her homes: 12 Oak Street and Flat 4, 19 Highgate Hill are managed on the 16% plan (job limit £200, allowance £600 a year); 6 Rosebery Gardens is leased to LSP (lease rent £1,200 a month, no fee). Data for P16, T14, J15–J18 (J15 and J18 wait for her as quotes Q-2405 and Q-2404), INV-1039/1041, her messages and damage quote DM10 is at the end of `data.ts`.
- Web only, desktop first (same layout as the staff portals). No native app.

## Screens (`src/pages/`)
- `Home.tsx`: payout hero (this month's payout, allowance ring), Needs your decision, rent/arrears/safety/allowance KPIs, your homes, coming up, repairs under way, your Office Admin.
- `Approvals.tsx` (**Needs my approval**): repairs over the job limit that LSP's Supervisor sent to the landlord, and owner repairs on leased homes. Detail shows **what you pay if you approve** (repair total, your plan covers, you pay), the **quote** on LSP paper (FOR APPROVAL) with the same three lines, photos, how you pay and the allowance. The list and Home show the amount you pay. The invoice only comes after the work is done and checked. Approve (tick to confirm, optional note) → job `Assigned`; Decline (reason) → `Declined`, nothing charged; Ask a question → message. "No reply is not a yes". Decided tab keeps every decision with date and time.
- `Repairs.tsx`: list with search, type and year filter; **Report a repair** form (home, room, type, urgency, access, phone, photos); repair page with landlord steps (Reported → Priced → Approved by LSP → [Your approval] → Work in progress → Checked by LSP → Done), what happens next, cost and who pays, photo proof, repair report PDF. Internal costs, hours and margins are never shown.
- `Properties.tsx`: cards (Managed / Leased to LSP, each managed card shows "Repair budget x% used"); managed home tabs: Overview (fee and maintenance, **Repair budget** card), Rooms, Tenancy, Repairs, **Repair budget** (where the budget went: total, from budget, you pay per repair; this year's budget, used, approved and under way, left; 70/90/100% alerts; how it works — `homeBudget` in `lib.tsx`, budget from the property's `budget`, used from the covered part of its repairs), Repairs, Safety checks, Inspections (locked reports), Rent, Documents, History; leased home tabs: Overview, Lease, Lease payments, Owner repairs, Safety checks, Documents, History. Property Management Plan view and PDF.
- `Tenants.tsx`: tenancy, rent, deposit, repairs reported, documents. KYC files and contact stay with LSP.
- `Safety.tsx`: certificates (search, type, year), renewal booked, earlier versions, inspections and safety visits.
- `Rent.tsx`: monthly statements (rent received − fee − VAT − repairs she pays = paid to her on the 20th), statement drawer and PDF, rent this month (part payments, reminders), lease payments from LSP.
- `Invoices.tsx`: covered by plan (£0 to pay), needs approval, approved (charged when done), to pay; "I've paid by bank transfer".
- `Plan.tsx` (**My Plan & Allowance**): plan, job limit, renewal, allowance (used, approved in progress, left, 70/90/100% alerts), where it went, fee per home, all plans, ask to change plan.
- `Documents.tsx`: every document (certificates and earlier versions, tenancy agreements, deposit certificates, inspection and repair reports, invoices, statements, plans, lease, agreement) with search, type and year.
- `Messages.tsx`: conversation with LSP and **My requests** (plan change, bank details, email change, end the agreement) with LSP's answers.
- `Activity.tsx`, `Account.tsx` (details, bank change request with phone check, notifications, password and security, agreement, data copy).
- `lib.tsx`: landlord status wording (`jobView`, `needsMe`, `yourStep`), allowance (`allowanceOf`), statements, invoice status, the LSP paper template (`DocSheet`) and the invoice, repair report, inspection and plan pop-ups.

## Rooms and tenant damage
- `Rooms.tsx` + `src/rooms.ts` (same files as the staff portals, view only here): **Rooms** tab on every home. Room cards with photo, floor, size and area; click for photos, dimensions, floor plan and details.
- `DamageView.tsx` + `src/damage.ts`: **Tenant damage** on the property Tenancy tab and the tenant's Repairs & damage tab (view only). LSP quotes the tenant; the tenant pays, never the landlord's allowance.

## Overseas tax (NRL)
- `src/tax.ts` (`MY_TAX`): Margaret lives in Lagos, Nigeria, so LSP keeps back 20% tax from her rent after costs (from 1 Apr 2026) and from the lease rent LSP pays her (£1,200 = £960 to her + £240 to HMRC), and pays it to HMRC. Statements show an **Overseas tax** column and line (drawer and PDF); lease payments show **Tax kept back**; Documents has the LSP tax letter and the **yearly tax certificate** (by 5 Jul 2027); Account has an **Overseas tax** card.
- The Property Management Plan pop-up shows the **Rooms** section (photo, size, area, condition and details).

## Money rules
- Repairs under the job limit are covered by the plan: the invoice shows £0 to pay and the amount is taken off the allowance once, when the work is done.
- Over the job limit LSP's Supervisor decides: manage it under the plan (covered, £0 to pay) or send it to the landlord. Sent to the landlord, the landlord approves a **quote** first: the plan covers part (`covered`, usually up to the job limit) and the landlord pays the rest (`coverOf` in `lib.tsx`). Owner repairs on leased homes are paid in full by the owner. The landlord pays after the work is done and checked (taken from the next payout or paid by transfer). The invoice shows Total, Covered by your plan and Balance due (`coveredAmt`).
- VAT (company setting, default Off) is added to LSP's fee only. Leased homes have no fee; LSP pays the lease rent on its own schedule.

## Welcome pack (`src/welcome.tsx`)
- LSP's landlord pack (set in Company Admin › Welcome packs) arrives with the login email and is kept here. Home shows a one-line **"Your welcome pack is ready"** bar until it is confirmed; **Documents** has a **Welcome pack** card (every file with View, sent and confirmed dates). Confirm in a pop-up with the tick "I have received and read my welcome pack" (date and time recorded, kept in sessionStorage `genesis-welcome-pack`).
