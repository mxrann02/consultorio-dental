/* =========================================================
   JAVASCRIPT - Sonrisa Clara
   Interactividad de la página.
   ========================================================= */

// Avisamos al CSS que JavaScript funciona (si no, todo se ve normal, sin animación)
document.documentElement.classList.add("js");

// Número de WhatsApp: 52 + lada + número, sin espacios
const WHATSAPP = "526531124779";


/* ----- 1. Animación de entrada de la portada ----- */
window.addEventListener("load", () => {
  document.getElementById("inicio").classList.add("cargada");
});
// Por si la página tarda en cargar (fuentes, mapa), mostramos todo a los 1.2 s
setTimeout(() => document.getElementById("inicio").classList.add("cargada"), 1200);


/* ----- 2. Menú de celular ----- */
const botonMenu = document.getElementById("boton-menu");
const navegacion = document.getElementById("navegacion");

botonMenu.addEventListener("click", () => {
  const abierto = navegacion.classList.toggle("abierta");
  botonMenu.setAttribute("aria-expanded", abierto);
});

navegacion.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    navegacion.classList.remove("abierta");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});


/* ----- 3. Línea debajo del menú al bajar ----- */
const encabezado = document.getElementById("encabezado");
window.addEventListener("scroll", () => {
  encabezado.classList.toggle("con-linea", window.scrollY > 10);
});


/* ----- 4. Selector "¿Qué te trae hoy?" ----- */
// Toda la información de cada motivo vive aquí. Para agregar uno nuevo,
// copia un bloque y agrega su botón en el HTML con el mismo data-motivo.
const motivos = {
  dolor: {
    titulo: "Te atendemos hoy mismo",
    texto: "Escríbenos y te damos el primer espacio libre del día. Primero quitamos el dolor; después vemos con calma qué tratamiento necesitas.",
    duracion: "30 a 45 min",
    costo: "Desde $350",
    boton: "Pedir cita urgente",
    mensaje: "Hola, tengo dolor y quisiera una cita urgente"
  },
  limpieza: {
    titulo: "Limpieza dental",
    texto: "Retiramos sarro y manchas, pulimos y revisamos que no haya caries. Lo ideal es hacerla cada seis meses.",
    duracion: "45 min",
    costo: "$500",
    boton: "Agendar limpieza",
    mensaje: "Hola, quiero agendar una limpieza dental"
  },
  blanqueamiento: {
    titulo: "Blanqueamiento en una sesión",
    texto: "Antes revisamos que tus dientes y encías estén sanos. El resultado se ve el mismo día y te damos indicaciones para que dure.",
    duracion: "60 min",
    costo: "$2,500",
    boton: "Agendar blanqueamiento",
    mensaje: "Hola, me interesa el blanqueamiento dental"
  },
  ortodoncia: {
    titulo: "Valoración de ortodoncia",
    texto: "Tomamos fotos y radiografías, te explicamos si te conviene brackets o alineadores y cuánto tiempo tomaría el tratamiento.",
    duracion: "40 min",
    costo: "Valoración sin costo",
    boton: "Agendar valoración",
    mensaje: "Hola, quiero una valoración de ortodoncia"
  },
  ninos: {
    titulo: "Consulta para niños",
    texto: "Vamos a su ritmo: primero conocen el consultorio y los instrumentos. Revisión, limpieza y consejos para cuidar sus dientes en casa.",
    duracion: "30 min",
    costo: "Desde $400",
    boton: "Agendar para mi hijo",
    mensaje: "Hola, quiero agendar una consulta para mi hijo"
  }
};

const opciones = document.querySelectorAll(".opcion");
const detalle = document.getElementById("selector-detalle");

function mostrarMotivo(clave) {
  const m = motivos[clave];
  detalle.classList.add("cambiando");          // desvanece el texto

  setTimeout(() => {
    document.getElementById("detalle-titulo").textContent = m.titulo;
    document.getElementById("detalle-texto").textContent = m.texto;
    document.getElementById("detalle-duracion").textContent = m.duracion;
    document.getElementById("detalle-costo").textContent = m.costo;
    document.getElementById("detalle-boton-texto").textContent = m.boton;
    // El mensaje de WhatsApp cambia según el motivo
    document.getElementById("detalle-boton").href =
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(m.mensaje);
    detalle.classList.remove("cambiando");     // vuelve a aparecer
  }, 200);
}

opciones.forEach((opcion) => {
  opcion.addEventListener("click", () => {
    opciones.forEach((o) => {
      o.classList.remove("activa");
      o.setAttribute("aria-selected", "false");
    });
    opcion.classList.add("activa");
    opcion.setAttribute("aria-selected", "true");
    mostrarMotivo(opcion.dataset.motivo);
  });
});


/* ----- 5. Preguntas frecuentes ----- */
document.querySelectorAll(".pregunta-boton").forEach((boton) => {
  boton.addEventListener("click", () => {
    const respuesta = boton.nextElementSibling;
    const abierta = boton.getAttribute("aria-expanded") === "true";

    boton.setAttribute("aria-expanded", !abierta);
    respuesta.style.maxHeight = abierta ? null : respuesta.scrollHeight + "px";
  });
});


/* ----- 6. Horario: día de hoy y "Abierto ahora" ----- */
// Horario en horas (24 h). null = cerrado. 0 = domingo ... 6 = sábado
const horario = {
  0: null,
  1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19],
  6: [9, 14]
};

// Hora del negocio: siempre usamos la hora de Sonora (America/Hermosillo),
// aunque quien visite la página esté en otra ciudad o en Estados Unidos.
// toLocaleString convierte la hora actual a la zona de Sonora y new Date la vuelve a leer.
const ZONA_NEGOCIO = "America/Hermosillo";
function horaDelNegocio() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: ZONA_NEGOCIO }));
}

const ahora = horaDelNegocio();
const diaHoy = ahora.getDay();
const horaHoy = ahora.getHours() + ahora.getMinutes() / 60;

// Resalta la fila de hoy en la tabla
document.querySelectorAll("#horario tr").forEach((fila) => {
  const dias = fila.dataset.dias.split(",").map(Number);
  if (dias.includes(diaHoy)) fila.classList.add("hoy");
});

// Escribe el estado en la barra de arriba
const estado = document.getElementById("estado-hoy");
const rango = horario[diaHoy];

if (rango && horaHoy >= rango[0] && horaHoy < rango[1]) {
  estado.textContent = "Abierto ahora, hasta las " + rango[1] + ":00";
  estado.classList.add("abierto");
} else {
  estado.textContent = "Cerrado ahora. Puedes dejarnos tu mensaje por WhatsApp";
  estado.classList.add("cerrado");
}
