const listaProductos = document.getElementById("lista-productos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filter-btn");
const mensajeVacio = document.getElementById("mensaje-vacio");

let categoriaActiva = "Todos";
let terminoBusqueda = "";
const promoWhatsAppUrl = "https://wa.me/59169586493?text=Hola,%20me%20interesa%20la%20promoci%C3%B3n%20del%20D%C3%ADa%20de%20la%20Madre:%20las%203%20cremas%20por%20Bs%20100.%20%C2%BFEst%C3%A1%20disponible?";

function formatoPrecio(precio) {
  return `Bs ${precio}`;
}

function textoStock(stock) {
  return stock > 0 ? `Stock disponible: ${stock}` : "Agotado";
}

function crearTarjetaProducto(producto) {
  const agotado = producto.stock === 0;

  return `
    <article class="product-card">
      <a class="product-image-wrap" href="producto.html?id=${producto.id}" aria-label="Ver ${producto.nombre}">
        <img src="${producto.imagen}" alt="${producto.nombre}" class="product-image">
      </a>
      <div class="product-card-body">
        <p class="product-category">${producto.categoria}</p>
        <h3>${producto.nombre}</h3>
        <p class="product-presentation">${producto.presentacion}</p>
        <div class="product-meta">
          <strong>${formatoPrecio(producto.precio)}</strong>
          <span class="${agotado ? "is-out" : ""}">${textoStock(producto.stock)}</span>
        </div>
        <a class="btn btn-card" href="producto.html?id=${producto.id}">Ver producto</a>
      </div>
    </article>
  `;
}

function crearTarjetaPromo() {
  return `
    <article class="product-card promo-card">
      <a class="product-image-wrap" href="${promoWhatsAppUrl}" target="_blank" rel="noopener" aria-label="Comprar promoción 3 cremas por Bs 100">
        <img src="assets/img/promos/dia-madre.jpeg" alt="Promoción Día de la Madre: 3 cremas por Bs 100" class="product-image">
      </a>
      <div class="product-card-body">
        <p class="product-category">Promos</p>
        <h3>Especial Día de la Madre</h3>
        <p class="product-presentation">Jazmín, Manzanilla y Rosas</p>
        <div class="product-meta">
          <strong>Bs 100</strong>
          <span>3 cremas en promoción</span>
        </div>
        <a class="btn btn-card" href="${promoWhatsAppUrl}" target="_blank" rel="noopener">Comprar promoción</a>
      </div>
    </article>
  `;
}

function obtenerProductosFiltrados() {
  return productos.filter((producto) => {
    const coincideCategoria = categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
    const coincideBusqueda = !terminoBusqueda || producto.nombre.toLowerCase().includes(terminoBusqueda);
    return coincideCategoria && coincideBusqueda;
  });
}

function renderizarProductos() {
  if (categoriaActiva === "Promos") {
    listaProductos.innerHTML = crearTarjetaPromo();
    mensajeVacio.hidden = true;
    return;
  }

  const productosFiltrados = obtenerProductosFiltrados();
  listaProductos.innerHTML = productosFiltrados.map(crearTarjetaProducto).join("");
  mensajeVacio.hidden = productosFiltrados.length > 0;
}

buscador.addEventListener("input", (event) => {
  terminoBusqueda = event.target.value.trim().toLowerCase();
  renderizarProductos();
});

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((item) => item.classList.remove("active"));
    boton.classList.add("active");
    categoriaActiva = boton.dataset.categoria;
    terminoBusqueda = "";
    buscador.value = "";
    renderizarProductos();
  });
});

renderizarProductos();

const promoModal = document.getElementById("promo-dia-madre");
const promoCloseButtons = document.querySelectorAll("[data-promo-close]");
const promoSessionKey = "blumePromoDiaMadreCerrada";

function cerrarPromo() {
  if (!promoModal) return;
  promoModal.classList.remove("is-visible");
  promoModal.setAttribute("aria-hidden", "true");
  promoModal.hidden = true;
  document.body.classList.remove("promo-open");
  sessionStorage.setItem(promoSessionKey, "true");
}

function abrirPromo() {
  if (!promoModal || sessionStorage.getItem(promoSessionKey) === "true") return;
  promoModal.hidden = false;
  promoModal.classList.add("is-visible");
  promoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("promo-open");
}

promoCloseButtons.forEach((boton) => {
  boton.addEventListener("click", cerrarPromo);
});

abrirPromo();
