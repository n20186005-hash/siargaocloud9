import guides from './attraction-guides.json';

type Slug = keyof typeof guides;
export function attractionGuide(slug: string) {
  const guide = guides[slug as Slug];
  if (!guide) throw new Error('Missing guide for ' + slug);
  return guide;
}

export function attractionMap(slug: string) {
  const { name, locality } = attractionGuide(slug);
  const place = locality.includes('Surigao del Norte') ? locality : locality + ', Surigao del Norte';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ', ' + place + ', Philippines');
}
