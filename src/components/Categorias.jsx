import React from "react";

export default function Categorias() {
  const categorias = [
    "Pasteles",
    "Cupcakes",
    "Galletas",
    "Cheesecakes",
    "Brownies",
    "Donas",
    "Tartas",
    "Snacks",
    "Helados",
    "Bebidas",
  ];

  return (
    <section className="py-16 bg-[#fffaf3] text-center">
      <h3 className="text-3xl font-bold text-[#8b4513] mb-8">🍰 CATEGORÍAS</h3>
      <div className="flex justify-center flex-wrap gap-4">
        {categorias.map((cat, index) => (
          <button
            key={index}
            className="bg-[#fddc8f] text-[#4b2e05] font-semibold px-5 py-2 rounded-full shadow hover:bg-[#f7cf69] transition"
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
