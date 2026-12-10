# Boreal – Sitio web

Sitio estático (HTML, CSS y JavaScript puro). No necesita instalar nada ni depender de Shopify ni de contraseñas. Los pedidos llegan por WhatsApp con el nombre del producto ya escrito en el mensaje.

## Estructura

```
boreal/
├── index.html          Estructura de la página (secciones y enlaces)
├── css/styles.css      Colores, tipografías y diseño
├── js/config.js        Textos, WhatsApp, Instagram, pasos
├── js/products.js      Lista de productos del catálogo
├── js/main.js          Lógica que arma el catálogo (normalmente no se toca)
└── assets/img/         Fotos de los productos
```

## Lo primero que debes cambiar

Abre `js/config.js` y reemplaza:

- `whatsapp`: tu número con código de país y sin signos ni espacios. Ejemplo Colombia: `573001234567`.
- `instagram`: el enlace a tu perfil.

## Cómo cambiar cada cosa

### Textos
Todo en `js/config.js`:

| Campo | Qué cambia |
|---|---|
| `name` | Nombre en la barra superior |
| `heroTitle` | Título grande de la portada |
| `heroText` | Párrafo bajo el título |
| `footerText` | Texto del pie de página |
| `noPriceLabel` | Texto cuando un producto no tiene precio |
| `orderButton` | Texto del botón de cada producto |
| `generalMessage` | Mensaje que se escribe al tocar "WhatsApp" o "Cotizar" |
| `productMessage` | Inicio del mensaje al pedir un producto (se le suma el nombre) |
| `steps` | Los pasos de "Cómo pedir" (puedes agregar o quitar líneas) |

El título y la descripción que aparecen en Google y en la pestaña del navegador están en `index.html`, dentro de `<title>` y `<meta name="description">`.

### Productos
Todo en `js/products.js`. Cada producto es un bloque así:

```js
{
  id: "vaso",
  name: "Vaso de vidrio ilustrado",
  category: "Vasos",
  price: 0,
  description: "Texto corto del producto.",
  image: "assets/img/vaso.jpg"
}
```

- **Precio**: escribe el número sin puntos, por ejemplo `65000`. Con `0` se muestra "Cotiza tu diseño".
- **Categoría**: los botones de filtro se crean solos con las categorías que uses. Escribe igual el nombre en todos los productos de esa categoría.
- **Agregar producto**: copia un bloque, pégalo antes del `]` final (con coma entre bloques) y cambia sus datos.
- **Quitar producto**: borra su bloque completo.
- **Orden**: el catálogo se muestra en el mismo orden de la lista.

### Fotos
1. Pon la foto nueva en `assets/img/` (mejor en `.jpg`, de unos 1000 px y menos de 300 KB).
2. Escribe su ruta en el campo `image` del producto, por ejemplo `assets/img/mi-foto.jpg`.

Las 3 fotos de la portada se cambian en `index.html`, dentro de `<div class="hero-pics">`, en el atributo `src` de cada `<img>`.

### Colores
En `css/styles.css`, al inicio, dentro de `:root`:

| Variable | Uso |
|---|---|
| `--plum` | Barra superior, títulos y sección de pasos |
| `--violet` | Botones |
| `--violet-dark` | Botones al pasar el mouse |
| `--lilac` | Fondo de la portada |
| `--paper` | Fondo general |
| `--leaf` | Color del precio |
| `--sun` | Detalles y números de los pasos |

### Tipografías
Se cargan desde Google Fonts en el `<head>` de `index.html` (Fraunces para títulos y Figtree para texto). Si cambias la fuente, cambia también el nombre en `css/styles.css` (busca `font-family`).

### Secciones
En `index.html` cada sección tiene un `id`: `inicio`, `catalogo` y `pedir`. Los enlaces del menú apuntan a esos `id`. Si borras una sección, quita también su enlace del menú.

## Publicar en GitHub y Vercel

1. Crea un repositorio nuevo en GitHub y sube todo el contenido de esta carpeta (que `index.html` quede en la raíz del repositorio).
2. Entra a [vercel.com](https://vercel.com), pulsa **Add New → Project** e importa el repositorio.
3. En la configuración deja **Framework Preset: Other**. No hay comando de build ni carpeta de salida: pulsa **Deploy**.
4. Cada vez que cambies algo y hagas commit en GitHub, Vercel publica el cambio automáticamente.

Para ver el sitio en tu computador antes de subirlo, abre `index.html` con doble clic.

## Si quieres vender con pago en línea

Esta versión toma pedidos por WhatsApp. Si más adelante quieres carrito y pagos, se puede conectar Shopify (Storefront API) o una pasarela como Wompi o MercadoPago.
