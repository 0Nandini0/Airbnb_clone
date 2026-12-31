const sampleListings = [
  {
    title: "The Glass Pavilion",
    description: "A stunning all-glass architectural marvel tucked away in a private forest, featuring an infinity pool and automated glass walls.",
    image: { filename: "listingimage", url: "http://googleusercontent.com/image_collection/image_retrieval/4983988872980012260_0" },
    price: 12000,
    location: "Alibaug",
    country: "India",
    category: "Trending",
    geometry: { type: "Point", coordinates: [72.8777, 18.6584] }
  },
  {
    title: "Colaba Heritage Loft",
    description: "High ceilings, vintage arched windows, and exposed brick walls just a 2-minute walk from the Gateway of India.",
    image: { filename: "listingimage", url: "http://googleusercontent.com/image_collection/image_retrieval/15572157240508769671_0" },
    price: 6500,
    location: "South Mumbai",
    country: "India",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [72.8347, 18.9220] }
  },
  {
    title: "Cloud-Nine Wooden Chalet",
    description: "A cozy A-frame wooden cabin offering panoramic, snow-capped views of the Himalayas right from your bed.",
    image: { filename: "listingimage", url: "http://googleusercontent.com/image_collection/image_retrieval/16345894398630746797_0" },
    price: 8000,
    location: "Manali",
    country: "India",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [77.1887, 32.2396] }
  },
  {
    title: "The Sunset Cabana",
    description: "Step directly out of your bedroom and onto the white sands. Features a private plunge pool and beautiful sunset views.",
    image: { filename: "listingimage", url: "http://googleusercontent.com/image_collection/image_retrieval/11348615452344461527_0" },
    price: 11000,
    location: "Vagator, Goa",
    country: "India",
    category: "Beach",
    geometry: { type: "Point", coordinates: [73.7348, 15.6030] }
  },
  {
    title: "Château de Loire",
    description: "Live like royalty in this beautifully restored 17th-century castle featuring original frescoes, vast vineyards, and a grand ballroom.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=800&q=80" },
    price: 25000,
    location: "Loire Valley",
    country: "France",
    category: "Castles",
    geometry: { type: "Point", coordinates: [1.2500, 47.4167] }
  },
  {
    title: "The Edge Infinity Villa",
    description: "An architectural masterpiece cliffside estate boasting a massive, glass-bottomed pool suspended over the ocean deep blue.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80" },
    price: 18500,
    location: "Uluwatu, Bali",
    country: "Indonesia",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [115.1322, -8.8294] }
  },
  {
    title: "Luxury Redwood Glamping Dome",
    description: "Experience the wilderness inside a geodesic dome complete with a luxury plush king bed, private hot tub, and glass stargazing roof.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80" },
    price: 4500,
    location: "Big Sur, California",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-121.8081, 36.2704] }
  },
  {
    title: "Tuscan Olive Oil Estate Farm",
    description: "Wake up to fresh farm-to-table breakfast on a historic working farm. Pick fresh olives and enjoy private wine tasting tours.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
    price: 5500,
    location: "Siena, Tuscany",
    country: "Italy",
    category: "Farms",
    geometry: { type: "Point", coordinates: [11.3308, 43.3188] }
  },
  {
    title: "The Borealis Ice Glass Igloo",
    description: "Watch the dancing Northern Lights directly from the comfort of your heated, insulated luxury glass dome structure.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80" },
    price: 22000,
    location: "Tromsø",
    country: "Norway",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [18.9553, 69.6492] }
  },
  {
    title: "Beverly Hills Contemporary Mansion",
    description: "Ultra-modern mega-mansion featuring a 20-seat private theater, bowling alley, sprawling motor court, and smart home automation.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
    price: 45000,
    location: "Los Angeles, California",
    country: "United States",
    category: "Mansions",
    geometry: { type: "Point", coordinates: [-118.4004, 34.0736] }
  },
  {
    title: "Santorini Caldera Sunset Suite",
    description: "A gorgeous whitewashed cave suite cut directly into the volcanic cliffs, featuring an outdoor heated cave hot tub.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" },
    price: 16000,
    location: "Oia, Santorini",
    country: "Greece",
    category: "Trending",
    geometry: { type: "Point", coordinates: [25.3753, 36.4618] }
  },
  {
    title: "Kyoto Machiya Bamboo Townhouse",
    description: "Immerse yourself in history inside a meticulously preserved 100-year-old traditional wooden townhouse near the bamboo forest.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80" },
    price: 9000,
    location: "Kyoto",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [135.7681, 35.0116] }
  },
  {
    title: "Swiss Alps Reflection Cabin",
    description: "An isolated minimalist cabin wrapped in mirrored panels, completely reflecting the massive snow peaks surrounding it.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" },
    price: 14000,
    location: "Zermatt",
    country: "Switzerland",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [7.7491, 46.0207] }
  },
  {
    title: "The Safari Luxury Tented Lodge",
    description: "High-end canvas tents elevated on wooden decks overlooking an active watering hole frequented by local wildlife herds.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80" },
    price: 13500,
    location: "Serengeti National Park",
    country: "Tanzania",
    category: "Camping",
    geometry: { type: "Point", coordinates: [34.8333, -2.1500] }
  },
  {
    title: "Maldives Overwater Bungalow Resort",
    description: "Wake up and jump directly into turquoise waters from your private deck. Features a glass viewing panel built into your living room floor.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80" },
    price: 32000,
    location: "Maafushi",
    country: "Maldives",
    category: "Beach",
    geometry: { type: "Point", coordinates: [73.4894, 3.9443] }
  },
  {
    title: "Eco-Luxe Bamboo Treehouse",
    description: "An open-air bamboo paradise suspended high above the jungle canopy, complete with a private hammock netting floor.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80" },
    price: 7500,
    location: "Ubud, Bali",
    country: "Indonesia",
    category: "Trending",
    geometry: { type: "Point", coordinates: [115.2625, -8.5069] }
  },
  {
    title: "Manhattan Sky-High Penthouse",
    description: "Floor-to-ceiling glass walls offering breathtaking views of Central Park and the iconic New York City skyline.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" },
    price: 38000,
    location: "New York City",
    country: "United States",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
  },
  {
    title: "Fuji Mirror Reflection Villa",
    description: "A sleek, minimalist villa built on the edge of Lake Kawaguchi, framing Mount Fuji perfectly inside every window.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80" },
    price: 19500,
    location: "Fujikawaguchiko",
    country: "Japan",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [138.7450, 35.5170] }
  },
  {
    title: "Scottish Highlands Stone Castle",
    description: "Step back into the 14th century with this imposing stone fortress, featuring working fireplaces and medieval historic tapestries.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80" },
    price: 28000,
    location: "Inverness",
    country: "United Kingdom",
    category: "Castles",
    geometry: { type: "Point", coordinates: [-4.2239, 57.4778] }
  },
  {
    title: "The Oasis Red Desert Pool",
    description: "A luxury architectural retreat deep in the canyon featuring a crimson-tiled swimming pool carved directly into raw desert stone.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80" },
    price: 16500,
    location: "Moab, Utah",
    country: "United States",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [-109.5498, 38.5733] }
  },
  {
    title: "Auroville Organic Lavender Farm",
    description: "A rustic, tranquil cottage escape set in the center of aromatic blooming purple lavender fields and organic orchards.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
    price: 38000,
    location: "Puducherry",
    country: "India",
    category: "Farms",
    geometry: { type: "Point", coordinates: [79.8105, 11.9842] }
  },
  {
    title: "The Glass Cabin Aurora Base",
    description: "An isolated Scandinavian structure built inside a snowy forest clearing, tailored specifically for viewing the night sky.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80" },
    price: 21000,
    location: "Rovaniemi",
    country: "Finland",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [25.7284, 66.5039] }
  },
  {
    title: "French Riviera Cliffside Mansion",
    description: "A massive multi-level estate featuring white marble terracing, a private yacht dock, and sweeping Mediterranean ocean views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
    price: 52000,
    location: "Nice",
    country: "France",
    category: "Mansions",
    geometry: { type: "Point", coordinates: [7.2620, 43.7102] }
  },
  {
    title: "The Minimalist Concrete Slab",
    description: "An award-winning ultra-modern block structure utilizing raw concrete architectural lines and cantilevered spaces.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
    price: 14500,
    location: "Reykjavík",
    country: "Iceland",
    category: "Trending",
    geometry: { type: "Point", coordinates: [-21.8277, 64.1265] }
  },
  {
    title: "Traditional Kyoto Riverside Inn",
    description: "Sleep on traditional tatami mats and watch the river slide past from a beautifully styled historic sliding screen deck.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80" },
    price: 11000,
    location: "Kyoto",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [135.7681, 35.0116] }
  },
  {
    title: "Himalayan Ridge Stone Sanctuary",
    description: "Perched high on a misty ridge, this traditional hand-cut stone cabin offers extreme isolation and mountain serenity.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" },
    price: 7000,
    location: "Leh, Ladakh",
    country: "India",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [77.5771, 34.1526] }
  },
  {
    title: "The Glass House Lagoon Estate",
    description: "A striking glass box villa framing a pristine, private emerald blue lagoon. Includes personal sea kayaks.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80" },
    price: 23000,
    location: "El Nido, Palawan",
    country: "Philippines",
    category: "Beach",
    geometry: { type: "Point", coordinates: [119.3938, 11.1764] }
  },
  {
    title: "Sahara Luxury Berber Camp",
    description: "Sleep inside richly embroidered desert tents under millions of stars, featuring dune camel trekking excursions.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=800&q=80" },
    price: 6000,
    location: "Merzouga Dunes",
    country: "Morocco",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-4.0124, 31.0983] }
  },
  {
    title: "The Neon Glass Highrise Loft",
    description: "A cyberpunk-styled luxury smart loft complete with custom neon lighting designs and a view overlooking Shibuya Crossing.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80" },
    price: 13000,
    location: "Tokyo",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [139.6917, 35.6895] }
  },
  {
    title: "The Tiered Waterfall Pool Estate",
    description: "A spectacular jungle hideaway property built with three levels of cascading natural rock pools fed by a real river current.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
    price: 19000,
    location: "Chiang Mai",
    country: "Thailand",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [98.9817, 18.7883] }
  },
];

module.exports = { data: sampleListings };
