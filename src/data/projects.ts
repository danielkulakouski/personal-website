export const projects = [
  {
    name: "Concert Archive",
    color: "#581b51",
    id: "concert",
    description:
      "Concert recordings can fill up iCloud storage even when they’re rarely watched. This open-source tool uses AI to identify them and archives the originals in low-cost cloud storage. It verifies transfers, resumes interrupted jobs, enforces usage limits and includes a private gallery. A custom prompt lets it archive other types of videos.",
    tags: ["iOS Shortcuts", "Cloudflare", "AI"],
    category: "Built with",
    href: "https://concert-archive-gallery.dan-kulakouski.workers.dev/",
    label: "Website",
    repository: "https://github.com/danielkulakouski/concert-archive-public",
    demo: "https://youtu.be/saMdzrwqvZo",
  },
  {
    name: "Sports Calendar Sync",
    color: "#0e4a6b",
    id: "calendar",
    description:
      "A free web app that adds the sports you follow to Apple or Google Calendar and keeps it up to date. Choose from 24 leagues and sports, narrow them to your teams, fighters, or weight classes, and subscribe once.",
    tags: ["Cloudflare Workers", "Cloudflare KV", "ESPN data"],
    category: "Built with",
    href: "https://sportscalsync.dan-kulakouski.workers.dev/",
    label: "Website",
    repository: "https://github.com/danielkulakouski/sports-calendar-sync",
    demo: "https://youtu.be/sbukKi0DnA0",
  },
  {
    name: "GroTrack",
    color: "#2a2a2e",
    id: "grotrack",
    description:
      "GroTrack helps households use groceries before they expire. Scan a barcode with a webcam to look up ingredients and nutrition facts, then enter the quantity and expiration date. The dashboard highlights what expires tomorrow and what’s already past its date. Built at HackOn 2.0.",
    tags: ["HTML, CSS, JavaScript", "PHP and SQL", "AWS"],
    category: "Built with",
    href: "https://github.com/Computer-Kids-Club/grotrack",
    label: "GitHub",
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
      "Need a drill for just one afternoon? Community Toolbox helps neighbours find tools to rent for one-off projects. Owners list their tools and set a rental price, and renters can compare listings in one place. Built as a team prototype at StarterHacks.",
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
