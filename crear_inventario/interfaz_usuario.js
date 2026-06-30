function mostrarInput(select) {
  const input = document.getElementById("categoriaPersonalizada");

  if (!input) return;

  input.style.display = select?.value === "agregar_categoria" ? "block" : "none";
}

function obtenerColorHex(nombreColor) {
  const colores = {
    amarillo: '#e4e130',
    azul: '#007bff',
    morado: '#6f42c1',
    rosado: '#e83e8c',
    naranja: '#fd7e14',
    verde: '#20c997',
    gris_oscuro: '#343a40',
  };

  return colores[nombreColor] || '#A2A79D';
}

function actualizarVista() {
  const nombre = document.querySelector('#nombre_iventario')?.value || 'Nuevo Inventario';
  const categoriaSelect = document.querySelector('#categoria');
  const categoriaPersonalizada = document.querySelector('#categoriaPersonalizada')?.value;
  const categoriaOpciones = {
    electronica: 'Tienda',
    ropa: 'Almacén',
    alimentos: 'Hogar',
  };

  let categoria;

  if (categoriaSelect?.value === 'agregar_categoria') {
    categoria = categoriaPersonalizada || 'Nueva categoría';
  } else {
    categoria = categoriaOpciones[categoriaSelect?.value] || 'Nueva categoría';
  }

  let iconoSeleccionado;
  const iconoInput = document.querySelector('input[name="icono"]:checked');
  iconoSeleccionado = iconoInput?.value || 'caja';

  let colorSeleccionado;
  const colorInput = document.querySelector('input[name="color"]:checked');
  colorSeleccionado = colorInput?.value || 'gris';

  const iconoMap = {
    carro: 'cart-shopping',
    casa: 'house',
    caja: 'box',
    maletin: 'briefcase',
    etiqueta: 'tag',
  };

  const icono = iconoMap[iconoSeleccionado] || 'box';
  const textoPrevio = document.querySelector('#texto_previo');
  const categoriaPrevia = document.querySelector('#categoria_previa');
  const fechaPrevia = document.querySelector('#fecha_previa');
  const iconoPrevio = document.querySelector('#icono_previo');
  const vistaPrevia = document.querySelector('#vistaPrevia');

  if (textoPrevio) {
    textoPrevio.textContent = nombre;
  }

  if (categoriaPrevia) {
    categoriaPrevia.textContent = categoria;
  }

  if (fechaPrevia) {
    fechaPrevia.textContent = new Date().toLocaleDateString();
  }

  if (iconoPrevio) {
    iconoPrevio.innerHTML = `<i class="fa-solid fa-${icono}"></i>`;
  }

  const colorHex = obtenerColorHex(colorSeleccionado);

  if (iconoPrevio) {
    iconoPrevio.style.backgroundColor = colorHex;
  }

  actualizarColorTexto(colorHex);
}

function inicializarFormulario() {
  const form = document.querySelector('#formulario');
  const categoriaSelect = document.querySelector('#categoria');

  if (form) {
    form.addEventListener('input', actualizarVista);
  }

  if (categoriaSelect) {
    categoriaSelect.addEventListener('change', () => {
      mostrarInput(categoriaSelect);
      actualizarVista();
    });
    mostrarInput(categoriaSelect);
  }

  actualizarVista();
}

window.mostrarInput = mostrarInput;
window.actualizarVista = actualizarVista;
window.inicializarFormulario = inicializarFormulario;

inicializarFormulario();
