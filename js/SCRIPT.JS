/* =========================================================
   L.R TECNOLOGICS
   JAVASCRIPT PRINCIPAL
========================================================= */


/* =========================================================
   BUSCADOR
========================================================= */

const buscadorHeader = document.getElementById("busquedaHeader");
const botonBusquedaHeader = document.getElementById("btnBusquedaHeader");


function realizarBusqueda() {

    if (!buscadorHeader) {
        return;
    }

    const texto = buscadorHeader.value.trim();

    if (texto === "") {
        return;
    }

    window.location.href =
        "productos.html?buscar=" +
        encodeURIComponent(texto);
}


if (botonBusquedaHeader) {

    botonBusquedaHeader.addEventListener(
        "click",
        realizarBusqueda
    );

}


if (buscadorHeader) {

    buscadorHeader.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                realizarBusqueda();

            }

        }
    );

}


/* =========================================================
   FILTROS DE PRODUCTOS
========================================================= */

const parametros =
    new URLSearchParams(window.location.search);

const textoBuscado =
    parametros.get("buscar");

const categoriaBuscada =
    parametros.get("categoria");


const tarjetas =
    document.querySelectorAll(".tarjeta");


if (textoBuscado || categoriaBuscada) {

    let encontrados = 0;


    tarjetas.forEach(function(tarjeta) {

        const nombre =
            tarjeta.querySelector("h3")
            ?.textContent
            .toLowerCase() || "";

        const descripcion =
            tarjeta.querySelector("p")
            ?.textContent
            .toLowerCase() || "";

        const categorias =
            tarjeta.dataset.categoria
            ?.toLowerCase() || "";


        let coincide = true;


        /* BUSCADOR */

        if (textoBuscado) {

            const texto =
                textoBuscado.toLowerCase().trim();

            coincide =
                nombre.includes(texto) ||
                descripcion.includes(texto);

        }


        /* CATEGORÍA */

        if (categoriaBuscada && coincide) {

            const categoria =
                categoriaBuscada.toLowerCase().trim();

            coincide =
                categorias.includes(categoria);

        }


        /* MOSTRAR / OCULTAR */

        if (coincide) {

            tarjeta.style.display = "flex";

            encontrados++;

        } else {

            tarjeta.style.display = "none";

        }

    });


    /* MENSAJE */

    const contenedor =
        document.querySelector(".contenedor-productos");


    if (contenedor) {

        const mensaje =
            document.createElement("div");

        mensaje.style.gridColumn =
            "1 / -1";

        mensaje.style.textAlign =
            "center";

        mensaje.style.marginBottom =
            "30px";

        mensaje.style.fontSize =
            "18px";

        mensaje.style.fontWeight =
            "600";


        if (textoBuscado) {

            if (encontrados > 0) {

                mensaje.textContent =
                    `Resultados para "${textoBuscado}": ${encontrados} producto(s).`;

            } else {

                mensaje.textContent =
                    `No encontramos productos para "${textoBuscado}".`;

            }

        }


        else if (categoriaBuscada) {

            const nombreCategoria =
                categoriaBuscada.charAt(0).toUpperCase() +
                categoriaBuscada.slice(1);


            if (encontrados > 0) {

                mensaje.textContent =
                    `${nombreCategoria}: ${encontrados} producto(s) encontrado(s).`;

            } else {

                mensaje.textContent =
                    `No encontramos productos en la categoría "${nombreCategoria}".`;

            }

        }


        contenedor.prepend(mensaje);

    }

}


/* =========================================================
   CATEGORÍAS
========================================================= */

const categorias =
    document.querySelectorAll(".categoria");


categorias.forEach(function(categoria) {

    categoria.addEventListener(
        "click",
        function() {

            const categoriaSeleccionada =
                categoria.dataset.categoria;

            window.location.href =
                "productos.html?categoria=" +
                encodeURIComponent(categoriaSeleccionada);

        }
    );

});


/* =========================================================
   CARRITO
========================================================= */

let carrito =
    JSON.parse(localStorage.getItem("carritoLR")) || [];


/* =========================================================
   GUARDAR CARRITO
========================================================= */

function guardarCarrito() {

    localStorage.setItem(
        "carritoLR",
        JSON.stringify(carrito)
    );

}


/* =========================================================
   AGREGAR PRODUCTO
========================================================= */

function agregarAlCarrito(producto) {

    const productoExistente =
        carrito.find(
            item => item.nombre === producto.nombre
        );


    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({

            nombre: producto.nombre,

            precio: producto.precio,

            imagen: producto.imagen,

            cantidad: 1

        });

    }


    guardarCarrito();

    actualizarContadorCarrito();

    alert(
        producto.nombre +
        " fue agregado al carrito."
    );

}


/* =========================================================
   BOTONES COMPRAR
========================================================= */

const botonesComprar =
    document.querySelectorAll(".btn-carrito");


botonesComprar.forEach(function(boton) {

    boton.addEventListener(
        "click",
        function() {

            const tarjeta =
                boton.closest(".tarjeta");


            if (!tarjeta) {
                return;
            }


            const nombre =
                tarjeta.querySelector("h3")
                ?.textContent.trim();


            const imagen =
                tarjeta.querySelector("img")
                ?.getAttribute("src");


            const precioTexto =
                tarjeta.querySelector(".precio span")
                ?.textContent ||
                tarjeta.querySelector(".info > span")
                ?.textContent ||
                "";


            const precio =
                parseInt(
                    precioTexto
                        .replace(/\./g, "")
                        .replace(/\$/g, "")
                        .replace(/,/g, "")
                        .trim()
                );


            if (!nombre || !precio) {

                alert(
                    "No se pudo agregar este producto."
                );

                return;

            }


            agregarAlCarrito({

                nombre: nombre,

                precio: precio,

                imagen: imagen

            });

        }
    );

});


/* =========================================================
   CONTADOR DEL CARRITO
========================================================= */

function actualizarContadorCarrito() {

    const cantidadTotal =
        carrito.reduce(
            (total, producto) =>
                total + producto.cantidad,
            0
        );


    const enlacesCarrito =
        document.querySelectorAll(
            ".carrito"
        );


    enlacesCarrito.forEach(function(enlace) {

        enlace.textContent =
            `🛒 Carrito (${cantidadTotal})`;

    });

}


actualizarContadorCarrito();


/* =========================================================
   MOSTRAR CARRITO
========================================================= */

const listaCarrito =
    document.getElementById("listaCarrito");


if (listaCarrito) {

    mostrarCarrito();

}


/* =========================================================
   FUNCIÓN MOSTRAR CARRITO
========================================================= */

function mostrarCarrito() {

    listaCarrito.innerHTML = "";


    if (carrito.length === 0) {

        listaCarrito.innerHTML = `

            <div class="carrito-vacio">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>
                    Tu carrito está vacío
                </h2>

                <p>
                    Agrega productos para comenzar tu compra.
                </p>

            </div>

        `;

        actualizarTotalCarrito();

        return;

    }


    carrito.forEach(function(producto, indice) {

        const item =
            document.createElement("div");

        item.className =
            "item-carrito";


        item.innerHTML = `

            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
            >

            <div class="info-carrito">

                <h3>
                    ${producto.nombre}
                </h3>

                <p>
                    Precio:
                    $${producto.precio.toLocaleString("es-CO")}
                </p>

                <div class="precio-carrito">

                    $${(
                        producto.precio *
                        producto.cantidad
                    ).toLocaleString("es-CO")}

                </div>

            </div>


            <div class="cantidad-carrito">

                <button
                    onclick="cambiarCantidad(${indice}, -1)"
                >
                    −
                </button>

                <span>
                    ${producto.cantidad}
                </span>

                <button
                    onclick="cambiarCantidad(${indice}, 1)"
                >
                    +
                </button>

            </div>


            <button
                class="btn-eliminar"
                onclick="eliminarProducto(${indice})"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        listaCarrito.appendChild(item);

    });


    actualizarTotalCarrito();

}


/* =========================================================
   CAMBIAR CANTIDAD
========================================================= */

function cambiarCantidad(indice, cambio) {

    carrito[indice].cantidad += cambio;


    if (carrito[indice].cantidad <= 0) {

        carrito.splice(indice, 1);

    }


    guardarCarrito();

    mostrarCarrito();

    actualizarContadorCarrito();

}


/* =========================================================
   ELIMINAR PRODUCTO
========================================================= */

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    guardarCarrito();

    mostrarCarrito();

    actualizarContadorCarrito();

}


/* =========================================================
   TOTAL DEL CARRITO
========================================================= */

function actualizarTotalCarrito() {

    const elementoTotal =
        document.getElementById("totalCarrito");


    if (!elementoTotal) {
        return;
    }


    const total =
        carrito.reduce(
            (suma, producto) =>
                suma +
                (
                    producto.precio *
                    producto.cantidad
                ),
            0
        );


    elementoTotal.textContent =
        "$" +
        total.toLocaleString("es-CO");

}


/* =========================================================
   VACIAR CARRITO
========================================================= */

const botonVaciar =
    document.getElementById("btnVaciarCarrito");


if (botonVaciar) {

    botonVaciar.addEventListener(
        "click",
        function() {

            if (carrito.length === 0) {
                return;
            }


            const confirmar =
                confirm(
                    "¿Quieres vaciar todo el carrito?"
                );


            if (confirmar) {

                carrito = [];

                guardarCarrito();

                mostrarCarrito();

                actualizarContadorCarrito();

            }

        }
    );

}


/* =========================================================
   FINALIZAR PEDIDO POR WHATSAPP
========================================================= */

const botonFinalizar =
    document.getElementById(
        "btnFinalizarCompra"
    );


if (botonFinalizar) {

    botonFinalizar.addEventListener(
        "click",
        function() {

            if (carrito.length === 0) {

                alert(
                    "Tu carrito está vacío."
                );

                return;

            }


            let mensaje =
                "Hola, L.R TECNOLOGICS. Quiero realizar el siguiente pedido:%0A%0A";


            carrito.forEach(function(producto) {

                mensaje +=
                    "• " +
                    producto.nombre +
                    " x" +
                    producto.cantidad +
                    " - $" +
                    (
                        producto.precio *
                        producto.cantidad
                    ).toLocaleString("es-CO") +
                    "%0A";

            });


            const total =
                carrito.reduce(
                    (suma, producto) =>
                        suma +
                        (
                            producto.precio *
                            producto.cantidad
                        ),
                    0
                );


            mensaje +=
                "%0ATotal: $" +
                total.toLocaleString("es-CO");


            const numero =
                "573242889633";


            window.open(
                "https://wa.me/" +
                numero +
                "?text=" +
                mensaje,
                "_blank"
            );

        }
    );

}
/* =========================================================
   DETALLE DE PRODUCTOS
========================================================= */

const productosDetalle = {

    asus: {
        nombre: "ASUS TUF Gaming A15",
        descripcion: "Ryzen 7 • 16GB RAM • SSD 512GB • RTX 4060 • 15.6\" FHD 144Hz",
        precio: 4500000,
        imagen: "IMG/PRODUCTOS/asus-tuf-a15.jpg"
    },

    macbook: {
        nombre: "MacBook Air M4",
        descripcion: "Chip M4 • 16GB RAM • SSD 256GB • Pantalla Liquid Retina 13.6\"",
        precio: 5800000,
        imagen: "IMG/PRODUCTOS/macbook-air-m4.jpg"
    },

    lenovo: {
        nombre: "Lenovo Legion 5",
        descripcion: "Ryzen 7 • 16GB RAM • SSD 1TB • RTX 4060 • 15.6\" 165Hz",
        precio: 6200000,
        imagen: "IMG/PRODUCTOS/legion-5.jpg"
    },

    "laptop-asus": {
        nombre: "Laptop Gamer ASUS",
        descripcion: "Intel Core i7 • 16GB RAM • SSD 1TB • RTX 4060 • 15.6\" FHD",
        precio: 5499000,
        imagen: "IMG/laptop.jpg"
    },

    "pc-gamer": {
        nombre: "PC Gamer RGB",
        descripcion: "Ryzen 7 • 32GB RAM • SSD 1TB • RTX 4070 • RGB",
        precio: 7299000,
        imagen: "IMG/pc.jpg"
    },

    samsung: {
        nombre: "Samsung Galaxy S25",
        descripcion: "AMOLED 6.2\" • 12GB RAM • 256GB • Cámara 50MP • 5G",
        precio: 4199000,
        imagen: "IMG/celular.jpg"
    },

    monitor: {
        nombre: 'Monitor Gamer 27"',
        descripcion: "27\" • QHD 2560×1440 • 165Hz • IPS • 1ms",
        precio: 1399000,
        imagen: "IMG/monitor.jpg"
    },

    teclado: {
        nombre: "Teclado Mecánico RGB",
        descripcion: "Mecánico • Switch Blue • RGB • Anti-ghosting • USB",
        precio: 289900,
        imagen: "IMG/teclado.jpg"
    },

    mouse: {
        nombre: "Mouse Gamer RGB",
        descripcion: "12000 DPI • 7 botones • RGB • Sensor óptico • USB",
        precio: 149900,
        imagen: "IMG/mouse.jpg"
    },

    audifonos: {
        nombre: "Audífonos Gamer",
        descripcion: "Sonido 7.1 • Micrófono HD • Control de volumen • USB",
        precio: 229900,
        imagen: "IMG/audifonos.jpg"
    },

    silla: {
        nombre: "Silla Gamer Pro",
        descripcion: "Reclinable 90°–135° • Reposabrazos ajustables • Cojín lumbar",
        precio: 899900,
        imagen: "IMG/silla.jpg"
    }

};


/* =========================================================
   CARGAR PRODUCTO SELECCIONADO
========================================================= */

const parametroProducto =
    new URLSearchParams(window.location.search);

const productoSeleccionado =
    parametroProducto.get("producto");


if (
    productoSeleccionado &&
    productosDetalle[productoSeleccionado]
) {

    const producto =
        productosDetalle[productoSeleccionado];


    const imagen =
        document.getElementById("productoImagen");

    const nombre =
        document.getElementById("productoNombre");

    const descripcion =
        document.getElementById("productoDescripcion");

    const precio =
        document.getElementById("productoPrecio");


    if (imagen) {

        imagen.src =
            producto.imagen;

        imagen.alt =
            producto.nombre;

    }


    if (nombre) {

        nombre.textContent =
            producto.nombre;

    }


    if (descripcion) {

        descripcion.textContent =
            producto.descripcion;

    }


    if (precio) {

        precio.textContent =
            "$" +
            producto.precio.toLocaleString("es-CO");

    }


    /* =====================================================
       BOTÓN AGREGAR AL CARRITO
    ===================================================== */

    const botonDetalle =
        document.getElementById("btnAgregarDetalle");


    if (botonDetalle) {

        botonDetalle.addEventListener(
            "click",
            function() {

                agregarAlCarrito({

                    nombre:
                        producto.nombre,

                    precio:
                        producto.precio,

                    imagen:
                        producto.imagen

                });

            }
        );

    }


    /* =====================================================
       BOTÓN WHATSAPP
    ===================================================== */

    const botonWhatsApp =
        document.getElementById(
            "btnWhatsAppProducto"
        );


    if (botonWhatsApp) {

        botonWhatsApp.addEventListener(
            "click",
            function() {

                const mensaje =
                    "Hola, L.R TECNOLOGICS. Estoy interesado en: " +
                    producto.nombre +
                    " - $" +
                    producto.precio.toLocaleString("es-CO");


                const numero =
                    "573242889633";


                window.open(
                    "https://wa.me/" +
                    numero +
                    "?text=" +
                    encodeURIComponent(mensaje),
                    "_blank"
                );

            }
        );

    }

}

/* =========================================================
   FORMULARIO DE CONTACTO - L.R TECNOLOGICS
========================================================= */

const formularioContacto =
    document.getElementById("formularioContacto");

const mensajeExito =
    document.getElementById("mensajeExito");

if (formularioContacto && mensajeExito) {

    formularioContacto.addEventListener("submit", async function(event) {

        event.preventDefault();

        const boton =
            formularioContacto.querySelector('button[type="submit"]');

        const textoOriginal = boton.innerHTML;

        boton.disabled = true;
        boton.textContent = "Enviando mensaje...";

        try {

            const datosFormulario = Object.fromEntries(
                new FormData(formularioContacto).entries()
            );

            const respuesta = await fetch(
                "https://formsubmit.co/ajax/deivisbe@gmail.com",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(datosFormulario)
                }
            );

            const resultado = await respuesta.json();

            if (!respuesta.ok || resultado.success === "false") {
                throw new Error("No se pudo enviar el mensaje");
            }

            formularioContacto.style.display = "none";
            mensajeExito.style.display = "block";

        } catch (error) {

            alert(
                "No se pudo enviar el mensaje. Inténtalo nuevamente."
            );

            boton.disabled = false;
            boton.innerHTML = textoOriginal;

        }

    });

}
