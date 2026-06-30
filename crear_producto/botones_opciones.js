let bt_agregar_producto = document.getElementById("agregar_producto");

//funcion para poder dirigir a nueva pagina
function seccion_agregar() {
    window.location.href = "agregar_producto.html";
}

bt_agregar_producto.addEventListener("click", seccion_agregar);


//funcionalidad para el boton resumen
let btn_resumen = document.getElementById("resumen");

function seccion_resumen() {
    window.location.href = "seccion_resumen.html";
}

btn_resumen.addEventListener("click", seccion_resumen);


//funcionalidad para el boton de ver los productos
let btn_verProductos = document.getElementById("productos");

function seccion_productos() {
    window.location.href = "seccion_Verproductos.html";
}
btn_verProductos.addEventListener("click", seccion_productos);


//funcionalidad para el boton de regresar al menu
let btn_regresarMenu = document.getElementById("regresar_menu");

function seccion_menu() {
    window.location.href = "../menu/menuInventario.html";
}
btn_regresarMenu.addEventListener("click", seccion_menu);


//-------------funcionalidad para el boton eliminar--------------------------
//rescatamos el div
let btn_eliminar_inventario = document.getElementById("eliminar_inventario");

//funcion para mostrar una alerta
function eliminar_inventario() {
    let quiere_eliminar_inventario = confirm("¿Quieres eliminar este inventario?");

    if (quiere_eliminar_inventario) {
        let confirmar_nombre_inventario = prompt("ingrese el nombre del inventario para confirmar y eliminar");

        const inventarioSeleccionado = JSON.parse(localStorage.getItem("inventarioSeleccionado") || "null");

        if (!inventarioSeleccionado) {
            alert("No hay un inventario seleccionado para eliminar");
            return;
        }

        if (confirmar_nombre_inventario && confirmar_nombre_inventario.trim() === inventarioSeleccionado.nombre.trim()) {

            /*recupera la lista completa de inventarios guardados en localStorage , si no existe usa un arreglo vacio*/
            let inventarios = JSON.parse(localStorage.getItem("inventarios") || "[]");

            function esInventarioDiferente(inventario, inventarioSeleccionado) {
                // Comparamos nombre y fecha
                const mismoNombre = inventario.nombre === inventarioSeleccionado.nombre;
                const mismaFecha = inventario.fecha === inventarioSeleccionado.fecha;

                // Si coincide en ambos, es el mismo inventario
                const esMismoInventario = mismoNombre && mismaFecha;

                // Retorna true si es diferente
                return !esMismoInventario;
            }

            // Uso en el filter
            inventarios = inventarios.filter(function (inventario) {
                return esInventarioDiferente(inventario, inventarioSeleccionado);
            });

            localStorage.setItem("inventarios", JSON.stringify(inventarios));
            localStorage.removeItem("inventarioSeleccionado");

            alert("Se ha eliminado el inventario");
            window.location.href = "../mis_inventarios/mis_inventarios.html";
        } else {
            alert("El nombre ingresado no coincide");
        }
    }
}

btn_eliminar_inventario.addEventListener("click", eliminar_inventario);