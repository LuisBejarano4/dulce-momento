import React, { useState } from "react";
import "./App.css";
import CardSnacksPlus from "./components/CardSnacksPlus";
import TarjetasPostres from "./components/TarjetasPostres";

function App() {
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [contactoModal, setContactoModal] = useState(false); // Para contacto

  const addToCart = (producto) => {
    const item = produtoWithId(producto);
    setCarrito((prev) => [...prev, item]);
    setCarritoAbierto(true);
  };

  const removeFromCart = (index) => {
    setCarrito((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCarrito([]);

  const produtoWithId = (p) => {
    return {
      id: p.id ?? `${p.titulo ?? p.nombre}-${Date.now()}-${Math.floor(Math.random()*1000)}`,
      titulo: p.titulo ?? p.nombre ?? "Producto",
      precio: p.precio ?? p.price ?? 0,
      imagen: p.imagen ?? p.image ?? "/images/PastelChoco.jpg",
      descripcion: p.descripcion ?? p.details ?? "",
      raw: p,
    };
  };

  const allProducts = {
    snacks: [
      { id: 1, titulo: "Pastel de Chocolate", descripcion: "Delicioso coronado con galletas de Oreo", precio: 500, cantidad: "15 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 2, titulo: "Cupcakes", descripcion: "Mini pasteles decorados con betún", precio: 250, cantidad: "6 pz", tipo: "Repostería", imagen: "/images/PastelChoco.jpg" },
      { id: 3, titulo: "Galletas", descripcion: "Crujientes y dulces", precio: 150, cantidad: "10 pz", tipo: "Repostería", imagen: "/images/PastelChoco.jpg" },
      { id: 4, titulo: "Pastel de Fresa", descripcion: "Decorado con crema y frutas frescas", precio: 450, cantidad: "10 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 5, titulo: "Pastel de Vainilla", descripcion: "Relleno de crema pastelera", precio: 400, cantidad: "12 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
    ],
    pasteles: [
      { id: 11, titulo: "Pastel Red Velvet", descripcion: "Clásico con betún de queso crema", precio: 550, cantidad: "10 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 12, titulo: "Pastel de Zanahoria", descripcion: "Con glaseado y nueces", precio: 500, cantidad: "12 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 13, titulo: "Pastel Tres Leches", descripcion: "Suave y húmedo, irresistible", precio: 600, cantidad: "8 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 14, titulo: "Pastel de Limón", descripcion: "Fresco y cítrico", precio: 450, cantidad: "10 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
      { id: 15, titulo: "Pastel de Chocolate Blanco", descripcion: "Relleno con crema y frutas", precio: 500, cantidad: "10 pz", tipo: "Pastel", imagen: "/images/PastelChoco.jpg" },
    ],
    otros: [
      { id: 6, titulo: "Brownies Caseros", descripcion: "Suaves, dulces y esponjosos", precio: 200, cantidad: "8 pz", tipo: "Postre", imagen: "/images/PastelChoco.jpg" },
      { id: 7, titulo: "Pan de Plátano", descripcion: "Con trozos naturales de plátano", precio: 180, cantidad: "1 pz", tipo: "Panadería", imagen: "/images/PastelChoco.jpg" },
      { id: 8, titulo: "Tiramisú", descripcion: "Clásico italiano con café y cacao", precio: 220, cantidad: "1 pz", tipo: "Repostería", imagen: "/images/PastelChoco.jpg" },
      { id: 9, titulo: "Flan Napolitano", descripcion: "Cremoso con toque de vainilla", precio: 120, cantidad: "1 pz", tipo: "Postre", imagen: "/images/PastelChoco.jpg" },
      { id: 10, titulo: "Gelatina de Yogurt", descripcion: "Suave y ligera", precio: 100, cantidad: "1 pz", tipo: "Postre", imagen: "/images/PastelChoco.jpg" },
    ],
  };

  const total = carrito.reduce((acc, it) => acc + (it.precio ?? 0), 0);

  return (
    <div className="font-sans bg-[#f8f4f0] text-gray-800">
      {/* HEADER */}
      <header className="relative bg-cover bg-center h-[450px]" style={{ backgroundImage: "url(/images/PostreHeader.jpg)" }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative flex justify-between items-center px-10 py-6">
          <h1 className="text-2xl font-semibold text-white drop-shadow-md">Dulce Momento</h1>
          <div className="flex gap-3">
            {["Inicio", "Productos", "Recetas", "Contacto", "Realizar Pedido"].map((btn) => (
              <button key={btn} className="bg-white/80 hover:bg-white text-[#8b5e3c] font-medium px-4 py-2 rounded-2xl transition-all">{btn}</button>
            ))}
          </div>
        </div>
        <div className="relative text-center mt-16">
          <h2 className="text-5xl font-bold text-[#f8f4f0] drop-shadow-lg mb-6">Dulce Momento</h2>
          <input type="text" placeholder="Buscar productos..." className="w-2/3 max-w-lg px-4 py-2 rounded-xl border border-gray-200 shadow-md focus:outline-none"/>
        </div>
      </header>

      {/* Secciones */}
      <section className="py-12 px-10">
        <h2 className="text-3xl font-bold text-[#8b5e3c] mb-2">Snacks Mejor Valorados</h2>
        <p className="text-gray-600 mb-6">Los favoritos por nuestros clientes</p>
        <CardSnacksPlus products={allProducts.snacks} addToCart={addToCart} />
      </section>

      <section className="py-12 px-10">
        <h2 className="text-3xl font-bold text-[#8b5e3c] mb-2">Pasteles Mejor Valorados</h2>
        <p className="text-gray-600 mb-6">Nuestros pasteles favoritos por los clientes</p>
        <CardSnacksPlus products={allProducts.pasteles} addToCart={addToCart} />
      </section>

      {/* CATEGORÍAS + TEXTO E IMAGEN */}
      <section className="py-20 bg-[#fff5ec] text-center">
        <h3 className="text-3xl font-bold text-[#8b4513] mb-8">🍰 CATEGORÍAS</h3>
        <div className="flex justify-center flex-wrap gap-4 mb-16">
          {["Pasteles","Cupcakes","Galletas","Cheesecakes","Brownies","Donas","Tartas","Snacks","Helados","Bebidas"].map((cat,index)=>(
            <button key={index} className="bg-[#fddc8f] text-[#4b2e05] font-semibold px-6 py-3 rounded-full shadow hover:bg-[#f7cf69] transition">{cat}</button>
          ))}
        </div>

        <div className="max-w-6xl mx-auto mb-16 flex flex-row items-center justify-between gap-12 px-10" style={{ marginTop: "80px", paddingTop: "40px" }}>
          <div className="w-1/2 flex flex-col justify-center items-center text-left">
            <div className="max-w-md">
              <h3 className="text-3xl font-bold text-[#8b4513] mb-4 leading-tight text-center md:text-left">
                Endulza tus días con nuestros postres artesanales
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg mb-6 text-center md:text-left">
                Cada creación es hecha con amor, ingredientes de calidad y un toque casero
                que hace de cada bocado una experiencia única. Descubre nuestras categorías
                y encuentra tu favorito.
              </p>
              <div className="flex justify-center md:justify-start">
                <button
                  onClick={() => setModalAbierto(true)}
                  className="bg-[#c97b35] hover:bg-[#b56925] text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition w-fit"
                >
                  🍰 Conocer receta
                </button>
              </div>
            </div>
          </div>

          <div className="w-1/2 flex justify-center">
            <img src="/images/PastelChoco.jpg" alt="Postres artesanales" className="rounded-3xl shadow-2xl w-[420px] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-12 px-10">
        <CardSnacksPlus products={[...allProducts.otros,...allProducts.otros]} addToCart={addToCart} />
      </section>

      <TarjetasPostres addToCart={addToCart} />

      {/* FLOATING CAR BUTTON */}
      <div style={{position:"fixed",bottom:"30px",right:"30px",zIndex:9999,backgroundColor:"#8b4513",width:"70px",height:"70px",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 5px 15px rgba(0,0,0,0.3)",cursor:"pointer"}} onClick={()=>setCarritoAbierto(s=>!s)}>
        <img src="/images/carrito.png" alt="Carrito" style={{width:"35px",height:"35px",filter:"invert(1)"}} />
        {carrito.length>0 && <div style={{position:"absolute",top:"-6px",right:"-6px",background:"#ff4747",color:"white",minWidth:"20px",height:"20px",borderRadius:"999px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",padding:"0 6px",boxShadow:"0 2px 6px rgba(0,0,0,0.2)"}}>{carrito.length}</div>}
      </div>

      {/* CARRITO LATERAL */}
      {carritoAbierto && (
        <aside style={{position:"fixed",top:0,right:0,width:360,height:"100vh",backgroundColor:"#fffaf3",boxShadow:"-6px 0 20px rgba(0,0,0,0.2)",padding:20,zIndex:9998,overflowY:"auto"}}>
          <button onClick={()=>setCarritoAbierto(false)} style={{position:"absolute",top:12,right:12,background:"transparent",border:"none",fontSize:20,cursor:"pointer"}}>✕</button>
          <h3 className="text-2xl font-bold text-[#8b4513] mt-6">🛍️ Tu carrito</h3>
          {carrito.length===0 ? <p className="text-gray-700 mt-4">Tu carrito está vacío.</p> : (
            <div style={{marginTop:12}}>
              {carrito.map((it,i)=>(
                <div key={it.id+"-"+i} className="flex items-center justify-between bg-white rounded-xl shadow-md p-3 mb-3">
                  <img src={it.imagen} alt={it.titulo} style={{width:56,height:56,objectFit:"cover",borderRadius:8}}/>
                  <div style={{flex:1,paddingLeft:12}}>
                    <div style={{fontWeight:700,color:"#8b4513"}}>{it.titulo}</div>
                    <div style={{fontSize:12,color:"#666"}}>${it.precio}</div>
                  </div>
                  <button onClick={()=>removeFromCart(i)} style={{border:"none",background:"transparent",color:"#c53939",fontSize:18,cursor:"pointer"}}>✕</button>
                </div>
              ))}
              <hr style={{borderColor:"#e8d6c6",margin:"12px 0"}}/>
              <div style={{textAlign:"right",fontWeight:700,color:"#8b4513"}}>Total: ${total}</div>
              <div style={{display:"flex",gap:8,marginTop:12}}>
                <button className="card-button" style={{flex:1}}>Finalizar compra</button>
                <button onClick={clearCart} className="card-button" style={{background:"#e07b4a",flex:1}}>Vaciar</button>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* MODAL DE RECETA */}
      {modalAbierto && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "20px",
              maxWidth: "900px",
              width: "100%",
              padding: "30px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
          >
            {/* Botón de cerrar */}
            <button
              onClick={() => setModalAbierto(false)}
              style={{
                position: "absolute",
                top: 15,
                right: 15,
                background: "transparent",
                border: "none",
                fontSize: 25,
                cursor: "pointer",
              }}       
            >
              ✕
            </button>
            {/* Sección superior: Imagen y detalles principales */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {/* Imagen del producto */}
              <img
                src="/images/PastelChoco.jpg"
                alt="Pastel de Chocolate"
                style={{ width: "250px", height: "250px", borderRadius: "15px", objectFit: "cover" }}
              />
              {/* Información del producto */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <p style={{ fontSize: "14px", color: "#8b4513" }}>Chef: Alondra Garcia</p>
                <h2 style={{ fontSize: "28px", color: "#8b4513", margin: 0 }}>Pastel de Chocolate</h2>
                <p style={{ color: "#555" }}>
                  Delicioso pastel coronado con galletas de Oreo y cobertura de chocolate.
                </p>
                {/* Estrellas y botón PDF */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ color: "#fbc02d", fontSize: "20px" }}>
                    ★★★★☆
                  </div>
                  <button
                    style={{
                      marginLeft: "auto",
                      backgroundColor: "#8b4513",
                      color: "white",
                      border: "none",
                      borderRadius: "10px",
                      padding: "5px 15px",
                      cursor: "pointer",
                    }}
                  >
                    Descargar PDF
                  </button>
                </div>
              </div>
            </div>
            {/* Sección intermedia: Información adicional */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, display: "flex", gap: "15px", flexWrap: "wrap" }}>
                <div><strong>Dificultad:</strong> Media</div>
                <div><strong>Duración:</strong> 45 min</div>
                <div><strong>Categoría:</strong> Pastel</div>
                <div><strong>Temporada:</strong> Todo el año</div>
                <div><strong>Rendimiento:</strong> 12 porciones</div>
                <div><strong>Método de cocción:</strong> Horno</div>
              </div>
            </div>
            {/* Sección inferior: Pasos e ingredientes */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {/* Pasos de la receta */}
              <div style={{ flex: 2 }}>
                <h3 style={{ fontSize: "20px", color: "#8b4513" }}>Pasos:</h3>
                <ol style={{ paddingLeft: "20px", color: "#555", lineHeight: "1.6" }}>
                  <li>Precalentar el horno a 180°C.</li>
                  <li>Derretir el chocolate con la mantequilla.</li>
                  <li>Batir los huevos con el azúcar e incorporar la mezcla de chocolate.</li>
                  <li>Agregar la harina poco a poco y mezclar bien.</li>
                  <li>Verter en un molde engrasado y hornear por 25 minutos.</li>
                  <li>Dejar enfriar y decorar con galletas Oreo.</li>
                </ol>
              </div>
              {/* Ingredientes */}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "20px", color: "#8b4513" }}>Ingredientes:</h3>
                <ul style={{ paddingLeft: "20px", color: "#555", lineHeight: "1.6" }}>
                  <li>200 g de chocolate</li>
                  <li>150 g de mantequilla</li>
                  <li>200 g de azúcar</li>
                  <li>4 huevos</li>
                  <li>100 g de harina</li>
                  <li>Galletas Oreo para decorar</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CONTACTO */}
      {contactoModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "20px",
              maxWidth: "600px",
              width: "100%",
              padding: "30px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
          >
            <button
              onClick={() => setContactoModal(false)}
              style={{
                position: "absolute",
                top: 15,
                right: 15,
                background: "transparent",
                border: "none",
                fontSize: 25,
                cursor: "pointer",
              }}
            >
              ✕
            </button>
            <h2 style={{ fontSize: "28px", color: "#8b4513", margin: 0 }}>Contáctanos</h2>
            <p style={{ color: "#555", fontSize: "16px" }}>
              📧 Email: contacto@dulcemomento.com<br/>
              📞 Teléfono: +52 123 456 7890<br/>
              📍 Dirección: Guaymas, Col. Centro. Av. 10<br/>
              Horario de atención: Lunes a Viernes, 9:00 - 18:00
            </p>
            <p style={{ color: "#555", fontSize: "16px" }}>
              Puedes enviarnos tus dudas, pedidos especiales o sugerencias a través del correo electrónico o nuestro número de contacto.
            </p>
          </div>
        </div>
      )}

      {/* --- SECCIÓN DE PRODUCTOS PEQUEÑOS ANTES DEL FOOTER --- */}
      <section className="py-12 px-10 bg-[#fff5ec]">
        <h2 className="text-3xl font-bold text-[#8b4513] mb-6 text-center">
          ¡Porque cada celebración merece un toque especial!
        </h2>
        <div className="flex justify-center gap-4 flex-nowrap overflow-x-auto px-4">
          {[
            { id: 101, titulo: "Mini Cupcake", descripcion: "Delicioso mini pastelito de vainilla", imagen: "/images/PastelChoco.jpg", precio: 120 },
            { id: 102, titulo: "Brownie de Chocolate", descripcion: "Suave y dulce", imagen: "/images/PastelChoco.jpg", precio: 150 },
            { id: 103, titulo: "Galleta de Avena", descripcion: "Crujiente y natural", imagen: "/images/PastelChoco.jpg", precio: 80 },
            { id: 104, titulo: "Tarta de Limón", descripcion: "Fresca y cítrica", imagen: "/images/PastelChoco.jpg", precio: 200 },
            { id: 105, titulo: "Cheesecake Frutal", descripcion: "Cremosa y frutal", imagen: "/images/PastelChoco.jpg", precio: 220 },
          ].map((producto) => (
            <div
              key={producto.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col items-center w-[200px] flex-shrink-0"
            >
              <img
                src={producto.imagen}
                alt={producto.titulo}
                className="w-[180px] h-[150px] object-cover rounded-t-xl"
              />
              <button
                onClick={() => addToCart(producto)}
                className="mt-2 mb-1 bg-[#c97b35] hover:bg-[#b56925] text-white px-4 py-2 rounded-2xl shadow-md transition w-[180px]"
              >
                Añadir al carrito
              </button>
              <div className="text-center px-2 pb-4">
                <h4 className="font-semibold">{producto.titulo}</h4>
                <p className="text-gray-600 text-sm">{producto.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer style={{backgroundColor:"#3e2723",color:"#fff",padding:"50px 20px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap"}}>
        <div style={{flex:"1",textAlign:"center"}}>
          <h2 style={{fontFamily:"'Chocolate Classical', cursive",fontSize:"40px",color:"#ffb74d",marginBottom:"10px"}}>Dulce Momento 🍫</h2>
          <p style={{fontSize:"16px",color:"#ffe0b2"}}>Endulzando tus días con los mejores postres artesanales.</p>
        </div>
        <div style={{flex:"1",minWidth:"200px"}}>
          <h3 style={{fontSize:"20px",color:"#ffcc80",marginBottom:"10px"}}>Conócenos</h3>
          {/* Botón de contacto */}
          <button
            onClick={() => setContactoModal(true)}
            className="mt-4 bg-[#c97b35] hover:bg-[#b56925] text-white px-4 py-2 rounded-2xl shadow-md transition"
          >
            Contacto
          </button>
        </div>
        <div style={{flex:"1",minWidth:"200px",textAlign:"right"}}>
          <h3 style={{fontSize:"20px",color:"#ffcc80",marginBottom:"10px"}}>Síguenos</h3>
          <div style={{display:"flex",justifyContent:"flex-end",gap:"15px"}}>
            <img src="/images/facebook.png" alt="Facebook" style={{width:"30px",filter:"invert(1)"}}/>
            <img src="/images/instagram.png" alt="Instagram" style={{width:"30px",filter:"invert(1)"}}/>
            <img src="/images/tiktok.png" alt="TikTok" style={{width:"30px",filter:"invert(1)"}}/>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
