const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1'); // Este id ahora sí coincide con tu HTML
const lista = document.querySelector('#lista-carrito tbody');
const vaciarcarritobtn = document.getElementById('vaciar-carrito'); // Este id necesita ser corregido en el HTML

// Llama a la función que carga los event listeners
cargareventlisteners();

function cargareventlisteners() {
    // Escucha el clic en el contenedor principal de los productos
    elementos1.addEventListener('click', comprarelemento);
    // Escucha el clic en el carrito para eliminar elementos
    carrito.addEventListener('click', eliminarElemento);
    // Escucha el clic en el botón de vaciar carrito
    vaciarcarritobtn.addEventListener('click', vaciarCarrito);
}

function comprarelemento(e) {
    e.preventDefault(); // <-- Corregido: preventDefault (D mayúscula)
    // Verifica si el clic fue en un botón con la clase 'agregar-carrito'
    if (e.target.classList.contains('agregar-carrito')) {
        // Obtiene el elemento padre principal del producto (el div con clase 'product')
        const elemento = e.target.parentElement.parentElement;
        // Llama a leerDatosElemento, pasándole el elemento del producto y el botón que fue clicado
        leerDatosElemento(elemento, e.target);
    }
}

function leerDatosElemento(elemento, botonAgregar) {
    const infoelemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent, // <-- Corregido: textContent (C mayúscula)
        precio: elemento.querySelector('.precio').textContent, // <-- Corregido: textContent (C mayúscula)
        // Obtiene el 'data-Id' directamente del botón que fue clicado
        // Importante: Tu HTML usa 'data-Id' (con 'I' mayúscula), así que lo respetamos aquí.
        Id: botonAgregar.getAttribute('data-Id')
    }
    insertarCarrito(infoelemento);
}

function insertarCarrito(elemento) {
    const row = document.createElement('tr'); // <-- Corregido: createElement (E mayúscula)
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
    e.preventDefault(); // <-- Corregido: preventDefault (D mayúscula)
    // Verifica si el clic fue en un elemento con la clase 'borrar'
    if (e.target.classList.contains('borrar')) {
        // Elimina la fila completa del carrito
        e.target.parentElement.parentElement.remove();
        // Si más adelante manejas un array de productos en JavaScript, aquí quitarías el producto de ese array.
        // const idEliminado = e.target.getAttribute('data-Id'); // Obtendría el ID si lo necesitas para otras lógicas
    }
}

function vaciarCarrito() {
    // Elimina todos los elementos hijos del tbody (la lista del carrito)
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
}