import React from "react";
import "../App.css";

export default function TarjetasPostres({ addToCart }) {
  const postres = [
    {
      id: "t1",
      titulo: "Pastel de Zanahoria",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Un clásico pastel con zanahoria rallada...",
      precio: 120,
    },
    {
      id: "t2",
      titulo: "Cheesecake de Frutos Rojos",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Una base crujiente, un relleno cremoso...",
      precio: 150,
    },
    {
      id: "t3",
      titulo: "Brownie de Chocolate",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Un postre clásico, intenso y húmedo...",
      precio: 90,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#fff5ec] to-[#ffe9d6]">
      <h2 className="text-4xl font-bold text-center text-[#8b4513] mb-16 drop-shadow-sm">
        PARA DISFRUTAR EN FAMILIA
      </h2>

      <div className="grid grid-cols-3 justify-items-center gap-x-20 px-10">
        {postres.map((postre) => (
          <div key={postre.id} className="bg-white w-[400px] border-4 border-[#e0c4a8] rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-7 flex flex-col items-center text-center">
            <h3 className="text-2xl font-semibold text-[#7b3f00] mb-4 drop-shadow-sm">{postre.titulo}</h3>

            <img src={postre.imagen} alt={postre.titulo} className="w-full h-64 object-cover rounded-2xl mb-5 shadow-md" />

            <p className="text-gray-700 mb-6 px-2 leading-relaxed">{postre.descripcion}</p>

            <p className="text-[#8b4513] font-semibold mb-4 text-lg">${postre.precio}</p>

            <button
              onClick={() => addToCart && addToCart(postre)}
              className="bg-[#c97b35] hover:bg-[#b56925] text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              🛒 Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      {/* aquí puedes dejar el resto de tu layout sin cambios */}
    </section>
  );
}
