import { Bn, BnInline } from "./bangla";

type Keyword = { name: string; en: string; bn: string; ask: string };
type Group = { title: string; titleBn: string; keywords: Keyword[] };

const GROUPS: Group[] = [
  {
    title: "Surface",
    titleBn: "সারফেস",
    keywords: [
      {
        name: "Bevel",
        en: "Real objects almost never have perfectly sharp edges. A bevel rounds the edge slightly so it can catch a thin line of light. Without it, a model looks like a stack of boxes.",
        bn: "বাস্তবের কোনো জিনিসের কিনারা একেবারে ধারালো হয় না। Bevel সেই কিনারাকে সামান্য গোল করে দেয়, ফলে সেখানে আলোর একটা চিকন রেখা পড়ে। এটা না থাকলে মডেলকে কয়েকটা বাক্স জোড়া দেওয়া মনে হয়।",
        ask: "Add a small bevel to every hard edge of the body.",
      },
      {
        name: "Normal map",
        en: "A texture that changes how light hits a surface without adding geometry. Dents, stitching and fabric weave show up, while the mesh stays light. The outline of the object does not change.",
        bn: "এটা এমন একটা টেক্সচার, যা বাড়তি জ্যামিতি ছাড়াই সারফেসে আলো পড়ার ধরন বদলে দেয়। টোল, সেলাই বা কাপড়ের বুনন দেখা যায়, অথচ মডেল হালকাই থাকে। তবে বস্তুর বাইরের আকৃতি এতে বদলায় না।",
        ask: "Use a normal map for the canvas weave on the hood and the stitching on the seat.",
      },
      {
        name: "Roughness map",
        en: "Controls which parts are shiny and which are dull. Worn paint, dust and fingerprints all have different roughness. One flat value everywhere is what makes things look like plastic.",
        bn: "কোন অংশ চকচকে হবে আর কোনটা ম্যাট, সেটা এটাই ঠিক করে। ঘষা রং, ধুলা, আঙুলের ছাপ, সবকিছুর রাফনেস আলাদা। সব জায়গায় একই মান দিলে জিনিসটা প্লাস্টিকের মতো লাগে।",
        ask: "Add a roughness map: glossy paint, dusty lower panels, worn metal on the handlebar.",
      },
      {
        name: "Ambient occlusion",
        en: "Soft darkening in corners, gaps and places where two objects touch, because less light reaches them. It makes parts feel connected instead of floating.",
        bn: "কোনা, ফাঁক আর যেখানে দুটো জিনিস লেগে থাকে, সেখানে আলো কম পৌঁছায়, তাই জায়গাটা হালকা অন্ধকার দেখায়। এই ছায়াটুকু থাকলে অংশগুলো ভাসমান না লেগে একসঙ্গে জোড়া মনে হয়।",
        ask: "Add subtle ambient occlusion under the seat and around the wheel arches.",
      },
    ],
  },
  {
    title: "Light and atmosphere",
    titleBn: "আলো ও পরিবেশ",
    keywords: [
      {
        name: "HDRI",
        en: "A 360° image that lights the scene using the brightness of a real place. You get natural light colour and something for shiny surfaces to reflect. If you add only one thing from this list, start here.",
        bn: "এটা একটা ৩৬০° ছবি, যা বাস্তব কোনো জায়গার আলো দিয়ে পুরো দৃশ্যকে আলোকিত করে। আলোর রং স্বাভাবিক হয়, আর চকচকে সারফেসে প্রতিফলনের মতো কিছু থাকে। এই তালিকা থেকে একটাই নিলে এটা দিয়ে শুরু করুন।",
        ask: "Light the scene with a late-afternoon city street HDRI.",
      },
      {
        name: "Soft shadows",
        en: "Shadows are sharp near the point of contact and blur as they move away. A hard black edge all the way around is an easy giveaway that the scene is computer-made.",
        bn: "ছায়া বস্তুর কাছে স্পষ্ট থাকে, আর যত দূরে যায় তত ঝাপসা হয়। চারপাশে একই রকম শক্ত কালো ছায়া দেখলেই বোঝা যায় দৃশ্যটা কম্পিউটারে বানানো।",
        ask: "Use soft shadows that are sharper near the wheels and blur with distance.",
      },
      {
        name: "Particles",
        en: "Dust, smoke, rain or sparks: many tiny moving pieces that make the air feel real. Keep them few and subtle, or they turn into noise.",
        bn: "ধুলা, ধোঁয়া, বৃষ্টি বা আগুনের ফুলকি, এমন অসংখ্য ছোট চলমান কণা বাতাসটাকে জীবন্ত করে তোলে। তবে অল্প আর হালকা রাখুন, বেশি হলে দৃশ্যটা এলোমেলো লাগে।",
        ask: "Add light dust particles kicked up behind the rear wheels.",
      },
      {
        name: "Reflections",
        en: "Glass, chrome and wet roads should show the world around them. Say which surfaces reflect and how strongly, because not everything should be a mirror.",
        bn: "কাচ, ক্রোম আর ভেজা রাস্তায় আশপাশের দৃশ্য দেখা যাওয়ার কথা। কোন সারফেসে প্রতিফলন হবে আর কতটা হবে, সেটা বলে দিন। সবকিছু আয়নার মতো হওয়া উচিত না।",
        ask: "Add clear reflections on the windshield and blurry ones on the wet road.",
      },
      {
        name: "Volumetric light",
        en: "Light you can see in the air, like a headlight beam in fog or sun rays through a dusty window. It adds depth and mood, but it can be heavy to render in real time.",
        bn: "বাতাসের মধ্যে যে আলো চোখে দেখা যায়, যেমন কুয়াশায় হেডলাইটের আলো বা ধুলাভরা জানালা দিয়ে আসা রোদ। এতে গভীরতা আর আবহ তৈরি হয়, তবে রিয়েল-টাইমে রেন্ডার করা বেশ ভারী হতে পারে।",
        ask: "Give the headlight a soft volumetric beam through light fog.",
      },
    ],
  },
  {
    title: "Camera and finish",
    titleBn: "ক্যামেরা ও ফিনিশিং",
    keywords: [
      {
        name: "Depth of field",
        en: "The subject is in focus while the foreground and background blur, as with a real lens. It also tells the viewer where to look.",
        bn: "আসল লেন্সের মতো মূল বিষয়টা স্পষ্ট থাকে, সামনে আর পেছনের অংশ ঝাপসা হয়। দর্শক কোথায় তাকাবে, সেটাও এতে বোঝা যায়।",
        ask: "Use shallow depth of field, focused on the front of the rickshaw.",
      },
      {
        name: "Motion blur",
        en: "Fast things smear slightly in the direction they move. Without it, a spinning wheel looks frozen or flickers. Blur the wheels and the background, not the whole frame.",
        bn: "দ্রুত চলা জিনিস চলার দিকে সামান্য ঝাপসা হয়ে যায়। এটা না থাকলে ঘুরন্ত চাকা থেমে আছে মনে হয়, বা কাঁপতে থাকে। পুরো ফ্রেম না, শুধু চাকা আর ব্যাকগ্রাউন্ডে ব্লার দিন।",
        ask: "Add motion blur to the wheels and the passing background only.",
      },
      {
        name: "Color grading",
        en: "The final pass over contrast, warmth and tone that makes every element feel like part of the same shot. Name the mood you want instead of asking for “cinematic”.",
        bn: "সবশেষে কনট্রাস্ট, উষ্ণতা আর রঙের টোন ঠিক করার ধাপ, যাতে সবকিছু একই শটের অংশ মনে হয়। শুধু “cinematic” না লিখে কেমন আবহ চান, সেটা বলুন।",
        ask: "Grade it with warm highlights, slightly teal shadows and gentle contrast.",
      },
    ],
  },
];

const FULL_PROMPT = `Build a 3D auto rickshaw on a Dhaka street.

Surface: small bevels on all hard edges, a normal map for the
canvas hood, a roughness map with glossy paint and dusty lower
panels, subtle ambient occlusion in the gaps.

Light: late-afternoon street HDRI, soft shadows, light dust
particles behind the wheels, reflections on the windshield,
a faint volumetric beam from the headlight.

Camera: shallow depth of field on the front of the rickshaw,
motion blur on the wheels only, warm color grading.`;

export function Realistic3dPost() {
  // Numbering runs across groups, so each group starts where the last ended.
  const starts = GROUPS.map((_, i) =>
    GROUPS.slice(0, i).reduce((n, g) => n + g.keywords.length, 1),
  );

  return (
    <>
      <p>
        Ask an AI tool to make a 3D scene “realistic” and it has to guess what
        you mean. Realism is not one setting. It is a handful of specific
        effects, and each has a name. Use the names and you get something you
        can check and adjust. The examples below all describe one auto
        rickshaw. 🛺
      </p>
      <Bn>
        AI টুলকে শুধু “realistic বানাও” বললে সে আন্দাজ করে নেয় আপনি কী চাইছেন।
        রিয়েলিজম আসলে একটা সেটিং না, এটা কয়েকটা নির্দিষ্ট ইফেক্টের যোগফল, আর
        প্রতিটার আলাদা নাম আছে। নাম ধরে চাইলে ফলাফল মিলিয়ে দেখা যায়, দরকারমতো
        বদলানোও যায়। নিচের সব উদাহরণ একটা অটোরিকশা নিয়ে। 🛺
      </Bn>

      {GROUPS.map((group, g) => (
        <section key={group.title}>
          <h2>
            {group.title}{" "}
            <BnInline>
              · {group.titleBn}
            </BnInline>
          </h2>
          {group.keywords.map((k, i) => (
            <div key={k.name} className="mt-10">
              <h3>
                <span className="text-accent">
                  {String(starts[g] + i).padStart(2, "0")}
                </span>{" "}
                <span className="text-foreground">{k.name}</span>
              </h3>
              <p>{k.en}</p>
              <Bn>{k.bn}</Bn>
              <blockquote className="mt-4">{k.ask}</blockquote>
            </div>
          ))}
        </section>
      ))}

      <h2>
        All 12 in one prompt{" "}
        <BnInline>
          · এক প্রম্পটে ১২টি
        </BnInline>
      </h2>
      <p>
        You rarely need all twelve. Start with HDRI, roughness and soft
        shadows, look at the result, then add the rest one at a time.
      </p>
      <Bn>
        সব সময় ১২টাই লাগে না। আগে HDRI, roughness আর soft shadows দিয়ে শুরু
        করুন, ফলাফল দেখুন, তারপর একটা একটা করে বাকিগুলো যোগ করুন।
      </Bn>
      <pre>
        <code>{FULL_PROMPT}</code>
      </pre>
    </>
  );
}
