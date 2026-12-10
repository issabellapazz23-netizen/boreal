# Boreal Design – Sitio web

Réplica del diseño de tu tienda de Shopify, pero independiente: no necesita contraseña ni Shopify. Es un sitio estático (HTML, CSS y JavaScript) que se publica directo en Vercel.

Tiene 3 páginas: inicio, catálogo (con filtro, orden y búsqueda) y página de cada producto con carrito. Los pedidos se terminan por WhatsApp con el resumen ya escrito.

## Estructura

```
├── index.html          Página de inicio (portada, diseñadora, misión, productos)
├── catalogo.html       Catálogo con filtros
├── producto.html       Página de producto (se llena sola según el producto)
├── css/styles.css      Colores, tipografías y diseño de todo el sitio
├── js/config.js        Datos de contacto y textos del pie de página
├── js/products.js      Lista de productos, precios y descripciones
├── js/layout.js        Menú, pie de página y carrito (se repite en todas las páginas)
├── js/pages.js         Arma el catálogo y la página de producto
└── assets/img/         Fotos
```

`layout.js` y `pages.js` normalmente no se tocan.

## Cómo cambiar cada cosa

### Contacto y redes (`js/config.js`)

| Campo | Qué cambia |
|---|---|
| `whatsapp` | Número con código de país, sin signos ni espacios (`573042062094`) |
| `whatsappLabel` | Cómo se ve el número en el botón |
| `instagram` | Usuario de Instagram sin `@` |
| `tiktok` | Usuario de TikTok sin `@` |
| `city` | Ciudad en el pie de página |
| `footerTitle`, `footerText`, `contactTitle` | Textos del pie de página |
| `generalMessage` | Mensaje que se abre en WhatsApp al tocar los botones de contacto |
| `orderIntro` | Primera línea del mensaje al finalizar el carrito |
| `buyNowIntro` | Primera línea del mensaje al tocar "Comprar ahora" |

### Textos de la página de inicio (`index.html`)
Abre el archivo y cambia el texto directamente. Cada bloque tiene su clase:

- `hero`: portada con la foto grande, título y botón.
- `designer`: sección rosada "Tu diseñadora personal" y sus tres viñetas (`<li>`).
- `about`: Misión, Visión y Valores (un `<article>` cada uno).
- `products`: "Nuestros productos". Muestra los 4 primeros productos de la lista.

El título y descripción para Google están en `<title>` y `<meta name="description">` de cada página.

### Productos (`js/products.js`)
Cada producto es un bloque:

```js
{
  id: "vaso-aesthetic",
  name: "Vaso Personalizado \"Aesthetic\"",
  category: "Vasos",
  price: 50000,
  image: "assets/img/vaso.jpg",
  intro: "Texto de la descripción.",
  features: [
    ["Título de la característica", "Texto de la característica."]
  ]
}
```

- `id`: sin espacios ni tildes, único. Es el que aparece en el enlace del producto.
- `price`: número sin puntos.
- `category`: crea solo los botones del filtro en el catálogo.
- `features`: lista de características con negrita en el título. Déjala como `[]` si no quieres.
- **Agregar**: copia un bloque, pégalo con una coma entre bloques y cambia los datos.
- **Quitar**: borra el bloque completo.
- **Orden**: el de la lista. Los 4 primeros salen en el inicio.

Las descripciones de los productos distintos al vaso las escribí yo a partir de las fotos, revísalas.

### Fotos
Pon la foto en `assets/img/` (JPG, unos 1000 px) y escribe su ruta en `image`. Las de la portada y de la sección rosada son `hero.jpg` y `cuadro-rosas.jpg`: puedes reemplazarlas conservando el mismo nombre.

### Logo
Es el archivo `assets/img/logo.png` (fondo transparente). Para cambiarlo, reemplaza ese archivo con el nuevo conservando el nombre. El tamaño se ajusta en `css/styles.css`, regla `.logo img` (`height`).

### Colores (`css/styles.css`, bloque `:root`)

| Variable | Uso |
|---|---|
| `--cream` | Fondo general |
| `--pink` | Botones y detalles |
| `--pink-dark` | Botones al pasar el mouse |
| `--pink-soft` | Fondo de la sección "Tu diseñadora" |
| `--lilac` | Fondo del pie de página |
| `--lilac-card` | Tarjeta de Valores |
| `--line` | Bordes suaves |
| `--ink` | Color del texto |

### Tipografías
Cormorant Garamond (títulos) y Jost (texto), cargadas de Google Fonts en el `<head>` de cada página. Si cambias una, cambia también `font-family` en `css/styles.css`.

### Carrito
El carrito vive en el navegador de cada visitante y no cobra: al pulsar "Finalizar pedido por WhatsApp" te llega el pedido con productos, cantidades y total. Los precios se cambian solo en `js/products.js`.

## Publicar en GitHub y Vercel

Los archivos deben quedar en la **raíz** del repositorio (que `index.html` esté en la primera carpeta, no dentro de otra). Si ya tienes el repositorio anterior, borra los archivos viejos, sube estos y Vercel vuelve a publicar solo. Si dejas todo dentro de una carpeta, en Vercel entra a Settings → Build and Deployment → Root Directory y escribe el nombre de esa carpeta.

Para probar antes de subir, abre `index.html` con doble clic.
