/* =====================================================================
   lang-es.js - the SPANISH translations.

   This file is only DATA. The code that uses it is i18n.js.

   There are two parts:

   1. WORDS: a plain list of  "English text": "Spanish text".
      - The English side must match the text on the page EXACTLY (extra
        spaces and line breaks don't matter, but wording and punctuation do).
      - Text that is split up by a tag (for example a sentence with a
        <code> in the middle) is translated one piece at a time, so each
        piece gets its own line below. Write each piece so the full
        sentence reads well once the pieces sit next to each other.
      - Don't translate things that are code: ids, file names, event
        names, the promo code PURPLE10.

   2. PATTERNS: for text that has a changing part in it (a number, a
      name). Each one is  [ regular expression, function that builds the
      Spanish text ]. The helper t() lets a pattern translate a piece of
      itself.

   To add a language: copy this file to lang-xx.js, translate it, register
   it the same way at the bottom, and add it to LANGUAGES in i18n.js.
   ===================================================================== */

(function () {

  // ---------- 1. WORDS ----------
  var WORDS = {

    // ----- Top banner and left nav (layout.js) -----
    "Training Site": "Sitio de práctica",
    "Logout": "Cerrar sesión",
    "☀️ Light": "☀️ Claro",
    "🌙 Dark": "🌙 Oscuro",
    "Not logged in": "Sin sesión iniciada",
    "Open menu": "Abrir menú",
    "Language": "Idioma",
    "Login": "Inicio de sesión",
    "Activity Simulator": "Simulador de actividad",
    "Tagging": "Etiquetado",
    "Page Elements": "Elementos de la página",
    "Modals & Banners": "Modales y banners",
    "Multi-step Processes": "Procesos de varios pasos",
    "Project Setup": "Configuración de proyecto",
    "Checkout": "Finalizar compra",
    "Frames": "Frames",
    "Frames (separate page)": "Frames (página aparte)",
    "Guide Targeting": "Segmentación de guías",
    "Tooltip Targets": "Destinos para tooltips",
    "Scroll Targets": "Destinos con scroll",
    "Scroll to Reveal": "Scroll para revelar",
    "Duplicate DOM": "DOM duplicado",
    "Widgets & Feedback": "Widgets y opiniones",
    "Data Table": "Tabla de datos",
    "AI Agent": "Agente de IA",
    "About this site": "Acerca de este sitio",
    "Getting started": "Primeros pasos",

    // ----- Descriptions shown on the About page (built from layout.js) -----
    "A pretend login with no backend. The form saves a username, account, role and plan in localStorage, and Pendo is identified with those values. Logout clears them.":
      "Un inicio de sesión de mentira, sin backend. El formulario guarda un usuario, una cuenta, un rol y un plan en localStorage, y Pendo se identifica con esos valores. Cerrar sesión los borra.",
    "Generates visitor activity for you: clicks, page loads, form fills and logins from fake visitors. Pick scenarios, how many visitors and how fast, then press Start.":
      "Genera actividad de visitantes por ti: clics, cargas de página, formularios completados e inicios de sesión de visitantes falsos. Elige los escenarios, cuántos visitantes y la velocidad, y pulsa Iniciar.",
    "A lot of elements to practice tagging: ids, custom attributes, identical twins, dynamic ids, elements that appear or vanish, forms, tabs, shadow DOM, repeated table rows, nested clicks, SVG icons, links and track events.":
      "Muchos elementos para practicar el etiquetado: ids, atributos personalizados, gemelos idénticos, ids dinámicos, elementos que aparecen o desaparecen, formularios, pestañas, shadow DOM, filas de tabla repetidas, clics anidados, iconos SVG, enlaces y eventos track.",
    "Two regular modals that swap with Next and Back, a native dialog that opens in the browser's top layer, a banner slot and a toast.":
      "Dos modales normales que se alternan con Siguiente y Atrás, un diálogo nativo que se abre en la capa superior del navegador, un espacio para banner y un toast.",
    "A 3-step wizard where every step has its own URL. A good base for a walkthrough guide that crosses pages.":
      "Un asistente de 3 pasos donde cada paso tiene su propia URL. Una buena base para una guía de recorrido que atraviesa varias páginas.",
    "A mock store: add products, edit the cart, apply the promo code PURPLE10, then shipping, a fake payment form, review and a thank-you page. The cart is kept in localStorage; card details are never stored.":
      "Una tienda de mentira: agrega productos, edita el carrito, aplica el código promocional PURPLE10, y después envío, un formulario de pago falso, revisión y una página de agradecimiento. El carrito se guarda en localStorage; los datos de la tarjeta nunca se almacenan.",
    "A real separate page (not part of the single-page app) with two iframes and one button outside them. Pendo is installed in each frame separately.":
      "Una página independiente de verdad (no forma parte de la aplicación de una sola página) con dos iframes y un botón fuera de ellos. Pendo se instala en cada frame por separado.",
    "Elements placed around the page (corners, cards, near the bottom) for tooltips to point at, plus a notification bell with a badge.":
      "Elementos repartidos por la página (esquinas, tarjetas, cerca del final) para que los tooltips apunten a ellos, más una campana de notificaciones con una insignia.",
    "Targets that start off screen: far down the page, at the bottom of a scrolling box, and far off to the right in a sideways strip.":
      "Destinos que empiezan fuera de la pantalla: muy abajo en la página, al final de una caja con scroll y muy a la derecha en una franja horizontal.",
    "Targets that are hidden until you scroll them into view, using each way Pendo treats an element as not visible: visibility hidden, opacity 0 and display none.":
      "Destinos que permanecen ocultos hasta que los desplazas a la vista, con cada una de las formas en que Pendo considera que un elemento no es visible: visibility hidden, opacity 0 y display none.",
    "The same element exists twice and only one copy is visible, with the first one in the page hidden. A Switch button swaps which copy is live.":
      "El mismo elemento existe dos veces y solo una copia es visible; la primera de la página está oculta. Un botón Cambiar alterna qué copia está activa.",
    "A floating help launcher, a consent bar stuck to the bottom of the window, a star rating form, a \"What's new\" list and a long scrolling area.":
      "Un botón flotante de ayuda, una barra de consentimiento fija en la parte inferior de la ventana, un formulario de valoración con estrellas, una lista de \"Novedades\" y una zona larga con scroll.",
    "A data grid: sort by clicking headers, drag or hide and move columns, search, and an edit modal. The icon-only buttons on every row are deliberately identical.":
      "Una cuadrícula de datos: ordena haciendo clic en los encabezados, arrastra, oculta y mueve columnas, busca y edita en un modal. Los botones de solo icono de cada fila son idénticos a propósito.",
    "A mock chat assistant with canned replies, a typing indicator, tool-step lines, source links and copy and thumbs buttons, for practicing tagging a chat experience.":
      "Un asistente de chat de mentira con respuestas predefinidas, un indicador de escritura, líneas de pasos de herramientas, enlaces a fuentes y botones de copiar y de pulgares, para practicar el etiquetado de una experiencia de chat.",
    "What is on this site and how to use it.":
      "Qué hay en este sitio y cómo usarlo.",

    // ----- Login page -----
    "Oh hai there!": "¡Hola, hola!",
    "This site was frankensteined together using ideas from the EE site and real-world examples from support tickets. It is meant to be a standalone package that anyone can download, add to their own git repo, and customize for their own purposes. The code here has been commented for ease of use/update/understanding. Check out":
      "Este sitio es un Frankenstein armado con ideas del sitio de EE y ejemplos reales de tickets de soporte. Está pensado como un paquete independiente que cualquiera puede descargar, agregar a su propio repositorio de git y personalizar para sus propios fines. El código está muy comentado para facilitar su uso, actualización y comprensión. Consulta",
    "at the bottom left for a menu of features.":
      "en la parte inferior izquierda para ver un menú de funciones.",
    "Enter any details you like. Your visitor information is saved to your local storage and persists across pages. Using \"log out\" clears that storage and returns you to anonymous.":
      "Escribe los datos que quieras. La información de tu visitante se guarda en tu almacenamiento local y se mantiene entre páginas. Al usar \"cerrar sesión\" se borra ese almacenamiento y vuelves a ser anónimo.",
    "Username (visitor ID)": "Usuario (ID de visitante)",
    "e.g. jane.doe@example.com": "p. ej. ana.perez@example.com",
    "Account (account ID)": "Cuenta (ID de cuenta)",
    "e.g. acme-corp": "p. ej. acme-corp",
    "Role (visitor metadata)": "Rol (metadatos del visitante)",
    "Learner": "Estudiante",
    "Admin": "Administrador",
    "Manager": "Gerente",
    "Plan (account metadata)": "Plan (metadatos de la cuenta)",
    "Free": "Gratis",
    "Pro": "Pro",
    "Enterprise": "Enterprise",
    "Log in": "Iniciar sesión",
    "Pendo isn't turned on yet": "Pendo todavía no está activado",
    "Open": "Abre",
    ", paste your Pendo API key in place of": ", pega tu clave de API de Pendo en lugar de",
    ", and reload. Find the key in Pendo under Settings > Subscription Settings > App Details > Install Settings. The domain this site is hosted on must also be allowed in your subscription settings.":
      ", y recarga la página. Encuentra la clave en Pendo, en Settings > Subscription Settings > App Details > Install Settings. El dominio donde se aloja este sitio también debe estar permitido en la configuración de tu suscripción.",

    // ----- Tagging page -----
    "Tagging Practice": "Práctica de etiquetado",
    "Use the Pendo Designer to tag each element. Every section is a slightly different challenge.":
      "Usa el Pendo Designer para etiquetar cada elemento. Cada sección es un reto un poco distinto.",
    "Easy mode: elements with ids": "Modo fácil: elementos con ids",
    "Each of these has a unique id. Tag them by id.": "Cada uno de estos tiene un id único. Etiquétalos por id.",
    "Save": "Guardar",
    "Cancel": "Cancelar",
    "Export": "Exportar",
    "A link": "Un enlace",
    "Settings": "Configuración",
    "Custom attributes": "Atributos personalizados",
    "No ids here, but each has a": "Aquí no hay ids, pero cada uno tiene un atributo",
    "attribute. Check Pendo's data-attribute settings.": ". Revisa la configuración de atributos de datos de Pendo.",
    "👻 Ghost": "👻 Fantasma",
    "🎮 Gamepad": "🎮 Mando",
    "☕ Coffee": "☕ Café",
    "🐛 Bug": "🐛 Bicho",
    "Identical twins": "Gemelos idénticos",
    "Same classes, no ids. How do you tag just ONE of them? (Hint: look at their surroundings or their text.)":
      "Mismas clases, sin ids. ¿Cómo etiquetas solo UNO de ellos? (Pista: fíjate en lo que los rodea o en su texto.)",
    "We're the same": "Somos iguales",
    "Click me": "Haz clic aquí",
    "Except for": "Excepto por",
    "our headings": "nuestros encabezados",
    "Dynamic ids": "Ids dinámicos",
    "These ids are random and change every time you refresh (tagging.js does this). Find another way to target them.":
      "Estos ids son aleatorios y cambian cada vez que recargas (lo hace tagging.js). Busca otra forma de seleccionarlos.",
    "Random 1": "Aleatorio 1",
    "Random 2": "Aleatorio 2",
    "Random 3": "Aleatorio 3",
    "Now you see me...": "Ahora me ves...",
    "Elements that appear, disappear or only show on hover.": "Elementos que aparecen, desaparecen o solo se muestran al pasar el cursor.",
    "Toggle secret": "Mostrar/ocultar secreto",
    "Click me and I vanish": "Haz clic y desaparezco",
    "(a button appears here after 4 seconds)": "(aquí aparece un botón después de 4 segundos)",
    "Hover over me ▾": "Pasa el cursor por aquí ▾",
    "First choice": "Primera opción",
    "Second choice": "Segunda opción",
    "Third choice": "Tercera opción",
    "Secret!": "¡Secreto!",
    "I showed up late": "Llegué tarde",
    "Tag the button inside the secret": "Etiqueta el botón que está dentro del secreto",
    "Form elements": "Elementos de formulario",
    "Inputs, checkboxes, radios and dropdowns.": "Campos de texto, casillas, botones de opción y listas desplegables.",
    "Name": "Nombre",
    "Your name": "Tu nombre",
    "Subscribe to the newsletter": "Suscribirme al boletín",
    "I agree to the terms": "Acepto los términos",
    "Small": "Pequeño",
    "Medium": "Mediano",
    "Large": "Grande",
    "Favorite color": "Color favorito",
    "Purple": "Morado",
    "Also purple": "También morado",
    "Violet": "Violeta",
    "Submit": "Enviar",
    "Tabs and accordions": "Pestañas y acordeones",
    "Tabs swap content in place. The URL never changes.": "Las pestañas cambian el contenido en el mismo lugar. La URL nunca cambia.",
    "Tab One": "Pestaña uno",
    "Tab Two": "Pestaña dos",
    "Tab Three": "Pestaña tres",
    "Panel one.": "Panel uno.",
    "Button in one": "Botón en uno",
    "Panel two.": "Panel dos.",
    "Button in two": "Botón en dos",
    "Panel three.": "Panel tres.",
    "Button in three": "Botón en tres",
    "Accordion item A": "Elemento de acordeón A",
    "Hidden content A.": "Contenido oculto A.",
    "Button A": "Botón A",
    "Accordion item B": "Elemento de acordeón B",
    "Hidden content B.": "Contenido oculto B.",
    "Button B": "Botón B",
    "Click it a lot": "Haz muchos clics",
    "Good for checking that Pendo counts every click.": "Sirve para comprobar que Pendo cuenta todos los clics.",
    "Click counter": "Contador de clics",
    "Clicks:": "Clics:",
    "Shadow DOM": "Shadow DOM",
    "The button below lives inside a shadow root (tagging.js builds it).":
      "El botón de abajo vive dentro de un shadow root (lo construye tagging.js).",
    "I live in the Shadow DOM": "Vivo en el Shadow DOM",
    "Track events (not clicks)": "Eventos track (no clics)",
    "These send custom": "Estos envían eventos personalizados",
    "events. Open the browser console to see them logged.":
      ". Abre la consola del navegador para verlos registrados.",
    "Search + Enter": "Buscar + Enter",
    "Type, then press Enter": "Escribe y pulsa Enter",
    "Choose a flavor": "Elige un sabor",
    "Pick one...": "Elige uno...",
    "Grape": "Uva",
    "Lavender": "Lavanda",
    "Plain (boring)": "Normal (aburrido)",
    "Repeated rows": "Filas repetidas",
    "Every row has the same Edit / Delete buttons. Tag \"Delete\" for ONE row only, then try tagging it for ALL rows. (Delete really removes the row; refresh to get it back.)":
      "Todas las filas tienen los mismos botones Editar / Eliminar. Etiqueta \"Eliminar\" en UNA sola fila y luego prueba a etiquetarlo en TODAS las filas. (Eliminar quita la fila de verdad; recarga para recuperarla.)",
    "Team": "Equipo",
    "Actions": "Acciones",
    "Ada": "Ada",
    "Support": "Soporte",
    "Edit": "Editar",
    "Delete": "Eliminar",
    "Grace": "Grace",
    "Engineering": "Ingeniería",
    "Linus": "Linus",
    "Margaret": "Margaret",
    "Success": "Éxito del cliente",
    "Click the child, tag the parent": "Haz clic en el hijo, etiqueta al padre",
    "Each button contains smaller elements. Click different parts and watch the log below (tagging.js prints the element that was actually clicked). Pendo has to decide which one to tag.":
      "Cada botón contiene elementos más pequeños. Haz clic en distintas partes y mira el registro de abajo (tagging.js muestra el elemento en el que realmente se hizo clic). Pendo tiene que decidir cuál etiquetar.",
    "Ship": "Enviar",
    "it": "ya",
    "Whole card is clickable": "Toda la tarjeta es clicable",
    "(even this part)": "(incluso esta parte)",
    "Last click:": "Último clic:",
    "nothing yet": "todavía nada",
    "SVG and icon-only elements": "SVG y elementos de solo icono",
    "No text to match on. Clicks may land on the": "No hay texto con el que identificarlos. Los clics pueden caer en el",
    "or the": "o en el",
    "inside it.": "que está dentro.",
    "Favorite": "Favorito",
    "Star": "Estrella",
    "Add": "Agregar",
    "Clicking an emoji span also works:": "Hacer clic en un span con emoji también funciona:",
    "Links": "Enlaces",
    "Same look, different": "Misma apariencia, distintos",
    "s. Tag by href, text or position.": ". Etiqueta por href, por texto o por posición.",
    "Link to this page": "Enlace a esta página",
    "Link to Modals & Banners": "Enlace a Modales y banners",
    "Link to a real other page": "Enlace a otra página de verdad",
    "External link (new tab)": "Enlace externo (pestaña nueva)",
    "Same text": "Mismo texto",
    "More inputs": "Más campos",
    "Toggle switch, slider, date, textarea and file picker.": "Interruptor, control deslizante, fecha, área de texto y selector de archivos.",
    "Enable alerts": "Activar alertas",
    "Volume:": "Volumen:",
    "Pick a date": "Elige una fecha",
    "Notes": "Notas",
    "Type something...": "Escribe algo...",
    "Upload a file": "Sube un archivo",

    // ----- Guides: Modals & Banners -----
    "Guides: Modals & Banners": "Guías: modales y banners",
    "Pop-ups and strips you can target with guides (or use to test guides appearing alongside them).":
      "Ventanas emergentes y franjas que puedes usar como destino de guías (o para probar guías que aparecen junto a ellas).",
    "Regular modals": "Modales normales",
    "Ordinary overlay modals built from a": "Modales superpuestos normales construidos con un",
    "and a z-index. Modal #1 has a Next button that swaps to modal #2 (and Back swaps back). They are never open at the same time.":
      "y un z-index. El modal n.º 1 tiene un botón Siguiente que cambia al modal n.º 2 (y Atrás vuelve). Nunca están abiertos al mismo tiempo.",
    "Open modal": "Abrir modal",
    "Top-layer modal": "Modal en la capa superior",
    "This one is a native": "Este es un",
    "opened with": "nativo abierto con",
    ". The browser puts it in the": ". El navegador lo coloca en la",
    "top layer": "capa superior",
    ", above everything on the page regardless of z-index, so it behaves differently from the regular modals when a guide tries to appear over it.":
      ", por encima de todo lo de la página sin importar el z-index, así que se comporta distinto a los modales normales cuando una guía intenta aparecer encima.",
    "Open top-layer modal": "Abrir modal de capa superior",
    "Banner slot": "Espacio para banner",
    "An empty area at the top of a page is a classic guide target.":
      "Un área vacía en la parte superior de una página es un destino clásico para guías.",
    "📣 Maintenance tonight at 10pm.": "📣 Mantenimiento esta noche a las 10 p. m.",
    "Dismiss": "Descartar",
    "(banner area)": "(zona del banner)",
    "Show / hide banner": "Mostrar / ocultar banner",
    "Toast": "Toast",
    "Show a toast": "Mostrar un toast",

    // ----- Guides: Tooltip Targets -----
    "Guides: Tooltip Targets": "Guías: destinos para tooltips",
    "Elements spread around the page for tooltip guides to point at from different directions.":
      "Elementos repartidos por la página para que las guías con tooltip apunten a ellos desde distintas direcciones.",
    "Top left": "Arriba a la izquierda",
    "Notifications": "Notificaciones",
    "Reset badge": "Restablecer insignia",
    "Top right": "Arriba a la derecha",
    "New feature": "Función nueva",
    "A card with a heading": "Una tarjeta con encabezado",
    "NEW": "NUEVO",
    "Try it": "Pruébalo",
    "Another card": "Otra tarjeta",
    "A card without a badge.": "Una tarjeta sin insignia.",
    "Third card": "Tercera tarjeta",
    "Nothing special here.": "Nada especial aquí.",
    "Lower down the page": "Más abajo en la página",

    // ----- Project Setup (multi-step) -----
    "New Project Setup": "Configuración de un proyecto nuevo",
    "A pretend 3-step wizard.": "Un asistente de 3 pasos de mentira.",
    "Details": "Detalles",
    "Review": "Revisión",
    "Project name": "Nombre del proyecto",
    "My project": "Mi proyecto",
    "Description": "Descripción",
    "Next →": "Siguiente →",
    "Step 2 of 3": "Paso 2 de 3",
    "Send me email updates": "Enviarme novedades por correo",
    "Visibility": "Visibilidad",
    "Private": "Privado",
    "Public": "Público",
    "← Back": "← Atrás",
    "Step 3 of 3": "Paso 3 de 3",
    "Everything look good?": "¿Todo se ve bien?",
    "Finish": "Finalizar",
    "🎉 Project created!": "🎉 ¡Proyecto creado!",
    "Now go see the frames page →": "Ahora ve a la página de frames →",

    // ----- Guides: Duplicate DOM -----
    "Guides: Data Table": "Guías: tabla de datos",
    "Guides: Duplicate DOM": "Guías: DOM duplicado",
    "The same element exists twice, but only one copy is visible at a time. Target the visible one, then press Switch and see if the guide follows.":
      "El mismo elemento existe dos veces, pero solo una copia es visible a la vez. Elige como destino la visible, pulsa Cambiar y comprueba si la guía la sigue.",
    "Per-theme copies (": "Copias por tema (",
    "Both copies share the SAME id (": "Las dos copias comparten el MISMO id (",
    "), classes and text. Invalid HTML, but very common in the wild. The first one in the page is hidden.":
      "), clases y texto. Es HTML inválido, pero muy común en la práctica. La primera de la página está oculta.",
    "Account settings": "Configuración de la cuenta",
    "Copy 1 · first in the DOM": "Copia 1 · primera en el DOM",
    "Save changes": "Guardar cambios",
    "Copy 2 · second in the DOM": "Copia 2 · segunda en el DOM",
    "Switch copies": "Cambiar de copia",
    "Per-setting copies (": "Copias por ajuste (",
    "No ids at all. The hidden copy still takes up space (stacked in the same spot) so the page layout never shifts.":
      "Sin ids. La copia oculta sigue ocupando espacio (apilada en el mismo lugar), así que el diseño de la página nunca se desplaza.",
    "Invite a teammate": "Invitar a un compañero",
    "Send invite": "Enviar invitación",
    "Leftover \"previous view\" (": "\"Vista anterior\" sobrante (",
    "Mimics an SPA that keeps the old view in the page and just fades it out. An":
      "Imita una SPA que deja la vista anterior en la página y solo la desvanece. Un elemento con",
    "element still occupies space and still exists for DOM queries, so it's the sneakiest one.":
      "sigue ocupando espacio y sigue existiendo para las consultas al DOM, así que es el más traicionero.",
    "Export report": "Exportar informe",

    // ----- Guides: Widgets & Feedback -----
    "Guides: Widgets & Feedback": "Guías: widgets y opiniones",
    "A floating help launcher, a consent bar, a rating form and a long page to scroll.":
      "Un botón flotante de ayuda, una barra de consentimiento, un formulario de valoración y una página larga para desplazarse.",
    "What's new": "Novedades",
    "A list with badges. Good for a \"what's new\" announcement guide.":
      "Una lista con insignias. Sirve para una guía de anuncio de \"novedades\".",
    "Dark mode is here.": "Ya llegó el modo oscuro.",
    "Learn more": "Más información",
    "Faster exports.": "Exportaciones más rápidas.",
    "BETA": "BETA",
    "Shared dashboards.": "Paneles compartidos.",
    "Rate your experience": "Valora tu experiencia",
    "Click a star, add a comment, send it. A \"thank you\" replaces the form. Sends a":
      "Haz clic en una estrella, agrega un comentario y envíalo. Un \"gracias\" reemplaza al formulario. Envía un evento",
    "event.": ".",
    "Rating": "Valoración",
    "1 star": "1 estrella",
    "2 stars": "2 estrellas",
    "3 stars": "3 estrellas",
    "4 stars": "4 estrellas",
    "5 stars": "5 estrellas",
    "Anything else?": "¿Algo más?",
    "Send feedback": "Enviar opinión",
    "Thank you!": "¡Gracias!",
    "Scroll down": "Desplázate hacia abajo",
    "A tall spacer, then a target at the very bottom. For testing guides that wait for scrolling.":
      "Un espaciador alto y, al final del todo, un destino. Para probar guías que esperan al scroll.",
    "⬇ keep scrolling ⬇": "⬇ sigue desplazándote ⬇",
    "You made it": "Lo lograste",
    "Open help": "Abrir ayuda",
    "How can we help?": "¿Cómo podemos ayudarte?",
    "Keyboard shortcuts": "Atajos de teclado",
    "Contact us": "Contáctanos",
    "We use cookies (not really). Pretend this is a consent banner.":
      "Usamos cookies (es broma). Imagina que esto es un banner de consentimiento.",
    "Accept": "Aceptar",
    "Decline": "Rechazar",

    // ----- Guides: Scroll to Reveal -----
    "Guides: Scroll to Reveal": "Guías: scroll para revelar",
    "The targets exist in the page but are hidden until you scroll to them. Can your guide wait for them to become visible?":
      "Los destinos existen en la página, pero están ocultos hasta que te desplazas hasta ellos. ¿Puede tu guía esperar a que se vuelvan visibles?",
    "How it works": "Cómo funciona",
    "Scroll down. When a holder is fully on screen, its button switches from hidden to visible. The status text under each one shows the current state. \"Reset all\" hides them again.":
      "Desplázate hacia abajo. Cuando un contenedor está completamente en pantalla, su botón pasa de oculto a visible. El texto de estado bajo cada uno muestra el estado actual. \"Restablecer todo\" los oculta de nuevo.",
    "Reset all": "Restablecer todo",
    "Revealed (was visibility: hidden)": "Revelado (antes visibility: hidden)",
    "Revealed (was opacity: 0)": "Revelado (antes opacity: 0)",
    "Revealed (was display: none)": "Revelado (antes display: none)",
    "Inside a scrolling box (": "Dentro de una caja con scroll (",
    "Revealed only when scrolled into view": "Se revela solo al desplazarlo a la vista",
    "inside the box": "dentro de la caja",
    "Revealed in the box": "Revelado en la caja",

    // ----- Guides: Scroll Targets -----
    "Guides: Scroll Targets": "Guías: destinos con scroll",
    "Each case below hides its target out of view. Does your guide find it, scroll to it, and point at it correctly?":
      "Cada caso de abajo esconde su destino fuera de la vista. ¿Tu guía lo encuentra, se desplaza hasta él y lo señala correctamente?",
    "Far down the page": "Muy abajo en la página",
    "The target is a button at the very bottom of this page, thousands of pixels below the top. Scroll, or use the button.":
      "El destino es un botón al final de esta página, a miles de píxeles de la parte superior. Desplázate o usa el botón.",
    "Jump to the bottom": "Ir al final",
    "Inside a scrolling box": "Dentro de una caja con scroll",
    "This box has its own scrollbar. The target is at the bottom of the box, so the box itself has to scroll before the target is visible.":
      "Esta caja tiene su propia barra de desplazamiento. El destino está al final de la caja, así que la propia caja tiene que desplazarse antes de que el destino sea visible.",
    "Target at the bottom of the box": "Destino al final de la caja",
    "Off to the right": "Muy a la derecha",
    "A strip that scrolls sideways. The target is far off the right edge.":
      "Una franja que se desplaza horizontalmente. El destino está muy lejos del borde derecho.",
    "⬅ scroll sideways ➡": "⬅ desplázate hacia los lados ➡",
    "Target at the far right": "Destino en el extremo derecho",
    "The bottom of the page": "El final de la página",
    "Target at the bottom of the page": "Destino al final de la página",
    "Back to top": "Volver arriba",

    // ----- Checkout -----
    "Shop": "Tienda",
    "Add a few things to your cart, then check out. Nothing here is real.":
      "Agrega algunas cosas a tu carrito y luego paga. Nada de esto es real.",
    "🛒 Cart (": "🛒 Carrito (",
    "Your Cart": "Tu carrito",
    "Order summary": "Resumen del pedido",
    "Promo code": "Código promocional",
    "Try PURPLE10": "Prueba PURPLE10",
    "Apply": "Aplicar",
    "← Keep shopping": "← Seguir comprando",
    "Checkout →": "Pagar →",
    "Shipping": "Envío",
    "Full name": "Nombre completo",
    "Street address": "Dirección",
    "City": "Ciudad",
    "ZIP": "Código postal",
    "Shipping method": "Método de envío",
    "Standard (3-5 days) · $5, free over $75": "Estándar (3-5 días) · $5, gratis a partir de $75",
    "Express (1-2 days) · $15": "Exprés (1-2 días) · $15",
    "Continue to payment →": "Continuar al pago →",
    "Payment": "Pago",
    "This is a mock form.": "Este es un formulario de mentira.",
    "Don't type a real card number. Any made-up digits will do, and nothing is stored or sent.":
      "No escribas un número de tarjeta real. Sirven unos dígitos inventados, y nada se guarda ni se envía.",
    "Credit card": "Tarjeta de crédito",
    "Pay by invoice": "Pagar con factura",
    "Name on card": "Nombre en la tarjeta",
    "Card number": "Número de tarjeta",
    "Expiry": "Vencimiento",
    "MM/YY": "MM/AA",
    "CVC": "CVC",
    "Review order →": "Revisar pedido →",
    "Review & Place Order": "Revisar y realizar el pedido",
    "Items": "Artículos",
    "Ship to": "Enviar a",
    "Place order": "Realizar pedido",
    "Thanks for your order!": "¡Gracias por tu pedido!",
    "Order": "El pedido",
    "is on its way.": "está en camino.",
    "Total charged:": "Total cobrado:",
    "Shop again": "Comprar de nuevo",
    // Shop items and cart text (checkout.js)
    "Purple Hoodie": "Sudadera morada",
    "Lavender Mug": "Taza de lavanda",
    "Sticker Pack": "Paquete de pegatinas",
    "Canvas Tote": "Bolsa de tela",
    "Desk Lamp": "Lámpara de escritorio",
    "Tiny Cactus": "Cactus pequeño",
    "Add to cart": "Agregar al carrito",
    "Your cart is empty.": "Tu carrito está vacío.",
    "Go shopping": "Ir de compras",
    "Decrease quantity": "Disminuir cantidad",
    "Increase quantity": "Aumentar cantidad",
    "Remove item": "Quitar artículo",
    "Subtotal": "Subtotal",
    "Promo discount": "Descuento promocional",
    "Tax": "Impuestos",
    "Total": "Total",
    "Cart": "Carrito",
    "Express shipping": "Envío exprés",
    "Standard shipping": "Envío estándar",
    "No address entered.": "No se ha escrito ninguna dirección.",
    "Nothing in your cart.": "No hay nada en tu carrito.",
    "✖ Not a valid code": "✖ Código no válido",
    "Added to cart": "Agregado al carrito",
    "Your cart is empty": "Tu carrito está vacío",

    // ----- AI Agent -----
    "A mock assistant to practice tagging a chat experience. Try \"hello\", \"how do I tag a button?\", or \"what's a guide?\".":
      "Un asistente de mentira para practicar el etiquetado de una experiencia de chat. Prueba con \"hola\", \"¿cómo etiqueto un botón?\" o \"¿qué es una guía?\".",
    "fAIke Assistant": "Asistente fAIke",
    "Online": "En línea",
    "Typing…": "Escribiendo…",
    "New chat": "Chat nuevo",
    "Hello": "Hola",
    "How do I tag a button?": "¿Cómo etiqueto un botón?",
    "What's a guide?": "¿Qué es una guía?",
    "Tell me a joke": "Cuéntame un chiste",
    "Ask the assistant anything...": "Pregúntale lo que quieras al asistente...",
    "Message": "Mensaje",
    "Send": "Enviar",
    "Hello! I'm the fAIke Assistant. Ask me something, or tap a suggestion below.":
      "¡Hola! Soy el Asistente fAIke. Pregúntame algo o toca una de las sugerencias de abajo.",
    "Hi there! I'm the fAIke Assistant. I can answer questions about tagging, guides and this site.":
      "¡Hola! Soy el Asistente fAIke. Puedo responder preguntas sobre el etiquetado, las guías y este sitio.",
    "To tag a feature, open the Pendo Designer, choose Tag Feature, then click the element on the page. Try the Page Elements section for practice, and watch out for dynamic ids and identical twins.":
      "Para etiquetar una función, abre el Pendo Designer, elige Tag Feature y luego haz clic en el elemento de la página. Practica en la sección Elementos de la página y ten cuidado con los ids dinámicos y los gemelos idénticos.",
    "Guides are in-app messages. You target them at a page or an element. The Guide Targeting section has pages for tooltips, scrolling targets, hidden elements and duplicated DOM.":
      "Las guías son mensajes dentro de la aplicación. Las diriges a una página o a un elemento. La sección Segmentación de guías tiene páginas para tooltips, destinos con scroll, elementos ocultos y DOM duplicado.",
    "There's a mock shop in Multi-step Processes. Add items to the cart, apply the promo code PURPLE10, and run through checkout. Nothing is charged.":
      "Hay una tienda de mentira en Procesos de varios pasos. Agrega artículos al carrito, aplica el código promocional PURPLE10 y recorre el proceso de pago. No se cobra nada.",
    "Why did the guide cross the page? To get to the other tooltip.":
      "¿Por qué cruzó la guía la página? Para llegar al otro tooltip.",
    "You're welcome! Anything else I can help with?":
      "¡De nada! ¿Puedo ayudarte con algo más?",
    "I'm just a mock agent, so I only know a few topics: tagging, guides, the shop, and jokes. Try asking about one of those.":
      "Solo soy un agente de mentira, así que únicamente conozco unos pocos temas: etiquetado, guías, la tienda y chistes. Prueba a preguntar por alguno de ellos.",
    "Searching the knowledge base…": "Buscando en la base de conocimiento…",
    "Reading 3 articles…": "Leyendo 3 artículos…",
    "Looking up the checkout flow…": "Consultando el flujo de pago…",
    "Sources:": "Fuentes:",
    "Copy": "Copiar",
    "Good answer": "Buena respuesta",
    "Bad answer": "Mala respuesta",
    "Copied": "Copiado",

    // ----- Data Table -----
    "Click a header to sort. Drag headers to reorder them. Use": "Haz clic en un encabezado para ordenar. Arrastra los encabezados para reordenarlos. Usa",
    "to show, hide or move columns. The icon buttons on each row are pencil (edit), copy and trash.":
      "para mostrar, ocultar o mover columnas. Los botones de icono de cada fila son lápiz (editar), copiar y papelera.",
    "Search rows...": "Buscar filas...",
    "Search rows": "Buscar filas",
    "Columns ▾": "Columnas ▾",
    "Columns": "Columnas",
    "Reset table": "Restablecer tabla",
    "Status": "Estado",
    "Score": "Puntuación",
    "Last active": "Última actividad",
    "Email": "Correo",
    "Location": "Ubicación",
    "Role": "Rol",
    "Move up": "Subir",
    "Move down": "Bajar",
    "No rows match.": "Ninguna fila coincide.",
    "Active": "Activo",
    "Away": "Ausente",
    "Offline": "Sin conexión",
    "Architect": "Arquitecta",
    "Lead": "Líder",
    "Specialist": "Especialista",
    "Researcher": "Investigador",
    "Analyst": "Analista",
    "Engineer": "Ingeniero",
    "Designer": "Diseñador",
    "Design": "Diseño",
    "Row saved": "Fila guardada",
    "Edit row": "Editar fila",
    "Close": "Cerrar",

    // ----- Activity Simulator -----
    "Generate visitor activity automatically: clicks, page loads, form fills and logins. Keep this tab open while it runs. The scenarios live in":
      "Genera actividad de visitantes automáticamente: clics, cargas de página, formularios completados e inicios de sesión. Mantén esta pestaña abierta mientras se ejecuta. Los escenarios están en",
    "The simulator will still click around, but nothing will be recorded until you add your key in":
      "El simulador seguirá haciendo clic por ahí, pero no se registrará nada hasta que agregues tu clave en",
    "Scenarios": "Escenarios",
    "Options": "Opciones",
    "Generate fake visitors (logs each one in and out with the real login form, names start with":
      "Generar visitantes falsos (inicia y cierra la sesión de cada uno con el formulario de inicio de sesión real; los nombres empiezan por",
    "Just use the visitor I'm logged in as": "Usar solo el visitante con el que inicié sesión",
    "Visitors": "Visitantes",
    "Times through": "Repeticiones",
    "First visitor #": "N.º del primer visitante",
    "Speed": "Velocidad",
    "Fast": "Rápida",
    "Normal": "Normal",
    "Slow": "Lenta",
    "\"First visitor #\" picks which fake people are used. The same numbers always give the same people, so raise it to get brand-new visitors.":
      "\"N.º del primer visitante\" elige qué personas falsas se usan. Los mismos números dan siempre las mismas personas, así que súbelo para obtener visitantes totalmente nuevos.",
    "▶ Start": "▶ Iniciar",
    "■ Stop": "■ Detener",
    "Stop": "Detener",
    "Clear log": "Borrar registro",
    "Not running.": "No se está ejecutando.",
    "Log": "Registro",
    "Share or automate this run": "Comparte o automatiza esta ejecución",
    "A link that starts this run by itself when opened, and the matching command for the unattended runner in the":
      "Un enlace que inicia esta ejecución por sí solo al abrirlo y el comando equivalente para el ejecutor desatendido de la carpeta",
    "automation": "automation",
    "folder.": ".",
    "Link": "Enlace",
    "Command (run from the automation folder)": "Comando (se ejecuta desde la carpeta automation)",
    "Pick at least one scenario": "Elige al menos un escenario",
    // Scenario names and descriptions (scenarios.js)
    "Quick tour": "Recorrido rápido",
    "Visits the main pages without clicking much.": "Visita las páginas principales sin hacer muchos clics.",
    "Tagging page clicks": "Clics en la página de etiquetado",
    "Clicks a spread of elements on the Page Elements page.": "Hace clic en una variedad de elementos de la página Elementos de la página.",
    "Adds random items to the cart and completes the whole checkout.": "Agrega artículos al azar al carrito y completa todo el proceso de pago.",
    "Checkout (abandoned)": "Finalizar compra (abandonado)",
    "Data table": "Tabla de datos",
    "Fills a cart, starts checkout, then gives up part-way. Good for funnels.": "Llena un carrito, empieza a pagar y abandona a medias. Útil para embudos.",
    "AI agent chat": "Chat con el agente de IA",
    "Has a short conversation with the mock agent and rates an answer.": "Mantiene una conversación corta con el agente de mentira y valora una respuesta.",
    "Sorts, changes columns, searches, and edits a row.": "Ordena, cambia columnas, busca y edita una fila.",
    "Guide pages": "Páginas de guías",
    "Opens modals, banners, widgets, scroll targets and the duplicate DOM page.": "Abre modales, banners, widgets, destinos con scroll y la página de DOM duplicado.",
    "Frames page": "Página de frames",
    "Loads the separate frames page and clicks inside each iframe.": "Carga la página de frames aparte y hace clic dentro de cada iframe.",
    "Project setup wizard": "Asistente de configuración de proyecto",
    "Completes the 3-step Project Setup process.": "Completa el proceso de Configuración de proyecto de 3 pasos.",
    "Random browsing session": "Sesión de navegación aleatoria",
    "Picks two random scenarios, like a real person wandering around.": "Elige dos escenarios al azar, como una persona real que va curioseando.",

    // ----- About page -----
    "This is a practice site for learning Pendo tagging and guides. Everything on it is fake: there is no real account, store or AI. Pick a page below to explore. I dare you to use the konami code somewhere.":
      "Este es un sitio de práctica para aprender el etiquetado y las guías de Pendo. Todo es falso: no hay cuenta, tienda ni IA reales. Elige una página de abajo para explorar. Te reto a usar el código Konami en algún lugar.",
    "Under the hood": "Bajo el capó",
    "Setup:": "Configuración:",
    "paste your Pendo API key into": "pega tu clave de API de Pendo en",
    ". The domain you host the site on must also be allowed in your Pendo subscription.":
      ". El dominio donde alojes el sitio también debe estar permitido en tu suscripción de Pendo.",
    "Visitor identity:": "Identidad del visitante:",
    "whoever \"logs in\" is sent to Pendo as the visitor (username) and account, with role and plan as metadata.":
      "quien \"inicia sesión\" se envía a Pendo como visitante (usuario) y cuenta, con el rol y el plan como metadatos.",
    "Light and dark mode:": "Modo claro y oscuro:",
    "use the toggle in the top banner. Your choice is remembered.":
      "usa el interruptor de la barra superior. Tu elección se recuerda.",
    "Generating activity:": "Generar actividad:",
    "use the Activity Simulator in this site, or the unattended runner in the":
      "usa el Simulador de actividad de este sitio o el ejecutor desatendido de la carpeta",
    "folder (it can run on a schedule with GitHub Actions). Fake visitors are named":
      "(puede ejecutarse de forma programada con GitHub Actions). Los visitantes falsos se llaman",
    "so they are easy to filter out.": "para que sea fácil filtrarlos.",
    "Adding things:": "Agregar cosas:",
    "new pages, scenarios and styles are explained in the project's":
      "las páginas, los escenarios y los estilos nuevos se explican en el",

    // ----- Edit modal, regular modals, native dialog -----
    "Modal #1": "Modal n.º 1",
    "This is the first modal. It can open another one on top of it.":
      "Este es el primer modal. Puede abrir otro encima.",
    "Next": "Siguiente",
    "Modal #2": "Modal n.º 2",
    "Are you sure you want to continue?": "¿Seguro que quieres continuar?",
    "Back": "Atrás",
    "Confirm": "Confirmar",
    "Confirmed!": "¡Confirmado!",
    "I'm a native": "Soy un",
    ", so I render in the top layer.": " nativo, así que me muestro en la capa superior.",
    "Got it": "Entendido",
    "Hello from a toast!": "¡Hola desde un toast!",

    // ----- Frames page and the two frames -----
    "Frame A": "Frame A",
    "Frame B": "Frame B",
    "This is a real, separate page (": "Esta es una página independiente de verdad (",
    "), not part of the single-page app. The two dashed boxes below are":
      "), que no forma parte de la aplicación de una sola página. Las dos cajas punteadas de abajo son",
    "s, each loading its own HTML file. Pendo has to be installed in each frame separately.":
      "s, cada uno de los cuales carga su propio archivo HTML. Pendo tiene que instalarse en cada frame por separado.",
    "Two frames and one regular button": "Dos frames y un botón normal",
    "Can you tag a button in each frame, and the one that is NOT in a frame?":
      "¿Puedes etiquetar un botón en cada frame y el que NO está en ningún frame?",
    "Don't forget about me!": "¡No te olvides de mí!",
    "← Back to the single-page app": "← Volver a la aplicación de una sola página",
    "I'm in Frame A": "Estoy en el Frame A",
    "I'm in Frame B": "Estoy en el Frame B",
    "Clicky": "Clic",
    "Clicky too": "Clic también",
    "Toggle me": "Alternar"
  };


  // ---------- 2. PATTERNS ----------
  // Used when no exact line above matches. "t" translates a piece of the match.
  var PATTERNS = [
    // "TS Training Site" / "TS Shop": the first word is the site name from config.js.
    [/^(.+) Training Site$/, function (m, t) { return m[1] + ' ' + t('Training Site'); }],
    [/^(.+) Shop$/,          function (m)    { return 'Tienda ' + m[1]; }],

    // Headings like "1. Easy mode..." or "A. Far down the page": keep the number or letter.
    [/^((?:\d+|[A-D])\. )(.+)$/, function (m, t) { return m[1] + t(m[2]); }],

    // The AI agent's "tool step" lines start with a gear emoji
    [/^⚙️ (.+)$/, function (m, t) { return '⚙️ ' + t(m[1]); }],

    // Data table headers get a sort arrow added: "Name ▲"
    [/^(.+) ([▲▼])$/, function (m, t) { return t(m[1]) + ' ' + m[2]; }],

    // Cart and checkout
    [/^(\S+) (.+) × (\d+)$/,      function (m, t) { return m[1] + ' ' + t(m[2]) + ' × ' + m[3]; }],
    [/^(\$[\d.,]+) each$/,          function (m)    { return m[1] + ' c/u'; }],
    [/^✔ (.+) applied$/,            function (m)    { return '✔ ' + m[1] + ' aplicado'; }],

    // Duplicate DOM page
    [/^Visible copy: #(.+)$/,       function (m)    { return 'Copia visible: n.º ' + m[1]; }],
    [/^· Clicked copy #(.+)$/,      function (m)    { return '· Clic en la copia n.º ' + m[1]; }],

    // Scroll to Reveal page
    [/^State: visible \(revealed\)$/, function ()   { return 'Estado: visible (revelado)'; }],
    [/^State: hidden with (.+) \(scroll to reveal\)$/, function (m) { return 'Estado: oculto con ' + m[1] + ' (desplázate para revelar)'; }],

    // The filler paragraphs that push targets far down the page
    [/^Dummy paragraph (\d+)\. .*$/, function (m)   { return 'Párrafo de relleno ' + m[1] + '. Nada que ver aquí, solo ocupa espacio para que el destino quede muy lejos de la pantalla.'; }],

    // Login page: what is saved in localStorage
    [/^Saved in localStorage → (.*)$/, function (m) { return 'Guardado en localStorage → ' + m[1]; }],

    // Simulator status line and floating chip
    [/^(Finished|Stopped) · (\d+) steps done, (\d+) skipped$/, function (m) {
      return (m[1] === 'Finished' ? 'Terminado' : 'Detenido') + ' · ' + m[2] + ' pasos hechos, ' + m[3] + ' omitidos';
    }],
    [/^🤖 (.+) · loop (\d+)\/(\d+) · step (\d+)\/(\d+)$/, function (m, t) {
      return '🤖 ' + (m[1] === 'current login' ? 'sesión actual' : m[1]) + ' · repetición ' + m[2] + '/' + m[3] + ' · paso ' + m[4] + '/' + m[5];
    }]
  ];


  // Hand the translations to i18n.js.
  window.TS_LANGUAGES = window.TS_LANGUAGES || {};
  window.TS_LANGUAGES.es = { words: WORDS, patterns: PATTERNS };

})();
