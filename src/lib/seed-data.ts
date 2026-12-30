export const seedDestinations = [
  { name: "Dubai Desert", slug: "dubai-desert", country: "UAE", shortDesc: "Towering red dunes, sunset safaris and luxury desert camps.", description: "Experience the magic of the Arabian desert: dune bashing at golden hour, camel rides across silent sands, falconry, and dinner under a sky full of stars in a traditional Bedouin-style camp.", imageUrl: "/images/dubai-desert.svg", featured: true, sortOrder: 1 },
  { name: "Petra & Wadi Rum", slug: "petra-wadi-rum", country: "Jordan", shortDesc: "The rose-red city and the valley of the moon.", description: "Walk the Siq into ancient Petra, then sleep in a bubble tent in Wadi Rum where Lawrence of Arabia roamed. History, silence and some of the darkest night skies on Earth.", imageUrl: "/images/petra.svg", featured: true, sortOrder: 2 },
  { name: "Marrakech & Sahara", slug: "marrakech-sahara", country: "Morocco", shortDesc: "Medina colours, Atlas passes and Erg Chebbi dunes.", description: "From the spice markets of Marrakech over the High Atlas to the great dunes of Erg Chebbi. Ride camels at sunrise and share mint tea with Berber hosts.", imageUrl: "/images/marrakech.svg", featured: true, sortOrder: 3 },
  { name: "Muscat & Wahiba Sands", slug: "muscat-wahiba", country: "Oman", shortDesc: "Frankincense souqs, wadis and endless golden sands.", description: "Oman is Arabia at its most authentic: whitewashed Muscat, turquoise wadi pools, turtle beaches and the rolling Wahiba Sands.", imageUrl: "/images/oman.svg", featured: false, sortOrder: 4 },
  { name: "Cairo & the Nile", slug: "cairo-nile", country: "Egypt", shortDesc: "Pyramids at dawn and a slow sail down the Nile.", description: "Stand before the last Wonder of the Ancient World, explore the Grand Egyptian Museum, then cruise from Luxor to Aswan past temples older than Rome.", imageUrl: "/images/cairo.svg", featured: false, sortOrder: 5 },
  { name: "AlUla", slug: "alula", country: "Saudi Arabia", shortDesc: "Nabataean tombs carved into desert canyons.", description: "Hegra's monumental tombs, Elephant Rock at sunset and mirrored concert halls in the canyon. Arabia's newest wonder, still blissfully quiet.", imageUrl: "/images/alula.svg", featured: false, sortOrder: 6 },
];

export const seedPackages = [
  { title: "Dubai Desert Safari & Overnight Camp", slug: "dubai-desert-safari", destinationSlug: "dubai-desert", shortDesc: "Sunset dune bashing, camel ride, BBQ dinner and a night under the stars.", description: "Our signature experience. Late-afternoon pickup from your hotel, dune bashing with expert drivers, sandboarding, camel ride, henna and falcon photos, then a BBQ buffet with live entertainment before sleeping in a private desert tent.", price: 189, durationDays: 2, durationNights: 1, inclusions: "Hotel pickup and drop-off\nDune bashing and sandboarding\nCamel ride\nBBQ dinner and breakfast\nPrivate overnight tent\nLive entertainment", imageUrl: "/images/dubai-desert.svg", featured: true, sortOrder: 1 },
  { title: "Petra & Wadi Rum Discovery", slug: "petra-wadi-rum-discovery", destinationSlug: "petra-wadi-rum", shortDesc: "Two wonders in four days with a private guide.", description: "Guided tour of Petra including the Treasury and Monastery, a 4x4 journey through Wadi Rum, and a night in a luxury bubble tent with stargazing.", price: 749, durationDays: 4, durationNights: 3, inclusions: "Private guide in Petra\n4x4 Wadi Rum tour\nBubble tent night\nAll breakfasts, 2 dinners\nEntrance fees\nAirport transfers", imageUrl: "/images/petra.svg", featured: true, sortOrder: 2 },
  { title: "Sahara Nights: Marrakech to Erg Chebbi", slug: "sahara-nights", destinationSlug: "marrakech-sahara", shortDesc: "Atlas mountains, kasbahs and camel trek into the great dunes.", description: "Cross the Tizi n'Tichka pass, visit Ait Benhaddou, then camel-trek into Erg Chebbi for sunset, Berber music and a luxury desert camp.", price: 595, durationDays: 3, durationNights: 2, inclusions: "Private driver/guide\nCamel trek at sunset and sunrise\nLuxury desert camp\nKasbah hotel night\nDinners and breakfasts", imageUrl: "/images/marrakech.svg", featured: true, sortOrder: 3 },
  { title: "Oman Explorer: Muscat, Wadis & Sands", slug: "oman-explorer", destinationSlug: "muscat-wahiba", shortDesc: "Five days of coast, canyon and desert.", description: "Muscat city tour, swim in Wadi Bani Khalid, a night in the Wahiba Sands and a dhow cruise along the Musandam-style fjords of the capital coast.", price: 890, durationDays: 5, durationNights: 4, inclusions: "4x4 with driver/guide\nDesert camp night\nWadi swimming stop\nDhow cruise\nDaily breakfast", imageUrl: "/images/oman.svg", featured: false, sortOrder: 4 },
  { title: "Egypt Highlights & Nile Cruise", slug: "egypt-nile-cruise", destinationSlug: "cairo-nile", shortDesc: "Pyramids, museum and 4 nights sailing the Nile.", description: "Private Egyptologist guide in Cairo and Giza, flight to Luxor, then a 5-star Nile cruise visiting Karnak, Valley of the Kings, Edfu and Philae.", price: 1290, durationDays: 7, durationNights: 6, inclusions: "Private Egyptologist guide\n5-star Nile cruise, full board\nDomestic flights\nEntrance fees\nAll transfers", imageUrl: "/images/cairo.svg", featured: false, sortOrder: 5 },
  { title: "AlUla Heritage Weekend", slug: "alula-heritage-weekend", destinationSlug: "alula", shortDesc: "Hegra tombs, Elephant Rock and canyon viewpoints.", description: "Guided Hegra tour, Dadan and Jabal Ikmah inscriptions, sunset at Elephant Rock and dinner in AlUla Old Town.", price: 460, durationDays: 3, durationNights: 2, inclusions: "Hegra guided tour\nOld Town dinner\n4-star hotel\nAirport transfers\nDaily breakfast", imageUrl: "/images/alula.svg", featured: false, sortOrder: 6 },
];

export const seedGallery = [
  { title: "Sunset over the dunes", imageUrl: "/images/dubai-desert.svg", caption: "Golden hour in the Dubai desert", sortOrder: 1 },
  { title: "The Treasury, Petra", imageUrl: "/images/petra.svg", caption: "Al-Khazneh at first light", sortOrder: 2 },
  { title: "Erg Chebbi", imageUrl: "/images/marrakech.svg", caption: "Camel caravan in Morocco", sortOrder: 3 },
  { title: "Wahiba Sands", imageUrl: "/images/oman.svg", caption: "Oman's sea of sand", sortOrder: 4 },
  { title: "Pyramids of Giza", imageUrl: "/images/cairo.svg", caption: "Dawn at the plateau", sortOrder: 5 },
  { title: "Hegra tombs", imageUrl: "/images/alula.svg", caption: "Nabataean facades in AlUla", sortOrder: 6 },
];

export const seedArticles = [
  { title: "Best Time to Visit the Arabian Desert", slug: "best-time-arabian-desert", excerpt: "October to April brings cool nights, clear skies and perfect dune light. Here is how to plan around the seasons.", content: "The desert rewards those who time it right.\n\nFrom October to April, daytime temperatures sit between 22 and 30 degrees Celsius, nights are cool enough for a campfire, and the light at sunrise and sunset turns the dunes to liquid gold. This is peak season for safaris, camel treks and stargazing.\n\nMay and September are shoulder months: warmer, quieter and often cheaper. June to August is extreme heat; we only run early-morning and evening experiences then.\n\nWhatever month you choose, book sunset slots early — the best camps sell out weeks ahead in winter.", imageUrl: "/images/dubai-desert.svg" },
  { title: "What to Pack for a Desert Safari", slug: "desert-safari-packing", excerpt: "Layers, closed shoes and a scarf: the short list that makes a desert night comfortable.", content: "Pack light, but pack smart.\n\nBring breathable layers: a t-shirt for the afternoon, a warm fleece for after sunset when temperatures drop fast. Closed shoes are essential for hot sand and rocky wadis. A scarf or shemagh protects from sun and blowing sand and makes a great souvenir.\n\nDo not forget sunscreen, sunglasses, a refillable water bottle and a power bank — desert camps are gloriously off-grid. Leave heels, heavy luggage and valuables at the hotel.", imageUrl: "/images/marrakech.svg" },
  { title: "Petra in One Day: A Practical Guide", slug: "petra-one-day-guide", excerpt: "Arrive at opening, walk the Siq in silence, and save the Monastery for the afternoon light.", content: "Petra deserves more than a day, but one well-planned day can still be magical.\n\nEnter at 6am when the gates open. The Siq is empty, the Treasury glows pink, and you will have the Royal Tombs almost to yourself. By mid-morning, continue past the theatre and colonnaded street, then climb the 850 steps to the Monastery for lunch with a view.\n\nWear broken-in walking shoes, carry at least 2 litres of water, and hire a local guide at the entrance — the stories behind the stones are half the experience.", imageUrl: "/images/petra.svg" },
];

export const defaultSettings = {
  siteName: "Golden Dunes Travel",
  tagline: "Travel & Time",
  logoUrl: "/logo.jpg",
  bannerImage: "/images/hero.svg",
  bannerHeading: "Where the Desert Meets the Horizon",
  bannerSubtext: "Handcrafted journeys across golden dunes, ancient cities and hidden oases.",
  homeIntro: "Golden Dunes Travel crafts small-group and private journeys across the deserts of Arabia and North Africa. Every itinerary is built by people who have slept under those stars themselves.",
  aboutText: "Golden Dunes Travel began with a single desert camp and a simple promise: travel slowly, travel honestly, and leave every place better than you found it.\n\nToday we design private and small-group journeys across the UAE, Jordan, Morocco, Oman, Egypt and Saudi Arabia — from one-night safaris to week-long expeditions. We work directly with local guides, family-run camps and drivers we know by name, so your money stays in the communities you visit.",
  contactText: "Tell us where you dream of going and we will reply within one working day. For urgent questions, message us on WhatsApp — a real human answers.",
  email: "hello@goldendunes.travel",
  phone: "+971 50 000 0000",
  whatsapp: "971500000000",
  whatsapp2: null as string | null,
  address: "Dubai, United Arab Emirates",
  alertEmail: null as string | null,
  facebookUrl: null as string | null,
  instagramUrl: null as string | null,
  twitterUrl: null as string | null,
};
