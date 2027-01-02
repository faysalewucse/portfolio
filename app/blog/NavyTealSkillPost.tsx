import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Bn, BnInline } from "./bangla";
import { CopyButton } from "./CopyButton";

// The downloadable file is the only copy of the skill; the post shows it as is.
// After editing it, rebuild public/skills/navy-teal-dashboard-ui.zip too.
const SKILL = readFileSync(
  join(process.cwd(), "public/skills/navy-teal-dashboard-ui/SKILL.md"),
  "utf8",
).trimEnd();

const INSTALL =
  "curl -fsSL --create-dirs -o ~/.claude/skills/navy-teal-dashboard-ui/SKILL.md https://faysalahmedswe.vercel.app/skills/navy-teal-dashboard-ui/SKILL.md";

const PALETTE = [
  { name: "navy-900", hex: "#0E2238", use: "Sidebar, headings" },
  { name: "navy-800", hex: "#143250", use: "Active tabs" },
  { name: "teal-600", hex: "#237A89", use: "Primary actions" },
  { name: "teal-50", hex: "#E6F4F6", use: "Tinted areas" },
  { name: "canvas", hex: "#F3F6F9", use: "App background" },
  { name: "surface", hex: "#FFFFFF", use: "Cards, inputs" },
];

const RULES = [
  {
    name: "Exact tokens",
    en: "Colours, font sizes, spacing and corner radius are given as numbers. “Use a nice blue” gives a different blue every time. #0E2238 does not.",
    bn: "রং, ফন্টের মাপ, ফাঁকা জায়গা আর কোণের গোলভাব সবই সংখ্যায় লেখা। “সুন্দর একটা নীল দাও” বললে প্রতিবার আলাদা নীল আসে। #0E2238 বললে একটাই আসে।",
  },
  {
    name: "Layout",
    en: "A 240px sidebar, a top bar that sits on the canvas, a row of four to six KPI cards, then a 12-column grid. New screens start from the same skeleton.",
    bn: "২৪০px সাইডবার, ক্যানভাসের ওপর টপ বার, চার থেকে ছয়টা KPI কার্ডের সারি, তারপর ১২ কলামের গ্রিড। নতুন সব স্ক্রিন একই কাঠামো থেকে শুরু হয়।",
  },
  {
    name: "Components",
    en: "Tables, charts, calendars, drawers and multi-step forms each get a short recipe, down to row height and where the “View” button goes.",
    bn: "টেবিল, চার্ট, ক্যালেন্ডার, ড্রয়ার আর কয়েক ধাপের ফর্ম, প্রতিটার জন্য ছোট নির্দেশনা আছে। সারির উচ্চতা কত, “View” বাটন কোথায় বসবে, সেটাও বলা আছে।",
  },
  {
    name: "A “Do not” list",
    en: "No purple gradients, no glassmorphism, no glowing shadows, no loud badges. These are the habits AI falls back on, so they are ruled out by name.",
    bn: "বেগুনি গ্রেডিয়েন্ট, glassmorphism, জ্বলজ্বলে ছায়া বা চড়া রঙের ব্যাজ চলবে না। AI সুযোগ পেলেই এগুলো দেয়, তাই নাম ধরে মানা করা আছে।",
  },
  {
    name: "Web and Flutter defaults",
    en: "Tailwind, shadcn/ui and Recharts on the web. Material 3 and fl_chart in Flutter, with the sidebar turning into a drawer or bottom bar on phones.",
    bn: "ওয়েবে Tailwind, shadcn/ui আর Recharts। Flutter-এ Material 3 আর fl_chart। ফোনে সাইডবারটা ড্রয়ার বা নিচের বার হয়ে যায়।",
  },
];

const KPIS = [
  { label: "Orders", value: "1,284", trend: "↑ 8.2%", color: "#15803D" },
  { label: "Revenue", value: "$42.6k", trend: "↑ 3.1%", color: "#15803D" },
  { label: "Returns", value: "37", trend: "↓ 1.4%", color: "#C62828" },
];

const ROWS = [
  { name: "Order 1042", status: "Confirmed", color: "#15803D", dot: "#16A34A" },
  { name: "Order 1041", status: "Pending", color: "#B45309", dot: "#F59E0B" },
  { name: "Order 1040", status: "Cancelled", color: "#C62828", dot: "#E5484D" },
];

const CARD = "rounded-[14px] border border-[#E5EAF0] bg-white";

/** A small static mock in the skill's own colours, whatever the site theme. */
function Preview() {
  return (
    <div
      role="img"
      aria-label="Sample dashboard with a navy sidebar, three KPI cards, a teal line chart and an orders list"
      className="flex overflow-hidden rounded-[14px] border border-border bg-[#F3F6F9] text-[12px] leading-normal text-[#0F1E33]"
    >
      <div className="hidden w-[136px] shrink-0 flex-col gap-1 bg-linear-to-b from-[#0E2238] to-[#143250] p-3 sm:flex">
        <div className="mb-4 px-2 pt-1 text-[14px] font-bold text-white">
          Shop<span className="text-[#3AA3B2]">Desk</span>
        </div>
        {["Dashboard", "Orders", "Products", "Reports"].map((item, i) => (
          <div
            key={item}
            className={`rounded-[10px] px-3 py-2 ${
              i === 0 ? "bg-[#237A89] font-semibold text-white" : "text-white/80"
            }`}
          >
            {item}
          </div>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[17px] font-bold text-[#0E2238]">Dashboard</div>
            <div className="text-[#5B6B82]">Today at a glance</div>
          </div>
          <div className="shrink-0 rounded-[10px] bg-[#237A89] px-3 py-2 font-semibold text-white">
            + New order
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {KPIS.map((k) => (
            <div key={k.label} className={`${CARD} p-2.5 sm:p-3`}>
              <div className="text-[#5B6B82]">{k.label}</div>
              <div className="text-[16px] font-bold sm:text-[18px]">{k.value}</div>
              <div className="font-semibold" style={{ color: k.color }}>
                {k.trend}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className={`${CARD} p-3`}>
            <div className="font-semibold">Sales</div>
            <svg viewBox="0 0 200 84" className="mt-2 w-full">
              <defs>
                <linearGradient id="navy-teal-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#237A89" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#237A89" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[14, 42, 70].map((y) => (
                <path
                  key={y}
                  d={`M0 ${y}H200`}
                  stroke="#E5EAF0"
                  strokeDasharray="3 3"
                />
              ))}
              <path
                d="M4 62L42 48L80 54L118 30L156 36L196 14V84H4Z"
                fill="url(#navy-teal-fill)"
              />
              <path
                d="M4 62L42 48L80 54L118 30L156 36L196 14"
                fill="none"
                stroke="#237A89"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={`${CARD} p-3`}>
            <div className="mb-1 font-semibold">Recent orders</div>
            {ROWS.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between border-t border-[#E5EAF0] py-2"
              >
                <span className="font-medium">{r.name}</span>
                <span
                  className="flex items-center gap-1.5"
                  style={{ color: r.color }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: r.dot }}
                  />
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavyTealSkillPost() {
  return (
    <>
      <p>
        Ask AI for an admin dashboard five times and you get five different
        designs. I build a lot of admin panels and management systems, so I
        wrote my design rules down once, as a Claude skill. Claude reads it
        before it draws a screen. You can{" "}
        <a href="#install">install it with one command</a>, or read the full
        file at the end of this post.
      </p>
      <Bn>
        AI-কে পাঁচবার অ্যাডমিন ড্যাশবোর্ড বানাতে বললে পাঁচ রকম ডিজাইন পাবেন।
        আমাকে প্রায়ই অ্যাডমিন প্যানেল আর ম্যানেজমেন্ট সিস্টেম বানাতে হয়, তাই
        ডিজাইনের নিয়মগুলো একবারে লিখে একটা Claude skill বানিয়ে নিয়েছি। স্ক্রিন
        বানানোর আগে Claude সেটা পড়ে নেয়। নিচের একটা কমান্ড দিয়েই এটা
        ইনস্টল করা যায়। পুরো ফাইলটা লেখার শেষে আছে।
      </Bn>

      <h2>
        What a skill is <BnInline>· Skill কী</BnInline>
      </h2>
      <p>
        A skill is a folder with a <code>SKILL.md</code> file in it. The top of
        the file has a name and a description. Claude uses the description to
        decide when the skill fits the task, and only then reads the rest.
      </p>
      <Bn>
        Skill হলো একটা ফোল্ডার, যার ভেতরে একটা SKILL.md ফাইল থাকে। ফাইলের শুরুতে
        থাকে নাম আর বর্ণনা। বর্ণনা দেখে Claude বোঝে কাজটার সঙ্গে skill-টা মেলে কি
        না। মিললে তবেই বাকিটা পড়ে।
      </Bn>

      <h2>
        The look <BnInline>· দেখতে যেমন</BnInline>
      </h2>
      <p>
        Navy sidebar, one teal accent, white cards on a pale grey-blue canvas.
        This is a small sample I drew with the skill’s colours. The numbers are
        made up.
      </p>
      <Bn>
        নেভি সাইডবার, একটাই টিল অ্যাকসেন্ট, হালকা ধূসর-নীল ক্যানভাসের ওপর সাদা
        কার্ড। নিচেরটা skill-এর রং দিয়ে আঁকা ছোট একটা নমুনা। সংখ্যাগুলো বানানো।
      </Bn>
      <Preview />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {PALETTE.map((c) => (
          <div key={c.name} className="flex items-center gap-3">
            <span
              aria-hidden
              className="h-10 w-10 shrink-0 rounded-[10px] border border-border-strong"
              style={{ background: c.hex }}
            />
            <span className="min-w-0 text-[13px] leading-snug">
              <span className="block text-foreground">{c.name}</span>
              <span className="block font-mono text-[12px]">{c.hex}</span>
              <span className="block">{c.use}</span>
            </span>
          </div>
        ))}
      </div>

      <h2>
        What is inside <BnInline>· ভেতরে কী আছে</BnInline>
      </h2>
      {RULES.map((r, i) => (
        <div key={r.name} className="mt-10">
          <h3>
            <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>{" "}
            <span className="text-foreground">{r.name}</span>
          </h3>
          <p>{r.en}</p>
          <Bn>{r.bn}</Bn>
        </div>
      ))}

      <h2 id="install">
        Install it <BnInline>· ইনস্টল করুন</BnInline>
      </h2>
      <h3>
        <span className="text-foreground">Claude Code, on macOS or Linux</span>
      </h3>
      <p>
        Paste this in a terminal. Run it again any time to get the latest
        version; it replaces the file.
      </p>
      <Bn>
        টার্মিনালে এটা পেস্ট করুন। পরে নতুন ভার্সন নিতে চাইলে আবার চালান, পুরোনো
        ফাইলটা বদলে যাবে।
      </Bn>
      <pre className="whitespace-pre-wrap break-all">
        <code>{INSTALL}</code>
      </pre>
      <CopyButton text={INSTALL} label="Copy command" />
      <p>
        For one project only, run it from the project folder and change{" "}
        <code>~/.claude</code> to <code>.claude</code>.
      </p>
      <Bn>
        শুধু একটা প্রজেক্টের জন্য চাইলে প্রজেক্টের ফোল্ডার থেকে চালান, আর ~/.claude
        বদলে .claude লিখুন।
      </Bn>

      <h3>
        <span className="text-foreground">Claude app or claude.ai</span>
      </h3>
      <p>
        <a href="/skills/navy-teal-dashboard-ui.zip" download>
          Download the ZIP
        </a>{" "}
        and don’t unpack it. In Claude, open <strong>Plugins</strong>, click{" "}
        <strong>Add</strong>, then <strong>Upload skill</strong>, or{" "}
        <strong>Upload plugin</strong> if that is what you see. Older versions
        have it under <strong>Customize → Skills</strong>. You need a paid plan
        with code execution turned on.
      </p>
      <Bn>
        ZIP ফাইলটা নামান, খুলবেন না। Claude-এ Plugins থেকে Add চাপুন, তারপর Upload
        skill, বা সেটা না থাকলে Upload plugin বেছে নিন। পুরোনো ভার্সনে এটা
        Customize → Skills-এ থাকে। পেইড প্ল্যান লাগবে, আর code execution চালু থাকতে
        হবে।
      </Bn>

      <h3>
        <span className="text-foreground">Then use it</span>
      </h3>
      <p>
        Start a new session and ask for a screen as you normally would. In
        Claude Code you can also call it by name:
      </p>
      <Bn>
        নতুন সেশন খুলে স্বাভাবিকভাবেই স্ক্রিন বানাতে বলুন। Claude Code-এ নাম ধরেও
        ডাকতে পারেন:
      </Bn>
      <pre className="whitespace-pre-wrap">
        <code>
          /navy-teal-dashboard-ui Build the orders page for my shop admin panel.
        </code>
      </pre>

      <h2>
        Two shades for every status{" "}
        <BnInline>· প্রতিটা স্ট্যাটাসের দুটো রং</BnInline>
      </h2>
      <p>
        Bright green, amber and red look good as dots but are hard to read as
        text. My first version used one shade for both and missed AA contrast,
        which asks for 4.5:1 on normal text. Now each status has a bright shade
        for dots and icons, and a darker one for text:
      </p>
      <Bn>
        উজ্জ্বল সবুজ, হলুদ আর লাল ডট হিসেবে সুন্দর, কিন্তু লেখায় পড়তে কষ্ট হয়।
        প্রথম ভার্সনে দুটোতেই একই রং ছিল, তাই AA কনট্রাস্ট (সাধারণ লেখার জন্য
        ৪.৫:১) পূরণ হতো না। এখন ডট আর আইকনের জন্য উজ্জ্বল রং, আর লেখার জন্য গাঢ়
        রং আলাদা করা আছে:
      </Bn>
      <ul>
        <li>
          Success: dot <code>#16A34A</code>, text <code>#15803D</code>
        </li>
        <li>
          Warning: dot <code>#F59E0B</code>, text <code>#B45309</code>
        </li>
        <li>
          Danger: dot <code>#E5484D</code>, text <code>#C62828</code>
        </li>
      </ul>
      <p>
        If you swap in your own brand colours, check white text on your main
        button colour first.
      </p>
      <Bn>
        নিজের ব্র্যান্ডের রং বসালে আগে দেখে নিন মূল বাটনের রঙের ওপর সাদা লেখা
        ঠিকমতো পড়া যায় কি না।
      </Bn>

      <h2>
        The full skill <BnInline>· পুরো ফাইল</BnInline>
      </h2>
      <p>
        Swap the colours for your own brand and keep the structure. That is the
        part that does the work.
      </p>
      <Bn>
        রংগুলো বদলে নিজের ব্র্যান্ডের রং দিন, কাঠামোটা রেখে দিন। আসল কাজটা
        কাঠামোই করে।
      </Bn>
      <CopyButton text={SKILL} label="Copy the full file" />
      <pre
        tabIndex={0}
        aria-label="Full SKILL.md text"
        className="max-h-[600px] overflow-y-auto whitespace-pre-wrap"
      >
        <code>{SKILL}</code>
      </pre>
    </>
  );
}
