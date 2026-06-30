//cambiar al menu al darle click en el boton regreaar al menu
let botonRegresar= document.getElementById("regresar_menu");

//creamos la funcion que hara redirigir a la otra pagina
function regresar(){
    window.location.href = "../menu/menuInventario.html"; //redirige a la pagina sin necesidad de abrir una nueva pestaña
}

//ponemos la funcion al botonRegresar
botonRegresar.addEventListener("click" , regresar);