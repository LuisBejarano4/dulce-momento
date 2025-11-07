import React from "react";

export default function TextoImagen() {
  return (
    <section className="max-w-6xl mx-auto mt-24 flex flex-col md:flex-row items-center justify-between gap-12 px-10 bg-[#fff5ec] py-16 rounded-3xl shadow-inner">
      <div className="w-full md:w-1/2 text-left">
        <h3 className="text-3xl font-bold text-[#8b4513] mb-4">
          Endulza tus días con nuestros postres artesanales 🍮
        </h3>
        <p className="text-gray-700 leading-relaxed text-lg">
          Cada creación es hecha con amor, ingredientes de calidad y un toque casero que
          hace de cada bocado una experiencia única. Descubre nuestras categorías y
          encuentra tu favorito.
        </p>
      </div>
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="/images/PastelChoco.jpg"
          alt="Postres artesanales"
          className="rounded-3xl shadow-2xl w-[400px] object-cover"
        />
      </div>
    </section>
  );
}
