/* =====================================================
   MEJORAS.JS
   Guárdalo como js/mejoras.js y agrégalo en index.html
   justo debajo de <script src="js/main.js"></script>:

   <script src="js/mejoras.js"></script>
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* 1. Barra de progreso de lectura */
    const barra = document.createElement("div");
    barra.className = "progress-bar";
    document.body.appendChild(barra);


    /* 2. Botón para volver arriba */
    const botonArriba = document.createElement("button");
    botonArriba.className = "back-to-top";
    botonArriba.setAttribute("aria-label", "Volver arriba");
    botonArriba.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(botonArriba);

    botonArriba.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reducirMovimiento ? "auto" : "smooth" });
    });


    /* 3. Menú: marca la sección que se está viendo */
    const enlaces = document.querySelectorAll(".navbar-links a");
    const secciones = [];

    enlaces.forEach(function (enlace) {
        const id = enlace.getAttribute("href");
        if (id && id.startsWith("#") && id.length > 1) {
            const seccion = document.querySelector(id);
            if (seccion) secciones.push({ enlace: enlace, seccion: seccion });
        }
    });

    function actualizarScroll() {
        const scrollTop = window.scrollY;
        const alto = document.documentElement.scrollHeight - window.innerHeight;

        // Barra de progreso
        barra.style.width = (alto > 0 ? (scrollTop / alto) * 100 : 0) + "%";

        // Botón volver arriba
        botonArriba.classList.toggle("visible", scrollTop > 600);

        // Enlace activo
        let actual = null;
        secciones.forEach(function (item) {
            if (item.seccion.getBoundingClientRect().top <= 140) {
                actual = item;
            }
        });
        enlaces.forEach(function (e) { e.classList.remove("active-link"); });
        if (actual) actual.enlace.classList.add("active-link");
    }

    window.addEventListener("scroll", actualizarScroll, { passive: true });
    actualizarScroll();


    /* 4. Contadores animados (se activan una sola vez al verse) */
    const contadores = document.querySelectorAll("[data-count]");

    function animar(el) {
        const meta = parseInt(el.dataset.count, 10);
        const prefijo = el.dataset.prefix || "";
        const sufijo = el.dataset.suffix || "";

        if (reducirMovimiento || meta === 0) {
            el.textContent = prefijo + meta + sufijo;
            return;
        }

        const duracion = 1600;
        const inicio = performance.now();

        function paso(ahora) {
            const progreso = Math.min((ahora - inicio) / duracion, 1);
            const suave = 1 - Math.pow(1 - progreso, 3);
            el.textContent = prefijo + Math.round(meta * suave) + sufijo;
            if (progreso < 1) requestAnimationFrame(paso);
        }

        requestAnimationFrame(paso);
    }

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    animar(entrada.target);
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.6 });

        contadores.forEach(function (el) { observador.observe(el); });
    }
    /* Si el navegador no soporta IntersectionObserver,
       se queda el número que ya está escrito en el HTML. */

});