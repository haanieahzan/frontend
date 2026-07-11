// Central map between the app's internal "page name" concept (used throughout
// the original prototype's setPage("dashboard") calls) and real URL paths.
// This lets every existing page component keep working unmodified — they still
// call setPage("someName"), it just now navigates a real route under the hood.

export const ROUTES: Record<string, string> = {
  landing: "/",
  login: "/login",
  register: "/register",
  dashboard: "/app/dashboard",
  courses: "/app/courses",
  resources: "/app/resources",
  "ai-tutor": "/app/ai-tutor",
  "ai-recommendations": "/app/ai-recommendations",
  progress: "/app/progress",
  "study-plan": "/app/study-plan",
  skills: "/app/skills",
  quiz: "/app/quiz",
  profile: "/app/profile",
  lecturer: "/app/lecturer",
  admin: "/app/admin",
};

export function pathToPage(pathname: string): string {
  const entry = Object.entries(ROUTES).find(([, path]) => path === pathname);
  return entry ? entry[0] : "dashboard";
}
