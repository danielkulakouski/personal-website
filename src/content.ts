export const projects = [
  {
    name: "Sports Calendar Sync",
    color: "#0e4a6b",
    id: "calendar",
    description:
      "A free web app that adds the sports you follow to Apple or Google Calendar and keeps it up to date. Choose from 24 leagues and sports, narrow them to your teams, fighters, or weight classes, and subscribe once.",
    tags: ["Cloudflare Workers", "Cloudflare KV", "ESPN data"],
    category: "Built with",
    href: "https://sportscalsync.dan-kulakouski.workers.dev/",
    label: "Open the app",
  },
  {
    name: "GroTrack",
    color: "#2a2a2e",
    id: "grotrack",
    description:
      "Scan a barcode with your webcam and keep track of what’s left, what’s in it, and when it expires. Made for HackOn 2.0.",
    tags: ["HTML, CSS, JavaScript", "PHP and SQL", "AWS"],
    category: "Built with",
  },
  {
    name: "WalkJog",
    color: "#0c5c42",
    id: "walkjog",
    description:
      "An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.",
    tags: ["Swift", "iOS", "Haptics"],
    category: "Built with",
  },
  {
    name: "Community Toolbox",
    color: "#7a3b0c",
    id: "toolbox",
    description:
      "Rent tools from other people. Built with a group at StarterHacks.",
    tags: ["HTML and CSS", "PHP", "MySQL"],
    category: "Built with",
    href: "https://github.com/danielkulakouski/communitytoolbox",
    label: "View the code",
  },
  {
    name: "Pong",
    color: "#12206b",
    id: "pong",
    description:
      "The classic, played solo against the computer or head to head. Grab a shield, or set off the chaos power-up, which floods the screen with colour and throws in decoy balls so nobody knows which one is real. There’s a secret cheat code, too.",
    tags: ["Single player", "Two players", "Power-ups"],
    category: "Features",
    href: "https://youtu.be/YlM9L3CRWuE",
    label: "Watch the demo",
  },
  {
    name: "Galaxy",
    color: "#07070f",
    id: "galaxy",
    description:
      "Pilot a spaceship through an asteroid belt and blast the rocks before they hit you. Power-ups include a shield, asteroid slow motion, and a super beam that wipes out everything ahead.",
    tags: ["Space shooter", "Power-ups"],
    category: "Features",
    href: "https://youtu.be/l-UZeCvQ66E",
    label: "Watch the demo",
  },
  {
    name: "Snake",
    color: "#2f5d14",
    id: "snake",
    description:
      "Eat apples to grow, steer clear of the poisoned ones that damage you, and don’t bite your own tail.",
    tags: ["Classic arcade", "Poison apples"],
    category: "Features",
    href: "https://youtu.be/pcbRR47tcm8",
    label: "Watch the demo",
  },
  {
    name: "Tetris",
    color: "#0d0d12",
    id: "tetris",
    description:
      "The classic falling-block puzzle, finished with fading animations.",
    tags: ["Puzzle", "Animations"],
    category: "Features",
    href: "https://youtu.be/XPvklOyH-a4",
    label: "Watch the demo",
  },
  {
    name: "Tank Trouble",
    color: "#3f4718",
    id: "tank",
    description:
      "Two players hunt each other through a maze until one tank is left standing. Pick your own base and turret colours, and watch out for the remote-controlled missile.",
    tags: ["Two players", "Custom tanks", "Power-ups"],
    category: "Features",
    href: "https://youtu.be/CHdsMituwx0",
    label: "Watch the demo",
  },
] as const;
export const jobs = [
  {
    company: "Amazon",
    roles: [
      {
        title: "Software Development Engineer II, Vancouver",
        dates: "Jul 2026 – Present",
      },
      { title: "Software Development Engineer", dates: "Aug 2023 – Jun 2026" },
    ],
    description:
      "I build machine learning systems that help Amazon’s marketing teams understand how their investments affect customer behaviour. I also built an AI assistant that lets teams ask questions about model results and use the answers to guide millions of dollars in daily marketing spend.",
  },
  {
    company: "Behaviour Interactive",
    roles: [{ title: "Game Programmer, Montreal", dates: "Sep – Dec 2022" }],
    description:
      "Worked on a VR game that showcases art through playable experiences. I built the system that turns the player’s own sound into a way of shaping the world around them.",
  },
  {
    company: "Amazon (Intern)",
    roles: [
      {
        title: "Software Development Engineer Intern",
        dates: "May – Aug 2022",
      },
    ],
    description:
      "Built a dashboard to onboard and track the machine learning platforms that measure High-Value Actions, using Lambda, SQS, and DynamoDB, and wrote the design document behind it.",
  },
  {
    company: "The Co-operators",
    roles: [{ title: "Full Stack Developer", dates: "Sep – Dec 2021" }],
    description:
      "Led development of a React and Node.js app for claims, risk assessments, and cheque registers. Designed its PostgreSQL schema and moved it off hard-coded data.",
  },
  {
    company: "University of Waterloo",
    roles: [
      {
        title: "Instructional Support Assistant, CS251",
        dates: "Jan – Apr 2021",
      },
    ],
    description:
      "Wrote a C++ tool that fixes common errors in auto-generated transcripts, cutting transcript time by 30%. Led tutorials and held office hours.",
  },
] as const;
export const toolkit = [
  {
    title: "Languages",
    items:
      "TypeScript, JavaScript, Python, Java, C++, C, Swift, Kotlin, PHP, SQL, Bash",
  },
  { title: "Frameworks", items: "React, Node.js, JavaFX" },
  { title: "Data", items: "PostgreSQL, DynamoDB, MongoDB, MySQL" },
] as const;
export const about =
  "I’m a Software Development Engineer II at Amazon with a Bachelor of Computer Science from the University of Waterloo. At work, I build models and AI tools that help marketing teams make decisions. Outside of work, I make games and web apps, design 3D prints, and catch live music. I’m happiest when an idea turns into something people actually use.";
export const email = "dan.kulakouski@gmail.com";
