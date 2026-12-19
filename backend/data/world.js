const existing = [
  { name: "Jordan", code: "JO", region: "Middle East", info: { currency: "JOD", language: "Arabic", bestTime: "March to May, September to November", emergency: [["Emergency", "911"]] } },
  { name: "United Arab Emirates", code: "AE", region: "Middle East", info: { currency: "AED", language: "Arabic", bestTime: "November to March", emergency: [["Police", "999"], ["Ambulance", "998"], ["Fire", "997"]] } },
  { name: "Egypt", code: "EG", region: "Africa", info: { currency: "EGP", language: "Arabic", bestTime: "October to April", emergency: [["Police", "122"], ["Ambulance", "123"], ["Tourist police", "126"]] } },
  { name: "Turkey", code: "TR", region: "Middle East", info: { currency: "TRY", language: "Turkish", bestTime: "April to June, September to November", emergency: [["Emergency", "112"]] } },
  { name: "Morocco", code: "MA", region: "Africa", info: { currency: "MAD", language: "Arabic, Amazigh, French", bestTime: "March to May, September to November", emergency: [["Police", "19"], ["Ambulance and fire", "15"]] } },
  { name: "Italy", code: "IT", region: "Europe", info: { currency: "EUR", language: "Italian", bestTime: "April to June, September to October", emergency: [["Emergency", "112"]] } },
  { name: "France", code: "FR", region: "Europe", info: { currency: "EUR", language: "French", bestTime: "April to June, September to October", emergency: [["Emergency", "112"]] } },
  { name: "Switzerland", code: "CH", region: "Europe", info: { currency: "CHF", language: "German, French, Italian", bestTime: "June to September, December to March for skiing", emergency: [["Police", "117"], ["Ambulance", "144"], ["Fire", "118"]] } },
  { name: "Spain", code: "ES", region: "Europe", info: { currency: "EUR", language: "Spanish", bestTime: "April to June, September to October", emergency: [["Emergency", "112"]] } },
  { name: "Greece", code: "GR", region: "Europe", info: { currency: "EUR", language: "Greek", bestTime: "May to June, September to October", emergency: [["Emergency", "112"]] } },
];

const added = [
  {
    name: "Saudi Arabia", code: "SA", region: "Middle East", wiki: "AlUla",
    description: "Discover ancient rock tombs, modern skylines, and Red Sea coastlines.",
    info: { currency: "SAR", language: "Arabic", bestTime: "November to March", emergency: [["Police", "999"], ["Ambulance", "997"]] },
    cities: [
      { name: "AlUla", wiki: "Hegra (Saudi Arabia)", description: "Desert valley of sandstone cliffs and Nabataean tombs at Hegra." },
      { name: "Riyadh", description: "The capital, mixing modern towers with the old Diriyah quarter." },
      { name: "Jeddah", description: "Red Sea port city with a historic district and a long corniche." },
    ],
  },
  {
    name: "Qatar", code: "QA", region: "Middle East", wiki: "Museum of Islamic Art, Doha",
    description: "Experience futuristic Doha, desert dunes, and Gulf heritage.",
    info: { currency: "QAR", language: "Arabic", bestTime: "November to April", emergency: [["Emergency", "999"]] },
    cities: [
      { name: "Doha", description: "Waterfront capital with world-class museums and traditional souqs." },
      { name: "Lusail", description: "A planned city of striking architecture north of Doha." },
      { name: "Al Wakrah", description: "Coastal town with a restored old souq and fishing heritage." },
    ],
  },
  {
    name: "Oman", code: "OM", region: "Middle East", wiki: "Sultan Qaboos Grand Mosque",
    description: "Explore rugged mountains, quiet beaches, and old forts.",
    info: { currency: "OMR", language: "Arabic", bestTime: "October to April", emergency: [["Emergency", "9999"]] },
    cities: [
      { name: "Muscat", description: "Calm capital between mountains and sea, known for its grand mosque." },
      { name: "Salalah", description: "Green coastal city that comes alive during the khareef season." },
      { name: "Nizwa", description: "Historic town with a famous fort and a lively Friday market." },
    ],
  },
  {
    name: "Tunisia", code: "TN", region: "Africa", wiki: "Sidi Bou Said",
    description: "Blue-and-white villages, Roman ruins, and Mediterranean beaches.",
    info: { currency: "TND", language: "Arabic, French", bestTime: "March to May, September to November", emergency: [["Police", "197"], ["Ambulance", "190"], ["Fire", "198"]] },
    cities: [
      { name: "Tunis", description: "Capital with a UNESCO medina and the ruins of ancient Carthage nearby." },
      { name: "Sidi Bou Said", description: "Cliff-top village of blue doors and white walls above the sea." },
      { name: "Djerba", description: "Island of sandy beaches, pottery villages, and calm lagoons." },
    ],
  },
  {
    name: "Kenya", code: "KE", region: "Africa", wiki: "Maasai Mara",
    description: "Go on safari across open plains and meet wildlife up close.",
    info: { currency: "KES", language: "English, Swahili", bestTime: "July to October, January to February", emergency: [["Emergency", "999"]] },
    cities: [
      { name: "Nairobi", description: "Capital with a national park on its doorstep." },
      { name: "Mombasa", description: "Indian Ocean port with Fort Jesus and palm-lined beaches." },
      { name: "Maasai Mara", wiki: "Maasai Mara", description: "Famous reserve for the great wildebeest migration." },
    ],
  },
  {
    name: "South Africa", code: "ZA", region: "Africa", wiki: ["Table Mountain", "Cape Town", "South Africa"],
    description: "Combine coastal drives, wine valleys, and big-game safaris.",
    info: { currency: "ZAR", language: "Zulu, Afrikaans, English and more", bestTime: "May to September for safaris, November to March for Cape Town", emergency: [["Police", "10111"], ["Ambulance", "10177"]] },
    cities: [
      { name: "Cape Town", description: "Harbour city beneath Table Mountain with beaches and vineyards." },
      { name: "Johannesburg", description: "Large city with vibrant art, history, and food scenes." },
      { name: "Durban", description: "Warm Indian Ocean city with a long golden beachfront." },
    ],
  },
  {
    name: "Tanzania", code: "TZ", region: "Africa", wiki: ["Mount Kilimanjaro", "Serengeti National Park", "Tanzania"],
    description: "Climb Kilimanjaro, see the Serengeti, and relax on Zanzibar.",
    info: { currency: "TZS", language: "Swahili, English", bestTime: "June to October", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Zanzibar", wiki: "Stone Town", description: "Spice island with Stone Town's alleys and white-sand beaches." },
      { name: "Arusha", description: "Gateway city for Serengeti and Kilimanjaro trips." },
      { name: "Dar es Salaam", description: "Busy port city and the main gateway to the coast." },
    ],
  },
  {
    name: "Portugal", code: "PT", region: "Europe", wiki: "Lisbon",
    description: "Hilly cities, tiled facades, and golden Atlantic beaches.",
    info: { currency: "EUR", language: "Portuguese", bestTime: "March to May, September to October", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Lisbon", description: "Hilltop capital with trams, viewpoints, and lively neighborhoods." },
      { name: "Porto", description: "River city known for port wine cellars and tiled churches." },
      { name: "Sintra", description: "Fairytale palaces and forests close to Lisbon." },
    ],
  },
  {
    name: "Germany", code: "DE", region: "Europe", wiki: "Neuschwanstein Castle",
    description: "Castles, big cities, and a rich cultural and brewing tradition.",
    info: { currency: "EUR", language: "German", bestTime: "May to September", emergency: [["Police", "110"], ["Fire and ambulance", "112"]] },
    cities: [
      { name: "Berlin", description: "Creative capital layered with modern history." },
      { name: "Munich", description: "Bavarian city of beer gardens, museums, and easy Alpine trips." },
      { name: "Hamburg", description: "Harbour city with canals, warehouses, and music venues." },
    ],
  },
  {
    name: "United Kingdom", code: "GB", region: "Europe", wiki: "Big Ben",
    description: "Royal landmarks, historic towns, and green countryside.",
    info: { currency: "GBP", language: "English", bestTime: "May to September", emergency: [["Emergency", "999"]] },
    cities: [
      { name: "London", description: "Global capital of museums, markets, parks, and theatre." },
      { name: "Edinburgh", description: "Castle-topped capital of Scotland with a medieval old town." },
      { name: "Oxford", description: "University city of old colleges and quiet riverside paths." },
    ],
  },
  {
    name: "Netherlands", code: "NL", region: "Europe", wiki: "Canals of Amsterdam",
    description: "Canals, bike paths, tulip fields, and world-class art.",
    info: { currency: "EUR", language: "Dutch", bestTime: "April to September", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Amsterdam", description: "Canal ring city with famous museums and cozy cafes." },
      { name: "Rotterdam", description: "Modern port city with bold architecture." },
      { name: "Utrecht", description: "Charming university city with a two-level canal." },
    ],
  },
  {
    name: "Austria", code: "AT", region: "Europe", wiki: "Hallstatt",
    description: "Alpine lakes, imperial palaces, and classical music.",
    info: { currency: "EUR", language: "German", bestTime: "June to September, December to March for skiing", emergency: [["Police", "133"], ["Ambulance", "144"], ["Emergency", "112"]] },
    cities: [
      { name: "Vienna", description: "Imperial capital of palaces, coffee houses, and concerts." },
      { name: "Salzburg", description: "Baroque old town beneath a hilltop fortress." },
      { name: "Innsbruck", description: "Alpine city surrounded by mountains." },
    ],
  },
  {
    name: "Czech Republic", code: "CZ", region: "Europe", wiki: "Charles Bridge",
    description: "Fairytale old towns, castles, and affordable city breaks.",
    info: { currency: "CZK", language: "Czech", bestTime: "April to June, September to October", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Prague", description: "Castle, bridges, and a beautifully preserved old town." },
      { name: "Brno", description: "Relaxed second city with good food and modern design." },
      { name: "Cesky Krumlov", wiki: "Český Krumlov", description: "Storybook town wrapped in a bend of the Vltava river." },
    ],
  },
  {
    name: "Croatia", code: "HR", region: "Europe", wiki: ["Dubrovnik", "Plitvice Lakes National Park", "Croatia"],
    description: "Clear Adriatic water, island hopping, and walled old towns.",
    info: { currency: "EUR", language: "Croatian", bestTime: "May to June, September", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Dubrovnik", description: "Walled coastal city known as the pearl of the Adriatic." },
      { name: "Split", description: "Lively city built around a Roman emperor's palace." },
      { name: "Zagreb", description: "Capital with museums, parks, and a relaxed cafe culture." },
    ],
  },
  {
    name: "Iceland", code: "IS", region: "Europe", wiki: "Skógafoss",
    description: "Waterfalls, glaciers, hot springs, and northern lights.",
    info: { currency: "ISK", language: "Icelandic", bestTime: "June to August, September to March for northern lights", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Reykjavik", wiki: "Reykjavík", description: "Colorful capital and the base for the Golden Circle." },
      { name: "Akureyri", description: "Northern town near whale-watching fjords and waterfalls." },
      { name: "Vik", wiki: "Vík í Mýrdal", description: "Small village famous for black sand beaches." },
    ],
  },
  {
    name: "Norway", code: "NO", region: "Europe", wiki: "Geirangerfjord",
    description: "Deep fjords, mountain hikes, and Arctic landscapes.",
    info: { currency: "NOK", language: "Norwegian", bestTime: "June to August, December to March for northern lights", emergency: [["Police", "112"], ["Ambulance", "113"], ["Fire", "110"]] },
    cities: [
      { name: "Oslo", description: "Green capital with waterfront museums and forest trails." },
      { name: "Bergen", description: "Colorful harbour town and gateway to the fjords." },
      { name: "Tromso", wiki: "Tromsø", description: "Arctic city for northern lights and midnight sun." },
    ],
  },
  {
    name: "Japan", code: "JP", region: "Asia", wiki: "Mount Fuji",
    description: "Ancient temples, neon cities, and exceptional food.",
    info: { currency: "JPY", language: "Japanese", bestTime: "March to May, October to November", emergency: [["Police", "110"], ["Fire and ambulance", "119"]] },
    cities: [
      { name: "Tokyo", description: "Huge, energetic capital of futuristic districts and quiet shrines." },
      { name: "Kyoto", description: "Former imperial capital of temples, gardens, and tea houses." },
      { name: "Osaka", description: "Friendly city famous for street food and nightlife." },
    ],
  },
  {
    name: "Thailand", code: "TH", region: "Asia", wiki: "Wat Arun",
    description: "Golden temples, tropical islands, and street food.",
    info: { currency: "THB", language: "Thai", bestTime: "November to February", emergency: [["Police", "191"], ["Ambulance", "1669"], ["Tourist police", "1155"]] },
    cities: [
      { name: "Bangkok", description: "Busy capital of temples, markets, and river life." },
      { name: "Chiang Mai", description: "Northern city of old temples and mountain trips." },
      { name: "Phuket", description: "Thailand's largest island with beaches and bays." },
    ],
  },
  {
    name: "Malaysia", code: "MY", region: "Asia", wiki: ["Petronas Towers", "Kuala Lumpur", "Malaysia"],
    description: "Skyscrapers, rainforests, and a rich mix of cultures.",
    info: { currency: "MYR", language: "Malay, English widely spoken", bestTime: "December to March on the west coast", emergency: [["Emergency", "999"]] },
    cities: [
      { name: "Kuala Lumpur", description: "Capital with the Petronas Towers and great food courts." },
      { name: "George Town", wiki: "George Town, Penang", description: "Heritage streets and street art on Penang island." },
      { name: "Langkawi", description: "Island archipelago of beaches and mangroves." },
    ],
  },
  {
    name: "Indonesia", code: "ID", region: "Asia", wiki: "Borobudur",
    description: "Volcanoes, temples, rice terraces, and thousands of islands.",
    info: { currency: "IDR", language: "Indonesian", bestTime: "April to October", emergency: [["Police", "110"], ["Ambulance", "118"]] },
    cities: [
      { name: "Bali", description: "Island of temples, surf beaches, and rice terraces." },
      { name: "Jakarta", description: "Huge capital with museums, malls, and a varied food scene." },
      { name: "Yogyakarta", description: "Cultural heart of Java, close to Borobudur and Prambanan." },
    ],
  },
  {
    name: "Maldives", code: "MV", region: "Asia", wiki: ["Malé", "Maldives", "Overwater bungalow"],
    description: "Turquoise lagoons, coral reefs, and overwater resorts.",
    info: { currency: "MVR", language: "Dhivehi, English", bestTime: "November to April", emergency: [["Police", "119"], ["Ambulance", "102"]] },
    cities: [
      { name: "Male", wiki: "Malé", description: "Compact island capital with markets and a fish market." },
      { name: "Maafushi", description: "Local island popular for affordable stays and snorkeling." },
      { name: "Addu City", description: "Southernmost atoll with wrecks and quiet beaches." },
    ],
  },
  {
    name: "South Korea", code: "KR", region: "Asia", wiki: "Gyeongbokgung",
    description: "Palaces, pop culture, mountain trails, and great food.",
    info: { currency: "KRW", language: "Korean", bestTime: "March to May, September to November", emergency: [["Police", "112"], ["Fire and ambulance", "119"]] },
    cities: [
      { name: "Seoul", description: "Vibrant capital blending palaces with high-tech districts." },
      { name: "Busan", description: "Coastal city of beaches, temples, and seafood markets." },
      { name: "Jeju", wiki: "Jeju Island", description: "Volcanic island of waterfalls, lava tubes, and coastal paths." },
    ],
  },
  {
    name: "India", code: "IN", region: "Asia", wiki: "Taj Mahal",
    description: "Palaces, colorful markets, and incredibly varied landscapes.",
    info: { currency: "INR", language: "Hindi, English", bestTime: "October to March", emergency: [["Emergency", "112"]] },
    cities: [
      { name: "Delhi", description: "Capital with Mughal monuments and busy bazaars." },
      { name: "Jaipur", description: "The Pink City of forts, palaces, and handicrafts." },
      { name: "Agra", description: "Home to the Taj Mahal and Agra Fort." },
    ],
  },
  {
    name: "Vietnam", code: "VN", region: "Asia", wiki: ["Hạ Long Bay", "Hoi An", "Vietnam"],
    description: "Limestone bays, lantern-lit towns, and flavorful cuisine.",
    info: { currency: "VND", language: "Vietnamese", bestTime: "February to April, September to November", emergency: [["Police", "113"], ["Ambulance", "115"], ["Fire", "114"]] },
    cities: [
      { name: "Hanoi", description: "Capital of lakes, old quarter streets, and street food." },
      { name: "Ho Chi Minh City", description: "Fast-moving southern hub of markets and history." },
      { name: "Hoi An", description: "Lantern-lit riverside old town with tailors and cafes." },
    ],
  },
  {
    name: "United States", code: "US", region: "Americas", wiki: "Statue of Liberty",
    description: "Iconic cities, national parks, and coast-to-coast road trips.",
    info: { currency: "USD", language: "English", bestTime: "April to June, September to October", emergency: [["Emergency", "911"]] },
    cities: [
      { name: "New York City", description: "Skyscrapers, Broadway, museums, and endless neighborhoods." },
      { name: "Los Angeles", description: "Sunny sprawl of beaches, film studios, and food trucks." },
      { name: "San Francisco", description: "Hilly bay city with the Golden Gate Bridge and cable cars." },
    ],
  },
  {
    name: "Canada", code: "CA", region: "Americas", wiki: ["Moraine Lake", "Banff National Park", "Canada"],
    description: "Rocky Mountain lakes, big cities, and vast wilderness.",
    info: { currency: "CAD", language: "English, French", bestTime: "June to September, December to March for skiing", emergency: [["Emergency", "911"]] },
    cities: [
      { name: "Toronto", description: "Multicultural city with the CN Tower and a big food scene." },
      { name: "Vancouver", description: "Mountains and ocean meet in this relaxed west-coast city." },
      { name: "Banff", description: "Mountain town in the Canadian Rockies with turquoise lakes." },
    ],
  },
  {
    name: "Mexico", code: "MX", region: "Americas", wiki: "Chichen Itza",
    description: "Ancient pyramids, colorful towns, and Caribbean beaches.",
    info: { currency: "MXN", language: "Spanish", bestTime: "November to April", emergency: [["Emergency", "911"]] },
    cities: [
      { name: "Mexico City", description: "Huge capital of museums, markets, and street food." },
      { name: "Cancun", wiki: "Cancún", description: "Caribbean resort city, close to Mayan ruins and reefs." },
      { name: "Oaxaca", description: "Colorful colonial city known for mole and craft markets." },
    ],
  },
  {
    name: "Brazil", code: "BR", region: "Americas", wiki: "Christ the Redeemer (statue)",
    description: "Rainforests, beaches, carnival, and vibrant city life.",
    info: { currency: "BRL", language: "Portuguese", bestTime: "April to June, September to November", emergency: [["Police", "190"], ["Ambulance", "192"], ["Fire", "193"]] },
    cities: [
      { name: "Rio de Janeiro", description: "Beaches, Sugarloaf Mountain, and Christ the Redeemer." },
      { name: "Sao Paulo", wiki: "São Paulo", description: "South America's largest city, famous for food and art." },
      { name: "Salvador", wiki: "Salvador, Bahia", description: "Afro-Brazilian culture, colorful old town, and music." },
    ],
  },
  {
    name: "Argentina", code: "AR", region: "Americas", wiki: "Perito Moreno Glacier",
    description: "Tango, glaciers, wine country, and Patagonian landscapes.",
    info: { currency: "ARS", language: "Spanish", bestTime: "March to May, September to November", emergency: [["Emergency", "911"], ["Ambulance", "107"]] },
    cities: [
      { name: "Buenos Aires", description: "Elegant capital of tango, cafes, and steak houses." },
      { name: "Mendoza", description: "Wine region at the foot of the Andes." },
      { name: "Bariloche", wiki: "San Carlos de Bariloche", description: "Lake district town with skiing and chocolate shops." },
    ],
  },
  {
    name: "Peru", code: "PE", region: "Americas", wiki: "Machu Picchu",
    description: "Inca citadels, Andean peaks, and acclaimed cuisine.",
    info: { currency: "PEN", language: "Spanish, Quechua", bestTime: "May to September", emergency: [["Police", "105"]] },
    cities: [
      { name: "Lima", description: "Coastal capital that is a leading food destination." },
      { name: "Cusco", description: "Former Inca capital and the base for Machu Picchu." },
      { name: "Arequipa", description: "White-stone city beneath volcanoes." },
    ],
  },
  {
    name: "Australia", code: "AU", region: "Oceania", wiki: "Sydney Opera House",
    description: "Harbour cities, coral reefs, and outback adventures.",
    info: { currency: "AUD", language: "English", bestTime: "September to November, March to May", emergency: [["Emergency", "000"]] },
    cities: [
      { name: "Sydney", description: "Harbour city with the Opera House and surf beaches." },
      { name: "Melbourne", description: "Laneways, coffee, street art, and sport." },
      { name: "Cairns", description: "Gateway to the Great Barrier Reef and tropical rainforest." },
    ],
  },
  {
    name: "New Zealand", code: "NZ", region: "Oceania", wiki: "Milford Sound",
    description: "Fjords, volcanic landscapes, and outdoor adventure.",
    info: { currency: "NZD", language: "English, Maori", bestTime: "December to March", emergency: [["Emergency", "111"]] },
    cities: [
      { name: "Auckland", description: "Harbour city spread across volcanic cones and islands." },
      { name: "Queenstown", description: "Adventure capital on a mountain-ringed lake." },
      { name: "Wellington", description: "Compact, creative capital on a windy harbour." },
    ],
  },
];

module.exports = { existing, added };
