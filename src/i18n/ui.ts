import type { LangCode } from './config';

type Strings = {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    siteName: string;
    ogImageAlt: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  nav: {
    plan: string;
    gettingThere: string;
    nearby: string;
    services: string;
    seasons: string;
    routes: string;
    tripList: string;
    faq: string;
    openMap: string;
  };
  hero: {
    eyebrow: string;
    deco: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
    imageAlt: string;
    ctaPlan: string;
    ctaReef: string;
  };
  quickFacts: {
    rating: string;
    ratingCount: string;
    ratingNote: string;
    ratingNoteLink: string;
    fee: string;
    feeValue: string;
    feeNote: string;
    location: string;
    locationValue: string;
    locationNote: string;
    hours: string;
    season: string;
    baseline: string;
  };
  theBreak: {
    eyebrow: string;
    title: string;
    desc: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    caption: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    sub: string;
    feeTitle: string;
    feeHeader: string;
    feeDesc: string;
    feeNote: string;
    parkingHeader: string;
    parkingDesc: string;
    timeHeader: string;
    timeDesc: string;
    bringHeader: string;
    bringTags: string[];
  };
  gettingThere: {
    eyebrow: string;
    title: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    mapTitle: string;
  };
  nearby: {
    eyebrow: string;
    title: string;
    sub: string;
    foodLoka: string;
    foodLokaDesc: string;
    foodHawker: string;
    foodHawkerDesc: string;
    foodMasala: string;
    foodMasalaDesc: string;
    foodLabel: string;
    attJacking: string;
    attJackingDesc: string;
    attJackingLabel: string;
    attJackingAlt: string;
    attGuyam: string;
    attGuyamDesc: string;
    attGuyamLabel: string;
    attGuyamAlt: string;
    attMagpupungko: string;
    attMagpupungkoDesc: string;
    attMagpupungkoLabel: string;
    attMagpupungkoAlt: string;
  };
  tripList: {
    eyebrow: string;
    title: string;
    sub: string;
    savedHeader: string;
    savedTitle: string;
    savedLabel: string;
    clear: string;
    remove: string;
    empty: string;
    added: (name: string) => string;
    removed: (name: string) => string;
    cleared: string;
    items: { name: string; meta: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { q: string; a: string }[];
  };
  reefRule: {
    eyebrow: string;
    body: string;
    toTop: string;
  };
  footer: {
    disclaimer: string;
    sourcesLabel: string;
    sourcesBody: string;
    sourcesRatingLine: string;
    reviewSourceNote: string;
    viewAllReviews: string;
    govtTourismLine: string;
    creditsLabel: string;
    creditsBody: string;
  };
  schema: {
    attractionName: string;
    attractionDesc: string;
  };
  weather: {
    eyebrow: string;
    title: string;
    sub: string;
    loading: string;
    error: string;
    feelsLike: string;
    humidity: string;
    wind: string;
    uv: string;
    chanceOfRain: string;
    today: string;
    updated: string;
    forecast: string;
    travelAdvice: string;
    activityTips: string;
    essentials: string;
    riskAlert: string;
    noWarning: string;
    beachRef: string;
    waveHeight: string;
    seaTemp: string;
    tides: string;
    highTide: string;
    lowTide: string;
    tideNote: string;
    adv: {
      rainHigh: string;
      rainLight: string;
      hotTemp: string;
      uvHigh: string;
      tempDiff: string;
      cold: string;
      wind56: string;
      sunny: string;
      cloudy: string;
      actRainIndoor: string;
      actRainOutdoor: string;
      actHotShort: string;
      actSunView: string;
      actSunOutdoor: string;
      actCloudyPhoto: string;
      actBeachWind: string;
      actRainHeavyOutdoor: string;
      actThunderWater: string;
      actFog: string;
      essUmbrella: string;
      essFoldUmbrella: string;
      essRaincoat: string;
      essWater: string;
      essSun: string;
      essSunlight: string;
      essThick: string;
      essHat: string;
      essMask: string;
      riskRainHeavy: string;
      riskThunder: string;
      riskWind7: string;
      riskFog: string;
      surfSmall: string;
      surfOk: string;
      surfBig: string;
      surfCaution: string;
      surfCold: string;
    };
  };
  heritage: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  services: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { title: string; desc: string }[];
  };
  transport: {
    eyebrow: string;
    title: string;
    sub: string;
    groups: { title: string; desc: string; note: string }[];
  };
  seasons: {
    eyebrow: string;
    title: string;
    sub: string;
    method: string;
    cols: string[];
    rows: { factor: string; cells: string[] }[];
  };
  routesByType: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { title: string; tag: string; desc: string; steps: string[] }[];
  };
  routes: {
    eyebrow: string;
    title: string;
    sub: string;
    halfTitle: string;
    halfDesc: string;
    halfSteps: string[];
    fullTitle: string;
    fullDesc: string;
    fullSteps: string[];
  };
  stewardship: {
    eyebrow: string;
    title: string;
    sub: string;
    points: { title: string; desc: string }[];
    cta: string;
  };
};

export const strings: Record<LangCode, Strings> = {
  en: {
    meta: {
      title: 'Cloud 9 Siargao Guide: Boardwalk, Entrance Fee & Surfing',
      description:
        'Explore Cloud 9 Surfing Area in Siargao, Philippines. Plan your boardwalk visit with entrance fee guidance, surf tips, directions, and the best time to go.',
      ogDescription:
        'Cloud 9 Surfing Area in Siargao — the iconic boardwalk, entrance-fee guidance, surf tips and the best time to go.',
      siteName: 'Cloud 9 Siargao Visitor Guide',
      ogImageAlt: 'The right-hand reef break at Cloud 9 Surfing Area in General Luna, Siargao',
    },
    intro: {
      eyebrow: 'Cloud 9 Surfing Area · Siargao Island, Philippines',
      title: 'Cloud 9 Siargao:\nthe wave, the boardwalk, the basics.',
      paragraphs: [
        'Cloud 9 Siargao — listed on maps as the Cloud 9 Surfing Area — is a shallow right-hand reef break and the wooden walkway above it in Barangay Catangnan, General Luna, on Siargao Island in the Philippines. Surfers come for the wave; everybody else comes for sunrise along the planks, the tiered viewing decks and the clearest view of the lineup.',
        'The Cloud 9 boardwalk is a short e-trike ride north-east of General Luna town proper, at the end of Cloud 9 Drive and a brief walk from the parking area. That is why two hours is a useful baseline for sightseeing: time enough to walk out over the reef, watch a few sets and eat nearby — even if you never paddle out.',
      ],
    },
    nav: {
      plan: 'Plan',
      gettingThere: 'Getting there',
      nearby: 'Nearby',
      services: 'Facilities',
      seasons: 'When to visit',
      routes: 'Itineraries',
      tripList: 'Trip list',
      faq: 'FAQ',
      openMap: 'OPEN MAP ↗',
    },
    hero: {
      eyebrow: 'General Luna · Siargao Island',
      deco: 'MEET',
      titleLine1: 'Cloud 9 Siargao',
      titleLine2: 'Surfing Area & Boardwalk',
      sub: 'A wooden boardwalk, a shallow reef and one of the Pacific’s most recognisable right-hand waves — this is Siargao at full volume.',
      imageAlt: 'The right-hand reef break at Cloud 9 Surfing Area in General Luna, Siargao',
      ctaPlan: 'PLAN YOUR STOP',
      ctaReef: 'KNOW THE REEF',
    },
    quickFacts: {
      rating: 'Google Maps rating',
      ratingCount: '3,391 Google reviews',
      ratingNote: 'Rating & review count synced from Google Maps user reviews · Oct 2026 ·',
      ratingNoteLink: 'View all Google Maps reviews',
      fee: 'Entrance fee',
      feeValue: '~₱100',
      feeNote: 'Reference only — confirm at the gate',
      location: 'Location',
      locationValue: 'General Luna',
      locationNote: 'Siargao Island, PH',
      hours: 'Map listing · facilities may vary',
      season: 'Peak surf season',
      baseline: 'Easy sightseeing baseline',
    },
    theBreak: {
      eyebrow: 'The break',
      title: 'Beautiful from shore.\nSerious in the water.',
      desc: 'Cloud 9 is a powerful, hollow right-hander breaking over sharp reef. On solid swell it belongs to advanced surfers. If you are learning, resist the temptation to paddle straight into the famous peak — nearby Jacking Horse is the friendlier place to start with a local instructor.',
      card1Title: 'Mid–high tide',
      card1Desc: 'Generally the more appropriate window for the main reef break.',
      card2Title: 'Sharp reef',
      card2Desc: 'Booties are useful. Low tide exposes shallower sections and adds risk.',
      card3Title: 'Respect the lineup',
      card3Desc: 'Wait your turn, surf within your ability and follow local guidance.',
      caption: 'The boardwalk is as much a sunrise lookout as it is a gateway to the surf.',
    },
    visit: {
      eyebrow: 'Visit notes',
      title: 'Plan around the tide, not a timetable.',
      sub: 'The surf area itself is listed as open around the clock, but staffed facilities, event access and managed-entry arrangements can follow local operating conditions.',
      feeTitle: 'Ticket / fees',
      feeHeader: 'Bring small cash.',
      feeDesc: 'A small entrance or boardwalk fee can apply. Recent visitor guides commonly report about ₱100 per person. Treat that as a planning figure, not a guaranteed tariff, and confirm at the gate.',
      feeNote: 'Board rental and surf-lesson prices vary by shop and instructor.',
      parkingHeader: 'Arrive early when it matters.',
      parkingDesc: 'Parking is available around the managed entrance / Cloud 9 Drive area. Capacity can get tight for sunrise, sunset and major surf days.',
      timeHeader: 'Sunrise + about two hours.',
      timeDesc: 'For atmosphere and photography, sunrise is hard to beat. For surf, read the swell and tide first. Two hours covers an unhurried boardwalk stop; surfers should allow much longer.',
      bringHeader: 'Bring',
      bringTags: ['Reef-safe sunscreen', 'Water', 'Small cash', 'Rashguard', 'Reef booties for surfers', 'Dry bag', 'Helmet if riding'],
    },
    gettingThere: {
      eyebrow: 'Detailed transport',
      title: 'Follow the east coast to the wave.',
      step1Title: 'From Sayak Airport (IAO)',
      step1Desc: 'Take an airport van, arranged transfer or private vehicle toward General Luna / Cloud 9. Official tourism guidance puts the transfer at roughly 30–45 minutes.',
      step2Title: 'From central General Luna',
      step2Desc: 'Follow Tourism Road / the coastal route toward Catangnan and Cloud 9. E-trikes and tricycles are easy for point-to-point travel; scooters give more flexibility if you are confident riding.',
      step3Title: 'From Dapa Port',
      step3Desc: 'Use a tricycle, van or arranged transfer toward General Luna, then continue to Cloud 9. Agree on the fare before departure if it is not clearly posted.',
      step4Title: 'If you rent a scooter',
      step4Desc: 'Wear a helmet, keep left, slow down through villages and be cautious after rain. Avoid riding if you are not comfortable on unfamiliar island roads.',
      mapTitle: 'Google Map showing Cloud 9 Surfing Area, General Luna, Siargao',
    },
    nearby: {
      eyebrow: 'Around Cloud 9',
      title: 'Eat close.\nExplore wider.',
      sub: 'General Luna makes it easy to turn a surf-watching stop into a full day: casual food near the break, a learner-friendly reef nearby, and island or rock-pool trips when you have more time.',
      foodLabel: 'Nearby food',
      foodLoka: 'Loka Siargao',
      foodLokaDesc: 'A relaxed beachfront stop on Cloud 9 Drive for breakfast plates, smoothies, pizza and an easy post-surf reset.',
      foodHawker: 'Siargao Hawker',
      foodHawkerDesc: 'Singaporean and Malay comfort-food flavours near the Jacking Horse / Cloud 9 stretch — a practical casual meal before or after the boardwalk.',
      foodMasala: 'Masala Siargao',
      foodMasalaDesc: 'Modern Indian food in the Cloud 9 area, including plant-based and gluten-conscious choices in a calmer garden setting.',
      attJackingLabel: 'Nearby attraction',
      attJacking: 'Jacking Horse',
      attJackingDesc: 'A nearby, more approachable reef break. For a first surf session, pair it with a local instructor rather than starting at the Cloud 9 main peak.',
      attJackingAlt: 'The wooden Cloud 9 boardwalk along the General Luna coast in Siargao',
      attGuyamLabel: 'Island-hopping',
      attGuyam: 'Guyam Island',
      attGuyamDesc: 'A compact palm-ringed island often combined with the classic island-hopping circuit from General Luna.',
      attGuyamAlt: 'Palm trees and the sandbar beach of Guyam Island, Siargao',
      attMagpupungkoLabel: 'Day-trip extension',
      attMagpupungko: 'Magpupungko',
      attMagpupungkoDesc: 'A northbound Siargao detour known for rock formations and tidal pools. Check local tide and access conditions before making the trip.',
      attMagpupungkoAlt: 'Rock formations and tidal pools at Magpupungko, Siargao',
    },
    tripList: {
      eyebrow: 'Your Siargao list',
      title: 'Build a small day around Cloud 9.',
      sub: 'Tap anything you want to remember. Your list is stored only in this browser on this device using localStorage. Nothing is uploaded or sent to a server.',
      savedHeader: 'On this device',
      savedTitle: 'Saved itinerary',
      savedLabel: 'Saved itinerary',
      clear: 'Clear',
      remove: 'Remove',
      empty: 'Nothing saved yet. Add a stop from the list.',
      added: (name) => `${name} added.`,
      removed: (name) => `${name} removed.`,
      cleared: 'Itinerary cleared.',
      items: [
        { name: 'Sunrise at the Cloud 9 boardwalk', meta: 'Cloud 9 • early morning' },
        { name: 'Watch the main reef break', meta: 'Cloud 9 • mid-to-high tide' },
        { name: 'Beginner session at Jacking Horse', meta: 'Nearby • book a local instructor' },
        { name: 'Eat along Cloud 9 Drive', meta: 'Nearby food • casual stop' },
        { name: 'Add Guyam Island', meta: 'Island-hopping extension' },
        { name: 'Add Magpupungko', meta: 'Northbound day-trip extension' },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Before you go.',
      sub: 'Conditions, access and local fees can change. When surf safety or entry arrangements matter, confirm them locally on the day.',
      items: [
        {
          q: 'Is there an entrance fee at Cloud 9?',
          a: 'Plan for a small managed-area or boardwalk fee. Recent visitor guides commonly report around ₱100 per person, but access rules and fees can change, so confirm at the entrance before you go.',
        },
        {
          q: 'Can beginners surf the main Cloud 9 break?',
          a: 'The main Cloud 9 peak breaks over a sharp, shallow reef and is best left to experienced surfers when it is solid. Beginners are better served by a local instructor and a friendlier nearby break such as Jacking Horse.',
        },
        {
          q: 'What is the best time to visit?',
          a: 'For the classic surf atmosphere, September to November is the peak swell period. For sightseeing, sunrise is especially atmospheric, while mid-to-high tide is generally a better window for watching or surfing the main reef break.',
        },
        {
          q: 'Is parking available?',
          a: 'Parking is available around the managed Cloud 9 entrance and along the access area off Cloud 9 Drive. Space can tighten around sunrise, sunset, weekends, and surf events, so arriving early is the easiest option.',
        },
        {
          q: 'How long should I stay?',
          a: 'About two hours is a useful baseline for the boardwalk, wave watching, photos, and a nearby snack. Allow longer if you are surfing, booking a lesson nearby, or pairing Cloud 9 with Jacking Horse and the Catangnan coast.',
        },
        {
          q: 'Should I bring cash?',
          a: 'Yes. Small cash is useful for local fees, transport, snacks, board rentals, and smaller businesses even though digital payments are increasingly common on Siargao.',
        },
        {
          q: 'Can I visit the Cloud 9 boardwalk without surfing?',
          a: 'Yes. The boardwalk is the main reason non-surfers come: it gives a safe, dry view of the reef, the lineup and sunrise, with cafés and surf shops along Cloud 9 Drive just behind it. Bring small cash for the managed-entry or boardwalk fee, and expect more company around sunrise, sunset and big swell.',
        },
        {
          q: 'How much does a surf lesson or board rental cost at Cloud 9?',
          a: 'Board rental and one-to-one lessons are run by independent shops and instructors around General Luna and the Cloud 9 access road. Prices move with season, board type and how long you keep the board, so treat any figure you find as a starting point, compare two or three shops along Cloud 9 Drive, and agree on the rate and what is included before paying.',
        },
      ],
    },
    reefRule: {
      eyebrow: 'One last reef rule',
      body: 'Leave the coast better than you found it.',
      toTop: 'BACK TO TOP ↑',
    },
    footer: {
      disclaimer:
        'Independent visitor guide for trip planning. This website is not an official website of Cloud 9 Surfing Area, the Municipality of General Luna, or any tourism authority.',
      sourcesLabel: 'Information sources',
      sourcesBody:
        'Visitor guidance is based on the Cloud 9 listing and Philippine tourism guidance. Always re-check tide, surf, fee and access conditions locally.',
      sourcesRatingLine: 'Rating · synced Oct 2026',
      reviewSourceNote:
        'Synced from Google Maps user reviews; sync time Oct 2026. Copyright belongs to the original authors and Google Maps.',
      viewAllReviews: 'View all reviews on Google Maps',
      govtTourismLine: 'Visit the Philippines Department of Tourism for official regional tourism information ↗',
      creditsLabel: 'Photo credits',
      creditsBody:
        'Cloud 9: Spraken eboy2887 · Boardwalk: JupitReyes · Guyam: Michael Angelo Luna · Magpupungko: Wolfgang Hägele. All CC BY-SA 4.0 via Wikimedia Commons. Local copies are unmodified; display crops are applied with CSS.',
    },
    schema: {
      attractionName: 'Cloud 9 Surfing Area',
      attractionDesc:
        'Visitor guide to Cloud 9 Surfing Area in General Luna, Siargao: an iconic Pacific reef break and boardwalk known for world-class surfing, sunrise views and surf culture.',
    },
    weather: {
      eyebrow: 'Local conditions',
      title: 'Cloud 9 weather & forecast',
      sub: 'Live conditions and a multi-day outlook for the Cloud 9 break, drawn from a meteorological model. Use it to plan your session, shade and rain gear.',
      loading: 'Loading current conditions…',
      error: 'Live weather is temporarily unavailable. Please check again shortly.',
      feelsLike: 'Feels like',
      humidity: 'Humidity',
      wind: 'Wind',
      uv: 'UV',
      chanceOfRain: 'Chance of rain',
      today: 'Today',
      updated: 'Updated',
      forecast: '7-day outlook',
      travelAdvice: 'Out & about',
      activityTips: 'What to do',
      essentials: 'Bring with you',
      riskAlert: 'Safety alert',
      noWarning: 'No active weather warnings',
      beachRef: 'Beach conditions',
      waveHeight: 'Wave height',
      seaTemp: 'Sea temperature',
      tides: 'Tides',
      highTide: 'High tide',
      lowTide: 'Low tide',
      tideNote: 'Cloud 9 breaks best around mid to high tide.',
      adv: {
        rainHigh: 'High chance of rain — bring rain gear.',
        rainLight: 'Light rain: pavements can be slippery, watch your step.',
        hotTemp: 'It’s hot — try to avoid the midday sun.',
        uvHigh: 'Strong UV — protect your skin.',
        tempDiff: 'Big day–night temperature swing — bring a light layer.',
        cold: 'Cold temperatures — dress warmly.',
        wind56: 'Breezy — the wind is picking up.',
        sunny: 'Clear skies — great for being outdoors.',
        cloudy: 'Soft, even light — comfortable for a long walk.',
        actRainIndoor: 'Prefer indoor spots; delay outdoor hikes and beach time.',
        actRainOutdoor: 'Open-air activities will be less enjoyable.',
        actHotShort: 'Keep outdoor time short; rest in the shade.',
        actSunView: 'Good for sunrise and sunset views.',
        actSunOutdoor: 'Ideal for outdoor sightseeing.',
        actCloudyPhoto: 'Great light for photos; no harsh sun.',
        actBeachWind: 'Harbour boat trips and some open-air rides may pause in the wind.',
        actRainHeavyOutdoor: 'Not a good day for the outdoors; boat and cable-car rides may stop.',
        actThunderWater: 'Water activities are very likely closed — stay safe on land.',
        actFog: 'Poor visibility — not ideal for sea or hill views.',
        essUmbrella: 'Umbrella / raincoat',
        essFoldUmbrella: 'Foldable umbrella',
        essRaincoat: 'Raincoat (skip the long umbrella — it’s windy)',
        essWater: 'Plenty of drinking water',
        essSun: 'Sunscreen, sunglasses, sun hat',
        essSunlight: 'Don’t forget sun protection',
        essThick: 'Warm jacket and scarf',
        essHat: 'A hat may blow away — avoid loose long skirts',
        essMask: 'Face mask (haze / low visibility)',
        riskRainHeavy: 'Heavy rain — avoid valleys and low-lying areas.',
        riskThunder: 'Thunderstorm risk — no climbing, no swimming, no sheltering under trees.',
        riskWind7: 'Strong wind — stay clear of billboards and coastal rocks.',
        riskFog: 'Dense fog — ferries and flights may be delayed.',
        surfSmall: 'Small, calm waves — good for a swim and beginners.',
        surfOk: 'Moderate waves — good conditions for surfing.',
        surfBig: 'Larger waves — for experienced swimmers/surfers only.',
        surfCaution: 'Very large waves — be cautious entering the water.',
        surfCold: 'The sea is cool — a wetsuit helps.',
      },
    },
    heritage: {
      eyebrow: 'Place & story',
      title: 'The story behind Cloud 9',
      paragraphs: [
        'Cloud 9 is the name given to the famous right-hand reef break off Catangnan, in the municipality of General Luna on Siargao Island. The wave breaks over a living coral reef and is regarded as one of the most consistent and photogenic surf spots in the Philippines.',
        'The name is said to come from the foreign surfers who began paddling out here in the late 1980s and 1990s. The break was so good it reminded them of a "Cloud Nine" chocolate bar — a casual nickname that stuck and eventually became the way the spot is known worldwide.',
        'Siargao is a tectonically raised coral island in Surigao del Norte, part of the Mindanao biogeographic region. The Cloud 9 reef is a fringing reef shaped by swell, wind and tidal currents, with a deep channel running beside the takeoff zone.',
        'Today the coastline is a hub for surf tourism, yet it remains a working fishing and farming community. Understanding that balance — between a world-class wave and a small island community — is part of visiting responsibly.',
      ],
      card1Title: 'How the name stuck',
      card1Desc: 'From a chocolate-bar nickname to a globally recognised surf name — the short, memorable story of how Cloud 9 got its label.',
      card2Title: 'Reef & wave',
      card2Desc: 'A right-hand reef break over living coral, shaped by swell, wind and tide, with a deep channel running beside it.',
      card3Title: 'Island community',
      card3Desc: 'A working fishing and farming community that now shares its coastline with visitors from around the world.',
    },
    services: {
      eyebrow: 'Visitor services',
      title: 'Facilities & amenities nearby',
      sub: 'A practical, category-based overview of what you will find around Cloud 9 and General Luna. We list types, not specific businesses, so you can plan without commercial bias.',
      items: [
        { title: 'Restrooms & showers', desc: 'Public and facility-based toilets and freshwater shower points sit near the boardwalk and main beach access. Keep small change handy where an attendant is present.' },
        { title: 'Parking', desc: 'Roadside and lot parking for motorbikes and cars is available near the break; it fills early on peak swell mornings, so arrive ahead of midday.' },
        { title: 'Food & drink', desc: 'Options range from small local eateries and barbecue spots to cafés and beachfront restaurants — rice meals, fresh seafood and international café fare.' },
        { title: 'Lodging', desc: 'Stays span budget hostels, surf lodges, guesthouses and resorts within a short ride of the break. Book ahead in peak season (Sep–Nov).' },
        { title: 'Convenience & supermarket', desc: 'Sari-sari stores, mini-marts and a larger grocery in General Luna cover snacks, water, sunscreen and basic supplies.' },
        { title: 'Fuel & EV charging', desc: 'Petrol stations serve motorbikes and vehicles; formal EV charging is limited on the island, so plan electric mobility in advance.' },
        { title: 'Board & gear rental', desc: 'Surfboards, rash guards and related gear are rented by the session or day from outlets near the beach.' },
        { title: 'Medical & safety', desc: 'Basic first aid is available locally; the nearest hospital and pharmacy are in the General Luna / Dapa area. Carry personal medication.' },
      ],
    },
    transport: {
      eyebrow: 'Getting here',
      title: 'How to reach Cloud 9',
      sub: 'Cloud 9 sits in Catangnan, General Luna, on Siargao Island. Most visitors fly in, then cover the last leg by road. Below are the common ways in.',
      groups: [
        { title: 'By air → airport → Cloud 9', desc: 'Fly to Siargao (Sayak) Airport. From the terminal, vans and shared transfers run to General Luna and the Cloud 9 area; the drive is roughly 30–45 minutes depending on stops and road conditions.', note: 'Book transfers ahead in peak season; fares are usually per seat or per vehicle.' },
        { title: 'Public transport', desc: 'Multicabs and jeepney-type shared vehicles link the airport, Dapa, General Luna and nearby barangays. They are the low-cost option and run on flexible, demand-based schedules rather than fixed timetables.', note: 'You may need to change vehicles for some routes; allow extra time versus a private ride.' },
        { title: 'Motorcycle taxi & pedicab', desc: 'For short hops, motorcycle taxis (habal-habal) and pedicabs are widely used and easy to find near junctions and the beach road. Agree on the fare before boarding.', note: 'Cheapest for 1–2 people over short distances; wear a helmet where one is offered.' },
        { title: 'Car & scooter rental', desc: 'Scooters and motorcycles are the most flexible way to explore the island; cars with drivers can also be arranged. A valid licence and caution on mixed road surfaces are advised.', note: 'Fuel is available at stations; carry a phone map as signage is limited.' },
        { title: 'Boat trips to nearby islands', desc: 'Island-hopping boats to Guyam, Daku and Naked Islands, and to Sohoton, usually leave from General Luna or neighbouring jump-off points. Operators cluster near the tourism areas.', note: 'Trips are weather-dependent; mornings typically bring calmer seas.' },
      ],
    },
    seasons: {
      eyebrow: 'When to visit',
      title: 'Quarterly visiting strategy',
      sub: 'A seasonal planning view for Cloud 9’s tropical maritime climate. These are typical ranges, not guarantees — always check live conditions, swells and tides before you travel.',
      method: 'Typical seasonal patterns for Siargao; a general travel-climate guide, not an official statistical record.',
      cols: ['Factor', 'Q1 (Dec–Feb)', 'Q2 (Mar–May)', 'Q3 (Jun–Aug)', 'Q4 (Sep–Nov)'],
      rows: [
        { factor: 'Weather & climate', cells: ['Cooler, breezy trade winds; drier spells', 'Hot, humid, building swell', 'Wettest quarter; afternoon storms', 'Peak surf season; mixed weather'] },
        { factor: 'Swell & surf', cells: ['Consistent, good for intermediate', 'Swell builds; quality improves', 'Variable; storms can close the break', 'Best, most reliable surf of the year'] },
        { factor: 'Water quality', cells: ['Generally good; watch after heavy rain', 'Good; rivers run clearer', 'Watch after storms / heavy rain', 'Good; monitor post-rain runoff'] },
        { factor: 'Wildlife', cells: ['Migratory birds; calm seas', 'Turtle nesting season begins', 'Rich intertidal life; hatching', 'Hatching continues; active reefs'] },
        { factor: 'Our recommendation', cells: ['Great for surfing & escaping cold', 'Warm, good all-round visiting', 'Lush scenery; plan around rain', 'Best for surf; book early'] },
      ],
    },
    routesByType: {
      eyebrow: 'Routes by traveller',
      title: 'Plans for different travel styles',
      sub: 'Three starting points based on who you are travelling with and the pace you want.',
      items: [
        { title: 'Families with kids', tag: 'Relaxed · shallow & safe', desc: 'Boardwalk stroll, beach time at the gently sloping section, an easy meal at a family café, and a short scooter or multicab hop to a nearby viewpoint. Keep sessions short and shaded.', steps: ['Morning boardwalk walk', 'Beach & shallow swim', 'Family café lunch', 'Easy viewpoint stop'] },
        { title: 'Photographers & nature', tag: 'Golden hour · slow', desc: 'Arrive for sunrise over the reef, shoot the break from the boardwalk and viewpoint, take a calm morning boat trip to nearby islands, then return for sunset.', steps: ['Sunrise at the break', 'Boardwalk & viewpoint', 'Morning island boat trip', 'Sunset return'] },
        { title: 'Low-effort & accessible', tag: 'Flat · minimal walking', desc: 'Stay close to the boardwalk and beachfront, use a motorbike taxi or pedicab for short moves, and choose seated viewpoints over long treks. Rest often in shade.', steps: ['Boardwalk viewpoint', 'Shaded beachfront rest', 'Short pedicab hops', 'Easy café breaks'] },
      ],
    },
    routes: {
      eyebrow: 'Suggested itineraries',
      title: 'Half-day & full-day plans',
      sub: 'Two balanced templates you can adapt. Times are suggestions, not fixed schedules.',
      halfTitle: 'Half-day (≈4h)',
      halfDesc: 'Best if you have limited time or want a single focused visit.',
      halfSteps: ['Arrive mid-morning', 'Walk the boardwalk & viewpoint', 'Beach time / surf watch', 'Lunch at a beachfront spot', 'Quick island or sunset stop'],
      fullTitle: 'Full-day (≈8h)',
      fullDesc: 'A fuller experience combining the break, food, a nearby island and a sunset.',
      fullSteps: ['Early start & sunrise', 'Boardwalk, reef & viewpoint', 'Late-morning surf session or swim', 'Local lunch', 'Afternoon island-hopping trip', 'Sunset & dinner by the beach'],
    },
    stewardship: {
      eyebrow: 'Science & responsibility',
      title: 'Understanding & protecting the reef',
      sub: 'Cloud 9 is a living fringing reef, not just a surf spot. A little knowledge helps you enjoy it while keeping it healthy.',
      points: [
        { title: 'A living reef', desc: 'The break sits on coral built over centuries by swell and tide. Live coral is fragile — never stand on or kick it, and keep fins away from the bottom.' },
        { title: 'Sun & sea sense', desc: 'Use reef-safe sunscreen and shade. The tropical sun is strong year-round; hydration and a hat go a long way.' },
        { title: 'Waste & waterways', desc: 'Take all rubbish with you and avoid single-use plastics. What enters a storm drain reaches the reef.' },
        { title: 'Respect the community', desc: 'You are a guest in a working fishing village. Support local, ask before photographing people, and keep noise down near homes.' },
        { title: 'Safe in the surf', desc: 'Know your ability, watch for the channel and other surfers, and follow local guidance on conditions and closures.' },
      ],
      cta: 'Small choices — reef-safe sunscreen, not standing on coral, taking your trash — keep Cloud 9 world-class for the next visitor.',
    },
  },
  fil: {
    meta: {
      title: 'Cloud 9 Siargao: Gabay sa Boardwalk, Bayad at Surfing',
      description:
        'Tuklasin ang Cloud 9 Surfing Area sa Siargao, Pilipinas. Iplano ang iyong boardwalk visit kasama ang gabay sa bayad, surf tips, direksyon, at pinakamagandang oras para pumunta.',
      ogDescription:
        'Ang Cloud 9 Surfing Area sa Siargao — ang tanyag na boardwalk, gabay sa bayad, surf tips at pinakamagandang oras para bumisita.',
      siteName: 'Cloud 9 Siargao Visitor Guide',
      ogImageAlt: 'Ang right-hand reef break sa Cloud 9 Surfing Area sa General Luna, Siargao',
    },
    intro: {
      eyebrow: 'Cloud 9 Surfing Area · Isla ng Siargao, Pilipinas',
      title: 'Cloud 9 Siargao:\nang alon, ang boardwalk, ang mga batayan.',
      paragraphs: [
        'Ang Cloud 9 Siargao — nakapangalan sa mapa bilang Cloud 9 Surfing Area — ay isang mababaw na right-hand reef break at ang kahoy na walkway sa ibabaw nito sa Barangay Catangnan, General Luna, sa Isla ng Siargao sa Pilipinas. Pumupunta ang mga surfer para sa alon; ang iba ay para sa pagsikat ng araw sa boardwalk, mga viewing deck at pinakamalinis na tanaw sa lineup.',
        'Ang Cloud 9 boardwalk ay maikling e-trike ride hilagang-silangan mula sa sentro ng General Luna, sa dulo ng Cloud 9 Drive at ilang sandaling lakad mula sa paradahan. Kaya kapaki-pakinabang ang dalawang oras bilang batayan sa paglilibot: sapat para maglakad sa ibabaw ng bahura, manood ng ilang set at kumain sa malapit — kahit hindi ka lumangoy.',
      ],
    },
    nav: {
      plan: 'Plano',
      gettingThere: 'Pagpunta roon',
      nearby: 'Malapit sa paligid',
      services: 'Mga pasilidad',
      seasons: 'Kailan bumisita',
      routes: 'Mga itinerary',
      tripList: 'Listahan ng biyahe',
      faq: 'FAQ',
      openMap: 'BUKAS NA MAPA ↗',
    },
    hero: {
      eyebrow: 'General Luna · Isla ng Siargao',
      deco: 'KILALANIN',
      titleLine1: 'Cloud 9 Siargao',
      titleLine2: 'Surfing at Boardwalk',
      sub: 'Isang kahoy na boardwalk, mababaw na bahura, at isa sa pinakakilalang right-hand wave ng Pasipiko — ganito ang Siargao sa pinakamasigla nitong anyo.',
      imageAlt: 'Ang right-hand reef break sa Cloud 9 Surfing Area sa General Luna, Siargao',
      ctaPlan: 'IHANDA ANG IYONG PAGBISITA',
      ctaReef: 'ALAMIN ANG BAHURA',
    },
    quickFacts: {
      rating: 'Rating ng Google Maps',
      ratingCount: '3,391 na review sa Google',
      ratingNote: 'Ang rating at bilang ng review ay sinync mula sa mga user review ng Google Maps · Oktubre 2026 ·',
      ratingNoteLink: 'Tingnan ang lahat ng review sa Google Maps',
      fee: 'Bayad sa pasok',
      feeValue: '~₱100',
      feeNote: 'Batayan lamang — kumpirmahin sa tarangkahan',
      location: 'Lokasyon',
      locationValue: 'General Luna',
      locationNote: 'Isla ng Siargao, PH',
      hours: 'Nakatalang oras sa mapa · maaaring magbago ang mga pasilidad',
      season: 'Rurok ng panahon ng surf',
      baseline: 'Batayang oras para sa simpleng paglilibot',
    },
    theBreak: {
      eyebrow: 'Ang alon',
      title: 'Maganda mula sa pampang.\nSeryoso sa tubig.',
      desc: 'Ang Cloud 9 ay isang malakas at mabulaklak na right-hander na humahampas sa matutulis na bahura. Kapag malakas ang alon, ito ay para sa mga bihasang surfer lamang. Kung nagsisimula ka pa lamang, huwag pilitin ang tanyag na peak; ang kalapit na Jacking Horse ang mas angkop na simulan kasama ang isang lokal na tagapagturo.',
      card1Title: 'Katamtaman–mataas na tubig',
      card1Desc: 'Karaniwang mas angkop na oras para sa pangunahing bahura.',
      card2Title: 'Matutulis na bahura',
      card2Desc: 'Nakatutulong ang booties. Ang mababaw na tubig ay naglalantad ng mababaw na bahagi at nagdaragdag ng panganib.',
      card3Title: 'Igalang ang pila sa lineup',
      card3Desc: 'Maghintay ng pagkakataon, lumangoy ayon sa iyong kakayahan at sumunod sa lokal na gabay.',
      caption: 'Ang boardwalk ay pasilidad din para sa pagsilip sa pagsikat ng araw gaya ng pagpasok sa surf.',
    },
    visit: {
      eyebrow: 'Tala sa pagbisita',
      title: 'Maghanda ayon sa tides, hindi sa oras.',
      sub: 'Ang surf area ay nakatalagang bukas buong araw, ngunit ang mga pasilidad na may tauhan, pagpasok sa mga kaganapan at mga regulasyon ay maaaring sumunod sa lokal na takbo ng operasyon.',
      feeTitle: 'Tiket / bayarin',
      feeHeader: 'Magdala ng maliit na halaga.',
      feeDesc: 'Maaaring may maliit na bayad sa pagpasok o paggamit ng boardwalk. Ayon sa mga kamakailang gabay ng bisita, karaniwan ay mga ₱100 bawat tao. Ituring itong batayan lamang at kumpirmahin sa tarangkahan.',
      feeNote: 'Ang presyo ng board rental at aralin sa surf ay nag-iiba ayon sa tindahan at tagapagturo.',
      parkingHeader: 'Pumunta nang maaga kung mahalaga.',
      parkingDesc: 'Mayroong paradahan sa paligid ng pinamamahalaang pasukan / Cloud 9 Drive area. Maaaring maging siksik ang espasyo tuwing pagsikat at paglubog ng araw, pati na rin sa malalaking araw ng surf.',
      timeHeader: 'Pagsikat ng araw + mga dalawang oras.',
      timeDesc: 'Para sa kapaligiran at pagkuha ng larawan, mahirap talunan ang pagsikat ng araw. Para sa surf, suriin muna ang alon at tides. Dalawang oras ang sapat para sa hindi nagmamadaling pagdaan sa boardwalk; ang mga surfer ay dapat maglaan ng mas mahabang oras.',
      bringHeader: 'Dalhin',
      bringTags: ['Reef-safe sunscreen', 'Tubig', 'Maliit na halaga', 'Rashguard', 'Reef booties para sa mga surfer', 'Dry bag', 'Helmet kung magmamaneho'],
    },
    gettingThere: {
      eyebrow: 'Detalyadong transportasyon',
      title: 'Sundin ang silangang baybayin patungo sa alon.',
      step1Title: 'Mula sa Sayak Airport (IAO)',
      step1Desc: 'Sumakay ng airport van, inayos na transfer o sariling sasakyan patungong General Luna / Cloud 9. Ayon sa opisyal na gabay ng turismo, ang paglalakbay ay tumatagal ng mga 30–45 minuto.',
      step2Title: 'Mula sa sentro ng General Luna',
      step2Desc: 'Sundin ang Tourism Road / ang rutang baybayin patungong Catangnan at Cloud 9. Ang mga e-trike at tricycle ay madaling gamitin para sa point-to-point na paglalakbay; ang mga scooter ay mas may kakayahang umangkop kung bihasa ka sa pagmamaneho.',
      step3Title: 'Mula sa Dapa Port',
      step3Desc: 'Gumamit ng tricycle, van o inayos na transfer patungong General Luna, pagkatapos ay magpatuloy patungong Cloud 9. Magkasundo muna sa pamasahe bago umalis kung hindi ito malinaw na nakapaskil.',
      step4Title: 'Kung kukuha ka ng scooter',
      step4Desc: 'Magsuot ng helmet, manatili sa kaliwa, magbagal sa mga baryo at mag-ingat pagkatapos ng ulan. Huwag magmaneho kung hindi ka komportable sa hindi pamilyar na kalsada ng isla.',
      mapTitle: 'Google Map na nagpapakita ng Cloud 9 Surfing Area, General Luna, Siargao',
    },
    nearby: {
      eyebrow: 'Sa paligid ng Cloud 9',
      title: 'Kumain nang malapit.\nMaglibot nang malayo.',
      sub: 'Ginagawang madali ng General Luna ang gawing buong araw ang pagmamasid sa surf: kaswal na pagkain malapit sa break, bahurang angkop para sa mga nagsisimula, at mga biyahe sa isla o rock-pool kung may mas mahabang oras.',
      foodLabel: 'Pagkain sa malapit',
      foodLoka: 'Loka Siargao',
      foodLokaDesc: 'Isang nakaka-relax na beachfront na kainan sa Cloud 9 Drive para sa almusal, smoothies, pizza at simpleng pahinga pagkatapos ng surf.',
      foodHawker: 'Siargao Hawker',
      foodHawkerDesc: 'Mga pagkaing pang-Singaporean at Malay na comfort food malapit sa Jacking Horse / Cloud 9 na bahagi — praktikal na pagkain bago o pagkatapos ng boardwalk.',
      foodMasala: 'Masala Siargao',
      foodMasalaDesc: 'Modernong pagkaing Indian sa Cloud 9 area, kabilang ang mga pagkaing plant-based at gluten-conscious sa mas kalmadong hardin na tagpuan.',
      attJackingLabel: 'Atraksyon sa malapit',
      attJacking: 'Jacking Horse',
      attJackingDesc: 'Isang mas malapit at mas madaling harapin na bahura. Para sa unang beses na pag-surf, samahan ito ng lokal na tagapagturo sa halip na magsimula sa pangunahing peak ng Cloud 9.',
      attJackingAlt: 'Ang kahoy na boardwalk ng Cloud 9 sa baybayin ng General Luna sa Siargao',
      attGuyamLabel: 'Paglilibot sa mga isla',
      attGuyam: 'Isla ng Guyam',
      attGuyamDesc: 'Isang maliit na islang napapalibutan ng mga niyog na madalas isama sa klasikong circuit ng paglilibot sa mga isla mula sa General Luna.',
      attGuyamAlt: 'Mga puno ng niyog at buhangin sa Isla ng Guyam, Siargao',
      attMagpupungkoLabel: 'Karagdagan sa araw-araw na biyahe',
      attMagpupungko: 'Magpupungko',
      attMagpupungkoDesc: 'Isang biyahe pahilaga ng Siargao na kilala sa mga rock formation at tidal pool. Suriin muna ang lokal na tides at mga kondisyon ng pagpasok bago pumunta.',
      attMagpupungkoAlt: 'Mga rock formation at tidal pool sa Magpupungko, Siargao',
    },
    tripList: {
      eyebrow: 'Iyong listahan ng Siargao',
      title: 'Bumuo ng maikling araw sa paligid ng Cloud 9.',
      sub: 'Pindutin ang anumang nais mong tandaan. Ang iyong listahan ay nakaimbak lamang sa browser na ito sa device na ito gamit ang localStorage. Walang anumang ina-upload o ipinapadala sa server.',
      savedHeader: 'Sa device na ito',
      savedTitle: 'Nakalagak na itineraryo',
      savedLabel: 'Nakalagak na itineraryo',
      clear: 'Linisin',
      remove: 'Alisin',
      empty: 'Wala pang nakalagak. Magdagdag ng hinto mula sa listahan.',
      added: (name) => `${name} ay naidagdag na.`,
      removed: (name) => `${name} ay inalis na.`,
      cleared: 'Ang itineraryo ay nilinis na.',
      items: [
        { name: 'Pagsikat ng araw sa Cloud 9 boardwalk', meta: 'Cloud 9 • madaling araw' },
        { name: 'Pagmasdan ang pangunahing bahura', meta: 'Cloud 9 • katamtaman–mataas na tubig' },
        { name: 'Sesyon para sa mga nagsisimula sa Jacking Horse', meta: 'Malapit na lugar • kumuha ng lokal na tagapagturo' },
        { name: 'Kumain sa kahabaan ng Cloud 9 Drive', meta: 'Pagkain sa malapit • kaswal na hinto' },
        { name: 'Isama ang Isla ng Guyam', meta: 'Karagdagan sa paglilibot sa mga isla' },
        { name: 'Isama ang Magpupungko', meta: 'Karagdagan sa biyaheng pahilaga' },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Bago ka umalis.',
      sub: 'Ang mga kondisyon, pagpasok at lokal na bayarin ay maaaring magbago. Kapag mahalaga ang kaligtasan sa pag-surf o mga pagsasaayos ng pagpasok, kumpirmahin ang mga ito sa lokal na lugar sa mismong araw.',
      items: [
        {
          q: 'Mayroon bang bayad sa pagpasok sa Cloud 9?',
          a: 'Maghanda para sa maliit na bayad sa pinamamahalaang lugar o boardwalk. Ayon sa mga kamakailang gabay ng bisita, karaniwan ay mga ₱100 bawat tao, ngunit ang mga tuntunin at bayarin ay maaaring magbago, kaya kumpirmahin sa tarangkahan bago ka pumasok.',
        },
        {
          q: 'Maaari bang mag-surf ang mga nagsisimula sa pangunahing break ng Cloud 9?',
          a: 'Ang pangunahing peak ng Cloud 9 ay humahampas sa matutulis at mababaw na bahura, at pinakamabuti itong iwanan sa mga bihasang surfer kapag malakas ang alon. Ang mga nagsisimula ay mas mainam na kumuha ng lokal na tagapagturo at pumunta sa mas angkop na kalapit na break gaya ng Jacking Horse.',
        },
        {
          q: 'Ano ang pinakamagandang oras para bumisita?',
          a: 'Para sa klasikong kapaligiran ng surf, ang Setyembre hanggang Nobyembre ang rurok ng panahon ng alon. Para sa paglilibot, lalong makulay ang pagsikat ng araw, habang ang katamtaman–mataas na tubig ang karaniwang mas angkop na oras para manood o mag-surf sa pangunahing bahura.',
        },
        {
          q: 'Mayroon bang paradahan?',
          a: 'Mayroong paradahan sa paligid ng pinamamahalaang pasukan ng Cloud 9 at sa kahabaan ng access area mula sa Cloud 9 Drive. Maaaring maging siksik ang espasyo tuwing pagsikat at paglubog ng araw, katapusan ng linggo, at mga kaganapan sa surf, kaya ang pagdating nang maaga ang pinakamadaling paraan.',
        },
        {
          q: 'Gaano katagal dapat manatili?',
          a: 'Ang mga dalawang oras ay kapaki-pakinabang na batayan para sa boardwalk, pagmamasid sa alon, pagkuha ng larawan, at pagkain sa malapit. Maglaan ng mas mahabang oras kung ikaw ay magsu-surf, kukuha ng aralin sa malapit, o pagsasamahin ang Cloud 9, Jacking Horse at baybayin ng Catangnan.',
        },
        {
          q: 'Dapat ba akong magdala ng cash?',
          a: 'Oo. Ang maliit na halaga ay kapaki-pakinabang para sa mga lokal na bayarin, transportasyon, meryenda, board rental, at maliliit na negosyo kahit na lalong karaniwan ang digital na pagbabayad sa Siargao.',
        },
        {
          q: 'Maaari bang bisitahin ang Cloud 9 boardwalk kahit hindi mag-surf?',
          a: 'Oo. Ang boardwalk mismo ang pangunahing dahilan ng pagpunta ng mga hindi surfer: nagbibigay ito ng ligtas at tuyong tanaw sa bahura, sa lineup at sa pagsikat ng araw, na may mga café at surf shop sa kahabaan ng Cloud 9 Drive sa likod nito. Magdala ng maliit na halaga para sa bayad sa pinamamahalaang pasukan o boardwalk, at asahan na mas maraming tao tuwing pagsikat at paglubog ng araw at kapag malakas ang alon.',
        },
        {
          q: 'Magkano ang aralin sa surf o upa ng board sa Cloud 9?',
          a: 'Ang upa ng board at mga one-to-one na aralin ay pinapatakbo ng mga independiyenteng tindahan at tagapagturo sa paligid ng General Luna at sa access road ng Cloud 9. Nag-iiba ang presyo ayon sa panahon, uri ng board at haba ng paggamit, kaya ituring lamang na panimulang batayan ang anumang presyong mabasa ka, ihambing ang dalawa o tatlong tindahan sa Cloud 9 Drive, at pagkasunduan muna ang halaga at kasama nito bago magbayad.',
        },
      ],
    },
    reefRule: {
      eyebrow: 'Isang huling tuntunin sa bahura',
      body: 'Iwanan ang baybayin na mas mabuti kaysa noong dumating ka.',
      toTop: 'BALIK SA TAAS ↑',
    },
    footer: {
      disclaimer:
        'Independiyenteng gabay sa pagbisita para sa pagpaplano ng biyahe. Ang website na ito ay hindi opisyal na website ng Cloud 9 Surfing Area, ng Munisipalidad ng General Luna, o ng anumang awtoridad sa turismo.',
      sourcesLabel: 'Pinagmumulan ng impormasyon',
      sourcesBody:
        'Ang gabay sa pagbisita ay batay sa tala ng Cloud 9 at sa gabay ng turismo ng Pilipinas. Laging muling suriin ang tides, surf, bayarin at mga kondisyon ng pagpasok sa lokal na lugar.',
      sourcesRatingLine: 'Rating · sinync Oktubre 2026',
      reviewSourceNote:
        'Sinync mula sa mga user review ng Google Maps; oras ng sync ay Oktubre 2026. Ang copyright ay sa mga orihinal na may-akda at Google Maps.',
      viewAllReviews: 'Tingnan ang lahat ng review sa Google Maps',
      govtTourismLine: 'Bisitahin ang Department of Tourism ng Pilipinas para sa opisyal na impormasyong pangturismo ↗',
      creditsLabel: 'Pagkilala sa larawan',
      creditsBody:
        'Cloud 9: Spraken eboy2887 · Boardwalk: JupitReyes · Guyam: Michael Angelo Luna · Magpupungko: Wolfgang Hägele. Lahat ay CC BY-SA 4.0 sa pamamagitan ng Wikimedia Commons. Ang mga lokal na kopya ay hindi binago; ang mga crop ng display ay ginagawa sa pamamagitan ng CSS.',
    },
    schema: {
      attractionName: 'Cloud 9 Surfing Area',
      attractionDesc:
        'Gabay sa pagbisita sa Cloud 9 Surfing Area sa General Luna, Siargao: isang tanyag na bahura sa Pasipiko at boardwalk na kilala sa world-class na pag-surf, tanawin ng pagsikat ng araw at kultura ng surf.',
    },
    weather: {
      eyebrow: 'Mga lokal na kondisyon',
      title: 'Panahon at forecast sa Cloud 9',
      sub: 'Live na kondisyon at multi-day na taya para sa Cloud 9 break, mula sa isang meteorological model. Gamitin ito para planuhin ang session, anino at rain gear.',
      loading: 'Kinukuha ang kasalukuyang kondisyon…',
      error: 'Hindi sandaling available ang live na panahon. Subukang muli mamaya.',
      feelsLike: 'Ramaing parang',
      humidity: 'Halumigmig',
      wind: 'Hangin',
      uv: 'UV',
      chanceOfRain: 'Tsansa ng ulan',
      today: 'Ngayon',
      updated: 'Na-update',
      forecast: '7-araw na taya',
      travelAdvice: 'Paglabas',
      activityTips: 'Anong gawin',
      essentials: 'Dalhin mo',
      riskAlert: 'Babala sa kaligtasan',
      noWarning: 'Walang kasalukuyang weather warning',
      beachRef: 'Kondisyon sa beach',
      waveHeight: 'Taas ng alon',
      seaTemp: 'Temperatura ng dagat',
      tides: 'Tides',
      highTide: 'High tide',
      lowTide: 'Low tide',
      tideNote: 'Ang Cloud 9 ay pinakamaganda sa gitnang hanggang mataas na tide.',
      adv: {
        rainHigh: 'Mataas ang tsansa ng ulan — magdala ng pang-ulan.',
        rainLight: 'Mahinang ulan: madulas ang daan, mag-ingat sa paglakad.',
        hotTemp: 'Mainit — iwasan ang tirik na araw nang tanghali.',
        uvHigh: 'Matindi ang UV — protektahan ang balat.',
        tempDiff: 'Malaki ang pagkakaiba ng init sa gabi — magdala ng pananggal lamig.',
        cold: 'Malamig — magdamit nang maigid.',
        wind56: 'Ma hangin — lumalakas ang hangin.',
        sunny: 'Malinaw ang langit — mainam sa labas.',
        cloudy: 'Halong liwanag — komportable para sa mahabang lakad.',
        actRainIndoor: 'Piliin ang mga indoor na lugar; ipagpaliban ang hike at beach.',
        actRainOutdoor: 'Hindi gaanong masaya ang mga open-air na activities.',
        actHotShort: 'Iksi ang oras sa labas; magpahinga sa lilim.',
        actSunView: 'Mainam para sa pagsikat at paglubog ng araw.',
        actSunOutdoor: 'Perpekto para sa outdoor sightseeing.',
        actCloudyPhoto: 'Magandang liwanag para sa litrato; walang masakit na araw.',
        actBeachWind: 'Ang mga boat trip at open-air ride ay maaaring huminto dahil sa hangin.',
        actRainHeavyOutdoor: 'Hindi magandang araw para sa labas; maaaring tumigil ang boat at cable car.',
        actThunderWater: 'Malaki ang tsansang sarado ang water activities — manatili sa lupa.',
        actFog: 'Mababa ang visibility — hindi mainam para sa tanawin ng dagat o bundok.',
        essUmbrella: 'Payong / raincoat',
        essFoldUmbrella: 'Nalalaming payong',
        essRaincoat: 'Raincoat (iwasan ang mahabang payong — maambon)',
        essWater: 'Sapat na tubig inumin',
        essSun: 'Sunscreen, salamin, sumbrero',
        essSunlight: 'Huwag kalimutan ang sun protection',
        essThick: 'Pamigkis at scarf',
        essHat: 'Ang sumbrero ay pwedeng lumipad — iwasan ang maluluwang skirt',
        essMask: 'Face mask (haze / mababang visibility)',
        riskRainHeavy: 'Malakas na ulan — iwasan ang lambak at mababang lugar.',
        riskThunder: 'Panganib ng kulog — huwag umakyat, lumangoy, o humilong sa ilalim ng puno.',
        riskWind7: 'Malakas na hangin — lumayo sa billboard at coastal rocks.',
        riskFog: 'Makapal na hamog — maaaring maantala ang ferry at flight.',
        surfSmall: 'Maliit at kalmadong alon — mainam para sa langoy at baguhan.',
        surfOk: 'Katamtamang alon — magandang kondisyon para sa surfing.',
        surfBig: 'Mas malalaking alon — para lang sa may karanasan.',
        surfCaution: 'Sobrang laking alon — mag-ingat sa pagpasok sa tubig.',
        surfCold: 'Medyo malamig ang dagat — nakakatulong ang wetsuit.',
      },
    },
    heritage: {
      eyebrow: 'Lugar at kuwento',
      title: 'Ang kuwento sa likod ng Cloud 9',
      paragraphs: [
        'Ang Cloud 9 ay ang pangalan ng tanyag na right-hand reef break sa labas ng Catangnan, sa bayan ng General Luna sa Isla ng Siargao. Humahampas ang alon sa isang buhay na bahura at itinuturing na isa sa pinakapantay at pinakamasining na surf spot sa Pilipinas.',
        'Sinabi na ang pangalan ay galing sa mga dayuhang surfer na nagsimulang lumangoy dito noong huling bahagi ng dekada 1980 at 1990. Napakaganda ng break kaya naalala nila ang isang "Cloud Nine" na chocolate bar — isang pabirong palayaw na nanatili at naging kilalang tawag sa spot sa buong mundo.',
        'Ang Siargao ay isang tectonically raised coral island sa Surigao del Norte, bahagi ng Mindanao biogeographic region. Ang bahura ng Cloud 9 ay isang fringing reef na hinubog ng alon, hangin at tidal currents, na may malalim na channel sa tabi ng takeoff zone.',
        'Ngayon, ang baybayin ay isang hub para sa surf tourism, ngunit nananatili itong isang nagtatrabahong komunidad ng mga mangingisda at magsasaka. Ang pag-unawa sa balanseng iyon — sa pagitan ng world-class na alon at maliit na komunidad ng isla — ay bahagi ng pagbisita nang responsable.',
      ],
      card1Title: 'Paano napanatili ang pangalan',
      card1Desc: 'Mula sa pabirong palayaw na chocolate bar hanggang sa globally recognised na pangalang surf — ang maikling, madaling tandaan na kuwento kung paano nakuha ang Cloud 9.',
      card2Title: 'Bahura at alon',
      card2Desc: 'Isang right-hand reef break sa ibabaw ng buhay na coral, hinubog ng alon, hangin at tide, na may malalim na channel sa tabi nito.',
      card3Title: 'Komunidad ng isla',
      card3Desc: 'Isang nagtatrabahong komunidad ng mga mangingisda at magsasaka na ngayo’y nagbabahagi ng baybayin sa mga bisita mula sa buong mundo.',
    },
    services: {
      eyebrow: 'Mga serbisyo para sa bisita',
      title: 'Mga pasilidad at amenity sa malapit',
      sub: 'Isang praktikal, batay sa kategorya na pangkalahatang tanaw sa makikita mo sa paligid ng Cloud 9 at General Luna. Inililista namin ang mga uri, hindi ang mga tiyak na negosyo, upang makapagplano ka nang walang commercial bias.',
      items: [
        { title: 'Mga banyo at shower', desc: 'May mga pampubliko at nasa pasilidad na banyo at freshwater shower point malapit sa boardwalk at pangunahing beach access. Magdala ng maliit na halaga para sa attendant kung mayroon.' },
        { title: 'Paradahan', desc: 'May paradahan sa gilid ng kalsada at lot para sa motor at kotse malapit sa break; napupuno nang maaga tuwing malakas na alon, kaya pumunta nang maaga bago tanghali.' },
        { title: 'Pagkain at inumin', desc: 'Ang mga pagpipilian ay mula sa maliliit na lokal na kainan at barbecue hanggang sa café at beachfront restaurant — rice meals, sariwang seafood at international café fare.' },
        { title: 'Tuluyan', desc: 'Ang mga stay ay mula sa budget hostel, surf lodge, guesthouse at resort na maikling biyahe mula sa break. Mag-book nang maaga sa rurok ng panahon (Sep–Nov).' },
        { title: 'Convenience at supermarket', desc: 'Ang mga sari-sari store, mini-mart at mas malaking grocery sa General Luna ay may snacks, tubig, sunscreen at mga pangunahing supply.' },
        { title: 'Fuel at EV charging', desc: 'Ang mga petrol station ay para sa motor at sasakyan; limitado ang formal na EV charging sa isla, kaya planuhin nang maaga ang electric mobility.' },
        { title: 'Upa ng board at gear', desc: 'Ang surfboard, rash guard at kaugnay na gear ay inuupahan bawat session o araw mula sa mga outlet malapit sa beach.' },
        { title: 'Medikal at kaligtasan', desc: 'May basic first aid sa lokal; ang pinakamalapit na ospital at pharmacy ay nasa General Luna / Dapa area. Magdala ng personal na gamot.' },
      ],
    },
    transport: {
      eyebrow: 'Pagpunta rito',
      title: 'Paano makarating sa Cloud 9',
      sub: 'Ang Cloud 9 ay nasa Catangnan, General Luna, sa Isla ng Siargao. Karamihan ng bisita ay sumasakay ng eroplano, pagkatapos ay naglalakbay sa huling bahagi sa pamamagitan ng kalsada. Narito ang mga karaniwang paraan.',
      groups: [
        { title: 'Sa pamamagitan ng eroplano → airport → Cloud 9', desc: 'Sumakay ng eroplano patungong Siargao (Sayak) Airport. Mula sa terminal, ang mga van at shared transfer ay papunta sa General Luna at Cloud 9 area; ang biyahe ay tumatagal ng mga 30–45 minuto depende sa mga humpahin at kondisyon ng kalsada.', note: 'Mag-book ng transfer nang maaga sa rurok ng panahon; ang pamasahe ay karaniwang bawat upuan o bawat sasakyan.' },
        { title: 'Pampublikong transportasyon', desc: 'Ang mga multicab at jeepney-type na shared vehicle ay nag-uugnay sa airport, Dapa, General Luna at mga kalapit na barangay. Ito ang murang opsyon at tumatakbo ayon sa demand, hindi sa nakatakdeng oras.', note: 'Maaaring kailanganing magpalit ng sasakyan para sa ilang ruta; maglaan ng dagdag na oras kumpara sa pribadong sakay.' },
        { title: 'Motorcycle taxi at pedicab', desc: 'Para sa maikling biyahe, ang motorcycle taxi (habal-habal) at pedicab ay laganap at madaling mahanap malapit sa mga junction at beach road. Magkasundo sa pamasahe bago sumakay.', note: 'Pinakamurang para sa 1–2 tao sa maikling distansya; magsuot ng helmet kung inoffer.' },
        { title: 'Upa ng kotse at scooter', desc: 'Ang scooter at motorcycle ang pinakamalaking kakayahang umangkop sa paglibot sa isla; maaari ding ayusin ang kotse na may driver. Kailangan ng wastong lisensya at ingat sa halo-halong kalsada.', note: 'May fuel sa mga station; magdala ng phone map dahil limitado ang mga signage.' },
        { title: 'Mga biyahe sa bangka patungo sa mga kalapit na isla', desc: 'Ang mga island-hopping boat patungo sa Guyam, Daku at Naked Islands, at patungo sa Sohoton, ay karaniwang umaalis mula sa General Luna o mga kalapit na jump-off point. Ang mga operator ay nasa paligid ng mga tourism area.', note: 'Ang mga biyahe ay depende sa panahon; karaniwang mahinahon ang dagat sa umaga.' },
      ],
    },
    seasons: {
      eyebrow: 'Kailan bumisita',
      title: 'Estratehiya ng pagbisita bawat quarter',
      sub: 'Isang seasonal na pangplano na tanaw para sa tropical maritime climate ng Cloud 9. Ito ay karaniwang saklaw, hindi garantiya — laging suriin ang live na kondisyon, alon at tides bago umalis.',
      method: 'Karaniwang seasonal na pattern para sa Siargao; isang pangkalahatang gabay sa travel-climate, hindi opisyal na estadistika.',
      cols: ['Factor', 'Q1 (Dis–Peb)', 'Q2 (Mar–May)', 'Q3 (Hun–Ago)', 'Q4 (Set–Nob)'],
      rows: [
        { factor: 'Panahon at klima', cells: ['Mas malamig, ma hangin na trade winds; mas tuyo', 'Mainit, maalinsangan, tumataas ang swell', 'Pinakabasang quarter; hapon na bagyo', 'Rurok ng surf season; halo-halong panahon'] },
        { factor: 'Swell at surf', cells: ['Pantay, mabuti para sa intermediate', 'Tumataas ang swell; bumubuti ang kalidad', 'Magkakaiba; pwedeng isara ng bagyo ang break', 'Pinakamaganda, pinakamapagkakatiwalaang surf ng taon'] },
        { factor: 'Kalidad ng tubig', cells: ['Kadalasang mabuti; bantayan pagkatapos ng ulan', 'Mabuti; mas malinaw ang ilog', 'Bantayan pagkatapos ng bagyo / malakas na ulan', 'Mabuti; subaybayan ang runoff pagkatapos ng ulan'] },
        { factor: 'Wildlife', cells: ['Migratory birds; mahinahong dagat', 'Nagsisimula ang turtle nesting season', 'Mayamang intertidal life; pagkapisa', 'Nagpapatuloy ang pagkapisa; aktibong reef'] },
        { factor: 'Aming rekomendasyon', cells: ['Mainam para sa surf at pagtakas sa ginaw', 'Mainit, mabuting all-round na pagbisita', 'Sagana ang tanawin; magplano ayon sa ulan', 'Pinakamainam para sa surf; mag-book nang maaga'] },
      ],
    },
    routesByType: {
      eyebrow: 'Ruta ayon sa biyahero',
      title: 'Mga plano para sa iba’t ibang estilo ng paglalakbay',
      sub: 'Tatlong panimulang punto batay sa kasama mo at ang ritmong nais mo.',
      items: [
        { title: 'Pamilya na may mga bata', tag: 'Relaxed · mababaw at ligtas', desc: 'Paglakad sa boardwalk, oras sa beach sa mababaw na bahagi, madaling kain sa family café, at maikling scooter o multicab hop patungo sa kalapit na viewpoint. Panatilihing maikli at may anino ang mga sesyon.', steps: ['Umaga na lakad sa boardwalk', 'Beach at mababaw na paglangoy', 'Tanghalian sa family café', 'Madaling hinto sa viewpoint'] },
        { title: 'Mga photographer at kalikasan', tag: 'Golden hour · mabagal', desc: 'Dumating para sa pagsikat ng araw sa ibabaw ng bahura, kuhaan ang break mula sa boardwalk at viewpoint, sumakay ng kalmadong bangka sa umaga patungo sa mga kalapit na isla, pagkatapos bumalik para sa sunset.', steps: ['Pagsikat ng araw sa break', 'Boardwalk at viewpoint', 'Umaga na bangka patungo sa isla', 'Bumalik para sa sunset'] },
        { title: 'Mababa ang effort at accessible', tag: 'Flat · kaunting lakad', desc: 'Manatili malapit sa boardwalk at beachfront, gumamit ng motor taxi o pedicab para sa maikling biyahe, at piliin ang nakaupo na viewpoint kaysa mahabang lakaran. Magpahinga nang madalas sa anino.', steps: ['Viewpoint sa boardwalk', 'Pahinga sa beachfront na may anino', 'Maikling pedicab hops', 'Madaling pahinga sa café'] },
      ],
    },
    routes: {
      eyebrow: 'Mga iminungkahing itinerary',
      title: 'Kalahating araw at buong araw na plano',
      sub: 'Dalawang balanseng template na maaari mong iangkop. Ang mga oras ay mungkahi, hindi nakatakdeng iskedyul.',
      halfTitle: 'Kalahating araw (≈4h)',
      halfDesc: 'Pinakamainam kung limitado ang oras o gusto mo ng iisang focused na pagbisita.',
      halfSteps: ['Dumating sa gitna ng umaga', 'Lakarin ang boardwalk at viewpoint', 'Oras sa beach / pagmasid sa surf', 'Tanghalian sa beachfront na lugar', 'Mabilis na island o sunset stop'],
      fullTitle: 'Buong araw (≈8h)',
      fullDesc: 'Isang mas buong karanasan na pinagsasama ang break, pagkain, kalapit na isla at sunset.',
      fullSteps: ['Maagang simula at pagsikat ng araw', 'Boardwalk, reef at viewpoint', 'Late-morning surf session o paglangoy', 'Lokal na tanghalian', 'Hapon na island-hopping trip', 'Sunset at hapunan sa tabi ng beach'],
    },
    stewardship: {
      eyebrow: 'Agham at responsibilidad',
      title: 'Pag-unawa at pagprotekta sa bahura',
      sub: 'Ang Cloud 9 ay isang buhay na fringing reef, hindi lang isang surf spot. Ang kaunting kaalaman ay tumutulong sa iyong maenjoy ito habang pinapanatiling malusog.',
      points: [
        { title: 'Isang buhay na reef', desc: 'Ang break ay nasa coral na hinubog sa loob ng mga siglo ng alon at tide. Ang buhay na coral ay marupok — huwag tumapak o sipain ito, at layuan ang ilalim ng mga palayok.' },
        { title: 'Araw at dagat', desc: 'Gamitin ang reef-safe sunscreen at anino. Matindi ang tropical sun buong taon; ang hydration at sumbrero ay malaking tulong.' },
        { title: 'Basura at tubig', desc: 'Isama ang lahat ng basura at iwasan ang single-use plastics. Ang napunta sa drain ay umaabot sa reef.' },
        { title: 'Igalang ang komunidad', desc: 'Bisita ka sa isang nagtatrabahong fishing village. Suportahan ang lokal, magtanong bago kuhanan ng larawan ang mga tao, at huwag maingay malapit sa mga tahanan.' },
        { title: 'Ligtas sa surf', desc: 'Alamin ang iyong kakayahan, bantayan ang channel at ibang surfer, at sundin ang lokal na gabay sa kondisyon at pagsasara.' },
      ],
      cta: 'Ang maliliit na pagpili — reef-safe sunscreen, huwag tapakan ang coral, pagdala ng sariling basura — ay nagpapanatiling world-class ang Cloud 9 para sa susunod na bisita.',
    },
  },
};
