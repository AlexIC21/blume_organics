const detalleProducto = document.getElementById("detalle-producto");
const btnVolver = document.getElementById("btn-volver-atras");
const parametros = new URLSearchParams(window.location.search);
const idProducto = Number(parametros.get("id"));
const producto = productos.find((item) => item.id === idProducto);
const numeroWhatsApp = "59169586493";

if (btnVolver) {
  btnVolver.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "index.html#productos";
    }
  });
}

function formatoPrecio(precio) {
  return `Bs ${precio}`;
}

function crearMensajeWhatsApp(nombre, cantidad) {
  return encodeURIComponent(`Hola, quiero comprar el producto ${nombre}. Cantidad: ${cantidad}. ¿Está disponible?`);
}

function actualizarCompra(productoActual) {
  const cantidadInput = document.getElementById("cantidad");
  const comprarBtn = document.getElementById("comprar-ahora");
  const cantidad = Number(cantidadInput.value);
  comprarBtn.href = `https://wa.me/${numeroWhatsApp}?text=${crearMensajeWhatsApp(productoActual.nombre, cantidad)}`;
}

if (!producto) {
  document.title = "Producto no encontrado | BLUME";
  detalleProducto.innerHTML = `
    <div class="not-found">
      <h1>Producto no encontrado</h1>
      <p>No encontramos el producto que buscas en el catálogo de BLUME.</p>
      <a class="btn btn-primary" href="index.html#productos">Volver a productos</a>
    </div>
  `;
} else {
  const agotado = producto.stock === 0;

  document.title = `${producto.nombre} | BLUME`;
  detalleProducto.innerHTML = `
    <div class="detail-media">
      <img src="${producto.imagen}" alt="${producto.nombre}" class="detail-image">
    </div>

    <div class="detail-info">
      <p class="product-category">${producto.categoria}</p>
      <h1>${producto.nombre}</h1>
      <p class="detail-presentation">${producto.presentacion}</p>
      <p class="detail-price">${formatoPrecio(producto.precio)}</p>
      <p class="detail-stock ${agotado ? "is-out" : ""}">${agotado ? "Agotado" : `Stock disponible: ${producto.stock}`}</p>

      <div class="detail-block">
        <h2>Descripción</h2>
        <p>${producto.descripcion}</p>
      </div>

      <div class="detail-block">
        <h2>Beneficios</h2>
        <p>${producto.beneficios}</p>
      </div>

      <div class="quantity-control" aria-label="Selector de cantidad">
        <button type="button" id="restar" aria-label="Disminuir cantidad">-</button>
        <input id="cantidad" type="number" min="1" max="${producto.stock}" value="${agotado ? 0 : 1}" ${agotado ? "disabled" : ""}>
        <button type="button" id="sumar" aria-label="Aumentar cantidad">+</button>
      </div>

      <div class="detail-actions">
        <a class="btn btn-primary ${agotado ? "disabled" : ""}" id="comprar-ahora" href="#" target="_blank" rel="noopener" aria-disabled="${agotado}">Comprar ahora</a>
        <a class="btn btn-secondary" href="index.html#productos">Volver a productos</a>
      </div>
    </div>
  `;

  if (!agotado) {
    const restarBtn = document.getElementById("restar");
    const sumarBtn = document.getElementById("sumar");
    const cantidadInput = document.getElementById("cantidad");

    function establecerCantidad(valor) {
      const cantidad = Math.min(Math.max(Number(valor) || 1, 1), producto.stock);
      cantidadInput.value = cantidad;
      actualizarCompra(producto);
    }

    restarBtn.addEventListener("click", () => establecerCantidad(Number(cantidadInput.value) - 1));
    sumarBtn.addEventListener("click", () => establecerCantidad(Number(cantidadInput.value) + 1));
    cantidadInput.addEventListener("input", () => establecerCantidad(cantidadInput.value));

    actualizarCompra(producto);
  }
}
