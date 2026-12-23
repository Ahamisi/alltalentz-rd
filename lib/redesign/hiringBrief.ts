// Hand-off to the request-talent form from the home page's hiring brief (mobile Get started) and from the
// Pricing page's "Hire Now" buttons (roles).
// Kept in sessionStorage so nothing personal (the email) goes into the URL.
export const HIRING_BRIEF_KEY = "at-hiring-brief";

export type HiringBrief = { industry?: string; timeline?: string; email?: string; size?: string; roles?: string };

export function saveHiringBrief(brief: HiringBrief) {
  try {
    sessionStorage.setItem(HIRING_BRIEF_KEY, JSON.stringify(brief));
  } catch {
    // storage unavailable: the form just starts empty
  }
}

export function takeHiringBrief(): HiringBrief | null {
  try {
    const raw = sessionStorage.getItem(HIRING_BRIEF_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(HIRING_BRIEF_KEY);
    return JSON.parse(raw) as HiringBrief;
  } catch {
    return null;
  }
}
