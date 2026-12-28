export const NAV_SECTION_IDS = [
  'home',
  'about',
  'services',
  'projects',
  'community',
  'testimonials',
  'faq',
  'contact',
] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export function scrollToSection(sectionId: string, behavior: ScrollBehavior = 'smooth') {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerOffset = 76;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior });
}
