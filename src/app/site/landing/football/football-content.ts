import type { FootballPage, LandingCard } from '../shared/landing-content';

// English-only campaign content, adapted from Ben’s owner-approved November 2026 drafts.
export const FOOTBALL_PRODUCTS: LandingCard[] = [
  {
    id: 'civil-bioflow',
    eyebrow: 'The modular water ecosystem',
    title: 'Faunapoolen BioFlow™ EcoSystem',
    paragraphs: [
      'A fully modular water ecosystem for collecting, cleaning, and conserving a football training facility’s water supply, supporting different methods of reuse.',
      'Across the facility',
      'Plan the overall collection, cleaning, conservation, and reuse approach around the training centre’s water needs.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-bioflow-ecosystem-no-wave.webp',
      alt: 'Illustrative BioFlow ecosystem concept.',
    },
  },
  {
    id: 'civil-rainwater',
    eyebrow: 'Subterranean water storage',
    title: 'Faunapoolen RainWater Harvesting System™',
    paragraphs: [
      'Small black modular boxes stacked underground and enclosed in a liner, fed by collection from facility roofs, car-park runoff, pathways, and grass areas.',
      '5,000 · 10,000 · 25,000 litres',
      'Custom systems are available for water needs exceeding 25,000 litres. Locate storage in relation to collection areas, access, and intended reuse.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/storage.webp',
      alt: 'Black modular rainwater storage during installation beside a training ground.',
    },
  },
  {
    id: 'civil-biobasin',
    eyebrow: 'Mechanical & biological double filtration',
    title: 'Faunapoolen BioBasin™',
    paragraphs: [
      'Circulates and cleanses collected water through mechanical and biological double filtration, with waterfalls, streams, natural stone, and aquatic plants forming the circulating water setting.',
      'Filtration within the landscape',
      'Consider the basin and circulating landscape together, with space for the filtration process and maintenance access.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/biobasin.webp',
      alt: 'A planted gravel filtration bed beside a pond and football pitches.',
    },
  },
  {
    id: 'civil-rainvien',
    eyebrow: 'Rainfall transport & control',
    title: 'Faunapoolen RainVien™ EcoSystem',
    paragraphs: [
      'A network of water flows that moves and controls rainfall, directing it to BioBasin™ units around the facilities.',
      'Across the collection network',
      'Collected water can support irrigation and facility uses, helping reduce demand on municipal systems. The intended uses and network layout are planned for the site.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/rainvien.webp',
      alt: 'A stone rainfall collection channel beside a clubhouse and path.',
    },
  },
  {
    id: 'civil-greendrain',
    eyebrow: 'Collection beneath natural grass',
    title: 'Faunapoolen GreenDrain™ System',
    paragraphs: [
      'A system beneath natural-grass areas that directs soft-surface runoff into a separate RainWater Harvesting System™ for irrigation reuse, within the wider BioFlow™ EcoSystem. Designed to retain the quality of the surface above.',
      'Beneath suitable natural-grass areas',
      'Speak with our team to locate areas of optimal use.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
      alt: 'Illustrative water-collection cross-section beneath sports turf.',
    },
  },
  {
    id: 'civil-rainbasin',
    eyebrow: 'Concealed collection tanks',
    title: 'Faunapoolen RainBasin™',
    paragraphs: [
      'Hidden water tanks that also act as collection points, with permeable surface treatments of grass, sand, or garden mulch.',
      'Within permeable landscape areas',
      'Consider concealed collection points around suitable landscaped areas and their relationship to the wider water network.',
    ],
    items: [],
    image: {
      src: '/assets/images/faunapoolen/landing/football/rainbasin.webp',
      alt: 'A concealed collection tank beneath a permeable garden surface.',
    },
  },
  {
    id: 'product-plunge',
    eyebrow: 'FAUNAPOOLEN NATURAL ECOSYSTEM',
    title: 'Plunge Pool',
    paragraphs: [
      '2 m × 2 m × 1.2 m deep',
      'Single player per pool',
      'A dedicated space for players to pause after training and make time for their recovery routine. Close to the changing rooms, natural water, planting and the sound of flowing water create a setting for quiet reflection away from the demands of the pitch.',
    ],
    items: [
      'Individual BioFalls',
      'Individual BioStream',
      'Natural filtration system',
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-plunge-pool.webp',
      alt: 'Illustrative compact square plunge pool with stone edging, entry steps and a small spillway beside a football changing-room building.',
    },
  },
  {
    id: 'product-relaxation',
    eyebrow: 'FAUNAPOOLEN NATURAL ECOSYSTEM',
    title: 'Relaxation Pool',
    paragraphs: [
      '4 m × 4 m × 1.2 m deep',
      'Up to 4 players',
      'A shared place to slow down after training, spend time with teammates and make room for recovery. Natural water and surrounding planting create a calm setting for conversation and a break from the demands of the pitch.',
    ],
    items: [
      'Individual BioFalls',
      'Individual BioStream',
      'Natural filtration system',
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-relaxation-pool.webp',
      alt: 'Illustrative square relaxation pool with stone edging, entry steps and a small spillway beside changing rooms and a football pitch.',
    },
  },
  {
    id: 'product-recreation',
    eyebrow: 'FAUNAPOOLEN NATURAL ECOSYSTEM',
    title: 'Recreation Pond',
    paragraphs: [
      '10 m × 10 m × 1.8 m deep',
      'Whole-team social setting',
      'Give the team a place to spend time together beyond training. Water, planting and comfortable outdoor spaces make room for relaxed conversation, quiet time and the social connections that matter to player wellbeing.',
    ],
    items: [
      'Individual wetland filtration',
      'BioFalls & BioStreams™',
      'Beach area & intake bays',
      'Sun deck & BBQ area',
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-recreation-pond.webp',
      alt: 'Concept of a landscaped recreation pond with a timber deck beside a football clubhouse, sauna, and training pitches.',
    },
  },
  {
    id: 'product-biostreams',
    eyebrow: 'FAUNAPOOLEN',
    title: 'BioStreams™',
    paragraphs: [
      '2 m · 4 m · 8 m · Custom',
      'Size packages',
      'Bring the sound and movement of water into everyday routes around the training ground. A stream beside a pathway or rest area gives players a reason to pause, spend time outdoors and take a quiet moment between sessions.',
      'Choose from 2 m, 4 m, 8 m, and custom size packages.',
    ],
    items: [
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-sports-stream.webp',
      alt: 'Natural stone BioStream with small cascades and planting beside a football clubhouse and training pitch.',
    },
  },
  {
    id: 'product-fountainscapes',
    eyebrow: 'FAUNAPOOLEN',
    title: 'FountainScapes',
    paragraphs: [
      'Various fountain types',
      'Location-specific selection',
      'Create welcoming places for players to pause and reconnect with teammates. The sound and movement of water bring a natural focal point to gathering spaces, making time away from training part of the daily club environment.',
      'Select the fountain type in relation to its location on the property.',
    ],
    items: [
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/faunapoolen-sports-fountainscape.webp',
      alt: 'Three stone fountain columns in a landscaped water feature beside a football training facility and pitches.',
    },
  },
  {
    id: 'product-reset-garden',
    eyebrow: 'FAUNAPOOLEN',
    title: 'Waterside Reset Garden',
    paragraphs: [
      'Open-air meditation & quiet reflection',
      'Give players a quiet place to step away from the intensity of training. Gentle water bubblers, a pergola and natural planting create an open-air setting for meditation, reflection and time to reset between sessions.',
    ],
    items: [
      'Timber decking, concrete or paving',
      'Timber or steel pergola',
      'Aquascape Ecosystem Garden Pond',
      'Aquascape FountainScape',
      'EPDM fish-friendly liner',
      'Natural stone',
      'Aquatic, marginal and perennial plants',
      'Lighting',
      'One-year seasonal maintenance package',
    ],
    image: {
      src: '/assets/images/faunapoolen/landing/football/waterside-reset-garden-v3.webp',
      alt: 'Illustrative open-air meditation garden with gentle stone bubblers, one enlarged timber pergola and quiet seating beside a white timber football clubhouse with black window and door frames.',
    },
  },
];

export const FOOTBALL_PAGES: FootballPage[] = [
  {
    slug: 'ceos',
    audience: 'CEOs',
    title: 'Build a training-ground legacy your club can be proud of.',
    intro:
      'Lead a club that cares for its water, its landscape, and its players. We design and build rainwater systems, natural pools and waterside gardens for football training grounds.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Concept of a planted natural pond with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your club. Your direction.',
        title: 'Give your club a future your people can believe in.',
        paragraphs: [
          'You want decisions made under your leadership to leave the club stronger. With sporting ambitions, investment demands, and environmental responsibilities competing for attention, your people need a direction they can share.',
          'Make the training ground a visible expression of that direction: water managed with care, space for nature, and dedicated environments for player recovery and mental wellbeing. We help you connect those ambitions in one vision.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities for your club',
        title: 'Make your leadership visible across the grounds.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Lead a club that makes better use of water.',
            paragraphs: [
              'Make responsible water use part of the legacy you build. Explore rainfall collection, storage, and irrigation reuse alongside planted features that give nature a place at your club.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Show your players their wellbeing belongs here.',
            paragraphs: [
              'Give your commitment to players a place in the landscape—with dedicated recovery environments and restorative waterside spaces beyond the pitch.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative waterside reset garden with sheltered seating beside football training pitches.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Bring your people behind one shared ambition.',
            paragraphs: [
              'Unite environmental and player priorities in a training ground your teams can work towards together. Start where it matters most and develop the wider ecosystem in stages.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
              alt: 'Illustrative aerial masterplan bringing football pitches, water infrastructure, natural landscapes and player spaces together.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / BioFlow™ EcoSystem',
        title: 'Give your club’s vision a connected starting point.',
        paragraphs: [
          'Bring rainfall collection, filtration, storage, and reuse into one modular water concept. Consider it alongside dedicated player environments as you shape the training-ground legacy you want to build.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your vision for the club. Our water and landscape expertise.',
        paragraphs: [
          'You bring the ambition and the people who can move it forward. Faunapoolen helps you translate that direction into water, landscape, and player environments your teams can understand and shape together.',
          'We help you connect the bigger vision with practical site needs and delivery stages, so your next decision has a clear place in the future you want for the club.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
          alt: 'Illustrative overview of a coordinated football training-ground ecosystem with pitches, water environments and landscaped spaces.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your club’s next chapter a clear first step.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us the legacy you want to build and the priorities your leadership team needs to bring together.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore how water, biodiversity, and player environments could make that ambition visible at your training ground.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a direction your teams can assess together, with a practical first stage to consider.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / FC Barcelona',
        title: 'Put long-term water needs on the leadership agenda.',
        paragraphs: [
          'Barcelona’s 2024 club announcement describes a reclaimed-water treatment plant for training-ground irrigation. A relevant example of turning water-supply priorities into a strategic infrastructure decision.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Club announcement · FC Barcelona · August 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Explore potential support for your environmental ambitions.',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; funding for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Start shaping the legacy you want to leave.',
  },
  {
    slug: 'finance-directors',
    audience: 'CFOs',
    title: 'Back a better training ground—with a case you can stand behind.',
    intro:
      'Help your club invest in water, nature, and player wellbeing with confidence. We design and build rainwater systems, natural pools and waterside gardens around your site and priorities.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Concept of a planted natural pond with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your investment. Your priorities.',
        title: 'Support the ambition. Keep control of the commitment.',
        paragraphs: [
          'You want to help the club move forward—and be confident you can explain the decision to the board. When capital is contested and costs continue beyond installation, an attractive concept alone is not enough.',
          'Bring clarity to the proposal: what the club wants to achieve, what it would take to deliver and care for it, and what needs evidence. We help you connect environmental and player ambitions with the questions behind a responsible investment.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three investment opportunities to explore',
        title: 'Make a stronger case for the club’s next investment.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Make the water case clear.',
            paragraphs: [
              'Give the board a clear view of what water collection, storage, reuse, and planted filtration could contribute—and the site, cost, and maintenance questions that need answering.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/planning.webp',
              alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Back player wellbeing with a defined commitment.',
            paragraphs: [
              'Support the environments your performance team values while bringing installation, operation, and care into the same discussion. Help the club see the commitment behind the vision.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative waterside reset garden with sheltered seating beside football training pitches.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Move forward at a pace you can justify.',
            paragraphs: [
              'Keep the wider ambition in view while considering individual elements or stages. Align the next commitment with your club’s priorities and the information available.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
              alt: 'Illustrative aerial masterplan bringing football pitches, water infrastructure, natural landscapes and player spaces together.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / RainWater Harvesting System™',
        title: 'Make the scope behind the investment clearer.',
        paragraphs: [
          'Explore modular underground storage for collected rainfall and planned reuse. Start the investment conversation with capacity, site requirements, installation, and ongoing care in view.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-rainwater'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your financial discipline. Our water and landscape expertise.',
        paragraphs: [
          'You bring the financial discipline that turns ambition into a decision the club can defend. Faunapoolen helps you clarify the water, landscape, and player-environment scope with the teams who will use and maintain it.',
          'We help you identify what needs costing and further assessment, so you can build a clearer case. Any projected savings or returns must be supported by project-specific evidence.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
          alt: 'Illustrative overview of a coordinated football training-ground ecosystem with pitches, water environments and landscaped spaces.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Build the clarity behind your next decision.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us what a sound investment needs to demonstrate to you and your board.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore the scope and ongoing commitment with the people responsible for water, grounds, and player environments.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify the cost information and evidence you need to take a proposal through your club’s investment process.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / FC Barcelona',
        title: 'See a water project through an investment lens.',
        paragraphs: [
          'Barcelona’s 2024 announcement describes its investment in reclaimed-water treatment for training-ground irrigation. Use the example to frame questions about purpose, scope, and the commitment behind a proposal.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Club announcement · FC Barcelona · August 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support part of your investment?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Check eligibility, co-financing, and timing before including support in your investment plan. Player facilities do not automatically qualify.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Bring confidence to your next investment conversation.',
  },
  {
    slug: 'facilities-managers',
    audience: 'Facilities Managers',
    title: 'Create a training ground that works as hard as you do.',
    intro:
      'Bring water, nature, and player spaces together in a facility you’re proud to run. We design and build rainwater systems, natural pools and waterside gardens to fit your site and daily operations.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative aerial masterplan of a football training facility with pitches, buildings, water features and landscaped outdoor spaces.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your facility. Your standards.',
        title: 'Make improvements your whole club can feel.',
        paragraphs: [
          'You want a site that is ready for the day—and improvements your team can look after with confidence. New facilities need to fit around training, access, maintenance, and everyone who uses the grounds.',
          'Give the club more from its outdoor spaces: water put to use, landscapes that support nature, and dedicated places for players to recover and reset. We help you connect those ambitions with the practical demands you manage.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities for your facility',
        title: 'Raise the standard across your site.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Make water work better across your facility.',
            paragraphs: [
              'Connect rainfall collection, storage, and reuse with your site’s drainage and landscape needs. Explore a system your team can understand and plan to maintain.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make improvements your team can care for confidently.',
            paragraphs: [
              'Bring maintenance access, existing services, and seasonal care into the design from the start. Shape water and planted spaces around a site your team can look after with confidence.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/maintenance.webp',
              alt: 'Club staff reviewing maintenance access beside a planted pond.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Give players spaces you’re proud to provide.',
            paragraphs: [
              'Bring dedicated recovery environments and quiet waterside spaces into the facility. Consider safe access and ongoing care alongside how players will use them.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative outdoor waterside reset garden with a planted pond, stone water features and sheltered seating beside football training pitches.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / BioFlow™ EcoSystem',
        title: 'Make water management part of a site that works.',
        paragraphs: [
          'Explore a modular approach to collection, filtration, storage, and reuse. Consider how it could fit existing infrastructure, access, and the ongoing care your team will manage.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your standards for the site. Our water and landscape expertise.',
        paragraphs: [
          'You know the buildings, the services, and the daily demands. Faunapoolen brings water and landscape expertise to help you shape improvements that fit the facility you are responsible for.',
          'We help you bring the right site questions into the conversation early: access, maintenance, existing infrastructure, and delivery stages. Your practical knowledge helps shape what moves forward.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/grounds-team-landscaped-drainage.webp',
          alt: 'Illustrative scene of a Grounds Manager and Faunapoolen representative reviewing landscaped drainage beside football training pitches.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Put your next site improvement on a practical footing.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us where you want to improve the facility and what your team needs to keep running smoothly.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore how water, landscape, and player environments could fit your site’s services, access, and maintenance needs.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify what needs closer assessment and a practical next step to discuss with your team and club management.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / Tottenham Hotspur',
        title: 'Make the site ready for demanding weather.',
        paragraphs: [
          'Fineturf’s May 2024 account describes drainage work at Tottenham’s Hotspur Way training centre. A relevant example of addressing a site problem within the demands of a working football facility.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Contractor account · Fineturf · May 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help your next site improvement?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Take pride in what your facility can become.',
  },
  {
    slug: 'grounds-managers',
    audience: 'Grounds Managers',
    title: 'Create grounds you’re proud to put your name to.',
    intro:
      'Make more of the rain that falls on your site. We design and build rainwater collection systems, planted water features and natural pools for your training ground.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Concept of a planted natural pond with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your grounds. Your priorities.',
        title: 'Your work makes the whole training ground better.',
        paragraphs: [
          'You want pitches ready for the next session—and grounds that reflect the care you put into them. New features need to earn their place without getting in the way of the job you already do.',
          'Show what your grounds can become: rainwater put to use, overlooked spaces supporting nature, and waterside places where players can reset. We help you explore how to make it work around daily operations.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities for your training ground',
        title: 'Make your care for the grounds go further.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Capture more rainwater.',
            paragraphs: [
              'Put more of your site’s rainfall to use. Explore suitable surfaces beyond the roof, with collection and storage for irrigation when it is needed.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make underused spaces work harder.',
            paragraphs: [
              'Give overlooked corners a purpose you can point to: managing rainfall, supporting planting and wildlife, and making the grounds a place to be proud of.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-underused-rain-garden.webp',
              alt: 'Concept of a planted rain garden collecting path runoff in a narrow space beside football training pitches.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Create places for players to reset.',
            paragraphs: [
              'Extend your care beyond the pitch. Bring BioStreams and quiet waterside spaces into the grounds so players have somewhere to pause between the demands of training.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative outdoor waterside reset garden with a planted pond, stone water features and sheltered seating beside football training pitches.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / GreenDrain™ System',
        title: 'Put more of your pitch’s rainfall to work.',
        paragraphs: [
          'Explore collection beneath suitable natural-grass areas, directing runoff into separate storage for irrigation reuse. Plan it around the surface quality and maintenance standards you care for.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-greendrain'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your knowledge of the grounds. Our water and landscape expertise.',
        paragraphs: [
          'You know the site, the seasons, and what your team can maintain. Faunapoolen brings water and landscape expertise to help turn that knowledge into improvements you can stand behind.',
          'We help you connect water management, biodiversity, and player spaces in one considered landscape—starting with what matters most to you.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/grounds-team-landscaped-drainage.webp',
          alt: 'Illustrative scene of a Grounds Manager and Faunapoolen representative reviewing landscaped drainage beside football training pitches.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Take the next step towards grounds you’re proud of.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us what you want your grounds to do better—and what your team needs to keep working smoothly.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore with us where rainfall, underused spaces, and player needs could come together on your site.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a practical next step you can discuss with your team and club management.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / Tottenham Hotspur',
        title: 'Keep drainage working when the weather changes.',
        paragraphs: [
          'Fineturf’s May 2024 account describes sand-banding work at Hotspur Way after prolonged rainfall slowed surface drainage. See how a club approached an issue central to your everyday pitch responsibilities.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Contractor account · Fineturf · May 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help move your plans forward?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on your project and location.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Bring your vision for the grounds to life.',
  },
  {
    slug: 'sustainability-leaders',
    audience: 'Heads of Sustainability & ESG Directors',
    title: 'Help your club lead the way in sustainable football.',
    intro:
      'Turn your environmental ambitions into places your club can be proud of. We design and build rainwater systems, planted water landscapes and natural pools for football training grounds.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative aerial masterplan of a football training facility with pitches, buildings, water features and landscaped outdoor spaces.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your ambition. Your opportunity to lead.',
        title: 'Make your leadership visible beyond the strategy.',
        paragraphs: [
          'You want your club to set an example—and your sustainability work to make a difference people can see. That means turning environmental commitments into practical changes, with evidence behind the story you tell.',
          'Pursue a position as a market leader in sustainable football facilities: water used thoughtfully, space given to nature, and player wellbeing built into the landscape. We help you explore the projects that could give that ambition substance.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to turn ambition into action',
        title: 'Give your club something meaningful to lead with.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Turn your water ambitions into action you can demonstrate.',
            paragraphs: [
              'Explore rainfall capture, storage, and irrigation reuse with your grounds and facilities teams. Identify the baseline and monitoring needed to understand what changes on your site.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Give nature a visible place at your club.',
            paragraphs: [
              'Turn suitable underused spaces into planted water-management areas and habitats. Shape the project around local ecology, ongoing care, and the evidence needed to assess its contribution.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-underused-rain-garden.webp',
              alt: 'Concept of a planted rain garden collecting path runoff in a narrow space beside football training pitches.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Connect environmental leadership with care for players.',
            paragraphs: [
              'Show how your environmental vision can make room for people too. Explore dedicated recovery environments and restorative waterside places where players can pause and reconnect.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative outdoor waterside reset garden with a planted pond, stone water features and sheltered seating beside football training pitches.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / RainWater Harvesting System™',
        title: 'Give responsible water use a place at your club.',
        paragraphs: [
          'Explore underground storage that retains collected rainfall for planned reuse. Consider it alongside biodiversity and player spaces, with a baseline and monitoring plan to assess its contribution.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your ambition to lead. Our water and landscape expertise.',
        paragraphs: [
          'You bring the environmental priorities and the ambition to move your club forward. Faunapoolen brings water and landscape expertise to help you turn that direction into projects your colleagues can understand and support.',
          'Together, we can connect water, biodiversity, and player environments in a coordinated concept. Define what success would look like and what needs assessment, so your leadership story rests on the work you take forward.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/grounds-underused-rain-garden.webp',
          alt: 'Illustrative planted rain garden beside football pitches, connecting water management and habitat planting.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your leadership ambition a practical first step.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us where you want the club to lead and which environmental and people priorities you want to bring together.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore the site opportunities with your grounds, facilities, and player-support teams, including what needs a baseline or specialist assessment.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a project or delivery stage to assess further, with clear objectives and a plan for evaluating its contribution.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / FC Barcelona',
        title: 'Turn water ambition into a visible club project.',
        paragraphs: [
          'Barcelona’s 2024 announcement describes reclaimed-water treatment for training-ground irrigation. An example of a club pursuing an alternative water supply as part of its response to water challenges.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Club announcement · FC Barcelona · August 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help turn your environmental ambition into action?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Start shaping the example you want your club to set.',
  },
  {
    slug: 'training-ground-operations',
    audience: 'Training Ground Directors & Operations Managers',
    title: 'Make your training ground a place where every team can thrive.',
    intro:
      'Give your staff a site they can run with confidence and players somewhere to recover and reset. We design and build rainwater systems, natural pools and waterside gardens around the way your training ground works.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative aerial masterplan of a football training facility with pitches, buildings, water features and landscaped outdoor spaces.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your programme. Your people. Your training ground.',
        title: 'Keep the daily programme at the heart of every improvement.',
        paragraphs: [
          'You want every department ready for the day, with pitches, facilities, and people working together. A new project needs to fit the training calendar and the routines your staff depend on.',
          'Create a training ground your teams are proud to work in: rainfall put to use, room for nature, and places where players can step away from the intensity of training. We help you explore improvements around the operation you lead.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities for your daily operation',
        title: 'Bring your people and your outdoor spaces together.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Plan water around the demands of training.',
            paragraphs: [
              'Explore rainfall collection, storage, and irrigation reuse with your grounds and facilities teams. Connect water and biodiversity priorities with the site your daily programme depends on.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Move improvements forward around your programme.',
            paragraphs: [
              'Bring training schedules, access routes, maintenance windows, and team responsibilities into the conversation early. Shape water and landscape projects with the people who will operate them.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/planning.webp',
              alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Make time to reset part of the club environment.',
            paragraphs: [
              'Give players dedicated recovery environments and quiet waterside places between sessions. Work with player-support and facilities staff to consider location, access, use, and care.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative outdoor waterside reset garden with a planted pond, stone water features and sheltered seating beside football training pitches.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / BioFlow™ EcoSystem',
        title: 'Give your teams one connected water concept.',
        paragraphs: [
          'BioFlow™ brings collection, filtration, storage, and reuse into a modular water concept. Explore how its individual elements could fit your operation alongside planned player environments.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your knowledge of the daily operation. Our water and landscape expertise.',
        paragraphs: [
          'You know how the training ground runs and who needs to be involved. Faunapoolen helps you connect that operational knowledge with water, landscape, and player-environment opportunities your departments can shape together.',
          'We help you explore a coordinated concept and potential delivery stages, with access, ongoing care, and daily routines in view. Your team’s practical requirements help define the next step.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your next improvement a place in the programme.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us what you want to improve, the routines that matter, and the departments who need to be involved.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore water, nature, and player environments alongside the training calendar, site access, and staff responsibilities.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify what needs closer assessment and a possible delivery stage to consider with your teams and club management.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / Tottenham Hotspur',
        title: 'See a club address drainage within a renovation window.',
        paragraphs: [
          'Fineturf’s May 2024 account describes sand-banding work at Hotspur Way following drainage problems, carried out within a tight renovation window. A relevant example of coordinating a pitch intervention around a working training ground.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Contractor account · Fineturf · May 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support the environmental part of your plans?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Make your next improvement work for the whole team.',
  },
  {
    slug: 'performance-directors',
    audience: 'Heads of Performance & Performance Directors',
    title: 'Give your players more than a place to train.',
    intro:
      'Create places where your players can step away, connect, and make time for recovery. We design and build natural pools, streams and waterside gardens around your training ground.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Illustrative natural-water setting with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your players. Your care. Beyond the session.',
        title: 'Make your care for the whole player visible.',
        paragraphs: [
          'You want the environment around your programme to reflect the care you put into every player. The time between sessions matters too—yet the training ground may offer few places to step back from the demands of the pitch.',
          'Give your team places for individual recovery routines, relaxed time together, and quiet reflection. We help you explore dedicated player environments alongside responsible water management and biodiversity, shaped with your medical and facilities colleagues.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to care for the whole player',
        title: 'Make room for what happens between sessions.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Give recovery routines a dedicated place.',
            paragraphs: [
              'Explore individual natural-water spaces close to changing rooms, with access and use considered around your team’s routines and appropriate professional guidance.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-plunge-pool.webp',
              alt: 'Illustrative individual natural-water plunge pool at a football training facility.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Give players somewhere to step away.',
            paragraphs: [
              'Create quiet waterside places where players can pause away from the demands of training. Consider them as part of the wider environment you provide for mental wellbeing.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative quiet waterside garden for time away from training.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Make space for connection beyond the pitch.',
            paragraphs: [
              'Bring teammates together in shared outdoor water settings. Give relaxed conversation and time in nature a place in the training ground, alongside the work of your player-support team.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-recreation-pond.webp',
              alt: 'Illustrative recreation pond with shared outdoor seating at a football training ground.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'player-range',
        eyebrow: 'Featured product / Plunge Pool',
        title: 'Give individual recovery routines a space of their own.',
        paragraphs: [
          'A dedicated single-player natural-water pool, considered close to changing rooms and indoor facilities. Explore how it could sit within your players’ routines, with independent filtration and site-specific access and care planning.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['product-plunge'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your understanding of the player. Our water and landscape expertise.',
        paragraphs: [
          'You know your players, your programme, and the colleagues who guide their care. Faunapoolen helps translate your priorities into dedicated water and landscape environments, shaped with medical, welfare, and facilities teams.',
          'Together, we can consider location, access, filtration, and ongoing care alongside how the spaces would be used. Player pools retain their own filtration systems; clinical and performance decisions remain with your qualified staff.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Start with the environment you want your players to have.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us where your players need more room for recovery routines, quiet time, or connection.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore suitable environments with your medical, welfare, and facilities colleagues, alongside water and biodiversity priorities.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a space or first stage to assess further, with use, access, and ongoing care in view.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'water-wellbeing',
        eyebrow: 'A published perspective / Water & wellbeing',
        title: 'Time beside water has a place in the conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White · Environmental psychologist University of Vienna · affiliation in the September 2021 source',
            context: '',
            source: 'Wildlife and Countryside Link · September 2021',
          },
        ],
        note: 'A general perspective on blue spaces, not an endorsement of Faunapoolen or evidence of recovery or performance results from these products. Outdoor environments sit alongside your club’s professional care.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support the environmental part of your plans?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Give your care for players a place in the landscape.',
  },
  {
    slug: 'medical-teams',
    audience: 'Medical Directors & Heads of Sports Science',
    title: 'Give your care for players room beyond the treatment room.',
    intro:
      'Shape outdoor spaces that reflect the care you want every player to receive. We design and build natural pools and waterside gardens around the requirements your care and facilities teams set.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Illustrative natural-water setting with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your care priorities. Your standards. Your players.',
        title: 'Create an environment you’re proud to help shape.',
        paragraphs: [
          'You want care for the whole player to be reflected across the training ground. Any new recovery or wellbeing space needs to earn your confidence, with its intended use and practical requirements clearly understood.',
          'Bring your perspective into the design of individual water spaces, quiet waterside gardens, and places for connection. We help you shape the environment alongside facilities and welfare colleagues, with water management and biodiversity considered from the start.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to shape the player environment',
        title: 'Put your care priorities into the landscape.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Shape individual spaces around your team’s priorities.',
            paragraphs: [
              'Explore dedicated single-player water spaces close to indoor facilities. Bring your requirements for intended use, access, and supervision into the site discussion with facilities colleagues.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-plunge-pool.webp',
              alt: 'Illustrative individual natural-water plunge pool at a football training facility.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make room for quiet time alongside professional care.',
            paragraphs: [
              'Give players a place to pause beyond the demands of training and treatment. Consider quiet waterside settings with welfare colleagues as part of the wider environment for mental wellbeing.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative quiet waterside garden for time away from training.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Keep the whole person in view.',
            paragraphs: [
              'Explore shared outdoor settings where teammates can spend relaxed time together. Connect your care priorities with the everyday social spaces that welfare and performance colleagues help shape.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-recreation-pond.webp',
              alt: 'Illustrative recreation pond with shared outdoor seating at a football training ground.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'player-range',
        eyebrow: 'Featured product / Plunge Pool',
        title: 'Explore a dedicated space with your requirements in view.',
        paragraphs: [
          'The Plunge Pool is a single-player natural-water environment with its own filtration. Explore the intended use, access, supervision, and water-management requirements with your clinical and facilities teams before deciding whether it fits your site.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['product-plunge'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your standards of player care. Our water and landscape expertise.',
        paragraphs: [
          'You bring the care priorities and the questions a new environment needs to answer. Faunapoolen helps translate those requirements into water and landscape concepts, shaped with your sports science, welfare, performance, and facilities colleagues.',
          'Together, we can consider intended use, location, access, filtration, and ongoing care. You and your qualified colleagues retain responsibility for clinical decisions and player protocols; we help shape the physical environment around those requirements.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your priorities a place in the design from the start.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us what you want the player environment to provide and which requirements need to guide the discussion.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore suitable spaces with your care and facilities teams, considering practical requirements alongside water and biodiversity.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify what needs further assessment before a space or first stage can be considered for your club.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'water-wellbeing',
        eyebrow: 'A published perspective / Water & wellbeing',
        title: 'Time beside water has a place in the conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White · Environmental psychologist University of Vienna · affiliation in the September 2021 source',
            context: '',
            source: 'Wildlife and Countryside Link · September 2021',
          },
        ],
        note: 'A general perspective on blue spaces, not an endorsement of Faunapoolen or evidence of recovery or performance results from these products. Outdoor environments sit alongside your club’s professional care.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support the environmental part of your plans?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Start with the standards you want the environment to reflect.',
  },
  {
    slug: 'sporting-directors',
    audience: 'Sporting Directors & Directors of Football',
    title: 'Build a football environment players are proud to belong to.',
    intro:
      'Make your commitment to players visible beyond the pitch. We design and build natural pools, ponds and waterside gardens for your training ground, alongside rainwater systems and planted landscapes.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/player-hero-pond-campus.webp',
      alt: 'Illustrative natural-water setting with stone bubblers and waterside seating beside a football training campus.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your football vision. Your players. Your club.',
        title: 'Give your football vision a place in everyday club life.',
        paragraphs: [
          'You want the club’s ambition to be felt in the environment you offer players. That means bringing football, performance, welfare, and facilities colleagues behind a shared idea of what life at your training ground should feel like.',
          'Show players the care behind your football project: dedicated recovery spaces, places to reconnect, and room to step away from training. We help you consider those environments alongside responsible water use and biodiversity as part of one club vision.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to bring your football vision to life',
        title: 'Make the experience beyond the pitch count.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Make your commitment to players tangible.',
            paragraphs: [
              'Give performance and medical colleagues a voice in dedicated player spaces. Explore individual water environments that make time for recovery routines part of the training-ground setting.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-plunge-pool.webp',
              alt: 'Illustrative individual natural-water plunge pool at a football training facility.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Give players space to feel at home at the club.',
            paragraphs: [
              'Create waterside places where players can step back from the demands of football. Consider them with welfare colleagues as part of a club environment that makes room for mental wellbeing.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative quiet waterside garden for time away from training.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Give your squad somewhere to come together.',
            paragraphs: [
              'Make informal time together part of the landscape. Explore shared outdoor settings for conversation and connection, with nature and responsible water management in the wider plan.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-recreation-pond.webp',
              alt: 'Illustrative recreation pond with shared outdoor seating at a football training ground.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'player-range',
        eyebrow: 'Featured product / Recreation Pond',
        title: 'Create a shared place beyond the training session.',
        paragraphs: [
          'The Recreation Pond brings natural water and outdoor gathering spaces into one team setting. Explore how a shared waterside destination could fit your club culture, site, and ongoing care requirements.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['product-recreation'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your vision for the football environment. Our water and landscape expertise.',
        paragraphs: [
          'You bring the football vision and the people responsible for delivering it. Faunapoolen helps translate your priorities into water and landscape concepts with your performance, medical, welfare, and facilities colleagues.',
          'We help you connect the player experience with practical site needs and possible delivery stages. The wider plan brings water management and biodiversity together with dedicated player environments; your specialist staff guide their intended use.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your football vision a practical starting point.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us what you want players to experience at your club and which priorities your departments need to bring together.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore player spaces and the wider water and landscape concept with the colleagues who will shape, use, and care for them.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify an environment or first stage worth assessing with your leadership and specialist teams.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'water-wellbeing',
        eyebrow: 'A published perspective / Water & wellbeing',
        title: 'Time beside water has a place in the conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White · Environmental psychologist University of Vienna · affiliation in the September 2021 source',
            context: '',
            source: 'Wildlife and Countryside Link · September 2021',
          },
        ],
        note: 'A general perspective on blue spaces, not an endorsement of Faunapoolen or evidence of recovery or performance results from these products. Outdoor environments sit alongside your club’s professional care.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support the environmental part of your plans?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Make your club’s commitment to players visible.',
  },
  {
    slug: 'player-welfare',
    audience: 'Heads of Mental Health & Player Welfare',
    title: 'Make care something your players can feel beyond the pitch.',
    intro:
      'Give players somewhere to pause, spend time together, and feel welcome. We design and build quiet waterside gardens, natural pools and planted streams for football training grounds.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
      alt: 'Illustrative waterside meditation garden with a timber pergola, quiet seating, planting and natural water features beside football training pitches.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your players. Their everyday experience. Your care.',
        title: 'Give your commitment to wellbeing a place in everyday life.',
        paragraphs: [
          'You want players to know they matter as people, not only as footballers. Alongside the support your team provides, the training ground should offer places where quiet time and relaxed connection feel welcome.',
          'Bring your understanding of players into the outdoor environment: a quiet garden, a shared waterside setting, or a natural route between sessions. We help you explore these alongside dedicated recovery spaces, responsible water use, and biodiversity.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to make care part of the setting',
        title: 'Create places that welcome the person behind the player.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Give players somewhere to pause without an agenda.',
            paragraphs: [
              'Explore a quiet waterside garden where players can take a moment away from training. Shape it around choice, comfortable access, and your team’s understanding of everyday player needs.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative quiet waterside garden with sheltered seating beside a football training facility.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make room for connection on players’ terms.',
            paragraphs: [
              'Give teammates a welcoming outdoor place for informal conversation and time together. Consider how different players may want to use the space, without making participation another demand.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-recreation-pond.webp',
              alt: 'Illustrative shared waterside environment for relaxed time together.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Bring moments by nature into the everyday.',
            paragraphs: [
              'Explore streams and planted water features along suitable routes and rest areas. Connect opportunities to pause with a landscape planned for responsible water use and biodiversity.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/faunapoolen-sports-stream.webp',
              alt: 'Illustrative planted BioStream beside an outdoor route at a football training facility.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'player-range',
        eyebrow: 'Featured product / Waterside Reset Garden',
        title: 'Give quiet time a place of its own.',
        paragraphs: [
          'The Waterside Reset Garden combines a natural pond, gentle water features, planting, and sheltered seating. Explore a setting for reflection and time to pause, shaped around access, player choice, and ongoing care.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['product-reset-garden'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your understanding of player wellbeing. Our water and landscape expertise.',
        paragraphs: [
          'You bring the understanding of player needs and the support already in place. Faunapoolen helps you translate that perspective into water and landscape environments with your medical, performance, and facilities colleagues.',
          'Together, we can consider choice, access, location, and ongoing care. These spaces are part of the club environment alongside professional support; they do not replace clinical care or the relationships your team builds with players.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Start with how you want players to feel at your club.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Tell us where players could use more choice, quiet time, or opportunities to connect in the everyday environment.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore suitable settings with your care and facilities colleagues, considering player preferences alongside water and biodiversity.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a place or first stage to assess further, with access, player choice, and ongoing care in view.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'water-wellbeing',
        eyebrow: 'A published perspective / Water & wellbeing',
        title: 'Time beside water has a place in the conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White · Environmental psychologist University of Vienna · affiliation in the September 2021 source',
            context: '',
            source: 'Wildlife and Countryside Link · September 2021',
          },
        ],
        note: 'A general perspective on blue spaces, not an endorsement of Faunapoolen or evidence of recovery or performance results from these products. Outdoor environments sit alongside your club’s professional care.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding support the environmental part of your plans?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Make room for the care you want players to feel.',
  },
  {
    slug: 'development-directors',
    audience: 'Development Directors & Capital Projects Directors',
    title: 'Turn your training-ground vision into a project you’re proud to deliver.',
    intro:
      'Bring water infrastructure, nature, and player environments into one considered development. We design and build rainwater systems, natural pools and waterside landscapes as part of your training-ground plan.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative aerial masterplan of a football training facility with pitches, buildings, water features and landscaped outdoor spaces.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your vision. Your project. A lasting contribution.',
        title: 'Make the whole site work together from the start.',
        paragraphs: [
          'You want the project you hand over to work as well as the vision that started it. Water infrastructure, landscapes, and player spaces need to fit together—not become separate decisions competing for the same ground.',
          'Give your club a development that joins responsible water use and biodiversity with dedicated player recovery and wellbeing environments. We help you explore those connections early, alongside your design, site, and operational teams.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to shape a better development',
        title: 'Give every part of the vision a place in the plan.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Give water a place in the masterplan.',
            paragraphs: [
              'Consider collection surfaces, underground storage, filtration, and reuse alongside levels, access, existing services, and planting. Bring the right site questions into the design conversation early.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make each stage serve the bigger vision.',
            paragraphs: [
              'Explore how individual water and landscape elements could be delivered in stages. Consider future connections and the working training ground before deciding what to take forward first.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/planning.webp',
              alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Create player spaces that belong in the development.',
            paragraphs: [
              'Bring recovery and restorative waterside environments into the layout alongside buildings and pitches. Shape locations, access, and ongoing care with the teams who will use and maintain them.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative outdoor waterside reset garden with a planted pond, stone water features and sheltered seating beside football training pitches.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / BioFlow™ EcoSystem',
        title: 'Start with a water concept that can grow with the site.',
        paragraphs: [
          'BioFlow™ connects collection, filtration, storage, and reuse in a modular water concept. Explore how its elements could fit your masterplan alongside biodiversity and dedicated player environments, with final connections shaped through site design.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your vision for the development. Our water and landscape expertise.',
        paragraphs: [
          'You bring the brief and the project team. Faunapoolen helps you explore water and landscape concepts with the designers, specialists, and club colleagues responsible for shaping the development.',
          'We help you identify the relationships to assess: collection areas and storage, planted spaces and access, player use and ongoing care. The aim is a concept your project team can evaluate and develop together.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Give your development vision a coordinated starting point.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Share the development brief, current design stage, site priorities, and the people who need to be involved.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore water, biodiversity, and player environments alongside the layout, existing infrastructure, and operational needs.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify the site information, specialist assessments, and potential stages needed to develop the concept further.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / FC Barcelona',
        title: 'See water infrastructure become part of a club’s development.',
        paragraphs: [
          'Barcelona’s 2024 club announcement describes a reclaimed-water treatment plant for training-ground irrigation. A relevant example of connecting a defined water-supply need with an infrastructure project at an existing football facility.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Club announcement · FC Barcelona · August 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help shape the environmental scope?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Start shaping the project you want to hand over.',
  },
  {
    slug: 'commercial-directors',
    audience: 'Commercial Directors & Partnerships Directors',
    title: 'Give your partners a club ambition worth being part of.',
    intro:
      'Connect partners with a visible commitment to water, nature, and player wellbeing. We design and build rainwater systems, natural pools and waterside gardens that give your club a concrete project to discuss with partners.',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative aerial masterplan of a football training ground integrating pitches, water environments and landscaped spaces.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'Your partnerships. Your club’s purpose.',
        title: 'Build the opportunity around something real.',
        paragraphs: [
          'You want partners to see a meaningful place for themselves in the club’s future. A compelling proposal needs a real project behind it, a clear purpose, and a shared understanding of what a partner could contribute.',
          'Give those conversations a visible starting point: responsible water use, room for biodiversity, and dedicated places for players to recover and reset. We help you shape the concept; you and your club determine the partnership opportunity.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'opportunities',
        eyebrow: 'Three opportunities to build a meaningful partnership story',
        title: 'Give partners a purpose they can understand.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: 'Opportunity 01',
            title: 'Connect partners with practical environmental ambition.',
            paragraphs: [
              'Explore a water and landscape project with a clear purpose: rainfall collection, storage, reuse, and space for biodiversity. Shape the partnership conversation around the scope and evidence the club can support.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-rainfall-turf-drainage-v2.webp',
              alt: 'Illustrative cross-section of a football pitch showing water moving through turf and drainage layers into an underground collection system.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 02',
            title: 'Make care for players part of the partnership conversation.',
            paragraphs: [
              'Consider dedicated recovery environments and quiet waterside spaces as part of the club’s commitment to players. Discuss relevant partner involvement with your player-support and commercial teams.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
              alt: 'Illustrative waterside reset garden with sheltered seating beside football training pitches.',
            },
          },
          {
            id: '',
            eyebrow: 'Opportunity 03',
            title: 'Give a shared ambition a visible setting.',
            paragraphs: [
              'Bring water, nature, and player environments into one training-ground concept. Explore where a partner’s contribution could fit, with any access, recognition, or commercial rights agreed separately by the club.',
            ],
            items: [],
            image: {
              src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
              alt: 'Illustrative aerial masterplan bringing football pitches, water infrastructure, natural landscapes and player spaces together.',
            },
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'civil-range',
        eyebrow: 'Featured product / BioFlow™ EcoSystem',
        title: 'Give your partnership proposal a project to build around.',
        paragraphs: [
          'BioFlow™ connects rainfall collection, filtration, storage, and reuse in a modular water concept. Consider its role alongside biodiversity and player environments as a starting point for conversations about project support.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: ['civil-bioflow'],
      },
      {
        id: 'approach',
        eyebrow: 'A partner for your next step',
        title: 'Your understanding of the partnership. Our water and landscape expertise.',
        paragraphs: [
          'You know your partners, your club’s priorities, and the relationships you want to develop. Faunapoolen helps you turn the water, landscape, and player-environment ambition into a concept those conversations can build on.',
          'We help clarify the proposed project and possible stages with your site and player-support colleagues. Your commercial team leads partner selection, rights, and agreements; the project gives the discussion a practical foundation.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/planning.webp',
          alt: 'Club staff and a landscape specialist reviewing a training-ground plan beside a pond.',
        },
        cards: [],
        quotes: [],
        note: '',
      },
      {
        id: 'next-steps',
        eyebrow: 'A practical way forward',
        title: 'Start with the ambition you want partners to share.',
        paragraphs: [],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '01 / Share',
            title: 'Share your priorities.',
            paragraphs: [
              'Share the club priorities and partner interests you want a proposed project to connect.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '02 / Explore',
            title: 'Explore the possibilities.',
            paragraphs: [
              'Explore a water, biodiversity, and player-environment concept with the club colleagues responsible for its use and delivery.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '03 / Shape',
            title: 'Shape a practical next step.',
            paragraphs: [
              'Identify a concept or stage to assess further before your team defines any partnership proposition.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'club-examples',
        eyebrow: 'Independent club example / FC Barcelona',
        title: 'See the concrete project behind an environmental story.',
        paragraphs: [
          'Barcelona’s 2024 announcement describes a reclaimed-water treatment plant for training-ground irrigation. It shows how a club can communicate a concrete water project; it does not establish a sponsorship arrangement or commercial return.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Club announcement · FC Barcelona · August 2024. Independent project, not a Faunapoolen installation or endorsement. This example does not establish results for Faunapoolen products.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Explore funding alongside possible project partnerships.',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding as a separate route from commercial partnerships. Eligibility depends on the project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Start shaping an ambition your partners could share.',
  },
  {
    slug: 'water-systems',
    audience: 'Water infrastructure & biodiversity',
    title: 'Make the water on your site work harder.',
    intro:
      'Faunapoolen designs and builds rainwater collection, filtration, storage and reuse systems for football training grounds. Choose the elements that fit your site and water needs.',
    eyebrow: 'Water infrastructure & biodiversity',
    image: {
      src: '/assets/images/faunapoolen/landing/football/civil-hero-irrigation-biostream.webp',
      alt: 'Illustrative football training-ground water and landscape concept.',
    },
    sections: [
      {
        id: 'civil-products',
        eyebrow: 'Choose what your site needs',
        title: 'Put the right water systems behind your ambition.',
        paragraphs: [
          'Explore six products for collection, filtration, storage, and planned reuse. Start with the job you want the water to do, then consider the site, ongoing care, and connections.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: [
          'civil-bioflow',
          'civil-rainwater',
          'civil-biobasin',
          'civil-rainvien',
          'civil-greendrain',
          'civil-rainbasin',
        ],
      },
      {
        id: 'site-map',
        eyebrow: 'See the whole site',
        title: 'Give every water route a place in your plan.',
        paragraphs: [
          'Use this illustrative map to explore collection areas, planted filtration, storage, and irrigation reuse with your team. It is a concept, not engineered pipework or a site survey.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/faunapoolen-bioflow-ecosystem-no-wave.webp',
          alt: 'Annotated football facility concept showing water collection, storage, filtration and separate player environments.',
        },
        cards: [
          {
            id: 'flow-zone-01',
            eyebrow: '',
            title: 'Collect rainfall across the facilities',
            paragraphs: [
              'RainVien™ EcoSystem',
              'Direct rainfall from roofs, parking and paths through the collection network.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-02',
            eyebrow: '',
            title: 'Store water below ground',
            paragraphs: [
              'RainWater Harvesting System™',
              'Liner-wrapped black modules store collected water for planned reuse.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-03',
            eyebrow: '',
            title: 'Clean within the landscape',
            paragraphs: [
              'BioBasin™',
              'Move water from the pond’s intake bay to its planted wetland filter.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-04',
            eyebrow: '',
            title: 'Collect runoff beneath natural grass',
            paragraphs: [
              'GreenDrain™ System',
              'Feed grass-area runoff into separate rainwater storage for irrigation.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-05',
            eyebrow: '',
            title: 'Return stored water to the pitches',
            paragraphs: [
              'Irrigation reuse',
              'A pump supplies the irrigation network from the second storage system.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-06',
            eyebrow: '',
            title: 'Keep compact pools close to facilities',
            paragraphs: [
              'Player spaces',
              'Place smaller pools beside indoor facilities, with individual filtration.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-07',
            eyebrow: '',
            title: 'Follow the landscape routes',
            paragraphs: [
              'BioStreams™',
              'Recirculate water from the bottom of the BioStream to its top.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'flow-zone-08',
            eyebrow: '',
            title: 'Collect through permeable surfaces',
            paragraphs: [
              'RainBasin™',
              'Concealed collection points feed the planned rainwater storage and reuse network.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: 'The numbered key identifies collection, storage, filtration, drainage, irrigation reuse, player spaces and the landscaped stream. This is an illustrative concept, not to scale. Player pools retain separate filtration; final connections require site design.',
        map: true,
      },
      {
        id: 'case-studies',
        eyebrow: 'Independent football case studies',
        title: 'Learn from the decisions other clubs have made.',
        paragraphs: [
          'Published examples of clubs responding to water-supply, drainage and irrigation challenges. Faunapoolen was not involved in these projects.',
          'Independent industry references, not Faunapoolen projects or endorsements. These examples do not establish a current unmet requirement or eligibility for grant funding.',
        ],
        image: null,
        cards: [
          {
            id: 'case-1',
            eyebrow: 'Drought & irrigation supply',
            title: 'FC Barcelona',
            paragraphs: [
              'In August 2024, FC Barcelona announced a reclaimed-water treatment system at Ciutat Esportiva Joan Gamper, reporting a €1.4 million club investment. It was intended to replace well and mains water for pitch irrigation.',
              'Relevance: a documented example of investment in water-supply resilience. This is an engineered reclaimed-water project; it does not demonstrate results from Faunapoolen products.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'case-2',
            eyebrow: 'Rainfall & pitch drainage',
            title: 'Tottenham Hotspur',
            paragraphs: [
              'Fineturf documents sand-banding work on Pitch 7 at Hotspur Way in May 2024 after prolonged rainfall slowed surface drainage. The work aimed to improve water movement through the upper pitch profile.',
              'Relevance: drainage can be an operational investment priority. This contractor account does not establish water harvesting, reuse or independently measured savings.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'case-3',
            eyebrow: 'Irrigation & root-zone conditions',
            title: 'OGC Nice',
            paragraphs: [
              'AQUA4D describes irrigation and soil-management challenges at OGC Nice’s training pitches from early 2020, and reports improvements following its water-treatment intervention.',
              'Relevance: irrigation water and soil conditions must be considered together. Outcomes are supplier-reported and do not establish performance for Faunapoolen’s proposed ecosystem.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help move your plans forward?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on your project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Bring your vision for the grounds to life.',
  },
  {
    slug: 'player-environments',
    audience: 'Player recovery & mental wellbeing',
    title: 'Give your players places that show you care.',
    intro:
      'Faunapoolen designs and builds natural pools, ponds, streams and waterside gardens for football training grounds. Create places for recovery routines, quiet time and connection.',
    eyebrow: 'Player recovery & mental wellbeing',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-player-reset-garden.webp',
      alt: 'Illustrative football training-ground water and landscape concept.',
    },
    sections: [
      {
        id: 'products',
        eyebrow: '02 / our products',
        title: 'Player & landscape products. Part of the wider ecosystem.',
        paragraphs: [
          'Give your players places that fit the way they use the club.',
          'Explore pools, a recreation pond, streams, fountains, and a Waterside Reset Garden — then see how they could sit within the wider training ground.',
          'Pool and landscape product images are illustrative appearance examples, not completed projects or exact size/configuration drawings. Product dimensions and included features are listed separately. The complete installation layout, including access and filtration space, is site-specific.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
        productIds: [
          'product-plunge',
          'product-relaxation',
          'product-recreation',
          'product-biostreams',
          'product-fountainscapes',
          'product-reset-garden',
        ],
      },
      {
        id: 'together',
        eyebrow: '01 / at your training ground',
        title: 'Find the right place for each player environment.',
        paragraphs: [
          'Explore how the water products could integrate with this training centre. Keep individual Plunge Pools and the Relaxation Pool close to changing rooms and indoor facilities; place the Recreation Pond and rest locations around the grounds.',
          'Proximity principle: smaller products belong close to changing rooms and indoor facilities; the larger pond and rest locations can be distributed around the grounds. Building functions, entrances, site levels, pitch clearances, and complete installation footprints need confirmation. The reference image does not establish an existing Faunapoolen project.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/player-football-landscape-v2.webp',
          alt: 'Illustrative landscaped football facility with compact natural pools beside the clubhouse, fountains at the approach, and a recreation pond and BioStream around the grounds.',
        },
        cards: [
          {
            id: 'zone-01',
            eyebrow: '',
            title: 'Immediately beside indoor facilities',
            paragraphs: [
              'Plunge Pool',
              'Keep one, three, five or a custom number of pools beside changing rooms and indoor facilities.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'zone-02',
            eyebrow: '',
            title: 'Close to the changing rooms',
            paragraphs: [
              'Relaxation Pool',
              'Place the four-player pool close to changing rooms and indoor facilities.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'zone-03',
            eyebrow: '',
            title: 'A social destination around the grounds',
            paragraphs: [
              'Recreation Pond',
              'Create a team gathering place around the grounds, with room for filtration and social spaces.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'zone-04',
            eyebrow: '',
            title: 'Along landscaped routes',
            paragraphs: [
              'BioStreams™',
              'Follow landscaped paths with 2 m, 4 m, 8 m or custom stream packages.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'zone-05',
            eyebrow: '',
            title: 'At selected gathering points',
            paragraphs: [
              'FountainScapes',
              'Add compact fountains near the building approach and selected gathering points.',
            ],
            items: [],
            image: null,
          },
          {
            id: 'zone-06',
            eyebrow: '',
            title: 'A quiet waterside place to reset',
            paragraphs: [
              'Waterside Reset Garden',
              'A candidate pond-side setting for meditation, water bubblers, a pergola and quiet seating.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: 'Illustrative training-ground landscape concept. Locations are proposed; changing-room entrances and installation footprints require site confirmation.',
        map: true,
      },
      {
        id: 'wellbeing-voices',
        eyebrow: 'Published perspectives / Water & wellbeing',
        title: 'Keep the evidence in your conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“Blue spaces benefit people in a variety of ways. They encourage physical activity, they help de-stress and relax people…”',
            attribution:
              'Dr Mathew White Environmental psychologist · University of Exeter in the 2021 source',
            context:
              'Natural water settings in general populations; not a study of Faunapoolen products.',
            source: 'University of Stirling · 1 March 2021',
          },
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White Environmental psychologist · University of Vienna in the 2021 source',
            context:
              'Time beside water, including opportunities for reflection, is discussed in the source.',
            source: 'Authored perspective · September 2021',
          },
          {
            text: '“We saw a significant improvement in the participants’ well-being and mood immediately after they went for a walk in the blue space…”',
            attribution:
              'Dr Mark Nieuwenhuijsen Director, Urban Planning, Environment and Health Initiative · ISGlobal',
            context:
              'Study of 59 adults walking beside a Barcelona beach; no cardiovascular benefit was identified within that study.',
            source: 'ISGlobal · 6 July 2020',
          },
        ],
        note: 'These are general research perspectives, not endorsements of Faunapoolen or evidence of treatment, recovery, or performance results from these products. Outdoor environments sit alongside professional care.',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help move your plans forward?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on your project and location; support for player facilities is not automatic.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Bring your vision for the grounds to life.',
  },
  {
    slug: 'ecosystem',
    audience: 'One vision',
    title: 'Build the training ground you believe in—one step at a time.',
    intro:
      'Faunapoolen designs and builds rainwater systems, natural pools and waterside landscapes for football training grounds. Start with the elements you need now and plan the wider site in stages.',
    eyebrow: 'One vision / Your choice of starting point',
    image: {
      src: '/assets/images/faunapoolen/landing/football/grounds-hero-aerial-masterplan.webp',
      alt: 'Illustrative football training-ground water and landscape concept.',
    },
    sections: [
      {
        id: 'integration',
        eyebrow: 'The complete ecosystem',
        title: 'Build the whole vision. Start with the part you need.',
        paragraphs: [
          'Imagine a training ground where water is collected, cleaned and conserved, and natural spaces invite players to pause, reconnect and enjoy time outdoors. Bring that vision to life at your club’s own pace—start with the water infrastructure or player environments you need today, then develop the wider ecosystem as your priorities and investment allow.',
          'Plan together. Deliver separately or in stages.',
          'A wider Faunapoolen training-ground ecosystem',
          'The connection represents coordinated planning and landscape design. Player pools retain their own filtration systems; collected runoff is not shown feeding directly into them.',
        ],
        image: null,
        cards: [
          {
            id: '',
            eyebrow: '',
            title: 'Water infrastructure & biodiversity',
            paragraphs: [
              'Collection, filtration, storage and irrigation reuse',
              'Can be delivered as a standalone project',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '',
            title: 'Player recovery & wellbeing',
            paragraphs: [
              'Natural pools, water features, reset gardens and saunas',
              'Can be delivered as a standalone project',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'site-map',
        eyebrow: 'One coordinated site vision',
        title: 'See the connections. Keep the systems distinct.',
        paragraphs: [
          'Plan the water infrastructure and player environments together without making one dependent on the other. Collection, storage, and irrigation reuse form a site-designed water system. Player pools keep their own filtration and are not supplied directly with collected runoff.',
        ],
        image: {
          src: '/assets/images/faunapoolen/landing/football/faunapoolen-bioflow-ecosystem-no-wave.webp',
          alt: 'Annotated BioFlow facility concept with product locations, collection and drainage routes, storage, filtration, irrigation reuse arrows, and player spaces.',
        },
        cards: [
          {
            id: '',
            eyebrow: '',
            title: 'Modular in design.',
            paragraphs: [
              'Select individual elements around your site and desired outcomes. Consider future connections while planning the first stage.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '',
            title: 'Modular in application.',
            paragraphs: [
              'Deliver water infrastructure, player environments, or selected elements as standalone projects or in stages.',
            ],
            items: [],
            image: null,
          },
          {
            id: '',
            eyebrow: '',
            title: 'Independent in function.',
            paragraphs: [
              'Each standalone project needs the systems required for its intended use. Player-pool filtration remains separate from rainfall collection and irrigation storage.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: 'Illustrative overall concept. Locations, connections, clearances, and installation footprints need site-specific design.',
        map: true,
      },
      {
        id: 'wellbeing-voices',
        eyebrow: 'Published perspectives / Water & wellbeing',
        title: 'Keep the evidence in your conversation.',
        paragraphs: [],
        image: null,
        cards: [],
        quotes: [
          {
            text: '“You don’t need to get wet – you can still get benefits from just being near the water.”',
            attribution:
              'Dr Mathew White Environmental psychologist · University of Vienna in the 2021 source',
            context:
              'Time beside water, including opportunities for reflection, is discussed in the source.',
            source: 'Authored perspective · September 2021',
          },
        ],
        note: 'These are general research perspectives, not endorsements of Faunapoolen or evidence of treatment, recovery, or performance results from these products. Outdoor environments sit alongside professional care.',
      },
      {
        id: 'stream-environment',
        eyebrow: '',
        title: 'Time beside water',
        paragraphs: [],
        image: {
          src: '/assets/images/faunapoolen/landing/football/faunapoolen-sports-stream.webp',
          alt: 'Illustrative natural planted stream beside a football training ground.',
        },
        cards: [],
        quotes: [],
        note: 'Illustrative BioStream concept, not a completed project.',
      },
      {
        id: 'case-studies',
        eyebrow: 'Independent club example',
        title: 'Give a defined water need a project of its own.',
        paragraphs: [
          'Barcelona’s example illustrates a water-infrastructure decision. Faunapoolen was not involved, and this is not an endorsement. It does not demonstrate an integrated Faunapoolen ecosystem or player-wellbeing outcomes.',
        ],
        image: null,
        cards: [
          {
            id: 'case-1',
            eyebrow: 'Drought & irrigation supply',
            title: 'FC Barcelona',
            paragraphs: [
              'In August 2024, FC Barcelona announced a reclaimed-water treatment system at Ciutat Esportiva Joan Gamper, reporting a €1.4 million club investment. It was intended to replace well and mains water for pitch irrigation.',
              'Relevance: a documented example of investment in water-supply resilience. This is an engineered reclaimed-water project; it does not demonstrate results from Faunapoolen products.',
            ],
            items: [],
            image: null,
          },
        ],
        quotes: [],
        note: '',
      },
      {
        id: 'funding',
        eyebrow: 'Potential funding',
        title: 'Could funding help move your plans forward?',
        paragraphs: [
          'Explore potential water and environmental funding routes through Aqua Funding. Eligibility depends on your project and location.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: 'Funding is subject to assessment and approval; no eligibility or award is guaranteed.',
      },
      {
        id: 'vision',
        eyebrow: 'The Faunapoolen vision',
        title: 'Water, nature and player wellbeing',
        paragraphs: [
          'Faunapoolen helps professional football clubs transform outdoor spaces into integrated water and recovery ecosystems — combining sustainable water management and biodiversity with dedicated environments for player recovery and mental wellbeing.',
        ],
        image: null,
        cards: [],
        quotes: [],
        note: '',
      },
    ],
    contactEyebrow: 'Bring your vision for the grounds to life.',
  },
];

export const FOOTBALL_PARTNERS = [
  {
    name: 'Aquascape Inc.',
    src: '/assets/images/faunapoolen/landing/football/partner-aquascape.webp',
  },
  {
    name: 'in-lite',
    src: '/assets/images/faunapoolen/landing/football/partner-in-lite.svg',
  },
  {
    name: 'BlueGreen Solutions',
    src: '/assets/images/faunapoolen/landing/football/partner-bluegreen-solutions.webp',
  },
];
