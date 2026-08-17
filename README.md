# FLL Performance Lab · UNEARTHED

Aplicación web estática para monitorear entrenamientos de FIRST LEGO League UNEARTHED.

## Qué incluye

- Acceso local con usuario y contraseña (hash PBKDF2 en navegadores compatibles).
- Creación, edición y eliminación de parejas.
- Asignación de parejas mediante drag & drop a las dos bases inferiores de la mesa:
  - Base roja = Home izquierda.
  - Base azul = Home derecha.
- Cronómetro de 2:30 con cuenta regresiva `3 · 2 · 1 · LEGO!`.
- Señales sonoras generadas con Web Audio API y bocina al finalizar.
- Hoja de puntuación interactiva para:
  - Inspección de equipamiento.
  - Misiones 01 a 15.
  - Restricción de no equipamiento donde corresponde.
  - Fichas de precisión.
- Aclaraciones de Challenge Updates para M02 y M03.
- Cada lanzada guarda un único puntaje total de la ronda, asociado a las parejas de base roja y base azul.
- Historial de lanzadas.
- Ranking, promedio, mejor puntaje, desviación estándar y evolución.
- Rendimiento promedio por misión.
- Tema claro / oscuro.
- Exportación de respaldo JSON.
- Exportación CSV compatible con Excel.
- Importación de respaldo JSON.
- Diseño responsive para PC, tablet y celular.

## Base de puntuación

La configuración de misiones usa el **Libro de Reglas del Juego del Robot UNEARTHED**, especialmente las páginas 8–12, y las aclaraciones de **Challenge Updates** proporcionadas para el proyecto.

El máximo teórico configurado es **545 puntos por hoja de puntuación**, incluyendo 20 puntos de inspección y hasta 50 puntos por fichas de precisión.

## Importante sobre el almacenamiento

GitHub Pages es hosting estático. Esta versión NO usa Supabase, Firebase, Node.js ni otro backend.

Los datos se guardan en `localStorage`, por lo que:

- Permanecen después de cerrar el navegador.
- Son propios de ese navegador/dispositivo y de la URL del sitio.
- No se sincronizan automáticamente entre equipos.
- Conviene descargar periódicamente un **respaldo JSON**.
- Para mover los datos a otro computador, exporta el JSON y luego impórtalo allí.

El login local evita el acceso casual, pero **no equivale a autenticación de servidor**. No uses una contraseña que emplees en otros servicios.

## Publicar en GitHub Pages

1. Crea o abre tu repositorio de GitHub.
2. Sube estos archivos y carpetas a la raíz del repositorio:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment** selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`.
6. Guarda la configuración.
7. GitHub mostrará la URL pública de la página cuando termine el despliegue.

No necesitas `package.json`, `server.js`, npm ni un proceso de build.

## Primer inicio

Como no existe un servidor de usuarios, el primer navegador que abra la aplicación mostrará **Crea tu acceso**. Define un usuario y una contraseña. A partir de ahí aparecerá la pantalla de login.

Si olvidas la contraseña, la opción **“Olvidé el acceso · crear uno nuevo”** elimina únicamente las credenciales locales y conserva parejas e historial.

## Flujo recomendado

1. Iniciar sesión.
2. Crear todas las parejas.
3. Abrir **Mesa y partida**.
4. Arrastrar una pareja a la base roja y otra a la azul.
5. Pulsar **Iniciar partida · 2:30**.
6. Al finalizar, registrar una sola hoja de puntuación para toda la ronda.
7. Pulsar **Guardar lanzada**.
8. Consultar **Historial** y **Estadísticas**.
9. Descargar periódicamente un respaldo desde **Datos**.


## Cambio v1.2 — puntaje único por ronda

- Cada lanzada guarda **un solo puntaje total**.
- La base roja y la base azul identifican únicamente qué parejas participaron en esa ronda.
- El puntaje **no se suma por base, no se reparte entre parejas y no se divide entre integrantes**.
- El historial usa: **Fecha | Base roja | Base azul | Puntos totales**.
- Los respaldos antiguos con dos puntajes siguen siendo legibles; para compatibilidad se conserva como puntaje de la ronda el mayor valor registrado, evitando que una base sin diligenciar (que normalmente quedaba en 50 por fichas de precisión) altere el resultado.


## Cambio v1.3 — mesa visual y acceso

- Se recuperó la mesa visual estilizada de entrenamiento en lugar de usar la imagen del PDF.
- Las bases roja y azul permanecen en las esquinas inferiores y conservan el drag & drop.
- Se eliminó el icono de engranaje decorativo de la pantalla de inicio de sesión porque no tenía ninguna función.
- Se mantiene el modelo de puntaje único por ronda de v1.2.


## Cambio v1.4 — mejor registro y mesa compacta

- El **mejor registro** se presenta como resultado de una ronda y muestra las dos parejas que participaron: base roja + base azul.
- La mesa visual mantiene el diseño estilizado de entrenamiento, pero ahora es más baja para facilitar el drag & drop sin tener que desplazarse tanto verticalmente.
- Se eliminaron los números 01–15 que aparecían sobre la mesa.
