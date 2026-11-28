import { DEMO_CREATOR, DemoProject } from "@/lib/demo-data";

const STORAGE_KEY = "krighub_projects_v1";

export function loadProjects(): DemoProject[] {
  if (typeof window === "undefined") return DEMO_CREATOR.projects;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEMO_CREATOR.projects;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEMO_CREATOR.projects;
  } catch {
    return DEMO_CREATOR.projects;
  }
}

export function saveProjects(projects: DemoProject[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}
