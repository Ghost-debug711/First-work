import { Memory, JournalEntry, Edition, GuestbookMessage } from './types';

export const MEMORIES_DATA: Memory[] = [
  {
    id: 'mem-001',
    number: '001',
    title: 'The Lagos Frame',
    location: 'Lagos Island',
    country: 'Nigeria',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1200&q=80',
    caption: 'Photography has never been about perfect photographs. It has always been about remembering how something felt.',
    fullStory: [
      'Lagos is a city that never stops moving, but if you look through the heavy concrete windows of its shoreline architectures, you can find moments of absolute stillness.',
      'This series, shot over three weeks along the Atlantic coast, explores the quiet dialogue between brutalist concrete frames and the soft morning light. The concrete absorbs the damp heat, while the ocean breeze carries a persistent mist.',
      'When we capture these structures, we aren\'t just filming walls. We are capturing the containers of human experiences. The shadows grow long, the dust hangs suspended in the golden columns of light, and for a brief second, everything is silent.',
      'To stand in front of this opening is to understand that architecture in the tropics is not about exclusion, but dialogue. The concrete frames the infinite, transforming the wild Atlantic into a quiet, meditative painting.'
    ],
    camera: 'Leica M11-P',
    lens: 'Summilux-M 35mm f/1.4 ASPH',
    filmStock: 'Portra 400 (Pushed 1 Stop)',
    photographer: 'C_OBA'
  },
  {
    id: 'mem-002',
    number: '002',
    title: 'Tonal Textures of the Island',
    location: 'Ikoyi Lagoon',
    country: 'Nigeria',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    caption: 'A study of raw concrete, tropical shadow shapes, and the heavy air of the lagoon at midday.',
    fullStory: [
      'In Ikoyi, the older architectural remnants stand in stark contrast to rapid modern developments. There is a specific stretch of weathered concrete wall that captures the silhouette of nearby palm fronds every afternoon at exactly 3:15 PM.',
      'I returned to this spot for five consecutive days, waiting for the sky to clear just enough to cast a sharp, high-contrast shadow. The resulting image is an exercise in extreme subtraction: only black, warm gray, and the subtle texture of weathered limestone.',
      'What remains is an abstract landscape, a geometric print that feels more like a traditional ink-wash painting than a photographic capture. It exists in the thin line between representational reality and pure geometric form.'
    ],
    camera: 'Hasselblad 503CX',
    lens: 'Carl Zeiss Planar 80mm f/2.8 T*',
    filmStock: 'Ilford HP5 Plus (Medium Format)',
    photographer: 'C_OBA'
  },
  {
    id: 'mem-003',
    number: '003',
    title: 'Silent Conversations',
    location: 'Lekki Coastline',
    country: 'Nigeria',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    caption: 'The meeting point of poured concrete barriers and the endless rhythm of the Atlantic tides.',
    fullStory: [
      'At the edge of the Lekki peninsula, concrete tetrahedrons and sea walls act as both defense and monument. Over the years, the salt spray has eroded their corners, rounding them into organic, bone-like shapes.',
      'This series captures the tension between human-made blockades and the fluid power of the tide. Shot on black and white medium format film, the water is rendered as a milky, eternal fog while the stones stand sharp and indestructible.',
      'It is a reminder of our constant negotiation with nature—rigid structures slowly yielding to soft waves.'
    ],
    camera: 'Mamiya 7 II',
    lens: 'N 43mm f/4.5 L',
    filmStock: 'Kodak Tri-X 400',
    photographer: 'C_OBA'
  },
  {
    id: 'mem-004',
    number: '004',
    title: 'Linen and Limestone',
    location: 'Victoria Island',
    country: 'Nigeria',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    caption: 'The human silhouette as a canvas for texture. The crease of linen mimicking the fissures in concrete.',
    fullStory: [
      'Linen and concrete share a similar physical honesty. Both are organic, imperfect, and age with grace based on their environment.',
      'In this study, the model stands near a limestone pillar in Victoria Island, the midday sun creating an unforgiving, high-contrast shadow that slices across the frame. The focus is placed entirely on the tactile qualities: the coarse weave of the jacket, the rough grain of the stone, and the smooth skin.',
      'By stripping away color, we invite the viewer to run their eyes over the surface, experiencing the photograph through touch.'
    ],
    camera: 'Leica M11-P',
    lens: 'Noctilux-M 50mm f/0.95 ASPH',
    filmStock: 'Digital Monochrome (D-Lux)',
    photographer: 'C_OBA'
  }
];

export const JOURNAL_ENTRIES_DATA: JournalEntry[] = [
  {
    id: 'jou-001',
    date: 'June 12, 2026',
    title: 'The Philosophy of the Perfect Crop',
    subtitle: 'Why digital abundance is the enemy of visual composition.',
    content: [
      'We live in an age of infinite capture. A digital card can hold ten thousand exposures, allowing us to postpone the moment of decision. We fire bursts of twenty frames per second, hoping that statistical probability will deliver a masterpiece.',
      'But a masterpiece is never born of probability. It is born of restraint.',
      'When I shoot with a single-lens reflex medium format camera, I am limited to twelve frames per roll. Each squeeze of the shutter is an economic and artistic commitment. It costs time, money, and emotional focus. This limitation is not a prison; it is a sanctuary.',
      'It forces you to look at the corners. Is there an unwanted shadow? Is the horizon perfectly anchored? Does the line of the wall lead the eye, or does it leak out of the frame? When you crop in-camera, you are making a sacred contract with the scene. You are saying: what is inside this square is all that matters in the world.'
    ],
    readingTime: '4 MIN READ',
    category: 'PHILOSOPHY'
  },
  {
    id: 'jou-002',
    date: 'May 28, 2026',
    title: 'On Archival Papers and the Ink That Stays',
    subtitle: 'Tracing the tactile translation of digital pixels into physical cotton fiber.',
    content: [
      'A photograph is not fully realized until it is printed. On a screen, a photo is a projection of light—transient, variable, and dependent on the calibration of a liquid crystal display. On paper, it becomes an object.',
      'It has weight. It has grain. It responds to the humidity of the room and the quality of the ambient sun. For the C_OBA series, I have spent months testing different paper stocks. We settled on Hahnemühle Photo Rag, a 100% cotton paper with a beautiful matte finish.',
      'When archival carbon pigment ink meets cotton fiber, a chemical marriage occurs. The black ink doesn\'t merely sit on the surface; it is absorbed, creating a rich, velvet-like density that digital displays can never replicate. This is how we ensure that a memory captured in 2024 remains vibrant and clear in 2124.'
    ],
    readingTime: '6 MIN READ',
    category: 'CRAFT'
  },
  {
    id: 'jou-003',
    date: 'April 15, 2026',
    title: 'Chasing the Warm Shadows of Lagos',
    subtitle: 'How light behaves differently in the tropical humidity of the coast.',
    content: [
      'Every city has its own light signature. Paris has a silver, filtered glow. New York is defined by hard, reflective glass canyons. Lagos, however, is covered in a heavy, golden-brown mist.',
      'This atmospheric quality acts as a massive softbox. The moisture in the air refracts the sunlight, creating warm, rich shadows that are filled with amber and deep ochre tones. The sun here is intense, almost violent, but the humidity softens its edges.',
      'To capture this, I had to completely re-learn how to read exposure. Standard light meters assume a clean atmosphere. In Lagos, you must overexpose by half a stop to capture the glowing haze without losing the rich detail in the dark concrete blocks.'
    ],
    readingTime: '5 MIN READ',
    category: 'FIELD NOTES'
  }
];

export const EDITIONS_DATA: Edition[] = [
  {
    id: 'edt-001',
    title: 'C_OBA: Some Stories Stay (Vol. I)',
    type: 'Book',
    price: 120,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    specs: [
      'Limited first printing of 500 numbered copies',
      '144 pages on 170gsm Arctic Volume paper',
      'Embossed linen hardcover with inset cover plate',
      'Printed in Germany using archival lithographic ink',
      'Foreword by curator Yemi Ademola',
      'Dimensions: 240 x 320 mm'
    ],
    limitedEdition: 'First Edition / 500 Copies',
    description: 'A comprehensive monograph of the Lagos shoreline architectural series. This book compiles 48 plates printed with breathtaking depth and tactile precision, accompanied by raw field journals and technical diagrams.',
    stock: 142
  },
  {
    id: 'edt-002',
    title: 'Memory No. 001 (Fine Art Print)',
    type: 'Print',
    price: 280,
    image: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=800&q=80',
    specs: [
      'Printed on archival Hahnemühle Photo Rag 308gsm',
      'Carbon pigment ink with 100+ year color guarantee',
      'Includes signed and numbered Certificate of Authenticity',
      'Available unframed or with solid oak custom museum glass frame',
      'Image size: 400 x 500 mm | Paper size: 500 x 600 mm'
    ],
    limitedEdition: 'Edition of 50, Signed & Numbered',
    description: 'A fine-art print of the iconic cover shot of a figure overlooking the sea from the concrete frame. A stunning display of modern light and brutalist geometry.',
    stock: 18
  },
  {
    id: 'edt-003',
    title: 'Memory No. 002 (Fine Art Print)',
    type: 'Print',
    price: 280,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    specs: [
      'Printed on archival Hahnemühle Photo Rag 308gsm',
      'Carbon pigment ink with 100+ year color guarantee',
      'Includes signed and numbered Certificate of Authenticity',
      'Available unframed or with solid walnut custom museum glass frame',
      'Image size: 400 x 500 mm | Paper size: 500 x 600 mm'
    ],
    limitedEdition: 'Edition of 50, Signed & Numbered',
    description: 'The abstract tropical shadow study from the Ikoyi series. A high-contrast graphic addition to any collection.',
    stock: 24
  }
];

export const INITIAL_GUESTBOOK: GuestbookMessage[] = [
  {
    id: 'gb-001',
    name: 'Sarah Lindqvist',
    city: 'Stockholm',
    note: 'The level of restrain in Memory No. 001 is mesmerizing. Truly captures the weight of concrete against the fluidity of water.',
    timestamp: '2026-07-10T14:30:00Z'
  },
  {
    id: 'gb-002',
    name: 'Tunde Wey',
    city: 'Lagos',
    note: 'An honest look at our shoreline. The mist and dust of Lagos is captured exactly as it feels. A masterpiece.',
    timestamp: '2026-07-08T09:15:00Z'
  },
  {
    id: 'gb-003',
    name: 'Hans-Dieter',
    city: 'Berlin',
    note: 'Received my Vol. I book today. The printing quality on Arctic Volume is outstanding. Absolute precision.',
    timestamp: '2026-07-05T18:45:00Z'
  }
];
