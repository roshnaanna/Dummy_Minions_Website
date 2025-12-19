import React from "react";
import bab from "../assets/bab.jpeg";
import beb from "../assets/beb.jpeg";
import bob from "../assets/bob.jpeg";

function Products() {
  const items = [
    { name: "BAB", desc: "Minion 1", img: bab },
    { name: "BEB", desc: "Minion 2", img: beb },
    { name: "BOB", desc: "Minion 3", img: bob },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" id="products">
      <h2 className="text-3xl font-bold mb-8">Bestsellers</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <div key={index} className="border rounded-lg overflow-hidden transform transition duration-300 hover:scale-105">
            <img src={item.img} alt={item.name} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{item.desc}</p>
              <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-red-700">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center text-2xl font-semibold border border-gray-300 px-6 py-2 rounded-lg hover:bg-yellow-100 transform transition duration-300 hover:scale-105">
        <a href="#">All Products</a>
      </div>
    </section>
  );
}

export default Products;