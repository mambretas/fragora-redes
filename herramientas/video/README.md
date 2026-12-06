# Montaje de vídeo de frágora

Herramientas para hacer los reels de Instagram y su versión subtitulada para LinkedIn a partir de grabaciones reales de la app con datos ficticios.

Necesitan Node con Playwright, Python 3 con numpy, ffmpeg con libass y una copia del repositorio `mambretas/fulcrum` en la rama `main`, de donde salen el kit de marca y las tipografías.

## Pasos

1. **Grabar.** `grabar.cjs` abre un navegador de 1280 × 800 (o de móvil) con cursor visible y graba la pantalla con `cap.js`. Las capturas quedan en `raw/<nombre>/`. La sesión de la cuenta de demostración se pasa con la variable `SESION_STAGING`, que apunta a un archivo de sesión de Playwright. Ese archivo nunca se sube al repositorio.
2. **Componer.** `node compose.cjs ejemplos/spec-antes.js salida.mp4` monta el reel vertical de 1080 × 1920 a partir de una especificación: tramos de cada grabación con su velocidad, rótulos y movimientos de cámara. Busca el kit en `../../../fulcrum/marketing-site/social/kit-base.cjs`, o en la ruta que indique `KIT_BASE`.
3. **Música.** `python3 audio/musica.py musica.wav <segundos>` genera la música de fondo, compuesta desde cero y sin muestras.
4. **Voz.** La locución se genera en ElevenLabs con la voz Nerea (modelo eleven_v4), una frase por cada momento del guion.
5. **Mezcla.** `python3 audio/mezcla.py <nombre>` coloca cada frase en su segundo, baja la música mientras habla Nerea, normaliza a −14 LUFS y lo une al vídeo. Los tiempos de cada vídeo van en `PLANS`, dentro del propio archivo.
6. **Subtítulos para LinkedIn.** `audio/subtitulos.py` genera el SRT a partir de los tiempos de cada palabra que da ElevenLabs y de la colocación de la mezcla. Se queman con ffmpeg y la tipografía Manrope.

Cada pantalla grabada lleva el rótulo de datos ficticios. Los reels duran de 20 a 30 segundos.
