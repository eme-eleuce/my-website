// Casos en public/automatizaciones/<carpeta>/
// renombrador/ → entrega-de-catalogo
// asistente-excel/ → anotacion-en-excel (cover + capturas del panel)
// panel-d/ → panel-procesos-documentos (cover desktop + movil.png en marco de teléfono)

export const WHATSAPP_NUMBER = '5930968572318';

export const ui = {
  es: {
    title: 'Automatizaciones',
    seeCase: 'Ver caso →',
    viewFull: 'Ver completo',
    close: 'Cerrar',
    demoBadge: 'Ejemplo / demo',
    resultPrefix: 'Resultado',
    offersTitle: 'Qué puedo hacer por tu negocio',
    offersText:
      'Paquetes claros, en lenguaje de negocio. El alcance y el precio los afinamos en la conversación.',
    offers: [
      {
        title: 'Cotizador que guarda cada solicitud',
        detail:
          'Tu cliente pide por formulario o WhatsApp y la solicitud queda ordenada en una hoja, lista para responder.',
      },
      {
        title: 'Pedidos por WhatsApp ordenados',
        detail:
          'Dejas de copiar mensajes a mano: cada pedido entra con producto, cantidad y estado.',
      },
      {
        title: 'Reporte semanal automático',
        detail:
          'Un resumen que llega solo: ventas, pendientes o lo que midas cada semana.',
      },
      {
        title: 'Organización de fotos o archivos',
        detail:
          'Renombrar, agrupar y dejar listos lotes que hoy te consumen horas.',
      },
    ],
    moreInfoTitle: '¿Quieres algo parecido?',
    moreInfoText:
      'Dime qué tarea quieres automatizar. Te cuento cómo trabajo y qué tendría sentido en tu caso.',
    moreInfoCta: 'Escribir por WhatsApp',
    whatsappMessage:
      'Hola, vi tus automatizaciones. Quiero automatizar [tarea]. ¿Me cuentas cómo trabajas?',
  },
  en: {
    title: 'Automations',
    seeCase: 'See case →',
    viewFull: 'View full',
    close: 'Close',
    demoBadge: 'Example / demo',
    resultPrefix: 'Result',
    offersTitle: 'What I can do for your business',
    offersText:
      'Clear packages, in business language. Scope and pricing are refined in the conversation.',
    offers: [
      {
        title: 'Quote form that saves every request',
        detail:
          'Your client asks via form or WhatsApp and the request lands in a sheet, ready to answer.',
      },
      {
        title: 'WhatsApp orders, sorted',
        detail:
          'Stop copying messages by hand: each order comes in with product, quantity, and status.',
      },
      {
        title: 'Automatic weekly report',
        detail:
          'A summary that arrives on its own: sales, pending items, or whatever you track each week.',
      },
      {
        title: 'Photo or file organization',
        detail:
          'Rename, group, and prepare batches that currently eat hours of your week.',
      },
    ],
    moreInfoTitle: 'Want something like this?',
    moreInfoText:
      'Tell me which task you want to automate. I will explain how I work and what fits your case.',
    moreInfoCta: 'Message on WhatsApp',
    whatsappMessage:
      'Hi, I saw your automations. I want to automate [task]. Can you tell me how you work?',
  },
};

export const cases = [
  {
    slug: 'entrega-de-catalogo',
    cover: '/automatizaciones/renombrador/cover.png',
    photos: [
      { src: '/automatizaciones/renombrador/1.png', id: 'listado' },
      { src: '/automatizaciones/renombrador/2.png', id: 'fotos' },
      { src: '/automatizaciones/renombrador/3.png', id: 'grupos' },
      { src: '/automatizaciones/renombrador/cover.png', id: 'producto' },
    ],
    es: {
      client: 'Entrega de catálogo',
      business: 'Renombrado de fotos',
      resultLine: 'Antes: horas renombrando a mano. Ahora: minutos por lote.',
      caseLabel: 'Problema',
      caseText:
        'Cada semana hay que renombrar más de mil fotos de catálogo, y se hace a mano, una por una. Salen de edición con el nombre de la cámara, todas juntas en una carpeta. Alguien abre el Excel, busca el producto, escribe el código del cliente, elige la línea y mueve el archivo a su carpeta.',
      solutionLabel: 'Solución',
      solutionText:
        'La herramienta lee ese Excel. Cruza cada archivo con su producto, cambia IMG_2995 por el código final y lo mueve a la carpeta de su línea. El lote queda ordenado y listo para enviar, sin abrir foto por foto.',
      gainsLabel: 'Resultado',
      gainsText:
        'De horas de renombrado manual a minutos por lote. Menos errores de tipeo, porque el código ya no se escribe a mano. El tiempo que antes se iba en mil nombres queda para organizar el envío y revisar que cada línea esté completa.',
      steps: [
        {
          name: 'Excel',
          detail: 'Código original, código del cliente, línea y número de inicio',
        },
        {
          name: 'Renombrar',
          detail: 'De IMG_2995 al código del cliente, y luego 09, 10, 11',
        },
        {
          name: 'Carpetas',
          detail: 'Una carpeta por línea, con el lote listo para enviar',
        },
      ],
      screens: {
        listado: {
          step: 'Paso 2',
          title: 'Cargar listado',
          detail: 'El Excel define categorías, códigos y secuencia',
        },
        fotos: {
          step: 'Paso 4',
          title: 'Fotos por grupos',
          detail: 'El pool se separa según el listado',
        },
        grupos: {
          step: 'Paso 5',
          title: 'Renombrar por grupos',
          detail: 'Avance, destino y lote activo',
        },
        producto: {
          step: 'Paso 5',
          title: 'Producto',
          detail: 'De 2177.jpg a 40633078_01, en orden',
        },
      },
    },
    en: {
      client: 'Catalog delivery',
      business: 'Photo renaming',
      resultLine: 'Before: hours renaming by hand. Now: minutes per batch.',
      caseLabel: 'Problem',
      caseText:
        'More than a thousand catalog photos have to be renamed every week, and it is done by hand, one by one. They leave editing with the camera filename, all in one folder. Someone opens the spreadsheet, finds the product, types the client code, picks the line, and moves the file into its folder.',
      solutionLabel: 'Solution',
      solutionText:
        'The tool reads that spreadsheet. It matches each file to its product, turns IMG_2995 into the final code, and moves it into the folder for its line. The batch leaves sorted and ready to send, without opening photo after photo.',
      gainsLabel: 'Result',
      gainsText:
        'From hours of manual renaming to minutes per batch. Fewer typing mistakes, because the code is no longer written by hand. The time that used to go into a thousand names is free for organizing the delivery and checking that each line is complete.',
      steps: [
        {
          name: 'Excel',
          detail: 'Original code, client code, line, and start number',
        },
        {
          name: 'Rename',
          detail: 'From IMG_2995 to the client code, then 09, 10, 11',
        },
        {
          name: 'Folders',
          detail: 'One folder per line, with the batch ready to send',
        },
      ],
      screens: {
        listado: {
          step: 'Step 2',
          title: 'Load the list',
          detail: 'The spreadsheet sets categories, codes, and sequence',
        },
        fotos: {
          step: 'Step 4',
          title: 'Photos by group',
          detail: 'The pool is split from the list',
        },
        grupos: {
          step: 'Step 5',
          title: 'Rename by group',
          detail: 'Progress, destination, and active batch',
        },
        producto: {
          step: 'Step 5',
          title: 'Product',
          detail: 'From 2177.jpg to 40633078_01, in order',
        },
      },
    },
  },
  {
    slug: 'anotacion-en-excel',
    cover: '/automatizaciones/asistente-excel/image-81.webp',
    photos: [
      { src: '/automatizaciones/asistente-excel/2.png', id: 'buscar' },
      { src: '/automatizaciones/asistente-excel/image.png', id: 'completar' },
    ],
    es: {
      client: 'Anotación en Excel',
      business: 'Google Sheets',
      resultLine: 'Antes: celda a celda. Ahora: buscar, completar y guardar en un panel.',
      caseLabel: 'Problema',
      caseText:
        'Llenar un listado a mano mientras se trabaja es lento: buscar el producto, saltar de celda en celda, escribir códigos, cantidades y comentarios, y no perder el hilo. Un error de tipeo o una fila equivocada se nota tarde. Este caso es un asistente de fotografía en Google Sheets: durante la sesión hay que anotar, por cada producto, el surtido y los números de foto, sin pelearse con la hoja.',
      solutionLabel: 'Solución',
      solutionText:
        'Un panel lateral en Sheets. Se escribe una parte del código (últimos 4 a 6 dígitos, o un código con letras), se busca en las columnas A, B y C, se elige el producto y se guarda surtido, fotos consecutivas o sueltas, y el comentario. La fila se marca y la referencia de la última foto sigue lista para el siguiente.',
      gainsLabel: 'Resultado',
      gainsText:
        'La anotación deja de ser un pelea con celdas sueltas. Menos errores de tipeo, menos tiempo buscando filas, y más atención en la sesión. De “parar a escribir en la hoja” a registrar y seguir.',
      steps: [
        {
          name: 'Buscar',
          detail: 'Código parcial en A, B o C; una o varias coincidencias',
        },
        {
          name: 'Completar',
          detail: 'Surtido, fotos consecutivas o específicas, y comentario',
        },
        {
          name: 'Guardar',
          detail: 'Escribe en la hoja, pinta la fila y actualiza la referencia',
        },
      ],
      screens: {
        buscar: {
          step: '01',
          title: 'Buscar producto',
          detail: 'Referencia de cámara y código en la hoja',
        },
        completar: {
          step: '02',
          title: 'Códigos y comentarios',
          detail: 'Rango de fotos, saltos y marcas para edición',
        },
      },
    },
    en: {
      client: 'Excel annotation',
      business: 'Google Sheets',
      resultLine: 'Before: cell by cell. Now: search, fill, and save in a panel.',
      caseLabel: 'Problem',
      caseText:
        'Filling a spreadsheet by hand while you work is slow: find the product, jump cell to cell, type codes, quantities, and comments, and try not to lose your place. A typing mistake or the wrong row shows up late. This case is a photography assistant in Google Sheets: during the shoot you have to log, for each product, the assortment and the photo numbers, without fighting the sheet.',
      solutionLabel: 'Solution',
      solutionText:
        'A sidebar panel in Sheets. You type part of the code (last 4 to 6 digits, or a code with letters), search columns A, B, and C, pick the product, and save assortment, consecutive or specific photo numbers, and the comment. The row is marked and the last photo reference stays ready for the next one.',
      gainsLabel: 'Result',
      gainsText:
        'Logging stops being a fight with scattered cells. Fewer typing mistakes, less time hunting for rows, and more attention on the session. From “stop to type in the sheet” to log and keep going.',
      steps: [
        {
          name: 'Search',
          detail: 'Partial code in A, B, or C; one or several matches',
        },
        {
          name: 'Fill in',
          detail: 'Assortment, consecutive or specific photos, and a comment',
        },
        {
          name: 'Save',
          detail: 'Writes to the sheet, paints the row, and updates the reference',
        },
      ],
      screens: {
        buscar: {
          step: '01',
          title: 'Search product',
          detail: 'Camera reference and code lookup on the sheet',
        },
        completar: {
          step: '02',
          title: 'Codes and comments',
          detail: 'Photo range, skips, and edit tags',
        },
      },
    },
  },
  {
    slug: 'panel-procesos-documentos',
    cover: '/automatizaciones/panel-d/cover.png',
    phone: {
      src: '/automatizaciones/panel-d/movil.png',
      id: 'movil',
    },
    imageCaptions: false,
    photos: [
      { src: '/automatizaciones/panel-d/documentos.png', id: 'documentos' },
      { src: '/automatizaciones/panel-d/login.png', id: 'login' },
    ],
    es: {
      client: 'Panel de procesos',
      business: 'Seguimiento y documentos',
      resultLine: 'Antes: carpetas y mensajes sueltos. Ahora: estado y archivos en un solo panel.',
      caseLabel: 'Problema',
      caseText:
        'Había que llevar varios procesos a la vez: cada uno con documentos (contratos, facturas, actas) y un estado. El seguimiento vivía entre carpetas, hojas y mensajes. Saber qué faltaba, o cambiar de contexto sin perder el hilo, costaba tiempo y dejaba huecos.',
      solutionLabel: 'Solución',
      solutionText: [
        'Un solo panel web (y móvil) para varios contextos de trabajo',
        'Vista general con totales, estados, búsqueda y filtros',
        'Detalle de cada proceso con cambio de estado',
        'Carpetas de documentos por tipo',
        'Vista previa de PDF, Word o Excel en el panel',
        'Subida de varios archivos a la vez',
        'Compartir directo por email, WhatsApp u otros canales',
        'Login con expiración de sesión por tiempo',
      ],
      gainsLabel: 'Resultado',
      gainsText: [
        'Una herramienta central en lugar de carpetas sueltas',
        'Estado y documentos visibles de un vistazo, en escritorio y móvil',
        'Revisar archivos sin tener que descargarlos',
        'Más control sobre lo cerrado, en curso o incompleto',
      ],
      steps: [
        {
          name: 'Vista general',
          detail: 'Totales, estados y listado de procesos',
        },
        {
          name: 'Documentos',
          detail: 'Vista previa de PDF, Word o Excel sin salir del panel',
        },
        {
          name: 'Acceso',
          detail: 'Login con expiración de sesión por tiempo',
        },
      ],
      screens: {},
    },
    en: {
      client: 'Process panel',
      business: 'Tracking & documents',
      resultLine: 'Before: folders and scattered messages. Now: status and files in one panel.',
      caseLabel: 'Problem',
      caseText:
        'Several processes had to be tracked at once: each with documents (contracts, invoices, minutes) and a status. Follow-up lived across folders, sheets, and messages. Knowing what was missing, or switching context without losing the thread, took time and left gaps.',
      solutionLabel: 'Solution',
      solutionText: [
        'One web panel (and mobile) for several work contexts',
        'Overview with totals, statuses, search, and filters',
        'Process detail with status changes',
        'Document folders by type',
        'In-panel preview of PDF, Word, or Excel',
        'Upload several files at once',
        'Share directly by email, WhatsApp, or other channels',
        'Login with timed session expiration',
      ],
      gainsLabel: 'Result',
      gainsText: [
        'One central tool instead of scattered folders',
        'Status and documents visible at a glance, on desktop and mobile',
        'Review files without downloading them',
        'More control over what is closed, in progress, or incomplete',
      ],
      steps: [
        {
          name: 'Overview',
          detail: 'Totals, statuses, and process list',
        },
        {
          name: 'Documents',
          detail: 'In-panel preview of PDF, Word, or Excel',
        },
        {
          name: 'Access',
          detail: 'Login with timed session expiration',
        },
      ],
      screens: {},
    },
  },
  {
    slug: 'cotizador-eventos-demo',
    isDemo: true,
    cover: null,
    photos: [],
    es: {
      client: 'Cotizador para eventos',
      business: 'Formulario → hoja ordenada',
      resultLine: 'Antes: cotizar por chat suelto. Ahora: cada solicitud queda registrada.',
      caseLabel: 'Problema',
      caseText:
        'Un negocio de eventos recibe pedidos por WhatsApp o Instagram: fecha, lugar, tipo de evento y presupuesto. Las solicitudes se pierden entre mensajes, se repiten preguntas y cuesta saber cuáles siguen pendientes.',
      solutionLabel: 'Solución',
      solutionText:
        'Un formulario simple (o un flujo desde WhatsApp) que guarda cada solicitud en una hoja: contacto, fecha, tipo de evento, invitados y notas. Opcional: aviso cuando entra una nueva cotización.',
      gainsLabel: 'Resultado',
      gainsText:
        'De “buscar en el chat” a una lista clara de solicitudes. Menos idas y vueltas, y más fácil priorizar qué responder primero. Este caso es un ejemplo / demo, no un cliente real.',
      steps: [
        {
          name: 'Entrada',
          detail: 'Formulario o mensaje con los datos del evento',
        },
        {
          name: 'Registro',
          detail: 'Todo queda en una hoja, una fila por solicitud',
        },
        {
          name: 'Seguimiento',
          detail: 'Pendiente, respondido o cerrado, sin perder el hilo',
        },
      ],
      screens: {},
    },
    en: {
      client: 'Event quote intake',
      business: 'Form → sorted sheet',
      resultLine: 'Before: quoting in scattered chats. Now: every request is logged.',
      caseLabel: 'Problem',
      caseText:
        'An events business gets requests via WhatsApp or Instagram: date, venue, event type, and budget. Requests get lost in messages, questions are repeated, and it is hard to know what is still pending.',
      solutionLabel: 'Solution',
      solutionText:
        'A simple form (or a WhatsApp flow) that saves each request to a sheet: contact, date, event type, guests, and notes. Optional: a ping when a new quote request arrives.',
      gainsLabel: 'Result',
      gainsText:
        'From “search the chat” to a clear list of requests. Fewer back-and-forths, and easier prioritization. This case is an example / demo, not a real client.',
      steps: [
        {
          name: 'Intake',
          detail: 'Form or message with the event details',
        },
        {
          name: 'Log',
          detail: 'Everything lands in a sheet, one row per request',
        },
        {
          name: 'Follow-up',
          detail: 'Pending, answered, or closed — without losing the thread',
        },
      ],
      screens: {},
    },
  },
  {
    slug: 'pedidos-whatsapp-demo',
    isDemo: true,
    cover: null,
    photos: [],
    es: {
      client: 'Pedidos por WhatsApp',
      business: 'Tienda / catálogo pequeño',
      resultLine: 'Antes: copiar pedidos a mano. Ahora: lista con producto, cantidad y estado.',
      caseLabel: 'Problema',
      caseText:
        'Una tienda recibe pedidos por WhatsApp: “2 de este, 1 de aquel”. Alguien copia a una hoja o anota en papel. Se mezclan conversaciones, faltan datos y al final del día no está claro qué salió y qué quedó pendiente.',
      solutionLabel: 'Solución',
      solutionText:
        'Un flujo que toma el pedido (formulario corto o mensaje guiado) y lo registra con producto, cantidad, cliente y estado. La tienda ve una lista del día en lugar de rebuscar en el chat.',
      gainsLabel: 'Resultado',
      gainsText:
        'De horas armando el listado a una vista ordenada de pedidos. Menos olvidos y más claro qué preparar o despachar. Este caso es un ejemplo / demo, no un cliente real.',
      steps: [
        {
          name: 'Pedido',
          detail: 'El cliente envía producto y cantidad de forma guiada',
        },
        {
          name: 'Lista',
          detail: 'Cada pedido aparece con estado: nuevo, en prep o listo',
        },
        {
          name: 'Cierre',
          detail: 'Al final del día sabes qué salió y qué falta',
        },
      ],
      screens: {},
    },
    en: {
      client: 'WhatsApp orders',
      business: 'Shop / small catalog',
      resultLine: 'Before: copying orders by hand. Now: a list with product, qty, and status.',
      caseLabel: 'Problem',
      caseText:
        'A shop gets orders on WhatsApp: “2 of this, 1 of that.” Someone copies them into a sheet or onto paper. Conversations mix, details go missing, and by end of day it is unclear what shipped and what is still open.',
      solutionLabel: 'Solution',
      solutionText:
        'A flow that takes the order (short form or guided message) and logs product, quantity, customer, and status. The shop sees a daily list instead of digging through chat.',
      gainsLabel: 'Result',
      gainsText:
        'From hours building the list to an ordered view of orders. Fewer misses and a clearer prep/dispatch plan. This case is an example / demo, not a real client.',
      steps: [
        {
          name: 'Order',
          detail: 'The customer sends product and quantity in a guided way',
        },
        {
          name: 'List',
          detail: 'Each order shows with status: new, prep, or ready',
        },
        {
          name: 'Close',
          detail: 'By end of day you know what went out and what is left',
        },
      ],
      screens: {},
    },
  },
];
