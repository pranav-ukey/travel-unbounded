export const destinations = [
  {
    id: 1,
    name: "Kerala",
    country: "India",
    category: "india",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Relax through tranquil backwaters, lush landscapes and authentic Kerala culture.",
    price: "₹25,000",
  },
  {
    id: 2,
    name: "Himachal Pradesh",
    country: "India",
    category: "india",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover mountain escapes, peaceful valleys and unforgettable Himalayan views.",
    price: "₹22,000",
  },
  {
    id: 3,
    name: "Ladakh",
    country: "India",
    category: "india",
    image:
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=900&q=80",
    description:
      "Experience dramatic landscapes, high-altitude monasteries and mountain adventures.",
    price: "₹30,000",
  },
  {
    id: 4,
    name: "Andaman",
    country: "India",
    category: "india",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    description:
      "Escape to pristine beaches, turquoise waters and tropical island experiences.",
    price: "₹28,000",
  },
  {
    id: 5,
    name: "Goa",
    country: "India",
    category: "india",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "Combine beautiful beaches, Portuguese heritage, food and relaxed coastal living.",
    price: "₹18,000",
  },
  {
    id: 6,
    name: "Kenya",
    country: "Kenya",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
    description:
      "Witness incredible wildlife and the Big Five across Kenya's iconic safari landscapes.",
    price: "₹1,20,000",
  },
  {
    id: 7,
    name: "Vietnam",
    country: "Vietnam",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore vibrant cities, ancient culture and the breathtaking beauty of Ha Long Bay.",
    price: "₹75,000",
  },
  {
    id: 8,
    name: "Tanzania",
    country: "Tanzania",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
    description:
      "Journey through Serengeti landscapes and experience remarkable African wildlife.",
    price: "₹1,35,000",
  },
  {
    id: 9,
    name: "Iceland",
    country: "Iceland",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover waterfalls, glaciers, volcanic landscapes and unforgettable Nordic scenery.",
    price: "₹1,45,000",
  },
  {
    id: 10,
    name: "Sri Lanka",
    country: "Sri Lanka",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1586613839557-7a2e6b9d6d0f?auto=format&fit=crop&w=900&q=80",
    description:
      "Experience tropical beaches, tea plantations, wildlife and rich island culture.",
    price: "₹55,000",
  },
];

export const indiaDestinations = destinations.filter(
  (destination) => destination.category === "india"
);

export const internationalDestinations = destinations.filter(
  (destination) => destination.category === "international"
);