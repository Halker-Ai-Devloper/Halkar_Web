import { useEffect } from 'react';

export function useDocumentMeta(title: string, description: string): void {
  useEffect(() => {
    const fullTitle = `${title} | HALKAR AI DEVELOPERS`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, content: string) => {
      let el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      } else {
        el = document.createElement('meta');
        if (attr.startsWith('og:')) {
          el.setAttribute('property', attr);
        } else {
          el.setAttribute('name', attr);
        }
        el.setAttribute('content', content);
        document.head.appendChild(el);
      }
    };

    setMeta('meta[name="description"]', 'description', description);
    setMeta('meta[property="og:title"]', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'twitter:description', description);
  }, [title, description]);
}
