// ═══════════════════════════════════════════════════════════════════════
//  Marketing Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  return [
    { icon: '🧭', titulo: 'La barra de arriba', desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo. En la computadora, tocando el nombre (Marketing ▾) se abre la lista para pasar a otro módulo; al final de esa lista está «Volver al Hub».', 'Al lado van los apartados (Hoy, Respuestas, Tablero, Oportunidades, Publicaciones, Contenido, Descripciones, Tareas, Pauta): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre.', 'En el celular: los apartados están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'La versión del módulo se ve en el título de la pestaña del navegador (por ejemplo «📣 Marketing · Claudia Adorno · v80»). Si Marketing está instalado como app, la barra de la ventana muestra el nombre y la versión, por ejemplo «Marketing Adorno · v80»; si es una versión de prueba agrega « · PRUEBA».', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual.', 'Si no querés ver a Clodi, abrila y tocá el ojo tachado que está arriba de su panel; para volver a verla, tocá la pestañita del borde derecho de la pantalla. Queda guardado en ese equipo y vale para todos los módulos que ya tengan este botón.', 'Para preguntarle hablando: mantené apretado el micrófono de Clodi (con el dedo, el mouse o la barra espaciadora) mientras hablás; aunque hagas pausas no se corta. Al soltarlo, la pregunta se manda sola. Si lo soltás enseguida no manda nada: hay que mantenerlo apretado. Si no te escuchó, Clodi te avisa qué hacer.', 'En el iPhone y el iPad el micrófono de Clodi abre el teclado: se dicta con el 🎤 del teclado (abajo, al lado de la barra espaciadora) y se manda con «retorno» o la flecha. Si no aparece ese micrófono: Ajustes › General › Teclado › Activar Dictado.', 'Clodi también te lleva a otro módulo: si lo que preguntás se hace en otro lado (por ejemplo cargar vacaciones, que es de Colaboradores), en la respuesta aparece el botón «Ir a <módulo> →». Si le decís «llevame a…» o «abrime…», cuando termina de hablar te lleva sola y abre el apartado que corresponde. Si tenés algo a medio cargar (una publicación del calendario, una tarea o una frase abierta, o una descripción con cambios sin guardar), Clodi no te saca sola y el botón te pregunta antes de salir. Los borradores de las respuestas no se pierden: quedan guardados en esa computadora.', 'Si JP entra desde el Hub con «Ver como», arriba aparece el cartel «Viendo como … · solo lectura»: Marketing se ve como esa cuenta, con sus apartados y sus permisos, pero es solo para mirar. Enviar, aprobar, guardar o pedir algo no graba nada: si esa cuenta lo tiene habilitado u oculto, avisa eso; si lo tiene con «Pide permiso», se abre la ventana de autorización que le aparecería, con la lista de quién podría autorizar, pero no se puede autorizar. En los apartados que piden permiso para entrar, esa ventana trae «Mirar igual» para verlos. Clodi no contesta en ese modo. Salir (o el botón Salir del cartel) vuelve al Hub.', 'Cuando algo sale mal aparece arriba un cartel rojo que no se va solo: leelo y cerralo con la ✕. El mensaje está en castellano simple; «Ver detalle técnico» es para soporte (si un error se repite, mandale eso a JP). Los avisos de que algo salió bien se van solos.', 'Marketing tiene una protección de seguridad: solo deja cargar fotos, videos y herramientas de los sitios que usa (Instagram, Facebook, la tienda web, Google y el sistema). Si una foto, un video o la planilla de Excel que antes andaba deja de cargar, avisale a JP para que sume el sitio que falta. A vos no te cambia nada: el módulo se usa igual.'] },
    {
      icon: '🔐', titulo: 'Entrar una sola vez',
      desc: 'La sesión se comparte entre todos los módulos del sistema.',
      pasos: [
        'En el Hub, con el ícono 👤, ingresás con tu usuario y podés tildar "Confiar en esta computadora": después entrás a todos los módulos sin volver a escribir la clave.',
        'Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
        'Quién entra a este módulo lo decide JP desde el Hub (👤 → Permisos): entra quien tenga habilitada al menos una función de Marketing. Ver "Permisos" acá abajo.',
      ],
    },
    {
      icon: '🔑', titulo: 'Permisos: qué puede hacer cada una',
      desc: 'Cada cosa del módulo es una función que JP maneja desde el Hub (👤 → Permisos), por perfil: Habilitada, Pide permiso u Oculta.',
      pasos: [
        'Habilitada: la usás sin que te pida nada.',
        'Oculta: no la ves. Si una función oculta es todo un apartado (por ejemplo Contenido o Tablero), ese ícono no aparece en la barra. Si es una parte de Respuestas, desaparecen sus botones: sin "Responder" no están Enviar, Enviar todos, Ignorar ni Ocultar; sin "Pedir que redacten" no están ✨ y 🔄; sin "Editar las frases" no están el ✏️ ni "+ Nueva" de las frases rápidas (las podés usar igual).',
        'Pide permiso: la ves, pero al usarla se abre "Pedir autorización". Ahí una persona que tenga esa función habilitada escribe SU mail y SU clave personales (los de RRHH; las cuentas de los locales y de la oficina nunca autorizan) y toca Autorizar. Si tiene el código del celular, también lo pide. Tu sesión no cambia.',
        'Cuándo pide: en Hoy, Tablero, Oportunidades, Publicaciones y Pauta, al entrar al apartado, y esa autorización vale 10 minutos. En el resto, cada vez que grabás (enviar una respuesta, aprobar una descripción, guardar una tarea o una publicación, etc.): vale para esa vez. "Enviar todos" pide una sola autorización para todas las respuestas.',
        'Lo que grabás con autorización lo graba el usuario de quien autorizó (su sesión queda abierta solo mientras se graba y se cierra sola). Queda anotado quién autorizó, quién lo pidió, qué y cuándo.',
        'Las funciones son: Ver el resumen del día · Responder comentarios y mensajes · Pedir que redacten respuestas o traigan mensajes · Editar las frases guardadas · Ver métricas · Ver y seguir oportunidades de venta · Ver publicaciones · Ver la pauta · Cargar y editar contenido · Aprobar descripciones y subirlas a la web · Tareas de la web.',
        'La base controla lo mismo: lo oculto no se puede leer ni grabar, y lo que pide permiso solo lo puede grabar alguien que lo tenga habilitado, aunque se intente por fuera de la pantalla.',
        'Si JP marcó una función con 📷 Registra quién en el Hub, al usarla se pide quién la está haciendo; con usuario personal se anota solo. Con la cuenta del local o de la oficina, la cámara lee la cara sin abrir ninguna ventana: sale «Un momento…» y después «Anotado: tu nombre». Si no te reconoce en unos segundos o la cámara no anda, tocás tu nombre en la lista. En las compus con el fichador por cámara, el sistema le pide al fichador que suelte la cámara y se la devuelve al terminar (no hay que tocar nada). Pasa justo antes de grabar (y después de la autorización, si la función pide permiso). Si cerrás esa ventana, no se graba nada. No se guarda ninguna foto: queda quién fue, cuándo, con qué cuenta y qué hizo (por ejemplo "Enviar respuesta" y a quién). JP lo ve en el Hub → Permisos → Registro. Lo de solo mirar (Hoy, Tablero, Publicaciones, Pauta) no lo pide.',
      ],
    },
    {
      icon: '▦', titulo: 'Tablas tipo Excel',
      desc: 'Todas las tablas del módulo (Shopify por día y reseñas en el Tablero, la lista de Publicaciones) funcionan igual que en Excel.',
      pasos: [
        'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
        'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.',
        'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.',
        'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.',
        'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
        'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
        'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.'
      ]
    },
    {
      icon: '☀', titulo: 'Hoy',
      desc: 'La pantalla de entrada: qué hay que hacer ahora, sin recorrer las demás pestañas.',
      pasos: [
        'Arriba, cuatro números: mensajes sin responder (rojo si alguno pasó las 2 horas), respondidos hoy, descripciones por aprobar y tareas pendientes. Tocando cada uno vas a la pestaña.',
        'Abajo, la lista de lo urgente: cada mensaje que espera hace más de 2 horas con su botón Responder, las descripciones, las tareas de prioridad alta y el último resumen semanal.',
        'El resumen semanal llega también al celular los lunes a las 8.',
        'Hoy muestra solo lo de los apartados que tu perfil puede abrir (por ejemplo, sin Descripciones no aparece ese número). Si tu perfil no tiene "Ver el resumen del día", el módulo arranca en el primer apartado que tengas.',
        'Cuando ya hay lecturas de Google aparece un quinto número: reseñas de Google sin responder, con el rating de cada local. Tocándolo vas directo a esas reseñas.',
      ],
    },
    {
      icon: '📊', titulo: 'Tablero',
      desc: 'Un solo lugar para ver cómo va lo digital: tienda, redes y pauta.',
      pasos: [
        'Los números grandes comparan el período elegido (7, 30 o 90 días) contra el período anterior: ▲ mejoró, ▼ empeoró.',
        'Tienda online (Shopify): sesiones, cuántos agregaron al carrito, pedidos y ventas. Los datos los trae solo el servidor todas las mañanas.',
        '"Activos sin precio" es la cantidad de productos que se ven en la tienda a $0: no se pueden comprar. Es la primera tarea de la pestaña Tareas.',
        'Instagram, Facebook y la pauta aparecen vacíos hasta que se conecten las cuentas (Meta Business Suite y Google Ads).',
        'Opiniones de Google, por local: rating actual con estrellas, cantidad de reseñas, cuántas entraron en el período, si el rating subió o bajó, una línea con la evolución del rating y cuántas faltan responder. Abajo, la lista de las reseñas del período con sus estrellas y si ya se respondieron.',
      ],
    },
    {
      icon: '💬', titulo: 'Respuestas (mensajes y comentarios de IG y FB)',
      desc: 'La bandeja de todo lo que escribieron en Instagram y Facebook, de las dos cuentas, y que nadie respondió.',
      pasos: [
        'Arriba elegís la cuenta: Atelier o Claudia Adorno. Cada una tiene su propio contador naranja y su lista; nunca se mezclan.',
        'El servidor trae mensajes privados y comentarios nuevos cada 10 minutos. Lo que ya respondió alguien desde la app no aparece.',
        'Cada mensaje viene con una respuesta sugerida: la corregís si hace falta y tocás Enviar. Sale en menos de un minuto. Nada se manda solo.',
        'Precios: nunca en público. En el comentario va "te paso la info por mensaje" y, en el cuadro de abajo, el mensaje privado con el link del producto en www.claudiaadorno.com. Se mandan los dos juntos.',
        'La voz es la de Claudia (firma "Clau"): guía completa en Marketing/redes/voz-respuestas.md. El atelier no se menciona hasta mayo de 2027.',
        'Consultas de precio (en comentarios y también en privados): aparece un buscador del catálogo. Escribís parte del nombre, elegís el producto (cada uno con su foto) y el mensaje privado se arma solo con el nombre y el precio. Mientras la tienda del atelier tenga contraseña, el link que se manda es el de claudiaadorno.com.',
        'Cada mensaje es una tarjeta de tres partes: arriba quién escribió, la red y etiquetas de color cuando importa (⏰ lleva más de 2 h, 💲 pregunta precio, ⚠ parece ofensivo); en el medio, en gris, lo que escribió el cliente con la publicación al lado; abajo "Tu respuesta" con el texto ya sugerido (✨), las frases rápidas y, en comentarios, la casilla del privado con el link. Los botones de abajo son íconos: 📤 Enviar (el grande, en color), 🚫 Ignorar y 🙈 Ocultar; pasá el mouse por arriba y te dice qué hace cada uno. El ⚡ muestra las frases rápidas: tocás una y se pega en la respuesta, con el ✏️ la editás, y con "+ Nueva" creás otra. Si la persona tiene más mensajes sin responder aparece 🔁 al lado de Privado/Comentario con el detalle al pasar el mouse.',
        'En los comentarios, tocá la miniatura de la publicación y se abre ahí mismo: si es un video o reel se reproduce, si es foto se ve grande. Desde ahí tenés el link para abrir la publicación en Instagram o Facebook.',
        'Fotos, stickers y audios: si el cliente mandó una foto, se ve la miniatura en el mensaje (clic para verla grande); los audios tienen reproductor y los videos se abren ahí mismo. Antes solo decía 📎 y había que ir a Meta.',
        'Mensaje privado con el link: cuando preguntan precio, el módulo arma un privado cálido con el link, los horarios de Alcorta y Unicenter y el WhatsApp de cada local (sin firma: los privados no llevan Clau). Con el buscador 🔎 elegís el producto por nombre, código Dragonfish o SKU: los que están en www.claudiaadorno.com (🌐) mandan el link directo a ese producto con su precio; los que solo están en la tienda del atelier (🔒, todavía con contraseña) mandan la portada de la web. El catálogo de la web se actualiza solo cada mañana.',
        'Link del producto en la sugerencia de Claude: cuando preguntan precio y la publicación deja claro de qué producto se trata, Claude busca la ficha en www.claudiaadorno.com y arma el privado con ese link y el precio. Si no puede saberlo (por ejemplo respondieron a una historia), manda la portada y pide que cuenten qué producto vieron; ahí usás el buscador 🔎 para completar el link.',
        'Enviar todos (sobre con número, arriba a la derecha de los filtros): escribís o corregís las respuestas de todas las tarjetas que quieras y después tocás ese botón una sola vez. Manda todas las respuestas escritas de la vista actual (cuenta, red y tipo que tengas filtrados). Antes te muestra cuántas son, cuántas corregiste vos y cuántas son sugerencias sin tocar, y te pide confirmar. Los privados de más de 24 h no entran (Meta no deja responderlos).',
        'Emojis (😊 al lado de ⚡): abre una paleta con los emojis que usa Clau; tocás uno y se pega donde está el cursor, en el último cuadro que tocaste de esa tarjeta.',
        'El buscador de producto aparece también cuando preguntan por medidas, colores, material, stock o modelo (no solo precio), para armar el privado con el link de la ficha.',
        'Productos con variantes a distintos precios (por ejemplo Twin / Queen / King): el buscador muestra el rango (de… a…) y el privado va SIN precio, diciendo que en la ficha está el precio de cada medida o color. Antes ponía el precio más bajo y confundía.',
        'Casilla "Enviar todos" en cada tarjeta: viene tildada. Si le sacás el tilde a una, esa queda afuera cuando tocás el botón Enviar todos (la tarjeta se ve atenuada); la podés mandar aparte con su propio botón o dejarla para después. El resumen antes de confirmar te dice cuántas quedaron sin tilde.',
        'Lo que escribís no se pierde: cada tarjeta que tocás queda marcada con una línea de color y el texto se guarda en tu navegador, aunque la lista se refresque, cambies de filtro o cierres la pestaña. Se borra solo cuando ese mensaje se envía.',
        'Privados de más de 24 h: Meta no deja responderlos por API pasado ese plazo (la tarjeta lo marca en rojo con ⏳). Si lo enviás igual va a quedar en error; contestalo desde la app de Instagram o Facebook con el botón ↗.',
        'Comentarios ofensivos o spam: el botón 🙈 Ocultar los esconde en Instagram o Facebook (todos dejan de verlo menos quien lo escribió, que no se entera). Cuando el sistema detecta insultos o estafas, lo avisa en rojo y sugiere ocultarlo en vez de responder. Los ocultados se ven en el filtro "Ocultados".',
        'Historial: al lado de la fecha, el enlace "historial" muestra qué escribió antes esa persona (en cualquiera de las dos redes) y qué le respondimos.',
        'Frases guardadas: los botoncitos arriba del cuadro (Horarios, Comprar online, WhatsApp…) agregan ese texto a la respuesta con un clic.',
        'Si una publicación tiene varios comentarios sin responder, en el primero aparece "Enviar los N de esta publicación": manda de una vez lo que está escrito en cada cuadro.',
        'Si la misma persona escribió en dos lados (comentario y privado, o Instagram y Facebook), la ficha lo avisa en ámbar para responder una sola vez.',
        '✨ Mejorar respuestas: Claude redacta una respuesta a medida para cada mensaje pendiente (lee el mensaje y la publicación, con la voz de Clau) y la deja como sugerencia. Lo hace una PC de la oficina que tenga Claude instalado; tarda unos minutos. También pasa solo a las 9 y a las 17. Nunca envía nada. Si una de esas PC no puede usar Claude en ese momento, el pedido lo toma otra; si ninguna puede, a los pocos minutos aparece un aviso que dice en qué PC hay que volver a entrar a Claude: avisale a JP.',
        'Ignorar lo saca de la lista (stickers, saludos, spam). Se puede volver a pendientes desde el filtro "Ignorados".',
        'Las imágenes, stickers y audios no se pueden leer por acá: se ven en la app de Instagram o Facebook.',
        'Si algo lleva más de 2 horas sin responder, la fila se marca en ámbar y a JP le llega un aviso al celular. El número naranja de la pestaña es la cantidad sin responder.',
        'Clodi te deja escrita una respuesta: decile, por ejemplo, «Clodi, respondele a María Pérez que el banco viene en teca y que la esperamos en Alcorta». Busca el mensaje sin responder de esa persona, abre su tarjeta y escribe la respuesta en el cuadro. En comentarios y reseñas le agrega la firma «Clau» y no pone precios. Clodi no la manda: la revisás y la mandás vos con el sobre de esa tarjeta (en las reseñas, con el botón de copiar). Si esa persona tiene varios mensajes, Clodi te pregunta cuál.',
        'Clodi también te prepara una frase rápida nueva: decile «Clodi, creá una frase rápida que se llame Horario Navidad con…». Te abre la ventana de la frase con el nombre y el texto, y se guarda recién cuando tocás Enviar en la tarjeta de Clodi.',
      ],
    },
    {
      icon: '⭐', titulo: 'Reseñas de Google (Alcorta, Unicenter y Atelier)',
      desc: 'Las opiniones de Google de cada local entran a la misma bandeja de Respuestas, con la sugerencia de Claude lista.',
      pasos: [
        'El servidor mira Google 4 veces por día (8, 12, 16 y 20 h). Cuando entra una reseña nueva, a JP y a Rivera les llega un aviso al celular y aparece en Respuestas con el logo de Google, el local y las estrellas. Las de Alcorta y Unicenter están en la cuenta Claudia Adorno; las del Atelier, en la cuenta Atelier. Llegan todas, con el texto completo.',
        'Para ver solo las reseñas: en Red elegí "Google (reseñas)" o en Tipo "Reseñas de Google".',
        'La respuesta la redacta Claude con la voz de Clau: firma "Clau", sin precios y con el WhatsApp y el horario del local que corresponde. Revisala y corregí lo que quieras; también tenés emojis y frases rápidas.',
        'Para responder tocá el sobre (Enviar), igual que en Instagram: la respuesta se publica en Google, debajo de la reseña, en menos de 1 minuto. La ve todo el mundo, así que revisala antes. Mientras dice "Por enviar" la podés cancelar.',
        'Si la reseña ya tenía una respuesta en Google, el módulo no la cambia y te avisa. Para corregir una respuesta ya publicada, abrí la reseña con ↗ y editala en Google con la cuenta claudiaadornosrl@gmail.com.',
        'Si alguien responde directo en Google, en la próxima lectura la reseña pasa sola a Enviados con ese texto. Si no la vas a responder, 🚫 la manda a Ignorados.',
        '"Enviar todos" nunca incluye reseñas: se revisan y se mandan de a una.',
      ],
    },
    {
      icon: '💲', titulo: 'Oportunidades',
      desc: 'Cada pregunta de precio es alguien con ganas de comprar.',
      pasos: [
        'Acá quedan todos los mensajes y comentarios que preguntaron precio (últimos 90 días), con el estado de la respuesta y si se mandó el link.',
        'Anotá qué producto era y, cuando sepas, si compró o no. Con eso el módulo cuenta cuántas consultas terminan en venta.',
        'Clodi te lo puede dejar preparado: decile «Clodi, la consulta de María Pérez era por el banco Chantik y compró». Marca la consulta en la lista y se guarda recién cuando tocás Enviar en la tarjeta de Clodi.',
      ],
    },
    {
      icon: '🖼', titulo: 'Publicaciones',
      desc: 'Qué publicación funcionó: todas las publicaciones guardadas de cada cuenta, con alcance, me gusta, comentarios, compartidos y guardados.',
      pasos: [
        'Ordená por interacción para saber qué repetir. Se actualiza todas las mañanas: las 25 más nuevas de cada red traen todos sus números; a las anteriores se les renuevan la foto, los me gusta y los comentarios (el alcance, los compartidos y los guardados quedan como estaban cuando salieron de las 25). Así ninguna se queda sin foto, aunque Instagram y Facebook cambien el link cada pocos días.',
        'Cada dato tiene su columna: Foto, Red (Instagram o Facebook), Cuenta (Claudia Adorno o Atelier), Fecha, Tipo (Video, Foto, Carrusel, Reel o Posteo), el texto de la Publicación y los números. Con el embudito de cada título filtrás, ordenás u ocultás esa columna: por ejemplo, solo los videos de Instagram, o las de un mes ordenadas por fecha.',
        'Cuando arranque la pauta, las de arriba son las candidatas a promocionar.',
      ],
    },
    {
      icon: '📝', titulo: 'Descripciones de la tienda',
      desc: 'Los productos de Shopify sin descripción (o en mayúsculas del Dragonfish) reciben un texto con la identidad del atelier.',
      pasos: [
        '✨ Redactar 30 más: Claude escribe 30 propuestas (texto + título y descripción para Google). Las ves en "Propuestas por aprobar".',
        'Aprobá, corregí o descartá cada una. Lo aprobado se sube a Shopify solo cada hora, o al toque con "⬆ Subir aprobadas". Nunca se tocan precios ni títulos.',
        'La auditoría de la tienda corre todos los lunes y deja las tareas en Tareas: sin precio, sin foto, sin descripción, sin SEO.',
      ],
    },
    {
      icon: '📷', titulo: 'Contenido (calendario de publicaciones)',
      desc: 'Cada publicación pasa por: idea → borrador → aprobada → publicada.',
      pasos: [
        '➕ Nueva publicación: canal, tipo (post, carrusel, reel, historia), fecha prevista, texto, hashtags, SKU y foto.',
        'Claude deja propuestas en "borrador" con la voz del atelier (identidad de marca). Vos o Claudia las aprobás con ✓, o las editás con ✏ antes.',
        'Lo aprobado es lo que se publica. Hasta que esté conectada la API de Meta, "Marcar publicada" se toca a mano después de subirla desde el celular.',
        'Descartar (✕) no borra: queda en el filtro "Descartadas" por si sirve más adelante.',
        'Clodi te arma el borrador: decile, por ejemplo, «Clodi, armá un reel para Instagram para el viernes sobre los almohadones nuevos». Abre «Nueva publicación» con la red, el tipo, la fecha y el texto, sin precios y sin firma. Se guarda como borrador (o idea) recién cuando tocás Enviar en la tarjeta de Clodi. Nunca la aprueba ni la publica.',
      ],
    },
    {
      icon: '🛠', titulo: 'Tareas (web, redes, pauta)',
      desc: 'La lista de cosas que mejorar, con prioridad: rojo alta, ámbar media, gris baja.',
      pasos: [
        'Las de origen "auditoria" las genera la revisión automática de la tienda (productos sin precio, sin foto, sin descripción, sin texto para Google).',
        'Las "manual" las cargás vos con ➕ Tarea. Las "claude" son propuestas que surgen al revisar las métricas.',
        '✓ Hecha la saca de la lista (se puede ver con "ver hechas" y reabrir). Descartar es para lo que decidís no hacer.',
        'Clodi te lo puede dejar preparado: decile «Clodi, anotá una tarea de redes, prioridad alta: subir las fotos del banco nuevo». Abre «➕ Tarea» completa y se guarda recién cuando tocás Enviar en la tarjeta de Clodi.',
      ],
    },
    {
      icon: '📣', titulo: 'Pauta',
      desc: 'El módulo propone, vos aprobás. Nunca gasta solo.',
      pasos: [
        'Cuando estén conectadas Meta Ads y Google Ads, acá aparecen las sugerencias semanales: qué publicación promocionar, qué campaña frenar o bajar, cuánto costó cada venta.',
        'Cada sugerencia tiene su botón "aplicar"; recién ahí se toca la campaña.',
      ],
    },
  ];
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:900;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML = `<div style="background:white;border-radius:12px;max-width:720px;width:100%;max-height:90vh;overflow:auto;font-family:inherit">
    <div class="m-head" style="display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #e2e8f0;position:sticky;top:0;background:white">
      <b style="font-size:15px">📖 Manual · Marketing</b><span style="flex:1"></span>
      <button onclick="document.getElementById('manual-overlay').remove()" style="border:1px solid #e2e8f0;background:white;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>
    ${items.map(s => `<div class="m-sec" style="padding:12px 16px;border-bottom:1px solid #f1f5f9">
      <div style="font-weight:700;font-size:14px">${s.icon} ${_mEsc(s.titulo)}</div>
      <div style="font-size:12.5px;color:#64748b;margin:3px 0 6px">${_mEsc(s.desc)}</div>
      <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.5">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul></div>`).join('')}
  </div>`;
  document.body.appendChild(ov);
  // Se cierra SOLO con ✕ o Escape (regla JP): nunca clickeando afuera.
  const esc = e => { if (e.key === 'Escape') { ov.remove(); document.removeEventListener('keydown', esc); } };
  document.addEventListener('keydown', esc);
}

// Botón 📖 en el header (autoinyectable)
(function () {
  function poner() {
    const hr = document.querySelector('header .header-right'); if (!hr || document.getElementById('btn-manual')) return;
    const b = document.createElement('button'); b.id = 'btn-manual'; b.className = 'hbtn'; b.title = 'Manual de uso'; b.setAttribute('aria-label', 'Manual');
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span class="lb">Manual</span>';
    b.onclick = abrirManual; hr.insertBefore(b, hr.querySelector('.hsep'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
