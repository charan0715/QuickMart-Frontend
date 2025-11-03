// import { createContext, useContext, useState } from "react";

// export const CategoryContext = createContext();

// export const CategoryProvider = ({ children }) => {
//   const [categories] = useState([
//     {
//       id: 1,
//       name: "Fruits",
//       image: "/images/FruitsCover.jpg",
//       items: [
//         { name: "Apple", price: 100, weight: "1 kg", origin: "Kashmir", freshness: "Fresh" },
//         { name: "Banana", price: 50, weight: "1 dozen", origin: "Kerala", freshness: "Organic" },
//         { name: "Orange", price: 80, weight: "1 kg", origin: "Nagpur", vitaminC: "High" },
//         { name: "Mango", price: 120, weight: "1 kg", origin: "Alphonso", season: "Summer Special" },
//         { name: "Grapes", price: 90, weight: "500 g", origin: "Nashik", seedless: true },
//         { name: "Papaya", price: 60, weight: "1 pc (1.2 kg approx)", origin: "Local Farm" },
//         { name: "Watermelon", price: 70, weight: "1 pc (2-3 kg)", origin: "Andhra Pradesh" },
//         { name: "Pine-Apple", price: 70, weight: "1 pc (1-2 kg)", origin: "Kerala"},
//         { name: "Avacado", price: 150, weight: "1 pc (250-400 kg)", origin: "Karnataka"}
//       ]
//     },
//     {
//       id: 2,
//       name: "Vegetables",
//       image: "/images/VegetablesCover.jpeg",
//       items: [
//         { name: "Tomato", price: 30, weight: "1 kg", freshness: "Farm Fresh" },
//         { name: "Potato", price: 20, weight: "1 kg", type: "Desi" },
//         { name: "Onion", price: 25, weight: "1 kg", type: "Red Onion" },
//         { name: "Carrot", price: 40, weight: "500 g", origin: "Ooty" },
//         { name: "Spinach", price: 35, weight: "1 bunch", freshness: "Organic" },
//         { name: "Cabbage", price: 45, weight: "1 pc (600 g approx)", origin: "Hydroponic Farm" },
//       ]
//     },
//     {
//       id: 3,
//       name: "Electronics",
//       image: "/images/ElectronicsCover.jpeg",
//       items: [
//         { name: "Smartphone", price: 15000, description: "Latest 5G smartphone with 128GB storage and 8GB RAM", brand: "Samsung", warranty: "1 Year" },
//         { name: "Laptop", price: 60000, description: "15.6 inch, Intel i5, 16GB RAM, 512GB SSD", brand: "Dell", warranty: "2 Years" },
//         { name: "Earphones", price: 2000, description: "Wired earphones with mic", brand: "Sony", warranty: "6 Months" },
//         { name: "Smartwatch", price: 5000, description: "Fitness tracker with heart rate monitoring", brand: "Noise", warranty: "1 Year" },
//         { name: "Power Bank", price: 1500, description: "10000mAh fast-charging power bank", brand: "Mi", warranty: "6 Months" },
//         { name: "Bluetooth Speaker", price: 3000, description: "Portable speaker with 12 hrs playback", brand: "JBL", warranty: "1 Year" }
//       ]
//     },
//     {
//       id: 4,
//       name: "Dairy Products",
//       image: "/images/DairyProductsCover.jpg",
//       items: [
//         { name: "Milk", price: 50, quantity: "1 litre", expiry: "2 days from packaging", brand: "Amul", fatContent: "Full Cream" },
//         { name: "Cheese", price: 200, weight: "200 g", expiry: "6 months", brand: "Britannia", type: "Processed Cheese" },
//         { name: "Butter", price: 150, weight: "100 g", expiry: "4 months", brand: "Amul", type: "Salted" },
//         { name: "Yogurt", price: 100, weight: "400 g", expiry: "10 days", brand: "Nestle", type: "Curd" },
//         { name: "Ghee", price: 250, weight: "500 ml", expiry: "12 months", brand: "Patanjali", type: "Cow Ghee" },
//         { name: "Paneer", price: 300, weight: "250 g", expiry: "7 days", brand: "Mother Dairy" }
//       ]
//     },
//     {
//       id: 5,
//       name: "Medical",
//       image: "/images/MedicinesCover.jpg",
//       items: [
//         { name: "Paracetamol", price: 100, quantity: "10 tablets", usage: "Fever & Pain Relief", expiry: "2026" },
//         { name: "Vitamin C Tablets", price: 150, quantity: "60 tablets", usage: "Boost Immunity", expiry: "2027" },
//         { name: "First Aid Kit", price: 500, contents: "Bandages, Antiseptic, Cotton, Scissors", expiry: "N/A" },
//         { name: "Hand Sanitizer", price: 200, volume: "500 ml", expiry: "2026", alcoholContent: "70%" },
//         { name: "Cough Syrup", price: 250, volume: "100 ml", usage: "Relieves Cough", expiry: "2026" },
//         { name: "Pain Relief Spray", price: 300, volume: "50 ml", usage: "Muscle Pain Relief", expiry: "2027" }
//       ]
//     },
//     {
//       id: 6,
//       name: "Cold Drinks",
//       image: "/images/CoolDrinksCover.jpg",
//       items: [
//         { name: "Coca Cola", price: 40, volume: "500 ml", expiry: "6 months", type: "Soft Drink" },
//         { name: "Pepsi", price: 35, volume: "500 ml", expiry: "6 months", type: "Soft Drink" },
//         { name: "Sprite", price: 30, volume: "300 ml", expiry: "6 months", type: "Soft Drink" },
//         { name: "Fanta", price: 25, volume: "300 ml", expiry: "6 months", type: "Soft Drink" },
//         { name: "Thums Up", price: 45, volume: "750 ml", expiry: "6 months", type: "Soft Drink" },
//         { name: "Maaza", price: 30, volume: "600 ml", expiry: "3 months", type: "Mango Drink" }
//       ]
//     },
//     {
//       id: 7,
//       name: "Snacks",
//       image: "/images/SnacksCover.jpeg",
//       items: [
//         { name: "Lays Chips", price: 10, weight: "25 g", expiry: "6 months", flavor: "Classic Salted" },
//         { name: "Kurkure", price: 15, weight: "30 g", expiry: "6 months", flavor: "Masala Munch" },
//         { name: "Popcorn", price: 20, weight: "50 g", expiry: "6 months", flavor: "Butter" },
//         { name: "Biscuits", price: 25, weight: "100 g", expiry: "6 months", brand: "Parle-G" },
//         { name: "Chocolate Bar", price: 35, weight: "50 g", expiry: "1 year", brand: "Dairy Milk" },
//         { name: "Haldiram’s Bhujia", price: 40, weight: "200 g", expiry: "6 months", type: "Spicy Bhujia" }
//       ]
//     },
//     {
//       id: 8,
//       name: "Stationery",
//       image: "/images/StationaryCover.jpeg",
//       items: [
//         { name: "Notebook", price: 50, pages: 200, size: "A4", brand: "Classmate" },
//         { name: "Pen", price: 10, type: "Ballpoint", brand: "Reynolds", inkColor: "Blue" },
//         { name: "Eraser", price: 20, brand: "Apsara", type: "Non-Dust" },
//         { name: "Sharpener", price: 15, brand: "Camel", type: "Metal" },
//         { name: "Scale", price: 25, length: "30 cm", brand: "Camlin", material: "Plastic" },
//         { name: "Marker", price: 30, type: "Permanent", brand: "Faber-Castell", inkColor: "Black" }
//       ]
//     }
//   ]);

//   return (
//     <CategoryContext.Provider value={{ categories }}>
//       {children}
//     </CategoryContext.Provider>
//   );
// };

// export const useCategory = () => useContext(CategoryContext);