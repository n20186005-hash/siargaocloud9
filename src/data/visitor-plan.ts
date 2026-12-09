import visits from './attraction-visit.json';
import observations from './attraction-observations.json';
import access from './attraction-access.json';
import { attractionGuide } from './attraction-guide';

const roadNotes: Record<string, [string, string]> = {
  "paghungawan-marsh": ["Get the visitor meeting point from Pilar Tourism or a guide before driving to Jaboy. The map shows the marsh. Follow the designated approach to the observation area.", "Kunin ang tagpuan mula sa tanggapan ng turismo ng Pilar o sa gabay bago bumiyahe sa Jaboy. Ang marka sa mapa ay para sa latian. Sundin ang itinakdang daan patungo sa tanawan."],
  "general-luna-parish-church": ["Find the parish in the town centre and use the street-facing entrance. Keep the forecourt clear for worshippers.", "Hanapin ang parokya sa sentro ng bayan at gamitin ang pasukang nakaharap sa kalsada. Huwag harangan ang bakuran para sa mga magsisimba."],
  "sunset-bridge": ["Ask your driver for Catangnan Bridge from General Luna and get out at a safe stopping point off the approach. Continue on foot in the designated pedestrian area.", "Mula General Luna, sabihin sa drayber na Catangnan Bridge ang sadya at bumaba sa ligtas na hintuan sa labas ng daan paakyat. Magpatuloy sa itinakdang lakaran."],
  "halian-island": ["Start with the Del Carmen tourism office and confirm where your boat boards, where it will land on Halian and when it will return.", "Magsimula sa tanggapan ng turismo ng Del Carmen. Kumpirmahin ang sakayan, babaan sa Halian at oras ng pagbabalik."],
  "doot-beach": ["Follow Malinao Road from the Dapa road junction to the end, then take the rocky walk to the beach. Use marked access and keep the route clear for local boats.", "Mula sa sangandaan ng kalsadang patungong Dapa, sundan ang Malinao Road hanggang dulo at lakarin ang mabatong daan papunta sa dalampasigan. Gamitin ang minarkahang pasukan at huwag harangan ang daanan ng mga bangka."],
  "pacifico-beach": ["Follow the Circumferential Road north toward Barangay Pacifico and use the Pacifico Beach map card. Arrange your return before heading down to the shore.", "Sundan ang Circumferential Road pahilaga patungong Barangay Pacifico at gamitin ang mapa ng Pacifico Beach. Pagkasunduan ang sunduan bago bumaba sa baybayin."],
  "del-carmen-boardwalk": ["Ask a tricycle driver in Del Carmen for Numancia Mangrove Boardwalk. Use the town-side entrance, then walk out and return along the same open route.", "Sabihin sa drayber ng traysikel sa Del Carmen na Numancia Mangrove Boardwalk ang sadya. Gamitin ang pasukan sa panig ng bayan at bumalik sa dinaanang bukas na bahagi."],
  "dapa-parish-church": ["Follow Santo Niño Street in central Dapa and use the street-facing entrance. Keep the gate and sidewalk clear when parishioners arrive.", "Sundan ang Kalye Santo Niño sa sentro ng Dapa at gamitin ang pasukang nakaharap sa kalsada. Huwag harangan ang tarangkahan at bangketa kapag dumarating ang mga nagsisimba."],
  "kangkangon-white-beach": ["Ask the San Benito tourism office about the route to Kangkangon. Check the beach landing with the crew and pack lunch in town.", "Itanong sa tanggapan ng turismo ng San Benito ang ruta patungong Kangkangon. Alamin sa tripulante ang babaan at magbaon ng tanghalian mula sa bayan."],
  "pagbasayan-beach": ["Arrange a boat in San Benito and ask for the Pagbasayan Islet landing. Keep the route clear of seaweed lines in the shallows.", "Mag-ayos ng bangka sa San Benito at itanong ang babaan sa Pagbasayan Islet. Iwasan ang mga tali ng taniman ng halamang-dagat sa mababaw na tubig."],
  "pasikon-beach": ["Take the road toward Burgos and look for the signed beach turn-off. Use the entrance track and ask about the shore access before leaving the gate.", "Dumaan sa kalsada patungong Burgos at hanapin ang karatula sa likuan papuntang dalampasigan. Gamitin ang pasukang daan at itanong sa tarangkahan kung saang bahagi puwedeng bumaba."],
  'mamon-island': ['Ask in General Luna for an outer-island boat that lands on Mam-on. Confirm where the boat waits and whether lunch is on the island or aboard.', 'Sa General Luna, magtanong ng bangkang dumadaong sa Mam-on. Itanong kung saan ito maghihintay at kung sa isla o sa bangka ang tanghalian.'],
  'suyangan-island': ['Ask your operator to name Suyangan as a separate stop. Have them point out the arrival and pickup spots before you board in General Luna.', 'Banggitin sa operator na hiwalay na hinto ang Suyangan. Ipaturo ang babaan at sunduan bago sumakay sa General Luna.'],
  'la-januza-island': ['Book the La Januza stop with an outer-island operator in General Luna and ask which beach they use for the landing. Confirm the return time before leaving.', 'Ipareserba ang hinto sa La Januza sa operator sa General Luna. Itanong kung aling dalampasigan ang babaan at kumpirmahin ang oras ng pagbalik bago umalis.'],
  'kawhagan-island': ['Drive to Del Carmen, then take the boat arranged for Kawhagan. Ask the crew where they will land and how long the sandbar will stay exposed.', 'Bumiyahe sa kalsada patungong Del Carmen, saka sumakay sa napagkasunduang bangka para sa Kawhagan. Itanong kung saan bababa at hanggang kailan litaw ang buhanginan.'],
  'pamomoan-beach': ['Meet your boat in Del Carmen. Ask for Pamomoan Beach as a named landing on Caub and agree where the crew will pick you up after your stop.', 'Makipagkita sa bangka sa Del Carmen. Banggitin ang Pamomoan Beach sa Caub at pagkasunduan kung saan kayo susunduin pagkatapos ng paghinto.'],
  "alegria-beach": ["Ask your driver for Alegria in Santa Monica. Ask locally which access leads to the beach.", "Sabihin sa drayber na Alegria sa Santa Monica ang pupuntahan. Itanong sa lugar kung aling daan ang patungo sa dalampasigan."],
  "tayangban-cave": ["Travel by road to Pilar and begin at the Tayangban visitor entrance. Ask about guide availability and water level before joining.", "Bumiyahe sa Pilar at magsimula sa pasukan ng Tayangban. Itanong kung may gabay at gaano kataas ang tubig bago sumali."],
  "somyot-cave": ["Go to Burgos and ask how to meet a guide for Somyot and which approach is open that day.", "Pumunta sa Burgos at itanong kung saan makikipagkita sa gabay sa Somyot at aling pasukan ang bukas."],
  "poneas-lake": ["From San Benito town, arrange a boat and ask where the uphill walk starts. Allow time for the descent before your return pickup.", "Mula sa bayan ng San Benito, mag-ayos ng bangka at itanong kung saan nagsisimula ang paakyat na lakad. Maglaan ng oras sa pagbaba bago ang sundo."],
  'taktak-falls': ["Travel by road to Santa Monica and ask locally for the signed waterfall approach and its current access.", "Bumiyahe sa kalsada patungong Santa Monica at itanong ang daang may karatula sa talon at kung bukas ito."],
  'guyam-island': ['Travel from Cloud 9 to the General Luna waterfront, then meet the boat at the spot your operator names.', 'Mula Cloud 9, pumunta sa tabing-dagat ng General Luna at makipagkita sa sakayang ibinigay ng operator.'],
  'sugba-lagoon': ['Travel by road to Del Carmen for the boat to the lagoon in barangay Caub. Use the operator’s meeting point as your first map stop.', 'Bumiyahe sa kalsada patungong Del Carmen para sumakay ng bangka papunta sa lagoon sa barangay Caub. Unahing hanapin ang tagpuan ng operator sa mapa.'],
  magpupungko: ['Take the road to Pilar and ask for the rock-pool entrance by name. Save your pickup point before going onto the rock shelf.', 'Dumaan sa kalsada patungong Pilar at banggitin ang pasukan ng mga pool. Itabi ang sunduan bago pumunta sa batuhang pampang.'],
  'naked-island': ['Arrange a boat from the General Luna waterfront and ask for Pansukian by name.', 'Mag-ayos ng bangka mula sa tabing-dagat ng General Luna at banggitin mismo ang Pansukian.'],
  'daku-island': ['Go from Cloud 9 to the General Luna waterfront for your arranged boat. Ask the crew for the landing and meal stop on Daku.', 'Mula Cloud 9, pumunta sa tabing-dagat ng General Luna para sa napagkasunduang bangka. Itanong ang babaan at hintuan para sa pagkain sa Daku.'],
  'coconut-view-deck': ['Ask your driver for the Dapa roadside viewpoint. Get out at an appropriate pull-off and approach the viewing side on foot.', 'Sabihin sa drayber na tanawan sa tabi ng kalsada sa Dapa ang sadya. Bumaba sa maayos na hintuan at lakarin ang tanawan.'],
  'del-carmen-church': ['Go to Del Carmen town proper and approach the parish forecourt on foot. Use the parish name in the map search.', 'Pumunta sa sentro ng Del Carmen at lakarin ang bakuran ng simbahan. Gamitin ang pangalan ng parokya sa mapa.'],
  'sohoton-cove': ['Arrange the transfer to Bucas Grande with an operator serving Socorro. Use the meeting pin for boarding and the cove pin to identify the destination.', 'Mag-ayos ng biyahe sa Bucas Grande sa operator na nagsisilbi sa Socorro. Gamitin ang pin ng tagpuan para sumakay at ang pin ng look upang matukoy ang destinasyon.'],
  'maasin-river': ['Ask for Maasin River Bridge in Pilar. Use the signed visitor approach and ask staff for the boat landing when booking a ride.', 'Banggitin ang Maasin River Bridge sa Pilar. Sundan ang pasukang may karatula at itanong sa tauhan ang sakayan kung sasakay sa bangka.'],
  'casolian-island': ['Request Casolian or Corregidor in Dapa when arranging the crossing. Ask where the boat leaves and where the hill walk begins.', 'Banggitin ang Casolian o Corregidor sa Dapa kapag nag-aayos ng biyahe. Itanong ang sakayan at simula ng pag-akyat.'],
};

const prices: Record<string, { en: string; fil: string; source: string }> = {
  magpupungko: {
    en: '2026 local guide: ₱50–₱100 admission, with parking charged separately.',
    fil: 'Lokal na gabay noong 2026: ₱50–₱100 sa pagpasok, hiwalay ang paradahan.',
    source: 'https://siargao-chabad.ph/en/things-to-do/magpopongko-rock-pools/',
  },
  'taktak-falls': {
    en: '2026 local guide: ₱50 for admission and ₱20 for parking.',
    fil: 'Lokal na gabay noong 2026: ₱50 sa pagpasok at ₱20 sa paradahan.',
    source: 'https://siargao-chabad.ph/en/things-to-do/tak-tak-falls/',
  },
  'sugba-lagoon': {
    en: '2026 local guide: ₱100 admission and ₱50 environmental fee. It lists a shared-cost boat at about ₱2,150 and kayak rental at ₱300.',
    fil: 'Lokal na gabay noong 2026: ₱100 sa pagpasok at ₱50 na bayaring pangkapaligiran. Nakalista rin ang bangkang may hatian sa gastos sa humigit-kumulang ₱2,150 at upa sa kayak na ₱300.',
    source: 'https://siargao-chabad.ph/en/things-to-do/sugba-lagoon/',
  },
  'tayangban-cave': {
    en: '2026 local guide: about ₱70 admission and ₱100 for the required guide.',
    fil: 'Lokal na gabay noong 2026: humigit-kumulang ₱70 sa pagpasok at ₱100 para sa kailangang gabay.',
    source: 'https://siargao-chabad.ph/en/things-to-do/tayangban-cave/',
  },
};

export function visitorPlan(slug: string) {
  const entry = visits[slug as keyof typeof visits];
  if (!entry) throw new Error('Missing visitor plan for ' + slug);
  const profile = access[entry.kind as keyof typeof access];
  const [en, fil] = roadNotes[slug] ?? [];
  if (!en || !fil) throw new Error('Missing transport for ' + slug);
  const guide = attractionGuide(slug);
  const address = guide.locality.includes('Surigao del Norte') ? guide.locality : guide.locality + ', Surigao del Norte';
  const byLang = (pair: number) => ({ en: profile[pair], fil: profile[pair + 1] });
  const hours = slug === 'sugba-lagoon' ? {
    en: '6:00 am–5:00 pm on the Department of Tourism listing.',
    fil: '6:00 n.u.–5:00 n.h. sa tala ng Kagawaran ng Turismo.',
    source: 'https://www.tourism.gov.ph/explore/sugba-lagoon/',
  } : undefined;
  const observation = observations[slug as keyof typeof observations];
  if (!observation) throw new Error('Missing observation for ' + slug);
  return { ...entry, observation, address, category: byLang(0), approach: byLang(2), timing: byLang(4), reminders: byLang(6), transport: { en, fil }, hours, price: prices[slug] };
}
