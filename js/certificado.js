/* =====================================================
   CERTIFICADO DIGITAL  ->  js/certificado.js
   Genera el certificado, descarga el PDF y permite
   crear otro. Si faltan los botones, los crea solo.
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("certificate-form");
    const inputNombre = document.getElementById("certificate-name");
    const aviso = document.getElementById("certificate-notice");
    const resultado = document.getElementById("certificate-result");
    const papel = document.getElementById("certificate-paper");
    const nombreGenerado = document.getElementById("generated-name");
    const fechaGenerada = document.getElementById("generated-date");
    const tarjetaFormulario = document.querySelector(".certificate-form");

    if (!form || !resultado || !papel) {
        console.error("Certificado: faltan elementos en el HTML (form, result o paper).");
        return;
    }

    /* ---------- Asegurar que existan los botones ---------- */
    let acciones = resultado.querySelector(".certificate-actions");
    if (!acciones) {
        acciones = document.createElement("div");
        acciones.className = "certificate-actions";
        resultado.appendChild(acciones);
    }

    function estilizar(boton) {
        boton.style.cssText =
            "display:inline-flex;align-items:center;gap:8px;padding:14px 24px;" +
            "border:none;border-radius:30px;background:#d6b779;color:#291b38;" +
            "font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;";
    }

    function obtenerBoton(id, icono, texto) {
        let boton = document.getElementById(id);
        if (!boton) {
            boton = document.createElement("button");
            boton.type = "button";
            boton.id = id;
            boton.innerHTML = '<i class="fa-solid ' + icono + '"></i> ' + texto;
            acciones.appendChild(boton);
        }
        estilizar(boton);
        return boton;
    }

    const botonPdf = obtenerBoton("print-certificate", "fa-download", "Descargar certificado");
    const botonNuevo = obtenerBoton("new-certificate", "fa-rotate", "Crear otro certificado");

    acciones.style.cssText =
        "display:flex;justify-content:center;flex-wrap:wrap;gap:15px;margin-top:30px;";

    /* ---------- 1. Generar el certificado ---------- */
    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = inputNombre.value.trim().replace(/\s+/g, " ");

        if (nombre.length < 3) {
            aviso.textContent = "Escribe tu nombre completo para generar el certificado.";
            return;
        }

        aviso.textContent = "";
        nombreGenerado.textContent = nombre;

        fechaGenerada.textContent = new Date().toLocaleDateString("es-EC", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        resultado.hidden = false;
        resultado.style.display = "block";
        acciones.style.display = "flex";

        resultado.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    /* ---------- 2. Descargar el PDF ---------- */
    function nombreArchivo() {
        const limpio = nombreGenerado.textContent
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zA-Z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .toLowerCase();

        return "certificado-" + (limpio || "participacion") + ".pdf";
    }

    botonPdf.addEventListener("click", function () {

        const textoOriginal = botonPdf.innerHTML;

        /* Si las librerías no cargaron, se usa la impresión del navegador */
        if (typeof html2canvas === "undefined" || !window.jspdf) {
            window.print();
            return;
        }

        botonPdf.disabled = true;
        botonPdf.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generando PDF...';

        html2canvas(papel, {
            scale: 2,
            backgroundColor: "#f4ead8",
            useCORS: true
        }).then(function (canvas) {

            const imagen = canvas.toDataURL("image/png");
            const pdf = new window.jspdf.jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4"
            });

            const anchoPagina = pdf.internal.pageSize.getWidth();
            const altoPagina = pdf.internal.pageSize.getHeight();
            const margen = 8;

            const anchoMax = anchoPagina - margen * 2;
            const altoMax = altoPagina - margen * 2;
            const proporcion = canvas.width / canvas.height;

            let ancho = anchoMax;
            let alto = ancho / proporcion;

            if (alto > altoMax) {
                alto = altoMax;
                ancho = alto * proporcion;
            }

            pdf.addImage(imagen, "PNG", (anchoPagina - ancho) / 2, (altoPagina - alto) / 2, ancho, alto);
            pdf.save(nombreArchivo());

        }).catch(function (error) {
            console.error("Error al crear el PDF:", error);
            window.print();
        }).then(function () {
            botonPdf.disabled = false;
            botonPdf.innerHTML = textoOriginal;
        });
    });

    /* ---------- 3. Crear otro certificado ---------- */
    botonNuevo.addEventListener("click", function () {
        resultado.hidden = true;
        resultado.style.display = "";
        form.reset();
        aviso.textContent = "";

        if (tarjetaFormulario) {
            tarjetaFormulario.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        inputNombre.focus();
    });
});