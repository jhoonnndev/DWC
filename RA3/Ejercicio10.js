window.onload = function () {
    document.formulario1.boton1.onclick = leeEscribe;

}

function leeEscribe(){
    let dato;
    dato = document.formulario1.boton1.value;
    document.formulario1.texto1.value = dato;
}
