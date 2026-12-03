# pixel-pet

Pixel Pet es un mod de Claude Code: una mascota pixelada que vive encima del cuadro de texto y reacciona a lo que hace Claude. Lee cuando Claude busca archivos, teclea cuando ejecuta comandos, escribe cuando edita, saluda, baila y se duerme tras un rato sin actividad. Cada respuesta terminada hace crecer un bonsái.

## Instalación

En una sesión de Claude Code, escribe:

```
/plugin install pixel-pet --marketplace anthc24/pixel-pet
```

Responde `y` para añadir el marketplace y elige el alcance de la instalación.

## Dónde se ve

La mascota se dibuja en la app de escritorio de Claude (pestaña Code) y tiene una versión compacta para apps móviles que muestran mods. En la terminal no se dibuja.

## Comandos

- `/pet saluda | camina | salta | baila | duerme | piensa | celebra | lee | teclea | escribe | pregunta | mareo | triste` (también en inglés: `wave`, `dance`, `sleep`…)
- `/pet tema wordmark | estrella | habitat | estado | escribe | ninguno` cambia la decoración
- `/pet bonsai` muestra cómo va el bonsái; `/pet bonsai reiniciar` lo replanta

También reacciona a palabras en el chat: «hola», «baila», «salta», «camina», «duerme», «gracias».
