document.addEventListener("DOMContentLoaded", function () {
  // Variables almacenadas

  const productosCestaContainer = document.getElementById("cesta-items");
  const mensajeCestaVacia = document.getElementById("cesta-vacia-message");
  const precioTotaldelItem = document.getElementById("precio-total");
  const botonDeConfirmar = document.getElementById("confirmar-btn");
  const botonAgregarItem = document.getElementById("añadir-item-btn");

  let cestaItems = [];
  let precioTotal = 0;

  // Función para verificar si hay items en localStorage

  const cestaAlmacenada = localStorage.getItem("cestaItem");
  if (cestaAlmacenada) {
    cestaItems = JSON.parse(cestaAlmacenada);
    renderizarItemsCesta();
    actualizarTotal();
  }

  // EVENT LISTENERS

  productosCestaContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("menos-btn")) {
      disminuirCantidad(e);
    } else if (e.target.classList.contains("mas-btn")) {
      aumentarCantidad(e);
    } else if (e.target.classList.contains("eliminar-btn")) {
      eliminarItem(e);
    }
  });

  botonAgregarItem.addEventListener("click", agregarItemCesta);
  botonDeConfirmar.addEventListener("click", comprobacion);

  // FUNCIONES

  // Agregar productos

  function agregarItemCesta() {
    const nombreItem = document.getElementById("nombre-item").value.trim();
    const precioItemInput = document.getElementById("precio-item").value.trim();
    const precioItem = parseFloat(document.getElementById("precio-item").value);

    if (
      !nombreItem ||
      isNaN(precioItem) ||
      precioItem <= 0 ||
      precioItemInput === ""
    ) {
      alert(
        "Por favor, introduce un nombre y un precio válido para el producto"
      );
      return;
    }

    const newItem = {
      id: Date.now(),
      nombre: nombreItem,
      precio: precioItem,
      cantidad: 1,
    };

    cestaItems.push(newItem);
    guardarCesta();
    renderizarItemsCesta();
    actualizarTotal();

    document.getElementById("nombre-item").value = "";
    document.getElementById("precio-item").value = "";
  }

  // Renderizar productos

  function renderizarItemsCesta() {
    if (cestaItems.length === 0) {
      productosCestaContainer.innerHTML = "";
      mensajeCestaVacia.style.display = "block";
      return;
    }

    let html = "";

    cestaItems.forEach((item) => {
      html += `
    <div class="cesta-items" data-id="${item.id}">
        <div class="item-details">
            <span class="item-title">${item.nombre}</span>
        </div>
        <div class="precio-item">${item.precio.toFixed(2)} €</div>
        <div class="cantidad-control">
            <button class="cantidad-btn menos-btn">-</button>
            <span class="cantidad">${item.cantidad}</span>
            <button class="cantidad-btn mas-btn">+</button>
        </div>
        <div class="item-subtotal">${(item.precio * item.cantidad).toFixed(
          2
        )} €</div>
        <button class="eliminar-btn">Eliminar</button>
    </div>
`;
    });

    productosCestaContainer.innerHTML = html;
  }

  // Disminuir la cantidad del producto

  function disminuirCantidad(e) {
    const itemId = parseInt(e.target.closest(".cesta-items").dataset.id);
    const item = cestaItems.find((item) => item.id === itemId);

    if (item.cantidad > 1) {
      item.cantidad--;
      guardarCesta();
      renderizarItemsCesta();
      actualizarTotal();
    } else {
      eliminarItem(e);
    }
  }

  // Aumentar la cantidad del producto

  function aumentarCantidad(e) {
    const itemId = parseInt(e.target.closest(".cesta-items").dataset.id);
    const item = cestaItems.find((item) => item.id === itemId);

    item.cantidad++;

    guardarCesta();
    renderizarItemsCesta();
    actualizarTotal();
  }

  // Eliminar producto

  function eliminarItem(e) {
    const itemId = parseInt(e.target.closest(".cesta-items").dataset.id);
    cestaItems = cestaItems.filter((item) => item.id !== itemId);

    guardarCesta();
    renderizarItemsCesta();
    actualizarTotal();
  }

  // Actualizar la cantidad y precio total del producto

  function actualizarTotal() {
    precioTotal = cestaItems.reduce(
      (sum, item) => sum + item.precio * item.cantidad,
      0
    );
    precioTotaldelItem.textContent = `Total: ${precioTotal.toFixed(2)} €`;
  }

  // Guardar los productos

  function guardarCesta() {
    localStorage.setItem("cestaItem", JSON.stringify(cestaItems));
  }

  // Comprobación de la compra de los productos

  function comprobacion() {
    if (cestaItems.length === 0) {
      alert("Tu cesta está vacía");
      return;
    }

    const confirmation = confirm(
      `¿Deseas finalizar la compra por ${precioTotal.toFixed(2)} €?`
    );

    if (confirmation) {
      alert("¡Gracias por tu compra!");
      cestaItems = [];
      guardarCesta();
      renderizarItemsCesta();
      actualizarTotal();
    }
  }
});
