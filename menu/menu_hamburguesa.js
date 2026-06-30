
//Accion para el menu Amburguesa
let menuBtn= document.getElementById("menu_hamburguesa");

let menu= document.getElementById("ul_lista");

function mostrar(){
    menu.classList.toggle("active") ;
}
menuBtn.addEventListener("click" , mostrar);


//accion para el icono de usuario
let btnUser= document.getElementById("iconoUser");
let menu_info_usuario=  document.getElementById("info_usuario");

function mostrar_info_usuario(){
    if(menu_info_usuario.style.display==="block"){
        menu_info_usuario.style.display= "none";
    }else{
        menu_info_usuario.style.display= "block";
        menu_info_usuario.classList.toggle("active") ;
    }
}
btnUser.addEventListener("click" , mostrar_info_usuario);