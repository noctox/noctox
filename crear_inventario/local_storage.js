function guardarInventario(nuevoInventario) {
  const inventarios = JSON.parse(localStorage.getItem('inventarios')) || [];
  inventarios.push(nuevoInventario);
  localStorage.setItem('inventarios', JSON.stringify(inventarios));
}

function crearInventarioDesdeFormulario() {
  const nombre = document.getElementById('nombre_iventario')?.value || '';
  const categoriaSelect = document.getElementById('categoria');
  let categoria = categoriaSelect?.value || '';

  if (categoria === 'agregar_categoria') {
    categoria = document.getElementById('categoriaPersonalizada')?.value || '';
  }

  const icono = document.querySelector("input[name='icono']:checked")?.value;
  const color = document.querySelector("input[name='color']:checked")?.value;
  const fecha = new Date().toLocaleDateString();

  const nuevoInventario = {
    nombre,
    categoria,
    icono,
    color,
    fecha,
  };

  guardarInventario(nuevoInventario);
  alert('Inventario creado correctamente');
}

window.crearInventarioDesdeFormulario = crearInventarioDesdeFormulario;
document.getElementById('crear_inventario')?.addEventListener('click', crearInventarioDesdeFormulario);
