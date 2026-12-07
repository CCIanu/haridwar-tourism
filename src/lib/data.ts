export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  duration: string;
  priceFrom: number;
  destination: string[];
  category: string[];
  rating: number;
  image: string;
  imageAlt?: string;
  badge: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  longDescription?: string[];
  placesCovered?: { name: string; description: string }[];
  bestTimeToVisit?: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  shortDescription: string;
  pickup: string;
  accommodation: string;
  optionalActivities: string[];
  importantInfo: string[];
  faq: { question: string; answer: string }[];
  popular?: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  category: string;
  seating: number;
  luggage: string;
  fuel: string;
  cityRate: number;
  outstationRate: number;
  airportRate: number;
  dayPackageRate: number;
  image: string;
  features: string[];
  popular?: boolean;
}

export interface TempoTraveller {
  id: string;
  name: string;
  seating: number;
  luggage: string;
  ac: boolean;
  vehicleType: string;
  airportTransferRate: number;
  localPackageRate: number;
  outstationRate: number;
  image: string;
}

export { allWaterExperiences, boatExperiences, getBoatDestinationExperiences, getBoatExperience, getPublicBoatExperiences, getPublicWaterPackages, getWaterExperience, raftingExperiences, waterActivities } from "@/lib/water-experiences";
export type { ActivityType, AvailabilityStatus, BoatExperience, BoatRidePackage, BookingAdvance, Currency, Difficulty, ExperienceMode, ISODate, Money, OtherWaterActivity, ParticipantMode, PricingUnit, RaftingExperience, WaterActivityCategory, WaterActivityType, WaterDestination, WaterExperienceBase, WaterExperienceFaq, WaterPackageCategory, WaterRegion } from "@/lib/water-experiences";

export interface Guide {
  id: string;
  slug: string;
  name: string;
  languages: string[];
  experience: string;
  specialization: string[];
  rating: number;
  hourlyRate: number;
  availability: string;
  image: string;
  verified?: boolean;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  attractions: string[];
  thingsToDo: string[];
  howToReach: string[];
  bestTime: string;
  suggestedDuration: string;
  tours: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  trip: string;
  quote: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface LocalPlace {
  slug: string;
  title: string;
  summary: string;
  image: string;
  quickFacts: { label: string; value: string }[];
  sections: { heading: string; content: string[] }[];
}

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Haridwar Darshan", href: "/tours?category=spiritual" },
  { label: "Cab Rental", href: "/cab-rental" },
  { label: "Tempo Traveller", href: "/tempo-traveller" },
  { label: "Boat Ride", href: "/boat-rides" },
  { label: "Water Adventures", href: "/water-adventures" },
  { label: "Tour Guides", href: "/tour-guides" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Booking", href: "/booking-lookup" },
  { label: "Travel Blog", href: "/blog" },
  { label: "Travel Guide", href: "/travel-guide" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const trustStats = [
  { value: "500+", label: "Happy Travellers" },
  { value: "50+", label: "Curated Experiences" },
  { value: "24/7", label: "Travel Support" },
  { value: "Local", label: "Tour Experts" },
];

export const quickActions = [
  { label: "Book a Tour", href: "/tours" },
  { label: "Book a Cab", href: "/cab-rental" },
  { label: "Book a Boat", href: "/boat-rides" },
  { label: "Hire a Guide", href: "/tour-guides" },
];

export const tourPackages: TourPackage[] = [
  // {
  //   id: "varanasi-1-day-darshan",
  //   slug: "varanasi-1-day-darshan",
  //   title: "Haridwar Tour Package",
  //   duration: "1 Day",
  //   priceFrom: 1899,
  //   destination: ["Haridwar"],
  //   category: ["Spiritual", "Popular"],
  //   rating: 4.8,
  //   image: "/images/tours/varanasi-1-day.svg",
  //   badge: "Popular",
  //   highlights: ["Har ki paidi", "Temples Darshan", "Ganga Aarti & Ghats Experience","Maa Mansa Devi Temple", "Shri Maa Chandi Devi", "Bharat Mata Mandir"],
  //   itinerary: [
  //     { day: "Day 1", title: "Arrival & temple visit", description: "Pickup from station or airport, local sightseeing and evening aarti." },
  //     { day: "Day 2", title: "Heritage walk", description: "Ghats, rituals and final departure." },
  //   ],
  //   inclusions: ["Cab transfer","Local sightseeing", "Aarti assistance"],
  //   exclusions: ["Meals", "Personal expenses", "Entry tickets"],
  //   shortDescription: "A compact spiritual day covering the city’s most meaningful temples and riverfront rituals.",
  //   pickup: "Varanasi Airport / Railway Station / Hotel",
  //   accommodation: "Recommended optional hotel stay not included.",
  //   optionalActivities: ["Boating at sunrise", "Local food walk"],
  //   importantInfo: ["Temple timings vary by day.", "Carry valid ID for entry."],
  //   faq: [
  //     { question: "Is this suitable for first-time visitors?", answer: "Yes, it is ideal for first-time travellers who want a concise yet rich Varanasi experience." },
  //   ],
  //   popular: true,
  // },


  {
  id: "haridwar-1-day-tour-package",
  slug: "haridwar-one-day-tour-package",
  title: "Haridwar One Day Tour Package",
  duration: "1 Day (approx. 10–12 Hours)",
  priceFrom: 1899,
  destination: ["Har Ki Pauri", "Ganga Aarti", "Mansa Devi & Chandi Devi Darshan"],
  category: ["Spiritual", "Popular", "Pilgrimage", "Family", "Day Tour"],
  rating: 4.8,
  image: "/images/tours/TwilightGhat.png",
  imageAlt: "Ganga Aarti at Har Ki Pauri Haridwar – Haridwar One Day Tour Package by Haridwar Tour Guide",
  badge: "Bestseller",

  // ---------- NEW: SEO meta ----------
  metaTitle: "Haridwar One Day Tour Package @ ₹1899 | Har Ki Pauri & Ganga Aarti",
  metaDescription:
    "Book Haridwar one day tour package from ₹1899 with Haridwar Tour Guide. Cab, local guide, Har Ki Pauri, Ganga Aarti, Mansa Devi, Chandi Devi & Bharat Mata Mandir darshan. Pickup from station or hotel.",
  keywords: [
    "Haridwar tour package",
    "Haridwar one day tour package",
    "Haridwar 1 day tour",
    "Haridwar sightseeing tour",
    "Haridwar local sightseeing by cab",
    "Har Ki Pauri Ganga Aarti tour",
    "Har ki Paidi Haridwar",
    "Mansa Devi Chandi Devi darshan package",
    "Haridwar tour guide",
    "Haridwar taxi for sightseeing",
    "Haridwar temple tour",
    "best Haridwar tour operator"
  ],

  shortDescription:
    "See the spiritual heart of Haridwar in a single day — holy dip at Har Ki Pauri, ropeway darshan of Maa Mansa Devi and Maa Chandi Devi, Bharat Mata Mandir, and a reserved spot for the world-famous evening Ganga Aarti. Private cab, local guide and hotel/station pickup included.",

  // ---------- NEW: long, keyword-rich visible content ----------
  longDescription: [
    "Planning a short trip and wondering how to see the best of Haridwar in one day? Our Haridwar One Day Tour Package is designed for pilgrims, families and first-time visitors who want a smooth, well-paced darshan of the city's most sacred places without worrying about transport, ropeway queues or finding a good spot for the Ganga Aarti.",
    "Haridwar, meaning 'Gateway to God', is one of the seven holiest cities of Hinduism (Sapta Puri) and the place where the Ganga leaves the Himalayas and enters the plains. It is also one of the four sites of the Kumbh Mela. For centuries, devotees have come here to bathe in the holy Ganga, seek blessings at the Siddh Peeth temples on the surrounding hills, and witness the glowing evening aarti on the ghats.",
    "With Haridwar Tour Guide, a local team based in Haridwar, you get a comfortable private cab, an experienced local guide who explains the history and legends of every temple, and help with ropeway tickets and aarti seating — so you can focus on your darshan. We also offer Rishikesh sightseeing, Devprayag trips, Ganga boat rides and Uttarakhand Char Dham Yatra packages, so this day tour can easily be extended."
  ],

  highlights: [
    "Holy dip & darshan at Har Ki Pauri (Brahmakund)",
    "Evening Ganga Aarti with guided seating assistance",
    "Maa Mansa Devi Temple by ropeway (Bilwa Parvat)",
    "Shri Maa Chandi Devi Temple by ropeway (Neel Parvat)",
    "8-storey Bharat Mata Mandir",
    "Private AC cab + local Haridwar guide",
    "Pickup & drop from Haridwar Railway Station, bus stand or hotel"
  ],

  // ---------- NEW: detailed place descriptions (great for ranking on place-name searches) ----------
  placesCovered: [
    {
      name: "Har Ki Pauri (Har ki Paidi)",
      description:
        "Har Ki Pauri, literally 'the steps of Lord Hari (Vishnu)', is the most sacred ghat in Haridwar and the spiritual centre of the city. According to tradition, it was built by King Vikramaditya in memory of his brother Bharthari, who meditated on the banks of the Ganga here. The most revered spot, Brahmakund, is believed to be one of the places where drops of amrit (nectar) fell during the Samudra Manthan, and a stone on the ghat wall is worshipped as the footprint of Lord Vishnu. Taking a dip here is believed to wash away sins, which is why lakhs of devotees gather during Kumbh, Ardh Kumbh, Kanwar Yatra and festivals like Ganga Dussehra. Your guide will help you with a safe holy dip (chains and railings are provided at the ghats), puja and offering of diyas to Maa Ganga."
    },
    {
      name: "Ganga Aarti & Ghats Experience",
      description:
        "The Ganga Aarti at Har Ki Pauri is one of the most moving spiritual experiences in India. Every evening around sunset, priests in saffron perform the aarti with large multi-tiered brass lamps while bells, conch shells and devotional chants fill the air, and thousands of leaf-boat diyas (deepdaan) float down the river. Because the ghats get very crowded, our team plans your arrival early so you get a good viewing spot. Before the aarti, you can walk along the ghats, see the Ganga's swift flow, visit small shrines like the Ganga Mandir and shop for rudraksha, prasad and puja items in the nearby bazaars. Aarti timing shifts with the season, and your guide will confirm the exact time on the day."
    },
    {
      name: "Maa Mansa Devi Temple",
      description:
        "Perched on top of Bilwa Parvat in the Shivalik Hills, Maa Mansa Devi Temple is one of the Siddh Peeths of Haridwar — temples where heartfelt wishes are believed to be fulfilled. 'Mansa' means wish, and devotees tie sacred threads on the tree in the temple complex as they pray, returning to untie them once their wish comes true. The goddess is revered as a form of Shakti. You can reach the temple by the ropeway (udan khatola), which also gives a beautiful aerial view of Haridwar and the Ganga, or by the trekking path for those who prefer to walk. Our guide helps you with ropeway tickets to keep waiting time low."
    },
    {
      name: "Shri Maa Chandi Devi Temple",
      description:
        "Located on Neel Parvat on the eastern bank of the Ganga, Shri Maa Chandi Devi Temple is dedicated to Goddess Chandi, a fierce form of Durga who, according to legend, slew the demons Chanda-Munda and Shumbha-Nishumbha here. The main idol is traditionally believed to have been established by Adi Shankaracharya, and the present temple was built in 1929 by Suchat Singh, the King of Kashmir. Along with Mansa Devi and Maya Devi, it forms the 'Siddh Peeth triangle' of Haridwar. A separate ropeway takes you up through forested hills with views of the river and the Rajaji National Park area."
    },
    {
      name: "Bharat Mata Mandir",
      description:
        "Bharat Mata Mandir is a unique eight-storey temple dedicated not to a single deity but to Mother India. Founded by Swami Satyamitranand Giri and inaugurated in 1983, each floor celebrates a different part of India's heritage — freedom fighters and martyrs, great women of India, saints of various traditions, and deities of different faiths — with the idol of Bharat Mata on the ground floor. The top floor offers a lovely view of Haridwar. It is a peaceful, educational stop, especially enjoyable for families and children."
    }
  ],

  itinerary: [
    {
      day: "Day 1 – Morning",
      title: "Pickup & Holy Dip at Har Ki Pauri",
      description:
        "Pickup from Haridwar Railway Station, bus stand or your hotel by private cab. Start the day with a holy dip, puja and darshan at Har Ki Pauri and Brahmakund, with your local guide explaining the legends of the ghat."
    },
    {
      day: "Day 1 – Late Morning",
      title: "Maa Mansa Devi Temple by Ropeway",
      description:
        "Ride the ropeway up Bilwa Parvat for darshan at Maa Mansa Devi, one of Haridwar's Siddh Peeths. Tie the sacred wish thread and enjoy panoramic views of the city."
    },
    {
      day: "Day 1 – Afternoon",
      title: "Chandi Devi Darshan & Lunch Break",
      description:
        "Drive across the Ganga to Neel Parvat and take the ropeway to Shri Maa Chandi Devi Temple. Break for lunch at a recommended vegetarian restaurant (at own cost)."
    },
    {
      day: "Day 1 – Late Afternoon",
      title: "Bharat Mata Mandir",
      description:
        "Visit the eight-storey Bharat Mata Mandir and explore its floors dedicated to India's freedom fighters, saints and deities. Optional stops nearby on request."
    },
    {
      day: "Day 1 – Evening",
      title: "Ganga Aarti at Har Ki Pauri & Drop",
      description:
        "Reach Har Ki Pauri early for a good spot, offer a diya (deepdaan) and witness the grand evening Ganga Aarti. After the aarti, drop back to your hotel, railway station or bus stand."
    }
  ],

  inclusions: [
    "Private AC cab for full-day sightseeing (as per group size)",
    "Experienced local Haridwar tour guide",
    "Pickup & drop from Haridwar Railway Station / bus stand / hotel",
    "Ganga Aarti seating & ghat assistance",
    "Help with ropeway ticket booking",
    "Driver allowance, fuel, parking & toll"
  ],
  exclusions: [
    "Ropeway tickets (Mansa Devi & Chandi Devi)",
    "Meals and beverages",
    "Puja samagri, pandit dakshina & donations",
    "Hotel stay",
    "Personal expenses and anything not mentioned in inclusions"
  ],

  pickup: "Haridwar Railway Station / Haridwar Bus Stand / Any hotel in Haridwar (Dehradun Airport pickup on request at extra cost)",
  accommodation: "Not included. We can arrange budget, mid-range or Ganga-view hotels near Har Ki Pauri on request.",
  optionalActivities: [
    "Ganga boat ride",
    "Rishikesh sightseeing (Laxman Jhula, Ram Jhula, Triveni Ghat aarti)",
    "Devprayag Sangam day trip",
    "Maya Devi Temple & Daksh Prajapati Temple (Kankhal)",
    "Extend to Uttarakhand Char Dham Yatra"
  ],

  // NEW
  bestTimeToVisit:
    "Haridwar can be visited all year. October to April offers the most pleasant weather. Expect very large crowds during Kanwar Yatra (Sawan), Kumbh/Ardh Kumbh and major snan festivals — book early on these dates.",

  importantInfo: [
    "Temple, ropeway and aarti timings vary by season and festivals; your guide will confirm on the day.",
    "Ropeways may be closed temporarily for maintenance or bad weather.",
    "Wear modest clothing and comfortable footwear; footwear must be removed at temples and ghats.",
    "Carry a valid photo ID.",
    "Keep a spare set of clothes if you plan to take a holy dip; always hold the safety chains at the ghats.",
    "Itinerary order may change based on crowd and traffic to save time."
  ],

  faq: [
    {
      question: "Can I cover Haridwar in one day?",
      answer:
        "Yes. Haridwar's main attractions — Har Ki Pauri, Mansa Devi, Chandi Devi, Bharat Mata Mandir and the evening Ganga Aarti — can be comfortably covered in one day with a private cab and a guide who knows the ropeway and crowd timings."
    },
    {
      question: "What is the price of the Haridwar one day tour package?",
      answer:
        "Our Haridwar one day tour package starts from ₹1899. The final price depends on group size and cab type. Contact Haridwar Tour Guide for a quote."
    },
    {
      question: "What time is the Ganga Aarti at Har Ki Pauri?",
      answer:
        "The Ganga Aarti is held every evening around sunset, so the time changes with the season. We plan your day to reach the ghat early for good seating."
    },
    {
      question: "Are ropeway tickets for Mansa Devi and Chandi Devi included?",
      answer:
        "Ropeway tickets are paid separately, but our guide helps you book them to reduce waiting time."
    },
    {
      question: "Is this tour suitable for elderly people and families?",
      answer:
        "Yes. The ropeways avoid steep climbs, and the cab takes you close to each site. Let us know in advance if anyone needs extra assistance."
    },
    {
      question: "Do you provide pickup from Haridwar Railway Station?",
      answer:
        "Yes, pickup and drop from Haridwar Railway Station, the bus stand or any hotel in Haridwar is included."
    },
    {
      question: "Can I add Rishikesh to this tour?",
      answer:
        "Yes. We offer Haridwar–Rishikesh combo tours and can also plan Devprayag trips, boat rides and Char Dham Yatra packages."
    }
  ],

  popular: true,
},


  // {
  //   id: "varanasi-2-days-1-night",
  //   slug: "varanasi-2-days-1-night",
  //   title: "Haridwar Rishikesh Tour Package",
  //   duration: "2 Days / 1 Night",
  //   priceFrom: 3999,
  //   destination: ["Haridwar", "Rishikesh"],
  //   category: ["Bestseller", "Pilgrimage"],
  //   rating: 4.9,
  //   image: "/images/tours/varanasi-2d.svg",
  //   badge: "Bestseller",
  //   highlights: ["Temple darshan", "Boat ride", "Sarnath visit"],
  //   itinerary: [
  //     { day: "Day 1", title: "Arrival & Ganga Aarti", description: "Hotel check-in, evening ghat walk and aarti viewing." },
  //     { day: "Day 2", title: "Temple circuit & Sarnath", description: "Kashi Vishwanath, Dashashwamedh and Buddhist heritage in Sarnath." },
  //   ],
  //   inclusions: ["Private cab", "Hotel assistance", "Guide support"],
  //   exclusions: ["Accommodation charges", "Temple fees", "Extra beverages"],
  //   shortDescription: "A balanced spiritual route for travellers who want deeper local immersion without rushing.",
  //   pickup: "Varanasi Airport / Railway Station",
  //   accommodation: "Suggested one-night stay in a central hotel, not included in base package.",
  //   optionalActivities: ["Sunrise boat ride", "Local shopping"],
  //   importantInfo: ["Timings may change with seasonal rituals.", "Advance booking recommended for weekends."],
  //   faq: [
  //     { question: "Does this include a boat ride?", answer: "Optional boat rides can be added based on your preference and available schedules." },
  //   ],
  //   popular: true,
  // },


{
  id: "haridwar-rishikesh-2-days-1-night",
  slug: "haridwar-rishikesh-tour-package-2-days-1-night",
  title: "Haridwar Rishikesh Tour Package",
  duration: "2 Days / 1 Night",
  priceFrom: 3999,
  destination: ["Har Ki Pauri", "Ganga Aarti", "Mansa Devi & Chandi Devi Darshan", "Ram Jhula", "Janki Setu", "Lakshman Jhula", "Trimbakeshwar Temple", "Tapovan", "Triveni Ghat"],
  category: ["Bestseller", "Pilgrimage", "Spiritual", "Family", "Weekend Getaway"],
  rating: 4.9,
  image: "/images/tours/haridwar-rishikesh.png",
  imageAlt: "Ram Jhula and Ganga river in Rishikesh – Haridwar Rishikesh Tour Package by Haridwar Tour Guide",
  badge: "Bestseller",

  // ---------- NEW: SEO meta ----------
  metaTitle: "Haridwar Rishikesh Tour Package 2 Days @ ₹3999 | Haridwar Tour Guide",
  metaDescription:
    "Book Haridwar Rishikesh tour package 2 days 1 night from ₹3999. Private cab, local guide, Har Ki Pauri Ganga Aarti, Mansa Devi, Chandi Devi, Ram Jhula, Janki Setu, Triveni Ghat aarti. Hotel booking available.",
  keywords: [
    "Haridwar Rishikesh tour package",
    "Haridwar Rishikesh 2 days tour package",
    "Haridwar Rishikesh 2 days 1 night",
    "Haridwar Rishikesh sightseeing by cab",
    "Haridwar Rishikesh taxi package",
    "Rishikesh sightseeing tour",
    "Har ki Pauri Ganga Aarti",
    "Har ki Paidi Haridwar",
    "Triveni Ghat aarti Rishikesh",
    "Ram Jhula Lakshman Jhula tour",
    "Haridwar tour guide",
    "best travel agency in Haridwar",
    "Uttarakhand tour package"
  ],

  shortDescription:
    "Two sacred cities on the banks of the Ganga in one well-planned trip. Day 1: Har Ki Pauri, Mansa Devi and Chandi Devi by ropeway, Bharat Mata Mandir and the grand Ganga Aarti in Haridwar. Day 2: Rishikesh's Ram Jhula, Janki Setu, Lakshman Jhula, Trimbakeshwar Temple, Tapovan and the evening aarti at Triveni Ghat. Private cab, local guide and pickup included.",

  // ---------- NEW: long, keyword-rich visible content ----------
  longDescription: [
    "Haridwar and Rishikesh, just about 25 km apart, are the two most loved spiritual destinations of Uttarakhand, and the perfect pair for a short pilgrimage or weekend trip. Our Haridwar Rishikesh Tour Package (2 Days / 1 Night) covers the essential temples, ghats and bridges of both cities at a comfortable pace, with two of the most beautiful Ganga Aartis in India: Har Ki Pauri in Haridwar and Triveni Ghat in Rishikesh.",
    "Haridwar, the 'Gateway to God', is one of the seven holy cities (Sapta Puri) and a Kumbh Mela site where the Ganga enters the plains. Rishikesh, at the foothills of the Himalayas, is known worldwide as the Yoga Capital of the World, famous for its ashrams, suspension bridges, riverside cafes and adventure activities like river rafting.",
    "Haridwar Tour Guide is a local travel agency based in Haridwar offering sightseeing tours, cab booking, hotel booking, local guides and Ganga boat rides across Haridwar, Rishikesh, Devprayag and the Uttarakhand Char Dham Yatra. Our drivers and guides know the ropeway timings, crowd patterns and best aarti spots, so you spend your time on darshan, not in queues."
  ],

  highlights: [
    "Holy dip & darshan at Har Ki Pauri (Brahmakund), Haridwar",
    "Maa Mansa Devi & Shri Maa Chandi Devi temples by ropeway",
    "8-storey Bharat Mata Mandir",
    "Evening Ganga Aarti at Har Ki Pauri",
    "Ram Jhula, Janki Setu & Lakshman Jhula in Rishikesh",
    "13-storey Trimbakeshwar Temple & Tapovan",
    "Evening Ganga Aarti at Triveni Ghat, Rishikesh",
    "Private cab, local guide & station/hotel pickup",
    "Hotel booking assistance in Haridwar or Rishikesh"
  ],

  // ---------- NEW: detailed place descriptions ----------
  placesCovered: [
    // ---- Haridwar ----
    {
      name: "Har Ki Pauri (Har ki Paidi), Haridwar",
      description:
        "Har Ki Pauri, meaning 'the steps of Lord Hari (Vishnu)', is the holiest ghat of Haridwar. Tradition says it was built by King Vikramaditya in memory of his brother Bharthari, who meditated here on the banks of the Ganga. Its most sacred spot, Brahmakund, is believed to be one of the places where drops of amrit fell during the Samudra Manthan, and a footprint of Lord Vishnu is worshipped on the ghat wall. Pilgrims come here for a holy dip, Ganga puja, mundan and asthi visarjan rituals, and the ghat is the centre of the Kumbh Mela and Kanwar Yatra. Safety chains along the ghat help devotees bathe safely in the swift current."
    },
    {
      name: "Ganga Aarti & Ghats Experience, Haridwar",
      description:
        "Every evening around sunset, priests at Har Ki Pauri perform the Ganga Aarti with large multi-tiered brass lamps, accompanied by bells, conch shells and Vedic chants, while thousands of leaf-boat diyas float down the river. It is one of the most powerful spiritual sights in India. Since the ghats fill up quickly, we plan to arrive early for a good viewing spot. Before the aarti, you can stroll the ghats and nearby bazaars for rudraksha, prasad and puja items. Aarti time changes with the season and is confirmed on the day."
    },
    {
      name: "Maa Mansa Devi Temple, Haridwar",
      description:
        "Located on top of Bilwa Parvat in the Shivalik Hills, Maa Mansa Devi Temple is one of Haridwar's Siddh Peeths, temples where sincere wishes are believed to be fulfilled. 'Mansa' means wish, and devotees tie sacred threads on the tree in the temple premises while praying, returning to untie them when the wish comes true. The ropeway (udan khatola) ride to the temple offers a stunning aerial view of Haridwar and the Ganga."
    },
    {
      name: "Shri Maa Chandi Devi Temple, Haridwar",
      description:
        "Standing on Neel Parvat across the Ganga, Shri Maa Chandi Devi Temple honours Goddess Chandi, a fierce form of Durga who, according to legend, destroyed the demons Chanda-Munda and Shumbha-Nishumbha here. The main idol is traditionally believed to have been installed by Adi Shankaracharya, and the present temple was built in 1929 by Suchat Singh, King of Kashmir. Together with Mansa Devi and Maya Devi it forms the Siddh Peeth triangle of Haridwar, and a separate ropeway takes you up through forested hills."
    },
    {
      name: "Bharat Mata Mandir, Haridwar",
      description:
        "Bharat Mata Mandir is an eight-storey temple dedicated to Mother India, founded by Swami Satyamitranand Giri and inaugurated in 1983. Each floor celebrates a part of India's heritage, including freedom fighters, great women of India, saints of many traditions and deities of different faiths, with the idol of Bharat Mata on the ground floor. The top floor gives a fine view of Haridwar, and families and children especially enjoy this stop."
    },
    // ---- Rishikesh ----
    {
      name: "Ram Jhula, Rishikesh",
      description:
        "Ram Jhula is the iconic iron suspension bridge over the Ganga that connects Sivananda Nagar with Swargashram, home to many of Rishikesh's famous ashrams and temples. Completed in 1986, it is one of the most photographed landmarks of Rishikesh. Walking across the swaying bridge, you get wide views of the turquoise Ganga, the ghats and the hills, along with plenty of cafes, bookshops and stalls on either side."
    },
    {
      name: "Janki Setu, Rishikesh",
      description:
        "Janki Setu is the newer suspension bridge between Ram Jhula and Lakshman Jhula, connecting Muni Ki Reti with the Swargashram side. Named after Goddess Sita (Janki), it now serves as a key crossing point across the Ganga for pilgrims and tourists and offers lovely river and hill views, especially in the evening."
    },
    {
      name: "Lakshman Jhula, Rishikesh",
      description:
        "Lakshman Jhula is the most famous landmark of Rishikesh. According to the Ramayana, Lord Lakshman crossed the Ganga here on a bridge of jute ropes. The iron suspension bridge seen today was built in the late 1920s and became a symbol of Rishikesh. The area around it is lined with temples, ashrams, cafes and shops, and the bridge is a classic spot for photos of the Ganga flowing through the hills."
    },
    {
      name: "Trimbakeshwar Temple (Tera Manzil Mandir), Rishikesh",
      description:
        "Right next to Lakshman Jhula stands the striking 13-storey Trimbakeshwar Temple, also known as Tera Manzil Mandir. Each floor houses shrines to different Hindu deities, and as you climb higher, the views of Lakshman Jhula, the Ganga and the surrounding hills keep getting better. It is one of the most recognisable buildings in Rishikesh's skyline."
    },
    {
      name: "Tapovan, Rishikesh",
      description:
        "Tapovan is the peaceful area above Lakshman Jhula, named for 'tapasya' (penance) — legend says Lord Lakshman meditated here. Today it is a hub of yoga schools, meditation centres, organic cafes and guesthouses, popular with Indian and international travellers. It is a great place to relax, enjoy a riverside cafe, or book yoga sessions and white-water rafting nearby."
    },
    {
      name: "Triveni Ghat, Rishikesh",
      description:
        "Triveni Ghat is the largest and most sacred ghat in Rishikesh, believed to be the symbolic meeting point of the Ganga, Yamuna and Saraswati. Devotees take holy dips and perform rituals here, and the evening Ganga Aarti, with lamps, chants and floating diyas, is a calmer and more intimate experience than Haridwar's — the perfect way to end your trip."
    }
  ],

  itinerary: [
    {
      day: "Day 1",
      title: "Haridwar Darshan – Har Ki Pauri, Mansa Devi, Chandi Devi & Ganga Aarti",
      description:
        "Pickup from Haridwar Railway Station, bus stand or hotel by private cab. Begin with a holy dip and puja at Har Ki Pauri and Brahmakund. Take the ropeway to Maa Mansa Devi on Bilwa Parvat, then cross the Ganga for Shri Maa Chandi Devi on Neel Parvat. After lunch (own cost), visit the eight-storey Bharat Mata Mandir. In the evening, reach Har Ki Pauri early for the grand Ganga Aarti and deepdaan. Overnight stay in Haridwar (hotel booking available on request)."
    },
    {
      day: "Day 2",
      title: "Rishikesh Sightseeing – Ram Jhula, Janki Setu, Lakshman Jhula, Tapovan & Triveni Ghat Aarti",
      description:
        "After breakfast, drive to Rishikesh (about 1 hour). Walk across Ram Jhula and Janki Setu, explore the ashrams and ghats of Swargashram, and visit the Lakshman Jhula area and the 13-storey Trimbakeshwar Temple. Relax in Tapovan's riverside cafes or add optional rafting or a boat ride. In the evening, attend the Ganga Aarti at Triveni Ghat, then drop at Haridwar/Rishikesh railway station, bus stand or hotel."
    }
  ],

  inclusions: [
    "Private AC cab for both days (as per group size)",
    "Haridwar–Rishikesh transfer",
    "Experienced local guide for sightseeing",
    "Pickup & drop from Haridwar Railway Station / bus stand / hotel",
    "Ganga Aarti seating & ghat assistance",
    "Help with ropeway ticket booking",
    "Driver allowance, fuel, parking & toll"
  ],
  exclusions: [
    "Hotel accommodation (can be booked on request)",
    "Ropeway tickets (Mansa Devi & Chandi Devi)",
    "Meals and beverages",
    "Puja samagri, pandit dakshina & donations",
    "River rafting, boat ride and other adventure activities",
    "Personal expenses and anything not listed in inclusions"
  ],

  pickup: "Haridwar Railway Station / Haridwar Bus Stand / Any hotel in Haridwar or Rishikesh (Dehradun Airport pickup on request at extra cost)",
  accommodation:
    "Not included in the base price. We can book budget, mid-range or Ganga-view hotels in Haridwar or Rishikesh to suit your budget.",
  optionalActivities: [
    "Ganga boat ride in Haridwar",
    "White-water river rafting in Rishikesh",
    "Yoga & meditation session in Rishikesh",
    "Neelkanth Mahadev Temple visit",
    "Devprayag Sangam day trip",
    "Extend to Uttarakhand Char Dham Yatra"
  ],

  // NEW
  bestTimeToVisit:
    "Haridwar and Rishikesh can be visited all year. October to April has the most pleasant weather; March–June and late September–November are the usual rafting seasons. Expect heavy crowds during Kanwar Yatra (Sawan), Kumbh/Ardh Kumbh and major snan festivals — book early on these dates.",

  importantInfo: [
    "Temple, ropeway and aarti timings vary by season and festivals; your guide will confirm on the day.",
    "Ropeways and some bridges may be closed temporarily for maintenance, safety or weather.",
    "Rafting and adventure activities depend on season and river conditions.",
    "Wear modest clothing and comfortable footwear; footwear is removed at temples and ghats.",
    "Carry a valid photo ID for hotel check-in.",
    "Advance booking is recommended for weekends, holidays and festivals.",
    "Itinerary order may change based on crowd and traffic."
  ],

  faq: [
    {
      question: "Is 2 days enough for Haridwar and Rishikesh?",
      answer:
        "Yes. With a private cab and local guide, 2 days is enough to cover the main temples, ghats and bridges of Haridwar and Rishikesh, plus both evening Ganga Aartis."
    },
    {
      question: "What is the price of the Haridwar Rishikesh tour package?",
      answer:
        "Our Haridwar Rishikesh 2 Days / 1 Night package starts from ₹3999. The final price depends on group size, cab type and whether you want us to book your hotel."
    },
    {
      question: "How far is Rishikesh from Haridwar?",
      answer:
        "Rishikesh is about 25 km from Haridwar, usually around 45 minutes to 1 hour by road depending on traffic."
    },
    {
      question: "Which Ganga Aarti is better, Haridwar or Rishikesh?",
      answer:
        "Har Ki Pauri in Haridwar is grand and very crowded, while Triveni Ghat in Rishikesh is calmer and more intimate. This package includes both."
    },
    {
      question: "Is hotel stay included?",
      answer:
        "Hotel stay is not included in the base price, but we can book a hotel in Haridwar or Rishikesh as per your budget."
    },
    {
      question: "Does this include a boat ride or river rafting?",
      answer:
        "Boat rides and river rafting are optional add-ons and can be arranged based on season, river conditions and your preference."
    },
    {
      question: "Can I extend this tour to Devprayag or Char Dham Yatra?",
      answer:
        "Yes. Haridwar Tour Guide offers Devprayag day trips and complete Uttarakhand Char Dham Yatra packages that can be combined with this tour."
    }
  ],

  popular: true,
},











  // {
  //   id: "varanasi-3-days-2-nights",
  //   slug: "varanasi-3-days-2-nights",
  //   title: "Haridwar Rishikesh Devprayag Tour Package",
  //   duration: "3 Days / 2 Nights",
  //   priceFrom: 5999,
  //   destination: ["Haridwar", "Rishikesh", "Devprayag"],
  //   category: ["Family", "Spiritual"],
  //   rating: 4.9,
  //   image: "/images/tours/varanasi-3d.svg",
  //   badge: "Family",
  //   highlights: ["Triveni","Ram & Lakshamn jhula","Har ki paidi", "Temples Darshan", "Ganga Aarti & Ghats Experience", "Devprayag confluence"],
  //   itinerary: [        
  //     { day: "Day 1", title: "Arrival & city introduction", description: "Temple route, ghat walk and evening aarti." },
  //     { day: "Day 2", title: "Kashi core", description: "Vishwanath temple, ghats, local food and heritage stops." },
  //     { day: "Day 3", title: "Sarnath & departure", description: "Buddhist circuit followed by departure transfers." },
  //   ],
  //   inclusions: ["Cab for sightseeing", "Tour coordination", "Local guide support"],
  //   exclusions: ["Meals and hotel", "Optional activities", "Shopping"],
  //   shortDescription: "Ideal for families and pilgrims seeking a relaxed yet complete Kashi experience.",
  //   pickup: "Airport / Station / Hotel",
  //   accommodation: "Accommodation can be arranged upon request.",
  //   optionalActivities: ["Ramnagar Fort visit", "Cultural evening"],
  //   importantInfo: ["Temple visiting hours vary.", "Please share your arrival time in advance."],
  //   faq: [
  //     { question: "Can this be customised?", answer: "Yes, we can tailor the route for temple visits, family travel and group timings." },
  //   ],
  // },



{
  id: "haridwar-rishikesh-devprayag-3-days-2-nights",
  slug: "haridwar-rishikesh-devprayag-tour-package-3-days-2-nights",
  title: "Haridwar Rishikesh Devprayag Tour Package",
  duration: "3 Days / 2 Nights",
  priceFrom: 5999,
  destination: ["Har Ki Pauri", "Ganga Aarti", "Mansa Devi & Chandi Devi Darshan", "Ram Jhula", "Janki Setu", "Lakshman Jhula", "Trimbakeshwar Temple", "Tapovan", "Triveni Ghat", "Devprayag Sangam", "Raghunath Ji Temple", "Chandrabadni Shakti Peeth"],
  category: ["Family", "Spiritual", "Pilgrimage", "Bestseller", "Himalayan Tour"],
  rating: 4.9,
  image: "/images/tours/varanasi-3d.svg",
  imageAlt: "Devprayag Sangam where Alaknanda and Bhagirathi meet to form the Ganga – Haridwar Rishikesh Devprayag Tour Package by Haridwar Tour Guide",
  badge: "Family Favourite",

  // ---------- NEW: SEO meta ----------
  metaTitle: "Haridwar Rishikesh Devprayag Tour Package 3 Days @ ₹5999 | Haridwar Tour Guide",
  metaDescription:
    "Book Haridwar Rishikesh Devprayag tour package 3 days 2 nights from ₹5999. Private cab & local guide for Har Ki Pauri Ganga Aarti, Mansa Devi, Chandi Devi, Ram Jhula, Triveni Ghat, Devprayag Sangam, Raghunath Ji & Chandrabadni temple.",
  keywords: [
    "Haridwar Rishikesh Devprayag tour package",
    "Haridwar Rishikesh Devprayag 3 days tour",
    "Devprayag tour package",
    "Devprayag Sangam tour from Haridwar",
    "Haridwar to Devprayag taxi",
    "Rishikesh to Devprayag cab",
    "Raghunath Ji temple Devprayag",
    "Chandrabadni temple tour",
    "Haridwar Rishikesh tour package",
    "Uttarakhand tour package 3 days",
    "Haridwar tour guide",
    "best travel agency in Haridwar"
  ],

  shortDescription:
    "A complete 3-day spiritual journey along the Ganga — from the grand Ganga Aarti at Har Ki Pauri in Haridwar, to the bridges, ashrams and Triveni Ghat of Rishikesh, up into the Garhwal Himalayas to Devprayag Sangam, where the Alaknanda and Bhagirathi unite to become the holy Ganga. Ideal for families and pilgrims, with private cab, local guide and hotel booking support.",

  // ---------- NEW: long, keyword-rich visible content ----------
  longDescription: [
    "If you want to experience the true spiritual journey of the Ganga, our Haridwar Rishikesh Devprayag Tour Package (3 Days / 2 Nights) is made for you. It follows the holy river from the plains of Haridwar, through the yoga capital Rishikesh, up into the mountains to Devprayag — the sacred spot where the Ganga is born from the meeting of two Himalayan rivers.",
    "Haridwar, the 'Gateway to God', is one of the seven holy cities of India and a Kumbh Mela site. Rishikesh, at the foothills of the Himalayas, is world-famous for its ashrams, suspension bridges and evening aarti at Triveni Ghat. Devprayag, in Tehri Garhwal, is the first of the Panch Prayag (five sacred confluences) on the way to Badrinath and is home to the ancient Raghunath Ji Temple. Nearby, the hilltop Shakti Peeth of Maa Chandrabadni and the ancient Kyunkaleshwar Mahadev temple near Pauri complete this beautiful Garhwal pilgrimage.",
    "This route is especially loved by families who want a relaxed but complete experience: holy dips, ropeway darshan, two Ganga Aartis, scenic mountain drives along the Ganga and peaceful temples away from the crowds. Haridwar Tour Guide is a local travel agency based in Haridwar offering cabs, guides, hotel booking, Ganga boat rides and full Uttarakhand Char Dham Yatra packages, so your trip is planned by people who know these roads and temples well."
  ],

  highlights: [
    "Holy dip & darshan at Har Ki Pauri (Brahmakund), Haridwar",
    "Evening Ganga Aarti at Har Ki Pauri",
    "Maa Mansa Devi & Shri Maa Chandi Devi temples by ropeway",
    "Bharat Mata Mandir, Haridwar",
    "Ram Jhula, Janki Setu, Lakshman Jhula & Trimbakeshwar Temple, Rishikesh",
    "Tapovan and Triveni Ghat, Rishikesh",
    "Devprayag Sangam – birthplace of the Ganga",
    "Raghunath Ji Temple & Dashrath Shila, Devprayag",
    "Maa Chandrabadni Shakti Peeth & Kyunkaleshwar Mahadev",
    "Scenic Himalayan drive along the Ganga",
    "Private cab, local guide & hotel booking assistance"
  ],

  // ---------- NEW: detailed place descriptions ----------
  placesCovered: [
    // ---- Haridwar ----
    {
      name: "Har Ki Pauri (Har ki Paidi), Haridwar",
      description:
        "Har Ki Pauri, meaning 'the steps of Lord Hari (Vishnu)', is the holiest ghat of Haridwar. Tradition says it was built by King Vikramaditya in memory of his brother Bharthari, who meditated on the banks of the Ganga here. Its most sacred spot, Brahmakund, is believed to be one of the places where drops of amrit fell during the Samudra Manthan, and a footprint of Lord Vishnu is worshipped on the ghat wall. Pilgrims come for a holy dip, Ganga puja, mundan and asthi visarjan rituals; it is also the centre of the Kumbh Mela and Kanwar Yatra."
    },
    {
      name: "Ganga Aarti & Ghats Experience, Haridwar",
      description:
        "Every evening around sunset, priests at Har Ki Pauri perform the Ganga Aarti with huge multi-tiered brass lamps, bells, conch shells and Vedic chants, while thousands of leaf-boat diyas float down the river. It is one of the most moving spiritual sights in India. We plan an early arrival for a good viewing spot, with time to walk the ghats and nearby bazaars for rudraksha, prasad and puja items."
    },
    {
      name: "Maa Mansa Devi Temple, Haridwar",
      description:
        "On top of Bilwa Parvat in the Shivalik Hills, Maa Mansa Devi Temple is one of Haridwar's Siddh Peeths, where heartfelt wishes are believed to be fulfilled. 'Mansa' means wish, and devotees tie sacred threads on the tree in the temple premises, returning to untie them once the wish comes true. The ropeway (udan khatola) gives a beautiful aerial view of Haridwar and the Ganga."
    },
    {
      name: "Shri Maa Chandi Devi Temple, Haridwar",
      description:
        "On Neel Parvat across the Ganga, Shri Maa Chandi Devi Temple honours Goddess Chandi, a fierce form of Durga who, according to legend, slew the demons Chanda-Munda and Shumbha-Nishumbha here. The main idol is traditionally believed to have been installed by Adi Shankaracharya, and the present temple was built in 1929 by Suchat Singh, King of Kashmir. With Mansa Devi and Maya Devi it forms the Siddh Peeth triangle of Haridwar."
    },
    {
      name: "Bharat Mata Mandir, Haridwar",
      description:
        "An eight-storey temple dedicated to Mother India, founded by Swami Satyamitranand Giri and inaugurated in 1983. Each floor celebrates a part of India's heritage — freedom fighters, great women of India, saints of many traditions and deities of different faiths — with the idol of Bharat Mata on the ground floor and a fine city view from the top."
    },
    // ---- Rishikesh ----
    {
      name: "Triveni Ghat, Rishikesh",
      description:
        "The largest and most sacred ghat of Rishikesh, believed to be the symbolic meeting point of the Ganga, Yamuna and Saraswati. Devotees take holy dips and perform rituals here, and the evening Ganga Aarti with lamps, chants and floating diyas is calmer and more intimate than Haridwar's."
    },
    {
      name: "Ram Jhula, Rishikesh",
      description:
        "The iconic iron suspension bridge over the Ganga connecting Sivananda Nagar with Swargashram, home to many of Rishikesh's famous ashrams and temples. Completed in 1986, it offers wide views of the turquoise Ganga, the ghats and the hills, with cafes, bookshops and stalls on both sides."
    },
    {
      name: "Janki Setu (Janki Bridge), Rishikesh",
      description:
        "The newer suspension bridge between Ram Jhula and Lakshman Jhula, connecting Muni Ki Reti with the Swargashram side. Named after Goddess Sita (Janki), it is now a key crossing point over the Ganga, with lovely river and hill views, especially in the evening."
    },
    {
      name: "Lakshman Jhula, Rishikesh",
      description:
        "Rishikesh's most famous landmark. According to the Ramayana, Lord Lakshman crossed the Ganga here on a bridge of jute ropes. The iron suspension bridge seen today was built in the late 1920s and became the symbol of Rishikesh. The area around it is lined with temples, ashrams, cafes and shops."
    },
    {
      name: "Trimbakeshwar Temple (Tera Manzil Mandir), Rishikesh",
      description:
        "Beside Lakshman Jhula stands the striking 13-storey Trimbakeshwar Temple, also known as Tera Manzil Mandir. Each floor has shrines to different Hindu deities, and the higher you climb, the better the views of Lakshman Jhula, the Ganga and the hills."
    },
    {
      name: "Tapovan, Rishikesh",
      description:
        "The peaceful area above Lakshman Jhula, named for 'tapasya' (penance) — legend says Lord Lakshman meditated here. Today it is a hub of yoga schools, meditation centres, riverside cafes and guesthouses, and a good base for rafting and yoga sessions."
    },
    // ---- Devprayag & Garhwal ----
    {
      name: "Devprayag Sangam",
      description:
        "Devprayag is where the Alaknanda, flowing down from Badrinath, meets the Bhagirathi, flowing from Gangotri, and from this point the river is called the Ganga. You can clearly see the two rivers of different colours merging into one. Devprayag is the first of the Panch Prayag, the five sacred confluences of the Alaknanda, and is considered as holy as Prayagraj. Pilgrims take a holy dip at the Sangam ghat (with safety chains), perform shraddh and pind daan rituals, and many traditional priests (pandas) of Badrinath Dham live here."
    },
    {
      name: "Raghunath Ji Temple, Devprayag",
      description:
        "Above the Sangam stands the ancient Raghunath Ji Temple, dedicated to Lord Rama. According to local belief, Lord Rama performed penance at Devprayag after the war with Ravana, and the temple is traditionally associated with Adi Shankaracharya. Built of large stone blocks in classic Garhwal style, it is the spiritual heart of Devprayag and one of the most important Rama temples in the Himalayas."
    },
    {
      name: "Suspension Bridges & Sangam View, Devprayag",
      description:
        "Devprayag's suspension bridges over the Bhagirathi and Alaknanda connect the different parts of this small hill town. Walking across them gives the best close-up view of the confluence, the old stone houses on the hillside and the deep river gorges — one of the most photogenic spots on the whole route."
    },
    {
      name: "Dashrath Shila (Dashrathachal), Devprayag",
      description:
        "Close to Devprayag lies Dashrath Shila on the Dashrathachal hill, a rock where, according to local tradition, King Dashrath, father of Lord Rama, performed penance. It is a quiet, sacred spot linked with the Ramayana story of Devprayag and is visited by devotees along with Raghunath Ji Temple."
    },
    {
      name: "Maa Chandrabadni Temple",
      description:
        "Perched on Chandrakoot Parvat in Tehri Garhwal, Maa Chandrabadni Temple is a revered Shakti Peeth, where, according to belief, a part of Goddess Sati's body fell. Unlike most temples, there is no idol here; a sacred Shri Yantra is worshipped instead. The hilltop location offers sweeping views of the Garhwal Himalayas, and the temple is especially crowded during Navratri."
    },
    {
      name: "Kyunkaleshwar Mahadev Temple, Pauri",
      description:
        "Kyunkaleshwar (also called Kankaleshwar) Mahadev is an ancient 8th-century Shiva temple near Pauri town, believed to have been established by Adi Shankaracharya. Along with the Shivling in the sanctum, the complex has idols of Parvati, Ganesha and Kartikeya, and a shrine of Lord Rama, Lakshmana and Sita behind the main temple. Its hillside setting gives wonderful views of the Garhwal valleys and Himalayan peaks."
    }
  ],

  itinerary: [
    {
      day: "Day 1",
      title: "Haridwar Darshan – Har Ki Pauri, Mansa Devi, Chandi Devi, Bharat Mata Mandir & Ganga Aarti",
      description:
        "Pickup from Haridwar Railway Station, bus stand or hotel by private cab. Holy dip and puja at Har Ki Pauri, then ropeway darshan at Maa Mansa Devi and Shri Maa Chandi Devi. After lunch (own cost), visit Bharat Mata Mandir. In the evening, attend the grand Ganga Aarti at Har Ki Pauri. Overnight stay in Haridwar."
    },
    {
      day: "Day 2",
      title: "Rishikesh Sightseeing & Drive to Devprayag",
      description:
        "After breakfast, drive to Rishikesh. Visit Triveni Ghat, walk across Ram Jhula and Janki Setu, see the Lakshman Jhula area, the 13-storey Trimbakeshwar Temple and Tapovan. After lunch, take the scenic mountain road along the Ganga to Devprayag. Evening view of the Sangam and darshan at Raghunath Ji Temple. Overnight stay in Devprayag."
    },
    {
      day: "Day 3",
      title: "Devprayag Sangam, Dashrath Shila, Chandrabadni, Kyunkaleshwar & Return",
      description:
        "Morning holy dip at Devprayag Sangam, walk across the suspension bridges for the best confluence views, and visit Dashrath Shila. Drive to the hilltop Shakti Peeth of Maa Chandrabadni, then continue to Kyunkaleshwar Mahadev Temple near Pauri. Return drive to Haridwar / Rishikesh and drop at railway station, bus stand or hotel."
    }
  ],

  inclusions: [
    "Private AC cab for all 3 days (as per group size)",
    "Haridwar – Rishikesh – Devprayag – Chandrabadni – Pauri sightseeing by road",
    "Experienced local guide for Haridwar & Rishikesh sightseeing",
    "Pickup & drop from Haridwar Railway Station / bus stand / hotel",
    "Ganga Aarti seating & ghat assistance",
    "Help with ropeway ticket booking",
    "Driver allowance, fuel, parking & toll"
  ],
  exclusions: [
    "Hotel accommodation (can be booked on request)",
    "Meals and beverages",
    "Ropeway tickets (Mansa Devi & Chandi Devi)",
    "Puja samagri, pandit dakshina, shraddh/pind daan charges & donations",
    "River rafting, boat ride and other optional activities",
    "Shopping and personal expenses"
  ],

  pickup: "Haridwar Railway Station / Haridwar Bus Stand / Any hotel in Haridwar or Rishikesh (Dehradun Airport pickup on request at extra cost)",
  accommodation:
    "Not included in the base price. We can book family-friendly hotels in Haridwar (Night 1) and Devprayag (Night 2) as per your budget, including Ganga-view and river-view options.",
  optionalActivities: [
    "Ganga boat ride in Haridwar",
    "White-water river rafting in Rishikesh",
    "Neelkanth Mahadev Temple visit",
    "Yoga & meditation session in Rishikesh",
    "Shraddh / pind daan puja at Devprayag Sangam",
    "Extend to Uttarakhand Char Dham Yatra (Badrinath, Kedarnath, Gangotri, Yamunotri)"
  ],

  // NEW
  bestTimeToVisit:
    "Haridwar and Rishikesh can be visited all year. For Devprayag and the hill temples, March–June and September–November offer the clearest mountain views and pleasant weather. During the monsoon (July–August), hill roads may face landslides and delays; winters are cold but peaceful.",

  importantInfo: [
    "Temple, ropeway and aarti timings vary by season and festivals; your guide will confirm on the day.",
    "Hill roads beyond Rishikesh are winding; please inform us in advance if anyone suffers from motion sickness.",
    "Monsoon landslides can delay or change the route; the itinerary may be adjusted for safety.",
    "Day 3 involves long mountain drives; an early start is recommended.",
    "Wear modest clothing and comfortable footwear; carry warm clothes for Devprayag and hill temples.",
    "Always hold the safety chains while taking a dip at Har Ki Pauri, Triveni Ghat and Devprayag Sangam.",
    "Please share your arrival time and train/bus details in advance.",
    "Carry a valid photo ID for hotel check-in."
  ],

  faq: [
    {
      question: "Is this Haridwar Rishikesh Devprayag tour suitable for families?",
      answer:
        "Yes. This 3-day tour is planned at a relaxed pace with private cab, ropeways at Haridwar, and short walks at most temples, making it comfortable for families, children and senior citizens."
    },
    {
      question: "What is the price of the Haridwar Rishikesh Devprayag tour package?",
      answer:
        "The package starts from ₹5999. The final price depends on group size, cab type and whether you want us to book hotels in Haridwar and Devprayag."
    },
    {
      question: "How far is Devprayag from Rishikesh?",
      answer:
        "Devprayag is about 70 km from Rishikesh by road along the Badrinath highway, usually a 2.5–3 hour scenic drive depending on road conditions."
    },
    {
      question: "Which rivers meet at Devprayag?",
      answer:
        "The Alaknanda and Bhagirathi rivers meet at Devprayag, and from this confluence onwards the river is known as the Ganga."
    },
    {
      question: "Is hotel stay included?",
      answer:
        "Hotel stay is not included in the base price, but we can book hotels in Haridwar and Devprayag to suit your budget."
    },
    {
      question: "Can this tour be customised?",
      answer:
        "Yes. We can add or remove temples, include Neelkanth Mahadev, rafting or boat rides, adjust timings for families and groups, or extend the trip to the Char Dham Yatra."
    },
    {
      question: "Is it safe to travel to Devprayag in the monsoon?",
      answer:
        "Travel is possible, but landslides can cause delays in July–August. Our drivers are experienced on hill roads and we adjust the route for safety when needed."
    }
  ],

  popular: true,
},



{
  id: "haridwar-rishikesh-ashram-tour-package",
  slug: "haridwar-rishikesh-ashram-tour-package",
  title: "Haridwar Rishikesh Ashram Tour Package",
  duration: "2 Days / 1 Night", // TODO: confirm
  priceFrom: 0, // TODO: set your price
  destination: ["Shantikunj Haridwar", "Shri Prem Nagar Ashram", "Maa Anandamayi Ashram Kankhal", "Saptrishi Ashram", "Parmarth Niketan Rishikesh", "Divine Life Society Rishikesh", "Swami Dayananda Ashram Rishikesh", "Vashishta Gufa Meditation Cave  Rishikesh"],
  category: ["Spiritual", "Ashram", "Yoga & Meditation", "Pilgrimage"],
  rating: 4.8,
  image: "/images/tours/varanasi-sarnath.svg",
  imageAlt: "Evening Ganga Aarti at Parmarth Niketan Ashram Rishikesh – Ashram Tour Package by Haridwar Tour Guide",
  badge: "Spiritual Retreat",

  metaTitle: "Haridwar Rishikesh Ashram Tour Package | Ashram Visit with Guide",
  metaDescription:
    "Visit the famous ashrams of Haridwar & Rishikesh — Shantikunj, Prem Nagar, Anandamayi Ma, Saptrishi, Parmarth Niketan, Divine Life Society, Vashishta Gufa. Private cab, local guide & hotel booking by Haridwar Tour Guide.",
  keywords: [
    "Haridwar Rishikesh ashram tour",
    "ashram tour package Rishikesh",
    "ashrams in Haridwar",
    "ashrams in Rishikesh",
    "Shantikunj Haridwar visit",
    "Parmarth Niketan Ganga Aarti",
    "Divine Life Society Rishikesh",
    "Vashishta Gufa Rishikesh",
    "Anandamayi Ma Ashram Kankhal",
    "spiritual tour Uttarakhand",
    "Haridwar tour guide"
  ],

  shortDescription:
    "A peaceful spiritual journey through the most respected ashrams of Haridwar and Rishikesh — from Shantikunj and Saptrishi Ashram in Haridwar to Parmarth Niketan, the Divine Life Society and the meditation cave of Vashishta Gufa in Rishikesh. Ideal for seekers, yoga lovers, families and senior pilgrims.",

  longDescription: [
    "Haridwar and Rishikesh have been the home of saints, yogis and spiritual teachers for centuries. Our Haridwar Rishikesh Ashram Tour Package takes you beyond the usual sightseeing into the quiet, sacred spaces where Indian spiritual traditions are still lived every day — satsang, kirtan, meditation, Vedanta study and seva.",
    "In Haridwar you visit Shantikunj, the headquarters of the All World Gayatri Pariwar, the Shri Prem Nagar Ashram, the serene Maa Anandamayi Ashram in Kankhal and the legendary Saptrishi Ashram on the banks of the Ganga. In Rishikesh, the Yoga Capital of the World, you visit Parmarth Niketan with its famous evening Ganga Aarti, the Divine Life Society founded by Swami Sivananda, Swami Dayananda Ashram, and the ancient meditation cave of Vashishta Gufa.",
    "Haridwar Tour Guide is a local travel agency in Haridwar offering private cabs, local guides, hotel and ashram stay assistance, Ganga boat rides and Char Dham Yatra packages. We plan your visits around satsang and aarti timings so you can experience each ashram at its best."
  ],

  highlights: [
    "Shantikunj – Gayatri Pariwar headquarters",
    "Shri Prem Nagar Ashram & Maa Anandamayi Ashram, Kankhal",
    "Saptrishi Ashram – where the Ganga split into seven streams",
    "Evening Ganga Aarti at Parmarth Niketan",
    "Divine Life Society (Sivananda Ashram)",
    "Swami Dayananda Ashram – Vedanta tradition",
    "Meditation at Vashishta Gufa on the banks of the Ganga",
    "Private cab, local guide & stay assistance"
  ],

  placesCovered: [
    {
      name: "Shantikunj, Haridwar",
      description:
        "Shantikunj is the global headquarters of the All World Gayatri Pariwar, founded by Pandit Shriram Sharma Acharya in 1971. Spread across a large green campus on the Haridwar–Rishikesh road, it is a centre for Gayatri sadhana, yagya, spiritual training camps and social reform programmes. Visitors can attend the daily havan, see the Akhand Deep (eternal flame) and explore the Dev Sanskriti Vishwavidyalaya campus nearby."
    },
    {
      name: "Shri Prem Nagar Ashram, Haridwar",
      description:
        "Shri Prem Nagar Ashram, on the Jwalapur side of Haridwar, was established by the spiritual master Shri Hans Ji Maharaj. Known for its large satsang hall and calm, well-kept campus by the Ganga canal, it hosts spiritual gatherings and festivals that draw devotees from across India."
    },
    {
      name: "Maa Anandamayi Ashram, Kankhal",
      description:
        "Located in the old pilgrim town of Kankhal, this ashram is associated with Sri Anandamayi Ma, one of the most revered saints of 20th-century India. Her samadhi shrine is here, and the ashram is a quiet place for meditation, bhajan and darshan, visited by devotees from India and around the world."
    },
    {
      name: "Saptrishi Ashram, Haridwar",
      description:
        "According to legend, the seven great sages (Saptrishis) — Kashyap, Vashishta, Atri, Vishwamitra, Jamadagni, Bharadwaj and Gautam — meditated at this spot. To avoid disturbing their tapasya, the Ganga divided herself into seven streams here, which is why the area is also called Sapt Sarovar. The ashram is a peaceful riverside place for prayer and reflection."
    },
    {
      name: "Parmarth Niketan, Rishikesh",
      description:
        "Parmarth Niketan in Swargashram is one of the largest ashrams in Rishikesh, founded in 1942 by Swami Shukdevanand Ji Maharaj and now led by Swami Chidanand Saraswati. It is famous for its evening Ganga Aarti on the riverside ghat with a large Shiva idol, daily yoga and meditation, and the International Yoga Festival, which attracts visitors from all over the world."
    },
    {
      name: "The Divine Life Society (Sivananda Ashram), Rishikesh",
      description:
        "Founded in 1936 by Swami Sivananda Saraswati, the Divine Life Society in Sivananda Nagar is one of the most influential spiritual organisations in India. The ashram is known for its teachings of yoga and Vedanta — 'Serve, Love, Give, Purify, Meditate, Realise' — and has daily satsang, bhajans and a free charitable hospital. Many renowned yoga teachers trained here."
    },
    {
      name: "Swami Dayananda Ashram, Rishikesh",
      description:
        "Swami Dayananda Ashram (Arsha Vidya Peetham) on the banks of the Ganga was founded by Swami Dayananda Saraswati, a respected teacher of Advaita Vedanta. It is known for traditional study of the Upanishads and Bhagavad Gita, peaceful riverside ghats and a calm atmosphere for reflection."
    },
    {
      name: "Ramakrishna Sarada Ashram", // TODO: confirm exact name & location
      description:
        "An ashram in the tradition of Sri Ramakrishna and Holy Mother Sri Sarada Devi, offering a quiet atmosphere for prayer, meditation and spiritual reading in the spirit of their teachings of devotion and service."
    },
    {
      name: "Vyas Mandir", // TODO: confirm exact name & location
      description:
        "A temple dedicated to Maharishi Ved Vyas, the sage traditionally credited with compiling the Vedas and composing the Mahabharata. Devotees visit to honour the guru tradition and seek blessings for wisdom and learning."
    },
    {
      name: "Vashishta Gufa, near Rishikesh",
      description:
        "About 25 km from Rishikesh on the Badrinath road, Vashishta Gufa is an ancient cave on the banks of the Ganga where, according to tradition, Sage Vashishta, the guru of Lord Rama, meditated. A small Shivling sits inside the dark, silent cave, and the ashram around it was made famous by Swami Purushottamananda. Many visitors sit in silent meditation here, and the sandy riverbank outside is one of the most peaceful spots near Rishikesh."
    }
  ],

  itinerary: [
    {
      day: "Day 1",
      title: "Haridwar Ashram Darshan",
      description:
        "Pickup from Haridwar Railway Station, bus stand or hotel. Visit Shantikunj for the morning havan, then Saptrishi Ashram on the Ganga. After lunch (own cost), visit Shri Prem Nagar Ashram and Maa Anandamayi Ashram in Kankhal. Evening Ganga Aarti at Har Ki Pauri. Overnight stay in Haridwar or Rishikesh."
    },
    {
      day: "Day 2",
      title: "Rishikesh Ashrams & Vashishta Gufa",
      description:
        "Early drive to Vashishta Gufa for quiet meditation by the Ganga. Return to Rishikesh to visit the Divine Life Society, Swami Dayananda Ashram and other ashrams on the route. End the day with the Ganga Aarti at Parmarth Niketan, then drop at railway station, bus stand or hotel."
    }
  ],

  inclusions: [
    "Private AC cab for sightseeing (as per group size)",
    "Experienced local guide",
    "Pickup & drop from Haridwar/Rishikesh railway station, bus stand or hotel",
    "Aarti and satsang timing coordination",
    "Driver allowance, fuel, parking & toll"
  ],
  exclusions: [
    "Hotel or ashram accommodation (can be arranged on request)",
    "Meals and beverages",
    "Donations, puja and yagya charges",
    "Yoga classes and courses",
    "Personal expenses"
  ],

  pickup: "Haridwar Railway Station / Rishikesh (Yog Nagari) Railway Station / Bus Stand / Hotel",
  accommodation:
    "Not included. We can book hotels in Haridwar or Rishikesh, or help you request a stay at ashrams that accept guests (subject to the ashram's own rules and availability).",
  optionalActivities: [
    "Yoga & meditation session in Rishikesh",
    "Ganga boat ride",
    "Har Ki Pauri & Triveni Ghat aarti",
    "Neelkanth Mahadev Temple visit",
    "Extend to Devprayag or Char Dham Yatra"
  ],

  bestTimeToVisit:
    "Ashrams are open all year. October to March is the most pleasant time; the International Yoga Festival in Rishikesh (usually in March) is a special time to visit.",

  importantInfo: [
    "Ashrams follow their own rules on timings, dress, photography and silence — please respect them.",
    "Wear modest, comfortable clothing; footwear is removed in prayer halls.",
    "Non-vegetarian food, alcohol and smoking are not allowed in ashram premises.",
    "Ashram stays are subject to availability and the ashram's own booking process.",
    "Visit order may change to match satsang and aarti timings."
  ],

  faq: [
    {
      question: "Which are the most famous ashrams in Rishikesh?",
      answer:
        "Parmarth Niketan, the Divine Life Society (Sivananda Ashram) and Swami Dayananda Ashram are among the most famous. Vashishta Gufa near Rishikesh is also very popular for meditation."
    },
    {
      question: "Which ashrams can I visit in Haridwar?",
      answer:
        "This tour covers Shantikunj, Shri Prem Nagar Ashram, Maa Anandamayi Ashram in Kankhal and Saptrishi Ashram."
    },
    {
      question: "Can I stay in an ashram?",
      answer:
        "Some ashrams accept guests for short stays, subject to their rules and availability. We can help you request a stay or book a nearby hotel."
    },
    {
      question: "Is this tour suitable for senior citizens?",
      answer:
        "Yes. The tour is relaxed, with private cab transfers and short walks at most ashrams."
    }
  ],

  popular: false,
},







// Rishikesh Adventure Tour Package — SEO-optimised data object
// Brand: Haridwar Tour Guide
// TODO: set priceFrom and confirm duration before publishing.

{
  id: "rishikesh-adventure-tour-package",
  slug: "rishikesh-adventure-tour-package-rafting-bungee-jumping",
  title: "Adventure Tour Package",
  duration: "2 Days / 1 Night", // TODO: confirm
  priceFrom: 0, // TODO: set your price
  destination: ["– River Rafting", "– Bungee Jumping", "– Cliff Jumping", "– Waterfall Hike", "– Bike Ride", "– Rajaji National Park Safari"],
  category: ["Adventure", "Friends & Groups", "Weekend Getaway", "Wildlife"],
  rating: 4.8,
  image: "/images/tours/varanasi-ayodhya.svg",

  imageAlt: "White water river rafting on the Ganga in Rishikesh – Adventure Tour Package by Haridwar Tour Guide",
  badge: "Adventure",

  metaTitle: "Rishikesh Adventure Tour Package | Rafting, Bungee & Jungle Safari",
  metaDescription:
    "Book Rishikesh adventure tour package with white water rafting, bungee jumping, cliff jumping, waterfall hike, bike ride & Rajaji National Park jungle safari. Pickup from Haridwar or Rishikesh by Haridwar Tour Guide.",
  keywords: [
    "Rishikesh adventure tour package",
    "river rafting in Rishikesh",
    "Rishikesh rafting package",
    "bungee jumping Rishikesh",
    "Rajaji National Park safari",
    "Rajaji jungle safari Haridwar",
    "cliff jumping Rishikesh",
    "waterfall trek Rishikesh",
    "bike rental Rishikesh",
    "adventure activities in Rishikesh",
    "Haridwar tour guide"
  ],

  shortDescription:
    "Rishikesh is the adventure capital of India. Raft the Ganga's rapids, take the leap with bungee jumping, cliff jump into the river, hike to hidden waterfalls, ride through the hills on a bike and spot elephants on a jungle safari in Rajaji National Park — all in one action-packed package with transport and booking handled for you.",

  longDescription: [
    "Looking for the best adventure tour in Rishikesh? Our Rishikesh Adventure Tour Package combines the most popular thrill activities of the region into one well-planned trip. From white water rafting on the Ganga to bungee jumping over a Himalayan gorge and a jeep safari in Rajaji National Park, it's perfect for friends, college groups, couples and corporate teams.",
    "The Ganga near Rishikesh offers some of the best rafting in India, with rapids of different grades for beginners and experienced rafters. The surrounding hills hide beautiful waterfalls and forest trails, and just next to Haridwar lies Rajaji National Park, home to wild elephants, deer, leopards and tigers.",
    "Haridwar Tour Guide is a local travel agency in Haridwar. We arrange pickup, cabs, hotel stays and bookings with licensed adventure operators, so you can focus on the fun while safety and logistics are taken care of."
  ],

  highlights: [
    "White water river rafting on the Ganga",
    "Bungee jumping from a fixed platform over a river gorge",
    "Cliff jumping & body surfing during rafting",
    "Waterfall & forest hike near Rishikesh",
    "Bike ride through the hills",
    "Jeep safari in Rajaji National Park",
    "Pickup from Haridwar or Rishikesh"
  ],

  placesCovered: [
    {
      name: "Rajaji National Park",
      description:
        "Rajaji National Park lies between Haridwar, Rishikesh and Dehradun at the foothills of the Shivaliks. Formed in 1983 by merging the Rajaji, Motichur and Chilla sanctuaries, it is named after C. Rajagopalachari ('Rajaji'). It is famous for its wild Asian elephants, along with spotted deer, sambar, leopards, tigers and over 300 bird species. A jeep safari through zones such as Chilla, close to Haridwar, takes you through sal forests, grasslands and riverbeds. Safari zones usually open from mid-November to mid-June and remain closed during the monsoon."
    },
    {
      name: "Bungee Jumping, Rishikesh",
      description:
        "Rishikesh is the most popular place for bungee jumping in India. The jump takes place from a fixed platform built over a deep river gorge near Mohan Chatti, among the highest bungee platforms in the country. Jumps are run by trained operators with international-standard equipment and safety checks. Giant swing and flying fox are also available at the same site. Age, weight and health restrictions set by the operator apply."
    },
    {
      name: "White Water River Rafting, Rishikesh",
      description:
        "River rafting on the Ganga is the signature adventure of Rishikesh. Popular stretches include Brahmpuri to Rishikesh for beginners, Shivpuri to Rishikesh (about 16 km) for the classic experience, and longer runs from Marine Drive and Kaudiyala for experienced rafters. You paddle through rapids with names like Roller Coaster, Golf Course and Club House, guided by certified river guides with life jackets and helmets. Rafting generally operates from September to June and is closed during the monsoon."
    },
    {
      name: "Waterfall & Caves Hike",
      description:
        "The forested hills around Rishikesh hide several beautiful waterfalls, such as Neer Garh Waterfall and Patna Waterfall near Lakshman Jhula. Short forest hikes lead to multi-level falls and natural pools, perfect for a refreshing break. The hike can be combined with a visit to Vashishta Gufa, an ancient meditation cave on the Ganga, for a mix of nature and spirituality."
    },
    {
      name: "Cliff Jumping & Body Surfing",
      description:
        "On select rafting stretches, guides stop at a safe spot where you can jump into the Ganga from a rock cliff, and body surf in calmer rapids wearing a life jacket. It's one of the most fun parts of the rafting trip, done only when the river conditions are safe and under the supervision of trained guides."
    },
    {
      name: "Bike Ride",
      description:
        "Explore Rishikesh and its hills on two wheels. Ride along the winding mountain roads towards Neelkanth Mahadev or Kunjapuri, stopping at viewpoints over the Ganga valley and the Himalayan foothills. Bikes and scooters are arranged through local rental partners; a valid driving licence and helmet are mandatory."
    }
  ],

  itinerary: [
    {
      day: "Day 1",
      title: "Rajaji Jungle Safari & Bungee Jumping",
      description:
        "Pickup from Haridwar or Rishikesh. Morning jeep safari in Rajaji National Park (Chilla zone, seasonal). After lunch (own cost), head to the bungee site near Rishikesh for bungee jumping, giant swing or flying fox. Evening at Triveni Ghat or riverside cafes. Overnight stay in Rishikesh or a riverside camp."
    },
    {
      day: "Day 2",
      title: "River Rafting, Cliff Jumping, Waterfall Hike & Bike Ride",
      description:
        "Morning white water rafting from Shivpuri to Rishikesh with cliff jumping and body surfing at safe points. After lunch, hike to a waterfall near Lakshman Jhula, followed by a bike ride to a hill viewpoint. Drop at Haridwar/Rishikesh railway station, bus stand or hotel."
    }
  ],

  inclusions: [
    "Private AC cab for transfers and sightseeing (as per group size)",
    "Pickup & drop from Haridwar/Rishikesh railway station, bus stand or hotel",
    "Booking support with licensed adventure operators",
    "Local guide for waterfall hike",
    "Driver allowance, fuel, parking & toll"
  ],
  exclusions: [
    "Rafting, bungee jumping, safari and activity charges (unless specified in your quote)",
    "Hotel or camp stay (can be booked on request)",
    "Meals and beverages",
    "Bike rental and fuel",
    "Personal expenses and GoPro/video charges"
  ],

  pickup: "Haridwar Railway Station / Rishikesh (Yog Nagari) Railway Station / Bus Stand / Hotel (Dehradun Airport pickup on request at extra cost)",
  accommodation:
    "Not included. We can book riverside camps, hostels or hotels in Rishikesh to suit your group and budget.",
  optionalActivities: [
    "Riverside camping with bonfire",
    "Giant swing & flying fox",
    "Kayaking",
    "Yoga session",
    "Neelkanth Mahadev Temple visit"
  ],

  bestTimeToVisit:
    "September to June is the best time for rafting and outdoor adventure. Rajaji National Park safari zones usually open from mid-November to mid-June. Rafting is closed during the monsoon (July–August).",

  importantInfo: [
    "All activities are subject to weather, river conditions and operator availability.",
    "Age, weight and medical restrictions apply for bungee jumping and rafting; please check before booking.",
    "Not recommended for pregnant women or people with heart, back or blood pressure problems.",
    "Always follow the instructions of the certified guides and wear safety gear.",
    "A valid driving licence is required for the bike ride.",
    "Carry a change of clothes, towel and sunscreen for rafting."
  ],

  faq: [
    {
      question: "What is the best time for river rafting in Rishikesh?",
      answer:
        "Rafting usually runs from September to June. It is closed during the monsoon months for safety."
    },
    {
      question: "Is rafting in Rishikesh safe for beginners?",
      answer:
        "Yes. Beginners can choose shorter, easier stretches. All trips are led by certified guides with life jackets and helmets."
    },
    {
      question: "What is the age limit for bungee jumping in Rishikesh?",
      answer:
        "Age, weight and health limits are set by the bungee operator. Share your details and we will confirm eligibility before booking."
    },
    {
      question: "Can I do a Rajaji National Park safari from Haridwar?",
      answer:
        "Yes. The Chilla zone of Rajaji National Park is close to Haridwar. Safaris are seasonal, usually from mid-November to mid-June."
    },
    {
      question: "Are activity charges included in the package price?",
      answer:
        "Activity charges depend on your choice of rafting stretch, bungee option and safari. We share a clear quote with all charges before booking."
    }
  ],

  popular: true,
},









// Char Dham Yatra Tour Package from Haridwar — SEO-optimised data object
// Brand: Haridwar Tour Guide
// TODO: set priceFrom and confirm duration before publishing.

{
  id: "char-dham-yatra-tour-package-from-haridwar",
  slug: "char-dham-yatra-tour-package-from-haridwar",
  title: "Char Dham Yatra Tour Package from Haridwar – Yamunotri, Gangotri, Kedarnath & Badrinath",
  duration: "10 Days / 9 Nights", // TODO: confirm
  priceFrom: 0, // TODO: set your price
  destination: ["Haridwar", "Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "Uttarakhand"],
  category: ["Pilgrimage", "Spiritual", "Bestseller", "Family", "Himalayan Tour"],
  rating: 4.9,
  image: "/images/tours/varanasi-prayagraj.svg",
  imageAlt: "Kedarnath Temple with snow-covered Himalayan peaks – Char Dham Yatra Tour Package from Haridwar by Haridwar Tour Guide",
  badge: "Char Dham 2027",

  metaTitle: "Char Dham Yatra Package from Haridwar | 10 Days | Haridwar Tour Guide",
  metaDescription:
    "Book Char Dham Yatra tour package from Haridwar — Yamunotri, Gangotri, Kedarnath & Badrinath. Private cab, experienced hill drivers, hotel booking, registration help & helicopter options. Plan your Char Dham Yatra with Haridwar Tour Guide.",
  keywords: [
    "Char Dham Yatra package from Haridwar",
    "Char Dham Yatra tour package",
    "Char Dham Yatra by car",
    "Char Dham taxi from Haridwar",
    "Yamunotri Gangotri Kedarnath Badrinath tour",
    "Kedarnath Badrinath tour package",
    "Char Dham Yatra registration",
    "Char Dham Yatra 10 days",
    "Uttarakhand Char Dham package",
    "Haridwar tour guide"
  ],

  shortDescription:
    "The sacred Char Dham Yatra of Uttarakhand — Yamunotri, Gangotri, Kedarnath and Badrinath — in one complete, well-planned road journey from Haridwar. Private cab with experienced hill drivers, hotel booking, registration assistance and a route designed for comfort and safety.",

  longDescription: [
    "The Char Dham Yatra is one of the holiest pilgrimages in Hinduism. Visiting the four sacred shrines of Yamunotri, Gangotri, Kedarnath and Badrinath in the Garhwal Himalayas is believed to wash away sins and bring the devotee closer to moksha. Traditionally, the yatra is done from west to east — starting at Yamunotri, then Gangotri, Kedarnath and finally Badrinath.",
    "Our Char Dham Yatra Tour Package from Haridwar covers all four dhams by road in a private cab with drivers experienced on mountain routes. We take care of hotel bookings at each halt, help with the mandatory Char Dham registration, and can arrange pony, palki or helicopter services for the Kedarnath and Yamunotri treks.",
    "Haridwar Tour Guide is a local travel agency based in Haridwar, the traditional starting point of the Char Dham Yatra. Because we operate from Haridwar, we understand the routes, seasonal road conditions and temple timings, and stay in touch with you throughout the journey."
  ],

  highlights: [
    "Yamunotri Dham – source of the holy Yamuna",
    "Gangotri Dham – origin of Maa Ganga",
    "Kedarnath Dham – one of the 12 Jyotirlingas",
    "Badrinath Dham – abode of Lord Vishnu",
    "Starts and ends in Haridwar",
    "Private cab with experienced hill drivers",
    "Hotel booking at every halt",
    "Char Dham registration assistance",
    "Pony, palki & helicopter options on request"
  ],

  placesCovered: [
    {
      name: "Yamunotri Dham",
      description:
        "Yamunotri, in Uttarkashi district, is the first stop of the Char Dham Yatra and the source of the Yamuna river. The temple is dedicated to Goddess Yamuna, sister of Yama, the god of death; a bath in her waters is believed to protect against untimely death. Pilgrims reach the temple by a trek of about 6 km from Janki Chatti (ponies and palkis available). Near the temple, devotees cook rice and potatoes in the boiling water of Surya Kund hot spring as prasad, and worship at the Divya Shila before entering the shrine."
    },
    {
      name: "Gangotri Dham",
      description:
        "Gangotri is the sacred origin of Maa Ganga, where, according to legend, King Bhagirath performed penance to bring the Ganga down from heaven to free the souls of his ancestors. The white granite Gangotri Temple, built by the Gorkha commander Amar Singh Thapa, stands on the banks of the Bhagirathi river, and the Bhagirath Shila marks the spot of his penance. The actual glacier source, Gaumukh, lies about 18 km further up. Gangotri is reachable by road, making it one of the easier dhams to visit."
    },
    {
      name: "Kedarnath Dham",
      description:
        "Kedarnath, at about 3,583 m in Rudraprayag district, is one of the 12 Jyotirlingas of Lord Shiva and the most important of the Panch Kedar. According to legend, the Pandavas sought Shiva's forgiveness here after the Mahabharata war, and Shiva appeared in the form of a bull. The ancient stone temple, set against the snow-covered Kedarnath peaks, has stood for centuries, and the samadhi of Adi Shankaracharya lies behind it. Pilgrims reach Kedarnath by a trek of about 16 km from Gaurikund (pony, palki and helicopter options are available)."
    },
    {
      name: "Badrinath Dham",
      description:
        "Badrinath, on the banks of the Alaknanda in Chamoli district, is dedicated to Lord Vishnu as Badri Narayan and is one of the four principal dhams established by Adi Shankaracharya across India. Set between the Nar and Narayan mountains with the Neelkanth peak in the background, the brightly painted temple is reachable by road. Pilgrims take a dip in the Tapt Kund hot spring before darshan. Nearby Mana village, close to the India–Tibet border, has Vyas Gufa, Bhim Pul and Vasudhara Falls."
    }
  ],

  itinerary: [
    { day: "Day 1", title: "Haridwar to Barkot", description: "Pickup from Haridwar and drive via Dehradun and Mussoorie to Barkot. Overnight stay at Barkot." },
    { day: "Day 2", title: "Yamunotri Darshan", description: "Drive to Janki Chatti and trek (or pony/palki) to Yamunotri. Holy bath at Surya Kund area, darshan and return to Barkot. Overnight stay at Barkot." },
    { day: "Day 3", title: "Barkot to Uttarkashi", description: "Drive to Uttarkashi along the Bhagirathi. Visit Kashi Vishwanath Temple, Uttarkashi. Overnight stay at Uttarkashi." },
    { day: "Day 4", title: "Gangotri Darshan", description: "Drive to Gangotri, holy dip in the Bhagirathi and darshan at Gangotri Temple. Return to Uttarkashi. Overnight stay." },
    { day: "Day 5", title: "Uttarkashi to Guptkashi / Sitapur", description: "Long scenic drive via Tehri and Rudraprayag to Guptkashi or Sitapur. Overnight stay." },
    { day: "Day 6", title: "Kedarnath Darshan", description: "Drive to Sonprayag/Gaurikund and trek (or pony, palki or helicopter) to Kedarnath. Evening aarti and darshan. Overnight stay at Kedarnath." },
    { day: "Day 7", title: "Kedarnath to Guptkashi", description: "Morning darshan at Kedarnath, trek down to Gaurikund and drive to Guptkashi. Overnight stay." },
    { day: "Day 8", title: "Guptkashi to Badrinath", description: "Drive via Chopta/Ukhimath and Joshimath to Badrinath. Holy dip at Tapt Kund and evening darshan. Overnight stay at Badrinath." },
    { day: "Day 9", title: "Mana Village & Drive to Rudraprayag / Srinagar", description: "Morning darshan, visit Mana village, Vyas Gufa and Bhim Pul. Drive down to Rudraprayag or Srinagar. Overnight stay." },
    { day: "Day 10", title: "Return to Haridwar via Devprayag & Rishikesh", description: "Drive back via Devprayag Sangam and Rishikesh. Drop at Haridwar railway station, bus stand or hotel." }
  ],

  inclusions: [
    "Private cab for the full yatra with experienced hill driver (as per group size)",
    "Pickup & drop at Haridwar",
    "Char Dham Yatra registration assistance",
    "Hotel booking support at every halt",
    "Driver allowance, fuel, parking, toll & state taxes",
    "24x7 trip support from our Haridwar office"
  ],
  exclusions: [
    "Hotel accommodation charges (unless included in your quote)",
    "Meals and beverages",
    "Pony, palki, doli and helicopter charges",
    "Puja, special darshan and donation charges",
    "Personal expenses, medical expenses and travel insurance",
    "Extra costs due to landslides, road blocks or weather delays"
  ],

  pickup: "Haridwar Railway Station / Haridwar Bus Stand / Hotel in Haridwar or Rishikesh (Dehradun Airport pickup on request)",
  accommodation:
    "We can book hotels and guesthouses at each halt (Barkot, Uttarkashi, Guptkashi/Sitapur, Kedarnath, Badrinath) in budget, standard or deluxe categories as per availability.",
  optionalActivities: [
    "Kedarnath helicopter booking (subject to availability)",
    "Pony / palki / doli at Yamunotri and Kedarnath",
    "Special puja at the dhams",
    "Tungnath & Chopta visit",
    "Do Dham (Kedarnath–Badrinath) or Ek Dham versions of this tour"
  ],

  bestTimeToVisit:
    "The Char Dham temples open around Akshaya Tritiya (April–May) and close around Diwali–Bhai Dooj (October–November). May–June and September–October are the most popular months. The monsoon (July–August) brings a higher risk of landslides and road closures.",

  importantInfo: [
    "Char Dham Yatra registration is mandatory; carry the registration and a valid photo ID.",
    "Opening and closing dates of the temples are announced each year and may change.",
    "High-altitude travel: consult your doctor before travelling, especially if you have heart, lung or blood pressure problems.",
    "Carry warm clothing, rain gear, comfortable shoes and basic medicines.",
    "Landslides and weather can cause road closures and itinerary changes.",
    "Helicopter services depend on weather and availability; book well in advance.",
    "Mobile network may be weak in some areas."
  ],

  faq: [
    {
      question: "How many days are needed for Char Dham Yatra from Haridwar?",
      answer:
        "A complete Char Dham Yatra by road from Haridwar usually takes 10 to 12 days, depending on pace, weather and road conditions."
    },
    {
      question: "Is registration required for Char Dham Yatra?",
      answer:
        "Yes, registration is mandatory for all pilgrims. Our team helps you complete the registration before the yatra."
    },
    {
      question: "When do the Char Dham temples open?",
      answer:
        "The temples usually open around Akshaya Tritiya in April–May and close around Diwali in October–November. Exact dates are announced every year."
    },
    {
      question: "Is the Char Dham Yatra suitable for senior citizens?",
      answer:
        "Yes, with proper planning. Pony, palki and helicopter options make Yamunotri and Kedarnath easier. We recommend a medical check-up before travel."
    },
    {
      question: "Can you arrange a helicopter for Kedarnath?",
      answer:
        "We can assist with helicopter bookings for Kedarnath, subject to official booking availability and weather."
    },
    {
      question: "Do you offer Do Dham or Ek Dham packages?",
      answer:
        "Yes. We offer Kedarnath–Badrinath Do Dham and single-dham packages from Haridwar."
    }
  ],

  popular: true,
},










// Kainchi Dham – Nainital – Bhimtal Tour Package from Haridwar — SEO-optimised data object
// Brand: Haridwar Tour Guide
// TODO: set priceFrom and confirm duration before publishing.

{
  id: "kainchi-dham-nainital-bhimtal-tour-package",
  slug: "kainchi-dham-nainital-bhimtal-tour-package",
  title: "Kainchi Dham Nainital Bhimtal Tour Package",
  duration: "5 Days / 4 Nights", // TODO: confirm
  priceFrom: 0, // TODO: set your price
  destination: ["Kainchi Dham", "Nainital", "Bhimtal", "Mukteshwar", "Ranikhet", "Uttarakhand"],
  category: ["Spiritual", "Hill Station", "Family", "Honeymoon", "Popular"],
  rating: 4.8,
  image: "/images/tours/KainchiDham.png",
  imageAlt: "Kainchi Dham Neem Karoli Baba Ashram near Nainital – Kainchi Dham Nainital Tour Package by Haridwar Tour Guide",
  badge: "Trending",

  metaTitle: "Kainchi Dham Nainital Bhimtal Tour Package from Haridwar | 5 Days",
  metaDescription:
    "Book Kainchi Dham Nainital tour package from Haridwar. Neem Karoli Baba Ashram, Naina Devi Temple, Naini Lake, Bhimtal, Mukteshwar & Ranikhet with private cab and hotel booking by Haridwar Tour Guide.",
  keywords: [
    "Kainchi Dham tour package",
    "Kainchi Dham Nainital tour package",
    "Neem Karoli Baba ashram tour",
    "Kainchi Dham from Haridwar",
    "Nainital tour package from Haridwar",
    "Nainital Bhimtal tour package",
    "Mukteshwar Ranikhet tour",
    "Naina Devi temple Nainital",
    "Kumaon tour package",
    "Haridwar tour guide"
  ],

  shortDescription:
    "Seek the blessings of Neem Karoli Baba at Kainchi Dham and explore the lakes and hills of Kumaon — Naina Devi Temple and Naini Lake in Nainital, peaceful Bhimtal, the orchards and Himalayan views of Mukteshwar, and the pine forests of Ranikhet. A perfect mix of spirituality and hill-station holiday, with private cab from Haridwar.",

  longDescription: [
    "Kainchi Dham has become one of the most visited spiritual places in Uttarakhand, drawing devotees of Neem Karoli Baba from across India and the world. Our Kainchi Dham Nainital Bhimtal Tour Package combines darshan at the ashram with the best of the Kumaon hills — beautiful lakes, colonial-era hill towns and wide views of the Himalayan snow peaks.",
    "Starting from Haridwar, the tour covers Nainital with its famous Naini Lake and Naina Devi Temple, the calmer lakeside town of Bhimtal, Mukteshwar with its ancient Shiva temple and orchards, and the quiet cantonment town of Ranikhet. It is ideal for families, couples and devotees who want both spiritual peace and a refreshing mountain holiday.",
    "Haridwar Tour Guide is a local travel agency in Haridwar offering private cabs, local guides, hotel booking and tour packages across Uttarakhand — from Haridwar, Rishikesh and Devprayag to the Char Dham Yatra and the Kumaon hills."
  ],

  highlights: [
    "Darshan at Kainchi Dham – Neem Karoli Baba Ashram",
    "Naina Devi Temple & boating on Naini Lake",
    "Mall Road and Snow View, Nainital",
    "Lakeside Bhimtal",
    "Mukteshwar Dham & Himalayan views",
    "Pine forests and temples of Ranikhet",
    "Private cab from Haridwar & hotel booking"
  ],

  placesCovered: [
    {
      name: "Kainchi Dham (Neem Karoli Baba Ashram)",
      description:
        "Kainchi Dham is the ashram of the revered saint Neem Karoli Baba (Maharaj-ji), set in a quiet valley beside a mountain stream on the Bhowali–Almora road, about 17 km from Nainital. The name 'Kainchi' comes from the two sharp, scissor-like bends of the road here. The ashram, established in the 1960s, has temples of Hanuman Ji and other deities and is known for its deep sense of peace. Devotees from all over the world visit, and the annual foundation day bhandara on 15 June attracts huge crowds. Many well-known global personalities have visited the ashram, adding to its fame."
    },
    {
      name: "Naina Devi Temple, Nainital",
      description:
        "Naina Devi Temple, on the northern shore of Naini Lake, is one of the most important temples of Kumaon and is regarded as a Shakti Peeth where, according to belief, the eyes (nayan) of Goddess Sati fell. The goddess is represented by two eyes, and the town of Nainital takes its name from her. The temple is especially crowded during Navratri and the Nanda Devi Mela."
    },
    {
      name: "Nainital",
      description:
        "Nainital, the 'Lake District of India', is built around the eye-shaped Naini Lake surrounded by forested hills. Enjoy boating on the lake, stroll along the Mall Road, take the cable car to Snow View Point for Himalayan views, and visit Tiffin Top, the Eco Cave Gardens and the colonial-era buildings that give the town its charm."
    },
    {
      name: "Bhimtal",
      description:
        "Bhimtal, about 22 km from Nainital, is a larger and quieter lake than Naini Lake, with an island in the middle that houses an aquarium. The ancient Bhimeshwar Mahadev Temple on the lake shore is associated with Bhima of the Mahabharata. Boating, lakeside walks and the nearby Sattal and Naukuchiatal lakes make it a relaxing stop."
    },
    {
      name: "Mukteshwar",
      description:
        "Mukteshwar is a peaceful hill town at around 2,200 m, known for the ancient Mukteshwar Dham, a Shiva temple on a hilltop believed to be very old. Just next to it, the rock cliffs of Chauli ki Jali offer stunning views and are popular for rock climbing and rappelling. On clear days, Mukteshwar gives wide views of Himalayan peaks like Nanda Devi and Trishul, and the area is famous for its fruit orchards."
    },
    {
      name: "Ranikhet",
      description:
        "Ranikhet, meaning 'Queen's meadow', is a quiet cantonment town and home of the Kumaon Regiment. It is loved for its pine and oak forests, Himalayan views and clean, uncrowded roads. Popular spots include the Jhula Devi Temple with its thousands of bells, the Chaubatia apple orchards, the Kumaon Regimental Museum and the scenic golf course at Upat."
    }
  ],

  itinerary: [
    { day: "Day 1", title: "Haridwar to Nainital", description: "Pickup from Haridwar and drive to Nainital through the plains and Kumaon foothills. Evening walk on Mall Road. Overnight stay in Nainital." },
    { day: "Day 2", title: "Nainital Sightseeing", description: "Darshan at Naina Devi Temple, boating on Naini Lake, cable car to Snow View, Tiffin Top and local sightseeing. Overnight stay in Nainital." },
    { day: "Day 3", title: "Kainchi Dham & Bhimtal", description: "Morning darshan at Kainchi Dham (Neem Karoli Baba Ashram). Continue to Bhimtal for boating and lakeside time. Overnight stay in Nainital or Bhimtal." },
    { day: "Day 4", title: "Mukteshwar & Ranikhet", description: "Drive to Mukteshwar for Mukteshwar Dham and Chauli ki Jali, then continue to Ranikhet for Jhula Devi Temple and Chaubatia orchards. Overnight stay in Ranikhet or Nainital." },
    { day: "Day 5", title: "Return to Haridwar", description: "After breakfast, drive back to Haridwar. Drop at railway station, bus stand or hotel." }
  ],

  inclusions: [
    "Private AC cab from Haridwar for the full tour (as per group size)",
    "Pickup & drop at Haridwar",
    "Hotel booking assistance in Nainital / Bhimtal / Ranikhet",
    "Driver allowance, fuel, parking, toll & state taxes"
  ],
  exclusions: [
    "Hotel accommodation charges (unless included in your quote)",
    "Meals and beverages",
    "Boating, cable car and entry tickets",
    "Adventure activities",
    "Personal expenses"
  ],

  pickup: "Haridwar Railway Station / Bus Stand / Hotel in Haridwar or Rishikesh (Kathgodam pickup on request)",
  accommodation:
    "Not included in the base price. We can book lake-view hotels in Nainital, lakeside stays in Bhimtal and hill resorts in Mukteshwar or Ranikhet as per your budget.",
  optionalActivities: [
    "Sattal & Naukuchiatal visit",
    "Rock climbing & rappelling at Chauli ki Jali",
    "Paragliding in Bhimtal (seasonal)",
    "Almora & Jageshwar Dham extension"
  ],

  bestTimeToVisit:
    "March to June and September to November offer pleasant weather and clear views. December to February is cold and may bring snowfall in higher areas. Kainchi Dham is very crowded around the 15 June foundation day.",

  importantInfo: [
    "Kainchi Dham has its own visiting hours and rules; photography may be restricted inside.",
    "Weekends, holidays and 15 June bring heavy traffic around Kainchi Dham and Nainital — start early.",
    "Nainital town has traffic and parking restrictions in peak season.",
    "Carry warm clothes in all seasons, especially for Mukteshwar and Ranikhet.",
    "Itinerary order may change based on traffic and weather."
  ],

  faq: [
    {
      question: "How far is Kainchi Dham from Nainital?",
      answer: "Kainchi Dham is about 17 km from Nainital on the Bhowali–Almora road."
    },
    {
      question: "Can I visit Kainchi Dham from Haridwar?",
      answer:
        "Yes. This package starts from Haridwar and covers Kainchi Dham along with Nainital, Bhimtal, Mukteshwar and Ranikhet by private cab."
    },
    {
      question: "When is the Kainchi Dham bhandara?",
      answer:
        "The annual foundation day bhandara is held on 15 June. Expect very large crowds and traffic around this date."
    },
    {
      question: "Is this tour good for families and couples?",
      answer:
        "Yes. It combines a peaceful spiritual visit with lakes, hill views and relaxed sightseeing, suitable for families, couples and senior citizens."
    }
  ],

  popular: true,
},













// Mussoorie (Queen of Hills) Tour Package from Haridwar — SEO-optimised data object
// Brand: Haridwar Tour Guide
// TODO: set priceFrom and confirm duration before publishing.

{
  id: "mussoorie-tour-package-from-haridwar",
  slug: "mussoorie-tour-package-from-haridwar",
  title: "Mussoorie Tour Package (Queen of Hills)",
  duration: "3 Days / 2 Nights", // TODO: confirm
  priceFrom: 0, // TODO: set your price
  destination: ["Mussoorie", "Landour", "Dhanaulti", "Mall Road", "Gun Hill", "Surkanda Devi", "Landour & George Everest"],
  category: ["Hill Station", "Family", "Honeymoon", "Weekend Getaway", "Popular"],
  rating: 4.8,
  image: "/images/tours/MussooriePromenade.png",
  imageAlt: "Mall Road Mussoorie with Himalayan view – Mussoorie Queen of Hills Tour Package by Haridwar Tour Guide",
  badge: "Hill Escape",

  metaTitle: "Mussoorie Tour Package from Haridwar | Queen of Hills | 3 Days",
  metaDescription:
    "Book Mussoorie tour package from Haridwar. Mall Road, Gun Hill, Camel's Back Road, Kempty & Bhatta Falls, Mussoorie Lake, Landour, George Everest House & Surkanda Devi Temple with private cab and hotel booking.",
  keywords: [
    "Mussoorie tour package",
    "Mussoorie tour package from Haridwar",
    "Mussoorie trip from Rishikesh",
    "Haridwar to Mussoorie taxi",
    "Mussoorie sightseeing",
    "Landour tour",
    "George Everest House Mussoorie",
    "Surkanda Devi temple",
    "Mussoorie Dhanaulti tour package",
    "Queen of Hills Mussoorie",
    "Haridwar tour guide"
  ],

  shortDescription:
    "Escape to Mussoorie, the Queen of Hills — stroll the Mall Road and Camel's Back Road, ride up to Gun Hill, explore charming Landour and the historic George Everest House, cool off at Bhatta Falls and Mussoorie Lake, and climb to the hilltop Surkanda Devi Temple for sweeping Himalayan views. Private cab from Haridwar or Rishikesh.",

  longDescription: [
    "Mussoorie, perched at around 2,000 m in the Garhwal Himalayas, has been called the 'Queen of Hills' since British times. With its misty ridges, colonial-era architecture, lively Mall Road and views of the Doon Valley and snow peaks, it is one of the most loved hill stations in North India and just a few hours' drive from Haridwar.",
    "Our Mussoorie Tour Package covers the town's classic sights — Mall Road, Gun Hill, Camel's Back Road, Mussoorie Lake and Bhatta Falls — along with the quieter, heritage-rich Landour, the historic George Everest House, and the sacred Surkanda Devi Temple near Dhanaulti. It's perfect for families, couples and anyone looking for a cool weekend in the hills.",
    "Haridwar Tour Guide is a local travel agency in Haridwar offering private cabs, hotel booking and tour packages across Uttarakhand, so you can easily combine Mussoorie with Haridwar, Rishikesh or the Char Dham Yatra."
  ],

  highlights: [
    "Mall Road & Gun Hill ropeway",
    "Sunset walk on Camel's Back Road",
    "Landour – Char Dukan, Lal Tibba & heritage churches",
    "George Everest House & Park Estate",
    "Bhatta Falls & Mussoorie Lake",
    "Surkanda Devi Temple near Dhanaulti",
    "Private cab from Haridwar / Rishikesh"
  ],

  placesCovered: [
    {
      name: "Mall Road & Gun Hill",
      description:
        "Mall Road is the heart of Mussoorie — a lively promenade lined with shops, cafes, colonial buildings and viewpoints over the Doon Valley. From Mall Road, a ropeway takes you up to Gun Hill, the second-highest point in Mussoorie. During British times, a cannon was fired here at noon so residents could set their clocks, which gave the hill its name. Today it offers panoramic views of the Himalayan ranges and the town below."
    },
    {
      name: "Surkanda Devi Temple",
      description:
        "Surkanda Devi Temple sits at around 2,750 m on a hilltop near Dhanaulti, about 35 km from Mussoorie. It is revered as a Shakti Peeth where, according to belief, the head of Goddess Sati fell. Devotees reach the temple by a steep walk from Kaddukhal, and a ropeway now also serves the temple. From the top, on a clear day, you get spectacular 360° views of Himalayan peaks including Badrinath, Kedarnath and Gangotri ranges. The Ganga Dussehra fair here is especially popular."
    },
    {
      name: "Bhatta Falls",
      description:
        "Bhatta Falls is a pretty waterfall about 7 km from Mussoorie on the Mussoorie–Dehradun road. A short walk (or ropeway, when operating) leads to the falls and pools, where families enjoy splashing in the water, small boating ponds and food stalls. It's a quieter alternative to the busier Kempty Falls."
    },
    {
      name: "Camel's Back Road",
      description:
        "Camel's Back Road is a peaceful 3 km walking road that runs from Kulri Bazaar to Library Bazaar, named after a rock formation shaped like a camel's hump. It is one of the best spots in Mussoorie for a sunset walk, with views of the Himalayas, quiet benches, old cemeteries and colonial cottages along the way. Horse rides and rickshaw rides are also available."
    },
    {
      name: "Mussoorie Lake",
      description:
        "Mussoorie Lake, about 6 km from town on the Mussoorie–Dehradun road, is a scenic man-made lake with paddle boating and views of the Doon Valley and surrounding hills. It is a relaxing stop for families and photographers, especially in the evening."
    },
    {
      name: "Landour & George Everest House",
      description:
        "Landour, just above Mussoorie, is a quiet cantonment town with pine-shaded lanes, old churches like St. Paul's, the famous Char Dukan cafes and Lal Tibba, one of the highest viewpoints in the area. It has long been home to writers and artists. Nearby, in the Park Estate area, George Everest House was the home and laboratory of Sir George Everest, the Surveyor General of India after whom Mount Everest is named. The restored estate offers sweeping views of the Doon Valley on one side and the snow-covered Himalayas on the other."
    }
  ],

  itinerary: [
    { day: "Day 1", title: "Haridwar to Mussoorie & Mall Road", description: "Pickup from Haridwar or Rishikesh and drive to Mussoorie via Dehradun (around 3 hours). Check in, then spend the evening on Mall Road and take the ropeway to Gun Hill. Overnight stay in Mussoorie." },
    { day: "Day 2", title: "Landour, George Everest House, Camel's Back Road", description: "Morning in Landour — Char Dukan, Lal Tibba and heritage churches. Visit George Everest House at Park Estate. Evening sunset walk on Camel's Back Road. Overnight stay in Mussoorie." },
    { day: "Day 3", title: "Surkanda Devi, Mussoorie Lake, Bhatta Falls & Return", description: "Early drive towards Dhanaulti for darshan at Surkanda Devi Temple. Return via Mussoorie Lake and Bhatta Falls, then drive back to Haridwar / Rishikesh for drop." }
  ],

  inclusions: [
    "Private AC cab from Haridwar / Rishikesh for the full tour (as per group size)",
    "Pickup & drop at Haridwar / Rishikesh",
    "Hotel booking assistance in Mussoorie",
    "Driver allowance, fuel, parking, toll & state taxes"
  ],
  exclusions: [
    "Hotel accommodation charges (unless included in your quote)",
    "Meals and beverages",
    "Ropeway, boating and entry tickets",
    "Horse rides and adventure activities",
    "Personal expenses"
  ],

  pickup: "Haridwar / Rishikesh Railway Station / Bus Stand / Hotel (Dehradun pickup on request)",
  accommodation:
    "Not included in the base price. We can book hotels on or near Mall Road, valley-view resorts or quiet stays in Landour as per your budget.",
  optionalActivities: [
    "Kempty Falls",
    "Dhanaulti Eco Park",
    "Company Garden",
    "Cloud's End",
    "Extend to Haridwar–Rishikesh sightseeing"
  ],

  bestTimeToVisit:
    "March to June is ideal for pleasant weather and sightseeing. December to February is cold, with chances of snowfall at higher points like Dhanaulti and Surkanda Devi. During the monsoon (July–August), expect rain, fog and occasional landslides.",

  importantInfo: [
    "Mussoorie has heavy traffic and parking restrictions on weekends and holidays — start early.",
    "Some areas like Mall Road and Camel's Back Road are walking-only.",
    "Ropeway timings depend on weather and maintenance.",
    "Carry warm clothes in all seasons.",
    "Itinerary order may change based on traffic and weather."
  ],

  faq: [
    {
      question: "How far is Mussoorie from Haridwar?",
      answer:
        "Mussoorie is about 90 km from Haridwar via Dehradun, usually a 3 to 3.5 hour drive depending on traffic."
    },
    {
      question: "Why is Mussoorie called the Queen of Hills?",
      answer:
        "Mussoorie earned the name for its beautiful setting on a Himalayan ridge, colonial charm and views of the Doon Valley and snow peaks."
    },
    {
      question: "Is Surkanda Devi Temple covered in this tour?",
      answer:
        "Yes. Day 3 includes a visit to Surkanda Devi Temple near Dhanaulti, a revered Shakti Peeth with panoramic Himalayan views."
    },
    {
      question: "What is the best time to visit Mussoorie?",
      answer:
        "March to June is best for pleasant weather. Visit in December–February if you want a chance to see snow."
    }
  ],

  popular: true,
},
//////////////////////




  // {
  //   id: "varanasi-sarnath",
  //   slug: "varanasi-sarnath",
  //   title: "Varanasi & Sarnath",
  //   duration: "2 Days",
  //   priceFrom: 3199,
  //   destination: ["Varanasi", "Sarnath"],
  //   category: ["Heritage", "Pilgrimage"],
  //   rating: 4.8,
  //   image: "/images/tours/varanasi-sarnath.svg",
  //   badge: "Pilgrimage",
  //   highlights: ["Ghats", "Sarnath", "Dharma walk"],
  //   itinerary: [
  //     { day: "Day 1", title: "Varanasi city tour", description: "Temple circuit, riverfront and evening aarti." },
  //     { day: "Day 2", title: "Sarnath heritage", description: "Ashokan pillars, stupas and Buddhist monasteries." },
  //   ],
  //   inclusions: ["Private transportation", "Local support", "Sightseeing itinerary"],
  //   exclusions: ["Meals", "Hotel", "Entry charges"],
  //   shortDescription: "A city-and-sarnath route designed for travellers interested in spiritual and cultural heritage.",
  //   pickup: "Pickup from any Varanasi location",
  //   accommodation: "Optional accommodations available" ,
  //   optionalActivities: ["Sunrise boat ride", "Evening ghat stroll"],
  //   importantInfo: ["Sarnath timings may vary on Buddhist holidays."],
  //   faq: [
  //     { question: "Does this include temple entry?", answer: "Entry assistance is included but specific temple tickets may be separate depending on the site." },
  //   ],
  // },
  // {
  //   id: "varanasi-ayodhya",
  //   slug: "varanasi-ayodhya",
  //   title: "Varanasi + Ayodhya",
  //   duration: "2 Days / 1 Night",
  //   priceFrom: 4699,
  //   destination: ["Varanasi", "Ayodhya"],
  //   category: ["Popular", "Spiritual"],
  //   rating: 4.7,
  //   image: "/images/tours/varanasi-ayodhya.svg",
  //   badge: "Popular",
  //   highlights: ["Ayodhya darshan", "Temple route", "Road trip"],
  //   itinerary: [
  //     { day: "Day 1", title: "Varanasi to Ayodhya", description: "Drive to Ayodhya and local sightseeing before returning." },
  //     { day: "Day 2", title: "Temple circuit", description: "Morning darshan and Varanasi city highlights." },
  //   ],
  //   inclusions: ["Private cab", "Tour coordination", "Pickup support"],
  //   exclusions: ["Hotel and meals", "Optional temple services"],
  //   shortDescription: "A spiritually rich road journey combining two of North India’s most significant pilgrimage cities.",
  //   pickup: "Varanasi Airport / Hotel / Railway Station",
  //   accommodation: "Optional overnight stop not included in base pricing.",
  //   optionalActivities: ["Local food tasting", "Evening river Walk"],
  //   importantInfo: ["Road travel timings depend on traffic and your departure point."],
  //   faq: [
  //     { question: "Is this suitable for family travel?", answer: "Yes, it is a comfortable itinerary for families and senior travellers with a relaxed pace." },
  //   ],
  // },
  // {
  //   id: "varanasi-prayagraj",
  //   slug: "varanasi-prayagraj",
  //   title: "Varanasi + Prayagraj",
  //   duration: "2 Days",
  //   priceFrom: 4399,
  //   destination: ["Varanasi", "Prayagraj"],
  //   category: ["Pilgrimage", "Popular"],
  //   rating: 4.7,
  //   image: "/images/tours/varanasi-prayagraj.svg",
  //   badge: "Pilgrimage",
  //   highlights: ["Triveni Sangam", "Temple circuit", "Cultural drive"],
  //   itinerary: [
  //     { day: "Day 1", title: "Varanasi departure", description: "Drive to Prayagraj and visit key religious spots." },
  //     { day: "Day 2", title: "Return and city tour", description: "Return to Varanasi with some key heritage highlights." },
  //   ],
  //   inclusions: ["Comfortable travel", "Local assistance", "Sightseeing planning"],
  //   exclusions: ["Meals", "Hotel", "Personal shopping"],
  //   shortDescription: "A spiritual road trip designed for travellers who want to experience the sacred confluence and Kashi together.",
  //   pickup: "Varanasi pickup included",
  //   accommodation: "Optional accommodation can be arranged.",
  //   optionalActivities: ["Boat ride at Sangam", "Local market visit"],
  //   importantInfo: ["Timing for river activities depends on local schedules."],
  //   faq: [
  //     { question: "How far is Prayagraj from Varanasi?", answer: "It is approximately a 4 to 6 hour road trip, depending on the route and departures." },
  //   ],
  // },
  // {
  //   id: "varanasi-ayodhya-prayagraj",
  //   slug: "varanasi-ayodhya-prayagraj",
  //   title: "Varanasi + Ayodhya + Prayagraj",
  //   duration: "3 Days",
  //   priceFrom: 5299,
  //   destination: ["Varanasi", "Ayodhya", "Prayagraj"],
  //   category: ["Custom", "Spiritual"],
  //   rating: 4.8,
  //   image: "/images/tours/varanasi-tri-city.svg",
  //   badge: "Custom",
  //   highlights: ["Three-city journey", "Pilgrimage balance", "Private ride"],
  //   itinerary: [
  //     { day: "Day 1", title: "Varanasi arrival", description: "Check-in, ghat walk and evening aarti." },
  //     { day: "Day 2", title: "Ayodhya visit", description: "Temple circuit and road transfer." },
  //     { day: "Day 3", title: "Prayagraj & departure", description: "Sangam visit and return schedule." },
  //   ],
  //   inclusions: ["Private cab service", "Trip planning", "Local guidance"],
  //   exclusions: ["Meals and lodging", "Optional tickets"],
  //   shortDescription: "A multi-destination spiritual route for travellers looking to connect Kashi, Ayodhya and Prayagraj in a single journey.",
  //   pickup: "Pickup from Varanasi Airport or station",
  //   accommodation: "Stay recommendations provided upon request.",
  //   optionalActivities: ["Evening aarti", "Historic neighbourhood walk"],
  //   importantInfo: ["This route is best planned with advance coordination for hotel and road timing."],
  //   faq: [
  //     { question: "Can this be tailored for a family trip?", answer: "Yes, we can adjust timings, pace and rest stops to suit family or senior travellers." },
  //   ],
  // },
  {
    id: "varanasi-spiritual-yatra",
    slug: "varanasi-spiritual-yatra",
    title: "Prayagraj-Varanasi-Ayodhya Spiritual Yatra",
    duration: "4 Days / 3 Nights",
    priceFrom: 6999,
    destination: ["Varanasi", "Sarnath", "Ramnagar"],
    category: ["Pilgrimage", "Spiritual"],
    rating: 4.9,
    image: "/images/tours/PrayagAyodVarSacred.png",
    badge: "Spiritual",
    highlights: ["Temple visits", "Aarti", "Sunrise boat ride"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Ganga Aarti", description: "City orientation, darshan and evening prayers." },
      { day: "Day 2", title: "Kashi core", description: "Temples, ghats and local cultural stops." },
      { day: "Day 3", title: "Sarnath & heritage", description: "Pilgrimage sites and neighbourhood heritage walk." },
      { day: "Day 4", title: "Departure", description: "Last-minute shopping and departure transfer." },
    ],
    inclusions: ["Dedicated coordination", "Transport support", "Local expertise"],
    exclusions: ["Meals", "Optional activities", "Hotel charges"],
    shortDescription: "A soulful pilgrimage travel plan made for visitors who want a deeper spiritual connection with Kashi.",
    pickup: "Airport / Station / Hotel in Varanasi",
    accommodation: "Accommodation assistance available on request.",
    optionalActivities: ["Sunrise boat watch", "Temple visits after sunset"],
    importantInfo: ["Pacing can be adjusted for senior citizens and families."],
    faq: [
      { question: "Is this package good for senior travellers?", answer: "Yes, it can be paced gently with more rest and comfortable transfers." },
    ],
  },
  // {
  //   id: "ganga-aarti-experience",
  //   slug: "ganga-aarti-experience",
  //   title: "Ganga Aarti Experience",
  //   duration: "Evening Experience",
  //   priceFrom: 1499,
  //   destination: ["Varanasi"],
  //   category: ["Experience", "Spiritual"],
  //   rating: 4.8,
  //   image: "/images/tours/ganga-aarti.svg",
  //   badge: "Popular",
  //   highlights: ["Evening aarti", "Boat view", "Ghat walk"],
  //   itinerary: [
  //     { day: "Day 1", title: "Evening spiritual ritual", description: "Visit the riverfront, watch the aarti and explore the ghats." },
  //   ],
  //   inclusions: ["Guide support", "Aarti coordination", "Boat or ghat access assistance"],
  //   exclusions: ["Meals", "Boat tickets if separate", "Personal purchases"],
  //   shortDescription: "A calm, intimate evening designed around one of Varanasi’s most memorable rituals.",
  //   pickup: "Varanasi central areas",
  //   accommodation: "No hotel stay required.",
  //   optionalActivities: ["Boat ride", "Temple visit"],
  //   importantInfo: ["Best viewing points may vary by season and crowd conditions."],
  //   faq: [
  //     { question: "What is the best place to see the aarti?", answer: "Prime vantage points are along the main ghats, with boat bookings providing a different perspective." },
  //   ],
  // },
  // {
  //   id: "custom-varanasi-tour",
  //   slug: "custom-varanasi-tour",
  //   title: "Custom Varanasi Tour",
  //   duration: "Flexible",
  //   priceFrom: 2999,
  //   destination: ["Varanasi", "Sarnath", "Ayodhya"],
  //   category: ["Custom", "Family"],
  //   rating: 4.9,
  //   image: "/images/tours/custom-tour.svg",

  //   badge: "Custom",
  //   highlights: ["Flexible days", "Private plan", "Trip matching"],
  //   itinerary: [
  //     { day: "Flexible", title: "Custom route", description: "Tailor your visit with temples, ghats, city heritage and personal interests." },
  //   ],
  //   inclusions: ["Custom itinerary planning", "Local coordination", "Transport suggestions"],
  //   exclusions: ["Meals", "Optional tickets", "Hotel"],
  //   shortDescription: "A personalised tour for families, couples, corporate groups and spiritual travellers with unique interests.",
  //   pickup: "Flexible pickup points",
  //   accommodation: "Accommodation can be added as needed.",
  //   optionalActivities: ["Food tours", "Photographic walks"],
  //   importantInfo: ["The route is adjusted based on travel style, age group and interest."],
  //   faq: [
  //     { question: "Can I request a custom route?", answer: "Yes. Share your travel dates, interests and preferred pace and we can create a suitable itinerary." },
  //   ],
  // },
];

export const vehicles: Vehicle[] = [
  {
    id: "swift-dzire",
    name: "Swift Dzire",
    category: "Sedan",
    seating: 4,
    luggage: "2 medium",
    fuel: "Petrol",
    cityRate: 1599,
    outstationRate: 13,
    airportRate: 999,
    dayPackageRate: 2399,
    image: "/images/cabs/swift-dzire.png",
    features: ["AC", "Ideal for couples", "Airport transfer"],
    popular: true,
  },
  {
    id: "honda-amaze",
    name: "Honda Amaze",
    category: "Sedan",
    seating: 4,
    luggage: "2 medium",
    fuel: "Petrol",
    cityRate: 1699,
    outstationRate: 14,
    airportRate: 1099,
    dayPackageRate: 2499,
    image: "/images/cabs/honda-amaze.svg",
    features: ["AC", "Comfortable seats", "Good for airport runs"],
  },
  {
    id: "ertiga",
    name: "Ertiga",
    category: "MPV",
    seating: 6,
    luggage: "3 medium",
    fuel: "Petrol",
    cityRate: 2399,
    outstationRate: 17,
    airportRate: 1499,
    dayPackageRate: 2999,
    image: "/images/cabs/ertiga.png",
    features: ["Space for families", "AC", "Luggage friendly"],
    popular: true,
  },
  {
    id: "innova",
    name: "Innova",
    category: "SUV",
    seating: 7,
    luggage: "4 medium",
    fuel: "Diesel",
    cityRate: 2899,
    outstationRate: 19,
    airportRate: 1699,
    dayPackageRate: 3499,
    image: "/images/cabs/innova.png",
    features: ["Tour friendly", "High legroom", "Comfortable for 7"],
    popular: true,
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta",
    category: "Premium SUV",
    seating: 7,
    luggage: "4 medium",
    fuel: "Diesel",
    cityRate: 3499,
    outstationRate: 22,
    airportRate: 1899,
    dayPackageRate: 3999,
    image: "/images/cabs/innova-crysta.png",
    features: ["Premium comfort", "Best for family tours", "Strong luggage space"],
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller",
    category: "Group",
    seating: 12,
    luggage: "6 medium",
    fuel: "Diesel",
    cityRate: 3999,
    outstationRate: 28,
    airportRate: 2199,
    dayPackageRate: 4999,
    image: "/images/cabs/tempo.png",
    features: ["Group travel", "AC available", "Large baggage room"],
  },
  {
    id: "urbania",
    name: "Urbania",
    category: "Luxury MPV",
    seating: 6,
    luggage: "4 medium",
    fuel: "Diesel",
    cityRate: 4599,
    outstationRate: 30,
    airportRate: 2699,
    dayPackageRate: 5499,
    image: "/images/cabs/urbania.png",
    features: ["Luxury seating", "Good for premium trips", "Comfortable ride"],
  },
];

export const tempoTravellers: TempoTraveller[] = [
  { id: "tempo-9", name: "9 Seater", seating: 9, luggage: "4 medium", ac: true, vehicleType: "Tempo Traveller", airportTransferRate: 1999, localPackageRate: 2999, outstationRate: 18, image: "/images/tempo/tempo-9.svg" },
  { id: "tempo-12", name: "12 Seater", seating: 12, luggage: "5 medium", ac: true, vehicleType: "Tempo Traveller", airportTransferRate: 2399, localPackageRate: 3499, outstationRate: 22, image: "/images/tempo/tempo-12.svg" },
  { id: "tempo-17", name: "17 Seater", seating: 17, luggage: "7 medium", ac: true, vehicleType: "Tempo Traveller", airportTransferRate: 3199, localPackageRate: 4499, outstationRate: 28, image: "/images/tempo/tempo-17.svg" },
  { id: "tempo-20", name: "20 Seater", seating: 20, luggage: "8 medium", ac: true, vehicleType: "Tempo Traveller", airportTransferRate: 3699, localPackageRate: 5299, outstationRate: 32, image: "/images/tempo/tempo-20.svg" },
  { id: "tempo-26", name: "26 Seater", seating: 26, luggage: "9 medium", ac: true, vehicleType: "Tempo Traveller", airportTransferRate: 4499, localPackageRate: 6299, outstationRate: 38, image: "/images/tempo/tempo-26.svg" },
];




export const guides: Guide[] = [
  { id: "Shivam-Dwivedi", slug: "Shivam-Dwivedi", name: "Shivam Dwivedi", languages: ["English", "Hindi"], experience: "5 years", specialization: ["Temple tours", "Family travel", "Group Tour"], rating: 4.9, hourlyRate: 1500, availability: "Available today", image: "/images/guides/guide-1.svg", verified: true },
  { id: "Amit-Kumar", slug: "Amit-Kumar", name: "Amit Kumar", languages: ["English", "Hindi"], experience: "5 years", specialization: ["Heritage walks", "Pilgrimage routes"], rating: 4.8, hourlyRate: 1500, availability: "Available this week", image: "/images/guides/guide-2.svg", verified: true },
  { id: "Sahil", slug: "Sahil", name: "Sahil", languages: ["Hindi", "English"], experience: "4 years", specialization: ["City heritage", "Custom sightseeing"], rating: 4.7, hourlyRate: 1500, availability: "Available tomorrow", image: "/images/guides/guide-3.svg" },
  { id: "Adarsh-Singh", slug: "Adarsh-Singh", name: "Adarsh Singh", languages: ["English", "Hindi"], experience: "5 years", specialization: ["Senior-friendly travel", "Photography walks"], rating: 4.8, hourlyRate: 1500, availability: "Available this weekend", image: "/images/guides/guide-4.svg" },
];

export const destinations: Destination[] = [
  { id: "varanasi", slug: "varanasi", name: "Varanasi", subtitle: "The spiritual heart of Kashi", image: "/images/destinations/varanasi.svg", description: "A city of ghats, temples and sacred rituals that draws devotees, travellers and photographers from across the world.", attractions: ["Kashi Vishwanath Temple", "Dashashwamedh Ghat", "Assi Ghat", "Ganga Aarti", "Sunrise boat rides"], thingsToDo: ["Sunrise boat ride", "Ganga Aarti", "Heritage walks"], howToReach: ["Airport: 25 min from city centre", "Railway station: 10 min by cab", "Local auto and cab service available"], bestTime: "October to March", suggestedDuration: "2-3 days", tours: ["Varanasi 2 Days / 1 Night", "Spiritual Yatra"] },
  { id: "sarnath", slug: "sarnath", name: "Sarnath", subtitle: "Buddhist heritage site", image: "/images/destinations/sarnath.svg", description: "A peaceful pilgrimage destination with Buddhist monuments and monastery heritage in a soothing setting.", attractions: ["Dhamekh Stupa", "Mulagandhakuti Vihara", "Sarnath Museum"], thingsToDo: ["Dhamekh visit", "Monastery circuit", "Evening walk"], howToReach: ["20-30 min by cab from Varanasi", "Road access via NH-7"], bestTime: "Winter and early spring", suggestedDuration: "Half day", tours: ["Varanasi & Sarnath"] },
  { id: "ayodhya", slug: "ayodhya", name: "Ayodhya", subtitle: "Sacred city of Rama", image: "/images/destinations/ayodhya.svg", description: "A revered pilgrimage destination known for its temples, ghats and deep connection to the Ramayana.", attractions: ["Ram Janmabhoomi", "Hanuman Garhi", "Saryu Ghat"], thingsToDo: ["Temple darshan", "Evening aarti", "Heritage walk"], howToReach: ["Road trip from Varanasi", "Private cab and tempo options"], bestTime: "October to March", suggestedDuration: "1-2 days", tours: ["Varanasi + Ayodhya"] },
  { id: "prayagraj", slug: "prayagraj", name: "Prayagraj", subtitle: "Confluence of faith and history", image: "/images/destinations/prayagraj.svg", description: "Known for the sacred Triveni Sangam and its cultural importance in the Ganga-Yamuna tradition.", attractions: ["Triveni Sangam", "Anand Bhavan", "Historical landmarks"], thingsToDo: ["Sangam visit", "Temple circuit", "Riverfront walk"], howToReach: ["Road travel from Varanasi", "Private cab suggested"], bestTime: "Winter and festival seasons", suggestedDuration: "1-2 days", tours: ["Varanasi + Prayagraj"] },
  { id: "vindhyachal", slug: "vindhyachal", name: "Vindhyachal", subtitle: "Shakti pilgrimage", image: "/images/destinations/vindhyachal.svg", description: "A revered Shakti Peeth and an essential stop for pilgrims seeking a powerful spiritual experience.", attractions: ["Vindhya Vasini Temple", "Mata temples", "River area"], thingsToDo: ["Temple darshan", "Pilgrimage route", "Local photography"], howToReach: ["Road trip from Varanasi", "Rental cab friendly"], bestTime: "Year-round with cooler months", suggestedDuration: "1 day", tours: ["Custom pilgrimage route"] },
  { id: "bodh-gaya", slug: "bodh-gaya", name: "Bodh Gaya", subtitle: "Land of Buddha", image: "/images/destinations/bodh-gaya.svg", description: "A pilgrimage destination of profound peace and meditation, centered around the Bodhi tree and monasteries.", attractions: ["Mahabodhi Temple", "Bodhi Tree", "Monasteries"], thingsToDo: ["Temple visit", "Meditation walk", "Monastery circuit"], howToReach: ["Road and rail connectivity from Varanasi", "Tour packages available"], bestTime: "Winter and early spring", suggestedDuration: "1-2 days", tours: ["Bodh Gaya extension tour"] },
  { id: "chitrakoot", slug: "chitrakoot", name: "Chitrakoot", subtitle: "Sacred forest retreat", image: "/images/destinations/chitrakoot.svg", description: "A quiet and scenic pilgrimage destination known for its temples, ghats and forest setting.", attractions: ["Ramghat", "Kamadgiri", "Pilgrimage attractions"], thingsToDo: ["Pilgrimage walk", "River views", "Heritage stops"], howToReach: ["Road trip via rental cab", "Best for private groups"], bestTime: "October to March", suggestedDuration: "1 day", tours: ["Custom group tour"] },
  { id: "chunar", slug: "chunar", name: "Chunar", subtitle: "Historic fort town", image: "/images/destinations/chunar.svg", description: "A lesser-known destination with a historic fort, river views and a calm atmosphere for heritage lovers.", attractions: ["Chunar Fort", "River valley", "Local heritage"], thingsToDo: ["Fort visit", "Photography", "Scenic drive"], howToReach: ["Road trip from Varanasi", "Private cab highly recommended"], bestTime: "Winter months", suggestedDuration: "1 day", tours: ["Regional heritage route"] },
];

export const blogPosts: BlogPost[] = [
  { id: "best-places-varanasi", slug: "best-places-to-visit-in-varanasi", title: "Best Places to Visit in Varanasi", category: "Varanasi Travel Guide", excerpt: "A practical guide to the city’s most meaningful ghats, temples and local experiences.", image: "/images/blog/varanasi-guide.svg", readTime: "5 min read", date: "May 2026" },
  { id: "kashi-vishwanath-guide", slug: "complete-kashi-vishwanath-temple-guide", title: "Complete Kashi Vishwanath Temple Guide", category: "Temple Guide", excerpt: "Learn the temple flow, best timings and what to expect before you go.", image: "/images/blog/temple-guide.svg", readTime: "6 min read", date: "May 2026" },
  { id: "best-time-varanasi", slug: "best-time-to-visit-varanasi", title: "Best Time to Visit Varanasi", category: "Travel Tips", excerpt: "Know when to go for temple visits, boat rides and comfortable weather.", image: "/images/blog/best-time.svg", readTime: "4 min read", date: "June 2026" },
  { id: "experience-ganga-aarti", slug: "how-to-experience-ganga-aarti", title: "How to Experience Ganga Aarti", category: "Ghats", excerpt: "Plan a respectful and memorable evening aarti experience along the riverfront.", image: "/images/blog/ganga-aarti.svg", readTime: "5 min read", date: "June 2026" },
  { id: "varanasi-ayodhya-guide", slug: "varanasi-to-ayodhya-travel-guide", title: "Varanasi to Ayodhya Travel Guide", category: "Ayodhya", excerpt: "Useful route tips and planning advice for a combined spiritual road trip.", image: "/images/blog/ayodhya-guide.svg", readTime: "6 min read", date: "July 2026" },
  { id: "varanasi-prayagraj-guide", slug: "varanasi-to-prayagraj-travel-guide", title: "Varanasi to Prayagraj Travel Guide", category: "Prayagraj", excerpt: "A practical guide to planning a Varanasi–Prayagraj spiritual trip.", image: "/images/blog/prayagraj-guide.svg", readTime: "5 min read", date: "July 2026" },
  { id: "best-ghats-varanasi", slug: "best-ghats-in-varanasi", title: "Best Ghats in Varanasi", category: "Ghats", excerpt: "From sunrise rituals to hidden river corners, discover the soul of the ghats.", image: "/images/blog/ghats.svg", readTime: "4 min read", date: "August 2026" },
  { id: "two-day-itinerary", slug: "2-day-varanasi-itinerary", title: "2 Day Varanasi Itinerary", category: "Kashi Darshan", excerpt: "A balanced plan covering temples, spiritual experiences and boat rides in two days.", image: "/images/blog/two-day.svg", readTime: "7 min read", date: "August 2026" },
];

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Riya S.", trip: "Varanasi 2 Days / 1 Night", quote: "The itinerary was thoughtful, relaxed and very well paced. We felt supported throughout the trip and the guide was genuinely helpful.", label: "Family traveller" },
  { id: "t2", name: "Harsh V.", trip: "Ayodhya & Varanasi Circuit", quote: "From airport pickup to temple guidance, everything was organized smoothly. It felt personal and professional.", label: "Pilgrim" },
  { id: "t3", name: "Nadia M.", trip: "Boat & Aarti Experience", quote: "The evening boat ride changed the whole experience for us. We saw the ghats in a way we never would have on our own.", label: "International traveller" },
];

export const faqs: FAQItem[] = [
  { question: "Can I book a cab from Varanasi airport to the hotel?", answer: "Yes, airport transfers are available with sedan, SUV and larger group vehicles depending on your travel group and luggage.", category: "Cab Rental" },
  { question: "Do you offer local tour guides in English and Hindi?", answer: "Yes, we can arrange multilingual guides including English, Hindi, French and Japanese based on availability and your itinerary.", category: "Guides" },
  { question: "What is included in a typical Varanasi tour package?", answer: "Most packages include local transfers, sightseeing planning and guide support, while meals, hotel stays and optional activities may be added separately.", category: "Tour Packages" },
  { question: "Is boat booking available in advance?", answer: "Yes, sunrise, sunset and aarti boat rides can be planned in advance and on request based on the route and capacity.", category: "Boat Ride" },
  { question: "What payment methods are accepted?", answer: "We usually confirm routes and fare details before booking and can discuss the most suitable payment method once your itinerary is finalised.", category: "Payments" },
];

export const localPlaces: LocalPlace[] = [
  { slug: "kashi-vishwanath-temple", title: "Kashi Vishwanath Temple", summary: "One of the most sacred Shiva temples in the world and a central part of Varanasi’s spiritual identity.", image: "/images/places/kashi-vishwanath.svg", quickFacts: [{ label: "Importance", value: "Major Shiva shrine" }, { label: "Area", value: "Varanasi" }, { label: "Best For", value: "Early morning darshan" }], sections: [{ heading: "Overview", content: ["Kashi Vishwanath Temple is one of the holiest pilgrimage sites in India and a key stop for devotees visiting Varanasi.", "The temple’s spiritual atmosphere is strongest during early mornings and evening temple rituals."] }, { heading: "What to know", content: ["Plan ahead for crowd flow, check local timings, and keep a little extra time for the lively temple corridor and surrounding lanes.", "A local guide can help you understand the route, dress etiquette and the best nearby ghats. "] }] },
  { slug: "dashashwamedh-ghat", title: "Dashashwamedh Ghat", summary: "A grand riverfront ghat known for spiritual ceremonies, evening lights and lively devotional energy.", image: "/images/places/dashashwamedh.svg", quickFacts: [{ label: "Type", value: "Main ghat" }, { label: "Best Time", value: "Evening" }, { label: "Experience", value: "Aarti and riverfront walk" }], sections: [{ heading: "Overview", content: ["Dashashwamedh Ghat is one of Varanasi’s most iconic ghats and often the main setting for evening rituals.", "It is ideal for travellers who want to experience the city’s sacred rhythm at close quarters."] }, { heading: "What to know", content: ["Evening visits can be crowded, but the atmosphere is deeply memorable. A boat ride offers a different viewpoint of the ritual from the river."] }] },
  { slug: "assi-ghat", title: "Assi Ghat", summary: "A popular riverfront spot for sunrise views, temple visits and relaxed city walks.", image: "/images/places/assi-ghat.svg", quickFacts: [{ label: "Type", value: "Riverfront ghat" }, { label: "Best Time", value: "Sunrise" }, { label: "Experience", value: "Boating and walk" }], sections: [{ heading: "Overview", content: ["Assi Ghat is known for its peaceful morning atmosphere and easy access to local rituals and boat rides.", "Many travellers begin their journey here for a calm sunrise experience and an easy morning walk along the river."] }, { heading: "What to know", content: ["This area is especially good for sunrise sightseeing and a gentle start to the day before the city becomes fuller."] }] },
  { slug: "manikarnika-ghat", title: "Manikarnika Ghat", summary: "A deeply spiritual cremation ghat with profound cultural, philosophical and religious importance.", image: "/images/places/manikarnika.svg", quickFacts: [{ label: "Type", value: "Sacred cremation ghat" }, { label: "Best Time", value: "Daytime viewing" }, { label: "Experience", value: "Cultural understanding" }], sections: [{ heading: "Overview", content: ["Manikarnika Ghat carries historical and spiritual weight for pilgrims and visitors interested in understanding Varanasi’s rituals.", "It is not a sightseeing stop in the usual sense, but it provides insight into the city’s sacred and cyclical traditions."] }, { heading: "What to know", content: ["Visitors should approach with respect, keep the tone quiet and be mindful that the space is tied to personal and religious experiences."] }] },
  { slug: "sarnath", title: "Sarnath", summary: "A serene Buddhist heritage centre linked to Gautama Buddha’s teachings and pilgrimage history.", image: "/images/places/sarnath.svg", quickFacts: [{ label: "Type", value: "Buddhist heritage site" }, { label: "Best Time", value: "Morning" }, { label: "Experience", value: "Stupas and monasteries" }], sections: [{ heading: "Overview", content: ["Sarnath is a peaceful destination where Buddhism’s teachings and architecture meet in one tranquil setting.", "It is ideal for travellers seeking both reflection and heritage exploration."] }, { heading: "What to know", content: ["A half-day visit is often enough to understand the major landmarks, though visitors can easily spend longer if they want to explore the monasteries and museums."] }] },
  { slug: "ganga-aarti", title: "Ganga Aarti", summary: "An evening river ritual blending sound, light and devotion on the ghats of Varanasi.", image: "/images/places/ganga-aarti.svg", quickFacts: [{ label: "Best Time", value: "Evening" }, { label: "Viewpoint", value: "Main ghats" }, { label: "Experience", value: "Spiritual ritual" }], sections: [{ heading: "Overview", content: ["Ganga Aarti is one of the most memorable experiences in Varanasi and an important part of the city’s evening rhythm.", "The ritual is best understood as a spiritual gathering rather than as a purely visual performance."] }, { heading: "What to know", content: ["Different ghats host variations in timing and atmosphere. A boat ride or a local guide helps visitors choose the most suitable viewing spot."] }] },
  { slug: "banaras-ghats", title: "Banaras Ghats", summary: "A sacred riverfront of layered temples, rituals, boats, narrow lanes and timeless daily life.", image: "/images/places/ghats.svg", quickFacts: [{ label: "Type", value: "Riverfront stretch" }, { label: "Best For", value: "Walks and photography" }, { label: "Experience", value: "Pilgrimage and culture" }], sections: [{ heading: "Overview", content: ["The ghats of Banaras are not just scenic stops; they are living spaces where ritual, commerce, memory and daily life unfold together.", "Each ghat has its own mood, from quiet morning rituals to the evening spiritual rush."] }, { heading: "What to know", content: ["A slow walk, ideally with a guide, gives the fullest sense of the ghats and helps travellers understand the symbolism and routines of the riverfront."] }] },
  { slug: "kaal-bhairav-temple", title: "Kaal Bhairav Temple", summary: "A revered temple dedicated to Kaal Bhairav, known for its strong spiritual atmosphere and historical significance.", image: "/images/places/kaal-bhairav.svg", quickFacts: [{ label: "Importance", value: "Ancient temple" }, { label: "Best Time", value: "Morning / evening" }, { label: "Experience", value: "Pilgrimage route" }], sections: [{ heading: "Overview", content: ["Kaal Bhairav Temple is part of Varanasi’s larger spiritual landscape and draws devotees for blessings and prayer.", "The temple is often included in a broader Kashi pilgrimage route for travellers seeking a deeper city experience."] }, { heading: "What to know", content: ["The atmosphere is intense and devotional, so visitors should be prepared for a busy and energetic setting."] }] },
  { slug: "sankat-mochan-temple", title: "Sankat Mochan Temple", summary: "A highly revered temple devoted to Hanuman and known for its calm spiritual environment.", image: "/images/places/sankat-mochan.svg", quickFacts: [{ label: "Deity", value: "Hanuman" }, { label: "Best Time", value: "Morning" }, { label: "Experience", value: "Prayer and peace" }], sections: [{ heading: "Overview", content: ["Sankat Mochan Temple is loved for its devotional atmosphere and efficient connectivity within the city’s spiritual geography.", "It is well suited for travellers wanting a calmer temple visit outside the busiest core routes."] }, { heading: "What to know", content: ["As with many Varanasi temples, local customs and crowd flow vary by time of day and festival periods."] }] },
  { slug: "ramnagar-fort", title: "Ramnagar Fort", summary: "A historic fort on the opposite bank of the Ganga that reflects a different layer of Banaras’s royal heritage.", image: "/images/places/ramnagar-fort.svg", quickFacts: [{ label: "Type", value: "Historic fort" }, { label: "Best For", value: "Heritage and views" }, { label: "Experience", value: "Royal Banaras" }], sections: [{ heading: "Overview", content: ["Ramnagar Fort offers a window into the princely history of Varanasi and its relationship with the river and surrounding city.", "It pairs well with an evening ghat visit or a broader heritage circuit."] }, { heading: "What to know", content: ["A local guide can help make sense of the fort’s history and its place within the city’s larger heritage landscape."] }] },
];

export const mapLinks = {
  googleMaps: "https://maps.google.com/?q=Varanasi+India",
};
