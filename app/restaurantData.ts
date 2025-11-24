// Real Karachi Restaurants with their actual menu items
export const restaurants = [
  {
    id: 1,
    name: "Student Biryani",
    cuisine: "Pakistani • Biryani",
    deliveryTime: "20-30 min",
    rating: 4.3,
    reviews: 5672,
    deliveryFee: "Rs.40",
    location: "North Nazimabad, Karachi",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    popular: true,
    menu: [
      { id: 101, name: "Chicken Biryani", price: 300, category: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300" },
      { id: 102, name: "Mutton Biryani", price: 450, category: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300" },
      { id: 103, name: "Beef Biryani", price: 400, category: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300" },
      { id: 104, name: "Chicken Tikka", price: 250, category: "BBQ", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300" },
    ]
  },
  {
    id: 2,
    name: "Broadway Pizza",
    cuisine: "Italian • Pizza • Fast Food",
    deliveryTime: "25-35 min",
    rating: 4.5,
    reviews: 3421,
    deliveryFee: "Rs.60",
    location: "Gulshan-e-Iqbal, Karachi",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    popular: true,
    menu: [
      { id: 201, name: "Chicken Fajita Pizza", price: 899, category: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300" },
      { id: 202, name: "Pepperoni Pizza", price: 999, category: "Pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300" },
      { id: 203, name: "Cheese Burger", price: 350, category: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300" },
      { id: 204, name: "Zinger Burger", price: 400, category: "Burgers", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300" },
      { id: 205, name: "Chicken Wings", price: 450, category: "Fast Food", img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=300" },
    ]
  },
  {
    id: 3,
    name: "Kolachi Restaurant",
    cuisine: "Pakistani • BBQ • Seafood",
    deliveryTime: "30-40 min",
    rating: 4.6,
    reviews: 2847,
    deliveryFee: "Rs.80",
    location: "Clifton, Karachi",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
    popular: true,
    menu: [
      { id: 301, name: "Chicken Tikka", price: 550, category: "BBQ", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300" },
      { id: 302, name: "Beef Seekh Kabab", price: 600, category: "BBQ", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=300" },
      { id: 303, name: "Chicken Karahi", price: 1200, category: "Pakistani", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300" },
      { id: 304, name: "Fish Tikka", price: 700, category: "Seafood", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300" },
    ]
  },
  {
    id: 4,
    name: "Burger Lab",
    cuisine: "Fast Food • Burgers",
    deliveryTime: "20-25 min",
    rating: 4.4,
    reviews: 4156,
    deliveryFee: "Rs.50",
    location: "DHA Phase 5, Karachi",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
    popular: false,
    menu: [
      { id: 401, name: "Beef Burger", price: 450, category: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300" },
      { id: 402, name: "Chicken Burger", price: 400, category: "Burgers", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300" },
      { id: 403, name: "Cheese Fries", price: 250, category: "Sides", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300" },
      { id: 404, name: "Loaded Fries", price: 350, category: "Sides", img: "https://images.unsplash.com/photo-1630431341973-02e1d0f45e79?w=300" },
    ]
  },
  {
    id: 5,
    name: "Karachi Broast",
    cuisine: "Fast Food • Chicken",
    deliveryTime: "15-25 min",
    rating: 4.2,
    reviews: 2134,
    deliveryFee: "Rs.35",
    location: "Gulistan-e-Johar, Karachi",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    popular: false,
    menu: [
      { id: 501, name: "Broast Half", price: 450, category: "Chicken", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300" },
      { id: 502, name: "Broast Full", price: 850, category: "Chicken", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300" },
      { id: 503, name: "Chicken Burger", price: 300, category: "Burgers", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300" },
      { id: 504, name: "Chicken Roll", price: 250, category: "Rolls", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300" },
    ]
  },
  {
    id: 6,
    name: "Shinwari Restaurant",
    cuisine: "Pakistani • Karahi • BBQ",
    deliveryTime: "30-45 min",
    rating: 4.7,
    reviews: 1876,
    deliveryFee: "Rs.70",
    location: "Saddar, Karachi",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
    popular: false,
    menu: [
      { id: 601, name: "Mutton Karahi", price: 1500, category: "Karahi", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300" },
      { id: 602, name: "Chicken Karahi", price: 1200, category: "Karahi", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300" },
      { id: 603, name: "Mutton Ribs", price: 800, category: "BBQ", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=300" },
      { id: 604, name: "Chapli Kabab", price: 350, category: "BBQ", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300" },
    ]
  },
  {
    id: 7,
    name: "Pizza Point",
    cuisine: "Italian • Pizza",
    deliveryTime: "25-35 min",
    rating: 4.1,
    reviews: 987,
    deliveryFee: "Rs.55",
    location: "Bahadurabad, Karachi",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    popular: false,
    menu: [
      { id: 701, name: "Chicken Tikka Pizza", price: 850, category: "Pizza", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300" },
      { id: 702, name: "Veggie Pizza", price: 700, category: "Pizza", img: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=300" },
      { id: 703, name: "BBQ Pizza", price: 900, category: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300" },
      { id: 704, name: "Garlic Bread", price: 250, category: "Sides", img: "https://images.unsplash.com/photo-1573140401552-388e7e2f0f3d?w=300" },
    ]
  },
  {
    id: 8,
    name: "Bundoo Khan",
    cuisine: "Pakistani • BBQ • Karahi",
    deliveryTime: "35-45 min",
    rating: 4.8,
    reviews: 4321,
    deliveryFee: "Rs.90",
    location: "Tariq Road, Karachi",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
    popular: true,
    menu: [
      { id: 801, name: "Chicken Tikka", price: 600, category: "BBQ", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300" },
      { id: 802, name: "Beef Seekh Kabab", price: 650, category: "BBQ", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=300" },
      { id: 803, name: "Chicken Karahi", price: 1300, category: "Karahi", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300" },
      { id: 804, name: "Mutton Karahi", price: 1600, category: "Karahi", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300" },
    ]
  },
  {
    id: 9,
    name: "Chai Shai",
    cuisine: "Cafe • Tea • Snacks",
    deliveryTime: "15-20 min",
    rating: 4.0,
    reviews: 654,
    deliveryFee: "Rs.30",
    location: "Clifton, Karachi",
    img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    popular: false,
    menu: [
      { id: 901, name: "Doodh Patti", price: 120, category: "Tea", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300" },
      { id: 902, name: "Kashmiri Chai", price: 150, category: "Tea", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=300" },
      { id: 903, name: "Samosa", price: 80, category: "Snacks", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300" },
      { id: 904, name: "Bun Kabab", price: 150, category: "Snacks", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300" },
    ]
  },
  {
    id: 10,
    name: "Cafe Flo",
    cuisine: "Continental • Italian • Pasta",
    deliveryTime: "30-40 min",
    rating: 4.4,
    reviews: 1923,
    deliveryFee: "Rs.80",
    location: "Gulshan-e-Iqbal, Karachi",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400",
    popular: false,
    menu: [
      { id: 1001, name: "Chicken Alfredo Pasta", price: 750, category: "Pasta", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300" },
      { id: 1002, name: "Beef Lasagna", price: 850, category: "Pasta", img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=300" },
      { id: 1003, name: "Chicken Steak", price: 950, category: "Continental", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300" },
      { id: 1004, name: "Caesar Salad", price: 450, category: "Salads", img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300" },
    ]
  },
];

export const categories = [
  { label: "BBQ", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=100" },
  { label: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100" },
  { label: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100" },
  { label: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100" },
  { label: "Karahi", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=100" },
  { label: "Fast Food", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=100" },
];

// Translation mappings
const translations: Record<string, Record<string, string>> = {
  // Restaurant names
  "Student Biryani": "اسٹوڈنٹ بریانی",
  "Broadway Pizza": "براڈوے پیزا",
  "Kolachi Restaurant": "کولاچی ریستوراں",
  "Burger Lab": "برگر لیب",
  "Karachi Broast": "کراچی بروسٹ",
  "Shinwari Restaurant": "شینواری ریستوراں",
  "Pizza Point": "پیزا پوائنٹ",
  "Bundoo Khan": "بندو خان",
  "Chai Shai": "چائے شائے",
  "Cafe Flo": "کیفے فلو",
  
  // Cuisines
  "Pakistani": "پاکستانی",
  "Biryani": "بریانی",
  "Italian": "اطالوی",
  "Pizza": "پیزا",
  "Fast Food": "فاسٹ فوڈ",
  "BBQ": "بی بی کیو",
  "Seafood": "سمندری کھانا",
  "Burgers": "برگر",
  "Chicken": "چکن",
  "Karahi": "کڑاہی",
  "Cafe": "کیفے",
  "Tea": "چائے",
  "Snacks": "نمکین",
  "Continental": "کانٹینینٹل",
  "Pasta": "پاستا",
  
  // Menu items
  "Chicken Biryani": "چکن بریانی",
  "Mutton Biryani": "مٹن بریانی",
  "Beef Biryani": "بیف بریانی",
  "Chicken Tikka": "چکن ٹکہ",
  "Chicken Fajita Pizza": "چکن فجیتا پیزا",
  "Pepperoni Pizza": "پیپرونی پیزا",
  "Cheese Burger": "چیز برگر",
  "Zinger Burger": "زنگر برگر",
  "Chicken Wings": "چکن ونگز",
  "Beef Seekh Kabab": "بیف سیخ کباب",
  "Chicken Karahi": "چکن کڑاہی",
  "Fish Tikka": "فش ٹکہ",
  "Beef Burger": "بیف برگر",
  "Chicken Burger": "چکن برگر",
  "Cheese Fries": "چیز فرائز",
  "Loaded Fries": "لوڈڈ فرائز",
  "Broast Half": "بروسٹ ہاف",
  "Broast Full": "بروسٹ فل",
  "Chicken Roll": "چکن رول",
  "Mutton Karahi": "مٹن کڑاہی",
  "Mutton Ribs": "مٹن ریبز",
  "Chapli Kabab": "چپلی کباب",
  "Chicken Tikka Pizza": "چکن ٹکہ پیزا",
  "Veggie Pizza": "ویجی پیزا",
  "BBQ Pizza": "بی بی کیو پیزا",
  "Garlic Bread": "گارلک بریڈ",
  "Doodh Patti": "دودھ پتی",
  "Kashmiri Chai": "کشمیری چائے",
  "Samosa": "سموسہ",
  "Bun Kabab": "بن کباب",
  "Chicken Alfredo Pasta": "چکن الفریڈو پاستا",
  "Beef Lasagna": "بیف لازانیا",
  "Chicken Steak": "چکن سٹیک",
  "Caesar Salad": "سیزر سلاد",
  
  // Categories
  "Sides": "سائیڈز",
  "Rolls": "رول",
  "Salads": "سلاد",
};

export const translateText = (text: string, language: 'en' | 'ur'): string => {
  if (language === 'en') return text;
  return translations[text] || text;
};

export const getPopularRestaurants = () => restaurants.filter(r => r.popular);
export const getAllRestaurants = () => restaurants;
export const getRestaurantById = (id: number) => restaurants.find(r => r.id === id);
