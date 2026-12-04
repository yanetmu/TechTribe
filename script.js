const URL = "https://6b08b10b6a4ecd58b006945b.mockapi.io/api/v1/cursos";

const contenedor = document.getElementById("cursos-lista");
let cursos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
fetch(URL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Error al obtener los cursos");
        }

        return response.json();
    })

    .then(data => {
    cursos = data;
    data.forEach(curso => {
            contenedor.innerHTML += `
                <article class="curso-card">
                    <div class="curso-imagen">
                        <img src="${curso.imagen}" alt="${curso.titulo}">
                        <span class="curso-nivel">${curso.nivel}</span>
                    </div>

                    <div class="curso-detalles">
                        <h3 class="curso-titulo">${curso.titulo}</h3>
                        <p class="curso-descripcion">${curso.descripcion}</p>
                    </div>

                    <div class="curso-pie">
                        <span class="precio">$${curso.precio}</span>
                        <a href="#contacto" class="boton-info">Consultar</a>
                        <button class="boton-inscripcion" onclick="agregarAlCarrito('${curso.id}')">Agregar al carrito
                        </button>
                    </div>
                </article>
            `;
        });
    })
    .catch(error => {
        console.error(error);
        contenedor.textContent = "No se pudieron cargar los cursos.";
    });
   
    function agregarAlCarrito(id) {
    cursos.forEach(curso => {

        if (curso.id === id) {
            let existe = false;
            carrito.forEach(item => {
                if (item.id === id) {
                    item.cantidad++;
                    existe = true;
                }

            });

            if (existe === false) {
                carrito.push({
                    id: curso.id,
                    titulo: curso.titulo,
                    precio: curso.precio,
                    cantidad: 1
                });
            }
        }

    });

    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";
    let total = 0;
    let contador = 0;

    carrito.forEach(item => {
        let subtotal = item.precio * item.cantidad;
        total = total + subtotal;
        contador = contador + item.cantidad;

        lista.innerHTML += `
            <li>
                <h3>${item.titulo}</h3>

                <p>Precio: $${item.precio}</p>
                <p>Cantidad: ${item.cantidad}</p>
                <p>Subtotal: $${subtotal}</p>

                <button aria-label="Disminuir cantidad" onclick="disminuirCantidad('${item.id}')"> - </button>
                <button aria-label="Aumentar cantidad" onclick="agregarAlCarrito('${item.id}')"> + </button>
                <button onclick="eliminarCurso('${item.id}')">
                    Eliminar
                </button>
            </li>
        `;
    });

    document.getElementById("total-carrito").textContent = total;
    document.getElementById("contador-carrito").textContent = contador;
    localStorage.setItem("carrito", JSON.stringify(carrito));
}
function disminuirCantidad(id) {
    carrito.forEach(item => {
        if (item.id === id && item.cantidad > 1) {
            item.cantidad--;
        }
    });

    actualizarCarrito();
}
function eliminarCurso(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}
document.getElementById("vaciar-carrito").addEventListener("click", function() {
    carrito = [];
    actualizarCarrito();
});

document.getElementById("finalizar-compra").addEventListener("click", function() {

    if (carrito.length === 0) {
        alert("El carrito está vacío.");
    } else {
        alert("¡Compra realizada con éxito!");
        carrito = [];
        actualizarCarrito();
    }
});

actualizarCarrito();

// Formulario de inscripción
document.getElementById("form-inscripcion").addEventListener("submit", function(evento) {

    evento.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let curso = document.getElementById("curso").value;

    if (nombre === "" || email === "" || curso === "") {

        alert("Por favor, completá todos los campos.");

    } else if (!email.includes("@")) {

        alert("Ingresá un correo electrónico válido.");

    } else {

        alert("¡Inscripción realizada con éxito!");

        document.getElementById("form-inscripcion").reset();

    }

});

// Formulario de contacto
document.getElementById("form-contacto").addEventListener("submit", function(evento) {

    let nombre = document.getElementById("nombre-contacto").value.trim();
    let email = document.getElementById("email-contacto").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "" || email === "" || mensaje === "") {

        evento.preventDefault();

        alert("Por favor, completá todos los campos.");

    } else if (!email.includes("@")) {

        evento.preventDefault();

        alert("Ingresá un correo electrónico válido.");

    }

});