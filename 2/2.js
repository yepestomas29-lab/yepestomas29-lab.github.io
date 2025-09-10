const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarcarritobtn = document.getElementById('vaciar-carrito');

cargareventlisteners();

function cargareventlisteners() {
    elementos1.addEventListener('click', comprarelemento);
    carrito.addEventListener('click', eliminarElemento);
    vaciarcarritobtn.addEventListener('click', vaciarCarrito);
}

function comprarelemento(e) {
    e.preventDefault(); 
    if (e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento, e.target);
    }
}

function leerDatosElemento(elemento, botonAgregar) {
    const infoelemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent, 
        precio: elemento.querySelector('.precio').textContent, 
        Id: botonAgregar.getAttribute('data-Id')
    }
    insertarCarrito(infoelemento);
}

function insertarCarrito(elemento) {
    const row = document.createElement('tr'); 
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width="100"> </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar" data-Id="${elemento.Id}">X</a> </td>
    `;
    lista.appendChild(row);
}

function eliminarElemento(e) {
    e.preventDefault(); 
    if (e.target.classList.contains('borrar')) {
        e.target.parentElement.parentElement.remove();
    }
}

function vaciarCarrito() {
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
}