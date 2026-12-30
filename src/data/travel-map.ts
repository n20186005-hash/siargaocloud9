export const sources = {
  "parishes": "https://catholink.ph/surigao/",
  "delCarmen": "https://surigaodelnorte.gov.ph/del-carmen/",
  "sugba": "https://etourism.e.gov.ph/places/sugba-lagoon",
  "mangroves": "https://www.ramsar.org/news/philippines-names-its-ninth-tenth-wetlands-international-importance-occasion-10th-asian",
  "islands": "https://tpb.gov.ph/wp-content/uploads/2023/10/Surigao-and-Siargao-Information.pdf",
  "guyam": "https://etourism.e.gov.ph/places/guyam-island",
  "cloud9": "https://etourism.e.gov.ph/places/cloud-9-siargao",
  "bridge": "https://pco.gov.ph/news_releases/major-infrastructure-projects-inaugurated-on-siargao-island/",
  "coconut": "https://www.tpb.gov.ph/wp-content/uploads/2024/07/PHITEX2024-LOT4.pdf",
  "weather": "https://www.pagasa.dost.gov.ph/weather",
  "gale": "https://pagasa.dost.gov.ph/marine/gale-warning"
} as const;

export const routes = [
  {
    "id": "heritage",
    "color": "#8d402c",
    "timings": [
      "3–4 hr",
      "3–4 oras"
    ],
    "title": [
      "Parish towns",
      "Mga bayang parokya"
    ],
    "intro": [
      "Follow three active parishes from General Luna through Dapa to Del Carmen. Start on a weekday morning between services and leave time for the westbound road leg.",
      "Dumaan sa tatlong aktibong parokya mula General Luna, sa Dapa, hanggang Del Carmen. Magsimula sa umaga ng karaniwang araw, sa pagitan ng mga misa, at maglaan ng oras sa biyaheng pakanluran."
    ],
    "plan": [
      "Check the parish schedule if an interior visit matters. Arrange one driver for the corridor and confirm pickup in Del Carmen before leaving General Luna.",
      "Kung nais mong makita ang loob, alamin ang iskedyul ng parokya. Magkasundo sa iisang drayber para sa ruta at tiyakin ang sundo sa Del Carmen bago umalis sa General Luna."
    ],
    "refs": [
      [
        "Diocese directory",
        "Talaan ng diyosesis",
        "parishes"
      ],
      [
        "Provincial guide to Del Carmen",
        "Gabay ng lalawigan sa Del Carmen",
        "delCarmen"
      ]
    ],
    "stops": [
      {
        "name": "Sto. Tomas de Villanueva Parish",
        "slug": "general-luna-parish-church",
        "time": [
          "20–30 min",
          "20–30 minuto"
        ],
        "text": [
          "Start on foot in central General Luna. See the twin towers from the forecourt before the late-morning heat. Check the parish notice for worship hours and ask before entering during preparations.",
          "Magsimula sa paglalakad sa sentro ng General Luna. Tingnan ang dalawang tore mula sa harap bago uminit. Basahin ang paskil ng parokya para sa oras ng misa at magpaalam bago pumasok habang may paghahanda."
        ]
      },
      {
        "name": "Santo Niño Parish, Dapa",
        "slug": "dapa-parish-church",
        "time": [
          "20–30 min",
          "20–30 minuto"
        ],
        "text": [
          "Allow 20–30 minutes by road from General Luna. Use the Santo Niño Street entrance in the late morning. Visit between services and ask the parish about access if the doors are shut.",
          "Maglaan ng 20–30 minuto sa sasakyan mula General Luna. Pumasok sa Santo Niño Street bago magtanghali. Dumalaw sa pagitan ng mga misa at magtanong sa parokya kung sarado ang pinto."
        ]
      },
      {
        "name": "Del Carmen Church",
        "slug": "del-carmen-church",
        "time": [
          "25–40 min",
          "25–40 minuto"
        ],
        "text": [
          "Allow 25–35 minutes by road from Dapa. Make time for the historical marker and the exterior. Ask the parish about access to the interior and let worshippers pass unobstructed.",
          "Maglaan ng 25–35 minuto sa sasakyan mula Dapa. Basahin ang panandang pangkasaysayan at tingnan ang labas ng simbahan. Magtanong sa parokya tungkol sa pagpasok at panatilihing maluwag ang daan ng mga nagsisimba."
        ]
      }
    ]
  },
  {
    "id": "mangroves",
    "color": "#286348",
    "timings": [
      "5–7 hr",
      "5–7 oras"
    ],
    "title": [
      "Mangroves and lagoon",
      "Bakawan at laguna"
    ],
    "intro": [
      "Start on Del Carmen’s town-side boardwalk, then take a tourism-office boat through the mangroves to Sugba and onward to Pamomoan if the landing is open. The total includes the road trip back to General Luna.",
      "Magsimula sa boardwalk sa panig ng kabayanan sa Del Carmen. Sumakay ng bangkang inasikaso ng tanggapan ng turismo sa bakawan patungong Sugba at Pamomoan kung bukas ang daungan. Kasama sa kabuuang oras ang balik sa General Luna."
    ],
    "plan": [
      "Ask the Del Carmen tourism office for the first available departure, maintenance closures, the two named landings and a return time. Ask for separate prices for the boat, registration, landings and rentals. If the office cancels the crossing, keep to open land stops.",
      "Itanong sa tanggapan ng turismo ng Del Carmen ang unang biyaheng may puwesto, pansamantalang pagsasara, dalawang tiyak na daungan at oras ng balik. Ihiwalay sa pagtatanong ang bayad sa bangka, rehistro, pagdaong at renta. Kapag kanselado ang bangka, manatili sa mga bukas na hintuan sa lupa."
    ],
    "refs": [
      [
        "Official Sugba boat and visitor information",
        "Opisyal na gabay sa bangka at pagbisita sa Sugba",
        "sugba"
      ],
      [
        "Del Carmen wetland designation",
        "Pagkilala sa latian ng Del Carmen",
        "mangroves"
      ]
    ],
    "stops": [
      {
        "name": "Numancia Mangrove Boardwalk",
        "slug": "del-carmen-boardwalk",
        "time": [
          "25–40 min",
          "25–40 minuto"
        ],
        "text": [
          "Allow 45–60 minutes by van from General Luna. Walk out and back from the town side in the early morning before your boat slot. Check the entrance notice for open sections and any posted fee.",
          "Maglaan ng 45–60 minuto sa van mula General Luna. Maglakad mula sa kabayanan at bumalik sa parehong pasukan sa umaga bago ang iskedyul ng bangka. Tingnan sa pasukan kung aling bahagi ang bukas at kung may nakapaskil na bayad."
        ]
      },
      {
        "name": "Sugba Lagoon",
        "slug": "sugba-lagoon",
        "time": [
          "60–90 min",
          "60–90 minuto"
        ],
        "text": [
          "Allow 10–20 minutes for the short town transfer and approach to the designated boarding point, plus time to register. The boat through the mangroves takes about 20–35 minutes. Take an early slot and check separate lagoon registration and equipment charges.",
          "Maglaan ng 10–20 minuto sa maikling lipat sa bayan at paglapit sa itinakdang sakayan, bukod sa oras ng rehistro. Mga 20–35 minuto ang bangka sa bakawan. Piliin ang maagang biyahe at alamin ang hiwalay na singil sa rehistro at kagamitan."
        ]
      },
      {
        "name": "Pamomoan Beach",
        "slug": "pamomoan-beach",
        "time": [
          "30–60 min",
          "30–60 minuto"
        ],
        "text": [
          "Budget 15–30 minutes for the onward boat leg as a planning allowance. Confirm the time and open landing with the crew before departure. A late-morning shore walk leaves time for the return. Ask whether landing and any shelter are included.",
          "Maglaan ng 15–30 minuto bilang palugit sa kasunod na sakay. Itanong sa tripulante ang tagal at kung bukas ang daungan bago umalis. Maglakad sa pampang bago magtanghali para may oras sa balik. Alamin kung kasama ang pagdaong at paggamit ng silungan."
        ]
      }
    ]
  },
  {
    "id": "coast",
    "color": "#155783",
    "timings": [
      "5–7 hr",
      "5–7 oras"
    ],
    "title": [
      "Three-island boat loop",
      "Bangka sa tatlong isla"
    ],
    "intro": [
      "Leave the General Luna waterfront for Pansukian, Daku and Guyam. Book around an early departure and let the crew reorder or omit landings for tides, swell or port instructions.",
      "Umalis sa baybayin ng General Luna patungong Pansukian, Daku at Guyam. Pumili ng maagang alis at hayaang baguhin ng tripulante ang ayos o laktawan ang daungan ayon sa tubig, alon o tagubilin sa pantalan."
    ],
    "plan": [
      "Confirm the actual boarding point, boat clearance, life jackets, return time and the complete quote through your operator or the municipal tourism desk. Ask which shore fees, lunch and shelter are separate. Keep a land day in reserve for cancellations.",
      "Tiyakin sa tagapagpatakbo o tanggapan ng turismo ng munisipyo ang eksaktong sakayan, pahintulot sa paglayag, mga life jacket, oras ng balik at kabuuang singil. Itanong kung hiwalay ang bayad sa pampang, pagkain at silungan. Maglaan ng araw na puwedeng ilipat sa rutang panlupa kung kanselado."
    ],
    "refs": [
      [
        "Tourism Promotions Board island guide",
        "Gabay sa mga isla ng Tourism Promotions Board",
        "islands"
      ],
      [
        "Official Guyam visitor information",
        "Opisyal na gabay sa Guyam",
        "guyam"
      ]
    ],
    "stops": [
      {
        "name": "Naked Island (Pansukian)",
        "slug": "naked-island",
        "time": [
          "20–30 min",
          "20–30 minuto"
        ],
        "text": [
          "Meet at the General Luna waterfront. Budget 30–60 minutes for the first crossing, including possible slow approaches. Land early if the sandbar is exposed and the crew approves. Ask whether the landing charge is in your quote and bring sun protection.",
          "Magkita sa baybayin ng General Luna. Maglaan ng 30–60 minuto sa unang tawid, kasama ang posibleng mabagal na paglapit. Dumaong nang maaga kung litaw ang buhangin sa gitna ng dagat at pinayagan ng tripulante. Alamin kung kasama ang bayad sa pagdaong at magdala ng panangga sa araw."
        ]
      },
      {
        "name": "Daku Island",
        "slug": "daku-island",
        "time": [
          "75–120 min",
          "75–120 minuto"
        ],
        "text": [
          "Allow about 15–30 minutes by boat from Pansukian. Use Daku for a shaded lunch break around noon. Prearrange the food if needed and check landing, meal and hut charges individually.",
          "Maglaan ng mga 15–30 minuto sa bangka mula Pansukian. Gawing hintuan sa tanghalian ang Daku sa may lilim. Isaayos nang maaga ang pagkain kung kailangan at isa-isang alamin ang singil sa pagdaong, pagkain at kubo."
        ]
      },
      {
        "name": "Guyam Island",
        "slug": "guyam-island",
        "time": [
          "30–50 min",
          "30–50 minuto"
        ],
        "text": [
          "Budget 15–30 minutes by boat from Daku and a similar allowance back to town. Spend early afternoon on the shore if the landing is open. Confirm island admission and the return pickup before stepping off.",
          "Maglaan ng 15–30 minuto sa bangka mula Daku at halos ganoon din pabalik sa bayan. Magpahinga sa pampang sa unang bahagi ng hapon kung bukas ang daungan. Tiyakin ang bayad sa isla at sundo bago bumaba."
        ]
      }
    ]
  },
  {
    "id": "family",
    "color": "#70408d",
    "timings": [
      "3–4 hr",
      "3–4 oras"
    ],
    "title": [
      "Family shore outing",
      "Baybayin para sa pamilya"
    ],
    "intro": [
      "Take three short outings around General Luna by tricycle or car. Choose waterfront views and snack breaks, with room to turn back early at each stop.",
      "Sumakay ng traysikel o kotse para sa tatlong maiikling hintuan sa paligid ng General Luna. Pumili ng tanawin sa baybayin at pahinga para sa meryenda. Madaling paikliin ang bawat hintuan."
    ],
    "plan": [
      "Arrange drop-offs and pickups, including a safe place off the bridge approach. At Cloud 9, check boardwalk access at the gate. Keep children away from exposed reef, boat lanes and bridge traffic.",
      "Ayusin ang babaan at sundo, kabilang ang ligtas na lugar na malayo sa entrada ng tulay. Sa Cloud 9, tiyakin sa tarangkahan kung bukas ang boardwalk. Ilayo ang mga bata sa nakalitaw na bahura, daanan ng bangka at trapiko sa tulay."
    ],
    "refs": [
      [
        "Official Cloud 9 visitor information",
        "Opisyal na gabay sa Cloud 9",
        "cloud9"
      ],
      [
        "Catangnan bridge project",
        "Proyekto ng tulay sa Catangnan",
        "bridge"
      ]
    ],
    "stops": [
      {
        "name": "Doot Beach",
        "slug": "doot-beach",
        "time": [
          "30–45 min",
          "30–45 minuto"
        ],
        "text": [
          "From General Luna, allow 15–25 minutes by road toward Malinao, plus the short walk from the drop-off. Go in cool daylight. Check marked access and any posted local charge. Turn back if the rocky approach is wet or difficult for your group.",
          "Mula General Luna, maglaan ng 15–25 minuto sa sasakyan patungong Malinao, bukod sa maikling lakad mula sa babaan. Pumunta habang maliwanag at malamig pa. Tingnan ang karatula sa pasukan at anumang bayad. Bumalik kung madulas o mahirap para sa grupo ang mabatong daan."
        ]
      },
      {
        "name": "Cloud 9 Boardwalk",
        "slug": "",
        "time": [
          "45–75 min",
          "45–75 minuto"
        ],
        "text": [
          "Allow 20–35 minutes by road from Doot through town to Catangnan. Watch the surf from the open boardwalk in the morning and take a snack or restroom break nearby. Confirm entry fees and access at the gate.",
          "Maglaan ng 20–35 minuto sa sasakyan mula Doot, sa bayan, hanggang Catangnan. Manood ng alon mula sa bukas na boardwalk sa umaga at magmeryenda o gumamit ng palikuran sa paligid. Tiyakin sa tarangkahan ang bayad at pagpasok."
        ]
      },
      {
        "name": "Catangnan–Cabitoonan Bridge",
        "slug": "sunset-bridge",
        "time": [
          "15–25 min",
          "15–25 minuto"
        ],
        "text": [
          "Allow 5–15 minutes by tricycle to a legal drop-off near the Catangnan approach. Go before the sunset crowd or visit in the late morning. Use the pedestrian side if open and check posted access or parking rules.",
          "Maglaan ng 5–15 minuto sa traysikel hanggang sa pinapayagang babaan malapit sa dulo sa Catangnan. Pumunta bago dumami ang tao sa takipsilim o sa bandang huling bahagi ng umaga. Gamitin ang bukas na lakaran at sundin ang nakapaskil na tuntunin sa pagpasok o paradahan."
        ]
      }
    ]
  },
  {
    "id": "countryside",
    "color": "#785b13",
    "timings": [
      "3–4 hr",
      "3–4 oras"
    ],
    "title": [
      "Coconut country",
      "Kanayunan at mga niyugan"
    ],
    "intro": [
      "Follow the inland highway toward Pilar for a viewpoint, a river and a guided cave stop. Keep the river and cave optional after rain, when local access can change.",
      "Sundan ang pangunahing daan papuntang Pilar para sa tanawan, ilog at kuwebang may gabay. Gawing opsiyonal ang ilog at kuweba pagkalipas ng ulan dahil maaaring magbago ang pahintulot sa pagpasok."
    ],
    "plan": [
      "Go early to beat roadside queues. Ask at Maasin about river access and at Tayangban about water level, the required guide and equipment. If the cave is closed, keep the viewpoint and any open land-side river visit.",
      "Maagang umalis para makaiwas sa pila sa tabing-daan. Magtanong sa Maasin tungkol sa paglapit sa ilog at sa Tayangban tungkol sa lalim ng tubig, kailangang gabay at kagamitan. Kapag sarado ang kuweba, ituloy ang tanawan at ang anumang bukas na bahagi sa pampang ng ilog."
    ],
    "refs": [
      [
        "Tourism Promotions Board land itinerary",
        "Ruta sa lupa ng Tourism Promotions Board",
        "coconut"
      ],
      [
        "PAGASA weather forecast",
        "Taya ng panahon ng PAGASA",
        "weather"
      ]
    ],
    "stops": [
      {
        "name": "Coconut View Deck",
        "source": "coconut",
        "time": [
          "15–25 min",
          "15–25 minuto"
        ],
        "text": [
          "Allow 20–35 minutes by road from General Luna. Pause in the early morning at the signed viewpoint. Pull completely off the road and check posted access or parking charges before stopping.",
          "Maglaan ng 20–35 minuto sa sasakyan mula General Luna. Huminto sa may karatulang tanawan sa umaga. Ganap na lumabas sa linya ng trapiko at tingnan kung may nakapaskil na tuntunin o singil sa paradahan."
        ]
      },
      {
        "name": "Maasin River",
        "slug": "maasin-river",
        "time": [
          "30–60 min",
          "30–60 minuto"
        ],
        "text": [
          "Continue 5–10 minutes by road toward Maasin Bridge. In daylight, ask staff where to view the river from land. If the optional boat is running, ask about access and boat fees separately before boarding.",
          "Magpatuloy nang 5–10 minuto sa sasakyan patungo sa tulay ng Maasin. Habang maliwanag, itanong sa kawani kung saan maaaring tumingin sa ilog mula sa pampang. Kung may bangka, itanong nang hiwalay ang bayad sa pagpasok at pagsakay bago sumakay."
        ]
      },
      {
        "name": "Tayangban Cave Pool",
        "slug": "tayangban-cave",
        "time": [
          "45–75 min",
          "45–75 minuto"
        ],
        "text": [
          "Allow 5–15 minutes by road from Maasin. Go in daylight with a local guide when the site is open. Confirm the guide, equipment and entry charges at the desk. Skip the water route if staff call it off or anyone is uncomfortable wading in deep water.",
          "Maglaan ng 5–15 minuto sa sasakyan mula Maasin. Pumunta habang maliwanag at sumama sa lokal na gabay kung bukas. Tiyakin sa tanggapan ang singil sa gabay, kagamitan at pagpasok. Laktawan ang rutang may tubig kung kinansela ito ng kawani o may kasamang hindi kampante sa malalim na tubig."
        ]
      }
    ]
  }
] as const;

export const copy = {
  "title": [
    "Siargao Travel Map: Five Routes from General Luna",
    "Mapa ng Siargao: Limang Ruta mula General Luna"
  ],
  "description": [
    "Plan five Siargao routes with a map, road and boat timings, and practical tips for fees, tides, and booking from General Luna.",
    "Planuhin ang limang ruta sa Siargao mula General Luna. Tingnan ang mapa, oras ng biyahe, bayad, taas ng tubig at pagsasaayos ng bangka."
  ],
  "intro": [
    "Choose a route by how you want to travel. Stay around General Luna for a short family outing, go inland for coconut country, or set aside most of a day for Del Carmen or the islands. Each route gives you stop times, transfers and what to confirm before setting out.",
    "Pumili ayon sa gusto mong biyahe. Manatili malapit sa General Luna para sa maikling lakad ng pamilya, pumasok sa kanayunan para sa mga niyugan, o maglaan ng malaking bahagi ng araw para sa Del Carmen o mga isla. Nasa bawat ruta ang oras sa hintuan, sakay at mga dapat tiyakin bago umalis."
  ],
  "mapAlt": [
    "Map of southern Siargao. Del Carmen and its lagoon are northwest of General Luna. The three offshore islands are to the south. The numbered legend links to the stops in order.",
    "Mapa ng timog Siargao. Nasa hilagang-kanluran ng General Luna ang Del Carmen at ang laguna nito. Nasa timog ang tatlong isla. Patungo sa sunod-sunod na hintuan ang mga link sa numeradong paliwanag."
  ],
  "mapCaption": [
    "Sketch of southern Siargao. Dashes show the order of stops. Use the individual place guides to find entrances and boarding points.",
    "Guhit ng timog Siargao. Ipinakikita ng putol-putol na linya ang ayos ng mga hintuan. Gamitin ang gabay sa bawat lugar para mahanap ang pasukan at sakayan."
  ],
  "mapLegend": [
    "Route key",
    "Mga ruta sa mapa"
  ],
  "visit": [
    "Suggested time at this stop",
    "Inilaang oras sa hintuan"
  ],
  "confirm": [
    "Before leaving",
    "Bago umalis"
  ],
  "references": [
    "Visitor information",
    "Impormasyon sa bisita"
  ],
  "tipsTitle": [
    "Plan for changing conditions",
    "Maghanda sa pagbabago ng kondisyon"
  ],
  "tips": [
    {
      "heading": [
        "Timing",
        "Oras"
      ],
      "text": [
        "Start in daylight. For a coastal stop, ask the boat crew or site staff which part of the tide works for that landing. Leave slack for registration, transfers and any last-minute change of order.",
        "Magsimula habang maliwanag. Sa pagdaong, itanong sa tripulante o kawani kung anong taas ng tubig ang angkop sa pampang. Maglaan ng palugit para sa rehistro, lipat at biglaang pagbabago ng ayos."
      ]
    },
    {
      "heading": [
        "Rides and cash",
        "Sakay at pera"
      ],
      "text": [
        "Agree on the pickup point and total fare before leaving. Carry small peso notes for posts and landings and save the meetup location and route on your phone before heading out.",
        "Tiyakin ang sunduan at kabuuang pamasahe bago umalis. Magdala ng maliliit na perang papel para sa mga singil sa pasukan o daungan at i-save sa telepono ang tagpuan at ruta bago bumiyahe."
      ]
    },
    {
      "heading": [
        "Weather and closures",
        "Panahon at pagsasara"
      ],
      "text": [
        "Read PAGASA’s forecast and gale warnings, then confirm local access with the crew or visitor desk. Follow closure notices and keep a land route available if the boat is cancelled.",
        "Basahin ang taya at babala sa malakas na hangin ng PAGASA. Tiyakin sa tripulante o tanggapan kung bukas ang pupuntahan. Sundin ang mga abiso sa pagsasara at maghanda ng rutang panlupa kung kanselado ang bangka."
      ]
    }
  ],
  "forecasts": [
    [
      "PAGASA weather forecast",
      "Taya ng panahon ng PAGASA"
    ],
    [
      "PAGASA gale warnings",
      "Mga babala ng PAGASA sa malakas na hangin"
    ]
  ],
  "faqTitle": [
    "Common questions",
    "Mga madalas itanong"
  ],
  "faq": [
    {
      "q": [
        "Which route fits a half-day?",
        "Aling ruta ang kaya sa kalahating araw?"
      ],
      "a": [
        "The family shore outing or coconut country route fits about three to four hours with a driver. Give Del Carmen and the offshore loop most of the day so there is time to check in, board, land and return.",
        "Mga tatlo hanggang apat na oras ang lakad sa baybayin o rutang pa-niyugan kung may drayber. Maglaan ng malaking bahagi ng araw sa Del Carmen at sa tatlong isla para sa rehistro, pagsakay, pagdaong at balik."
      ]
    },
    {
      "q": [
        "Can I do the routes without renting a scooter?",
        "Magagawa ba ang mga ruta nang walang inuupahang motorsiklo?"
      ],
      "a": [
        "Yes. Arrange tricycle pickups for short rides around General Luna and a car or van with a return pickup for the longer road routes. Reserve any boat separately and confirm its boarding point.",
        "Oo. Mag-ayos ng traysikel para sa maiikling sakay sa General Luna at kotse o van na may sundo pabalik para sa mas malayong ruta. Isaayos nang hiwalay ang bangka at tiyakin ang sakayan."
      ]
    },
    {
      "q": [
        "Can I do Sugba and all three islands on the same day?",
        "Puwede bang pagsabayin ang Sugba at ang tatlong isla sa isang araw?"
      ],
      "a": [
        "Set aside separate days. Sugba boats leave from Del Carmen and the island loop leaves from General Luna, with separate check-ins, road transfers and marine conditions.",
        "Maglaan ng magkahiwalay na araw. Sa Del Carmen ang alis ng bangka para sa Sugba at sa General Luna naman ang para sa tatlong isla. Magkaiba ang rehistro, lipat sa kalsada at kondisyon sa dagat."
      ]
    },
    {
      "q": [
        "What works for children when the sea is rough?",
        "Ano ang puwedeng gawin kasama ang mga bata kung maalon?"
      ],
      "a": [
        "Stay on land. Try the parish exteriors and a meal in town, or the boardwalk only if the gate confirms access. Keep off closed or exposed stretches and skip cave and river activities after heavy rain until staff confirm access.",
        "Manatili sa lupa. Tingnan ang labas ng mga simbahan at kumain sa bayan, o maglakad sa boardwalk kung bukas ayon sa kawani sa tarangkahan. Lumayo sa sarado o lantad na bahagi at ipagpaliban ang ilog at kuweba pagkatapos ng malakas na ulan hanggang payagan ng kawani."
      ]
    }
  ]
} as const;
