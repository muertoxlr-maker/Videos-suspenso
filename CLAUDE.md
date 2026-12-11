# Videos de suspenso — instrucciones para Claude

> **Videos «¿Y si nacieras como…?» (Leon, Scorpion y los que sigan): manda la skill `.claude/skills/borninlore-propio/SKILL.md`.**
> Es el proceso aprobado por el usuario: dibujo y animación por código (SVG + JS, sistema de `borninlore-kratos`), los personajes
> HACEN lo que dice la voz, voz «PARA VIDIOS 2» (eleven_v3), presentación del protagonista con un diseño propio que vaya con su personaje y su mundo (ya no el listón rojo; ej. placa militar para Snake)
> (nunca logos oficiales), unos 2 minutos, y revisión de cada toma EN GRANDE (pies, manos, brazos, qué mano usa, textos sin tapar caras).
> Video nuevo: `bash borninlore/nuevo_video.sh <slug> "<Nombre>" "<Juego>"`; voz: `python3 herramientas/voz_borninlore.py borninlore/<slug>`.

> **Serie nueva (desde nov. 2026): «Si nacieras como…»** — para esos videos manda la skill
> `.claude/skills/borninlore-videos/SKILL.md` (gancho «Si nacieras como [nombre]…», segunda persona, 2D cartoon,
> música continua bajo la voz, fichas → guion → fotograma de prueba → voz → animación). Las reglas de abajo que
> chocan con ella (gancho «Imagina que…», solo efectos cortos sin música, true crime) son de la serie de suspenso.
> Siguen valiendo para las dos: nada parpadea ni atraviesa nada, no tardar de más, preguntar antes de generar, no
> copiar frases ni tomas de otros creadores, −14 LUFS.
> **Duración pedida por el usuario: unos 2 minutos** (≈300–320 palabras a 150–160 ppm), no 2:30–4:00. Se resume la
> vida: gancho (~12 s) → bebé → 3 o 4 momentos clave → clímax → cierre con pregunta. Vertical 1080×1920.

- **Si trabajas en la PC del usuario (sesión local, no en la nube), lee también `borninlore/USAR_EN_PC.md`.**
- **Antes de escribir guiones, diseñar escenas, personajes, cámara, subtítulos, voz o sonido, lee
  `GUIA_DE_ESTILO_SUSPENSO.md`.** Tiene las medidas de los videos de referencia y lo que ya está comprobado o
  pendiente. Si contradice a `tutorial-caricatura/` (cortes, subtítulos, ritmo de la voz, brillo), manda la guía.
- **Estándar visual aprobado: §8 de la guía** (prueba del pasillo v2, en `referencias/aprobado/` y
  `caricatura3d/src/videos/prueba_pasillo/`). Todo video nuevo parte de ese código y esos valores: se adaptan
  escenario y personajes a la historia, pero se mantienen proporciones, contorno, iluminación, color medido y forma de
  animar. Compara siempre con `referencias/aprobado/` y con las medidas antes de entregar.
- **Acabado gráfico aprobado: §8.9 de la guía** («La niñera», `caricatura3d/src/videos/ninera/`): personajes
  `estilo: "ref7"`, cuartos gastados, LUT frío, neblina y luna en el piso. **Nada de puntitos ni polvo encima de la imagen** (parece pantalla sucia). Úsalo en todo video nuevo.
- **Antes de entregar cualquier video, cumple la lista de §8.6c de la guía**: nada atraviesa paredes/puertas/vidrios
  (las puertas se abren), ningún objeto se mete en un personaje ni le tapa la boca, y nada parpadea
  (`herramientas/revisar_parpadeo.py` en clips de prueba antes del render largo y en el video final).
- **Objetos y estructuras que se entiendan y con detalle** (guía §8.6d): en las fotos de revisión, cada mueble u objeto
  importante debe reconocerse a la primera al tamaño del celular, con sus piezas típicas y más detalle; las posturas
  (sentado, recargado…) deben mostrar el mueble que las sostiene.
- **Nada de adelantos al inicio** (pedido del usuario): no abrir con una escena de más adelante para luego regresar.
  El video empieza con «Imagina que…» y la historia va en orden (guía, tabla del gancho).
- **No tardes de más** (pedido del usuario): antes de un render largo, busca el camino corto (cortar o reusar lo ya
  hecho, rehacer solo los pedazos que cambian). Nada de trabajo innecesario.
- **Sonido: efectos cortos, solo en su momento.** Nada de ambientes o bucles que suenen casi todo el video (guía §5).
- La base técnica de caricatura (Three.js + Remotion) está en `caricatura3d/`; su origen y licencia, en
  `tutorial-caricatura/ORIGEN.md` y `tutorial-caricatura/LICENSE` (MIT: conserva los avisos de copyright).
- Las referencias son solo para el estilo: **nunca copies sus historias, frases, personajes ni tomas**. No subas a
  GitHub transcripciones, cuadros ni videos de terceros (`referencias_privadas/` está ignorada por git).
- El usuario es principiante y trabaja desde el celular: explica en español sencillo y pregunta antes de generar
  historias, voces o videos nuevos.
- En la nube, el render 3D va por software (`swangle`) y algunas escenas necesitan `--timeout` alto
  (ver `caricatura3d/LEEME.md`).
