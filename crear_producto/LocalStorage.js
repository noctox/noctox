const INVENTARIO_SELECCIONADO_KEY = "inventarioSeleccionado";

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

function obtenerInventarioSeleccionado() {
  try {
    const inventario = JSON.parse(localStorage.getItem(INVENTARIO_SELECCIONADO_KEY));
    return inventario && typeof inventario === "object" ? inventario : null;
  } catch (error) {
    return null;
  }
}

function obtenerIconoClase(icono) {
  const iconos = {
    carro: "cart-shopping",
    casa: "house",
    caja: "box",
    maletin: "briefcase",
    etiqueta: "tag",
  };

  return iconos[icono] || "cube";
}

function actualizarPanelInventario() {
  const inventario = obtenerInventarioSeleccionado();
  const nombre = inventario?.nombre || "Inventario de tecnologia";
  const color = obtenerColorHex(inventario?.color);
  const iconoClase = obtenerIconoClase(inventario?.icono);

  const titulo = document.querySelector(".div_izquierdo .nombre_inventario p");
  const iconoPrincipal = document.querySelector(".div_izquierdo .icono_nombre_inventario");
  const iconoPrincipalInterno = iconoPrincipal?.querySelector("i");
  const iconoResumen = document.querySelector(".div_izquierdo .icono_casa");
  const iconoProductos = document.querySelector(".div_izquierdo .icono_caja_productos");
  const iconoBasura = document.querySelector(".div_izquierdo .icono_basura");
  const iconoRegresar = document.querySelector(".div_izquierdo .icono_regresar");

  if (titulo) {
    titulo.textContent = nombre;
  }

  if (iconoPrincipalInterno) {
    iconoPrincipalInterno.className = `fa-solid fa-${iconoClase}`;
    iconoPrincipalInterno.style.color = "black";
  }

  [iconoPrincipal, iconoResumen, iconoProductos, iconoBasura, iconoRegresar].forEach((elemento) => {
    if (elemento) {
      elemento.style.backgroundColor = color;
      elemento.style.borderColor = color;
    }
  });
}

window.actualizarPanelInventario = actualizarPanelInventario;
window.obtenerInventarioSeleccionado = obtenerInventarioSeleccionado;

document.addEventListener("DOMContentLoaded", actualizarPanelInventario);
