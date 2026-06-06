export const products = [
  // ================= DAIRY =================
  {
    id: 1,
    name: "Full Cream Milk",
    category: "dairy",
    subcategory: "milk",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmVR9CXId31UYpUaijjQoTLap-89e9eh0YXw&s",

    units: [
      { label: "500 ml", price: 30 },
      { label: "1 litre", price: 50 },
      { label: "2 litre", price: 95 },
    ],
  },

  {
    id: 2,
    name: "Paneer",
    category: "dairy",
    subcategory: "paneer",
    stock: 20,
    imgUrl:
      "https://images.squarespace-cdn.com/content/v1/5ea3b22556f3d073f3d9cae4/9d9780d0-cbb9-4c4f-b8e7-d19759e30c5c/IMG_4064.jpg",

    units: [
      { label: "200 g", price: 60 },
      { label: "500 g", price: 120 },
      { label: "1 kg", price: 220 },
    ],
  },

  {
    id: 3,
    name: "Egg",
    category: "dairy",
    subcategory: "eggs",
    stock: 20,
    imgUrl:
      "https://png.pngtree.com/png-vector/20250606/ourmid/pngtree-chicken-eggs-isolated-on-transparent-background-png-image_16464753.png",

    units: [
      { label: "6 pcs", price: 50 },
      { label: "12 pcs", price: 90 },
      { label: "30 pcs", price: 220 },
    ],
  },

  {
    id: 4,
    name: "Butter",
    category: "dairy",
    subcategory: "butter",
    stock: 20,
    imgUrl:
      "https://cdn.britannica.com/27/122027-050-EAA86783/Butter.jpg",

    units: [
      { label: "100 g", price: 40 },
      { label: "250 g", price: 60 },
      { label: "500 g", price: 110 },
    ],
  },

  // ================= FRUITS =================
  {
    id: 5,
    name: "Apple",
    category: "fruits",
    subcategory: "regular",
    stock: 20,
    imgUrl:
      "https://m.media-amazon.com/images/I/61pNqCPm94L._AC_UF1000,1000_QL80_.jpg",

    units: [
      { label: "500 g", price: 60 },
      { label: "1 kg", price: 100 },
      { label: "2 kg", price: 180 },
    ],
  },

  {
    id: 6,
    name: "Organic Banana",
    category: "fruits",
    subcategory: "organic",
    stock: 20,
    imgUrl:
      "https://www.lovefoodhatewaste.com/sites/default/files/styles/open_graph_image/public/2022-07/Bananas.jpg.webp?itok=-9atP-ZB",

    units: [
      { label: "6 pcs", price: 40 },
      { label: "12 pcs", price: 60 },
    ],
  },

  {
    id: 7,
    name: "Fresh Cut Mango",
    category: "fruits",
    subcategory: "freshly-cut",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTezaONy1D7eio2h0Wg_5jXAKW6Y9Yb_wVG0w&s",

    units: [
      { label: "250 g", price: 80 },
      { label: "500 g", price: 150 },
    ],
  },

  // ================= VEGETABLES =================
  {
    id: 8,
    name: "Potato",
    category: "vegetables",
    subcategory: "regular",
    stock: 20,
    imgUrl:
      "https://cdn.mos.cms.futurecdn.net/iC7HBvohbJqExqvbKcV3pP.jpg",

    units: [
      { label: "500 g", price: 25 },
      { label: "1 kg", price: 40 },
      { label: "2 kg", price: 75 },
    ],
  },

  {
    id: 9,
    name: "Tomato",
    category: "vegetables",
    subcategory: "organic",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzlXU9AXfNSFjZmBsOW-JyvP6WEhJL1eOSHA&s",

    units: [
      { label: "500 g", price: 40 },
      { label: "1 kg", price: 70 },
    ],
  },

  {
    id: 10,
    name: "Spinach",
    category: "vegetables",
    subcategory: "leafy",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIKpXMtIcHPoGPFKT5p7dNZrfgRvkpECvUgA&s",

    units: [
      { label: "1 bunch", price: 40 },
      { label: "2 bunches", price: 70 },
    ],
  },

  // ================= BAKERY =================
  {
    id: 11,
    name: "Chocolate Cake",
    category: "bakery",
    subcategory: "cakes",
    stock: 20,
    imgUrl:
      "https://pastelcakes.com/cdn/shop/files/pastel_cakes_kitopi_hero_image.jpg?v=1768365306&width=3840",

    units: [
      { label: "500 g", price: 250 },
      { label: "1 kg", price: 400 },
      { label: "2 kg", price: 750 },
    ],
  },

  {
    id: 12,
    name: "Butter Cookies",
    category: "bakery",
    subcategory: "cookies",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToyHbQK6rJqXqUCeP_mXRc7xcs1tXcUnIrLw&s",

    units: [
      { label: "250 g", price: 120 },
      { label: "500 g", price: 200 },
    ],
  },

  {
    id: 13,
    name: "Brown Bread",
    category: "bakery",
    subcategory: "bread",
    stock: 20,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQISW4hyVh_0umFD7LthGgWHFdwr72wh6BTbQ&s",

    units: [
      { label: "1 pack", price: 80 },
      { label: "2 packs", price: 150 },
    ],
  },

  // ================= GROCERY =================
  {
    id: 14,
    name: "Basmati Rice",
    category: "grocery",
    subcategory: "premium",
    stock: 60,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "1 kg", price: 80 },
      { label: "5 kg", price: 220 },
      { label: "10 kg", price: 420 },
    ],
  },

  {
    id: 15,
    name: "Toor Dal",
    category: "grocery",
    subcategory: "regular",
    stock: 30,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "500 g", price: 80 },
      { label: "1 kg", price: 140 },
    ],
  },

  {
    id: 16,
    name: "Organic Wheat Flour",
    category: "grocery",
    subcategory: "organic",
    stock: 25,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "1 kg", price: 50 },
      { label: "5 kg", price: 180 },
      { label: "10 kg", price: 340 },
    ],
  },

  // ================= HEALTH & WELLNESS =================
  {
    id: 17,
    name: "Protein Powder",
    category: "health-wellness",
    subcategory: "fitness",
    stock: 8,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "500 g", price: 899 },
      { label: "1 kg", price: 1499 },
    ],
  },

  {
    id: 18,
    name: "Herbal Tea",
    category: "health-wellness",
    subcategory: "organic",
    stock: 18,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "25 bags", price: 120 },
      { label: "50 bags", price: 220 },
    ],
  },

  {
    id: 19,
    name: "Vitamin C Tablets",
    category: "health-wellness",
    subcategory: "supplements",
    stock: 12,
    imgUrl: "https://via.placeholder.com/150",

    units: [
      { label: "30 tablets", price: 220 },
      { label: "60 tablets", price: 399 },
    ],
  },
];

export default products;