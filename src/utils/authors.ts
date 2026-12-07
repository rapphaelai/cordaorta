// Author photos used on the blog. Authors without a photo get an initials badge.
const AUTHOR_PHOTOS: Record<string, string> = {
  'Dr. Cismaș Andreea': 'https://i.imgur.com/bFP0kI6.jpeg',
  'Dr. Toda Laura': 'https://imgur.com/abqInMj.jpeg',
  'Dr. Avram Adela': 'https://imgur.com/wFMvUER.jpeg',
};

export const getAuthorPhoto = (author: string): string | null =>
  AUTHOR_PHOTOS[author] ?? null;

export const getAuthorInitials = (author: string): string =>
  author
    .replace(/^Dr\.\s*/, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
