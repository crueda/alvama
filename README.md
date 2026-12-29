# Alvama Ice · En tres tiempos

Web estática para GitHub Pages con tres vídeos de [la carpeta original de Drive](https://drive.google.com/drive/folders/1KFLN4iLNea8zOh0atLjA5t3bhTCi1gHj?usp=sharing), en el orden «Capítulo 1», «Capítulo 2» y «Capítulo 3».

## Cómo funciona

- El primer capítulo está disponible desde la primera visita.
- Al pulsar reproducir se guarda la hora de apertura en `localStorage`. El segundo se habilita 24 horas después.
- Al pulsar reproducir en el segundo empieza una nueva espera de 24 horas para el tercero.
- El progreso persiste en ese navegador y se sincroniza entre sus pestañas. Se pueden volver a ver los capítulos abiertos.
- Los vídeos se muestran en su proporción original 9:16, a todo el ancho disponible en móvil. Tras abrir uno, también aparece un enlace para verlo directamente en Drive.

La reproducción usa la vista previa pública de Google Drive. Los archivos deben seguir compartidos con acceso de lectura para cualquier persona con el enlace. La página puede detectar la apertura, pero Drive no informa a una web externa de si el vídeo se ha reproducido o terminado.

El QR de la web está disponible en [JPG](assets/qr-alvama-ice.jpg), [PNG de alta resolución](assets/qr-alvama-ice.png) y [SVG vectorial](assets/qr-alvama-ice.svg).

**Límite del acceso:** GitHub Pages es un alojamiento estático. El bloqueo es una experiencia por navegador, no un control de acceso seguro: borrar los datos del navegador, usar otro dispositivo, cambiar el reloj o acceder al enlace original de Drive permite saltarse la espera. Para impedirlo de verdad harían falta un servidor y una identidad de usuario.

## Desarrollo

No hay dependencias ni compilación. Para verla en local:

```bash
node scripts/serve.mjs
```

Pruebas de los intervalos:

```bash
npm test
```

## Publicación

El workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publica automáticamente cada cambio en `main`. GitHub Pages está configurado con origen **GitHub Actions**. La web está publicada en [crueda.github.io/alvama](https://crueda.github.io/alvama/).

Los enlaces de los vídeos están en [`app.js`](app.js). Si se reemplaza alguno en Drive, hay que actualizar su ID allí.
