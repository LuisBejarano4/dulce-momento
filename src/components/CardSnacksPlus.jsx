import React from "react";
import "../App.css";

function CardSnacksPlus({ products = [], addToCart }) {
  return (
    <div className="cardsnacksplus-container">
      {products.map((p) => (
        <div key={p.id ?? p.titulo} className="card-item">
          <img src={p.imagen ?? p.image ?? p.imageUrl ?? "/images/PastelChoco.jpg"} alt={p.titulo ?? p.name} />

          <div className="card-content text-center">
            <h3>{p.titulo ?? p.name}</h3>
            <p>{p.descripcion ?? p.details}</p>
            <p>{p.tipo ?? p.type}</p>
            <p>${p.precio ?? p.price} • {p.cantidad ?? p.quantity}</p>
            <div className="flex justify-center w-full mt-2">
              <button
                onClick={() => addToCart && addToCart(p)}
                className="card-button"
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardSnacksPlus;
