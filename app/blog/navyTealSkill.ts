// The full SKILL.md, shown as copyable text in NavyTealSkillPost.
export const NAVY_TEAL_SKILL = `---
name: "navy-teal-dashboard-ui"
description: "Use when building any admin dashboard, SaaS, ERP or management-system UI (web or Flutter) for Faysal: navy sidebar, teal accent, soft white cards, clean data-dense layout."
---

# Navy + Teal Dashboard UI

A calm, professional, data-dense admin style: deep navy sidebar, teal primary actions, light grey-blue canvas, white rounded cards with soft shadows. Apply it to every dashboard, portal, ERP, POS or back-office screen unless the project already has its own theme file. If it does, follow that file and use this skill only for layout and component rules.

## Design tokens

### Colours
| Token | Hex | Use |
|---|---|---|
| navy-900 | #0E2238 | Sidebar background (top), headings |
| navy-800 | #143250 | Sidebar background (bottom of gradient), active segmented tab, dark promo card |
| navy-700 | #1D4266 | Sidebar hover |
| teal-700 | #1C6573 | Hover on teal buttons, teal text on teal-50 |
| teal-600 | #237A89 | Primary buttons, active nav item, teal text and links, key icons, chart line |
| teal-500 | #3AA3B2 | Accent on navy (wordmark), avatar ring. Never behind white text |
| teal-50 | #E6F4F6 | Teal tinted backgrounds, highlighted calendar column |
| canvas | #F3F6F9 | App background |
| surface | #FFFFFF | Cards, inputs, tables |
| border | #E5EAF0 | Card borders, table dividers, input borders |
| text-primary | #0F1E33 | Main text and numbers |
| text-secondary | #5B6B82 | Labels, subtitles, meta text |
| success | text #15803D on #E8F7EE, dot #16A34A | Confirmed, available, positive trend |
| warning | text #B45309 on #FEF3E2, dot #F59E0B | Pending, reserved, follow up |
| danger | text and button fill #C62828 on #FDECEC, dot #E5484D | Cancelled, end call, negative |
| info | #2563EB on #EAF1FE | Occupied, arriving soon, links |
| neutral | #CBD5E1 | Out of service, disabled |

Status colours appear as a small filled dot + coloured text, or as a soft pill (tinted background, coloured text). Never as solid loud badges. Text always uses the darker text shade; the brighter dot shade is only for dots and icons.

### Typography
- Font: Inter (web) / Inter or Plus Jakarta Sans via google_fonts (Flutter). Fallback system-ui.
- Page title 24-28px / 700, navy-900. Subtitle 14px / 400, text-secondary, directly under the title.
- Card title 16px / 600.
- KPI number 24-28px / 700, with a small trend (12-13px / 600, arrow + %) in success or danger.
- Body and table text 14px / 500 for names, 13px / 400 for meta.
- Labels above inputs 13px / 500; required asterisk in danger colour.

### Shape, spacing, elevation
- Spacing scale 4 / 8 / 12 / 16 / 20 / 24 / 32. Page padding 24px, gap between cards 16-20px, card padding 20px.
- Radius: cards 14px, buttons and inputs 10px, pills and segmented tabs fully rounded (999px), avatars circular, quick-action tiles 12px.
- Cards: white, 1px border #E5EAF0, shadow 0 1px 2px rgba(15,30,51,.04), 0 4px 12px rgba(15,30,51,.05). No heavy shadows, no gradients on cards.
- Inputs: 44px tall, white, 1px border, leading grey icon inside the field.
- Buttons: 40-44px tall. Primary = teal fill, white text, leading icon. Secondary = white with border, or teal outline. Destructive = danger fill, used only for truly destructive or end actions.

## Layout

- **Sidebar (left, 240px):** navy vertical gradient. Logo at top (icon + wordmark, second half of wordmark in teal). Nav items: 20px line icon + label, 44px tall, 12px radius. Active item = teal fill with white text; inactive = white at ~80% opacity. Optional image card pinned at the bottom (organisation photo with name + location over a dark scrim).
- **Top bar:** on the canvas, not a coloured bar. Rounded search field (max ~400px, placeholder shows the shortcut, e.g. "Search anything... (Ctrl + K)"). Right side: bell with red count badge, then avatar + name + role + chevron.
- **Page header:** icon tile (soft tinted square with navy icon) or a back button (white circle), then title + subtitle. Primary action button aligned right on the same row.
- **KPI row:** 4-6 equal cards in one row. Each: coloured icon on the left (no background or a soft tinted circle), label, big number, trend. Optional right chevron button if the KPI is clickable.
- **Content grid:** 12-column. Typical patterns: wide table/chart (8 cols) + side panel (4 cols); three equal cards in a row; detail drawer on the right of a calendar.
- **Hero / welcome card (dashboard home only):** photo background with dark gradient scrim, white greeting ("Good Morning, {name}!"), one-line summary and a date chip.

## Components

- **Segmented tabs:** pill group; active = navy-800 fill, white text; inactive = transparent, text-secondary. Use for ranges (7 Days / 30 Days / 3 Months), views (Calendar / List / Room View) and filters with counts ("Today's Arrivals (12)").
- **Tables:** header row on a very light grey (#F6F8FB), 13px / 600 text-secondary. Rows 52-56px, divider lines only, no zebra. Person cells = 32px avatar + name. Status = dot + coloured text. Row action = small outlined "View" button (teal text) + a kebab menu.
- **Lists (recent items):** initials avatar in a soft tinted circle, name bold, date range below in meta text, status pill on the right. "View All ->" link in teal at top right of the card.
- **Charts:** teal line, 2px, round points, soft teal gradient fill fading to transparent; light dashed horizontal grid; percent axis. Donut charts: thick ring, total number + label in the centre, legend on the right with coloured dots and right-aligned values.
- **Calendar / timeline:** room or resource rows on the left, day columns; today column tinted teal-50. Bookings are rounded pill bars in soft pastel tints (blue, green, purple) with an initials avatar at the start. Blocked items = grey dashed outline bar with an icon.
- **Detail drawer:** right-side card with close X, large avatar, name, status pill, ID in meta text, then icon + label + value rows, and two stacked buttons at the bottom (outline "View Details", teal "Edit").
- **Multi-step form:** numbered teal circles (1, 2, 3...) before each section heading; 3 fields per row on desktop. Inline availability result as a full-width green success bar (check icon, message left, count right). Footer: outline Cancel left, teal Confirm right.
- **Summary side card:** image with a dark label chip, price large in navy ("$120 / Night"), thumbnails row with the selected one outlined in teal; below it a summary list of icon + label + value, divider, and a bold total in teal.
- **Quick actions:** grid of square tiles (light grey-blue #F1F5F9 fill, 12px radius), icon on top, 13px label below.
- **Promo card:** dark navy background with a photo on the right half fading into navy, white headline, one line of text, small teal button.
- **Call / live panel:** header strip tinted teal-50 with a live timer and green dot; big circular avatar with a teal ring; round action buttons with labels beneath (red for end, grey for hold/transfer, teal for the primary action).
- **Chips:** "VIP" / "Returning Guest" in soft amber pill with a small star icon.

## Icons and imagery
- Line or duotone icons, one family only (Lucide or Phosphor on web; Lucide or Phosphor Flutter packages in Flutter). 20px in nav and buttons, 24-28px in KPI cards.
- Real photography only where it adds context (hero, room/product images, org card). Rounded 12px corners.
- No emoji icons.

## Do not
- No purple/violet gradients, neon, glassmorphism or glowing shadows.
- No solid saturated status badges; keep them soft.
- Do not centre everything; content is left-aligned and grid-based.
- Do not use more than one accent colour for primary actions (teal only).
- No decorative illustrations or blobs filling empty space; use real data, empty states with a short message and one action.

## Implementation defaults

### Web (React / Next.js)
Tailwind + shadcn/ui. Put the tokens in CSS variables and the Tailwind theme:
\`\`\`css
:root {
  --navy-900:#0E2238; --navy-800:#143250; --navy-700:#1D4266;
  --teal-700:#1C6573; --teal-600:#237A89; --teal-500:#3AA3B2; --teal-50:#E6F4F6;
  --canvas:#F3F6F9; --surface:#FFFFFF; --border:#E5EAF0;
  --text:#0F1E33; --muted:#5B6B82;
  --success:#15803D; --warning:#B45309; --danger:#C62828; --info:#2563EB;
  --success-dot:#16A34A; --warning-dot:#F59E0B; --danger-dot:#E5484D;
  --radius-card:14px; --radius-control:10px;
}
\`\`\`
Charts: Recharts (AreaChart with linearGradient fill, PieChart with innerRadius for the donut).

### Flutter
Material 3 with a custom ThemeData: \`scaffoldBackgroundColor: Color(0xFFF3F6F9)\`, \`colorScheme.primary: Color(0xFF237A89)\`, cards \`RoundedRectangleBorder(borderRadius: 14)\` with 1px \`Color(0xFFE5EAF0)\` side and elevation 0 plus a soft BoxShadow, inputs \`OutlineInputBorder(radius 10)\` filled white, 44px height. Keep tokens in \`lib/theme/app_colors.dart\` and \`lib/theme/app_theme.dart\`. Charts: fl_chart. On mobile, the sidebar becomes a navy Drawer or a bottom NavigationBar with a teal indicator, KPI cards become a 2-column grid, and tables become list cards.

### Dark mode (only when asked)
Canvas #0B1624, surface #12233A, border #1F3450, text #E6EDF5, muted #94A3B8; keep teal-600 for button fills and use #5CC0CE for teal text and icons. Status text: success #4ADE80, warning #FBBF24, danger #FCA5A5, info #93C5FD, on tints of the dot colours at 15% opacity.

## Before finishing
Check: one primary teal action per area, consistent radius, status colours correct, numbers right-aligned in tables, contrast AA (4.5:1) for all text, including status pills and text on teal and navy, spacing on the 4px scale.`;
