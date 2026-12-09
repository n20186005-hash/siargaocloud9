import guides from './attraction-guides.json';

type Slug = keyof typeof guides;

const placeIds: Record<string, string> = {
  'maasin-river': 'ChIJr_qOUOYHBDMRGEGzasHCoYM',
  'dapa-parish-church': 'ChIJHaix5Fz5AzMRlELXl-653Xw',
  'del-carmen-boardwalk': 'ChIJmVwnB-cBBDMRGvN6C8nmmP8',
  'pacifico-beach': 'ChIJe7HPCgAPBDMRhlJsHlawWeE',
  'pagbasayan-beach': 'ChIJ7z-zVqAcBDMRiP--3cuQjCA',
};
export function attractionGuide(slug: string) {
  const guide = guides[slug as Slug];
  if (!guide) throw new Error('Missing guide for ' + slug);
  return guide;
}

export function attractionMap(slug: string) {
  const { name, locality } = attractionGuide(slug);
  const place = locality.includes('Surigao del Norte') ? locality : locality + ', Surigao del Norte';
  const query = encodeURIComponent(name + ', ' + place + ', Philippines');
  const placeId = placeIds[slug];
  return 'https://www.google.com/maps/search/?api=1&query=' + query + (placeId ? '&query_place_id=' + placeId : '');
}
