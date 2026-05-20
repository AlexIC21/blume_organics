# BLUME

Frontend estático para BLUME, una marca de cosmética natural con estética floral, artesanal, elegante y femenina.

## Tecnologías

- HTML
- CSS
- JavaScript puro

No usa frameworks, backend ni base de datos.

## Cómo abrirlo con Live Server

1. Abre la carpeta `blume` en Visual Studio Code.
2. Instala la extensión **Live Server** si todavía no la tienes.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.
5. Para probar productos específicos, abre:

```text
producto.html?id=1
producto.html?id=5
```

## Dónde cambiar productos, precios, stock e imágenes

Edita el archivo:

```text
js/productos.js
```

Ahí puedes cambiar:

- Nombre
- Categoría
- Presentación
- Precio
- Stock
- Ruta de imagen
- Descripción
- Beneficios
- Modo de uso

## Dónde colocar las imágenes reales

Coloca tus imágenes JPEG con estos nombres:

```text
assets/img/logo.jpeg
assets/img/banner.jpeg
assets/img/productos/producto-1.jpeg
assets/img/productos/producto-2.jpeg
assets/img/productos/producto-3.jpeg
assets/img/productos/producto-4.jpeg
assets/img/productos/producto-5.jpeg
```

No se incluyen imágenes falsas. Las rutas ya están preparadas en el HTML, CSS y JavaScript.

## Dónde cambiar el número de WhatsApp

El enlace general de WhatsApp está en:

```text
index.html
producto.html
js/producto.js
```

El número actual usado para compras es:

```text
59169586493
```

## Datos de contacto

Los datos de contacto aparecen en `index.html`, `producto.html` y el footer.

```text
Instagram: @blume_organics
Facebook: blume.organicsbo
WhatsApp: 69586493
```

## Nota sobre formatos de imágenes

Las imágenes deben colocarse en:

```text
assets/img/
```

Y los productos en:

```text
assets/img/productos/
```

Se pueden usar formatos:

```text
.jpeg, .jpg, .png o .webp
```

Si se cambia el formato de una imagen, también se debe actualizar la ruta correspondiente en `js/productos.js` o en `index.html`.
