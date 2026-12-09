// ============================================
// CALENDARIO DE ADVIENTO DE ONA
// ============================================


// ============================================
// 1. LOS 24 REGALOS
// ============================================

const regalos = [
    {
        emoji: "❤️",
        titulo: "El comienzo de algo bonito",
        texto: "Empieza un mes nuevo y quiero que sea mágico para ti.\n\nHe hecho esto especialmente pensando en ti, para acompañarte día a día con pequeños detalles que sumen, te saquen una sonrisa o te hagan sentir muy cerca, incluso cuando la rutina apriete o estemos lejos. No hace falta que sea un mes perfecto para que sea especial, basta con que tenga momentos que se queden, de esos que nos hagan mirar atrás dentro de unos años.\n\nHoy arranca el día 1. Disfrútalo."
    },
    {
        emoji: "🎧",
        titulo: "15 canciones para ti",
        texto: "Hoy toca ponerle música al día."
    },
    {
        emoji: "✨",
        titulo: "Rasca y gana",
        texto: "Hay algo escondido aquí para ti."
    },
    {
        emoji: "🃏",
        titulo: "Busca la pareja",
        texto: "Hoy toca jugar un ratito."
    },
    {
        emoji: "💍",
        titulo: "Un día muy especial",
        texto: "Hoy es un día muy especial: ¡se casan mi padre y Ruth! ❤️\n\nHoy empieza una nueva etapa para ellos y tenemos la suerte de poder compartirla juntos. Lo más importante es disfrutar de cada momento, reír, emocionarnos, hacernos muchísimas fotos y guardar cada instante en nuestra memoria.\n\nQue sea un día lleno de alegría, cariño y momentos que recordemos siempre. Y esto no acaba aquí: con el paso de los días se actualizará este apartado con las fotos, anécdotas y momentos más bonitos de la boda, para que podamos volver a vivirlos siempre que queramos."
    },
    {
        emoji: "🎊",
        titulo: "Hace un año",
        texto: "Hoy hace un año de aquella noche."
    },
    {
        emoji: "🎡",
        titulo: "La ruleta de las citas",
        texto: "Hoy el destino decide tu próxima cita."
    },
    {
        emoji: "💭",
        titulo: "¿Cuánto recuerdas?",
        texto: "Hoy toca poner a prueba tu memoria."
    },
    {
        emoji: "💆",
        titulo: "Masaje y cosquis",
        texto: "Hoy tienes un vale muy especial."
    },
    {
        emoji: "🌴",
        titulo: "Málaga, nuestro tercer viaje",
        texto: "Hoy toca recordar nuestro tercer viaje juntos."
    },
    {
        emoji: "🎶",
        titulo: "Nuestra canción",
        texto: "Hoy toca escuchar una canción que me recuerde a nosotros."
    },
    {
        emoji: "🌹",
        titulo: "Una rosa para ti",
        texto: "Hoy florece algo especial para ti."
    },
    {
        emoji: "💗",
        titulo: "13 motivos",
        texto: "Hoy va por este día 13 y por los muchísimos motivos que me hacen quererte cada día un poco más."
    },
    {
        emoji: "🌟",
        titulo: "Mi persona favorita",
        texto: "Entre tantas personas, qué suerte haber coincidido contigo."
    },
    {
        emoji: "📸",
        titulo: "Otro recuerdo",
        texto: "Uno de mis planes favoritos sigue siendo compartir contigo cualquiera de nuestros días."
    },
    {
        emoji: "⛵",
        titulo: "Menorca, nuestro primer viaje",
        texto: "Hoy toca recordar nuestro primer viaje juntos."
    },
    {
        emoji: "💌",
        titulo: "Palabras bonitas",
        texto: "Contigo, hasta los días normales se convierten en especiales."
    },
    {
        emoji: "☕",
        titulo: "Una cita calentita",
        texto: "Vale por un chocolate caliente y un rato juntos."
    },
    {
        emoji: "🫶",
        titulo: "Gracias por existir",
        texto: "Gracias por cada abrazo, cada risa y cada momento compartido."
    },
    {
        emoji: "🎬",
        titulo: "Nuestro plan",
        texto: "Tenemos pendiente una aventura juntos. ¡La elegiremos entre los dos!"
    },
    {
        emoji: "🌷",
        titulo: "Un día especial",
        texto: "Hoy quiero recordarte que eres una de las mejores partes de mi vida."
    },
    {
        emoji: "💝",
        titulo: "Un vale especial",
        texto: "Vale por una cita sorpresa organizada por mí."
    },
    {
        emoji: "❤️",
        titulo: "Ya casi es Navidad",
        texto: "Solo queda un día para nuestra última sorpresa. Te quiero muchísimo."
    },
    {
        emoji: "🎄",
        titulo: "Feliz Navidad, Ona",
        texto: "Este calendario termina aquí, pero nuestra historia sigue. ¡Te quiero muchísimo! ❤️"
    }
];


// ============================================
// 2. DESBLOQUEO DE LOS REGALOS
// ============================================

// IMPORTANTE: Antes de publicar la web, cambia MODO_PRUEBA a false.
const MODO_PRUEBA = false;
const DIA_PRUEBA = 24;

function obtenerDiaDisponible() {

    if (MODO_PRUEBA) {
        return DIA_PRUEBA;
    }

    const ahora = new Date();
    const año = ahora.getFullYear();
    const mes = ahora.getMonth();
    const dia = ahora.getDate();

    if (año < 2026 || (año === 2026 && mes < 11)) {
        return 0;
    }

    if (año > 2026 || (año === 2026 && mes > 11)) {
        return 24;
    }

    return Math.min(dia, 24);
}


// ============================================
// 3. MEMORIA Y PROGRESO DE REGALOS
// ============================================

const CLAVE_REGALOS_ABIERTOS = "ona_regalos_abiertos_2026_v1";

function obtenerRegalosAbiertos() {

    try {

        const guardados = JSON.parse(
            localStorage.getItem(CLAVE_REGALOS_ABIERTOS)
        );

        if (!Array.isArray(guardados)) {
            return [];
        }

        return [...new Set(
            guardados.filter(indice =>
                Number.isInteger(indice) &&
                indice >= 0 &&
                indice < regalos.length
            )
        )];

    } catch (error) {

        return [];

    }

}


function guardarRegaloAbierto(indice) {

    const abiertos = obtenerRegalosAbiertos();

    if (!abiertos.includes(indice)) {

        abiertos.push(indice);

        try {

            localStorage.setItem(
                CLAVE_REGALOS_ABIERTOS,
                JSON.stringify(abiertos)
            );

        } catch (error) {

            console.warn("No se pudo guardar el progreso.", error);

        }

    }

    actualizarProgreso();
    actualizarCasillas();

}


function actualizarProgreso() {

    const abiertos = obtenerRegalosAbiertos();
    const cantidad = abiertos.length;
    const porcentaje = (cantidad / regalos.length) * 100;

    const texto = document.getElementById("textoProgreso");
    const barra = document.getElementById("barraProgreso");

    if (texto) {
        texto.textContent = `${cantidad} de ${regalos.length} regalos descubiertos`;
    }

    if (barra) {
        barra.style.width = `${porcentaje}%`;
    }

}


// ============================================
// 4. CREAR LAS 24 CASILLAS
// ============================================

const rejilla = document.getElementById("rejilla");

if (rejilla) {

    regalos.forEach((regalo, indice) => {

        const dia = indice + 1;

        const casilla = document.createElement("button");

        casilla.className = "casilla";
        casilla.type = "button";

        casilla.innerHTML = `
            <div class="regalo-3d">

                <div class="lazo">
                    <span></span>
                    <span></span>
                </div>

                <div class="tapa-regalo">
                    <div class="cinta-tapa"></div>
                </div>

                <div class="cuerpo-regalo">
                    <div class="cinta-vertical"></div>
                    <div class="cinta-horizontal"></div>
                </div>

            </div>

            <span class="numero-dia">
                ${String(dia).padStart(2, "0")}
            </span>

            <span class="texto-dia estado-dia"></span>
        `;

        casilla.addEventListener("click", () => {

            if (dia > obtenerDiaDisponible()) {
                return;
            }

            abrirRegalo(indice, casilla);

        });

        rejilla.appendChild(casilla);

    });

}


// ============================================
// 5. ACTUALIZAR EL ESTADO DE LAS CASILLAS
// ============================================

function actualizarCasillas() {

    const diaDisponible = obtenerDiaDisponible();
    const regalosAbiertos = obtenerRegalosAbiertos();
    const casillas = document.querySelectorAll(".casilla");

    casillas.forEach((casilla, indice) => {

        const dia = indice + 1;
        const bloqueada = dia > diaDisponible;
        const descubierto = regalosAbiertos.includes(indice);

        casilla.disabled = bloqueada;
        casilla.classList.toggle("bloqueada", bloqueada);
        casilla.classList.toggle("descubierto", descubierto);

        const estado = casilla.querySelector(".estado-dia");

        if (estado) {

            if (bloqueada) {
                estado.textContent = "CERRADO";
            } else if (descubierto) {
                estado.textContent = "DESCUBIERTO";
            } else {
                estado.textContent = "DESCUBRIR";
            }

        }

    });

}


actualizarCasillas();
actualizarProgreso();

setInterval(actualizarCasillas, 60000);


// ============================================
// 6. ABRIR REGALOS CON ANIMACIÓN
// ============================================

function abrirRegalo(indice, casilla) {

    const regalo = regalos[indice];

    if (!regalo || !casilla) {
        return;
    }

    const yaEstabaAbierto = obtenerRegalosAbiertos().includes(indice);

    guardarRegaloAbierto(indice);

    document.querySelectorAll(".casilla.abriendo").forEach(elemento => {
        elemento.classList.remove("abriendo");
    });

    if (!yaEstabaAbierto) {
        casilla.classList.add("abriendo");
    }

    const retraso = yaEstabaAbierto ? 0 : 850;

    setTimeout(() => {

        const titulo = document.getElementById("regaloTitulo");
        const texto = document.getElementById("regaloTexto");
        const ventana = document.getElementById("ventana");

        if (indice === 1) {
            abrirExperienciaPlaylist();
            return;
        }

        if (indice === 3) {
            abrirExperienciaMemoria();
            return;
        }

        if (indice === 5) {
            abrirExperienciaCarta();
            return;
        }

        if (indice === 2) {
            abrirExperienciaRasca();
            return;
        }

        if (indice === 22) {
            abrirExperienciaParis();
            return;
        }

        if (indice === 15) {
            abrirExperienciaMenorca();
            return;
        }

        if (indice === 9) {
            abrirExperienciaMalaga();
            return;
        }

        if (indice === 6) {
            abrirExperienciaRuleta();
            return;
        }

        if (indice === 11) {
            abrirExperienciaRosa();
            return;
        }

        if (indice === 7) {
            abrirExperienciaQuiz();
            return;
        }

        if (indice === 8) {
            abrirExperienciaMasaje();
            return;
        }

        if (indice === 10) {
            abrirExperienciaCancion();
            return;
        }

        if (titulo && texto && ventana) {

            titulo.textContent = regalo.titulo;
            texto.textContent = regalo.texto;

            const estiloCasilla = window.getComputedStyle(casilla);
            const iconoModal = document.querySelector(".icono-grande .icono-regalo");

            if (iconoModal) {
                [
                    "--gift-light",
                    "--gift-main",
                    "--gift-dark",
                    "--ribbon-light",
                    "--ribbon-main"
                ].forEach(variable => {
                    iconoModal.style.setProperty(
                        variable,
                        estiloCasilla.getPropertyValue(variable).trim()
                    );
                });
            }

            ventana.classList.add("activa");

        }

    }, retraso);

}


// ============================================
// 7. CERRAR REGALOS
// ============================================

function cerrarRegalo() {

    const ventana = document.getElementById("ventana");

    if (ventana) {
        ventana.classList.remove("activa");
    }

}

const botonCerrar = document.getElementById("cerrar");

if (botonCerrar) {
    botonCerrar.addEventListener("click", cerrarRegalo);
}

const ventanaRegalo = document.getElementById("ventana");

if (ventanaRegalo) {
    ventanaRegalo.addEventListener("click", (evento) => {
        if (evento.target.id === "ventana") {
            cerrarRegalo();
        }
    });
}


// ============================================
// 8. CAMBIAR DE LA PORTADA AL CALENDARIO
// ============================================

const portada = document.getElementById("portada");
const calendario = document.getElementById("calendario");
const botonEntrar = document.getElementById("entrarCalendario");

if (botonEntrar && portada && calendario) {

    botonEntrar.addEventListener("click", () => {

        portada.classList.add("oculta");

        setTimeout(() => {

            portada.style.display = "none";
            calendario.classList.add("activo");

            window.scrollTo({
                top: 0,
                behavior: "auto"
            });

        }, 600);

    });

}


// ============================================
// 9. VOLVER A LA PORTADA
// ============================================

const botonVolver = document.getElementById("volverPortada");

if (botonVolver && portada && calendario) {

    botonVolver.addEventListener("click", () => {

        calendario.classList.remove("activo");
        portada.style.display = "flex";
        portada.classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

    });

}


// ============================================
// 10. NIEVE Y PARTÍCULAS DORADAS
// ============================================

const canvasNieve = document.getElementById("nieve");

if (canvasNieve) {

    const contextoNieve = canvasNieve.getContext("2d");

    let copos = [];
    let lucesDoradas = [];
    let anchoPantalla = window.innerWidth;
    let altoPantalla = window.innerHeight;

    function ajustarNieve() {

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        anchoPantalla = window.innerWidth;
        altoPantalla = window.innerHeight;

        canvasNieve.width = anchoPantalla * ratio;
        canvasNieve.height = altoPantalla * ratio;

        canvasNieve.style.width = anchoPantalla + "px";
        canvasNieve.style.height = altoPantalla + "px";

        contextoNieve.setTransform(ratio, 0, 0, ratio, 0, 0);

        copos = Array.from({ length: 170 }, () => ({
            x: Math.random() * anchoPantalla,
            y: Math.random() * altoPantalla,
            radio: Math.random() * 2.8 + 0.7,
            velocidad: Math.random() * 1.8 + 0.7,
            viento: Math.random() * 0.7 - 0.35,
            fase: Math.random() * Math.PI * 2,
            opacidad: Math.random() * 0.55 + 0.35
        }));

        lucesDoradas = Array.from({ length: 45 }, () => ({
            x: Math.random() * anchoPantalla,
            y: Math.random() * altoPantalla,
            radio: Math.random() * 2.5 + 1,
            fase: Math.random() * Math.PI * 2,
            velocidad: Math.random() * 0.025 + 0.008
        }));

    }

    function dibujarNieve(tiempo) {

        contextoNieve.clearRect(0, 0, anchoPantalla, altoPantalla);

        copos.forEach(copo => {

            contextoNieve.beginPath();
            contextoNieve.arc(copo.x, copo.y, copo.radio, 0, Math.PI * 2);
            contextoNieve.fillStyle = `rgba(255,255,255,${copo.opacidad})`;
            contextoNieve.shadowBlur = 9;
            contextoNieve.shadowColor = "#ffffff";
            contextoNieve.fill();

            copo.y += copo.velocidad;
            copo.x += copo.viento + Math.sin(tiempo * 0.001 + copo.fase) * 0.35;

            if (copo.y > altoPantalla + 10) {
                copo.y = -10;
                copo.x = Math.random() * anchoPantalla;
            }

            if (copo.x > anchoPantalla + 10) {
                copo.x = -10;
            }

            if (copo.x < -10) {
                copo.x = anchoPantalla + 10;
            }

        });

        lucesDoradas.forEach(luz => {

            luz.fase += luz.velocidad;

            const brillo = (Math.sin(luz.fase) + 1) / 2;
            const radio = luz.radio * (0.5 + brillo);

            contextoNieve.beginPath();
            contextoNieve.arc(luz.x, luz.y, radio, 0, Math.PI * 2);
            contextoNieve.fillStyle = `rgba(255,215,135,${brillo * 0.9})`;
            contextoNieve.shadowBlur = 18;
            contextoNieve.shadowColor = "#f5c76d";
            contextoNieve.fill();

            if (brillo > 0.85) {

                contextoNieve.strokeStyle = `rgba(255,225,160,${brillo})`;
                contextoNieve.lineWidth = 1;

                contextoNieve.beginPath();
                contextoNieve.moveTo(luz.x - 5, luz.y);
                contextoNieve.lineTo(luz.x + 5, luz.y);
                contextoNieve.moveTo(luz.x, luz.y - 5);
                contextoNieve.lineTo(luz.x, luz.y + 5);
                contextoNieve.stroke();

            }

        });

        contextoNieve.shadowBlur = 0;

        requestAnimationFrame(dibujarNieve);

    }

    ajustarNieve();
    window.addEventListener("resize", ajustarNieve);
    requestAnimationFrame(dibujarNieve);

}


// Helper para gesto táctil horizontal en recorridos
function activarSwipeHorizontal(contenedor, alIzquierda, alDerecha) {
    if (!contenedor) return;
    let inicioX = 0;
    let inicioY = 0;

    contenedor.addEventListener("touchstart", (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        inicioX = e.touches[0].clientX;
        inicioY = e.touches[0].clientY;
    }, { passive: true });

    contenedor.addEventListener("touchend", (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const deltaX = e.changedTouches[0].clientX - inicioX;
        const deltaY = e.changedTouches[0].clientY - inicioY;

        if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
            if (deltaX < 0 && typeof alIzquierda === "function") {
                alIzquierda();
            } else if (deltaX > 0 && typeof alDerecha === "function") {
                alDerecha();
            }
        }
    }, { passive: true });
}


// ============================================
// 11. EXPERIENCIA ESPECIAL: PARÍS (DÍA 23)
// ============================================

const recuerdosParis = [
    { capitulo: "EL COMIENZO", titulo: "Y por fin, París", texto: "Todo viaje especial empieza con ese cosquilleo de no saber exactamente qué nos espera. Este era el principio de unos días que se quedarían con nosotros." },
    { capitulo: "PRIMEROS MOMENTOS", titulo: "Las pequeñas pausas", texto: "También forman parte del viaje las comidas, las paradas y esos ratitos en los que simplemente disfrutamos de estar allí." },
    { capitulo: "LA CIUDAD DE LOS SUEÑOS", titulo: "La primera mirada a la Torre Eiffel", texto: "Por mucho que la hayas visto en fotografías, tenerla delante es otra cosa. París empezaba a hacerse realidad." },
    { capitulo: "DESCUBRIENDO PARÍS", titulo: "Cada rincón tenía algo", texto: "Fachadas, calles y edificios que parecían sacados de una película. No hacía falta correr: todo era parte de la aventura." },
    { capitulo: "DESCUBRIENDO PARÍS", titulo: "Perdernos para encontrarnos", texto: "Caminar sin dejar de mirar hacia arriba, descubrir una calle nueva y guardar otra imagen en la memoria." },
    { capitulo: "UN RECUERDO JUNTOS", titulo: "Nosotros y París", texto: "Una foto para recordar que estuvimos allí. La ciudad era preciosa, pero lo mejor de aquel momento era compartirlo contigo." },
    { capitulo: "ICONOS DE PARÍS", titulo: "El Arco del Triunfo", texto: "Otro de esos lugares que impresionan incluso antes de llegar. París parecía tener una sorpresa distinta en cada esquina." },
    { capitulo: "SABORES DEL VIAJE", titulo: "Un capricho dulce", texto: "Porque los viajes también se recuerdan por lo que probamos. Una pausa rica entre tantas caminatas." },
    { capitulo: "ARQUITECTURA", titulo: "París en cada fachada", texto: "La ciudad tenía una belleza especial incluso en los momentos más cotidianos. Todo parecía digno de una fotografía." },
    { capitulo: "PASEANDO", titulo: "Un instante para detenerse", texto: "Entre monumentos y calles, también hubo tiempo para observar, descansar y disfrutar del ambiente." },
    { capitulo: "RECUERDOS", titulo: "Pequeños detalles que se quedan", texto: "A veces una imagen, una placa o un rincón cualquiera termina convirtiéndose en parte de la historia del viaje." },
    { capitulo: "NUESTRAS TONTERÍAS", titulo: "Un recuerdo para llevar", texto: "De esos pequeños detalles que hacen ilusión y que, al volver a verlos, te transportan directamente a aquel día." },
    { capitulo: "LO MEJOR DEL VIAJE", titulo: "Tu compañía", texto: "Da igual el lugar: compartir estos momentos contigo siempre hace que todo sea más bonito." },
    { capitulo: "LA TARDE", titulo: "La ciudad seguía sorprendiéndonos", texto: "Y nosotros seguíamos descubriendo rincones, haciendo fotos y sumando recuerdos sin darnos cuenta." },
    { capitulo: "ARTE Y BELLEZA", titulo: "Un lugar lleno de historia", texto: "París tiene esa capacidad de hacer que hasta entrar en un edificio sea una experiencia." },
    { capitulo: "MONTMARTRE Y MÁS", titulo: "Una ciudad para mirar despacio", texto: "Sus edificios, sus detalles y sus calles nos regalaron algunas de las imágenes más bonitas del viaje." },
    { capitulo: "UN RESPIRO", titulo: "Un momento de calma", texto: "Después de tanto caminar, cualquier pausa se agradecía. Y todavía quedaban muchas cosas por descubrir." },
    { capitulo: "ANÉCDOTAS", titulo: "El calor también fue protagonista", texto: "Si hay algo que no se nos va a olvidar es el calor que hacía. Hubo momentos en los que encontrar algo fresquito era casi una misión." },
    { capitulo: "PARÍS MONUMENTAL", titulo: "Notre-Dame", texto: "Otro lugar impresionante que pudimos ver juntos. Cada parada añadía una página más a nuestro pequeño viaje." },
    { capitulo: "PARÍS MONUMENTAL", titulo: "Un interior que impresiona", texto: "La luz, la altura y todos los detalles. Hay sitios que te hacen bajar la voz casi sin darte cuenta." },
    { capitulo: "EL LOUVRE", titulo: "Un museo inmenso", texto: "Hasta los espacios que conectan las salas parecían obras de arte. París tenía belleza por todas partes." },
    { capitulo: "EL LOUVRE", titulo: "Perdernos entre obras", texto: "Un lugar imposible de abarcar en una sola visita, pero perfecto para guardar unas cuantas imágenes inolvidables." },
    { capitulo: "UN MOMENTO ICÓNICO", titulo: "La Mona Lisa", texto: "Una de esas obras que tantas veces habíamos visto y que por fin teníamos delante. Otro recuerdo de aquel día." },
    { capitulo: "NOSOTROS", titulo: "Mi parte favorita del paisaje", texto: "Entre tanta gente y tantos lugares, me quedo con esta imagen de nosotros. Porque al final, el recuerdo más importante eres tú." },
    { capitulo: "EL SENA", titulo: "Cuando el día se iba apagando", texto: "La luz cambiaba, el ritmo se calmaba y París empezaba a enseñarnos otra de sus caras." },
    { capitulo: "EL SENA", titulo: "Un paseo sobre el agua", texto: "Ver la ciudad desde el río fue una forma distinta de disfrutarla. Un momento para mirar alrededor y guardar el paisaje." },
    { capitulo: "PARÍS DE NOCHE", titulo: "La ciudad se iluminaba", texto: "Y todavía quedaba magia. Las calles, las luces y la Torre Eiffel nos regalaron una París completamente diferente." },
    { capitulo: "UN RECUERDO NUESTRO", titulo: "Otra foto que me guardo", texto: "No sé cuántas fotografías hicimos, pero sí sé que me encanta tener recuerdos así contigo." },
    { capitulo: "BATEAUX MOUCHES", titulo: "La famosa botella de agua", texto: "Y cómo olvidar el calor en el Bateaux Mouches… ¡y aquella botella de agua que acabé cogiendo a una familia! Una anécdota que merece quedarse para siempre." },
    { capitulo: "BATEAUX MOUCHES", titulo: "París desde el Sena", texto: "El río, la ciudad y nosotros. De esos momentos en los que te gustaría poder parar el tiempo un ratito más." },
    { capitulo: "EL REGRESO", titulo: "Volver con la maleta llena", texto: "Tocaba despedirse, pero nos llevábamos mucho más que fotografías: conversaciones, risas, cansancio y recuerdos compartidos." }
];

const experienciaParis = document.getElementById("experienciaParis");
const parisPortada = document.getElementById("parisPortada");
const parisRecorrido = document.getElementById("parisRecorrido");
const parisFinal = document.getElementById("parisFinal");
const parisFoto = document.getElementById("parisFoto");
let indiceParis = 0;

function abrirExperienciaParis() {
    if (!experienciaParis) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaParis.classList.add("activa");
    experienciaParis.setAttribute("aria-hidden", "false");
    document.body.classList.add("paris-abierto");
    mostrarPortadaParis();
    experienciaParis.scrollTop = 0;
}

function cerrarExperienciaParis() {
    if (!experienciaParis) return;
    experienciaParis.classList.remove("activa");
    experienciaParis.setAttribute("aria-hidden", "true");
    document.body.classList.remove("paris-abierto");
}

function mostrarPortadaParis() {
    parisPortada.hidden = false;
    parisRecorrido.hidden = true;
    parisFinal.hidden = true;
    experienciaParis.scrollTop = 0;
}

function iniciarRecorridoParis() {
    indiceParis = 0;
    parisPortada.hidden = true;
    parisRecorrido.hidden = false;
    parisFinal.hidden = true;
    pintarRecuerdoParis();
    experienciaParis.scrollTop = 0;
}

function pintarRecuerdoParis() {
    const recuerdo = recuerdosParis[indiceParis];
    if (!recuerdo || !parisFoto) return;
    parisFoto.classList.add("cambiando");
    const numero = String(indiceParis + 1).padStart(2, "0");
    const nuevaRuta = `paris/paris-${numero}.jpeg`;
    const precarga = new Image();
    precarga.onload = () => {
        parisFoto.src = nuevaRuta;
        parisFoto.alt = recuerdo.titulo;
        requestAnimationFrame(() => parisFoto.classList.remove("cambiando"));
    };
    precarga.onerror = () => {
        parisFoto.src = nuevaRuta;
        parisFoto.classList.remove("cambiando");
    };
    precarga.src = nuevaRuta;
    document.getElementById("parisCapitulo").textContent = recuerdo.capitulo;
    document.getElementById("parisTitulo").textContent = recuerdo.titulo;
    document.getElementById("parisTexto").textContent = recuerdo.texto;
    document.getElementById("parisIndice").textContent = `${numero} / ${String(recuerdosParis.length).padStart(2, "0")}`;
    document.getElementById("parisProgresoRelleno").style.width = `${((indiceParis + 1) / recuerdosParis.length) * 100}%`;
    document.getElementById("parisAnterior").disabled = indiceParis === 0;
    document.getElementById("parisSiguiente").textContent = indiceParis === recuerdosParis.length - 1 ? "♥" : "→";
    experienciaParis.scrollTop = 0;
}

function avanzarParis() {
    if (indiceParis < recuerdosParis.length - 1) {
        indiceParis++;
        pintarRecuerdoParis();
    } else {
        parisRecorrido.hidden = true;
        parisFinal.hidden = false;
        experienciaParis.scrollTop = 0;
    }
}

function retrocederParis() {
    if (indiceParis > 0) {
        indiceParis--;
        pintarRecuerdoParis();
    }
}

const botonSalirParis = document.getElementById("salirParis");
if (botonSalirParis) botonSalirParis.addEventListener("click", cerrarExperienciaParis);
const botonEmpezarParis = document.getElementById("empezarParis");
if (botonEmpezarParis) botonEmpezarParis.addEventListener("click", iniciarRecorridoParis);
const botonAnteriorParis = document.getElementById("parisAnterior");
if (botonAnteriorParis) botonAnteriorParis.addEventListener("click", retrocederParis);
const botonSiguienteParis = document.getElementById("parisSiguiente");
if (botonSiguienteParis) botonSiguienteParis.addEventListener("click", avanzarParis);
const botonRepetirParis = document.getElementById("repetirParis");
if (botonRepetirParis) botonRepetirParis.addEventListener("click", iniciarRecorridoParis);
const botonTerminarParis = document.getElementById("terminarParis");
if (botonTerminarParis) botonTerminarParis.addEventListener("click", cerrarExperienciaParis);

activarSwipeHorizontal(parisRecorrido, avanzarParis, retrocederParis);

document.addEventListener("keydown", (evento) => {
    if (!experienciaParis || !experienciaParis.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaParis();
    if (!parisRecorrido.hidden && evento.key === "ArrowRight") avanzarParis();
    if (!parisRecorrido.hidden && evento.key === "ArrowLeft") retrocederParis();
});


// ============================================
// 12. EXPERIENCIA ESPECIAL: MENORCA (DÍA 16)
// ============================================

const recuerdosMenorca = [
    { foto: "menorca/menorca-01.jpeg", capitulo: "EL COMIENZO", titulo: "Todo empezó en un barco", texto: "Fuimos en barco, y así empezó nuestro primer viaje juntos: con mar por todas partes y la sensación de que empezaban unos días solo para nosotros." },
    { foto: "menorca/menorca-02.jpeg", capitulo: "LLEGADA", titulo: "Maletas, ascensor y mil ganas", texto: "Nos esperaban unos días de calma, y se notaba. Ni el ascensor se libró de nuestra primera foto del viaje." },
    { foto: "menorca/menorca-03.jpeg", capitulo: "PRIMERAS FOTOS", titulo: "Selfie de espejo, beso incluido", texto: "Si hay un espejo, hay foto. Y si estamos tú y yo, hay beso. Así empezaban los días en Menorca." },
    { foto: "menorca/menorca-04.jpeg", capitulo: "DESCUBRIENDO LA ISLA", titulo: "Calles blancas y cuestas", texto: "Caminar sin prisa por calles de fachadas blancas, mirar a todas partes y que cada cuesta mereciera la pena. Tú, delante, marcando el paso." },
    { foto: "menorca/menorca-05.jpeg", capitulo: "UN MOMENTO PARA GUARDAR", titulo: "Un beso con vistas", texto: "Tejados, puerto y un cielo de postal. Hay fotos que no necesitan explicación: basta con mirarlas para volver allí." },
    { foto: "menorca/menorca-06.jpeg", capitulo: "PASEANDO", titulo: "Un cafecito por el camino", texto: "Entre calle y calle siempre hay un momento para parar, coger fuerzas y seguir descubriendo." },
    { foto: "menorca/menorca-07.jpeg", capitulo: "SABORES DE LA ISLA", titulo: "Croquetas y vino blanco", texto: "Los viajes también se recuerdan por lo que se come. Empezar con unas croquetas, una copa y buena compañía nunca falla." },
    { foto: "menorca/menorca-08.jpeg", capitulo: "SABORES DE LA ISLA", titulo: "Comer sin prisa", texto: "Pasta, vino blanco y una mesa junto a una pared blanca con contraventanas verdes. De esos ratos en los que solo queda disfrutar." },
    { foto: "menorca/menorca-09.jpeg", capitulo: "PREPARADOS PARA LA NOCHE", titulo: "De negro y listos para cenar", texto: "Cuando hay plan especial, toca arreglarse. Una foto rápida antes de salir y a disfrutar de la noche." },
    { foto: "menorca/menorca-10.jpeg", capitulo: "MOLÍ DES COMTE", titulo: "Qué bueno estaba", texto: "Si hay un sitio que merece su propio capítulo, es este. De esos platos que se recuerdan días después y que dan ganas de repetir." },
    { foto: "menorca/menorca-11.jpeg", capitulo: "NOSOTROS", titulo: "Tú, yo y las ganas de más", texto: "Una foto sin más pretensión que guardar el momento: los dos, de buen humor y con ganas de seguir disfrutando del viaje." },
    { foto: "menorca/menorca-12.jpeg", capitulo: "TARDE DE CARTAS", titulo: "Una partida de UNO", texto: "Una manta, unas cartas y ningún plan más importante que ese. Y sí, me ganaste tú. Queda por escrito para que conste." },
    { foto: "menorca/menorca-13.jpeg", capitulo: "UN RESPIRO", titulo: "Sol, sombra y calma", texto: "Una cala, un ratito de descanso y el móvil sobre la mesa. Así se desconecta de verdad." },
    { foto: "menorca/menorca-14.jpeg", capitulo: "OTRA PARADA", titulo: "Un capricho en forma de hamburguesa", texto: "No todo en el viaje fue sofisticado: también hubo hamburguesa con patatas y ninguna queja." },
    { foto: "menorca/menorca-15.jpeg", capitulo: "EL SPA", titulo: "Agua, burbujas y calma", texto: "Un rato de desconexión total, con una ventana encalada de fondo. Pocas cosas saben mejor en un viaje que parar, respirar y no hacer nada." },
    { foto: "menorca/menorca-16.jpeg", capitulo: "EL SPA", titulo: "Cero preocupaciones", texto: "Ni una prisa, ni una alarma, ni un plan. Solo agua caliente, luz tenue y todo el tiempo del mundo." },
    { foto: "menorca/menorca-17.jpeg", capitulo: "EL SPA", titulo: "Nosotros, sin echar nada de menos", texto: "Si tuviera que elegir una imagen que resumiera el viaje, quizá sería esta: tú, yo y la cara de quien está justo donde quiere estar." },
    { foto: "menorca/menorca-18.jpeg", capitulo: "EL REGRESO", titulo: "Un recuerdo de Ciutadella", texto: "Nos trajimos fotos, risas y una postal del Mercat de Ciutadella. Pequeños recuerdos de nuestro primer viaje juntos y la promesa de que vendrán muchos más." }
];

const experienciaMenorca = document.getElementById("experienciaMenorca");
const mnPortada = document.getElementById("mnPortada");
const mnRecorrido = document.getElementById("mnRecorrido");
const mnFinal = document.getElementById("mnFinal");
const mnFoto = document.getElementById("mnFoto");
const mnFotoMarco = document.getElementById("mnFotoMarco");
let indiceMenorca = 0;

const mnPie = document.getElementById("mnPortadaPie");
if (mnPie) mnPie.textContent = `UNA HISTORIA DE ${recuerdosMenorca.length} RECUERDOS`;

function abrirExperienciaMenorca() {
    if (!experienciaMenorca) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaMenorca.classList.add("activa");
    experienciaMenorca.setAttribute("aria-hidden", "false");
    document.body.classList.add("menorca-abierto");
    mostrarPortadaMenorca();
}

function cerrarExperienciaMenorca() {
    if (!experienciaMenorca) return;
    experienciaMenorca.classList.remove("activa");
    experienciaMenorca.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menorca-abierto");
}

function mostrarPortadaMenorca() {
    mnPortada.hidden = false;
    mnRecorrido.hidden = true;
    mnFinal.hidden = true;
    experienciaMenorca.scrollTop = 0;
}

function iniciarRecorridoMenorca() {
    indiceMenorca = 0;
    mnPortada.hidden = true;
    mnRecorrido.hidden = false;
    mnFinal.hidden = true;
    pintarRecuerdoMenorca();
}

function pintarRecuerdoMenorca() {
    const recuerdo = recuerdosMenorca[indiceMenorca];
    if (!recuerdo || !mnFoto) return;
    const total = recuerdosMenorca.length;
    const numero = String(indiceMenorca + 1).padStart(2, "0");

    mnFoto.classList.add("cambiando");
    mnFotoMarco.classList.remove("sin-foto");

    const precarga = new Image();
    precarga.onload = () => {
        mnFoto.src = recuerdo.foto;
        mnFoto.alt = recuerdo.titulo;
        requestAnimationFrame(() => mnFoto.classList.remove("cambiando"));
    };
    precarga.onerror = () => {
        mnFotoMarco.classList.add("sin-foto");
        mnFoto.classList.remove("cambiando");
    };
    precarga.src = recuerdo.foto;

    document.getElementById("mnCapitulo").textContent = recuerdo.capitulo;
    document.getElementById("mnTitulo").textContent = recuerdo.titulo;
    document.getElementById("mnTexto").textContent = recuerdo.texto;
    document.getElementById("mnIndice").textContent = `${numero} / ${String(total).padStart(2, "0")}`;
    document.getElementById("mnProgresoRelleno").style.width = `${((indiceMenorca + 1) / total) * 100}%`;
    document.getElementById("mnAnterior").disabled = indiceMenorca === 0;
    document.getElementById("mnSiguiente").textContent = indiceMenorca === total - 1 ? "♥" : "→";
    experienciaMenorca.scrollTop = 0;
}

function avanzarMenorca() {
    if (indiceMenorca < recuerdosMenorca.length - 1) {
        indiceMenorca++;
        pintarRecuerdoMenorca();
    } else {
        mnRecorrido.hidden = true;
        mnFinal.hidden = false;
        experienciaMenorca.scrollTop = 0;
    }
}

function retrocederMenorca() {
    if (indiceMenorca > 0) {
        indiceMenorca--;
        pintarRecuerdoMenorca();
    }
}

[
    ["salirMenorca", cerrarExperienciaMenorca],
    ["empezarMenorca", iniciarRecorridoMenorca],
    ["mnAnterior", retrocederMenorca],
    ["mnSiguiente", avanzarMenorca],
    ["repetirMenorca", iniciarRecorridoMenorca],
    ["terminarMenorca", cerrarExperienciaMenorca]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

activarSwipeHorizontal(mnRecorrido, avanzarMenorca, retrocederMenorca);

document.addEventListener("keydown", (evento) => {
    if (!experienciaMenorca || !experienciaMenorca.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaMenorca();
    if (!mnRecorrido.hidden && evento.key === "ArrowRight") avanzarMenorca();
    if (!mnRecorrido.hidden && evento.key === "ArrowLeft") retrocederMenorca();
});


// ============================================
// 13. EXPERIENCIA ESPECIAL: MÁLAGA (DÍA 10)
// ============================================

const recuerdosMalaga = [
    { foto: "malaga/malaga-01.jpeg", capitulo: "EL COMIENZO", titulo: "Nuestro tercer viaje juntos", texto: "Ya íbamos por el tercero, y se notaba: menos nervios, más confianza y las mismas ganas de siempre. Empezaba con tu sonrisa antes de despegar." },
    { foto: "malaga/malaga-02.jpeg", capitulo: "RUMBO A MÁLAGA", titulo: "Gafas de sol y primeras vistas", texto: "Ya en marcha, con la ciudad por delante. Todo apuntaba a unos días tranquilos, de los que se disfrutan sin mirar el reloj." },
    { foto: "malaga/malaga-03.jpeg", capitulo: "SIN PRISAS", titulo: "Un viaje muy tranquilo", texto: "Si algo define este viaje es la calma: sin agobios, sin prisas y sin listas interminables. Solo ir viendo qué nos apetecía en cada momento." },
    { foto: "malaga/malaga-04.jpeg", capitulo: "DE LA MANO", titulo: "Tu mano en la mía", texto: "Hay detalles pequeños que lo dicen todo. Ir juntos, sin prisa y de la mano, era exactamente el plan." },
    { foto: "malaga/malaga-05.jpeg", capitulo: "CALLES DE MÁLAGA", titulo: "Un paseo bajo el sol", texto: "Cielo azul, palmeras y calles para recorrer despacio. Perderse por Málaga fue una de las mejores ideas del viaje." },
    { foto: "malaga/malaga-06.jpeg", capitulo: "CALLES DE MÁLAGA", titulo: "Un nuevo amigo de bronce", texto: "Entre paseo y paseo hubo tiempo para posar con un compañero de banco muy callado, pero de muy buena compañía." },
    { foto: "malaga/malaga-07.jpeg", capitulo: "CALLES DE MÁLAGA", titulo: "Un beso en cualquier esquina", texto: "No hacía falta un sitio especial. Con una calle cualquiera y tú al lado, el momento ya lo era." },
    { foto: "malaga/malaga-08.jpeg", capitulo: "COMER BIEN", titulo: "Pasta, pizza y una cerveza fría", texto: "Otra de las razones por las que este viaje fue tan bueno: comimos genial. Platos para compartir y mesas sin ninguna prisa." },
    { foto: "malaga/malaga-09.jpeg", capitulo: "COMER BIEN", titulo: "Sushi con calma", texto: "Porque en un viaje tranquilo también hay sitio para probar cosas distintas y disfrutarlas despacio." },
    { foto: "malaga/malaga-10.jpeg", capitulo: "UN CAPRICHO", titulo: "Postre de los que se piden sin pensar", texto: "Fresas, chocolate y la excusa perfecta para parar un rato. Los caprichos pequeños también forman parte de las buenas escapadas." },
    { foto: "malaga/malaga-11.jpeg", capitulo: "UN ALTO EN EL CAMINO", titulo: "Curioseando entre vitrinas", texto: "Entre calle y calle también hubo tiempo para entrar en alguna tienda, mirar, probar y soñar un poquito." },
    { foto: "malaga/malaga-12.jpeg", capitulo: "BUEN AMBIENTE", titulo: "Una terraza, una copa y la ciudad al fondo", texto: "De esos ratos en los que todo encaja: buenas vistas, una bebida en la mano y la sensación de estar justo donde quieres estar." },
    { foto: "malaga/malaga-13.jpeg", capitulo: "BUEN AMBIENTE", titulo: "Málaga desde las alturas", texto: "Una terraza con la ciudad y las montañas de fondo, y un ambiente que invitaba a quedarse un rato más. Y nos quedamos." },
    { foto: "malaga/malaga-14.jpeg", capitulo: "NOCHES DE CENA", titulo: "Cenar con buena compañía", texto: "Luz cálida, mesa para dos y todo el tiempo del mundo. Una de esas cenas en las que no sabes si disfrutas más de la comida o de la compañía." },
    { foto: "malaga/malaga-15.jpeg", capitulo: "NOCHES DE CENA", titulo: "El ambiente lo hacía todo", texto: "Había música, gente y ese bullicio agradable que solo tienen las buenas noches de viaje. Y lo mejor, que lo vivíamos juntos." },
    { foto: "malaga/malaga-16.jpeg", capitulo: "COMER BIEN", titulo: "Un plato para recordar", texto: "Otra comida de las que se quedan en la memoria. Si en este viaje algo no falló, fue la mesa." },
    { foto: "malaga/malaga-17.jpeg", capitulo: "UN DÍA EN NERJA", titulo: "El barco de Chanquete", texto: "Una excursión nos llevó hasta Nerja y, con ella, hasta uno de los barcos más famosos de la tele. Foto obligada junto al barco de Chanquete, como mandan los clásicos." },
    { foto: "malaga/malaga-18.jpeg", capitulo: "UN DÍA EN NERJA", titulo: "Una pasta con terraza", texto: "Mesa al aire libre, buena pasta y un rato sin prisa. Parar a comer era siempre una de las mejores partes del día." },
    { foto: "malaga/malaga-19.jpeg", capitulo: "EL BALCÓN DE EUROPA", titulo: "Arcos blancos y mar", texto: "Pasear por el Balcón de Europa, con la luz de la tarde y un horizonte azul que parecía no acabarse. Uno de esos sitios que te hacen bajar el ritmo sin darte cuenta." },
    { foto: "malaga/malaga-20.jpeg", capitulo: "EL BALCÓN DE EUROPA", titulo: "Mirando el mar", texto: "A veces, lo mejor que puedes hacer es quedarte quieto delante del mar y mirarlo. Desde el Balcón de Europa, un respiro de los de verdad." },
    { foto: "malaga/malaga-21.jpeg", capitulo: "LAS CUEVAS DE NERJA", titulo: "Una cueva impresionante", texto: "Las Cuevas de Nerja nos dejaron sin palabras: estalactitas, rincones infinitos y esa sensación de sentirte muy pequeño en un lugar enorme. Las fotos no le hacen justicia." },
    { foto: "malaga/malaga-22.jpeg", capitulo: "UN PUEBLO BLANCO", titulo: "Bienvenidos a Frigiliana", texto: "Una cerámica de bienvenida y un pueblo que no necesitaba mucho más para enamorarnos. Otro rincón que mereía la excursión." },
    { foto: "malaga/malaga-23.jpeg", capitulo: "EL FINAL DEL PASEO", titulo: "Calles blancas y escaleras", texto: "Así acabó el recorrido: callejuelas blancas, sol y la sensación de que, sin prisa, habíamos disfrutado cada rato. Otro viaje más juntos." }
];

const experienciaMalaga = document.getElementById("experienciaMalaga");
const mlPortada = document.getElementById("mlPortada");
const mlRecorrido = document.getElementById("mlRecorrido");
const mlFinal = document.getElementById("mlFinal");
const mlFoto = document.getElementById("mlFoto");
const mlFotoMarco = document.getElementById("mlFotoMarco");
let indiceMalaga = 0;

const mlPie = document.getElementById("mlPortadaPie");
if (mlPie) mlPie.textContent = `UNA HISTORIA DE ${recuerdosMalaga.length} RECUERDOS`;

function abrirExperienciaMalaga() {
    if (!experienciaMalaga) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaMalaga.classList.add("activa");
    experienciaMalaga.setAttribute("aria-hidden", "false");
    document.body.classList.add("malaga-abierto");
    mostrarPortadaMalaga();
}

function cerrarExperienciaMalaga() {
    if (!experienciaMalaga) return;
    experienciaMalaga.classList.remove("activa");
    experienciaMalaga.setAttribute("aria-hidden", "true");
    document.body.classList.remove("malaga-abierto");
}

function mostrarPortadaMalaga() {
    mlPortada.hidden = false;
    mlRecorrido.hidden = true;
    mlFinal.hidden = true;
    experienciaMalaga.scrollTop = 0;
}

function iniciarRecorridoMalaga() {
    indiceMalaga = 0;
    mlPortada.hidden = true;
    mlRecorrido.hidden = false;
    mlFinal.hidden = true;
    pintarRecuerdoMalaga();
}

function pintarRecuerdoMalaga() {
    const recuerdo = recuerdosMalaga[indiceMalaga];
    if (!recuerdo || !mlFoto) return;
    const total = recuerdosMalaga.length;
    const numero = String(indiceMalaga + 1).padStart(2, "0");

    mlFoto.classList.add("cambiando");
    mlFotoMarco.classList.remove("sin-foto");

    const precarga = new Image();
    precarga.onload = () => {
        mlFoto.src = recuerdo.foto;
        mlFoto.alt = recuerdo.titulo;
        requestAnimationFrame(() => mlFoto.classList.remove("cambiando"));
    };
    precarga.onerror = () => {
        mlFotoMarco.classList.add("sin-foto");
        mlFoto.classList.remove("cambiando");
    };
    precarga.src = recuerdo.foto;

    document.getElementById("mlCapitulo").textContent = recuerdo.capitulo;
    document.getElementById("mlTitulo").textContent = recuerdo.titulo;
    document.getElementById("mlTexto").textContent = recuerdo.texto;
    document.getElementById("mlIndice").textContent = `${numero} / ${String(total).padStart(2, "0")}`;
    document.getElementById("mlProgresoRelleno").style.width = `${((indiceMalaga + 1) / total) * 100}%`;
    document.getElementById("mlAnterior").disabled = indiceMalaga === 0;
    document.getElementById("mlSiguiente").textContent = indiceMalaga === total - 1 ? "♥" : "→";
    experienciaMalaga.scrollTop = 0;
}

function avanzarMalaga() {
    if (indiceMalaga < recuerdosMalaga.length - 1) {
        indiceMalaga++;
        pintarRecuerdoMalaga();
    } else {
        mlRecorrido.hidden = true;
        mlFinal.hidden = false;
        experienciaMalaga.scrollTop = 0;
    }
}

function retrocederMalaga() {
    if (indiceMalaga > 0) {
        indiceMalaga--;
        pintarRecuerdoMalaga();
    }
}

[
    ["salirMalaga", cerrarExperienciaMalaga],
    ["empezarMalaga", iniciarRecorridoMalaga],
    ["mlAnterior", retrocederMalaga],
    ["mlSiguiente", avanzarMalaga],
    ["repetirMalaga", iniciarRecorridoMalaga],
    ["terminarMalaga", cerrarExperienciaMalaga]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

activarSwipeHorizontal(mlRecorrido, avanzarMalaga, retrocederMalaga);

document.addEventListener("keydown", (evento) => {
    if (!experienciaMalaga || !experienciaMalaga.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaMalaga();
    if (!mlRecorrido.hidden && evento.key === "ArrowRight") avanzarMalaga();
    if (!mlRecorrido.hidden && evento.key === "ArrowLeft") retrocederMalaga();
});



// ============================================
// 14. EXPERIENCIA ESPECIAL: PLAYLIST (DÍA 2)
// ============================================
// Cada canción usa su portada de Spotify (campo "portada"), que necesita internet.
// Si quieres usar otra foto, ponla en la carpeta "canciones/" como cancion-01.jpeg ...
// cancion-15.jpeg (vale .jpg, .png o .webp) y tendrá prioridad sobre la portada.
// Si no carga ninguna imagen, se muestra un disco en su lugar.
// El reproductor de Spotify solo se carga al llegar al final y se descarga
// al cerrar, para que la música pare al salir.

const cancionesPlaylist = [
    { capitulo: "UNA NOCHE EN MALLORCA", titulo: "Tu Lo Sabes", artista: "Anuel AA", texto: "Y sí, tú ya lo sabes. Esta canción me lleva directamente a Privée, esa discoteca de Mallorca. Basta con que suene para acordarme de aquello y de ti.", portada: "https://i.scdn.co/image/ab67616d0000b273015e9561331b4f4fd120271c" },
    { capitulo: "LA MÁS ESPAÑOLA", titulo: "Y Viva España", artista: "Manolo Escobar", texto: "Porque eres la mujer más española del mundo, y qué mejor canción para decirlo que este clásico. Cada vez que suena, pienso en ti y no puedo evitar sonreír.", portada: "https://i.scdn.co/image/ab67616d0000b273e4484e6f7f5f704b44c805f2" },
    { capitulo: "UNA CAPTURA", titulo: "Talento", artista: "Yan Block, Panda Black", texto: "Un día me mandaste una captura de esta canción, porque sabías que me gustaba. Me acuerdo perfectamente. Son esos detalles pequeños, los que demuestran que me conoces y piensas en mí, los que más valoro.", portada: "https://i.scdn.co/image/ab67616d0000b273a858c8f0dbd738907c98fb22" },
    { capitulo: "LA ÉPOCA DEL ÁLBUM", titulo: "Forever Tu Gantel", artista: "Omar Courtz, Ñengo Flow", texto: "Fue la época en la que salió el álbum de Omar Courtz, Por Si Mañana No Estoy, y no hubo día sin escucharlo. Esta se quedó pegada a esos meses y a ti, y ahora es imposible oírla sin acordarme.", portada: "https://i.scdn.co/image/ab67616d0000b27390af5246adcaa93acb721c17" },
    { capitulo: "LA ÉPOCA DEL ÁLBUM", titulo: "Vamoacochi", artista: "Omar Courtz", texto: "Otra de las que sonaron sin descanso cuando salió el álbum. De tanto escucharla, se quedó grabada para siempre en aquella temporada.", portada: "https://i.scdn.co/image/ab67616d0000b27390af5246adcaa93acb721c17" },
    { capitulo: "LA ÉPOCA DEL ÁLBUM", titulo: "What U Need?", artista: "Omar Courtz, Myke Towers", texto: "Y con ella, la tercera de aquella época. Tres canciones, un álbum y una temporada entera con la música en bucle. Ahora, cuando suena, sé exactamente a qué momento pertenece.", portada: "https://i.scdn.co/image/ab67616d0000b27390af5246adcaa93acb721c17" },
    { capitulo: "UNA CANCIÓN QUE SE ME PEGÓ", titulo: "Este Verano", artista: "Cruzzi", texto: "La pusiste un par de veces este verano y me gustó. Así de simple: una canción que quizá no habría descubierto solo y que, gracias a ti, ahora forma parte de mi verano.", portada: "https://i.scdn.co/image/ab67616d0000b273eca0def33e1edf19b76d1aef" },
    { capitulo: "TU GUSTO", titulo: "Playa de Noche", artista: "DJ Maff, Amenazzy", texto: "Me dijiste que te gustaba, y desde entonces la escucho de otra manera. Me encanta descubrir tus canciones favoritas, aunque sea de pasada, y quedarme con ellas.", portada: "https://i.scdn.co/image/ab67616d0000b273173ed2c7613cb8bea53ad3cc" },
    { capitulo: "TAMBIÉN TE GUSTABA", titulo: "Y te diré", artista: "Dani Fernández", texto: "Otra de las que me dijiste que te gustaban. Así, poco a poco, tus canciones favoritas se van convirtiendo también en las mías.", portada: "https://i.scdn.co/image/ab67616d0000b273befd5de288e54eacc0072c86" },
    { capitulo: "LA ESPERA", titulo: "De Lejitos", artista: "Jay Wheeler", texto: "La estuviste esperando mucho tiempo, y yo me acuerdo de escucharla en el bus, antes de que saliera la versión oficial. Hay canciones que esperas tanto que, cuando llegan, saben a victoria.", portada: "https://i.scdn.co/image/ab67616d0000b273b62ac83032bd03907fa32e52" },
    { capitulo: "UNA ÉPOCA MUY CONCRETA", titulo: "Sexo Desenfrenado", artista: "Myke Towers", texto: "Hubo una temporada en la que sonaba en la ducha a todas horas. Y ahora, cada vez que la oigo, no puedo evitar sonreír. Algunas canciones se quedan por los motivos más inesperados.", portada: "https://i.scdn.co/image/ab67616d0000b273a8561dc0a23613e09bcd763a" },
    { capitulo: "UN TEMAZO", titulo: "Nebolosa", artista: "Ñengo Flow", texto: "Me dijiste que era un temazo de Ñengo Flow, y tenías toda la razón. Me gusta que me descubras música, y más cuando la defiendes con tanta convicción.", portada: "https://i.scdn.co/image/ab67616d0000b27330b230a5a6f535022e3a87af" },
    { capitulo: "TU CANTANTE FAVORITO", titulo: "Al Golpito", artista: "Quevedo, Nueva Línea", texto: "Es de Quevedo, tu cantante favorito, y la letra me recuerda a ti. De esas canciones que me quedo escuchando mientras pienso en nosotros.", portada: "https://i.scdn.co/image/ab67616d0000b2737b84b5d956376cb8e55425f5" },
    { capitulo: "PARÍS", titulo: "BnB", artista: "Young Miko, Clarent", texto: "Sonó mucho en aquella época y se me pegó, sobre todo durante nuestro viaje a París. Ahora basta con oírla para volver a esas calles, al calor y a todo lo que vivimos allí.", portada: "https://i.scdn.co/image/ab67616d0000b2739c8aeb68e2d5cb49ede9fe55" },
    { capitulo: "MÁLAGA", titulo: "El Patio", artista: "Pepe y Vizio, Delaossa, KIDDO", texto: "Por nuestro viaje a Málaga, por sus calles y por esos días tan tranquilos. Y también porque es española, como tú. No se me ocurre una forma mejor de cerrar esta lista.", portada: "https://i.scdn.co/image/ab67616d0000b273088a5337d8f3f88b343a2c87" }
];

const EXTENSIONES_CANCION = ["jpeg", "jpg", "png", "webp"];

const experienciaPlaylist = document.getElementById("experienciaPlaylist");
const plPortada = document.getElementById("plPortada");
const plRecorrido = document.getElementById("plRecorrido");
const plFinal = document.getElementById("plFinal");
const plFoto = document.getElementById("plFoto");
const plFotoFondo = document.getElementById("plFotoFondo");
const plFotoMarco = document.getElementById("plFotoMarco");
const reproductorPlaylist = document.getElementById("plReproductor");
let indicePlaylist = 0;
let pedidoFotoPlaylist = 0;

function cargarFotoCancion(numero, portada, alTerminar) {
    const base = `canciones/cancion-${String(numero).padStart(2, "0")}`;
    const candidatas = EXTENSIONES_CANCION.map(ext => `${base}.${ext}`);
    if (portada) candidatas.push(portada);
    let intento = 0;
    const probar = () => {
        if (intento >= candidatas.length) {
            alTerminar(null);
            return;
        }
        const ruta = candidatas[intento++];
        const prueba = new Image();
        prueba.onload = () => alTerminar(ruta);
        prueba.onerror = probar;
        prueba.src = ruta;
    };
    probar();
}

function mostrarSoloPlaylist(seccion) {
    plPortada.hidden = seccion !== "portada";
    plRecorrido.hidden = seccion !== "recorrido";
    plFinal.hidden = seccion !== "final";
    experienciaPlaylist.scrollTop = 0;
}

function abrirExperienciaPlaylist() {
    if (!experienciaPlaylist) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaPlaylist.classList.add("activa");
    experienciaPlaylist.setAttribute("aria-hidden", "false");
    document.body.classList.add("playlist-abierto");
    mostrarSoloPlaylist("portada");
}

function cerrarExperienciaPlaylist() {
    if (!experienciaPlaylist) return;
    experienciaPlaylist.classList.remove("activa");
    experienciaPlaylist.setAttribute("aria-hidden", "true");
    document.body.classList.remove("playlist-abierto");
    if (reproductorPlaylist) reproductorPlaylist.src = "about:blank";
}

function iniciarRecorridoPlaylist() {
    indicePlaylist = 0;
    if (reproductorPlaylist) reproductorPlaylist.src = "about:blank";
    mostrarSoloPlaylist("recorrido");
    pintarCancionPlaylist();
}

function pintarCancionPlaylist() {
    const cancion = cancionesPlaylist[indicePlaylist];
    if (!cancion) return;
    const total = cancionesPlaylist.length;
    const numero = indicePlaylist + 1;
    const pedido = ++pedidoFotoPlaylist;

    plFoto.classList.add("cambiando");
    plFotoMarco.classList.remove("sin-foto");

    cargarFotoCancion(numero, cancion.portada, (ruta) => {
        if (pedido !== pedidoFotoPlaylist) return;
        if (ruta) {
            plFoto.src = ruta;
            plFoto.alt = `Portada de ${cancion.titulo}, de ${cancion.artista}`;
            plFotoFondo.style.backgroundImage = `url("${ruta}")`;
            requestAnimationFrame(() => plFoto.classList.remove("cambiando"));
        } else {
            plFotoMarco.classList.add("sin-foto");
            plFoto.classList.remove("cambiando");
        }
    });

    document.getElementById("plCapitulo").textContent = cancion.capitulo;
    document.getElementById("plCancionTitulo").textContent = cancion.titulo;
    document.getElementById("plArtista").textContent = cancion.artista;
    document.getElementById("plCancionTexto").textContent = cancion.texto;
    document.getElementById("plIndice").textContent = `${String(numero).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    document.getElementById("plProgresoRelleno").style.width = `${(numero / total) * 100}%`;
    document.getElementById("plAnterior").disabled = indicePlaylist === 0;
    document.getElementById("plSiguiente").textContent = indicePlaylist === total - 1 ? "♥" : "→";
    experienciaPlaylist.scrollTop = 0;
}

function avanzarPlaylist() {
    if (indicePlaylist < cancionesPlaylist.length - 1) {
        indicePlaylist++;
        pintarCancionPlaylist();
    } else {
        mostrarSoloPlaylist("final");
        if (reproductorPlaylist && reproductorPlaylist.dataset.src) {
            reproductorPlaylist.src = reproductorPlaylist.dataset.src;
        }
    }
}

function retrocederPlaylist() {
    if (indicePlaylist > 0) {
        indicePlaylist--;
        pintarCancionPlaylist();
    }
}

[
    ["plSalir", cerrarExperienciaPlaylist],
    ["empezarPlaylist", iniciarRecorridoPlaylist],
    ["plAnterior", retrocederPlaylist],
    ["plSiguiente", avanzarPlaylist],
    ["repetirPlaylist", iniciarRecorridoPlaylist],
    ["plTerminar", cerrarExperienciaPlaylist]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaPlaylist || !experienciaPlaylist.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaPlaylist();
    if (!plRecorrido.hidden && evento.key === "ArrowRight") avanzarPlaylist();
    if (!plRecorrido.hidden && evento.key === "ArrowLeft") retrocederPlaylist();
});

// Deslizar con el dedo en el móvil.
let inicioToquePlaylist = null;
if (plRecorrido) {
    plRecorrido.addEventListener("touchstart", (e) => {
        inicioToquePlaylist = e.changedTouches[0].clientX;
    }, { passive: true });
    plRecorrido.addEventListener("touchend", (e) => {
        if (inicioToquePlaylist === null) return;
        const dx = e.changedTouches[0].clientX - inicioToquePlaylist;
        inicioToquePlaylist = null;
        if (Math.abs(dx) < 60) return;
        if (dx < 0) avanzarPlaylist(); else retrocederPlaylist();
    }, { passive: true });
}


// ============================================
// 15. EXPERIENCIA ESPECIAL: RASCA Y GANA (DÍA 3)
// ============================================

const ventanaRasca = document.getElementById("ventanaRasca");
const canvasRasca = document.getElementById("canvasRasca");
const rascaContenedor = document.getElementById("rascaContenedor");
const rascaInstruccion = document.getElementById("rascaInstruccion");
const botonCerrarRasca = document.getElementById("cerrarRasca");

let rascando = false;
let rascaCompletado = false;

function prepararCanvasRasca() {
    if (!canvasRasca || !rascaContenedor) return;

    rascaCompletado = false;
    canvasRasca.classList.remove("revelado");
    if (rascaInstruccion) {
        rascaInstruccion.textContent = "Desliza el dedo o el ratón sobre la tarjeta dorada";
    }

    const rect = rascaContenedor.getBoundingClientRect();
    const ancho = rect.width || 360;
    const alto = rect.height || 270;

    canvasRasca.width = ancho;
    canvasRasca.height = alto;

    const ctx = canvasRasca.getContext("2d");
    ctx.globalCompositeOperation = "source-over";

    const gradiente = ctx.createLinearGradient(0, 0, ancho, alto);
    gradiente.addColorStop(0, "#b88b43");
    gradiente.addColorStop(0.35, "#f3dca5");
    gradiente.addColorStop(0.65, "#c5984b");
    gradiente.addColorStop(1, "#9a6f2e");

    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, ancho, alto);

    ctx.strokeStyle = "rgba(16, 42, 32, 0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, ancho - 20, alto - 20);

    ctx.fillStyle = "#102a20";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 13px Montserrat, sans-serif";
    ctx.fillText("✦  RASCA AQUÍ  ✦", ancho / 2, alto / 2);
}

function rascarEnPunto(clienteX, clienteY) {
    if (!canvasRasca || rascaCompletado) return;

    const rect = canvasRasca.getBoundingClientRect();
    const x = clienteX - rect.left;
    const y = clienteY - rect.top;

    const ctx = canvasRasca.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
}

function comprobarPorcentajeRascado() {
    if (!canvasRasca || rascaCompletado) return;

    const ctx = canvasRasca.getContext("2d");
    const datos = ctx.getImageData(0, 0, canvasRasca.width, canvasRasca.height).data;
    let transparentes = 0;
    const totalPixeles = datos.length / 4;

    for (let i = 3; i < datos.length; i += 64) {
        if (datos[i] === 0) transparentes++;
    }

    const porcentaje = transparentes / (totalPixeles / 16);

    if (porcentaje > 0.55) {
        rascaCompletado = true;
        canvasRasca.classList.add("revelado");
        if (rascaInstruccion) {
            rascaInstruccion.textContent = "♥  Para siempre nosotros  ♥";
        }
    }
}

function abrirExperienciaRasca() {
    if (!ventanaRasca) return;
    const ventanaNormal = document.getElementById("ventana");
    if (ventanaNormal) ventanaNormal.classList.remove("activa");

    ventanaRasca.classList.add("activa");
    requestAnimationFrame(prepararCanvasRasca);
}

function cerrarExperienciaRasca() {
    if (ventanaRasca) ventanaRasca.classList.remove("activa");
}

if (canvasRasca) {
    canvasRasca.addEventListener("pointerdown", (e) => {
        rascando = true;
        canvasRasca.setPointerCapture(e.pointerId);
        rascarEnPunto(e.clientX, e.clientY);
    });

    canvasRasca.addEventListener("pointermove", (e) => {
        if (!rascando) return;
        rascarEnPunto(e.clientX, e.clientY);
    });

    const finalizarTrazo = () => {
        if (!rascando) return;
        rascando = false;
        comprobarPorcentajeRascado();
    };

    canvasRasca.addEventListener("pointerup", finalizarTrazo);
    canvasRasca.addEventListener("pointercancel", finalizarTrazo);
}

if (botonCerrarRasca) {
    botonCerrarRasca.addEventListener("click", cerrarExperienciaRasca);
}

if (ventanaRasca) {
    ventanaRasca.addEventListener("click", (e) => {
        if (e.target.id === "ventanaRasca") cerrarExperienciaRasca();
    });
}



// ============================================
// 16. EXPERIENCIA ESPECIAL: BUSCA LA PAREJA (DÍA 4)
// ============================================
// 8 fotos = 16 cartas. Las fotos están en la carpeta "memoria/" (foto-01.jpeg ... foto-08.jpeg).
// Para cambiar una foto, sustituye el archivo. Para añadir más parejas, añade
// una línea al array y la foto correspondiente (el tablero se ajusta solo).

const FOTOS_MEMORIA = [
    { ruta: "memoria/foto-01.jpeg", descripcion: "Una gata de pelaje tricolor" },
    { ruta: "memoria/foto-02.jpeg", descripcion: "Los dos tumbados" },
    { ruta: "memoria/foto-03.jpeg", descripcion: "Tú sonriendo en un restaurante" },
    { ruta: "memoria/foto-04.jpeg", descripcion: "Una calculadora Casio" },
    { ruta: "memoria/foto-05.jpeg", descripcion: "Un selfie tuyo" },
    { ruta: "memoria/foto-06.jpeg", descripcion: "Dos helados" },
    { ruta: "memoria/foto-07.jpeg", descripcion: "Un abrazo" },
    { ruta: "memoria/foto-08.jpeg", descripcion: "Un selfie en la playa" }
];

const experienciaMemoria = document.getElementById("experienciaMemoria");
const memTablero = document.getElementById("memTablero");
const memVictoria = document.getElementById("memVictoria");
let memCartas = [];
let memAbiertas = [];
let memBloqueado = false;
let memMovimientos = 0;
let memParejas = 0;
let memInicio = null;
let memReloj = null;
let memTemporizadores = [];

function memFormatearTiempo(segundos) {
    const m = Math.floor(segundos / 60);
    const s = String(segundos % 60).padStart(2, "0");
    return `${m}:${s}`;
}

function memSegundos() {
    return memInicio ? Math.floor((Date.now() - memInicio) / 1000) : 0;
}

function memPararReloj() {
    if (memReloj) clearInterval(memReloj);
    memReloj = null;
}

function memLimpiarTemporizadores() {
    memTemporizadores.forEach(clearTimeout);
    memTemporizadores = [];
}

function memBarajar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function memActualizarMarcador() {
    document.getElementById("memMovimientos").textContent = memMovimientos;
    document.getElementById("memParejas").textContent = `${memParejas} / ${FOTOS_MEMORIA.length}`;
    document.getElementById("memTiempo").textContent = memFormatearTiempo(memSegundos());
}

function memEtiqueta(carta) {
    const estado = carta.girada ? carta.foto.descripcion : "boca abajo";
    return `Carta ${carta.posicion + 1}, ${estado}${carta.acertada ? ", pareja encontrada" : ""}`;
}

function memPintarCarta(carta) {
    carta.boton.classList.toggle("girada", carta.girada || carta.acertada);
    carta.boton.classList.toggle("acertada", carta.acertada);
    carta.boton.setAttribute("aria-label", memEtiqueta(carta));
    carta.boton.disabled = carta.acertada;
}

function memNuevaPartida() {
    memLimpiarTemporizadores();
    memPararReloj();
    memAbiertas = [];
    memBloqueado = false;
    memMovimientos = 0;
    memParejas = 0;
    memInicio = null;
    memVictoria.hidden = true;
    memTablero.innerHTML = "";

    const baraja = memBarajar([...FOTOS_MEMORIA, ...FOTOS_MEMORIA].map((foto, i) => ({ foto, par: FOTOS_MEMORIA.indexOf(foto) })));

    memCartas = baraja.map((datos, posicion) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "mem-carta";
        boton.innerHTML =
            '<span class="mem-carta-interior">' +
                '<span class="mem-cara mem-trasera" aria-hidden="true">✦</span>' +
                '<span class="mem-cara mem-frontal" aria-hidden="true"><img alt="" draggable="false"></span>' +
            '</span>';
        boton.querySelector("img").src = datos.foto.ruta;

        const carta = { boton, foto: datos.foto, par: datos.par, posicion, girada: false, acertada: false };
        boton.addEventListener("click", () => memVoltear(carta));
        memPintarCarta(carta);
        memTablero.appendChild(boton);
        return carta;
    });

    memActualizarMarcador();
}

function memVoltear(carta) {
    if (memBloqueado || carta.girada || carta.acertada) return;

    if (!memInicio) {
        memInicio = Date.now();
        memReloj = setInterval(memActualizarMarcador, 1000);
    }

    carta.girada = true;
    memPintarCarta(carta);
    memAbiertas.push(carta);

    if (memAbiertas.length < 2) return;

    memMovimientos++;
    const [a, b] = memAbiertas;

    if (a.par === b.par) {
        a.acertada = b.acertada = true;
        memParejas++;
        memAbiertas = [];
        memPintarCarta(a);
        memPintarCarta(b);
        memActualizarMarcador();
        if (memParejas === FOTOS_MEMORIA.length) {
            memTemporizadores.push(setTimeout(memMostrarVictoria, 1100));
        }
    } else {
        memBloqueado = true;
        memActualizarMarcador();
        memTemporizadores.push(setTimeout(() => {
            a.girada = b.girada = false;
            memPintarCarta(a);
            memPintarCarta(b);
            memAbiertas = [];
            memBloqueado = false;
        }, 950));
    }
}

function memMostrarVictoria() {
    const segundos = memSegundos();
    memPararReloj();
    memActualizarMarcador();
    document.getElementById("memVictoriaDatos").textContent =
        `${memMovimientos} movimientos · ${memFormatearTiempo(segundos)}`;

    const collage = document.getElementById("memCollage");
    collage.innerHTML = "";
    FOTOS_MEMORIA.forEach((foto) => {
        const img = document.createElement("img");
        img.src = foto.ruta;
        img.alt = "";
        collage.appendChild(img);
    });

    memVictoria.hidden = false;
    memVictoria.scrollTop = 0;
    const boton = document.getElementById("memTerminar");
    if (boton) boton.focus();
}

function abrirExperienciaMemoria() {
    if (!experienciaMemoria) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaMemoria.classList.add("activa");
    experienciaMemoria.setAttribute("aria-hidden", "false");
    document.body.classList.add("memoria-abierto");
    experienciaMemoria.scrollTop = 0;
    memNuevaPartida();
}

function cerrarExperienciaMemoria() {
    if (!experienciaMemoria) return;
    memLimpiarTemporizadores();
    memPararReloj();
    experienciaMemoria.classList.remove("activa");
    experienciaMemoria.setAttribute("aria-hidden", "true");
    document.body.classList.remove("memoria-abierto");
}

[
    ["memSalir", cerrarExperienciaMemoria],
    ["memReiniciar", memNuevaPartida],
    ["memOtraVez", memNuevaPartida],
    ["memTerminar", cerrarExperienciaMemoria]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaMemoria || !experienciaMemoria.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaMemoria();
});



// ============================================
// 17. EXPERIENCIA ESPECIAL: CARTA DE FIESTA (DÍA 6)
// ============================================
// El texto de la carta está directamente en index.html (sección "experienciaCarta").

const experienciaCarta = document.getElementById("experienciaCarta");
const ctSobre = document.getElementById("ctSobre");
const ctSobreZona = document.getElementById("ctSobreZona");
const ctCarta = document.getElementById("ctCarta");
const ctConfeti = document.getElementById("ctConfeti");
const ctMenosMovimiento = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
let ctTemporizadores = [];
let ctAnimacion = null;

function ctLimpiarTemporizadores() {
    ctTemporizadores.forEach(clearTimeout);
    ctTemporizadores = [];
}

function ctDetenerConfeti() {
    if (ctAnimacion) cancelAnimationFrame(ctAnimacion);
    ctAnimacion = null;
    if (ctConfeti) {
        const ctx = ctConfeti.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, ctConfeti.width, ctConfeti.height);
    }
}

function ctLanzarConfeti(cantidad = 170) {
    if (!ctConfeti || ctMenosMovimiento) return;
    const ctx = ctConfeti.getContext("2d");
    if (!ctx) return;

    ctDetenerConfeti();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    ctConfeti.width = ancho * dpr;
    ctConfeti.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colores = ["#e3c58f", "#ff4fa3", "#4fd8ff", "#ffffff", "#b388ff", "#ffd166"];
    const origenes = [
        { x: ancho * 0.5, y: alto * 0.6, inclinacion: 0 },
        { x: ancho * 0.05, y: alto * 0.85, inclinacion: 0.55 },
        { x: ancho * 0.95, y: alto * 0.85, inclinacion: -0.55 }
    ];

    const piezas = Array.from({ length: cantidad }, () => {
        const o = origenes[Math.floor(Math.random() * origenes.length)];
        const angulo = -Math.PI / 2 + o.inclinacion + (Math.random() - 0.5) * 1.5;
        const velocidad = 8 + Math.random() * 10;
        return {
            x: o.x + (Math.random() - 0.5) * 60,
            y: o.y,
            vx: Math.cos(angulo) * velocidad,
            vy: Math.sin(angulo) * velocidad,
            ancho: 6 + Math.random() * 7,
            alto: 4 + Math.random() * 6,
            giro: Math.random() * Math.PI * 2,
            velGiro: (Math.random() - 0.5) * 0.4,
            color: colores[Math.floor(Math.random() * colores.length)],
            redonda: Math.random() < 0.25
        };
    });

    const inicio = performance.now();
    const paso = (ahora) => {
        ctx.clearRect(0, 0, ancho, alto);
        let vivas = 0;
        for (const p of piezas) {
            p.vy += 0.24;
            p.vx *= 0.992;
            p.vy *= 0.992;
            p.x += p.vx;
            p.y += p.vy;
            p.giro += p.velGiro;
            if (p.y > alto + 30) continue;
            vivas++;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.giro);
            ctx.fillStyle = p.color;
            if (p.redonda) {
                ctx.beginPath();
                ctx.arc(0, 0, p.ancho / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.ancho / 2, -p.alto / 2, p.ancho, p.alto);
            }
            ctx.restore();
        }
        if (vivas && ahora - inicio < 7000) {
            ctAnimacion = requestAnimationFrame(paso);
        } else {
            ctx.clearRect(0, 0, ancho, alto);
            ctAnimacion = null;
        }
    };
    ctAnimacion = requestAnimationFrame(paso);
}

function ctReiniciarCarta() {
    ctLimpiarTemporizadores();
    ctDetenerConfeti();
    if (ctSobre) ctSobre.classList.remove("abierto");
    if (ctSobreZona) ctSobreZona.classList.remove("saliendo");
    if (ctSobreZona) ctSobreZona.hidden = false;
    if (ctCarta) ctCarta.hidden = true;
    document.querySelectorAll("#ctCarta .ct-parrafo, #ctCarta .ct-firma").forEach((el) => el.classList.remove("visible"));
}

function ctAbrirSobre() {
    if (!ctSobre || ctSobre.classList.contains("abierto")) return;
    ctSobre.classList.add("abierto");
    ctSobre.disabled = true;

    const espera = ctMenosMovimiento ? 0 : 900;
    ctTemporizadores.push(setTimeout(() => {
        if (ctSobreZona) ctSobreZona.classList.add("saliendo");
        ctTemporizadores.push(setTimeout(() => {
            ctSobreZona.hidden = true;
            ctCarta.hidden = false;
            experienciaCarta.scrollTop = 0;
            ctLanzarConfeti();

            const lineas = Array.from(document.querySelectorAll("#ctCarta .ct-parrafo, #ctCarta .ct-firma"));
            lineas.forEach((el, i) => {
                ctTemporizadores.push(setTimeout(() => el.classList.add("visible"), ctMenosMovimiento ? 0 : 500 + i * 1100));
            });
        }, ctMenosMovimiento ? 0 : 450));
    }, espera));
}

function abrirExperienciaCarta() {
    if (!experienciaCarta) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    ctReiniciarCarta();
    if (ctSobre) ctSobre.disabled = false;
    experienciaCarta.classList.add("activa");
    experienciaCarta.setAttribute("aria-hidden", "false");
    document.body.classList.add("carta-abierta");
    experienciaCarta.scrollTop = 0;
    if (ctSobre) ctSobre.focus({ preventScroll: true });
}

function cerrarExperienciaCarta() {
    if (!experienciaCarta) return;
    ctReiniciarCarta();
    experienciaCarta.classList.remove("activa");
    experienciaCarta.setAttribute("aria-hidden", "true");
    document.body.classList.remove("carta-abierta");
}

[
    ["ctSalir", cerrarExperienciaCarta],
    ["ctSobre", ctAbrirSobre],
    ["ctMasConfeti", () => ctLanzarConfeti(190)],
    ["ctTerminar", cerrarExperienciaCarta]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaCarta || !experienciaCarta.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaCarta();
});


// ============================================
// 18. EXPERIENCIA ESPECIAL: RULETA DE CITAS (DÍA 7)
// ============================================
// SOLO SE PUEDE GIRAR UNA VEZ. El resultado depende de RULETA_SEMILLA, así que sale igual en
// cualquier móvil u ordenador: borrar los datos del navegador no sirve para conseguir otra cita.
// - Para cambiar qué cita toca: cambia el texto de RULETA_SEMILLA (y prueba hasta que salga la que quieras).
// - Para editar las citas: RULETA_OPCIONES (puedes poner entre 4 y 12; mejor un número par).
// - Para volver a probarla en tu navegador: en la consola escribe localStorage.removeItem("ona_ruleta_dia7_v1")

const RULETA_SEMILLA = "ona-3";
const CLAVE_RULETA = "ona_ruleta_dia7_v1";

const RULETA_OPCIONES = [
    { emoji: "🍣", corto: "SUSHI",    titulo: "Una cena de sushi",        detalle: "Hoy toca sushi, y tú pides primero." },
    { emoji: "🎬", corto: "CINE",     titulo: "Noche de cine",            detalle: "Peli, palomitas y tú eliges la película." },
    { emoji: "🛍️", corto: "COMPRAS",  titulo: "Tarde de compras",         detalle: "Una tarde de tiendas para ti. Tú eliges el sitio y yo te acompaño." },
    { emoji: "🥂", corto: "CENA TOP", titulo: "Cena en un sitio top",     detalle: "Una cena en un sitio bonito y especial, de los que se recuerdan." },
    { emoji: "🌅", corto: "PASEO",    titulo: "Paseo al atardecer",       detalle: "Caminar juntos mientras cae el sol, sin móviles ni prisas." },
    { emoji: "🎁", corto: "SORPRESA", titulo: "Plan sorpresa",            detalle: "Yo lo organizo todo y tú solo te dejas llevar." }
];

const experienciaRuleta = document.getElementById("experienciaRuleta");
const rlRueda = document.getElementById("rlRueda");
const rlBoton = document.getElementById("rlGirar");
const rlAviso = document.getElementById("rlAviso");
const rlVale = document.getElementById("rlVale");
const rlReducir = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
let rlGirando = false;
let rlConstruida = false;
let rlTemporizadores = [];

function rlHash(texto) {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i++) {
        h ^= texto.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
}

function rlIndiceResultado() {
    return rlHash(RULETA_SEMILLA) % RULETA_OPCIONES.length;
}

function rlLeerTirada() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_RULETA));
        return datos && datos.fecha ? datos : null;
    } catch (error) {
        return null;
    }
}

function rlGuardarTirada() {
    const datos = { fecha: new Date().toISOString() };
    try {
        localStorage.setItem(CLAVE_RULETA, JSON.stringify(datos));
    } catch (error) {
        console.warn("No se pudo guardar la tirada.", error);
    }
    return datos;
}

function rlLimpiarTemporizadores() {
    rlTemporizadores.forEach(clearTimeout);
    rlTemporizadores = [];
}

function rlConstruirRueda() {
    if (!rlRueda || rlConstruida) return;
    rlConstruida = true;

    const n = RULETA_OPCIONES.length;
    const seg = 360 / n;
    const R = 186;
    const punto = (angulo, radio) => {
        const t = angulo * Math.PI / 180;
        return [200 + radio * Math.sin(t), 200 - radio * Math.cos(t)];
    };

    let svg = '<circle cx="200" cy="200" r="198" fill="#c9a463"/><circle cx="200" cy="200" r="190" fill="#0a2219"/>';

    RULETA_OPCIONES.forEach((opcion, i) => {
        const [x1, y1] = punto(i * seg, R);
        const [x2, y2] = punto((i + 1) * seg, R);
        const grande = seg > 180 ? 1 : 0;
        svg += `<path class="rl-sector ${i % 2 ? "rl-par" : "rl-impar"}" data-i="${i}" d="M200 200 L${x1.toFixed(2)} ${y1.toFixed(2)} A${R} ${R} 0 ${grande} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"/>`;
    });

    RULETA_OPCIONES.forEach((opcion, i) => {
        const medio = (i + 0.5) * seg;
        svg += `<g class="rl-sector-texto" data-i="${i}" transform="rotate(${medio.toFixed(2)} 200 200)">` +
               `<text class="rl-emoji" x="200" y="68" text-anchor="middle">${opcion.emoji}</text>` +
               `<text class="rl-etiqueta" x="200" y="102" text-anchor="middle">${opcion.corto}</text></g>`;
    });

    for (let i = 0; i < n * 3; i++) {
        const [x, y] = punto(i * 360 / (n * 3), 194);
        svg += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.6" fill="${i % 2 ? "#fff6e4" : "#7a5a22"}"/>`;
    }

    rlRueda.innerHTML = svg;
}

function rlPonerRotacion(grados) {
    rlRueda.style.transition = "none";
    rlRueda.style.transform = `rotate(${grados}deg)`;
    void rlRueda.getBoundingClientRect();
    rlRueda.style.transition = "";
}

function rlMarcarGanadora(i) {
    rlRueda.querySelectorAll("[data-i]").forEach((el) => {
        el.classList.toggle("ganadora", Number(el.dataset.i) === i);
    });
}

function rlMostrarVale(i, tirada) {
    const opcion = RULETA_OPCIONES[i];
    const fecha = new Date(tirada.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("rlValeEmoji").textContent = opcion.emoji;
    document.getElementById("rlValeTitulo").textContent = opcion.titulo;
    document.getElementById("rlValeDetalle").textContent = opcion.detalle;
    document.getElementById("rlValeFecha").textContent = `Tirada el ${fecha}`;
    document.getElementById("rlValeCodigo").textContent = `Nº ONA-07-${(rlHash(RULETA_SEMILLA) % 9000) + 1000}`;
    rlVale.hidden = false;
    rlTemporizadores.push(setTimeout(() => {
        rlVale.scrollIntoView({ behavior: rlReducir ? "auto" : "smooth", block: "center" });
    }, 250));
}

function rlPrepararEstado() {
    rlLimpiarTemporizadores();
    rlGirando = false;
    rlVale.hidden = true;
    rlMarcarGanadora(-1);

    const tirada = rlLeerTirada();
    if (tirada) {
        const n = RULETA_OPCIONES.length;
        const i = rlIndiceResultado();
        rlPonerRotacion(360 - (i + 0.5) * (360 / n));
        rlMarcarGanadora(i);
        rlBoton.disabled = true;
        rlBoton.textContent = "LISTO";
        rlAviso.textContent = "Ya has girado la ruleta. Este es tu vale.";
        rlMostrarVale(i, tirada);
    } else {
        rlPonerRotacion(0);
        rlBoton.disabled = false;
        rlBoton.textContent = "GIRAR";
        rlAviso.textContent = "Solo hay una tirada. Pulsa GIRAR cuando estés lista.";
    }
}

function rlGirar() {
    if (rlGirando || rlLeerTirada()) return;
    rlGirando = true;

    // Se guarda ANTES de girar: si cierra la web a mitad, la tirada ya ha contado.
    const tirada = rlGuardarTirada();
    const n = RULETA_OPCIONES.length;
    const seg = 360 / n;
    const i = rlIndiceResultado();
    const desvio = (Math.random() - 0.5) * seg * 0.55;
    const destino = 360 * 6 + 360 - ((i + 0.5) * seg + desvio);

    rlBoton.disabled = true;
    rlAviso.textContent = "Girando… ¡mucha suerte!";
    rlRueda.style.transform = `rotate(${destino}deg)`;

    rlTemporizadores.push(setTimeout(() => {
        rlGirando = false;
        rlMarcarGanadora(i);
        rlBoton.textContent = "LISTO";
        rlAviso.textContent = "¡Tu cita está decidida!";
        rlMostrarVale(i, tirada);
    }, rlReducir ? 500 : 6500));
}

function abrirExperienciaRuleta() {
    if (!experienciaRuleta) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaRuleta.classList.add("activa");
    experienciaRuleta.setAttribute("aria-hidden", "false");
    document.body.classList.add("ruleta-abierto");
    experienciaRuleta.scrollTop = 0;
    rlConstruirRueda();
    rlPrepararEstado();
}

function cerrarExperienciaRuleta() {
    if (!experienciaRuleta) return;
    rlLimpiarTemporizadores();
    rlGirando = false;
    experienciaRuleta.classList.remove("activa");
    experienciaRuleta.setAttribute("aria-hidden", "true");
    document.body.classList.remove("ruleta-abierto");
}

[
    ["rlSalir", cerrarExperienciaRuleta],
    ["rlTerminar", cerrarExperienciaRuleta],
    ["rlGirar", rlGirar]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaRuleta || !experienciaRuleta.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaRuleta();
});


// ============================================
// 19. EXPERIENCIA ESPECIAL: UNA ROSA PARA TI (DÍA 12)
// ============================================
// La rosa se dibuja aquí mismo (SVG) y florece al tocarla. Al abrirse aparece el vale por unas flores.
// El texto del vale está en index.html (sección "experienciaRosa").

const CLAVE_ROSA = "ona_rosa_dia12_v1";
const experienciaRosa = document.getElementById("experienciaRosa");
const rsEscena = document.getElementById("rsEscena");
const rsTexto = document.getElementById("rsTexto");
const rsPista = document.getElementById("rsPista");
const rsVale = document.getElementById("rsVale");
let rsTemporizadores = [];

function rsConstruirRosa() {
    const svg = document.getElementById("rsRosa");
    if (!svg || svg.dataset.listo) return;
    svg.dataset.listo = "1";

    const capas = [
        { n: 6, off: 0,  c: 0.52, o: 1.00, g: "rsG1", d: 0.00 },
        { n: 5, off: 36, c: 0.46, o: 0.80, g: "rsG2", d: 0.12 },
        { n: 4, off: 18, c: 0.40, o: 0.60, g: "rsG3", d: 0.24 },
        { n: 3, off: 60, c: 0.34, o: 0.40, g: "rsG4", d: 0.36 }
    ];

    let petalos = "";
    capas.forEach((capa) => {
        for (let i = 0; i < capa.n; i++) {
            let a = capa.off + i * (360 / capa.n);
            if (a > 180) a -= 360;
            petalos += `<g transform="translate(150 150)"><g class="rs-ang" style="--a:${a.toFixed(1)};--d:${capa.d}s">` +
                       `<g class="rs-p" style="--c:${capa.c};--o:${capa.o};--d:${capa.d}s">` +
                       `<use href="#rsPetalo" fill="url(#${capa.g})" stroke="rgba(50,0,14,.35)" stroke-width="1"/></g></g></g>`;
        }
    });

    const caida = [
        { x: 120, dx: -40, t: 1.0, dur: 5.2 },
        { x: 175, dx: 36,  t: 2.2, dur: 5.8 },
        { x: 95,  dx: 24,  t: 3.4, dur: 6.2 },
        { x: 200, dx: -30, t: 4.4, dur: 5.5 },
        { x: 150, dx: 50,  t: 5.4, dur: 6.0 }
    ].map((p) => `<g class="rs-caida" style="--x:${p.x};--dx:${p.dx};--t:${p.t}s;--dur:${p.dur}s">` +
                 `<use href="#rsPetalo" fill="url(#rsG3)" transform="scale(.17)"/></g>`).join("");

    const brillos = [
        [58, 92, 0.2], [246, 84, 0.9], [34, 176, 1.5], [266, 166, 0.5],
        [96, 36, 1.2], [206, 30, 1.9], [150, 12, 0.7]
    ].map(([x, y, t]) => `<g transform="translate(${x} ${y})"><path class="rs-brillo" style="--t:${t}s" ` +
                         `d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2Z" fill="#f3dfae"/></g>`).join("");

    svg.innerHTML =
        '<defs>' +
            '<path id="rsPetalo" d="M0 0 C -34 -14, -46 -62, -8 -94 C -2 -97, 2 -97, 8 -94 C 46 -62, 34 -14, 0 0 Z"/>' +
            '<radialGradient id="rsG1" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#5c0a1f"/><stop offset="1" stop-color="#9a1536"/></radialGradient>' +
            '<radialGradient id="rsG2" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#7a1030"/><stop offset="1" stop-color="#c21f47"/></radialGradient>' +
            '<radialGradient id="rsG3" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#a3163a"/><stop offset="1" stop-color="#dc3a5f"/></radialGradient>' +
            '<radialGradient id="rsG4" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#c92148"/><stop offset="1" stop-color="#f06a88"/></radialGradient>' +
            '<linearGradient id="rsGH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f5a33"/><stop offset="1" stop-color="#4b9a5a"/></linearGradient>' +
            '<radialGradient id="rsGlow"><stop offset="0" stop-color="#e3c58f" stop-opacity=".55"/><stop offset="1" stop-color="#e3c58f" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<circle class="rs-resplandor" cx="150" cy="150" r="140" fill="url(#rsGlow)"/>' +
        '<path class="rs-tallo" d="M150 410 C 158 330, 144 250, 150 152" fill="none" stroke="#2f6b3a" stroke-width="7" stroke-linecap="round"/>' +
        '<g transform="translate(152 322) rotate(-8)"><g class="rs-hoja" style="--t:1.0s"><path d="M0 0 C 30 -34, 78 -40, 108 -20 C 78 6, 34 16, 0 0 Z" fill="url(#rsGH)"/><path d="M6 0 C 38 -12, 70 -18, 100 -19" stroke="rgba(255,255,255,.28)" fill="none"/></g></g>' +
        '<g transform="translate(148 268) scale(-1 1) rotate(-12)"><g class="rs-hoja" style="--t:1.25s"><path d="M0 0 C 30 -34, 78 -40, 108 -20 C 78 6, 34 16, 0 0 Z" fill="url(#rsGH)"/><path d="M6 0 C 38 -12, 70 -18, 100 -19" stroke="rgba(255,255,255,.28)" fill="none"/></g></g>' +
        '<g class="rs-cabeza">' +
            '<path d="M150 146 C 126 140, 118 160, 126 176 C 138 168, 146 170, 150 184 C 154 170, 162 168, 174 176 C 182 160, 174 140, 150 146Z" fill="#2f6b3a"/>' +
            petalos +
            '<g class="rs-centro"><circle cx="150" cy="150" r="9" fill="#7a0f2b"/><path d="M141 150 q9 -13 18 0 q-9 9 -18 0" fill="none" stroke="rgba(255,190,205,.55)" stroke-width="1.4"/></g>' +
        '</g>' +
        caida + brillos;
}

function rsLimpiarTemporizadores() {
    rsTemporizadores.forEach(clearTimeout);
    rsTemporizadores = [];
}

function rsFechaEmision() {
    let iso = null;
    try { iso = localStorage.getItem(CLAVE_ROSA); } catch (error) { /* sin almacenamiento */ }
    if (!iso) {
        iso = new Date().toISOString();
        try { localStorage.setItem(CLAVE_ROSA, iso); } catch (error) { /* sin almacenamiento */ }
    }
    return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function rsFlorecer() {
    if (!rsEscena || rsEscena.classList.contains("florecida")) return;
    rsEscena.classList.add("florecida");
    if (rsPista) rsPista.classList.add("oculta");
    if (rsTexto) rsTexto.textContent = "Mira cómo se abre… y detrás de cada pétalo hay algo para ti.";

    rsTemporizadores.push(setTimeout(() => {
        const fecha = document.getElementById("rsValeFecha");
        if (fecha) fecha.textContent = `Emitido el ${rsFechaEmision()}`;
        if (rsTexto) rsTexto.textContent = "Esta rosa es tuya, y trae un vale muy especial.";
        if (rsVale) {
            rsVale.hidden = false;
            rsVale.scrollIntoView({ behavior: rlReducir ? "auto" : "smooth", block: "center" });
        }
    }, rlReducir ? 300 : 2800));
}

function abrirExperienciaRosa() {
    if (!experienciaRosa) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    rsLimpiarTemporizadores();
    rsConstruirRosa();
    rsEscena.classList.remove("florecida");
    if (rsPista) rsPista.classList.remove("oculta");
    if (rsVale) rsVale.hidden = true;
    if (rsTexto) rsTexto.textContent = "Esta rosa todavía no ha abierto. Tócala y mira qué esconde.";
    experienciaRosa.classList.add("activa");
    experienciaRosa.setAttribute("aria-hidden", "false");
    document.body.classList.add("rosa-abierto");
    experienciaRosa.scrollTop = 0;
}

function cerrarExperienciaRosa() {
    if (!experienciaRosa) return;
    rsLimpiarTemporizadores();
    experienciaRosa.classList.remove("activa");
    experienciaRosa.setAttribute("aria-hidden", "true");
    document.body.classList.remove("rosa-abierto");
}

[
    ["rsSalir", cerrarExperienciaRosa],
    ["rsTerminar", cerrarExperienciaRosa],
    ["rsEscena", rsFlorecer]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaRosa || !experienciaRosa.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaRosa();
});


// ============================================
// 20. EXPERIENCIA ESPECIAL: CUESTIONARIO DE NUESTRA HISTORIA (DÍA 8)
// ============================================
// SOLO SE PUEDE HACER UNA VEZ. Cada respuesta se guarda en el momento de elegirla y no se puede cambiar.
// Si cierra la web a mitad, al volver continúa en la pregunta que le tocaba. Al terminar, siempre ve su puntuación.
// - Editar preguntas: array QUIZ_PREGUNTAS (p = pregunta, o = opciones, c = posición de la correcta: 0=A, 1=B, 2=C, 3=D).
// - Volver a hacerlo en TU navegador (para probar): F12 → consola → localStorage.removeItem("ona_quiz_dia8_v1")

const CLAVE_QUIZ = "ona_quiz_dia8_v1";

const QUIZ_PREGUNTAS = [
    { p: "¿Qué día nos dimos nuestro primer beso?",
      o: ["6 de diciembre.", "1 de febrero.", "12 de marzo.", "1 de marzo."], c: 1 },
    { p: "¿Qué día empezamos oficialmente nuestra relación?",
      o: ["1 de febrero.", "14 de febrero.", "12 de marzo.", "12 de abril."], c: 2 },
    { p: "¿A qué restaurante fuimos a cenar en nuestra primera cita juntos?",
      o: ["Dragon Sushi.", "La Tagliatella.", "Can Torrat.", "L'Artista."], c: 1 },
    { p: "¿Cuál fue el destino de nuestro primer viaje juntos?",
      o: ["París.", "Málaga.", "Menorca.", "Madrid."], c: 2 },
    { p: "¿En qué gimnasio coincidíamos principalmente antes de que nuestra historia avanzara?",
      o: ["VivaGym.", "Basic-Fit.", "Synergym.", "Megasport."], c: 2 },
    { p: "¿Qué fui a enseñarte a tu casa, convirtiéndome por un rato en tu profesor particular?",
      o: ["Word.", "PowerPoint.", "Excel.", "Photoshop."], c: 2 },
    { p: "¿Qué nos regalamos por nuestro primer mes de novios?",
      o: ["Ella me regaló una pulsera y yo un collar.",
          "Ella me regaló unos pendientes y yo un oso de peluche.",
          "Una caja de bombones y una carta.",
          "Ella me regaló un reloj y yo una rosa."], c: 1 },
    { p: "¿Qué anécdota de París creo que fue una de las más graciosas para mí?",
      o: ["Los vendedores ambulantes diciendo «ONE EURO».", "Robar la botella.", "La calor que hacía.", "No entender absolutamente nada de francés."], c: 1 },
    { p: "¿En qué lugar te hiciste las uñas fuera de Mallorca estando juntos?",
      o: ["Nerja.", "Málaga.", "Menorca.", "París."], c: 0 },
    { p: "¿Cuánto te amo?",
      o: ["Muchísimo.", "Más que a nada.", "Una barbaridad.", "Infinito."], c: 3 }
];

const experienciaQuiz = document.getElementById("experienciaQuiz");
const qzVistas = {
    intro: document.getElementById("qzIntro"),
    juego: document.getElementById("qzJuego"),
    resultado: document.getElementById("qzResultado")
};
const qzReducir = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
let qzRespuestas = [];
let qzBloqueado = false;
let qzTemporizadores = [];

function qzLeer() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_QUIZ));
        return datos && Array.isArray(datos.respuestas) ? datos.respuestas : [];
    } catch (error) {
        return [];
    }
}

function qzGuardar() {
    try {
        localStorage.setItem(CLAVE_QUIZ, JSON.stringify({ respuestas: qzRespuestas }));
    } catch (error) {
        console.warn("No se pudo guardar el progreso.", error);
    }
}

function qzLimpiarTemporizadores() {
    qzTemporizadores.forEach((id) => { clearTimeout(id); clearInterval(id); });
    qzTemporizadores = [];
}

function qzMostrar(vista) {
    Object.keys(qzVistas).forEach((nombre) => { qzVistas[nombre].hidden = nombre !== vista; });
    experienciaQuiz.scrollTop = 0;
}

function qzPuntuacion() {
    return QUIZ_PREGUNTAS.reduce((total, pregunta, i) => total + (qzRespuestas[i] === pregunta.c ? 1 : 0), 0);
}

function qzPintarPregunta() {
    const n = qzRespuestas.length;
    const pregunta = QUIZ_PREGUNTAS[n];
    const total = QUIZ_PREGUNTAS.length;
    const letras = ["A", "B", "C", "D"];

    qzBloqueado = false;
    document.getElementById("qzContador").textContent = `PREGUNTA ${n + 1} DE ${total}`;
    document.getElementById("qzBarra").style.width = `${(n / total) * 100}%`;
    document.getElementById("qzPregunta").textContent = pregunta.p;

    const contenedor = document.getElementById("qzOpciones");
    contenedor.classList.remove("respondida");
    contenedor.innerHTML = "";
    pregunta.o.forEach((texto, i) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "qz-opcion";
        boton.dataset.i = i;
        const letra = document.createElement("span");
        letra.className = "qz-letra";
        letra.textContent = letras[i];
        const cuerpo = document.createElement("span");
        cuerpo.textContent = texto;
        boton.append(letra, cuerpo);
        boton.addEventListener("click", () => qzResponder(i));
        contenedor.appendChild(boton);
    });

    document.getElementById("qzFeedback").hidden = true;
    document.getElementById("qzSiguiente").hidden = true;

    const juego = qzVistas.juego;
    juego.classList.remove("qz-cambia");
    void juego.offsetWidth;
    juego.classList.add("qz-cambia");
}

function qzResponder(elegida) {
    if (qzBloqueado) return;
    const n = qzRespuestas.length;
    if (n >= QUIZ_PREGUNTAS.length) return;
    qzBloqueado = true;

    const pregunta = QUIZ_PREGUNTAS[n];
    const acierto = elegida === pregunta.c;

    // Se guarda al instante: esa respuesta ya no se puede cambiar ni repetir.
    qzRespuestas.push(elegida);
    qzGuardar();

    const contenedor = document.getElementById("qzOpciones");
    contenedor.classList.add("respondida");
    contenedor.querySelectorAll(".qz-opcion").forEach((boton) => {
        const i = Number(boton.dataset.i);
        if (i === pregunta.c) boton.classList.add("correcta");
        else if (i === elegida) boton.classList.add("incorrecta");
        else boton.classList.add("apagada");
    });

    const esUltima = qzRespuestas.length >= QUIZ_PREGUNTAS.length;
    const feedback = document.getElementById("qzFeedback");
    if (acierto) {
        feedback.textContent = "¡Correcto! Sabía que te acordarías. 💗";
    } else if (esUltima) {
        feedback.textContent = "Todas valen, pero la correcta es Infinito. 💗";
    } else {
        feedback.textContent = `Ay… era: ${pregunta.o[pregunta.c]}`;
    }
    feedback.hidden = false;

    document.getElementById("qzBarra").style.width = `${(qzRespuestas.length / QUIZ_PREGUNTAS.length) * 100}%`;

    const siguiente = document.getElementById("qzSiguiente");
    siguiente.innerHTML = esUltima ? "VER MI PUNTUACIÓN <span>→</span>" : "SIGUIENTE <span>→</span>";
    siguiente.hidden = false;
}

function qzSiguiente() {
    if (qzRespuestas.length >= QUIZ_PREGUNTAS.length) {
        qzMostrarResultado();
    } else {
        qzPintarPregunta();
    }
}

function qzMensaje(puntos) {
    if (puntos === 10) return ["¡Matrícula de honor!", "Te acuerdas de absolutamente todo, y eso me hace muy feliz. Esta historia es de las dos."];
    if (puntos >= 8) return ["¡Casi perfecta!", "Muy poquito se te escapa. Se nota que guardas cada momento tan bien como yo."];
    if (puntos >= 6) return ["¡Muy bien!", "Se te han escapado algunos recuerdos… habrá que repasarlos juntos con calma."];
    if (puntos >= 4) return ["Aprobado… raspado", "Toca repasar nuestra historia. Prometo ayudarte con las pistas."];
    return ["Mmm… esto pide una tarde entera", "Habrá que sentarse a recordar juntos todo lo que hemos vivido. Me encantará contártelo."];
}

function qzMostrarResultado() {
    qzMostrar("resultado");
    const total = QUIZ_PREGUNTAS.length;
    const puntos = qzPuntuacion();
    const [titulo, mensaje] = qzMensaje(puntos);

    document.getElementById("qzResTitulo").textContent = titulo;
    document.getElementById("qzResMensaje").textContent = mensaje;

    const puntitos = document.getElementById("qzPuntitos");
    puntitos.innerHTML = "";
    QUIZ_PREGUNTAS.forEach((pregunta, i) => {
        const punto = document.createElement("i");
        if (qzRespuestas[i] !== pregunta.c) punto.className = "fallo";
        puntitos.appendChild(punto);
    });

    const fallos = document.getElementById("qzFallos");
    fallos.innerHTML = "";
    const errores = QUIZ_PREGUNTAS.map((pregunta, i) => ({ pregunta, i })).filter(({ pregunta, i }) => qzRespuestas[i] !== pregunta.c);
    if (errores.length) {
        const cabecera = document.createElement("h3");
        cabecera.textContent = "LO QUE SE TE ESCAPÓ";
        fallos.appendChild(cabecera);
        errores.forEach(({ pregunta, i }) => {
            const linea = document.createElement("p");
            const negrita = document.createElement("b");
            negrita.textContent = `${i + 1}. `;
            linea.append(negrita, document.createTextNode(`${pregunta.p} `));
            const respuesta = document.createElement("b");
            respuesta.textContent = pregunta.o[pregunta.c];
            linea.appendChild(respuesta);
            fallos.appendChild(linea);
        });
        fallos.hidden = false;
    } else {
        fallos.hidden = true;
    }

    // Animación del aro y del número
    const aro = document.getElementById("qzAro");
    const numero = document.getElementById("qzPuntos");
    const largo = 377;
    aro.style.strokeDashoffset = String(largo);
    numero.textContent = qzReducir ? String(puntos) : "0";
    qzTemporizadores.push(setTimeout(() => {
        aro.style.strokeDashoffset = String(largo - (largo * puntos) / total);
    }, 150));
    if (!qzReducir && puntos > 0) {
        let actual = 0;
        const reloj = setInterval(() => {
            actual += 1;
            numero.textContent = String(actual);
            if (actual >= puntos) clearInterval(reloj);
        }, 1800 / puntos);
        qzTemporizadores.push(reloj);
    }
}

function abrirExperienciaQuiz() {
    if (!experienciaQuiz) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    qzLimpiarTemporizadores();

    const guardadas = qzLeer();
    if (guardadas.length >= qzRespuestas.length) qzRespuestas = guardadas;

    experienciaQuiz.classList.add("activa");
    experienciaQuiz.setAttribute("aria-hidden", "false");
    document.body.classList.add("quiz-abierto");

    if (qzRespuestas.length >= QUIZ_PREGUNTAS.length) {
        qzMostrarResultado();
    } else if (qzRespuestas.length > 0) {
        qzMostrar("juego");
        qzPintarPregunta();
    } else {
        qzMostrar("intro");
    }
}

function cerrarExperienciaQuiz() {
    if (!experienciaQuiz) return;
    qzLimpiarTemporizadores();
    experienciaQuiz.classList.remove("activa");
    experienciaQuiz.setAttribute("aria-hidden", "true");
    document.body.classList.remove("quiz-abierto");
}

[
    ["qzSalir", cerrarExperienciaQuiz],
    ["qzTerminar", cerrarExperienciaQuiz],
    ["qzEmpezar", () => { qzMostrar("juego"); qzPintarPregunta(); }],
    ["qzSiguiente", qzSiguiente]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaQuiz || !experienciaQuiz.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaQuiz();
});


// ============================================
// 21. EXPERIENCIA ESPECIAL: VALE DE MASAJE Y COSQUIS (DÍA 9)
// ============================================
// Al pulsar el botón se sortea un número de noches entre 1 y 5 (aleatorio de verdad) y se guarda:
// solo se sortea UNA vez; al volver a abrir el día 9 siempre le sale el mismo vale.
// - MASAJE_NOCHES_FIJAS: pon un número del 1 al 5 si quieres decidir tú cuántas noches le tocan (null = aleatorio).
// - Volver a sortear en TU navegador (para probar): F12 → consola → localStorage.removeItem("ona_masaje_dia9_v1")

const CLAVE_MASAJE = "ona_masaje_dia9_v1";
const MASAJE_NOCHES_MIN = 1;
const MASAJE_NOCHES_MAX = 5;
const MASAJE_NOCHES_FIJAS = null;

const experienciaMasaje = document.getElementById("experienciaMasaje");
const msDado = document.getElementById("msDado");
const msNumero = document.getElementById("msNumero");
const msLunas = document.getElementById("msLunas");
const msTexto = document.getElementById("msTexto");
const msVale = document.getElementById("msVale");
const msBotonRevelar = document.getElementById("msRevelar");
const msReducir = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
let msTemporizadores = [];
let msGirando = false;
let msResultadoSesion = null;

function msSortear() {
    const rango = MASAJE_NOCHES_MAX - MASAJE_NOCHES_MIN + 1;
    if (Number.isInteger(MASAJE_NOCHES_FIJAS) && MASAJE_NOCHES_FIJAS >= MASAJE_NOCHES_MIN && MASAJE_NOCHES_FIJAS <= MASAJE_NOCHES_MAX) {
        return MASAJE_NOCHES_FIJAS;
    }
    try {
        const lote = new Uint32Array(1);
        window.crypto.getRandomValues(lote);
        return MASAJE_NOCHES_MIN + (lote[0] % rango);
    } catch (error) {
        return MASAJE_NOCHES_MIN + Math.floor(Math.random() * rango);
    }
}

function msLeer() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_MASAJE));
        const n = datos && Number(datos.noches);
        if (datos && datos.fecha && Number.isInteger(n) && n >= MASAJE_NOCHES_MIN && n <= MASAJE_NOCHES_MAX) return datos;
    } catch (error) { /* sin datos */ }
    return msResultadoSesion;
}

function msGuardar(noches) {
    const datos = { noches, fecha: new Date().toISOString() };
    msResultadoSesion = datos;
    try {
        localStorage.setItem(CLAVE_MASAJE, JSON.stringify(datos));
    } catch (error) {
        console.warn("No se pudo guardar el sorteo.", error);
    }
    return datos;
}

function msLimpiarTemporizadores() {
    msTemporizadores.forEach(clearTimeout);
    msTemporizadores = [];
}

function msTextoNoches(n) {
    return n === 1 ? "1 noche" : `${n} noches`;
}

function msPintarLunas(n) {
    msLunas.innerHTML = "";
    for (let i = 0; i < n; i++) {
        const luna = document.createElement("span");
        luna.className = "ms-luna";
        luna.style.animationDelay = msReducir ? "0s" : `${i * 0.18}s`;
        luna.textContent = "🌙";
        msLunas.appendChild(luna);
    }
}

function msMostrarVale(datos) {
    const fecha = new Date(datos.fecha);
    document.getElementById("msValeDetalle").textContent =
        "Hasta que te quedes dormida, y durmiendo juntos durante:";
    document.getElementById("msValeNumero").textContent = String(datos.noches);
    document.getElementById("msValeNochesTxt").textContent = datos.noches === 1 ? "NOCHE 🌙" : "NOCHES 🌙";
    document.getElementById("msValeFecha").textContent =
        `Sorteado el ${fecha.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}`;
    document.getElementById("msValeCodigo").textContent =
        `Nº ONA-09-${String(fecha.getTime()).slice(-4)}`;
    msVale.hidden = false;
    msTemporizadores.push(setTimeout(() => {
        msVale.scrollIntoView({ behavior: msReducir ? "auto" : "smooth", block: "center" });
    }, 300));
}

function msPonerResultado(datos, conAnimacionFinal) {
    msNumero.textContent = String(datos.noches);
    msDado.classList.remove("girando");
    if (conAnimacionFinal) {
        msDado.classList.remove("final");
        void msDado.offsetWidth;
        msDado.classList.add("final");
    }
    msPintarLunas(datos.noches);
    msTexto.textContent = datos.noches === 1
        ? "Una noche, pero de las que se recuerdan. 💗"
        : `${datos.noches} noches durmiendo juntos. 💗`;
    document.getElementById("msAccionRevelar").hidden = true;
    msMostrarVale(datos);
}

function msRevelar() {
    if (msGirando || msLeer()) return;
    msGirando = true;

    // Se guarda ANTES de la animación: si cierra la web a mitad, el sorteo ya cuenta.
    const datos = msGuardar(msSortear());
    msBotonRevelar.disabled = true;
    msDado.classList.add("girando");

    if (msReducir) {
        msGirando = false;
        msPonerResultado(datos, false);
        return;
    }

    // El número va cambiando cada vez más despacio hasta parar en el resultado.
    const pasos = 20;
    let tiempo = 0;
    for (let k = 0; k < pasos; k++) {
        tiempo += 55 + k * k * 1.6;
        const ultimo = k === pasos - 1;
        msTemporizadores.push(setTimeout(() => {
            if (ultimo) {
                msGirando = false;
                msPonerResultado(datos, true);
            } else {
                msNumero.textContent = String(MASAJE_NOCHES_MIN + Math.floor(Math.random() * (MASAJE_NOCHES_MAX - MASAJE_NOCHES_MIN + 1)));
            }
        }, tiempo));
    }
}

function msPrepararEstado() {
    msLimpiarTemporizadores();
    msGirando = false;
    msVale.hidden = true;
    msLunas.innerHTML = "";
    msDado.classList.remove("girando", "final");
    const datos = msLeer();
    if (datos) {
        msPonerResultado(datos, false);
    } else {
        msNumero.textContent = "?";
        msBotonRevelar.disabled = false;
        document.getElementById("msAccionRevelar").hidden = false;
        msTexto.textContent = `Este vale tiene una sorpresa: la suerte decide cuántas noches, de ${MASAJE_NOCHES_MIN} a ${MASAJE_NOCHES_MAX}, dormiremos juntos. ¿Preparada para descubrirlo?`;
    }
}

function abrirExperienciaMasaje() {
    if (!experienciaMasaje) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaMasaje.classList.add("activa");
    experienciaMasaje.setAttribute("aria-hidden", "false");
    document.body.classList.add("masaje-abierto");
    experienciaMasaje.scrollTop = 0;
    msPrepararEstado();
}

function cerrarExperienciaMasaje() {
    if (!experienciaMasaje) return;
    msLimpiarTemporizadores();
    msGirando = false;
    experienciaMasaje.classList.remove("activa");
    experienciaMasaje.setAttribute("aria-hidden", "true");
    document.body.classList.remove("masaje-abierto");
}

[
    ["msSalir", cerrarExperienciaMasaje],
    ["msTerminar", cerrarExperienciaMasaje],
    ["msRevelar", msRevelar]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaMasaje || !experienciaMasaje.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaMasaje();
});


// ============================================
// 22. EXPERIENCIA ESPECIAL: NUESTRA CANCIÓN (DÍA 11)
// ============================================
// Reproductor con disco de vinilo. El archivo de la canción está en la carpeta "cancion/" (¡súbela a GitHub!).
// - Al abrir el día 11 intenta sonar sola; si el navegador no lo permite (móvil), se ve el botón de play destacado.
// - Para añadir la letra: pega el texto dentro de CANCION_LETRA (entre las comillas invertidas ``). Si está vacía, no se muestra el botón.
// - Para cambiar de canción: sustituye el archivo cancion/nuestra-cancion.mp3 (o cambia CANCION_ARCHIVO).

const CANCION_ARCHIVO = "cancion/nuestra-cancion.mp3";
const CANCION_LETRA = ``;

const experienciaCancion = document.getElementById("experienciaCancion");
const cnAudio = document.getElementById("cnAudio");
const cnDisco = document.getElementById("cnDisco");
const cnEcualizador = document.querySelector(".cn-ecualizador");
const cnPlay = document.getElementById("cnPlay");
const cnPlayIcono = document.getElementById("cnPlayIcono");
const cnBarra = document.getElementById("cnBarra");
const cnActual = document.getElementById("cnActual");
const cnTotal = document.getElementById("cnTotal");
const cnPista = document.getElementById("cnPista");
let cnArrastrando = false;

function cnFormato(segundos) {
    if (!isFinite(segundos) || segundos < 0) return "0:00";
    const m = Math.floor(segundos / 60);
    const s = Math.floor(segundos % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
}

function cnPintarBarra() {
    const total = cnAudio.duration;
    const valor = isFinite(total) && total > 0 ? (cnAudio.currentTime / total) * 1000 : 0;
    if (!cnArrastrando) cnBarra.value = String(valor);
    cnBarra.style.setProperty("--p", `${(Number(cnBarra.value) / 10).toFixed(2)}%`);
    cnActual.textContent = cnFormato(cnAudio.currentTime);
}

function cnEstado(sonando) {
    cnDisco.classList.toggle("sonando", sonando);
    cnEcualizador.classList.toggle("sonando", sonando);
    cnPlay.classList.toggle("pausa", sonando);
    cnPlay.classList.remove("pulsa");
    cnPlayIcono.textContent = sonando ? "❚❚" : "▶";
    cnPlay.setAttribute("aria-label", sonando ? "Pausar" : "Reproducir");
}

function cnReproducir() {
    if (!cnAudio.getAttribute("src")) {
        cnAudio.src = CANCION_ARCHIVO;
        cnAudio.load();
    }
    const promesa = cnAudio.play();
    if (promesa && typeof promesa.then === "function") {
        return promesa.then(() => true).catch(() => false);
    }
    return Promise.resolve(true);
}

function cnAlternar() {
    if (cnAudio.paused) {
        cnReproducir().then((ok) => {
            if (!ok) cnPista.textContent = "No se ha podido reproducir. Comprueba que la carpeta cancion está subida.";
        });
    } else {
        cnAudio.pause();
    }
}

function abrirExperienciaCancion() {
    if (!experienciaCancion) return;
    const ventana = document.getElementById("ventana");
    if (ventana) ventana.classList.remove("activa");
    experienciaCancion.classList.add("activa");
    experienciaCancion.setAttribute("aria-hidden", "false");
    document.body.classList.add("cancion-abierta");
    experienciaCancion.scrollTop = 0;

    if (!cnAudio.getAttribute("src")) {
        cnAudio.src = CANCION_ARCHIVO;
        cnAudio.load();
    }
    cnPista.textContent = "Pulsa play para escuchar";
    cnPlay.classList.add("pulsa");
    cnReproducir().then((ok) => {
        if (ok) cnPista.textContent = "Sonando… 🎶";
    });
}

function cerrarExperienciaCancion() {
    if (!experienciaCancion) return;
    cnAudio.pause();
    experienciaCancion.classList.remove("activa");
    experienciaCancion.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cancion-abierta");
}

if (cnAudio) {
    cnAudio.addEventListener("play", () => {
        cnEstado(true);
        cnPista.textContent = "Sonando… 🎶";
        if ("mediaSession" in navigator && typeof MediaMetadata === "function") {
            try {
                navigator.mediaSession.metadata = new MediaMetadata({ title: "Nuestra canción", artist: "Para Ona" });
            } catch (error) { /* sin metadatos */ }
        }
    });
    cnAudio.addEventListener("pause", () => {
        cnEstado(false);
        if (!cnAudio.ended) cnPista.textContent = "En pausa";
    });
    cnAudio.addEventListener("ended", () => {
        cnEstado(false);
        cnPista.textContent = "Esta canción es solo nuestra 💗 Pulsa play para escucharla otra vez";
        cnAudio.currentTime = 0;
        cnPintarBarra();
    });
    cnAudio.addEventListener("loadedmetadata", () => { cnTotal.textContent = cnFormato(cnAudio.duration); });
    cnAudio.addEventListener("durationchange", () => { cnTotal.textContent = cnFormato(cnAudio.duration); });
    cnAudio.addEventListener("timeupdate", cnPintarBarra);
    cnAudio.addEventListener("error", () => {
        cnEstado(false);
        cnPista.textContent = "No se encuentra la canción. Comprueba que la carpeta cancion está subida.";
    });
}

if (cnBarra) {
    cnBarra.addEventListener("input", () => {
        cnArrastrando = true;
        const total = cnAudio.duration;
        if (isFinite(total) && total > 0) {
            cnActual.textContent = cnFormato((Number(cnBarra.value) / 1000) * total);
        }
        cnBarra.style.setProperty("--p", `${(Number(cnBarra.value) / 10).toFixed(2)}%`);
    });
    cnBarra.addEventListener("change", () => {
        const total = cnAudio.duration;
        if (isFinite(total) && total > 0) cnAudio.currentTime = (Number(cnBarra.value) / 1000) * total;
        cnArrastrando = false;
    });
}

(function cnPrepararLetra() {
    const boton = document.getElementById("cnLetraBoton");
    const caja = document.getElementById("cnLetra");
    if (!boton || !caja || !CANCION_LETRA.trim()) return;
    caja.textContent = CANCION_LETRA.trim();
    boton.hidden = false;
    boton.addEventListener("click", () => {
        caja.hidden = !caja.hidden;
        boton.textContent = caja.hidden ? "VER LETRA" : "OCULTAR LETRA";
    });
})();

[
    ["cnSalir", cerrarExperienciaCancion],
    ["cnTerminar", cerrarExperienciaCancion],
    ["cnPlay", cnAlternar]
].forEach(([id, accion]) => {
    const boton = document.getElementById(id);
    if (boton) boton.addEventListener("click", accion);
});

document.addEventListener("keydown", (evento) => {
    if (!experienciaCancion || !experienciaCancion.classList.contains("activa")) return;
    if (evento.key === "Escape") cerrarExperienciaCancion();
    if (evento.key === " " && evento.target === document.body) { evento.preventDefault(); cnAlternar(); }
});
