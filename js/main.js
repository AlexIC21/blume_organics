const listaProductos = document.getElementById("lista-productos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filter-btn");
const mensajeVacio = document.getElementById("mensaje-vacio");

let categoriaActiva = "Todos";
let terminoBusqueda = "";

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

function obtenerProductosFiltrados() {
  return productos.filter((producto) => {
    const coincideCategoria = categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
    const coincideBusqueda = !terminoBusqueda || producto.nombre.toLowerCase().includes(terminoBusqueda);
    return coincideCategoria && coincideBusqueda;
  });
}

function renderizarProductos() {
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
