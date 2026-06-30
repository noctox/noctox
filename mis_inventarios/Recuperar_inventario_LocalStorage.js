// Recuperamos inventarios guardados en LocalStorage
let inventarios = JSON.parse(localStorage.getItem("inventarios")) || [];

function obtenerColorHex(color) {
  const colores = {
    amarillo: '#e4e130',
    azul: "#007bff",
    morado: "#6f42c1",
    rosado: "#e83e8c",
    naranja: "#fd7e14",
    verde: "#20c997",
    gris_oscuro: "#343a40",
  };

  return colores[color] || "#A2A79D";
}

function obtenerIconoClase(icono) {
  const iconos = {
    carro: "cart-shopping",
    casa: "house",
    caja: "box",
    maletin: "briefcase",
    etiqueta: "tag",
  };

  return iconos[icono] || "box";
}

function seleccionarInventario(inventario) {
  localStorage.setItem("inventarioSeleccionado", JSON.stringify(inventario));
  window.location.href = "../crear_producto/agregar_producto.html";
}

// Función para mostrar las cards en "Mis Inventarios"
function mostrarInventarios() {
  const contenedor = document.getElementById("mis_inventarios");

  if (!contenedor) return;

  // Limpiamos el contenedor antes de agregar (evita duplicados)
  contenedor.innerHTML = "";

  // Recorremos cada inventario guardado
  inventarios.forEach((inv) => {
    // Creamos el div.card
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.cursor = "pointer";
    card.addEventListener("click", () => seleccionarInventario(inv));

    // Insertamos el contenido con la misma estructura
    card.innerHTML = `
      <div class="info">
        <h3>Vista previa</h3>
      </div>

      <div class="icono_previo" style="background-color:${obtenerColorHex(inv.color)}">
        <i class="fa-solid fa-${obtenerIconoClase(inv.icono)}"></i>
      </div>

      <div class="nombre_inventario">
        <p>Nombre del inventario</p>
      </div>
      <div class="titulo_nombre">
        <p id="texto_previo">${inv.nombre}</p>
      </div>

      <div class="nombre_categoria">
        <i class="fa-solid fa-folder-open"></i>
        <p id="categoria_previa">${inv.categoria}</p>
      </div>

      <div class="fecha_creacion">
        <p>Fecha de creación</p>
        <p id="fecha_previa">${inv.fecha}</p>
      </div>
    `;

    // Agregamos la card al contenedor
    contenedor.appendChild(card);
  });
}

// Llamamos a la función al cargar la página
mostrarInventarios();
