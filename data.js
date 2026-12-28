// Mismo contenido que data.json, expuesto como variable global — así el mockup
// abre directo con doble clic (file://) sin bloquearse por CORS al hacer fetch().
const fotos = (nombre, n) => Array.from({ length: n }, (_, i) => `img/${nombre}-${i + 1}.webp`);
// Vencimientos de cotizaciones de ejemplo, relativos a hoy.
const enDias = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString("sv");

window.MOCK_DATA = {
  tienda: { nombre: "Rosen Providencia", vendedor: "Vendedor Demo" },

  // `direcciones` en cada cliente = direcciones guardadas en su ficha (ver
  // abrirSheetFichaCliente en app.js). Distinto de `direcciones` mas abajo
  // (lista global) que usa el sheet de despacho del carrito — no se
  // fusionaron a proposito, son dos cosas distintas: "direccion conocida del
  // cliente" vs "a donde se manda ESTE producto".
  clientes: [
    { rut: "11.111.111-1", nombre: "María Fernández",
      direcciones: [{ id: "cd1", direccion: "Av. Providencia 1234, depto 56", comuna: "Providencia" }] },
    { rut: "22.222.222-2", nombre: "Comercial Ríos SpA",
      direcciones: [{ id: "cd2", direccion: "Av. Apoquindo 3200, of. 12", comuna: "Las Condes" }] },
    { rut: "33.333.333-3", nombre: "Pedro Soto", direcciones: [] },
    { rut: "44.444.444-4", nombre: "Javiera Muñoz",
      direcciones: [{ id: "cd4", direccion: "Av. Libertad 1150, depto 802", comuna: "Viña del Mar" }] },
    // Empresa con linea de credito propia (ver cobro.html) — el resto de
    // clientes/empresas no tiene campo `credito`, eso es lo que gatea si se
    // muestra el medio de pago "Credito" en el cobro.
    { rut: "76.543.210-5", nombre: "Distribuidora Andina Ltda.", credito: 1350298,
      direcciones: [{ id: "cd3", direccion: "Camino La Farfana 890, bodega 4", comuna: "Maipú" }] },
  ],

  direcciones: [
    { id: "d1", direccion: "Av. Providencia 1234, depto 56", comuna: "Providencia" },
    { id: "d2", direccion: "Los Militares 5620", comuna: "Las Condes" },
  ],

  tiendasRed: [
    { id: "t1", nombre: "Tienda Las Condes", stock: 4 },
    { id: "t2", nombre: "Tienda Mall Plaza Oeste", stock: 2 },
    { id: "t3", nombre: "Centro de Distribución", stock: 12 },
  ],

  // Promesa de entrega en la ficha de producto (producto.html), en dias
  // habiles. Cliente con direccion conocida = prioridad (plazo corto y
  // exacto); cliente generico = rango conservador.
  promesaEntrega: {
    generico: { rm: 2, regiones: 4 },
    cliente: { rm: 1, regiones: 3 },
  },

  promocionesCarrito: [
    { id: "pc1", descripcion: "10% dcto. en el total del carrito", porcentaje: 0.10 },
  ],

  // Productos, precios y fotos tomados del sitio publico de Rosen (rosen.cl,
  // 28-12-2026) solo como datos de prueba. Stock, promociones y combo son
  // inventados. `variantes[].foto` = indice en `imagenes` de la foto de ese color.
  catalogo: [
    { sku: "16016360", nombre: "Cama europea Bock", categoria: "Dormitorio", marca: "Rosen", variante: "2 plazas, 150 x 200 cm", precio: 1049990, precioOferta: 739990, stock: 3, imagenes: fotos("cama-bock", 5),
      recomienda: ["13024172", "13025312", "13016953", "13011774"],
      descripcion: "Doble parrilla de resortes pocket que duplica los puntos de apoyo del cuerpo. Su topper con látex zonificado y cubierta con Lyocell es fresco en verano y cálido en invierno.",
      medidas: { "Alto": "69 cm", "Ancho": "150 cm", "Largo": "200 cm" },
      caracteristicas: ["Doble estructura de resortes pocket", "Topper de látex zonificado", "Cubierta con Lyocell"] },
    { sku: "16022415", nombre: "Cama europea Tempo Plus", categoria: "Dormitorio", marca: "Rosen", variante: "2 plazas, 150 x 200 cm", precio: 699990, precioOferta: 479990, stock: 6, imagenes: fotos("cama-tempo", 4),
      recomienda: ["13024172", "13025312", "13024010", "13025056"],
      descripcion: "Base dividida con patas de madera y colchón de resortes pocket enfundados, que se adaptan al contorno y peso del cuerpo sin transmitir el movimiento al otro lado.",
      medidas: { "Alto": "70 cm", "Ancho": "150 cm", "Largo": "200 cm", "Alto colchón": "34 cm" },
      caracteristicas: ["Resortes pocket enfundados", "Topper de alta densidad de 5 cm", "Tela tejido punto belga"] },
    { sku: "14017939", nombre: "Colchón Pearl II", categoria: "Dormitorio", marca: "Rosen", variante: "2 plazas, 150 x 200 cm", precio: 1599990, precioOferta: 1099990, stock: 2, imagenes: fotos("colchon-pearl", 4),
      recomienda: ["13025312", "13016953", "13011774", "13018785"],
      descripcion: "Combina dos arquitecturas de resortes con un topper suave que se adapta al contorno corporal y disipa los puntos de presión. Cubierta con lana natural.",
      medidas: { "Alto": "30 cm", "Ancho": "150 cm", "Largo": "200 cm" },
      caracteristicas: ["Doble sistema de resortes", "Cubierta con lana natural", "Topper soft"] },
    { sku: "13024172", nombre: "Velador Paul", categoria: "Dormitorio", marca: "Rosen", variante: "Madera de pino", precio: 159990, precioOferta: 139990, stock: 9, imagenes: fotos("velador-paul", 5),
      recomienda: ["13024188", "16022415", "13023357", "13011774"],
      descripcion: "Tres cajones de buena capacidad con rieles metálicos y un diseño moderno industrial fácil de combinar. Patas metálicas con tope antirraya.",
      medidas: { "Alto": "70 cm", "Ancho": "43 cm", "Profundidad": "38 cm" },
      caracteristicas: ["Tres cajones amplios", "Rieles y tiradores metálicos", "No requiere armado"] },
    { sku: "13024188", nombre: "Cómoda Melrose", categoria: "Dormitorio", marca: "Rosen", variante: "Madera de pino", precio: 499990, precioOferta: 449990, stock: 4, imagenes: fotos("comoda-melrose", 5),
      recomienda: ["13024172", "16016360", "13023357", "13024998"],
      descripcion: "Diseño sobrio con patas metálicas firmes y cuatro cajones amplios; el superior trae doble división.",
      medidas: { "Alto": "82 cm", "Ancho": "110 cm", "Profundidad": "50 cm" },
      caracteristicas: ["Cuatro cajones con rieles metálicos", "Madera sólida de pino", "Certificación FSC"] },
    { sku: "13016422", nombre: "Sofá Westwood", categoria: "Living", marca: "Rosen", variante: "2 cuerpos, cuero natural", precio: 1699990, precioOferta: 1499990, stock: 2, imagenes: fotos("sofa-westwood", 5),
      recomienda: ["13019507", "13021334", "13024998", "13023357"],
      descripcion: "Cuero natural durable y transpirable, con patas de acero y zócalo de madera a la vista.",
      medidas: { "Alto": "83 cm", "Profundidad": "88 cm", "Altura asiento": "48 cm" },
      caracteristicas: ["Tapiz 100% cuero", "Patas metálicas", "Zócalo de madera"] },
    { sku: "16022315", nombre: "Seccional Soroa", categoria: "Living", marca: "Rosen", variante: "Tela gris", precio: 1099990, precioOferta: 989990, stock: 0, imagenes: fotos("seccional-soroa", 4),
      recomienda: ["13019507", "13021334", "13024998", "13023357"],
      descripcion: "Seccional amplio y atemporal, con acolchado de pluma y espuma que da una sensación suave y envolvente.",
      medidas: { "Alto": "81 cm", "Ancho": "333 cm", "Profundidad": "176 cm" },
      caracteristicas: ["Acolchado de pluma y espuma", "Cojines desmontables", "Tapiz 100% poliéster"] },
    { sku: "13014961", nombre: "Sofá cama Dream", categoria: "Living", marca: "Rosen", variante: "3 cuerpos, tela", precio: 1099990, precioOferta: 749990, stock: 3, imagenes: fotos("sofa-cama-dream", 4),
      recomienda: ["13011774", "13024010", "13019507", "13024998"],
      descripcion: "Mecanismo manual de fácil apertura y relleno de espuma con resortes, para sumar una cama cómoda cuando llegan visitas.",
      medidas: { "Alto": "85 cm", "Ancho": "198 cm", "Profundidad": "88 cm", "Colchón": "182 x 132 x 12 cm" },
      caracteristicas: ["Apertura manual", "Colchón incluido", "Tapiz de tela"] },
    { sku: "13021334", nombre: "Poltrona giratoria Newton", categoria: "Living", marca: "Rosen", variante: null, precio: 299990, precioOferta: 249990, stock: 7, imagenes: fotos("poltrona-newton", 6),
      variantes: [{ color: "Grafito", stock: 4, foto: 0 }, { color: "Gris claro", stock: 3, foto: 3 }],
      recomienda: ["13019507", "13024998", "13023357", "13016422"],
      descripcion: "Gira sobre su propio eje, con brazos inclinados que envuelven y un cojín cómodo en el respaldo.",
      medidas: { "Alto": "80 cm", "Ancho": "83 cm", "Profundidad": "83 cm", "Altura asiento": "47 cm" },
      caracteristicas: ["Base giratoria", "Estructura de madera sólida", "Tela 100% poliéster"] },
    { sku: "13019507", nombre: "Mesa de centro Liberty", categoria: "Living", marca: "Rosen", variante: "120 x 70 cm", precio: 319990, precioOferta: 287990, stock: 5, imagenes: fotos("mesa-liberty", 5),
      recomienda: ["13021334", "13016422", "13024998", "13023357"],
      descripcion: "Cubierta ovalada de madera con borde alto y patas metálicas asimétricas.",
      medidas: { "Alto": "35,5 cm", "Ancho": "120 cm", "Profundidad": "70 cm" },
      caracteristicas: ["Cubierta de madera", "Patas metálicas", "Patín antideslizante de felpa"] },
    { sku: "13016953", nombre: "Almohada Memory Max Plus", categoria: "Ropa de cama", marca: "Rosen", variante: "Viscoelástica", precio: 69990, precioOferta: 62990, stock: 14, imagenes: fotos("almohada-memory", 4),
      recomienda: ["13011774", "13025312", "13018785"],
      descripcion: "Núcleo viscoelástico firme con cubierta de microfibra. Se ajusta al peso y la forma de la cabeza.",
      medidas: { "Alto": "15 cm", "Ancho": "50 cm" },
      caracteristicas: ["Firmeza regulable", "Funda desmontable y lavable", "Antialérgica"] },
    { sku: "13024010", nombre: "Almohadas Feel", categoria: "Ropa de cama", marca: "Rosen", variante: "Microfibra", precio: 59990, precioOferta: 44990, unidadMedida: "Set de 2", stock: 18, imagenes: fotos("almohadas-feel", 4),
      recomienda: ["13011774", "13025056", "13025312"],
      descripcion: "Relleno 100% microfibra que se adapta a distintas posturas. Buena opción para quienes son alérgicos a la pluma.",
      medidas: { "Alto": "20 cm", "Ancho": "50 cm" },
      caracteristicas: ["Set de 2 unidades", "Relleno 100% microfibra", "Funda de algodón"] },
    { sku: "13011774", nombre: "Sábanas 300 hilos", categoria: "Ropa de cama", marca: "Rosen", variante: "100% algodón, lisas", precio: 57990, precioOferta: 48990, stock: 12, imagenes: fotos("sabana-300", 4),
      promociones: [{ id: "pp1", descripcion: "20% dcto. por pago en efectivo", ahorroUnitario: 11598 }],
      recomienda: ["13024010", "13018785", "13025312", "13023357"],
      descripcion: "Algodón de 300 hilos con terminación satinada: suaves, frescas y resistentes.",
      caracteristicas: ["100% algodón", "300 hilos", "Incluye una funda de almohada"] },
    { sku: "13025056", nombre: "Plumón Soft Touch", categoria: "Ropa de cama", marca: "Rosen", variante: "Microfibra, arena", precio: 59990, precioOferta: 35990, stock: 10, imagenes: fotos("plumon-soft", 4),
      recomienda: ["13011774", "13024010", "13023357", "13024998"],
      descripcion: "Liviano y abrigador, en tono arena jaspeado. De secado rápido y sin planchado.",
      medidas: { "Largo": "240 cm" },
      caracteristicas: ["Microfibra de poliéster", "Secado rápido", "No necesita planchado"] },
    { sku: "13018785", nombre: "Plumón de pluma natural", categoria: "Ropa de cama", marca: "Rosen", variante: "50% pecho de ganso", precio: 139990, precioOferta: 118990, stock: 5, imagenes: fotos("plumon-pluma", 4),
      recomienda: ["13011774", "13016953", "13025312"],
      descripcion: "Relleno 100% pluma con alta capacidad aislante y tela de algodón. Trae pasadores en las esquinas para fijar la funda.",
      medidas: { "Largo": "230 cm" },
      caracteristicas: ["50% pluma de pecho", "Tela 100% algodón, 233 hilos", "Pasadores en las cuatro esquinas"] },
    { sku: "13025312", nombre: "Cubrecolchón Aqua Repelent", categoria: "Ropa de cama", marca: "Rosen", variante: "Impermeable", precio: 31990, precioOferta: 27990, stock: 16, imagenes: fotos("cubrecolchon-aqua", 4),
      promociones: [{ id: "pp2", descripcion: "20% dcto. por pago en efectivo", ahorroUnitario: 6398 }],
      descripcion: "Doble protección contra líquidos: repele el agua en la superficie y suma una lámina impermeable que no suena.",
      caracteristicas: ["Impermeable y repelente al agua", "Reverso antideslizante", "Contorno elasticado"] },
    { sku: "13023357", nombre: "Manta New Chenille", categoria: "Ropa de cama", marca: "Rosen", variante: "130 x 170 cm", precio: 29990, precioOferta: 23990, stock: 11, imagenes: fotos("manta-chenille", 6),
      variantes: [{ color: "Perla", stock: 11, foto: 0 }, { color: "Negro", stock: 0, foto: 3 }],
      recomienda: ["13024998", "13025056", "13021334"],
      descripcion: "Tejido chenille suave y liviano, para usar a los pies de la cama o sobre el sofá.",
      medidas: { "Ancho": "130 cm", "Largo": "170 cm" },
      caracteristicas: ["Poliéster chenille", "Suave al tacto", "Lavado en ciclo suave"] },
    { sku: "13024998", nombre: "Funda de cojín Málaga", categoria: "Ropa de cama", marca: "Rosen", variante: "Lino, 50 x 50 cm", precio: 24990, precioOferta: 17990, stock: 20, imagenes: fotos("cojin-malaga", 4),
      descripcion: "Lino 100% con diseño lineal, para camas, sofás y sillones.",
      medidas: { "Ancho": "50 cm", "Largo": "50 cm" },
      caracteristicas: ["100% lino", "Antialérgica", "Fabricada en India"] },
    { sku: "13017307", nombre: "Set de toallas", categoria: "Ropa de cama", marca: "Rosen", variante: "100% algodón, 420 g", precio: 29990, precioOferta: 19990, unidadMedida: "5 piezas", stock: 13, imagenes: fotos("toallas-5p", 5),
      variantes: [{ color: "Crudo", stock: 8, foto: 0 }, { color: "Verde agua", stock: 5, foto: 3 }],
      descripcion: "Dos toallas de baño, dos de mano y un piso, de algodón con excelente absorción.",
      medidas: { "Toalla de baño": "70 x 140 cm", "Toalla de mano": "50 x 70 cm", "Piso": "40 x 60 cm" } },
    { sku: "16024625", nombre: "Set balcón Yantai", categoria: "Terraza", marca: "Rosen", variante: "3 piezas", precio: 719990, precioOferta: 569990, stock: 3, imagenes: fotos("balcon-yantai", 4),
      recomienda: ["13025600", "13024998", "13023357"],
      descripcion: "Dos sitiales de ratán sintético y una mesa de fibrocemento con look de mármol, pensados para espacios pequeños.",
      medidas: { "Mesa": "35 cm de diámetro x 46 cm" },
      caracteristicas: ["Ratán sintético resistente a rayos UV", "Tela outdoor", "Mesa de fibrocemento"] },
    { sku: "13025600", nombre: "Living de terraza Sendai", categoria: "Terraza", marca: "Rosen", variante: "4 piezas", precio: 1599990, precioOferta: 1399990, stock: 2, imagenes: fotos("living-sendai", 5),
      recomienda: ["16024625", "13024998", "13023357"],
      descripcion: "Sofá, dos sillones y mesa de centro para armar una sala completa al aire libre.",
      medidas: { "Sofá": "220 x 80 x 69,5 cm", "Sillón": "75 x 80 x 69,5 cm", "Mesa": "124 x 69 x 36 cm" } },
    { sku: "KIT-2201", nombre: "Combo dormitorio Melrose y Paul", categoria: "Dormitorio", tipo: "kit", componentes: ["13024188", "13024172"], precio: 549990, stock: 4, imagenes: ["img/comoda-melrose-2.webp"] },
    { sku: "GFT-0001", nombre: "Giftcard", tipo: "giftcard", precio: 0, stock: 999, imagenes: ["img/giftcard.svg"] },
  ],

  carros: [
    {
      id: "c-231", numero: "BO-00231", cliente: "María Fernández", clienteRut: "11.111.111-1",
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "16016360", cantidad: 1, esDespacho: false },
        { sku: "13024172", cantidad: 1, esDespacho: false },
        { sku: "13024010", cantidad: 2, esDespacho: false },
      ],
    },
    {
      id: "c-228", numero: "BO-00228", cliente: "Cliente genérico", clienteRut: null,
      estado: "EN_COBRO", estadoLabel: "En cobro", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13021334", cantidad: 1, esDespacho: false, colorSeleccionado: "Gris claro" },
        { sku: "13023357", cantidad: 1, esDespacho: false, colorSeleccionado: "Perla" },
      ],
    },
    {
      id: "c-219", numero: "FA-00219", cliente: "Comercial Ríos SpA", clienteRut: "22.222.222-2",
      estado: "PAGADO", estadoLabel: "Pagado", tipoDocumento: "Factura",
      datosFactura: { rut: "22.222.222-2", razonSocial: "Comercial Ríos SpA", giro: "Venta al por menor", correo: "contacto@rios.cl", direccion: "Av. Apoquindo 3200, of. 12" },
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "16024625", cantidad: 2, esDespacho: false },
        { sku: "13011774", cantidad: 3, esDespacho: false },
      ],
    },
    {
      id: "c-205", numero: "BO-00205", cliente: "Cliente genérico", clienteRut: null,
      estado: "ANULADO", estadoLabel: "Anulado", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [],
    },
    {
      id: "nuevo", numero: "BO-00232", cliente: "Cliente genérico", clienteRut: null,
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [],
    },

    // ── Carritos demo para probar cobro (ver skill ux: pedido explicito de
    // cliente generico / persona / empresa / empresa-con-credito) ──────────
    {
      id: "c-240", numero: "BO-00240", cliente: "Cliente genérico", clienteRut: null,
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13024010", cantidad: 2, esDespacho: false },
        { sku: "13024998", cantidad: 1, esDespacho: false },
      ],
    },
    {
      id: "c-241", numero: "BO-00241", cliente: "Pedro Soto", clienteRut: "33.333.333-3",
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13019507", cantidad: 1, esDespacho: false },
        { sku: "13023357", cantidad: 1, esDespacho: false, colorSeleccionado: "Perla" },
      ],
    },
    {
      id: "c-242", numero: "FA-00242", cliente: "Comercial Ríos SpA", clienteRut: "22.222.222-2",
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Factura",
      datosFactura: { rut: "22.222.222-2", razonSocial: "Comercial Ríos SpA", giro: "Venta al por menor", correo: "contacto@rios.cl", direccion: "Av. Apoquindo 3200, of. 12" },
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13021334", cantidad: 1, esDespacho: false, colorSeleccionado: "Gris claro" },
        { sku: "13011774", cantidad: 2, esDespacho: false },
      ],
    },
    {
      id: "c-243", numero: "FA-00243", cliente: "Distribuidora Andina Ltda.", clienteRut: "76.543.210-5",
      estado: "ABIERTO", estadoLabel: "Abierto", tipoDocumento: "Factura",
      datosFactura: { rut: "76.543.210-5", razonSocial: "Distribuidora Andina Ltda.", giro: "Distribución mayorista", correo: "contacto@andina.cl", direccion: "Camino La Farfana 890, bodega 4" },
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13024172", cantidad: 1, esDespacho: false },
        { sku: "KIT-2201", cantidad: 1, esDespacho: false },
      ],
    },

    // ── Cotizaciones de ejemplo (un carro en estado COTIZACION) ──────────
    {
      id: "c-236", numero: "CO-00236", cliente: "Pedro Soto", clienteRut: "33.333.333-3",
      estado: "COTIZACION", estadoLabel: "Cotización", venceEl: enDias(-3), tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: null,
      lineas: [{ sku: "13014961", cantidad: 1, esDespacho: false }],
    },
    {
      id: "c-238", numero: "CO-00238", cliente: "Javiera Muñoz", clienteRut: "44.444.444-4",
      estado: "COTIZACION", estadoLabel: "Cotización", venceEl: enDias(6), tipoDocumento: "Boleta", datosFactura: null,
      promocionCarritoAplicadaId: "pc1",
      lineas: [
        { sku: "16022415", cantidad: 1, esDespacho: false },
        { sku: "13024172", cantidad: 2, esDespacho: false },
        { sku: "13025056", cantidad: 1, esDespacho: false },
      ],
    },
    {
      id: "c-239", numero: "CO-00239", cliente: "Comercial Ríos SpA", clienteRut: "22.222.222-2",
      estado: "COTIZACION", estadoLabel: "Cotización", venceEl: enDias(12), tipoDocumento: "Factura",
      datosFactura: { rut: "22.222.222-2", razonSocial: "Comercial Ríos SpA", giro: "Venta al por menor", correo: "contacto@rios.cl", direccion: "Av. Apoquindo 3200, of. 12" },
      promocionCarritoAplicadaId: null,
      lineas: [
        { sku: "13021334", cantidad: 2, esDespacho: false, colorSeleccionado: "Grafito" },
        { sku: "13019507", cantidad: 1, esDespacho: false },
      ],
    },
  ],
};
