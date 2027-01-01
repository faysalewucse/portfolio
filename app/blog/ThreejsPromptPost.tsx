import Link from "next/link";
import { Bn, BnInline } from "./bangla";

type Technique = { name: string; en: string; bn: string };

const TECHNIQUES: Technique[] = [
  {
    name: "Procedural geometry",
    en: "The object is built in code, so there is no 3D model to find or download. Left alone, AI tends to stack plain boxes. Asking for bevels, bolts, handles and panel lines is what makes it look designed.",
    bn: "অবজেক্টটা কোড দিয়েই তৈরি হয়, তাই আলাদা 3D মডেল খুঁজতে বা ডাউনলোড করতে হয় না। কিছু না বললে AI সাধারণত কয়েকটা বাক্স জুড়ে দেয়। Bevel, বোল্ট, হাতল আর প্যানেলের দাগ চাইলে তবেই জিনিসটা যত্ন করে বানানো মনে হয়।",
  },
  {
    name: "PBR materials",
    en: "PBR means physically based rendering. Two values do most of the work: roughness, for how shiny a surface is, and metalness, for whether it behaves like metal. Name each material, or everything ends up looking like the same plastic.",
    bn: "PBR মানে physically based rendering। মূল কাজটা করে দুটো মান: roughness ঠিক করে সারফেস কতটা চকচকে, আর metalness ঠিক করে সেটা ধাতুর মতো আচরণ করবে কি না। প্রতিটা উপাদানের নাম আলাদা করে বলুন, নইলে সবকিছু একই প্লাস্টিকের মতো দেখাবে।",
  },
  {
    name: "GPU instancing",
    en: "Drawing thousands of grass blades one at a time will choke the page. InstancedMesh draws many copies of one shape in a single call, each with its own position, size and rotation.",
    bn: "হাজার হাজার ঘাস একটা একটা করে আঁকলে পেজ আটকে যাবে। InstancedMesh একটা আকৃতির অসংখ্য কপি একবারেই আঁকে, আর প্রতিটার অবস্থান, মাপ ও কোণ আলাদা রাখা যায়।",
  },
  {
    name: "Procedural textures",
    en: "Mud, gravel and road are drawn in code instead of loaded as image files. The matching normal maps matter: without them the ground looks like a flat printed photo.",
    bn: "কাদা, নুড়ি আর রাস্তা ছবি ফাইল থেকে না এনে কোড দিয়েই আঁকা হয়। সঙ্গে মিলিয়ে normal map থাকা জরুরি, না হলে মাটিকে সমতল ছাপা ছবির মতো লাগে।",
  },
  {
    name: "Shadow mapping",
    en: "One low, warm sun gives long shadows that show the shape of the object and sit it firmly on the ground. Several lights with several shadows look messy and cost more to render.",
    bn: "নিচু থেকে আসা একটা উষ্ণ সূর্যের আলোয় লম্বা ছায়া পড়ে। তাতে অবজেক্টের গড়ন বোঝা যায়, আর সেটা মাটিতে ঠিকমতো বসে আছে মনে হয়। অনেকগুলো আলো আর ছায়া দিলে দৃশ্যটা এলোমেলো লাগে, রেন্ডারও ভারী হয়।",
  },
  {
    name: "Depth of field",
    en: "The object stays sharp while the background and the near foreground blur. The eye goes straight to the product. This is one of the heavier effects, so it is a good one to drop on slow phones.",
    bn: "অবজেক্ট স্পষ্ট থাকে, পেছন আর একদম সামনের অংশ ঝাপসা হয়। চোখ সোজা প্রোডাক্টের দিকে যায়। এটা বেশ ভারী ইফেক্ট, তাই ধীরগতির ফোনে বাদ দেওয়া যায়।",
  },
  {
    name: "Scroll animation",
    en: "Scrolling becomes the timeline. The side opens and the inside parts fly into place one by one, so visitors see how the thing works at their own speed.",
    bn: "স্ক্রলটাই এখানে টাইমলাইন। পাশটা খুলে যায়, ভেতরের অংশগুলো একে একে জায়গামতো এসে বসে। দর্শক নিজের গতিতে দেখে নিতে পারে জিনিসটা কীভাবে তৈরি।",
  },
  {
    name: "Emissive materials",
    en: "These are surfaces that appear to give off light. At the end the scene turns to night, the lamps and screens glow, and bloom adds a soft halo. It is a strong last frame to put your button on.",
    bn: "এগুলো এমন সারফেস, যেগুলো দেখে মনে হয় নিজে থেকেই আলো ছড়াচ্ছে। শেষে দৃশ্যটা রাত হয়ে যায়, বাতি আর স্ক্রিন জ্বলে ওঠে, আর bloom চারপাশে নরম আভা যোগ করে। বাটনটা রাখার জন্য এই শেষ দৃশ্যটাই দারুণ জায়গা।",
  },
];

const PROMPT = `Build a one-page 3D website with Three.js. The main object is a [tank / car / shoe / your product], shown in the middle of the screen. As the visitor scrolls, the camera moves around it.

Use these 8 techniques:
1. Procedural Geometry: build the object in code from shaped and bevelled parts, not plain boxes. Add small details such as bolts, handles and panel lines.
2. PBR Materials: use realistic roughness and metalness. Painted steel, worn metal edges, glass and rubber should each look different.
3. GPU Instancing: draw thousands of grass blades and trees with InstancedMesh so the page stays fast.
4. Procedural Textures: draw the mud, gravel and road surface in code, with matching normal maps.
5. Shadow Mapping: use one low, warm sun with soft shadows that fall across the object and the ground.
6. Depth of Field: keep the object sharp and blur the background and the near foreground.
7. Scroll Animation: on scroll, open the side of the object and fly the inside parts into place one by one.
8. Emissive Materials: at the end, change to night and make the lamps, screens and headlights glow, with a light bloom.

Also:
- Works on mobile, and loads a lighter version on slow phones.
- Text stays easy to read over the 3D scene.
- One clear button: [your button text].
- Give me the full code in one HTML file that I can open in a browser.`;

export function ThreejsPromptPost() {
  return (
    <>
      <p>
        You can ask AI for “a cool 3D website” and get a spinning cube. Or you
        can name the techniques you want and get a scene with a beginning and
        an end. Below is a full prompt you can copy, followed by what each of
        its eight techniques does, so you know what to fix when the first
        result is not right.
      </p>
      <Bn>
        AI-কে “একটা দারুণ 3D ওয়েবসাইট বানাও” বললে হয়তো একটা ঘুরন্ত কিউব
        পাবেন। আর টেকনিকগুলোর নাম ধরে বললে পাবেন শুরু থেকে শেষ পর্যন্ত গোছানো
        একটা দৃশ্য। নিচে কপি করার মতো পুরো প্রম্পটটা আছে। তারপর আছে আটটা
        টেকনিকের কোনটা কী কাজ করে, যাতে প্রথম ফলাফল মনমতো না হলে কোথায় ঠিক
        করতে হবে বুঝতে পারেন।
      </Bn>

      <h2>
        The prompt <BnInline>· পুরো প্রম্পট</BnInline>
      </h2>
      <p>
        Replace the two parts in <code>[brackets]</code> with your product and
        your button text.
      </p>
      <Bn>
        ব্র্যাকেটের ভেতরের দুটো জায়গায় আপনার প্রোডাক্ট আর বাটনের লেখা বসিয়ে
        নিন।
      </Bn>
      <pre className="whitespace-pre-wrap">
        <code>{PROMPT}</code>
      </pre>

      <h2>
        What the 8 techniques do <BnInline>· ৮টি টেকনিকের কাজ</BnInline>
      </h2>
      {TECHNIQUES.map((t, i) => (
        <div key={t.name} className="mt-10">
          <h3>
            <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>{" "}
            <span className="text-foreground">{t.name}</span>
          </h3>
          <p>{t.en}</p>
          <Bn>{t.bn}</Bn>
        </div>
      ))}

      <h2>
        Why the last four lines matter{" "}
        <BnInline>· শেষ চার লাইন কেন জরুরি</BnInline>
      </h2>
      <p>
        The techniques make it look good. The “Also” list makes it usable: a
        lighter version for slow phones, text people can read, and one button
        instead of five. Do not cut it to save space.
      </p>
      <Bn>
        টেকনিকগুলো সাইটটাকে সুন্দর করে, আর “Also” অংশটা সেটাকে ব্যবহারযোগ্য
        করে। ধীরগতির ফোনের জন্য হালকা ভার্সন, পড়ার মতো লেখা, আর পাঁচটার
        জায়গায় একটা বাটন। ছোট করার জন্য এই অংশটা বাদ দেবেন না।
      </Bn>

      <h2>
        Getting a better result <BnInline>· আরও ভালো ফল পেতে</BnInline>
      </h2>
      <ul>
        <li>
          <strong>Fix one thing per message.</strong> “The glass looks like
          plastic, lower its roughness” works better than “make it better”.
          <Bn>
            এক মেসেজে একটা জিনিস ঠিক করতে বলুন। “আরও ভালো করো” না লিখে লিখুন
            “কাচটা প্লাস্টিকের মতো লাগছে, roughness কমাও”।
          </Bn>
        </li>
        <li>
          <strong>Test on a real phone early.</strong> If it stutters, reduce
          the grass count and turn off depth of field first.
          <Bn>
            শুরুতেই আসল ফোনে চালিয়ে দেখুন। আটকে গেলে আগে ঘাসের সংখ্যা কমান আর
            depth of field বন্ধ করুন।
          </Bn>
        </li>
        <li>
          <strong>Stay online when you open the file.</strong> A single HTML
          file usually loads Three.js from a CDN, so it may be blank without
          internet.
          <Bn>
            ফাইলটা খোলার সময় ইন্টারনেট চালু রাখুন। এক ফাইলের HTML সাধারণত CDN
            থেকে Three.js লোড করে, তাই ইন্টারনেট ছাড়া পেজ ফাঁকা দেখাতে পারে।
          </Bn>
        </li>
      </ul>
      <p>
        If words like bevel, roughness and normal map are new to you, start
        with{" "}
        <Link href="/blog/realistic-3d-keywords">
          the 12 keywords that make 3D look realistic
        </Link>
        .
      </p>
      <Bn>
        Bevel, roughness বা normal map শব্দগুলো নতুন লাগলে আগে ওপরের লিংকের ১২টি
        কীওয়ার্ডের লেখাটা পড়ে নিন।
      </Bn>
    </>
  );
}
