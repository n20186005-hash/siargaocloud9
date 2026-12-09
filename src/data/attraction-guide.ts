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
  const query = encodeURIComponent(name + ', ' + place + ', Philippines');
  const placeId = slug === 'maasin-river' ? '&query_place_id=ChIJr_qOUOYHBDMRGEGzasHCoYM' : '';
  return 'https://www.google.com/maps/search/?api=1&query=' + query + placeId;
}
