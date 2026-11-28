# Calendario de Adviento 🎄

Página web estática (sin instalar nada) que funciona en celular y PC.
Cada puerta se desbloquea a las 00:00 de su día (1 al 24 de diciembre), según la hora del dispositivo.
Las puertas que ya se abrieron quedan abiertas en ese dispositivo.

## Personalizar

Todo se edita en **`contenido.js`**:

- `CONFIG.nombre`: cómo se llama arriba ("para mi amor").
- `CONFIG.firma`: firma de los vales y del pie.
- `DIAS`: el contenido de cada día (mensaje, vale, foto, link a una canción…).

**Fotos:** guárdalas en la carpeta `fotos/` y ponlas en el día con `foto: "fotos/dia06.jpg"`.
Mejor si pesan poco (unos 1200 px de ancho y menos de 500 KB) para que carguen rápido en el celular.

## Probar antes de entregarlo

Abre `index.html` en el navegador (doble clic) con estos parámetros al final de la dirección:

| Dirección | Qué hace |
|---|---|
| `index.html?prueba=duende` | todas las puertas abiertas |
| `index.html?prueba=duende&dia=10` | simula que es el 10 de diciembre |
| `index.html?prueba=duende&dia=0` | simula el 30 de noviembre (antes de empezar) |

En modo prueba aparece una barra amarilla con **Borrar progreso**, y lo que abras no afecta a la versión real.
Puedes cambiar la palabra `duende` en `CONFIG.clavePrueba`.

## Publicarlo

Hay que subir la carpeta completa a un hosting estático gratuito y mandarle el link:

- **Netlify Drop** (app.netlify.com/drop): arrastras la carpeta y te da un link. Con cuenta gratis el sitio queda permanente.
- **GitHub Pages**: repo con estos archivos y Pages activado en Settings → Pages. En el plan gratis el repo tiene que ser público, así que los mensajes quedan visibles en GitHub.

En el celular, desde el navegador: **Compartir → Agregar a pantalla de inicio** y queda como una app.
