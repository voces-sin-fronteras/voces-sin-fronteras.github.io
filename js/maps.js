
// ============================================
// VOCES SIN FRONTERAS
// MAPA INTERACTIVO DE AFGANISTÁN
// ============================================

// Coordenadas y límites geográficos de Afganistán
const centroAfganistan = [33.9391, 67.7100];

const mapa = L.map("world-map", {
    center: centroAfganistan,
    zoom: 5,
    minZoom: 4,
    maxZoom: 12,
    maxBounds: [
        [28, 59],
        [40, 76]
    ],
    maxBoundsViscosity: 0.8
});

// Mapa base
L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19
    }
).addTo(mapa);


// ============================================
// INFORMACIÓN DE LAS CIUDADES
// ============================================

const ciudades = [
    {
        nombre: "Kabul",
        tipo: "Capital de Afganistán",
        coordenadas: [34.5553, 69.2075],
        ubicacion: "Este de Afganistán",
        descripcion: "Kabul es la capital y la ciudad más poblada de Afganistán. Está situada en un valle rodeado de montañas y constituye un importante centro político, cultural y económico.",
        historia: "Posee una larga historia como centro de intercambio comercial y cultural de Asia Central y Meridional.",
        reflexion: "¿Qué importancia tiene garantizar los derechos y la educación de las niñas y mujeres?"
    },

    {
        nombre: "Herat",
        tipo: "Centro histórico y cultural",
        coordenadas: [34.3529, 62.2040],
        ubicacion: "Oeste de Afganistán",
        descripcion: "Herat es una ciudad reconocida por su patrimonio arquitectónico, sus tradiciones artísticas y su importancia cultural.",
        historia: "Fue un destacado centro de arte, arquitectura y conocimiento durante diferentes períodos históricos.",
        reflexion: "¿Por qué es importante preservar la cultura y las tradiciones de una comunidad?"
    },

    {
        nombre: "Kandahar",
        tipo: "Ciudad histórica",
        coordenadas: [31.6289, 65.7372],
        ubicacion: "Sur de Afganistán",
        descripcion: "Kandahar es una de las principales ciudades afganas y tiene una gran importancia histórica y cultural.",
        historia: "Ha desempeñado un papel importante en la historia política y comercial de Afganistán.",
        reflexion: "¿Cómo influye la historia de una ciudad en la vida de sus habitantes?"
    },

    {
        nombre: "Mazar-i-Sharif",
        tipo: "Patrimonio arquitectónico",
        coordenadas: [36.7069, 67.1122],
        ubicacion: "Norte de Afganistán",
        descripcion: "Es una de las ciudades más importantes del norte del país y destaca por su arquitectura y sus tradiciones culturales.",
        historia: "Es conocida por el Santuario de Hazrat Ali, uno de sus monumentos más representativos.",
        reflexion: "¿Cómo podemos respetar las diferentes expresiones culturales?"
    },

    {
        nombre: "Bamiyán",
        tipo: "Patrimonio histórico",
        coordenadas: [34.8216, 67.8273],
        ubicacion: "Centro de Afganistán",
        descripcion: "Bamiyán se encuentra en una región montañosa conocida por su paisaje y su patrimonio arqueológico.",
        historia: "Su valle conserva importantes vestigios de la historia budista de la región. Los Budas de Bamiyán fueron destruidos en 2001.",
        reflexion: "¿Por qué debemos proteger el patrimonio histórico de la humanidad?"
    }
];


// ============================================
// MOSTRAR INFORMACIÓN EN EL PANEL
// ============================================

function mostrarCiudad(ciudad) {

    document.getElementById("city-name").textContent =
        ciudad.nombre;

    document.getElementById("city-country").textContent =
        ciudad.tipo;

    document.getElementById("city-description").textContent =
        ciudad.descripcion;

    document.getElementById("city-location").textContent =
        ciudad.ubicacion;

    document.getElementById("city-history").textContent =
        ciudad.historia;

    document.getElementById("city-reflection").textContent =
        ciudad.reflexion;
}


// ============================================
// CREAR MARCADORES INTERACTIVOS
// ============================================

ciudades.forEach(ciudad => {

    const marcador = L.marker(ciudad.coordenadas).addTo(mapa);

    marcador.bindPopup(`
        <div style="text-align:center">
            <strong>${ciudad.nombre}</strong>
            <br>
            <span>${ciudad.tipo}</span>
            <br>
            <small>Selecciona para explorar</small>
        </div>
    `);

    marcador.on("click", () => {

        mostrarCiudad(ciudad);

        mapa.flyTo(ciudad.coordenadas, 8, {
            duration: 1.2
        });

    });

});


// ============================================
// MENSAJE INICIAL
// ============================================

console.log("Mapa de Afganistán cargado correctamente.");
console.log("Ciudades disponibles:", ciudades.length);
