import type { Destination } from "@/lib/data";
import { destinations } from "@/lib/data";

export interface RegionalDestination extends Destination {
  state: string;
}

export interface RegionalTourPackage {
  id: string;
  slug: string;
  title: string;
  state: string;
  destinations: string[];
  category: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  days: number;
  nights: number;
  itinerary: { day: number; title: string; description: string }[];
  attractions: string[];
  accommodation: string;
  transportOptions: string[];
  meals: string[];
  inclusions: string[];
  exclusions: string[];
  travelNotes: string[];
  bestTime: string;
  startingPrice?: number;
  pricingBasis?: "per-person" | "per-group";
  minimumGroupSize?: number;
  maximumGroupSize?: number;
  addOns: string[];
  cancellationPolicy: string;
  availability: "ENQUIRY_ONLY" | "AVAILABLE";
  faqs: { question: string; answer: string }[];
  relatedPackages: string[];
}

const localImage = "/images/destinations/varanasi.svg";

function place(
  state: string,
  slug: string,
  name: string,
  subtitle: string,
  attractions: string[],
  bestTime: string,
  suggestedDuration: string,
  description: string,
): RegionalDestination {
  return {
    id: slug,
    slug,
    name,
    state,
    subtitle,
    image: localImage,
    description,
    attractions,
    thingsToDo: attractions.slice(0, 3).map((attraction) => `Visit ${attraction}`),
    howToReach: ["Road, rail and local transport options vary by route; confirm before travel."],
    bestTime,
    suggestedDuration,
    tours: [],
  };
}

const stateBySlug: Record<string, string> = {
  varanasi: "Uttar Pradesh",
  sarnath: "Uttar Pradesh",
  ayodhya: "Uttar Pradesh",
  prayagraj: "Uttar Pradesh",
  vindhyachal: "Uttar Pradesh",
  chitrakoot: "Uttar Pradesh",
  chunar: "Uttar Pradesh",
  "bodh-gaya": "Bihar",
};

// const additionalDestinations: RegionalDestination[] = [
//   place("Uttar Pradesh", "vrindavan", "Vrindavan", "A devotional town on the Yamuna", ["Banke Bihari Temple", "Prem Mandir", "ISKCON Temple"], "October to March", "1-2 days", "A major Krishna pilgrimage town known for temples, devotional traditions and the Yamuna riverfront."),
//   place("Uttar Pradesh", "mathura", "Mathura", "Krishna's birthplace", ["Shri Krishna Janmabhoomi", "Dwarkadhish Temple", "Vishram Ghat"], "October to March", "1-2 days", "A historic pilgrimage city with important Krishna sites, temples and ghats."),
//   place("Uttar Pradesh", "agra", "Agra", "Mughal-era heritage", ["Taj Mahal", "Agra Fort", "Heritage sightseeing"], "October to March", "1-2 days", "Agra brings together celebrated Mughal architecture, historic forts and a lively old city."),
//   place("Rajasthan", "khatu-shyam-ji", "Khatu Shyam Ji", "Temple pilgrimage", ["Khatu Shyam Ji Temple", "Shyam Kund", "Local pilgrimage market"], "October to March", "1 day", "A pilgrimage destination centered on Khatu Shyam Ji Temple. Darshan timing and access depend on local arrangements."),
//   place("Rajasthan", "mehandipur-balaji", "Mehandipur Balaji", "Temple pilgrimage", ["Mehandipur Balaji Temple", "Local temple complex"], "October to March", "1 day", "A temple pilgrimage destination in Rajasthan. Visitors should check current temple guidance and local customs before travelling."),
//   place("Rajasthan", "karni-mata-temple", "Karni Mata Temple", "Deshnok and Bikaner heritage", ["Karni Mata Temple", "Bikaner old city", "Junagarh Fort"], "October to March", "1-2 days", "Visit the distinctive Karni Mata Temple at Deshnok and combine it with Bikaner's historic sights."),
//   place("Rajasthan", "jaipur", "Jaipur", "The Pink City", ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar"], "October to March", "2-3 days", "Rajasthan's capital pairs grand forts and palaces with lively markets and historic neighborhoods."),
//   place("Rajasthan", "jodhpur", "Jodhpur", "The Blue City", ["Mehrangarh Fort", "Jaswant Thada", "Blue City"], "October to March", "2 days", "Jodhpur is known for its hilltop fort, blue-painted old city and layered Marwar heritage."),
//   place("Rajasthan", "udaipur", "Udaipur", "Lakeside heritage city", ["City Palace", "Lake Pichola", "Old City"], "October to March", "2-3 days", "A lakeside city of palaces, historic lanes and cultural sights in southern Rajasthan."),
//   place("Rajasthan", "jaisalmer", "Jaisalmer", "The Golden City", ["Jaisalmer Fort", "Sam Sand Dunes", "Desert safari", "Cultural experiences"], "November to February", "2-3 days", "Explore the sandstone fort and havelis, with optional desert experiences subject to local availability."),
//   place("Madhya Pradesh", "ujjain", "Ujjain", "A major Shaiva pilgrimage city", ["Shri Mahakaleshwar Jyotirlinga Temple", "Ram Ghat", "Harsiddhi Temple"], "October to March", "1-2 days", "Ujjain is a historic pilgrimage city on the Shipra, known for Mahakaleshwar and other important shrines."),
//   place("Madhya Pradesh", "omkareshwar", "Omkareshwar", "Narmada river pilgrimage", ["Omkareshwar Jyotirlinga Temple", "Narmada riverfront", "Mamleshwar Temple"], "October to March", "1-2 days", "Omkareshwar's temples and riverfront draw pilgrims to an island setting on the Narmada."),
//   place("Madhya Pradesh", "khajuraho", "Khajuraho", "UNESCO-listed temple heritage", ["Western Group of Temples", "Khajuraho temple complex", "Local heritage sites"], "October to March", "1-2 days", "Khajuraho is renowned for its historic temple architecture and sculptural heritage."),
//   place("Madhya Pradesh", "bandhavgarh", "Bandhavgarh National Park", "Forest and wildlife", ["Wildlife safari zones", "Forest landscapes", "Nature experiences"], "October to June, subject to park schedules", "2-3 days", "A forest destination for wildlife and nature experiences. Park access, safari permits and sightings are not guaranteed."),
//   place("Madhya Pradesh", "gwalior", "Gwalior", "Fort city and royal heritage", ["Gwalior Fort", "Jai Vilas Palace", "Historic old city"], "October to March", "1-2 days", "A central Indian heritage city with an imposing hilltop fort and royal architecture."),
//   place("Madhya Pradesh", "sanchi", "Sanchi", "Ancient Buddhist heritage", ["Sanchi Stupa", "Monastery remains", "Archaeological Museum"], "October to March", "Half day to 1 day", "Sanchi preserves an important Buddhist archaeological landscape and ancient monuments."),
//   place("Delhi", "delhi", "Delhi", "Capital heritage and city life", ["Qutub Minar", "Red Fort (Lal Qila)", "Humayun's Tomb", "India Gate and National War Memorial", "Swaminarayan Akshardham Temple", "Lotus Temple", "Kalkaji Mandir"], "October to March", "2-3 days", "Delhi offers layered heritage, spiritual landmarks and customizable city sightseeing across its historic districts."),
//   place("Himachal Pradesh", "manali-solang", "Manali and Solang Valley", "Mountain holiday base", ["Manali", "Solang Valley", "Old Manali"], "March to June and October to December", "3-4 days", "A popular mountain itinerary; access to high-altitude roads and activities is seasonal and weather-dependent."),
//   place("Himachal Pradesh", "dharamshala-mcleod-ganj", "Dharamshala and McLeod Ganj", "Himalayan culture and nature", ["McLeod Ganj", "Tsuglagkhang Complex", "Dharamshala viewpoints"], "March to June and September to November", "2-3 days", "A hill destination known for mountain views, Tibetan cultural sites and walking routes."),
//   place("Himachal Pradesh", "shimla-kufri", "Shimla and Kufri", "Colonial-era hill station", ["Shimla Ridge", "Mall Road", "Kufri"], "March to June and December to February", "2-3 days", "A classic hill-station pairing with seasonal snow and road conditions that should be checked before departure."),
//   place("Himachal Pradesh", "spiti-valley", "Spiti Valley", "High-altitude Himalayan journey", ["Key Monastery", "Tabo Monastery", "Spiti villages"], "June to September, subject to road access", "6-9 days", "A remote high-altitude region requiring careful acclimatization and current road-condition checks."),
//   place("Himachal Pradesh", "dalhousie-khajjiar", "Dalhousie and Khajjiar", "Forest and meadow retreat", ["Dalhousie", "Khajjiar", "Panchpula"], "March to June and September to November", "3-4 days", "A relaxed hill itinerary with access and weather varying by season."),
//   place("Himachal Pradesh", "jibhi-tirthan-valley", "Jibhi and Tirthan Valley", "Nature and village stays", ["Jibhi", "Tirthan Valley", "Great Himalayan National Park buffer area"], "March to June and September to November", "3-4 days", "A nature-focused region of small villages and river valleys; local road access can change with weather."),
//   place("Punjab", "amritsar", "Amritsar", "Sikh heritage and living history", ["Sri Harmandir Sahib (Golden Temple)", "Attari-Wagah Border ceremony", "Jallianwala Bagh"], "October to March", "2-3 days", "Amritsar offers a meaningful blend of pilgrimage, history and Punjabi food and culture."),
//   place("Odisha", "puri", "Puri", "Coastal pilgrimage city", ["Shree Jagannath Temple", "Puri Golden Beach", "Local temple district"], "October to February", "2-3 days", "Puri combines an important pilgrimage tradition with a long coastline. Temple access follows local rules."),
//   place("Odisha", "konark", "Konark", "Sun Temple heritage", ["Konark Sun Temple", "Archaeological complex", "Chandrabhaga Beach"], "October to February", "Half day to 1 day", "Konark is known for its monumental temple architecture and coastal setting."),
//   place("Odisha", "dhauli", "Dhauli", "Buddhist peace landmark", ["Dhauli Shanti Stupa", "Daya River area", "Ashokan heritage"], "October to February", "Half day", "A peaceful heritage stop near Bhubaneswar, associated with Ashokan history and Buddhist traditions."),
//   place("Odisha", "chilika-lake", "Chilika Lake", "Lagoon and nature excursion", ["Chilika Lake", "Satapada", "Lagoon landscapes"], "November to February", "1 day", "A major coastal lagoon with boat excursions subject to weather, local operations and wildlife rules."),
//   place("Odisha", "gopalpur", "Gopalpur Beach", "Quiet coastal break", ["Gopalpur Beach", "Old port area", "Coastal walks"], "October to February", "1-2 days", "A relaxed beach destination on Odisha's southern coast."),
//   place("Odisha", "chandipur", "Chandipur Beach", "Unique northern coastline", ["Chandipur Beach", "Coastal landscape", "Local fishing communities"], "October to February", "1-2 days", "A distinctive coastal destination; shoreline conditions and local access should be checked on the day."),
//   place("Odisha", "daringbadi", "Daringbadi", "Hill and nature retreat", ["Hill viewpoints", "Coffee and spice gardens", "Waterfalls in season"], "October to March", "2-3 days", "A hill destination in Odisha suited to nature and family trips, with seasonal road and waterfall conditions."),
// ];

const additionalDestinations: RegionalDestination[] = [
  // ======================= UTTAR PRADESH =======================
  place(
    "Uttar Pradesh",
    "vrindavan",
    "Vrindavan",
    "Land of Lord Krishna's childhood and divine Raas Leela",
    ["Banke Bihari Temple", "Prem Mandir", "ISKCON Krishna Balaram Mandir", "Nidhivan & Seva Kunj", "Radha Raman Temple", "Govind Dev Ji Temple", "Kesi Ghat on the Yamuna"],
    "October to March (Holi in Feb–Mar and Janmashtami in Aug–Sep are special but very crowded)",
    "1-2 days",
    "Vrindavan, on the banks of the Yamuna in the Braj region, is where Lord Krishna is believed to have spent his childhood and performed the divine Raas Leela with Radha and the gopis. Often called the town of thousands of temples, it is one of the most important Vaishnava pilgrimage centres in India. The Banke Bihari Temple houses an idol revealed by the saint Swami Haridas, the white-marble Prem Mandir is famous for its evening light show, and the ISKCON Krishna Balaram Mandir, founded by Srila Prabhupada, draws devotees from around the world. The red sandstone Govind Dev Ji Temple, built in 1590 by Raja Man Singh of Amber, is one of the finest examples of early temple architecture in North India. Vrindavan is only about 15 km from Mathura, and its Holi celebrations, especially the flower Holi at Banke Bihari, are world-famous."
  ),
  place(
    "Uttar Pradesh",
    "mathura",
    "Mathura",
    "Birthplace of Lord Krishna and one of the seven holy cities",
    ["Shri Krishna Janmabhoomi", "Dwarkadhish Temple", "Vishram Ghat & Yamuna Aarti", "Govardhan Hill Parikrama", "Gokul", "Government Museum Mathura"],
    "October to March (Janmashtami and Holi are the biggest festivals)",
    "1-2 days",
    "Mathura is revered as the birthplace of Lord Krishna and is one of the Sapta Puri, the seven holiest cities of Hinduism. At Shri Krishna Janmabhoomi, devotees visit the sanctum marking the prison cell of King Kansa where Krishna was born. Vishram Ghat is where Krishna is believed to have rested after defeating Kansa, and its evening Yamuna Aarti is a beautiful sight. The Dwarkadhish Temple, built in 1814, is famous for its Rajasthani-style architecture and grand Jhoola and Holi festivities. Mathura has also been an important city for over 2,500 years; during the Kushan period it was a major centre of art, and the Government Museum preserves outstanding Mathura School sculptures. Nearby Govardhan Hill, Gokul, Barsana and Nandgaon complete the sacred Braj circuit."
  ),
  place(
    "Uttar Pradesh",
    "agra",
    "Agra",
    "City of the Taj Mahal and grand Mughal heritage",
    ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Itimad-ud-Daulah (Baby Taj)", "Mehtab Bagh sunset view", "Kinari Bazaar"],
    "October to March (Taj Mahal is closed on Fridays)",
    "1-2 days",
    "Agra was the capital of the Mughal Empire under Akbar, Jahangir and Shah Jahan, and today it is home to three UNESCO World Heritage Sites. The Taj Mahal, built by Emperor Shah Jahan between about 1632 and 1653 in memory of his wife Mumtaz Mahal, is the most famous monument in India and one of the New Seven Wonders of the World. The red sandstone Agra Fort, rebuilt by Akbar from 1565, was the seat of Mughal power, and Shah Jahan spent his last years here looking towards the Taj. About 40 km away, Fatehpur Sikri was Akbar's planned capital, with the Buland Darwaza and the shrine of Sheikh Salim Chishti. The delicate Itimad-ud-Daulah tomb, often called the Baby Taj, is believed to have inspired the Taj's marble inlay work. Agra is part of India's popular Golden Triangle with Delhi and Jaipur."
  ),

  // ======================= RAJASTHAN =======================
  place(
    "Rajasthan",
    "khatu-shyam-ji",
    "Khatu Shyam Ji",
    "Temple of Shyam Baba, 'Haare Ka Sahara'",
    ["Khatu Shyam Ji Temple", "Shyam Kund", "Shyam Bagicha", "Phalgun Lakhi Mela", "Local pilgrimage market"],
    "October to March (the Phalgun Mela in Feb–Mar draws the largest crowds)",
    "1 day",
    "Khatu Shyam Ji, in Rajasthan's Sikar district, is one of the most visited temples in North India. Shyam Baba is worshipped as Barbarika, the grandson of Bhima and son of Ghatotkacha from the Mahabharata. According to legend, Barbarika offered his head to Lord Krishna before the Kurukshetra war, and Krishna blessed him to be worshipped by his own name, Shyam, in the Kali Yuga. Devotees lovingly call him 'Haare Ka Sahara', the support of those who have lost hope. Shyam Kund is believed to be the place where the sacred head was found, and pilgrims take a holy dip here before darshan. The annual Phalgun Lakhi Mela around Phalgun Shukla Ekadashi attracts lakhs of devotees, many of whom walk to the temple carrying the colourful Nishan flag. Darshan timings and queue arrangements depend on local temple management."
  ),
  place(
    "Rajasthan",
    "mehandipur-balaji",
    "Mehandipur Balaji",
    "Famous Hanuman temple for faith and spiritual healing",
    ["Mehandipur Balaji Temple", "Shri Pret Raj Sarkar shrine", "Shri Bhairav Baba (Kotwal Kaptan) shrine", "Samadhi Wale Baba", "Local temple complex"],
    "October to March (Tuesdays and Saturdays are the busiest days)",
    "1 day",
    "Mehandipur Balaji, in Dausa district of Rajasthan on the Jaipur–Agra route, is a renowned temple of Lord Hanuman worshipped here as Balaji. The temple is unique for its three presiding deities: Shri Balaji, Shri Pret Raj Sarkar and Shri Bhairav Baba. It is widely known among devotees as a place of faith where people come seeking relief from mental and spiritual troubles through prayer and traditional rituals. The temple follows distinct customs, and devotees usually observe local practices regarding offerings, prasad and conduct within the complex. Visitors should respect the temple's rules, follow the guidance of temple staff and check the latest arrangements before travelling."
  ),
  place(
    "Rajasthan",
    "karni-mata-temple",
    "Karni Mata Temple",
    "Deshnok's famous 'Temple of Rats' and Bikaner's royal heritage",
    ["Karni Mata Temple, Deshnok", "Junagarh Fort", "Lalgarh Palace", "Bikaner old city & havelis", "Camel breeding farm", "Bikaneri bhujia shopping"],
    "October to March (Navratri brings large fairs)",
    "1-2 days",
    "Karni Mata Temple at Deshnok, about 30 km from Bikaner, is one of the most unusual temples in the world. It is dedicated to Karni Mata, a revered warrior-sage of the 14th–15th century worshipped as an incarnation of Goddess Durga and the family deity of the Rathore rulers of Bikaner and Jodhpur. The temple is home to thousands of rats, called kabbas, who are considered sacred, and spotting a white rat is believed to be especially lucky. The present marble temple with its beautiful silver doors was completed in the early 20th century by Maharaja Ganga Singh of Bikaner. Combine your visit with Bikaner, founded in 1488 by Rao Bika, and its magnificent Junagarh Fort, built in the late 16th century by Raja Rai Singh and famous for never being captured by force."
  ),
  place(
    "Rajasthan",
    "jaipur",
    "Jaipur",
    "The Pink City – UNESCO World Heritage city of forts and palaces",
    ["Amber (Amer) Fort", "Hawa Mahal", "City Palace", "Jantar Mantar", "Nahargarh Fort", "Jal Mahal", "Johari & Bapu Bazaar"],
    "October to March",
    "2-3 days",
    "Jaipur, the capital of Rajasthan, was founded in 1727 by Maharaja Sawai Jai Singh II and is one of India's earliest planned cities, laid out in a grid based on Vastu Shastra. The city was painted pink in 1876 to welcome the Prince of Wales, earning it the name Pink City, and its walled city is a UNESCO World Heritage Site. Amber Fort, built from the late 16th century by Raja Man Singh I, is part of the UNESCO-listed Hill Forts of Rajasthan and is famous for its Sheesh Mahal (mirror palace). The iconic Hawa Mahal, built in 1799, has 953 small windows that let royal women watch street life unseen. Jantar Mantar, another UNESCO site, is an 18th-century astronomical observatory with the world's largest stone sundial. Jaipur is also known for gems, block-printed textiles and Rajasthani cuisine, and forms part of the Golden Triangle with Delhi and Agra."
  ),
  place(
    "Rajasthan",
    "jodhpur",
    "Jodhpur",
    "The Blue City and Sun City of Marwar",
    ["Mehrangarh Fort", "Jaswant Thada", "Umaid Bhawan Palace", "Blue City old town", "Clock Tower & Sardar Market", "Mandore Gardens"],
    "October to March",
    "2 days",
    "Jodhpur was founded in 1459 by Rao Jodha, chief of the Rathore clan, as the capital of the Marwar kingdom. Towering about 125 m above the city, Mehrangarh Fort is one of the largest and best-preserved forts in India, with richly decorated palaces, a fine museum and sweeping views over the blue-painted houses of the old city. Jaswant Thada, built in 1899 in white marble, is the royal cenotaph of Maharaja Jaswant Singh II. Umaid Bhawan Palace, completed in the 1940s, is one of the world's largest private residences, part of which is now a luxury hotel and museum. Jodhpur is also called the Sun City for its bright sunny weather, and is famous for the bustling Sardar Market around the Clock Tower, mirchi bada and makhaniya lassi."
  ),
  place(
    "Rajasthan",
    "udaipur",
    "Udaipur",
    "City of Lakes and the royal capital of Mewar",
    ["City Palace", "Lake Pichola boat ride", "Jag Mandir", "Fateh Sagar Lake", "Saheliyon Ki Bari", "Bagore Ki Haveli folk dance show", "Old City"],
    "September to March",
    "2-3 days",
    "Udaipur was founded in 1559 by Maharana Udai Singh II as the new capital of Mewar after Chittorgarh, and is closely linked with the legacy of the brave Maharana Pratap. Known as the City of Lakes and often called the Venice of the East, it is one of the most romantic destinations in India. The massive City Palace complex, built over nearly 400 years by successive Maharanas, overlooks Lake Pichola, where boat rides lead to the island palaces of Jag Mandir and the famous Lake Palace. Saheliyon Ki Bari is an elegant 18th-century garden with fountains and lotus pools, while Bagore Ki Haveli hosts evening Rajasthani folk dance performances. Udaipur is also a gateway to Kumbhalgarh Fort, Ranakpur Jain Temple and Nathdwara."
  ),
  place(
    "Rajasthan",
    "jaisalmer",
    "Jaisalmer",
    "The Golden City and gateway to the Thar Desert",
    ["Jaisalmer Fort (Sonar Quila)", "Patwon Ki Haveli", "Gadisar Lake", "Sam Sand Dunes", "Desert camel & jeep safari", "Kuldhara village", "Folk music & cultural evenings"],
    "November to February (Desert Festival usually in February)",
    "2-3 days",
    "Jaisalmer was founded in 1156 by Rawal Jaisal, a Bhati Rajput ruler, and grew rich as a stop on the ancient camel caravan routes between India and Central Asia. Its golden sandstone fort, Sonar Quila, is one of the few 'living forts' in the world, with homes, shops and temples still inside its walls, and it is part of the UNESCO-listed Hill Forts of Rajasthan. The town is famous for its intricately carved havelis, especially Patwon Ki Haveli, and the peaceful Gadisar Lake lined with temples and ghats. About 40 km away, the Sam Sand Dunes offer camel safaris, jeep rides, desert camps and Rajasthani folk music under the stars, subject to local availability. The abandoned village of Kuldhara adds a touch of mystery to the trip."
  ),

  // ======================= MADHYA PRADESH =======================
  place(
    "Madhya Pradesh",
    "ujjain",
    "Ujjain",
    "City of Mahakal – Jyotirlinga and Simhastha Kumbh city",
    ["Shri Mahakaleshwar Jyotirlinga Temple", "Bhasma Aarti", "Shri Mahakal Lok", "Harsiddhi Mata Temple", "Kal Bhairav Temple", "Ram Ghat on the Shipra", "Vedh Shala (Jantar Mantar)"],
    "October to March (Mahashivratri and Shravan months are very crowded)",
    "1-2 days",
    "Ujjain, the ancient city of Avantika on the banks of the Shipra, is one of the Sapta Puri, the seven holiest cities of Hinduism. It is home to Shri Mahakaleshwar, one of the 12 Jyotirlingas of Lord Shiva and the only south-facing (Dakshinmukhi) Jyotirlinga, famous for its early-morning Bhasma Aarti, which requires advance booking. The Shri Mahakal Lok corridor around the temple has made the visit even more grand. Harsiddhi Mata Temple is revered as a Shakti Peeth, and the Kal Bhairav Temple is known for its unique traditions. Ujjain is one of the four cities that host the Kumbh Mela, here called Simhastha, held every 12 years. Historically, it was the capital of the legendary King Vikramaditya, the home of the poet Kalidasa, and a great centre of Indian astronomy, which is why it has an 18th-century observatory built by Sawai Jai Singh II."
  ),
  place(
    "Madhya Pradesh",
    "omkareshwar",
    "Omkareshwar",
    "Om-shaped island Jyotirlinga on the sacred Narmada",
    ["Omkareshwar Jyotirlinga Temple", "Mamleshwar Temple", "Narmada riverfront & boat ride", "Statue of Oneness (Adi Shankaracharya)", "Omkar Parikrama", "Siddhnath Temple"],
    "October to March",
    "1-2 days",
    "Omkareshwar is one of the 12 Jyotirlingas of Lord Shiva, located on Mandhata island in the Narmada river, which is naturally shaped like the sacred symbol 'Om'. The Omkareshwar temple on the island and the Mamleshwar temple on the southern bank are both worshipped as part of the Jyotirlinga, and pilgrims usually visit both. Omkareshwar holds a special place in Hindu philosophy because, according to tradition, Adi Shankaracharya met his guru Govind Bhagavatpada here. To honour this, the 108-ft Statue of Oneness of Adi Shankaracharya has been built on the island. Pilgrims take boat rides on the Narmada, walk the Omkar Parikrama around the island and attend evening aarti on the ghats. Omkareshwar is often combined with Ujjain's Mahakaleshwar on a two-Jyotirlinga tour."
  ),
  place(
    "Madhya Pradesh",
    "khajuraho",
    "Khajuraho",
    "UNESCO World Heritage temples of the Chandela dynasty",
    ["Western Group of Temples", "Kandariya Mahadeva Temple", "Lakshmana Temple", "Eastern Group (Jain temples)", "Chausath Yogini Temple", "Light & Sound Show", "Panna National Park nearby"],
    "October to March (Khajuraho Dance Festival usually in February)",
    "1-2 days",
    "The Khajuraho temples were built by the Chandela dynasty between about 950 and 1050 CE. Of the around 85 temples originally built, about 25 survive today, and together they form a UNESCO World Heritage Site. The temples, dedicated to Hindu and Jain faiths, are masterpieces of Nagara-style architecture, with soaring spires that represent the mountain home of the gods. Their walls are covered with exquisitely carved sculptures showing gods, goddesses, warriors, musicians, dancers, animals and scenes of everyday and romantic life. The Kandariya Mahadeva Temple is the largest and most ornate, while the Lakshmana Temple is one of the best preserved. The evening Light and Sound Show narrates Khajuraho's history, and the annual Khajuraho Dance Festival brings classical dance to the temple grounds."
  ),
  place(
    "Madhya Pradesh",
    "bandhavgarh",
    "Bandhavgarh National Park",
    "Tiger safari country with an ancient hilltop fort",
    ["Jeep safari in Tala, Magadhi & Khitauli zones", "Bandhavgarh Fort", "Sheshshaiya reclining Vishnu statue", "Sal forests & meadows", "Bird watching"],
    "October to June, subject to park schedules (core zones close during monsoon)",
    "2-3 days",
    "Bandhavgarh National Park in Umaria district is known for having one of the highest densities of Bengal tigers in India, making it one of the best places for a tiger safari. Its landscape of sal forests, grassy meadows and rocky hills is also home to leopards, sloth bears, deer, gaur and over 250 bird species. At the heart of the park stands the ancient Bandhavgarh Fort; according to legend, Lord Rama gifted it to his brother Lakshmana, and the name means 'fort of the brother'. Near the fort lies the Sheshshaiya, a large statue of Lord Vishnu reclining on the serpent Sheshnag. The forests of this region are also linked to Mohan, the famous white tiger found in the Rewa area. Safari permits are limited and should be booked early, and wildlife sightings are never guaranteed."
  ),
  place(
    "Madhya Pradesh",
    "gwalior",
    "Gwalior",
    "Historic fort city of Scindias and the music of Tansen",
    ["Gwalior Fort", "Man Singh Palace", "Teli Ka Mandir", "Sas-Bahu Temples", "Jai Vilas Palace & Scindia Museum", "Tansen's Tomb", "Gurudwara Data Bandi Chhor"],
    "October to March (Tansen Music Festival usually in December)",
    "1-2 days",
    "Gwalior is dominated by its massive hilltop fort, which the Mughal emperor Babur praised as one of the finest fortresses in India. Within the fort stand the colourful Man Singh Palace built by Raja Man Singh Tomar in the 15th century, the towering 8th–9th century Teli Ka Mandir, and the finely carved Sas-Bahu temples. A small temple inside the fort has one of the oldest known inscriptions of the number zero, dating to the 9th century. Gurudwara Data Bandi Chhor marks the place where Guru Hargobind Sahib was released from imprisonment. Below the fort, the Jai Vilas Palace, built in 1874 by the Scindia rulers, houses a museum with grand chandeliers and royal collections. Gwalior is also the city of the legendary musician Tansen, whose tomb hosts the famous Tansen Music Festival, and the memorial of Rani Lakshmibai of Jhansi."
  ),
  place(
    "Madhya Pradesh",
    "sanchi",
    "Sanchi",
    "UNESCO-listed Buddhist stupas commissioned by Emperor Ashoka",
    ["Great Stupa (Stupa No. 1)", "Carved Torana gateways", "Ashokan Pillar", "Monastery & temple remains", "ASI Archaeological Museum"],
    "October to March",
    "Half day to 1 day",
    "Sanchi, about 45 km from Bhopal, is one of the oldest and most important Buddhist sites in India and a UNESCO World Heritage Site. The Great Stupa was originally commissioned by Emperor Ashoka in the 3rd century BCE and later enlarged. Its four magnificent stone gateways (toranas), added around the 1st century BCE, are carved with scenes from the life of the Buddha and the Jataka tales, where the Buddha is shown through symbols like the Bodhi tree, footprints and the wheel of dharma rather than in human form. The site also has an Ashokan pillar, smaller stupas, monasteries and temples spanning more than a thousand years of Buddhist history. The Archaeological Museum displays the pillar's lion capital and other finds. Sanchi is a peaceful stop for history lovers and Buddhist pilgrims."
  ),

  // ======================= DELHI =======================
  place(
    "Delhi",
    "delhi",
    "Delhi",
    "India's capital – 3 UNESCO sites, Mughal heritage and modern landmarks",
    ["Qutub Minar", "Red Fort (Lal Qila)", "Humayun's Tomb", "India Gate and National War Memorial", "Swaminarayan Akshardham Temple", "Lotus Temple", "Kalkaji Mandir", "Chandni Chowk & Jama Masjid"],
    "October to March",
    "2-3 days",
    "Delhi has been the seat of many empires over the centuries, and its monuments tell the story of Indian history from the Delhi Sultanate to the Mughals, the British and independent India. The 73-metre Qutub Minar, begun around 1199 by Qutb-ud-din Aibak, is the tallest brick minaret in the world, and its complex includes an ancient iron pillar famous for not rusting. Humayun's Tomb, completed in the 1570s, is the first great garden tomb in India and an inspiration for the Taj Mahal. The Red Fort, built by Shah Jahan in the 1640s, is where the Prime Minister hoists the national flag every Independence Day. All three are UNESCO World Heritage Sites. India Gate honours soldiers of the First World War, and the National War Memorial nearby honours those who died after Independence. Modern spiritual landmarks include the grand Swaminarayan Akshardham, the lotus-shaped Bahá'í House of Worship, and the ancient Kalkaji Mandir dedicated to Goddess Kali. Old Delhi's Chandni Chowk is the place to taste parathas, chaat and jalebis."
  ),

  // ======================= HIMACHAL PRADESH =======================
  place(
    "Himachal Pradesh",
    "manali-solang",
    "Manali and Solang Valley",
    "Snow, adventure and the gateway to Atal Tunnel",
    ["Hadimba Devi Temple", "Old Manali & Manu Temple", "Vashisht hot springs", "Solang Valley adventure sports", "Atal Tunnel & Sissu", "Mall Road", "Rohtang Pass (permit, seasonal)"],
    "March to June and October to December (snow usually December to February)",
    "3-4 days",
    "Manali, in the Kullu Valley on the banks of the Beas river, is one of India's most popular hill stations and honeymoon destinations. Its name is linked to the sage Manu, and the Manu Temple stands in Old Manali. The Hadimba Devi Temple, built in 1553 in a beautiful wooden pagoda style amid deodar forests, is dedicated to Hidimba, wife of Bhima from the Mahabharata. Vashisht village has natural hot sulphur springs and an old temple to the sage Vashishta. About 14 km away, Solang Valley is the adventure hub for paragliding, zorbing, ropeway rides and skiing in winter. The Atal Tunnel, opened in 2020, connects Manali to the Lahaul Valley and Sissu, giving year-round access to stunning high-altitude landscapes. Access to Rohtang Pass and high roads is seasonal, weather-dependent and may require permits."
  ),
  place(
    "Himachal Pradesh",
    "dharamshala-mcleod-ganj",
    "Dharamshala and McLeod Ganj",
    "Little Lhasa – Tibetan culture beneath the Dhauladhar range",
    ["McLeod Ganj", "Tsuglagkhang Complex", "Bhagsu Nag Temple & Waterfall", "Triund Trek", "St. John in the Wilderness Church", "HPCA Cricket Stadium", "Norbulingka Institute"],
    "March to June and September to November",
    "2-3 days",
    "Dharamshala, set against the snow-capped Dhauladhar range in the Kangra Valley, is known worldwide as the home of the 14th Dalai Lama since 1960. Upper Dharamshala, McLeod Ganj, is often called Little Lhasa for its strong Tibetan culture, monasteries, momos and handicraft markets. The Tsuglagkhang Complex includes the main Tibetan temple and the Tibet Museum. The town was originally a British hill station, named McLeod Ganj after Sir Donald McLeod, and the stone church of St. John in the Wilderness from 1852 still stands among deodar trees. Nearby, the Bhagsu Nag Temple and waterfall, the popular Triund trek and the Norbulingka Institute for Tibetan arts make the trip rich in culture and nature. The HPCA cricket stadium is one of the most scenic cricket grounds in the world."
  ),
  place(
    "Himachal Pradesh",
    "shimla-kufri",
    "Shimla and Kufri",
    "Summer capital of British India and the Queen of Hills",
    ["The Ridge & Christ Church", "Mall Road", "Jakhu Temple", "Rashtrapati Niwas (Viceregal Lodge)", "Kalka–Shimla Toy Train", "Kufri snow point", "Himalayan Nature Park, Kufri"],
    "March to June and December to February (for snow)",
    "2-3 days",
    "Shimla, the capital of Himachal Pradesh, served as the summer capital of British India, and its colonial heritage is still visible everywhere. The Ridge and Mall Road are lined with Tudor-style buildings, and Christ Church, completed in 1857, is one of the oldest churches in North India. The Viceregal Lodge, now Rashtrapati Niwas, was the venue of the historic Shimla Conference of 1945. Jakhu Temple, on Shimla's highest peak, has a huge statue of Lord Hanuman visible across the city. The Kalka–Shimla railway, a UNESCO World Heritage Site as part of the Mountain Railways of India, offers a charming toy-train journey through tunnels and bridges. About 16 km away, Kufri is popular for snow in winter, yak and horse rides, and the Himalayan Nature Park. Snow and road conditions should be checked before departure."
  ),
  place(
    "Himachal Pradesh",
    "spiti-valley",
    "Spiti Valley",
    "Cold desert of ancient monasteries and high Himalayan villages",
    ["Key Monastery", "Tabo Monastery", "Dhankar Monastery", "Chandratal Lake", "Kibber, Langza & Komic villages", "Hikkim post office", "Pin Valley National Park"],
    "June to September, subject to road access",
    "6-9 days",
    "Spiti, meaning 'the middle land', lies between India and Tibet in a high-altitude cold desert of dramatic mountains and deep river valleys. It is one of the oldest centres of Tibetan Buddhism in India. Tabo Monastery, founded in 996 CE, is often called the 'Ajanta of the Himalayas' for its ancient murals and clay sculptures. The fortress-like Key Monastery, perched on a hill above the Spiti river, is the largest in the valley, while Dhankar Monastery clings dramatically to a cliff. Villages such as Kibber, Langza with its marine fossils and giant Buddha statue, and Komic are among the highest inhabited places in the region, and Hikkim has one of the highest post offices in the world. The crescent-shaped Chandratal Lake is a highlight of the Manali route. Spiti is remote, so careful acclimatisation, current road-condition checks and, for some visitors, permits are essential."
  ),
  place(
    "Himachal Pradesh",
    "dalhousie-khajjiar",
    "Dalhousie and Khajjiar",
    "Colonial hill town and the 'Mini Switzerland of India'",
    ["Dalhousie", "Khajjiar meadow & lake", "Khajji Nag Temple", "Panchpula", "Subhash Baoli", "Dainkund Peak", "Kalatop Wildlife Sanctuary"],
    "March to June and September to November",
    "3-4 days",
    "Dalhousie was established in the 1850s by the British and named after Lord Dalhousie, the then Governor-General of India. Spread over five hills in Chamba district, it retains its colonial charm with old churches, cottages and pine-lined walking paths. Subhash Baoli is the spring where Netaji Subhas Chandra Bose spent time recovering his health in 1937, and Panchpula is a scenic spot with streams and a memorial to freedom fighter Sardar Ajit Singh. About 22 km away, Khajjiar is a vast green meadow surrounded by dense deodar forests with a small lake in the centre, popularly called the 'Mini Switzerland of India'. The ancient Khajji Nag Temple here is known for its wooden architecture. Dainkund Peak offers panoramic views, and nearby Chamba town is famous for its temples and the Chamba rumal craft."
  ),
  place(
    "Himachal Pradesh",
    "jibhi-tirthan-valley",
    "Jibhi and Tirthan Valley",
    "Offbeat river valleys, wooden villages and a UNESCO national park",
    ["Jibhi Waterfall", "Jalori Pass", "Serolsar Lake", "Raghupur Fort", "Chehni Kothi tower temple", "Tirthan river trout fishing", "Great Himalayan National Park"],
    "March to June and September to November",
    "3-4 days",
    "Jibhi and Tirthan Valley in Kullu district's Banjar region are peaceful, offbeat destinations loved for their rivers, forests and traditional villages. The area is known for kath-kuni architecture, a traditional Himachali building style of wood and stone, best seen in the tall tower temple of Chehni Kothi. From Jibhi, a drive to Jalori Pass leads to easy forest treks to the sacred Serolsar Lake and the ruins of Raghupur Fort, with wide Himalayan views. The clear Tirthan river is famous for trout fishing and riverside stays. The valley is the gateway to the Great Himalayan National Park, a UNESCO World Heritage Site known for its rich biodiversity, including the Western Tragopan and Himalayan musk deer. Local road access can change with weather, especially in winter and monsoon."
  ),

  // ======================= PUNJAB =======================
  place(
    "Punjab",
    "amritsar",
    "Amritsar",
    "Home of the Golden Temple and Punjab's proud history",
    ["Sri Harmandir Sahib (Golden Temple)", "Akal Takht", "Langar at Guru Ram Das Langar Hall", "Jallianwala Bagh", "Attari-Wagah Border ceremony", "Partition Museum", "Durgiana Temple"],
    "October to March",
    "2-3 days",
    "Amritsar was founded in the 16th century by Guru Ram Das, the fourth Sikh Guru, around the sacred pool (sarovar) that gives the city its name, the 'pool of nectar'. At its centre stands Sri Harmandir Sahib, the Golden Temple, the holiest shrine of Sikhism. Its construction was completed under Guru Arjan Dev, who installed the Adi Granth here in 1604, and its famous gold covering was added under Maharaja Ranjit Singh in the early 19th century. The temple's four entrances symbolise openness to people of all faiths, and its community kitchen serves free langar to tens of thousands of visitors every day. Nearby, Jallianwala Bagh is the memorial to the massacre of 13 April 1919, a turning point in India's freedom struggle, and the Partition Museum tells the story of 1947. The Beating Retreat ceremony at the Attari-Wagah Border at sunset is a patriotic experience not to be missed. Amritsar is also famous for its kulchas, lassi and Punjabi hospitality."
  ),

  // ======================= ODISHA =======================
  place(
    "Odisha",
    "puri",
    "Puri",
    "Abode of Lord Jagannath – Char Dham and Rath Yatra city",
    ["Shree Jagannath Temple", "Rath Yatra (Chariot Festival)", "Puri Golden Beach", "Gobardhan Matha", "Raghurajpur heritage crafts village", "Swargadwar"],
    "October to February (Rath Yatra in June–July)",
    "2-3 days",
    "Puri, on the Bay of Bengal, is one of the four sacred Char Dham pilgrimages established by Adi Shankaracharya and the home of Lord Jagannath, along with his siblings Balabhadra and Subhadra. The Shree Jagannath Temple was built in the 12th century by King Anantavarman Chodaganga Deva of the Eastern Ganga dynasty, and its temple kitchen, which prepares the sacred Mahaprasad, is one of the largest in the world. Every year, millions gather for the world-famous Rath Yatra, when the deities are pulled through the streets on giant wooden chariots. Only Hindus are allowed inside the main temple, and temple access follows local rules. Puri's Golden Beach is a Blue Flag–certified beach and a great place to see sand art. The nearby village of Raghurajpur is renowned for Pattachitra painting and traditional crafts."
  ),
  place(
    "Odisha",
    "konark",
    "Konark",
    "UNESCO Sun Temple – the stone chariot of the Sun God",
    ["Konark Sun Temple", "Giant stone wheels (sundials)", "ASI Archaeological Museum", "Chandrabhaga Beach", "Konark Dance Festival", "Marine Drive to Puri"],
    "October to February (Konark Dance Festival usually in December)",
    "Half day to 1 day",
    "The Konark Sun Temple was built in the 13th century by King Narasimhadeva I of the Eastern Ganga dynasty and is one of the greatest masterpieces of Indian temple architecture. Designed as a gigantic stone chariot of the Sun God Surya, it has 24 intricately carved wheels pulled by seven horses, and some of the wheels work as accurate sundials. The temple walls are covered with sculptures of gods, dancers, musicians, animals and daily life. European sailors once called it the 'Black Pagoda' and used it as a navigation landmark. Konark is a UNESCO World Heritage Site, and its famous wheel appears on India's ₹10 note. Nearby Chandrabhaga Beach and the scenic marine drive to Puri, about 35 km away, make it an easy day trip."
  ),
  place(
    "Odisha",
    "dhauli",
    "Dhauli",
    "Kalinga War site where Emperor Ashoka embraced peace",
    ["Dhauli Shanti Stupa (Peace Pagoda)", "Ashokan Rock Edicts", "Rock-cut elephant sculpture", "Daya River viewpoint", "Dhauli light & sound show"],
    "October to February",
    "Half day",
    "Dhauli, about 8 km from Bhubaneswar on the banks of the Daya river, is believed to be near the battlefield of the Kalinga War fought around 261 BCE. The terrible bloodshed of this war deeply moved Emperor Ashoka, who turned to Buddhism and spread the message of non-violence and dharma across his empire. Ashoka's rock edicts are carved on a rock at Dhauli, including special Kalinga edicts about the welfare of his people. Above them, a carved elephant emerging from the rock is among the earliest rock-cut sculptures in India. The white Shanti Stupa (Peace Pagoda), built in the 1970s with Japanese collaboration, offers peaceful views over the river and countryside. Dhauli is a meaningful stop for history lovers and Buddhist travellers."
  ),
  place(
    "Odisha",
    "chilika-lake",
    "Chilika Lake",
    "Asia's largest brackish-water lagoon with dolphins and migratory birds",
    ["Chilika Lake boat ride", "Irrawaddy dolphins at Satapada", "Nalabana Bird Sanctuary", "Kalijai Temple island", "Rajhans sea mouth", "Mangalajodi bird watching"],
    "November to February (peak migratory bird season)",
    "1 day",
    "Chilika Lake, spread across Puri, Khordha and Ganjam districts, is Asia's largest brackish-water lagoon and was India's first wetland of international importance under the Ramsar Convention. In winter, it hosts lakhs of migratory birds that fly in from as far as Central Asia and Siberia, especially around the Nalabana Bird Sanctuary and the Mangalajodi wetlands. Satapada is famous for boat trips to spot the rare Irrawaddy dolphins, and boats continue to the sea mouth where the lagoon meets the Bay of Bengal. The island shrine of Kalijai Temple is an important local pilgrimage site with its own folklore. Boat excursions are subject to weather, local operations and wildlife rules."
  ),
  place(
    "Odisha",
    "gopalpur",
    "Gopalpur Beach",
    "Quiet golden beach and historic port town",
    ["Gopalpur Beach", "Gopalpur Lighthouse", "Old port & colonial buildings", "Coastal walks", "Taptapani hot spring nearby"],
    "October to February",
    "1-2 days",
    "Gopalpur-on-Sea, in Ganjam district, is a peaceful beach town about 15 km from Berhampur. Its history goes back to the days when the Kalinga coast traded with Southeast Asia, and in the colonial era it served as a busy port, with old buildings and villas still dotting the town. Today, its clean golden sands, gentle sea breeze and relaxed atmosphere make it ideal for a quiet coastal break away from crowded beaches. The lighthouse offers fine views of the coastline, and fishing boats returning at dawn make for great photos. Nearby attractions include the Taptapani hot spring and the southern end of Chilika Lake at Rambha."
  ),
  place(
    "Odisha",
    "chandipur",
    "Chandipur Beach",
    "The 'hide and seek' beach where the sea vanishes",
    ["Chandipur Beach low-tide walk", "Budhabalanga river estuary", "Panchalingeswar Temple", "Local fishing communities", "Horseshoe crab sightings"],
    "October to February",
    "1-2 days",
    "Chandipur, in Balasore district of northern Odisha, is famous for a rare natural phenomenon: during low tide, the sea recedes by up to several kilometres, letting visitors walk far out onto the seabed, and then returns with the high tide. This is why it is often called the 'hide and seek' beach. The shallow coast is home to horseshoe crabs, red crabs and rich coastal life, and the nearby Budhabalanga river estuary is good for birdwatching. The area also hosts a defence missile test range, so some zones are restricted. Panchalingeswar Temple, with five naturally formed Shiva lingas under a hill stream, is a scenic nearby excursion. Shoreline conditions and local access should be checked on the day."
  ),
  place(
    "Odisha",
    "daringbadi",
    "Daringbadi",
    "The 'Kashmir of Odisha' – cool hills, pine forests and coffee gardens",
    ["Hill viewpoints", "Pine forests", "Coffee and pepper gardens", "Waterfalls in season", "Tribal villages of Kandhamal"],
    "October to March (winters are cool, sometimes with frost)",
    "2-3 days",
    "Daringbadi, in the Kandhamal district of Odisha, is a hill station popularly called the 'Kashmir of Odisha' for its cool climate, pine forests and misty valleys. It is one of the few places in eastern India where winter temperatures can drop close to freezing. The town is said to take its name from a British officer named Daring, who developed the area during the colonial period. Coffee and pepper plantations, rolling green hills, seasonal waterfalls and quiet viewpoints make it a refreshing nature getaway for families and couples. The surrounding Kandhamal region is also known for its tribal culture and turmeric farming. Road and waterfall conditions vary with the season."
  ),
];
export const destinationCatalog: RegionalDestination[] = [
  ...destinations.map((destination) => ({
    ...destination,
    state: stateBySlug[destination.slug] ?? "Uttar Pradesh",
  })),
  ...additionalDestinations,
];

const packageFaq = [
  { question: "Are the dates and services guaranteed?", answer: "No. These are sample itineraries for enquiry. Dates, transport, accommodation and access must be checked and confirmed by the operator." },
  { question: "Is the displayed itinerary fixed?", answer: "No. It is indicative and can change with opening times, weather, road conditions and traveller preferences." },
];

const regionalPackageImages: Record<string, string> = {
  "varanasi-spiritual-tour": "/images/destinations/VaranasiSpiritualTour.png",
  "varanasi-prayagraj-tour": "/images/destinations/VaranasiandPrayagrajTour.png",
  "ayodhya-varanasi-pilgrimage": "/images/destinations/AyodhyaandVaranasiPilgrimage.png",
  "mathura-vrindavan-pilgrimage": "/images/destinations/MathuraandVrindavanKrishnPilgrimage.png",
  "jaipur-jodhpur-jaisalmer-heritage": "/images/destinations/JaipurJodhpur andJaisalmerHeritageTour.png",
  "ujjain-omkareshwar-jyotirlinga": "/images/destinations/Ujjainand OmkareshwarJyotirlingaTour.png",
  "delhi-heritage-spiritual-sightseeing": "/images/destinations/DelhiHeritage andSpiritualSightseeing.png",
  "shimla-kufri-manali-holiday": "/images/destinations/ShimlaKufriandManaliHoliday.png",
  "amritsar-spiritual-heritage": "/images/destinations/AmritsarSpiritualand HeritageTour.png",
  "bandhavgarh-wildlife-nature-tour": "/images/destinations/BandhavgarhWildlifeandNatureTour.png",
  "puri-konark-chilika-tour": "/images/destinations/PuriKonarkandChilikaTour.png",
  "custom-multi-state-journey": "/images/destinations/CustomMultiStateJourney.png",
  "rajasthan-temple-circuit": "/images/destinations/RajasthanTempleCircuit.jpg",
};

function tour(
  id: string,
  title: string,
  state: string,
  destinations: string[],
  category: string,
  days: number,
  stops: string[],
  summary: string,
  bestTime: string,
  notes: string[] = [],
): RegionalTourPackage {
  const slug = id;
  const image = regionalPackageImages[id] ?? localImage;
  return {
    id,
    slug,
    title,
    state,
    destinations,
    category,
    summary,
    description: `${summary} This sample itinerary is indicative only. Route timing, access, transport and supplier arrangements must be verified for the requested dates before any booking is confirmed.`,
    image,
    gallery: [image],
    days,
    nights: Math.max(0, days - 1),
    itinerary: Array.from({ length: days }, (_, index) => ({
      day: index + 1,
      title: stops[index % stops.length],
      description: `Sample day ${index + 1}: visit ${stops[index % stops.length]} at a comfortable pace. Actual order and timings depend on local conditions and will be confirmed with the operator.`,
    })),
    attractions: [...new Set(stops)],
    accommodation: "Not included or committed. Accommodation category and availability can be discussed during enquiry.",
    transportOptions: ["Private vehicle on request", "Self-arranged travel"],
    meals: ["Meals are not included unless agreed in a written quote."],
    inclusions: ["Itinerary planning", "Booking enquiry review"],
    exclusions: ["Transport, accommodation, meals, entry fees, permits and personal expenses unless quoted in writing"],
    travelNotes: ["Sample itinerary; not a confirmed departure.", "All access, schedules and supplier availability require verification.", ...notes],
    bestTime,
    addOns: ["Accommodation request", "Private transport request", "Local guide request"],
    cancellationPolicy: "No booking has been made yet. Final cancellation terms will be provided in the confirmed written offer before payment.",
    availability: "ENQUIRY_ONLY",
    faqs: packageFaq,
    relatedPackages: [],
  };
}

export const regionalTourPackages: RegionalTourPackage[] = [
  tour("varanasi-spiritual-tour", "Varanasi Spiritual Tour", "Uttar Pradesh", ["Varanasi"], "Pilgrimage", 2, ["Kashi Vishwanath Temple and old city", "Sunrise ghats and Ganga Aarti"], "A sample two-day introduction to Varanasi's sacred riverfront and temple heritage.", "October to March"),
  tour("varanasi-prayagraj-tour", "Varanasi and Prayagraj Tour", "Uttar Pradesh", ["Varanasi", "Prayagraj"], "Pilgrimage and heritage", 3, ["Varanasi temple and ghat circuit", "Road transfer and Prayagraj heritage", "Triveni Sangam and departure"], "A sample multi-city route linking Kashi with Prayagraj's river confluence and historic landmarks.", "October to March"),
  tour("ayodhya-varanasi-pilgrimage", "Ayodhya and Varanasi Pilgrimage", "Uttar Pradesh", ["Ayodhya", "Varanasi"], "Pilgrimage", 4, ["Ayodhya temple district", "Saryu riverfront", "Travel to Varanasi", "Kashi temple and ghat circuit"], "A sample pilgrimage route connecting two major cities in Uttar Pradesh.", "October to March"),
  tour("mathura-vrindavan-pilgrimage", "Mathura and Vrindavan Krishna Pilgrimage", "Uttar Pradesh", ["Mathura", "Vrindavan"], "Pilgrimage", 2, ["Mathura temple and Vishram Ghat", "Vrindavan temple circuit"], "A sample devotional visit to key Krishna pilgrimage sites in Mathura and Vrindavan.", "October to March"),
  tour("rajasthan-temple-circuit", "Rajasthan Temple Circuit", "Rajasthan", ["Khatu Shyam Ji", "Mehandipur Balaji", "Karni Mata Temple"], "Pilgrimage", 4, ["Khatu Shyam Ji Temple", "Mehandipur Balaji Temple", "Deshnok Karni Mata Temple", "Bikaner sightseeing"], "An indicative temple-focused route across Rajasthan with a Bikaner heritage stop.", "October to March"),
  tour("jaipur-jodhpur-jaisalmer-heritage", "Jaipur, Jodhpur and Jaisalmer Heritage Tour", "Rajasthan", ["Jaipur", "Jodhpur", "Jaisalmer"], "Heritage and culture", 7, ["Jaipur forts and palaces", "Travel to Jodhpur", "Mehrangarh Fort and Blue City", "Travel to Jaisalmer", "Jaisalmer Fort", "Desert experience, subject to local availability", "Departure"], "A sample Rajasthan circuit from the Pink City to Jodhpur and the Thar desert region.", "October to March", ["Desert activities, permits and transport are not guaranteed and require confirmation."]),
  tour("ujjain-omkareshwar-jyotirlinga", "Ujjain and Omkareshwar Jyotirlinga Tour", "Madhya Pradesh", ["Ujjain", "Omkareshwar"], "Jyotirlinga pilgrimage", 3, ["Mahakaleshwar area", "Ujjain temple circuit", "Omkareshwar temple and Narmada riverfront"], "A sample pilgrimage connecting two Jyotirlinga destinations in Madhya Pradesh.", "October to March", ["Darshan arrangements and temple access are not guaranteed; follow current temple guidance."]),
  tour("delhi-heritage-spiritual-sightseeing", "Delhi Heritage and Spiritual Sightseeing", "Delhi", ["Delhi"], "Heritage and spiritual", 2, ["Qutub Minar and Humayun's Tomb", "Red Fort area and spiritual landmarks"], "A customizable sample city route through Delhi's heritage and spiritual landmarks.", "October to March"),
  tour("shimla-kufri-manali-holiday", "Shimla, Kufri and Manali Holiday", "Himachal Pradesh", ["Shimla", "Kufri", "Manali"], "Hill station holiday", 6, ["Shimla town", "Kufri excursion", "Mountain road transfer", "Manali town", "Solang Valley, conditions permitting", "Departure"], "A sample family-friendly hill itinerary with seasonal road access and activity checks.", "March to June and October to December", ["Road conditions, snowfall, activity access and travel times can change quickly; check advisories before departure."]),
  tour("amritsar-spiritual-heritage", "Amritsar Spiritual and Heritage Tour", "Punjab", ["Amritsar"], "Pilgrimage and heritage", 2, ["Sri Harmandir Sahib and heritage area", "Jallianwala Bagh and Attari-Wagah ceremony, subject to schedule"], "A sample Amritsar visit combining Sikh heritage, history and local culture.", "October to March", ["Ceremony schedule, border access and venue rules require confirmation."]),
  tour("puri-konark-chilika-tour", "Puri, Konark and Chilika Tour", "Odisha", ["Puri", "Konark", "Chilika Lake"], "Temple, coast and nature", 4, ["Puri temple district and coast", "Konark Sun Temple", "Chilika Lake excursion, conditions permitting", "Departure"], "A sample coastal Odisha route with temple heritage and a lagoon excursion.", "October to February", ["Temple access, boat operations and wildlife viewing depend on current rules and local conditions."]),
  tour("bandhavgarh-wildlife-nature-tour", "Bandhavgarh Wildlife and Nature Tour", "Madhya Pradesh", ["Bandhavgarh National Park"], "Wildlife and nature", 3, ["Arrival and local orientation", "Safari zone visit, permit and schedule dependent", "Nature time and departure"], "An indicative forest stay and safari request. Park permits, vehicle seats, sightings and access are never guaranteed by this listing.", "October to June, subject to park schedules", ["Safari booking and park permits require separate availability confirmation. Follow current forest department guidance."]),
  tour("custom-multi-state-journey", "Customizable Multi-State Journey", "Multi-state", ["Uttar Pradesh", "Rajasthan", "Madhya Pradesh", "Delhi", "Himachal Pradesh", "Punjab", "Odisha"], "Custom multi-state", 8, ["Discuss route, dates and pace", "Review route proposal", "Review transport and stay options", "Confirm written itinerary", "Travel day as agreed", "Travel day as agreed", "Travel day as agreed", "Departure or extension"], "A starting point for a custom regional journey. Route, duration, service availability and price are agreed individually before confirmation.", "Varies by route and season"),
];

export function getRegionalPackage(slug: string) {
  return regionalTourPackages.find((item) => item.slug === slug);
}

export function getPackagesForDestination(destination: RegionalDestination) {
  const normalized = destination.name.toLowerCase();
  return regionalTourPackages.filter((item) =>
    item.destinations.some((name) => name.toLowerCase() === normalized),
  );
}