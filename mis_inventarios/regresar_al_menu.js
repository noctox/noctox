//cambiar al menu al darle click en el boton regreaar al menu
let logo= document.getElementById("logo_principal");

//creamos la funcion que hara redirigir a la otra pagina
function regresar(){
    window.location.href ="../menu/menuInventario.html";
}

//ponemos la funcion al botonRegresar
logo.addEventListener("click" , regresar);