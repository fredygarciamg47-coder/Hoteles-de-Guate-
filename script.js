// Base de datos de hoteles recomendados en Guatemala
const hotelesGuatemala = [
    { nombre: "Hotel Museo Casa Santo Domingo", region: "antigua", precio: 150, precioCategoria: "lujo", descripcion: "Hotel colonial en ex convento con museo y spas." },
    { nombre: "Porta Hotel Antigua", region: "antigua", precio: 120, precioCategoria: "medio", descripcion: "Piscina, jardines y arquitectura típica." },
    { nombre: "Hotel Atitlán", region: "atitlan", precio: 130, precioCategoria: "lujo", descripcion: "Frente al lago, muelle privado." },
    { nombre: "Eco Hotel Mayachik", region: "atitlan", precio: 45, precioCategoria: "economico", descripcion: "Eco-lodge con vista al lago." },
    { nombre: "Barceló Guatemala City", region: "ciudad", precio: 110, precioCategoria: "medio", descripcion: "Zona viva, cerca de centros comerciales." },
    { nombre: "Hyatt Centric Guatemala", region: "ciudad", precio: 160, precioCategoria: "lujo", descripcion: "Moderno, piscina en azotea." },
    { nombre: "Hotel Tikal Inn", region: "peten", precio: 85, precioCategoria: "medio", descripcion: "Dentro del parque nacional Tikal." },
    { nombre: "Jungle Lodge Tikal", region: "peten", precio: 70, precioCategoria: "medio", descripcion: "Cabañas en la selva." },
    { nombre: "Hotel Casa del Lago", region: "zacapa", precio: 55, precioCategoria: "economico", descripcion: "En Río Dulce, acceso a kayak." },
    { nombre: "Nanajuana Río Dulce", region: "zacapa", precio: 95, precioCategoria: "medio", descripcion: "Resort con marina." }
];

// Función para mostrar hoteles según filtros
function mostrarHoteles(regionFiltro = "todas", precioFiltro = "todos") {
    const contenedor = document.getElementById("listaHoteles");
    if (!contenedor) return;

    let filtrados = hotelesGuatemala;

    if (regionFiltro !== "todas") {
        filtrados = filtrados.filter(h => h.region === regionFiltro);
    }

    if (precioFiltro !== "todos") {
        filtrados = filtrados.filter(h => h.precioCategoria === precioFiltro);
    }

    if (filtrados.length === 0) {
        contenedor.innerHTML = `<div class="loading">No hay hoteles con esos filtros. ¡Prueba otras opciones!</div>`;
        return;
    }

    let html = `<div class="hotel-grid">`;
    filtrados.forEach(hotel => {
        html += `
            <div class="hotel-card">
                <div class="hotel-info">
                    <h3>🏨 ${hotel.nombre}</h3>
                    <p class="region">📍 ${hotel.region.toUpperCase()}</p>
                    <p>${hotel.descripcion}</p>
                    <p class="precio">💰 $${hotel.precio} USD / noche</p>
                </div>
            </div>
        `;
    });
    html += `</div>`;
    contenedor.innerHTML = html;
}

// Configurar filtros en la página de hoteles
function configurarFiltros() {
    const btnFiltrar = document.getElementById("btnFiltrar");
    if (btnFiltrar) {
        btnFiltrar.addEventListener("click", () => {
            const region = document.getElementById("filtroRegion").value;
            const precio = document.getElementById("filtroPrecio").value;
            mostrarHoteles(region, precio);
        });
        // Cargar todos al inicio
        mostrarHoteles("todas", "todos");
    }
}

// Formulario de contacto
function configurarFormulario() {
    const form = document.getElementById("formRecomendacion");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("nombre").value;
            const email = document.getElementById("email").value;
            const destino = document.getElementById("destino").options[document.getElementById("destino").selectedIndex].text;
            const presupuesto = document.getElementById("presupuesto").value;
            
            const respuestaDiv = document.getElementById("respuesta");
            respuestaDiv.innerHTML = `✅ Gracias ${nombre}, hemos recibido tu solicitud para ${destino} con presupuesto $${presupuesto}. Te enviaremos recomendaciones a ${email} en menos de 24 horas.`;
            respuestaDiv.style.background = "#e0f2e9";
            respuestaDiv.style.color = "#2a9d8f";
            form.reset();
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    configurarFiltros();
    configurarFormulario();
    
    // Mensaje en consola
    console.log("🏨 GuateHotels - Encuentra el mejor alojamiento en Guatemala");
});