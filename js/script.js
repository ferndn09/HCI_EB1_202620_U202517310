/**
 * script.js - Lógica interactiva unificada para EduRuta
 * Conecta sin inconsistencias:
 * - index.html (Estudiantes Universitarios)
 * - pantalla2.html (Profesionales Trabajadores)
 * - pantalla3.html (Asistente Educativo)
 */

document.addEventListener("DOMContentLoaded", () => {
  inicializarFiltrosMultiples();
  inicializarGlosarios();
  inicializarSegmentoEstudiantes();
  inicializarSegmentoProfesionales();
  inicializarSegmentoAsistentes();
});

/* ==========================================================================
   1. ARQUITECTURA DE INFORMACIÓN: CLASIFICACIÓN MÚLTIPLE (FILTROS)
   ========================================================================== */
function inicializarFiltrosMultiples() {
  const filterButtons = document.querySelectorAll(".btn-filter");
  const cards = document.querySelectorAll(".info-card");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Actualizar botón activo
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.dataset.filter;

      cards.forEach((card) => {
        if (selectedCategory === "todos" || card.dataset.category === selectedCategory) {
          card.classList.remove("hidden-card");
        } else {
          card.classList.add("hidden-card");
        }
      });
    });
  });
}

/* ==========================================================================
   2. ARQUITECTURA DE INFORMACIÓN: REVELACIÓN (GLOSARIOS TÉCNICOS)
   ========================================================================== */
function inicializarGlosarios() {
  const glossaryButtons = document.querySelectorAll(".btn-glossary");
  if (!glossaryButtons.length) return;

  const diccionarios = {
    // Términos Segmento 1 (Estudiantes)
    syllabus: {
      titulo: "Syllabus",
      definicion:
        "Documento guía de una asignatura que detalla los objetivos de aprendizaje, el cronograma semanal, la bibliografía obligatoria y los criterios de evaluación."
    },
    rubrica: {
      titulo: "Rúbrica Analítica",
      definicion:
        "Matriz de valoración que desglosa los criterios específicos de un trabajo académico y describe los niveles de desempeño esperados para cada puntaje."
    },
    asincrono: {
      titulo: "Aprendizaje Asíncrono",
      definicion:
        "Modalidad de estudio en la que el estudiante accede a lecturas, videos y actividades a su propio ritmo sin necesidad de coincidir en horario con el docente."
    },
    microcredencial: {
      titulo: "Microcredencial",
      definicion:
        "Certificación digital breve y verificable que acredita el dominio de una competencia práctica específica aplicable al mundo laboral."
    },
    // Términos Segmento 3 (Asistente Educativo)
    andamiaje: {
      titulo: "Andamiaje Cognitivo",
      definicion:
        "Apoyo temporal y estructurado que brinda el asistente educativo al estudiante para resolver una tarea compleja, retirándolo gradualmente conforme gana autonomía."
    },
    formativa: {
      titulo: "Evaluación Formativa",
      definicion:
        "Proceso continuo de retroalimentación durante el aprendizaje que permite detectar dificultades a tiempo y ajustar las estrategias de enseñanza antes del examen final."
    },
    invertida: {
      titulo: "Aula Invertida (Flipped Classroom)",
      definicion:
        "Enfoque pedagógico donde los estudiantes revisan los conceptos teóricos en casa y aprovechan el tiempo presencial para debates, práctica guiada y resolución de dudas."
    },
    dua: {
      titulo: "Diseño Universal para el Aprendizaje (DUA)",
      definicion:
        "Marco educativo que ofrece múltiples formas de representación, expresión y motivación para garantizar que todos los estudiantes puedan aprender sin barreras."
    }
  };

  glossaryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      glossaryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const termKey = btn.dataset.term;
      const data = diccionarios[termKey];
      if (!data) return;

      // Detectar si estamos en Estudiantes o Asistente
      const tituloEl =
        document.getElementById("glosario-est-titulo") ||
        document.getElementById("glosario-asis-titulo");
      const defEl =
        document.getElementById("glosario-est-definicion") ||
        document.getElementById("glosario-asis-definicion");

      if (tituloEl && defEl) {
        tituloEl.textContent = data.titulo;
        defEl.textContent = data.definicion;
      }
    });
  });
}

/* ==========================================================================
   3. SEGMENTO 1: ESTUDIANTES UNIVERSITARIOS (index.html)
   ========================================================================== */
function inicializarSegmentoEstudiantes() {
  const btnComparar = document.getElementById("btn-iniciar-comparacion");
  if (!btnComparar) return;

  const boxPrevencion = document.getElementById("box-prevencion-est");
  const checkConfirmar = document.getElementById("check-confirmar-est");
  const btnSeguir = document.getElementById("btn-seguir-modificando-est");
  const loaderBox = document.getElementById("loader-est");
  const loaderBar = document.getElementById("loader-est-bar");
  const loaderPct = document.getElementById("loader-est-porcentaje");
  const resultadoBox = document.getElementById("resultado-est");
  const btnCancelar = document.getElementById("btn-cancelar-est");

  let intervalId = null;

  // Paso 1: Prevención de errores al presionar "Comparar"
  btnComparar.addEventListener("click", () => {
    checkConfirmar.checked = false;
    boxPrevencion.classList.remove("hidden");
  });

  // Opción: Seguir modificando
  btnSeguir.addEventListener("click", () => {
    boxPrevencion.classList.add("hidden");
    document.getElementById("est-tema").focus();
  });

  // Paso 2: Al marcar el check de confirmación, mostrar barra de carga (Visibilidad del estado)
  checkConfirmar.addEventListener("change", () => {
    if (!checkConfirmar.checked) return;

    boxPrevencion.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    loaderBox.classList.remove("hidden");

    let progreso = 0;
    loaderBar.style.width = "0%";
    loaderPct.textContent = "0%";

    clearInterval(intervalId);
    intervalId = setInterval(() => {
      progreso += 20;
      loaderBar.style.width = `${progreso}%`;
      loaderPct.textContent = `${progreso}%`;

      if (progreso >= 100) {
        clearInterval(intervalId);
        setTimeout(() => {
          loaderBox.classList.add("hidden");
          mostrarResultadoEstudiantes();
        }, 250);
      }
    }, 180);
  });

  function mostrarResultadoEstudiantes() {
    const tema = document.getElementById("est-tema").value;
    const esfuerzo = document.getElementById("est-esfuerzo").value;
    const conocimientos =
      document.getElementById("est-conocimientos").value.trim() ||
      "Competencias transversales base";
    const horario = document.getElementById("est-horario").value.trim();

    resultadoBox.innerHTML = `
      <h3>✓ Comparación Académica Lista</h3>
      <ul class="result-list">
        <li><span class="prioridad-alta">Tema de interés seleccionado:</span> ${escapeHTML(tema)}</li>
        <li><span class="prioridad-alta">Tipo de esfuerzo requerido:</span> ${escapeHTML(esfuerzo)}</li>
        <li><strong>Conocimientos útiles a aplicar:</strong> ${escapeHTML(conocimientos)}</li>
        ${
          horario
            ? `<li class="campo-opcional">Horario preferido registrado: ${escapeHTML(horario)}</li>`
            : ""
        }
      </ul>
    `;
    resultadoBox.classList.remove("hidden");
  }

  // Autonomía: Cancelar comparación en cualquier momento
  btnCancelar.addEventListener("click", () => {
    clearInterval(intervalId);
    checkConfirmar.checked = false;
    boxPrevencion.classList.add("hidden");
    loaderBox.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    resultadoBox.innerHTML = "";
    document.getElementById("est-tema").focus();
  });
}

/* ==========================================================================
   4. SEGMENTO 2: PROFESIONALES TRABAJADORES (pantalla2.html)
   ========================================================================== */
function inicializarSegmentoProfesionales() {
  // Revelación: Traducir dictado por voz a texto debajo de cada progreso
  const voiceButtons = document.querySelectorAll(".btn-voice-toggle");
  voiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const transcriptEl = document.getElementById(targetId);
      if (!transcriptEl) return;

      const isHidden = transcriptEl.classList.toggle("hidden");
      btn.textContent = isHidden
        ? "Traducir dictado por voz a texto"
        : "Ocultar transcripción de voz";
    });
  });

  const btnProgreso = document.getElementById("btn-iniciar-progreso");
  if (!btnProgreso) return;

  const boxPrevencion = document.getElementById("box-prevencion-prof");
  const checkConfirmar = document.getElementById("check-confirmar-prof");
  const btnSeguir = document.getElementById("btn-seguir-modificando-prof");
  const loaderBox = document.getElementById("loader-prof");
  const spinnerIcon = document.getElementById("spinner-prof");
  const statusTexto = document.getElementById("status-prof-texto");
  const resultadoBox = document.getElementById("resultado-prof");
  const btnCancelar = document.getElementById("btn-cancelar-prof");

  let timeoutId = null;

  btnProgreso.addEventListener("click", () => {
    checkConfirmar.checked = false;
    boxPrevencion.classList.remove("hidden");
  });

  btnSeguir.addEventListener("click", () => {
    boxPrevencion.classList.add("hidden");
    document.getElementById("prof-actividad").focus();
  });

  // Visibilidad del estado: Icono de carga diciendo "Cargado correctamente"
  checkConfirmar.addEventListener("change", () => {
    if (!checkConfirmar.checked) return;

    boxPrevencion.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    spinnerIcon.classList.remove("loaded");
    statusTexto.textContent = "Cargando métricas de progreso...";
    loaderBox.classList.remove("hidden");

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      spinnerIcon.classList.add("loaded");
      statusTexto.textContent = "Cargado correctamente";
      mostrarResultadoProfesionales();
    }, 900);
  });

  function mostrarResultadoProfesionales() {
    const actividad = document.getElementById("prof-actividad").value;
    const nivel = document.getElementById("prof-nivel").value;
    const meta =
      document.getElementById("prof-meta").value.trim() || "30 minutos diarios";
    const area = document.getElementById("prof-area").value.trim();

    let faltante = "2 horas restantes (2 módulos)";
    if (actividad.includes("Power BI")) faltante = "6 horas restantes (6 módulos)";
    if (actividad.includes("OKR")) faltante = "45 minutos restantes (Evaluación final)";

    resultadoBox.innerHTML = `
      <h3>Resumen de Progreso Profesional</h3>
      <ul class="result-list">
        <li><span class="prioridad-alta">Actividad y último progreso:</span> ${escapeHTML(actividad)}</li>
        <li><span class="prioridad-alta">Nivel certificado actual:</span> ${escapeHTML(nivel)}</li>
        <li><strong>Cuánto te falta para acabar:</strong> ${faltante} (Ritmo: ${escapeHTML(meta)})</li>
        ${
          area
            ? `<li class="campo-opcional">Área registrada: ${escapeHTML(area)}</li>`
            : ""
        }
      </ul>
    `;
    resultadoBox.classList.remove("hidden");
  }

  // Autonomía: Cancelar consulta
  btnCancelar.addEventListener("click", () => {
    clearTimeout(timeoutId);
    checkConfirmar.checked = false;
    boxPrevencion.classList.add("hidden");
    loaderBox.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    resultadoBox.innerHTML = "";
    document.getElementById("prof-actividad").focus();
  });
}

/* ==========================================================================
   5. SEGMENTO 3: ASISTENTE EDUCATIVO (pantalla3.html)
   ========================================================================== */
function inicializarSegmentoAsistentes() {
  const btnAsistente = document.getElementById("btn-iniciar-asistente");
  if (!btnAsistente) return;

  const boxPrevencion = document.getElementById("box-prevencion-asis");
  const checkConfirmar = document.getElementById("check-confirmar-asis");
  const btnSeguir = document.getElementById("btn-seguir-modificando-asis");
  const loaderBox = document.getElementById("loader-asis");
  const loaderBar = document.getElementById("loader-asis-bar");
  const loaderPct = document.getElementById("loader-asis-porcentaje");
  const resultadoBox = document.getElementById("resultado-asis");
  const btnCancelar = document.getElementById("btn-cancelar-asis");

  let intervalId = null;

  btnAsistente.addEventListener("click", () => {
    checkConfirmar.checked = false;
    boxPrevencion.classList.remove("hidden");
  });

  btnSeguir.addEventListener("click", () => {
    boxPrevencion.classList.add("hidden");
    document.getElementById("asis-area").focus();
  });

  checkConfirmar.addEventListener("change", () => {
    if (!checkConfirmar.checked) return;

    boxPrevencion.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    loaderBox.classList.remove("hidden");

    let progreso = 0;
    loaderBar.style.width = "0%";
    loaderPct.textContent = "0%";

    clearInterval(intervalId);
    intervalId = setInterval(() => {
      progreso += 25;
      loaderBar.style.width = `${progreso}%`;
      loaderPct.textContent = `${progreso}%`;

      if (progreso >= 100) {
        clearInterval(intervalId);
        setTimeout(() => {
          loaderBox.classList.add("hidden");
          mostrarResultadoAsistente();
        }, 250);
      }
    }, 180);
  });

  function mostrarResultadoAsistente() {
    const area = document.getElementById("asis-area").value;
    const nivel = document.getElementById("asis-nivel").value;
    const herramientas =
      document.getElementById("asis-herramientas").value.trim() ||
      "Guía de acompañamiento estándar";
    const aula = document.getElementById("asis-aula").value.trim();

    resultadoBox.innerHTML = `
      <h3>✓ Guía de Asistencia Educativa Generada</h3>
      <ul class="result-list">
        <li><span class="prioridad-alta">Área de apoyo académico:</span> ${escapeHTML(area)}</li>
        <li><span class="prioridad-alta">Nivel de acompañamiento:</span> ${escapeHTML(nivel)}</li>
        <li><strong>Herramientas pedagógicas a aplicar:</strong> ${escapeHTML(herramientas)}</li>
        ${
          aula
            ? `<li class="campo-opcional">Ubicación / Aula: ${escapeHTML(aula)}</li>`
            : ""
        }
      </ul>
    `;
    resultadoBox.classList.remove("hidden");
  }

  btnCancelar.addEventListener("click", () => {
    clearInterval(intervalId);
    checkConfirmar.checked = false;
    boxPrevencion.classList.add("hidden");
    loaderBox.classList.add("hidden");
    resultadoBox.classList.add("hidden");
    resultadoBox.innerHTML = "";
    document.getElementById("asis-area").focus();
  });
}

/* ==========================================================================
   UTILIDAD DE SEGURIDAD PARA RENDERIZADO DE TEXTO
   ========================================================================== */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}