import { useEffect } from 'react';

export function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Little Loops`
      : 'Little Loops — Handmade Crochet Boutique';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
