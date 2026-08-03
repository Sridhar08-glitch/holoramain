// Shared "all sports, all nutrition" discipline data — a single source of
// truth for the Home page discipline reel and the Sport & Well-Being
// filterable gallery/search. Holora is positioned across the full spectrum
// of athletic training and nutrition, not just combat sports, so this list
// intentionally spans combat sports, team sports, athletics, aquatics,
// strength & conditioning, endurance, nutrition & recovery, longevity and
// youth/family training.
//
// Every entry maps to one of the real photos already in public/assets/ —
// there are only 16 real photos and no stock imagery is used anywhere.
// Categories without a literally-matching photo (e.g. Swimming & Aquatics,
// Longevity & Wellness) reuse and re-crop the closest real photo creatively,
// per the site's no-stock-photography constraint.
export const disciplineCategories = [
  'Combat Sports',
  'Team Sports',
  'Athletics & Track',
  'Swimming & Aquatics',
  'Strength & Conditioning',
  'Endurance',
  'Nutrition & Recovery',
  'Longevity & Wellness',
  'Youth & Family',
]

export const disciplines = [
  {
    slug: 'boxing',
    label: 'Boxing',
    category: 'Combat Sports',
    image: '/assets/sport-boxing-ring.jpg',
    note: 'Ring craft, conditioning & fight prep',
    tagline: 'Every round, earned.',
    keywords: 'boxing punch bag gloves fight ring combat sports',
  },
  {
    slug: 'kickboxing-muay-thai',
    label: 'Kickboxing & Muay Thai',
    category: 'Combat Sports',
    image: '/assets/sport-kickboxing.jpg',
    note: 'Striking technique, outdoors or in-gym',
    tagline: 'Strike with purpose.',
    keywords: 'kickboxing muay thai striking combat sports',
  },
  {
    slug: 'mma-bjj',
    label: 'MMA & BJJ',
    category: 'Combat Sports',
    image: '/assets/trainer-mia-mma.jpg',
    note: 'Fighter-led grappling and mixed martial arts coaching',
    tagline: 'Trained by fighters.',
    keywords: 'mma bjj grappling jiu jitsu mixed martial arts combat sports',
  },
  {
    slug: 'team-sports',
    label: 'Team Sports',
    category: 'Team Sports',
    image: '/assets/group-training.jpg',
    note: 'Squad-based conditioning, built for community',
    tagline: 'Stronger as a team.',
    keywords: 'team sports group squad community football basketball',
  },
  {
    slug: 'athletics-track',
    label: 'Athletics & Track',
    category: 'Athletics & Track',
    image: '/assets/sport-functional-fitness.jpg',
    note: 'Speed, agility and track-conditioning drills',
    tagline: 'Faster. Sharper. Further.',
    keywords: 'athletics track speed sprint agility field running',
  },
  {
    slug: 'swimming-aquatics',
    label: 'Swimming & Aquatics',
    category: 'Swimming & Aquatics',
    image: '/assets/sport-yoga-sunset.jpg',
    note: 'Low-impact conditioning and recovery for swimmers',
    tagline: 'Flow through the water.',
    keywords: 'swimming aquatics pool water recovery',
  },
  {
    slug: 'strength-conditioning',
    label: 'Strength & Conditioning',
    category: 'Strength & Conditioning',
    image: '/assets/sport-bodybuilding.jpg',
    note: 'Progressive overload, built the right way',
    tagline: 'Build real strength.',
    keywords: 'strength conditioning weights bodybuilding gym lifting',
  },
  {
    slug: 'endurance',
    label: 'Endurance Training',
    category: 'Endurance',
    image: '/assets/sport-trx.jpg',
    note: 'TRX-based circuits for stamina and output',
    tagline: 'Outlast the moment.',
    keywords: 'endurance trx cardio stamina circuit marathon',
  },
  {
    slug: 'nutrition-recovery',
    label: 'Nutrition & Recovery',
    category: 'Nutrition & Recovery',
    image: '/assets/trainer-theresa.jpg',
    note: 'Macro guidance and recovery protocols from real coaches',
    tagline: 'Fuel the comeback.',
    keywords: 'nutrition recovery macros diet meal plan hydration',
  },
  {
    slug: 'longevity-wellness',
    label: 'Longevity & Wellness',
    category: 'Longevity & Wellness',
    image: '/assets/trainer-milena.jpg',
    note: 'Healthy-ageing programs for every stage of life',
    tagline: 'Train for a longer life.',
    keywords: 'longevity wellness ageing health lifestyle thrive60',
  },
  {
    slug: 'youth-family',
    label: 'Youth & Family',
    category: 'Youth & Family',
    image: '/assets/sport-prenatal.jpg',
    note: 'Family and prenatal-friendly training programs',
    tagline: 'Every generation, moving.',
    keywords: 'youth family prenatal kids kindergarten nextgen',
  },
  {
    slug: 'dance-movement',
    label: 'Dance & Movement',
    category: 'Longevity & Wellness',
    image: '/assets/trainer-yulia-dance.jpg',
    note: 'Rhythm, coordination and mobility work',
    tagline: 'Move with rhythm.',
    keywords: 'dance movement mobility coordination rhythm',
  },
]
