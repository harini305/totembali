// All page copy comes from the live site (docs/source-audit/content/en/*.md). Shortened where noted; facts unchanged.

export const HOME = {
  hero: {
    title: "Experience your surf & yoga retreat in Bali",
    text: "A week of daily surf and yoga sessions, with breakfast and lunch included, in a small group of up to 10 participants.",
    images: [
      { src: "hero-pool", alt: "Totem's pool and tropical garden under the curved bamboo roof of the yoga shala" },
      { src: "hero-shala", alt: "The bamboo yoga shala with its warm wooden floor" },
      { src: "hero-beach", alt: "Balangan Beach from above, with surf lines and palm trees" },
      { src: "hero-room", alt: "A double room with arched teak windows opening onto the garden" },
    ],
    facts: [
      { big: "Monday", small: "to Monday weeks" },
      { big: "10 guests", small: "at most per retreat" },
      { big: "6 minutes", small: "to Balangan Beach" },
    ],
  },
  why: {
    title: "Not just your typical surf camp",
    points: [
      { title: "Tucked away in Balangan", text: "An intimate retreat near the beaches of Balangan, slightly removed from the hustle and bustle of Uluwatu." },
      { title: "Well-being, not performance", text: "A welcoming space where you can practice kindness and listen to your body." },
      { title: "Only 10 guests", text: "A personal atmosphere that fosters genuine connections, week after week." },
      { title: "Time for yourself", text: "Come ready to enjoy, relax and take time for yourself." },
    ],
  },
  offers: {
    title: "Our surf & yoga retreats and accommodation in Bali",
    side: "Three ways to stay at Totem, from a full week of surf and yoga to the whole house for your group.",
    items: [
      {
        title: "Surf & Yoga Retreat",
        text: "A week of daily surf and yoga sessions, with breakfast and lunch included, in a small group of up to 10 participants.",
        fact: "Monday to Monday",
        href: "/surf-yoga-retreat",
        cta: "Explore the retreat",
        img: "shala-headstand",
        alt: "A guest in a headstand in the bamboo yoga shala",
      },
      {
        title: "Room only",
        text: "Enjoy a home-like stay, minimum 2 nights, with no activity program included, allowing you the freedom to relax.",
        fact: "Minimum 2 nights",
        href: "/the-house",
        cta: "See the rooms",
        img: "room-twin-arch",
        alt: "A twin room with an arched window and red-embroidered bedding",
      },
      {
        title: "Private Hire",
        text: "Book the entire venue, offering your group an ideal space for personalized wellness retreats or special events.",
        fact: "Up to 10 participants",
        href: "/private-hire",
        cta: "Hire the house",
        img: "pool-garden",
        alt: "The pool and garden with a thatched cabana",
      },
    ],
  },
  day: {
    title: "Spend a day with us",
    text: "Surf, yoga and delicious food. This is the rhythm of every retreat day at Totem.",
    note: "The schedule is subject to change depending on surf conditions, and yoga sessions may be swapped.",
    week: { label: "Your week", value: "7 nights, 6 surf lessons, 6 yoga classes, 1 Balinese massage" },
  },
  house: {
    title: "Our rooms for your stay in Balangan",
    images: [
      { src: "pool-garden", alt: "Pool and tropical garden" },
      { src: "hero-shala", alt: "The bamboo yoga shala" },
      { src: "room-arches", alt: "Twin room with a row of arched teak windows" },
      { src: "kitchen-dining", alt: "Shared kitchen and dining table opening onto the pool" },
      { src: "lounge-bench", alt: "Outdoor lounge bench under arched windows" },
      { src: "bathroom", alt: "Bathroom with arched mirror and round window" },
      { src: "terrace", alt: "Upstairs terrace with bamboo fence" },
      { src: "drone", alt: "Totem from above: roofs and garden canopy" },
    ],
    amenities: [
      "Twin or double rooms", "Air conditioning", "Private bathroom with hot water", "Private terrace or balcony",
      "Swimming pool", "Yoga shala", "High speed Wi-Fi (400Mbps)", "Towels", "Fresh drinking water",
      "Tea & coffee facilities", "Daily room cleaning (upon request)",
    ],
  },
  reviews: {
    title: "What our guests say",
    side: "Reviews left on Google by guests who stayed at Totem.",
  },
  closing: {
    title: "Ready for your next surf & yoga retreat?",
    text: "Weeks run Monday to Monday, with up to 10 guests.",
    img: "sunset-cliffs",
    alt: "Pink and orange sunset over the sea from the Balangan cliffs",
  },
};

// The retreat day, used by the live slip (home) and the detailed rows (retreat page)
export const DAY = [
  {
    id: "breakfast", start: "07:30", end: "08:30", title: "Breakfast",
    text: "Start your day in the shared kitchen with a healthy balanced breakfast prepared by us. It's the perfect way to fuel up before your surf and yoga sessions.",
    img: "food-pancakes", alt: "Pancakes with fresh strawberries",
  },
  {
    id: "surf", start: "09:00", end: "11:30", title: "Surf lesson",
    text: "Whether you're a beginner or intermediate, enjoy a session with our surf instructor. Spend 2 hours in the water catching waves, then review your performance on TV screens to correct your technique and improve.",
    img: "aka-surf", alt: "Surf coach Aka paddling out on his board",
  },
  {
    id: "lunch", start: "12:00", end: "13:30", title: "Lunch",
    text: "For lunch, enjoy a traditional Indonesian or western dish with fresh local fruit for dessert. Vegetarian options provided.",
    img: "lunch-table", alt: "Guests sharing lunch at the table",
  },
  {
    id: "yoga", start: "15:00", end: "16:15", title: "Yoga class",
    text: "Let our certified yoga instructor guide you through daily Vinyasa, Hatha and Yin classes. Each session includes 15 minutes of meditation & pranayama. No need to bring your own mats, we provide everything.",
    img: "shala-updog", alt: "A guest in upward dog on a mat in the shala",
  },
];
export const SUNSET = {
  id: "sunset", title: "Sunset on the Balangan cliffs",
  text: "As the day ends, climb the cliffs overlooking Balangan for one of the most breathtaking sunsets in Bali.",
  img: "sunset-cliffs", alt: "Sunset over the sea from the Balangan cliffs",
};

export const RETREAT = {
  head: {
    title: "Surf & yoga retreat",
    text: "Join us for a week of surf, yoga, and delicious meals. Beginners welcome, good vibes guaranteed.",
  },
  included: {
    title: "What's included?",
    text: "We provide everything you need to enjoy your Balinese surf and yoga experience.",
    tabs: [
      {
        id: "accommodation", label: "Accommodation", img: "room-arches", alt: "Twin room with arched teak windows",
        items: ["7 nights in an air-conditioned room", "7 breakfasts", "6 lunches", "Swimming pool", "High-speed Wi-Fi (400Mbps)", "Fresh drinking water", "Tea & coffee facilities"],
      },
      {
        id: "surf", label: "Surf", img: "aka-surf", alt: "Surf coach Aka paddling on his board",
        items: ["6 daily surf lessons (2 hours each)", "Board rental & rash vest", "Transport to surf spots", "Video analysis sessions on days 1, 3 and 5", "Optional surf recording by drone on day 6 (available upon request for an additional charge)"],
      },
      {
        id: "yoga", label: "Yoga", img: "shala-headstand", alt: "A guest in a headstand in the bamboo shala",
        items: ["6 daily yoga classes (1h15): Vinyasa, Hatha, Yin", "Yoga mats, bolsters and blocks", "1-hour Balinese massage during the week"],
      },
    ],
  },
  surf: {
    title: "Learn how to surf, no matter your level",
    text: "Whatever your individual goals, our surf school partner Dawn Patrol is there to help. Our lessons provide a safe and inclusive learning environment. Lessons will take place primarily at Balangan Beach, one of the most beautiful beaches in Bali, with one of the best waves too!",
    facts: ["2-hour lessons & guidance", "Boards & equipment", "Transport included", "Surf video analysis", "Drone recording optional", "1 instructor per 3 guests"],
  },
  yoga: {
    title: "Yoga bliss in our dedicated shala",
    paras: [
      "Practice yoga in our guesthouse’s dedicated shala, fully equipped with everything you need. Our certified and experienced teachers offer guided sessions in Hatha, Vinyasa and Yin yoga.",
      "Each day, you’ll also engage in meditation and pranayama to support your overall well-being. These practices are thoughtfully designed to complement your surfing, enhancing flexibility, balance and focus while being attentive to your body and any injuries you may have.",
    ],
  },
  faqPick: [
    "What time is check-in and check-out?",
    "I've never tried surfing before; are you open to beginners?",
    "I’ve never practiced yoga before; are you open to beginners?",
    "Can I check in or check out on a day other than Monday?",
    "Can I stay for less than a week?",
    "Do the shared rooms mix men and women?",
  ],
  closing: { title: "Join our surf & yoga weeks in Bali", text: "Small groups, Monday to Monday, at Balangan." },
};

export const HOUSE = {
  head: { title: "Our rooms and services", text: "Stay at Totem to explore the Bukit Peninsula and Balangan Beach." },
  rooms: {
    title: "Comfort & wellness in double or twin room",
    photos: [
      { src: "hero-room", alt: "Double room with arched windows and balcony" },
      { src: "room-arches", alt: "Twin room with a row of arched teak windows" },
      { src: "room-twin-balcony", alt: "Twin beds beside an arched window and balcony door" },
      { src: "room-twin-plates", alt: "Twin room with three woven wall plates" },
      { src: "room-wardrobe", alt: "Double room with rattan wardrobe" },
      { src: "bathroom", alt: "Bathroom with arched mirror, round window and walk-in shower" },
    ],
    amenities: ["Twin or double rooms", "Air conditioning", "Private bathroom with hot water", "Private terrace or balcony", "Swimming pool", "Yoga shala", "High-speed Wi-Fi (400 Mbps)", "Towels", "Fresh drinking water", "Daily room cleaning (upon request)"],
    roomOnly: {
      title: "Room only",
      text: "Enjoy a home-like stay, minimum 2 nights, with no activity program included, allowing you the freedom to relax. Breakfast is available upon request for an additional charge.",
    },
  },
  spaces: [
    {
      id: "pool", title: "Swimming pool & tropical garden", img: "pool-garden", alt: "Pool and tropical garden with a thatched cabana",
      text: "Lay back on the outdoor furniture under the shade of the mango trees, which we carefully preserved during construction. Finding such green spaces in the south of Bali is a real challenge, and here, the view of the forest is simply magical.",
    },
    {
      id: "shala", title: "Yoga shala surrounded by nature", img: "hero-shala", alt: "The bamboo yoga shala",
      text: "Ideal for up to 11 people (10 guests and their teacher), with a warm wooden floor and an impressive bamboo roof. Well-ventilated and shaded, and equipped with mats, bolsters, blocks and straps for dynamic and gentle sessions.",
    },
    {
      id: "icebath", title: "Ice bath terrace (coming soon)", img: "terrace", alt: "The upstairs terrace with a bamboo fence",
      text: "After a surf or yoga session, the ice bath relieves tired muscles, boosts blood circulation and reduces inflammation. It sits on the second floor of the guesthouse, with a lovely view of the surrounding Balangan forest.",
    },
    {
      id: "kitchen", title: "Healthy food & vegetarian options", img: "kitchen-dining", alt: "Shared kitchen and dining table facing the pool",
      text: "A warm, fully equipped kitchen with a large table for up to 10 people, looking straight onto the pool and garden. If you’d rather not cook, our staff will be happy to whip up some delicious food for you.",
    },
  ],
  balangan: {
    title: "Balangan Beach, Bukit Peninsula",
    text: "Balangan offers a more authentic and charming experience than the more developed areas of South Bali, like Canggu or Seminyak. With its lush greenery and relaxed vibe, it's a place where nature still thrives, just a short drive from the lively atmosphere of Uluwatu.",
    surf: "With its long, consistent waves, Balangan Beach is one of the best surf spots in South Bali, welcoming surfers of all levels, from beginners to advanced. The golden sandy beach and small local warungs invite you to relax and enjoy Indonesian dishes.",
    photos: [
      { src: "hero-beach", alt: "Balangan Beach from above" },
      { src: "cliff-bay", alt: "The Balangan cliffs and bay" },
      { src: "sunset-cliffs", alt: "Sunset from the Balangan cliffs" },
    ],
    distances: [
      { place: "Nirmala (supermarket)", min: 2 },
      { place: "Balangan Beach", min: 6 },
      { place: "Dreamland Beach", min: 9 },
      { place: "Bingin Beach", min: 14 },
      { place: "Padang Beach", min: 20 },
      { place: "Pura Luhur Uluwatu (temple)", min: 25 },
      { place: "Nyang Nyang Beach", min: 27 },
      { place: "International airport", min: 35 },
    ],
  },
  closing: { title: "No surf? No yoga? No problem, just stay with us!", text: "Rooms are available for a minimum of 2 nights." },
};

export const HIRE = {
  head: {
    title: "Book the Totem house for your group",
    text: "Book the entire venue, offering your group (up to 10 participants) an ideal space for wellness retreats or tailor-made events.",
  },
  included: {
    title: "What is included?",
    items: [
      "5 twin or double rooms with air conditioning, private bathroom, and terrace/balcony",
      "Yoga shala with fan (up to 11 mats)",
      "11 yoga mats, 22 blocks, 11 straps, and 11 bolsters",
      "Music system available for your yoga practice",
      "Shared kitchen for 10 people",
      "Swimming pool",
      "Ice bath (to be confirmed)",
      "High-speed Wi-Fi (400 Mbps)",
      "Towels",
      "Fresh drinking water",
      "Tea and coffee facilities",
      "Daily room cleaning (upon request)",
      "Dedicated staff members",
      "Breakfast & lunch (available upon request for an additional charge)",
    ],
    photos: [
      { src: "hero-shala", alt: "The bamboo yoga shala" },
      { src: "pool-garden", alt: "Pool and garden" },
      { src: "dining-pool", alt: "Dining table looking out to the pool" },
      { src: "lounge-bench", alt: "Outdoor lounge bench" },
    ],
  },
  catering: {
    title: "Catering",
    text: "Breakfast and lunch can also be provided during your stay at Totem. We can adjust the menu together before your arrival if needed.",
    price: "IDR 100 000",
    priceNote: "Price is per person and per meal",
    breakfast: {
      always: ["3 mini pastries with butter and jam", "Fresh juice: fruits of the day", "Hot drink: tea or coffee"],
      choiceA: ["Scrambled or fried eggs with bread, sliced avocado", "An avocado toast with a poached egg on top"],
      choiceB: ["A tropical fruit salad", "Granola with regular or dairy-free yogurt and fruit"],
    },
    lunch: [
      { name: "Mi Goreng", text: "Fried noodles with vegetables, meat, and eggs", veg: "Fried noodles with vegetables, tofu, and tempeh" },
      { name: "Satay", text: "Grilled meat skewers with peanut sauce", veg: "Grilled tofu or tempeh skewers with peanut sauce" },
      { name: "Nasi Campur", text: "Mixed rice with various side dishes", veg: "Mixed rice with tempeh, tofu, vegetables, and fried sambal" },
      { name: "Soto", text: "Traditional soup with meat and vegetables", veg: "Traditional soup with tofu, vegetables, and vermicelli" },
      { name: "Gado-Gado", text: "Vegetable salad with peanut sauce" },
      { name: "Rendang", text: "Spicy, slow-cooked beef in coconut milk", veg: "Spicy, slow-cooked jackfruit or tempeh in coconut milk" },
    ],
    desserts: "Dadar Gulung (green pandan crêpes with grated coconut and palm sugar), Pisang Goreng (fried bananas), Kolak (bananas cooked in coconut milk with palm sugar) or tropical fruits of the day. Drinks: water with Es Kelapa, Es Teh or Es Jeruk.",
    note: "The menu is subject to change depending on availability.",
  },
  closing: {
    title: "Looking for extra accommodation?",
    text: "Need additional accommodation for accompanying guests? Feel free to contact us so we can propose suitable solutions.",
  },
};

export const ABOUT = {
  head: {
    title: "About Totem",
    text: "Our guesthouse in Balangan, South Bali: a welcoming and intimate space where you can practice yoga and surf in a warm and friendly atmosphere.",
  },
  story: {
    title: "Creating my dream place in Bali",
    paras: [
      "When I arrived in Bali alone in 2022, my goal for the first few weeks of my long stay was to practice yoga daily and perhaps even try surfing, despite being a complete beginner.",
      "However, finding a place that offered both activities in a friendly, intimate, and affordable setting wasn’t easy. That’s why I’ve now decided to create the kind of space I would have loved to discover when I set foot on the island of the Gods.",
    ],
    sign: "Elen, founder",
  },
  team: {
    title: "The people behind Totem",
    people: [
      { name: "Pin", role: "Head Chef", img: "pin", alt: "Pin, Totem's head chef", pos: "50% 30%" },
      { name: "Aka", role: "Surf coach, Dawn Patrol", img: "aka-surf", alt: "Aka, surf coach from Dawn Patrol, paddling on his board", pos: "45% 50%" },
      { name: "Sugi", role: "Housekeeper", img: "sugi", alt: "Sugi, Totem's housekeeper", pos: "50% 30%" },
      { name: "Bryan", role: "Yoga Teacher", img: "bryan", alt: "Bryan, yoga teacher, meditating on a rock", pos: "50% 35%" },
    ],
  },
  life: {
    title: "Life at Totem",
    photos: [
      { src: "balcony-talk", alt: "Two guests talking on the shala balcony" },
      { src: "shala-mat", alt: "A guest holding a yoga mat in the shala" },
      { src: "lunch-table", alt: "Guests sharing lunch" },
      { src: "shala-stretch", alt: "Two guests stretching at the shala's arched door" },
      { src: "shala-updog", alt: "A guest in upward dog in the shala" },
      { src: "mat-roll", alt: "Rolling out a yoga mat on the shala floor" },
    ],
  },
  closing: { title: "Come ready to enjoy, relax and take time for yourself.", text: "Pick your Monday on our booking page and check availability in a few taps." },
};
