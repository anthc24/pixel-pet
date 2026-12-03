<p align="center">
  <img src="docs/portada.svg" width="560" alt="La mascota de Claude recorre todos sus estados: saluda, piensa, lee, teclea en la terminal, escribe, pregunta, camina, salta, baila, celebra y duerme">
</p>

<h1 align="center">Pixel Pet</h1>

<p align="center">
  Una mascota pixelada que vive encima del chat de Claude y reacciona a lo que hace Claude.<br>
  Lee cuando busca, teclea cuando ejecuta comandos, escribe cuando edita, se duerme cuando no haces nada<br>
  y, con cada respuesta, hace crecer un bonsái.
</p>

<p align="center">
  <img src="docs/chat.svg" width="900" alt="La mascota encima del cuadro de texto: piensa, lee, teclea, escribe, celebra y se duerme">
</p>

<p align="center"><sub>Así se ve en la app de escritorio de Claude (pestaña Code). La imagen está animada: recorre los estados de una tarea normal.</sub></p>

> **Proyecto no oficial.** Pixel Pet es un plugin hecho por la comunidad. No está creado, respaldado ni mantenido por Anthropic. Claude y Anthropic son marcas de Anthropic.

## Instalación

En una sesión de Claude Code, escribe:

```
/plugin install pixel-pet --marketplace anthc24/pixel-pet
```

Responde `y` para añadir el marketplace y elige el alcance (`user` lo activa en todos tus proyectos). La mascota aparece al abrir una sesión nueva.

Si tu versión de Claude Code no acepta `--marketplace`, hazlo en dos pasos:

```
/plugin marketplace add anthc24/pixel-pet
/plugin install pixel-pet@pixel-pet
```

Para actualizarlo más adelante: `/plugin marketplace update pixel-pet`. Para quitarlo: `/plugin uninstall pixel-pet@pixel-pet`.

## Cómo funciona

La mascota ocupa una banda encima del cuadro de texto. La banda tiene tres partes:

| Izquierda | Centro | Derecha |
| --- | --- | --- |
| El **bonsái**, que crece con tus respuestas | Una **decoración** que eliges con `/pet tema` | La **mascota**, que cambia según lo que hace Claude |

Nada de esto cambia cómo trabaja Claude: el plugin solo observa la sesión y dibuja.

## Estados

La mascota cambia sola según lo que pasa en la sesión.

| | Estado | Cuándo aparece |
| --- | --- | --- |
| <img src="docs/estados/think.svg" width="200"> | **Pensando** | Envías un mensaje y Claude está trabajando |
| <img src="docs/estados/read.svg" width="200"> | **Leyendo** con lupa | Claude lee o busca archivos (Read, Grep, Glob, búsquedas web) |
| <img src="docs/estados/type.svg" width="200"> | **Tecleando** en una terminal | Claude ejecuta comandos (Bash, PowerShell) |
| <img src="docs/estados/write.svg" width="200"> | **Escribiendo** en una hoja | Claude edita o crea archivos (Edit, Write) |
| <img src="docs/estados/ask.svg" width="200"> | **Preguntando** | Claude te hace una pregunta o te pide aprobar un plan |
| <img src="docs/estados/happy.svg" width="200"> | **Celebrando** | Claude termina su respuesta |
| <img src="docs/estados/idle.svg" width="200"> | **Esperando** | No hay nada en marcha |
| <img src="docs/estados/sleep.svg" width="200"> | **Durmiendo** | Pasan 90 segundos sin actividad |
| <img src="docs/estados/sad.svg" width="200"> | **Triste** | Detienes a Claude a mitad de una respuesta |
| <img src="docs/estados/error.svg" width="200"> | **Mareado** | Una herramienta falla o la respuesta termina con error |

### Gestos

Algunos estados aparecen cuando los pides, con una palabra en tu mensaje o con `/pet`.

| | Gesto | Palabras en el chat | Comando |
| --- | --- | --- | --- |
| <img src="docs/estados/wave.svg" width="200"> | Saluda | hola, hello, hey, buenas | `/pet saluda` |
| <img src="docs/estados/walk.svg" width="200"> | Camina | camina, pasea, walk | `/pet camina` |
| <img src="docs/estados/jump.svg" width="200"> | Salta | salta, jump | `/pet salta` |
| <img src="docs/estados/dance.svg" width="200"> | Baila | baila, dance | `/pet baila` |
| <img src="docs/estados/happy.svg" width="200"> | Celebra | gracias, genial, perfecto | `/pet celebra` |
| <img src="docs/estados/sleep.svg" width="200"> | Duerme | duerme, sleep | `/pet duerme` |

<p align="center">
  <img src="docs/chat-hola.svg" width="900" alt="La mascota saluda, baila y salta, con el tema estado en el centro">
</p>

## El bonsái

Cada respuesta terminada suma una. El bonsái pasa por seis etapas y no se pierde al cerrar la sesión.

| <img src="docs/bonsai/0.svg" width="150"> | <img src="docs/bonsai/1.svg" width="150"> | <img src="docs/bonsai/2.svg" width="150"> | <img src="docs/bonsai/3.svg" width="150"> | <img src="docs/bonsai/4.svg" width="150"> | <img src="docs/bonsai/5.svg" width="150"> |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Maceta<br><sub>0</sub> | Brote<br><sub>1 respuesta</sub> | Arbolito<br><sub>5</sub> | Copa<br><sub>15</sub> | Bonsái frondoso<br><sub>35</sub> | Bonsái en flor<br><sub>60</sub> |

Cuando sube de etapa aparece un aviso. `/pet bonsai` muestra cuánto falta para la siguiente y `/pet bonsai reiniciar` lo vuelve a plantar.

## Temas del centro

Cambia la decoración con `/pet tema <nombre>`. Tu elección se guarda para las próximas sesiones.

| Tema | Cómo se ve |
| --- | --- |
| `wordmark` (por defecto): el logotipo ANTHROPIC pixelado, con un brillo que lo recorre | <img src="docs/temas/wordmark.svg" width="260"> |
| `escribe`: el mismo logotipo, escrito letra a letra | <img src="docs/temas/escribe.svg" width="260"> |
| `estrella`: una estrella que gira junto a «Claude» | <img src="docs/temas/estrella.svg" width="220"> |
| `estado`: el logo A\\, el nombre Clawd y lo que está haciendo ahora | <img src="docs/temas/estado.svg" width="240"> |
| `habitat`: un paisaje nocturno con estrellas, una nube y un cactus. Sustituye al bonsái | <img src="docs/temas/habitat.svg" width="340"> |
| `ninguno`: solo el bonsái y la mascota | |

El bonsái (izquierda) y la mascota (derecha) están siempre; el tema solo cambia lo que hay en el centro.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `/pet saluda`, `camina`, `salta`, `baila`, `duerme`, `piensa`, `celebra`, `lee`, `teclea`, `escribe`, `pregunta`, `mareo`, `triste` | Muestra ese estado unos segundos. También en inglés: `wave`, `walk`, `jump`, `dance`, `sleep`, `think`, `celebrate`, `read`, `type`, `write`, `ask`, `dizzy`, `sad` |
| `/pet tema <nombre>` | Cambia la decoración del centro. Sin nombre, lista los temas |
| `/pet bonsai` | Muestra la etapa del bonsái y cuánto falta |
| `/pet bonsai reiniciar` | Vuelve a plantar el bonsái |
| `/pet info` | Dice en qué superficie se dibuja (escritorio, VS Code…) y el tamaño que usa. Sirve para diagnosticar |

## Dónde se ve

- **App de escritorio de Claude (pestaña Code):** sí. Las imágenes de arriba muestran cómo se ve ahí.
- **VS Code (extensión de Claude Code):** sí. La banda se dibuja más pequeña para caber en el panel lateral. Si en tu panel se ve mal, escribe `/pet info` y abre un issue con lo que responda.
- **App de Android:** el plugin trae una versión compacta, pero hoy la app de Android no dibuja bandas de plugins (probado en una Galaxy Tab S10).
- **Terminal (`claude` en la consola):** no se dibuja. Los comandos `/pet` funcionan igual.

Si usas otros plugins que también dibujan una banda encima del chat, puedes poner la mascota arriba añadiendo esto a tu `~/.claude/settings.json`:

```json
"prependPlugins": ["pixel-pet@pixel-pet"]
```

Este ajuste no tiene efecto en planes Team o Enterprise, donde el orden lo decide la organización.

## Cómo está hecho

Es un plugin de Claude Code con un módulo de hooks en TypeScript, en [`pixel-pet/hooks/`](pixel-pet/hooks):

- [`register.tsx`](pixel-pet/hooks/register.tsx) escucha los eventos de la sesión (mensaje enviado, herramienta usada, respuesta terminada), decide el estado y dibuja la banda.
- [`sprite.ts`](pixel-pet/hooks/sprite.ts) dibuja la mascota como SVG de 64×23 píxeles. Cada estado anima con CSS (`steps()`) para que se vea como pixel art.
- [`deco.ts`](pixel-pet/hooks/deco.ts) dibuja los temas del centro con fuentes pixeladas propias.
- [`bonsai.ts`](pixel-pet/hooks/bonsai.ts) dibuja las seis etapas del bonsái.

Las imágenes de este README salen de ese mismo código, así que se ven igual que en la app. Para regenerarlas (Node 22.6 o superior):

```
node scripts/render-docs.ts .
node scripts/render-icon.ts .   # el icono PNG; necesita Playwright con Chromium
```

El plugin no usa la red, claves ni datos externos: solo guarda en tu equipo el tema elegido y el contador del bonsái.

## Licencia

[MIT](LICENSE) © anthc24
