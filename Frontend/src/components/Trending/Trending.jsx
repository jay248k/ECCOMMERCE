import { FiHeart } from "react-icons/fi";
import {useState} from 'react'
const products = [
  // ---------------- SHORTS (6) ----------------
  {
    name: "Running Shorts",
    price: "$45",
    category: "Shorts",
    img: "https://images.unsplash.com/photo-1600181958183-fd3f3a5c9b3d?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Casual Summer Shorts",
    price: "$59",
    category: "Shorts",
    img: "https://images.unsplash.com/photo-1620794084867-24c46f0c87f8?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Sport Training Shorts",
    price: "$49",
    category: "Shorts",
    img: "https://images.unsplash.com/photo-1591181520183-83bb7a9c7a03?auto=format&fit=crop&w=800&q=60",
  },

  // ---------------- HAT (6) ----------------
  {
    name: "Classic Cap",
    price: "$35",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1511193311919-ec57e34b75c9?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Streetwear Hat",
    price: "$42",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1528701800489-20be6779c2b5?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Outdoor Sun Hat",
    price: "$29",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Fashion Bucket Hat",
    price: "$33",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1590642919537-398dd82d5dbf?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Vintage Hat",
    price: "$44",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1591040092217-7425d884b6c9?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Baseball Cap",
    price: "$28",
    category: "Hat",
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=60",
  },

  // ---------------- JACKETS (6) ----------------
  {
    name: "Winter Jacket",
    price: "$199",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Casual Zip Jacket",
    price: "$149",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1618354691373-4b42a3e5e249?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Leather Jacket",
    price: "$250",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Hooded Jacket",
    price: "$179",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1520975682237-3acb0e68c560?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Bomber Jacket",
    price: "$220",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1542060748-10c28b62716e?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Windbreaker Jacket",
    price: "$130",
    category: "Jackets",
    img: "https://images.unsplash.com/photo-1585155789948-29c7d8e07c87?auto=format&fit=crop&w=800&q=60",
  },

  // ---------------- SHOES (6) ----------------
  {
    name: "Casual Shoe",
    price: "$225",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1606813907291-944e4f96b3bb?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Skateboard Shoe",
    price: "$125",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1584735174914-6b699de26f18?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Air Runner Shoe",
    price: "$199",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Sportwear Shoe",
    price: "$159",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1542291026-cd8b24e48c49?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Classic Sneakers",
    price: "$140",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1600180758890-6a5aee30e802?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Vintage Joggers",
    price: "$175",
    category: "Shoes",
    img: "https://images.unsplash.com/photo-1620199546561-c68a0d3e3bae?auto=format&fit=crop&w=800&q=60",
  },

  // ---------------- T-SHIRT (6) ----------------
  {
    name: "Casual T-Shirt",
    price: "$79",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Printed T-Shirt",
    price: "$99",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Oversized Tee",
    price: "$89",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Graphic Tee",
    price: "$109",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "V-Neck T-Shirt",
    price: "$85",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=60",
  },
  {
    name: "Slim Fit Tee",
    price: "$95",
    category: "T-Shirt",
    img: "https://images.unsplash.com/photo-1523380701789-7b3f1c4a2b44?auto=format&fit=crop&w=800&q=60",
  },
];


const categories = ["Shorts", "Hat", "Jackets", "Shoes", "T-Shirt"];


const Trending = () => {
  const [selected, setSelected] = useState("Shorts");

  const filteredProducts = products.filter(
    (item) => item.category === selected
  );

  return (
    <div className="w-full px-4 sm:px-6 pt-0 pb-6">

      <h2 className="text-2xl font-semibold">Trending</h2>

      {/* Categories */}
      <div className="flex space-x-3 mt-4 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-sm border transition
              ${
                selected === cat
                  ? "bg-black text-white"
                  : "bg-white text-gray-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {filteredProducts.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-lg transition relative"
          >
            {/* Heart button */}
            <button className="absolute right-3 top-3 bg-white p-2 rounded-full shadow">
              <FiHeart className="text-gray-600 text-lg" />
            </button>

            {/* Product image */}
            <img
              src={item.img}
              alt={item.name}
              className="rounded-2xl w-full h-48 sm:h-52 object-cover"
            />

            {/* Product info */}
            <h3 className="mt-4 text-lg font-medium">{item.name}</h3>
            <p className="text-gray-700 text-sm">{item.price}</p>
          </div>
        ))}
      </div>
      <hr className="mt-10 border-t border-gray-300 w-full" />
    </div>
  );
};

export default Trending;
