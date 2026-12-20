import { CLIENT_PROJECTS } from "./clientWorkData";
import { GROUPS } from "./Projects";

// Derived from the project lists, so the hero numbers stay in sync whenever a
// project or store link is added.
const ALL = [
  ...GROUPS.flatMap((g) => g.projects.map((p) => p.links)),
  ...CLIENT_PROJECTS.map((p) => p.links),
];

const countHost = (host: string) =>
  ALL.filter((links) => links.some((l) => l.href.includes(host))).length;

export const STATS = {
  projects: ALL.length,
  // Fixed: more apps are live on Play Store than the project lists show.
  playStore: "10+",
  appStore: countHost("apps.apple.com"),
};
