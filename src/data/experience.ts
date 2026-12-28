import { Package, Waves, Snowflake, HardHat } from "lucide-react";
import amazon from "../art/employers/amazon.png";
import behaviour from "../art/employers/behaviour.png";
import coop from "../art/employers/co-operators.png";
import waterloo from "../art/employers/waterloo.png";

export const jobs = [
  {
    company: "Amazon",
    logo: amazon,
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
    logo: behaviour,
    roles: [{ title: "Game Programmer, Montreal", dates: "Sep – Dec 2022" }],
    description:
      "Worked on a VR game that showcases art through playable experiences. I built the system that turns the player’s own sound into a way of shaping the world around them.",
  },
  {
    company: "Amazon (Intern)",
    logo: amazon,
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
    logo: coop,
    roles: [{ title: "Full Stack Developer", dates: "Sep – Dec 2021" }],
    description:
      "Led development of a React and Node.js app for claims, risk assessments, and cheque registers. Designed its PostgreSQL schema and moved it off hard-coded data.",
  },
  {
    company: "University of Waterloo",
    logo: waterloo,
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

export const early = [
  [Package, "Warehouse Material Handler", "Progistix"],
  [Waves, "Swimming Instructor", "City of Vaughan"],
  [Snowflake, "Skating Rink Supervisor", "City of Vaughan"],
  [HardHat, "Project Safety Coordinator", "Danval Construction"],
] as const;
