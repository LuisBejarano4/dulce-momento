import React from "react";

export default function TarjetasSnacks({ addToCart }) {
  const snacks = [
    {
      id: "s1",
      titulo: "Galletas de Avena",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Crujientes, saludables y con un toque de miel artesanal.",
      precio: 60,
    },
    {
      id: "s2",
      titulo: "Cupcake de Fresa",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Esponjoso pastelito con crema y trozos de fresa natural.",
      precio: 75,
    },
    {
      id: "s3",
      titulo: "Brownie Clásico",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Intenso sabor a cacao, textura suave y bordes crujientes.",
      precio: 90,
    },
    {
      id: "s4",
      titulo: "Cheesecake de Zarzamora",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Cremoso y suave, con topping de zarzamora fresca.",
      precio: 120,
    },
    {
      id: "s5",
      titulo: "Mini Donas Glaseadas",
      imagen: "/images/PastelChoco.jpg",
      descripcion: "Pequeñas, dulces y perfectas para acompañar el café.",
      precio: 50,
    },
  ];

  return (
    <section className="py-20 bg-[#fff5ec]">
      <h2 className="text-4xl font-bold text-center text-[#8b4513] mb-12 drop-shadow-sm">
        🧁 SNACKS MEJOR VALORADOS
      </h2>

      <div className="flex justify-center flex-wrap gap-10 mb-20">
        {snacks.map((snack) => (
          <div
            key={snack.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all w-[220px] text-center"
          >
            <img
              src={snack.imagen}
              alt={snack.titulo}
              className="w-full h-[140px] object-cover rounded-xl"
            />
            <div className="p-4">
              <h4 className="font-semibold text-[#8b4513] text-sm mb-1">{snack.titulo}</h4>
              <p className="text-xs text-[#5c3d0c] mb-2 leading-snug">{snack.descripcion}</p>
              <p className="text-[#8b4513] font-bold mb-2">${snack.precio}</p>
              <button
                onClick={() => addToCart && addToCart(snack)}
                className="bg-[#c97b35] hover:bg-[#b56925] text-white text-xs px-4 py-2 rounded-full shadow-md hover:shadow-lg transition"
              >
                🛒 Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
