const destinations = [
  {
    id: 1,
    name: "Goa",
    location: "India",
    type: "Leisure",
    budget: "Medium",
    description: "Famous for beaches and nightlife",
    image: "https://voiceofadventure.com/wp-content/uploads/2022/06/60d0813807aff-Baga_Beach_In_Goa.jpg"
  },
  {
    id: 2,
    name: "Manali",
    location: "India",
    type: "Adventure",
    budget: "Low",
    description: "Mountains and snow activities",
    image: "https://cdn1.tripoto.com/media/filter/tst/img/1429685/Image/1581687460_4manali.jpg"
  }
];const moreDestinations = [
  {
    id: 3,
    name: "Jaipur",
    location: "India",
    type: "Cultural",
    budget: "Low",
    tripType: "Domestic",
    description: "Palaces and royal heritage",
    image: "https://www.jaipurlove.com/wp-content/uploads/2018/03/jaipur-hawa-mahal-india.jpg"
  },
  {
    id: 4,
    name: "Ladakh",
    location: "India",
    type: "Adventure",
    budget: "High",
    tripType: "Domestic",
    description: "High-altitude desert and bike trips",
    image: "https://www.shutterstock.com/image-photo/leh-ladakh-indiajune-8-2017-600nw-796094905.jpg"
  },
  {
    id: 5,
    name: "Kerala",
    location: "India",
    type: "Nature",
    budget: "Medium",
    tripType: "Domestic",
    description: "Backwaters and greenery",
    image: "https://tse4.mm.bing.net/th/id/OIP.OGQKGxoipI5VXIRD5QTv3QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 6,
    name: "Rishikesh",
    location: "India",
    type: "Adventure",
    budget: "Low",
    tripType: "Domestic",
    description: "River rafting and yoga",
    image: "https://tse1.mm.bing.net/th/id/OIP.dLCENlw0r39Em78gZRznmAHaFN?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 7,
    name: "Andaman",
    location: "India",
    type: "Leisure",
    budget: "High",
    tripType: "Domestic",
    description: "Crystal clear beaches",
    image: "https://www.andamantourism.org/wp-content/uploads/2023/08/Major-Tourist-Attractions-in-Andaman.jpg"
  },
  {
    id: 8,
    name: "Udaipur",
    location: "India",
    type: "Romantic",
    budget: "Medium",
    tripType: "Domestic",
    description: "City of lakes",
    image: ""
  },

  {
    id: 9,
    name: "Dubai",
    location: "UAE",
    type: "Luxury",
    budget: "High",
    tripType: "International",
    description: "Skyscrapers and desert safari",
    image: "https://www.travoh.com/wp-content/uploads/2022/05/6-Best-Travel-Attractions-In-Dubai-During-Your-Vacation-1280x720.jpg"
  },
  {
    id: 10,
    name: "Paris",
    location: "France",
    type: "Romantic",
    budget: "High",
    tripType: "International",
    description: "City of love",
    image: "https://source.unsplash.com/300x200/?paris"
  },
  {
    id: 11,
    name: "Bali",
    location: "Indonesia",
    type: "Leisure",
    budget: "Medium",
    tripType: "International",
    description: "Beaches and temples",
    image: "https://source.unsplash.com/300x200/?bali"
  },
  {
    id: 12,
    name: "Tokyo",
    location: "Japan",
    type: "Urban",
    budget: "High",
    tripType: "International",
    description: "Futuristic city life",
    image: "https://source.unsplash.com/300x200/?tokyo"
  },
  {
    id: 13,
    name: "Maldives",
    location: "Maldives",
    type: "Luxury",
    budget: "High",
    tripType: "International",
    description: "Overwater villas",
    image: "https://source.unsplash.com/300x200/?maldives"
  },
  {
    id: 14,
    name: "Singapore",
    location: "Singapore",
    type: "Urban",
    budget: "Medium",
    tripType: "International",
    description: "Clean and modern city",
    image: "https://source.unsplash.com/300x200/?singapore"
  },

  {
    id: 15,
    name: "Hampi",
    location: "India",
    type: "Historical",
    budget: "Low",
    tripType: "Domestic",
    description: "Ancient ruins",
    image: "https://source.unsplash.com/300x200/?hampi"
  },
  {
    id: 16,
    name: "Coorg",
    location: "India",
    type: "Nature",
    budget: "Medium",
    tripType: "Domestic",
    description: "Coffee plantations",
    image: "https://source.unsplash.com/300x200/?coorg"
  },
  {
    id: 17,
    name: "Varanasi",
    location: "India",
    type: "Spiritual",
    budget: "Low",
    tripType: "Domestic",
    description: "Oldest living city",
    image: "https://source.unsplash.com/300x200/?varanasi"
  },
  {
    id: 18,
    name: "Shimla",
    location: "India",
    type: "Leisure",
    budget: "Medium",
    tripType: "Domestic",
    description: "Hill station vibes",
    image: "https://source.unsplash.com/300x200/?shimla"
  },

  {
    id: 19,
    name: "New York",
    location: "USA",
    type: "Urban",
    budget: "High",
    tripType: "International",
    description: "The city that never sleeps",
    image: "https://source.unsplash.com/300x200/?newyork"
  },
  {
    id: 20,
    name: "London",
    location: "UK",
    type: "Cultural",
    budget: "High",
    tripType: "International",
    description: "History meets modern",
    image: "https://source.unsplash.com/300x200/?london"
  },
  {
    id: 21,
    name: "Bangkok",
    location: "Thailand",
    type: "Food",
    budget: "Low",
    tripType: "International",
    description: "Street food paradise",
    image: "https://source.unsplash.com/300x200/?bangkok"
  },
  {
    id: 22,
    name: "Rome",
    location: "Italy",
    type: "Historical",
    budget: "Medium",
    tripType: "International",
    description: "Ancient architecture",
    image: "https://source.unsplash.com/300x200/?rome"
  },

  {
    id: 23,
    name: "Pondicherry",
    location: "India",
    type: "Leisure",
    budget: "Low",
    tripType: "Domestic",
    description: "French vibes",
    image: "https://source.unsplash.com/300x200/?pondicherry"
  },
  {
    id: 24,
    name: "Spiti Valley",
    location: "India",
    type: "Adventure",
    budget: "High",
    tripType: "Domestic",
    description: "Cold desert mountains",
    image: "https://source.unsplash.com/300x200/?spiti"
  },

  {
    id: 25,
    name: "Sydney",
    location: "Australia",
    type: "Leisure",
    budget: "High",
    tripType: "International",
    description: "Opera house and beaches",
    image: "https://source.unsplash.com/300x200/?sydney"
  },
  {
    id: 26,
    name: "Cape Town",
    location: "South Africa",
    type: "Nature",
    budget: "Medium",
    tripType: "International",
    description: "Mountains and ocean",
    image: "https://source.unsplash.com/300x200/?capetown"
  },

  {
    id: 27,
    name: "Mysore",
    location: "India",
    type: "Cultural",
    budget: "Low",
    tripType: "Domestic",
    description: "Royal heritage",
    image: "https://source.unsplash.com/300x200/?mysore"
  },
  {
    id: 28,
    name: "Ooty",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Tea gardens",
    image: "https://source.unsplash.com/300x200/?ooty"
  },

  {
    id: 29,
    name: "Barcelona",
    location: "Spain",
    type: "Art",
    budget: "Medium",
    tripType: "International",
    description: "Architecture and beaches",
    image: "https://source.unsplash.com/300x200/?barcelona"
  },
  {
    id: 30,
    name: "Iceland",
    location: "Iceland",
    type: "Nature",
    budget: "High",
    tripType: "International",
    description: "Northern lights",
    image: "https://source.unsplash.com/300x200/?iceland"
  },

  {
    id: 31,
    name: "Darjeeling",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Tea hills",
    image: "https://source.unsplash.com/300x200/?darjeeling"
  },
  {
    id: 32,
    name: "Amritsar",
    location: "India",
    type: "Spiritual",
    budget: "Low",
    tripType: "Domestic",
    description: "Golden temple",
    image: "https://source.unsplash.com/300x200/?amritsar"
  },

  {
    id: 33,
    name: "Seoul",
    location: "South Korea",
    type: "Urban",
    budget: "Medium",
    tripType: "International",
    description: "K-culture hub",
    image: "https://source.unsplash.com/300x200/?seoul"
  },
  {
    id: 34,
    name: "Zurich",
    location: "Switzerland",
    type: "Nature",
    budget: "High",
    tripType: "International",
    description: "Lakes and mountains",
    image: "https://source.unsplash.com/300x200/?zurich"
  },

  {
    id: 35,
    name: "Kodaikanal",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Cool hill station",
    image: "https://source.unsplash.com/300x200/?kodaikanal"
  },
  {
    id: 36,
    name: "Gokarna",
    location: "India",
    type: "Leisure",
    budget: "Low",
    tripType: "Domestic",
    description: "Peaceful beaches",
    image: "https://source.unsplash.com/300x200/?gokarna"
  },

  {
    id: 37,
    name: "Los Angeles",
    location: "USA",
    type: "Urban",
    budget: "High",
    tripType: "International",
    description: "Hollywood vibes",
    image: "https://source.unsplash.com/300x200/?losangeles"
  },
  {
    id: 38,
    name: "Berlin",
    location: "Germany",
    type: "Historical",
    budget: "Medium",
    tripType: "International",
    description: "Rich history",
    image: "https://source.unsplash.com/300x200/?berlin"
  },

  {
    id: 39,
    name: "Mahabaleshwar",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Strawberries and hills",
    image: "https://source.unsplash.com/300x200/?mahabaleshwar"
  },
  {
    id: 40,
    name: "Nainital",
    location: "India",
    type: "Leisure",
    budget: "Low",
    tripType: "Domestic",
    description: "Lake town",
    image: "https://source.unsplash.com/300x200/?nainital"
  },

  {
    id: 41,
    name: "Venice",
    location: "Italy",
    type: "Romantic",
    budget: "High",
    tripType: "International",
    description: "Canals and gondolas",
    image: "https://source.unsplash.com/300x200/?venice"
  },
  {
    id: 42,
    name: "Phuket",
    location: "Thailand",
    type: "Leisure",
    budget: "Medium",
    tripType: "International",
    description: "Island life",
    image: "https://source.unsplash.com/300x200/?phuket"
  },

  {
    id: 43,
    name: "Shillong",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Scotland of India",
    image: "https://source.unsplash.com/300x200/?shillong"
  },
  {
    id: 44,
    name: "Tawang",
    location: "India",
    type: "Adventure",
    budget: "High",
    tripType: "Domestic",
    description: "Snowy mountains",
    image: "https://source.unsplash.com/300x200/?tawang"
  },

  {
    id: 45,
    name: "Amsterdam",
    location: "Netherlands",
    type: "Cultural",
    budget: "Medium",
    tripType: "International",
    description: "Canals and bikes",
    image: "https://source.unsplash.com/300x200/?amsterdam"
  },
  {
    id: 46,
    name: "Dubai Desert",
    location: "UAE",
    type: "Adventure",
    budget: "High",
    tripType: "International",
    description: "Desert safari",
    image: "https://source.unsplash.com/300x200/?desert"
  },

  {
    id: 47,
    name: "Kasol",
    location: "India",
    type: "Adventure",
    budget: "Low",
    tripType: "Domestic",
    description: "Backpacker paradise",
    image: "https://source.unsplash.com/300x200/?kasol"
  },
  {
    id: 48,
    name: "Ziro Valley",
    location: "India",
    type: "Nature",
    budget: "Low",
    tripType: "Domestic",
    description: "Hidden gem",
    image: "https://source.unsplash.com/300x200/?ziro"
  },
  {
    id: 49,
    name: "Prague",
    location: "Czech Republic",
    type: "Cultural",
    budget: "Medium",
    tripType: "International",
    description: "Fairytale city",
    image: "https://source.unsplash.com/300x200/?prague"
  },
  {
    id: 50,
    name: "Santorini",
    location: "Greece",
    type: "Romantic",
    budget: "High",
    tripType: "International",
    description: "White and blue paradise",
    image: "https://source.unsplash.com/300x200/?santorini"
  }
];