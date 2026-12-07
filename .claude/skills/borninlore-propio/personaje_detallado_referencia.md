---
name: Personaje detallado con código
description: Úsala para hacer de principio a fin un video vertical animado con código tipo "¿Qué pasaría si nacieras como…?" con un protagonista ORIGINAL muy detallado, cubriendo diseño del personaje, guion, voz, animación, subtítulos, efectos de sonido, mezcla y entrega.
---
# Video "¿Qué pasaría si nacieras como…?" con protagonista original detallado

Formato: vertical 1080×1920 a 30 fps, de unos 2:00 a 2:15, en español, dibujado y animado 100% con código (SVG por capas renderizado con Puppeteer). No uses imágenes de IA.
Úsalo solo con personajes ORIGINALES: nombre, cara, traje, colores y mundo propios. No calques ni imites a un personaje existente de un juego, película o serie.
Nunca pongas el usuario, logo ni marca de agua de otro creador en el video ni en la portada.

Flujo con aprobaciones:
1. Guion y ficha del personaje.
2. Fotos del diseño.
3. Aprobación del usuario.
4. Voz, animación y mezcla.
5. Entrega.

No cambies un video ya entregado salvo que el usuario lo pida.

---

## FASE 1 · Historia y guion

### Estructura (unas 13 escenas, en orden cronológico, unas 370 palabras)
1. **Gancho (0–4 s):** "¿Qué pasaría si nacieras como [Nombre], de [su mundo]?" sobre el protagonista adulto en pose de acción. Nada de adelantos ni spoilers.
2. **Nacimiento:** corte al bebé. Cuenta dónde y cómo nace y en qué circunstancias.
3. **Lista LO QUE TIENES:** aparece una lista con lo que tiene de bebé (familia, hogar, dinero, nombre…). Cada elemento que pierde se va tachando con un efecto de sonido a medida que la historia avanza.
4. **Infancia:** quién lo cría y quiénes son las personas cercanas. Al presentar a alguien, di quién es para él y qué papel tiene en su vida, no solo el nombre.
5. **Origen del talento:** cómo aprende lo que lo hará especial, con un chip en pantalla de cada habilidad que gana.
6. **Primera misión o prueba**, con un sello en pantalla (APROBADO, MISIÓN CUMPLIDA, TRAICIONADO…).
7. **Mentor o rival:** relación clave para el resto de la historia.
8. **Primer gran conflicto:** la victoria y lo que cuesta.
9. **Segundo conflicto, más grande:** pérdida, traición o sacrificio de alguien cercano.
10. **Retiro o caída:** se aleja y alguien lo trae de vuelta.
11. **Gran final de su arco:** su batalla más importante.
12. **Vejez:** cómo envejece y cómo cierra la historia con su mentor, rival o familia.
13. **Cierre "Nada mal…":** un callback a algo del principio y la lista final con ✓ de todo lo que logró. Sin pregunta final y sin tarjeta de cierre.

### Reglas del guion
- Cronológico, con frases cortas y con fuerza, en segunda persona ("tú").
- Edades y relaciones coherentes dentro de la historia.
- En el texto para la voz, escribe los nombres raros como se pronuncian (escritura fonética). En los subtítulos, escríbelos bien.
- Archivos: `narracion.txt` con el texto limpio y `guion.md` con las escenas, chips, sellos, notas de pronunciación y título.
- Título para publicar: "¿Y si nacieras como [Nombre]? Toda su vida en 2 minutos" con 2 emojis y hashtags.

---

## FASE 1 · Diseño del personaje

### Brief
- Escribe una ficha con nombre, edades por etapa, rol, mundo, una paleta de 3 o 4 colores y 3 rasgos inconfundibles en silueta.
- Define cómo cambia el personaje en cada etapa: bebé, niño, joven, adulto y viejo.

### Esqueleto primero
- Proporciones reales: cabeza de tamaño natural, cuello visible, hombros, codos, muñecas rectas, cadera, rodillas, tobillos, y pies con talón y puntera.
- Complexión delgada o atlética según el personaje; nunca inflado.
- Cada personaje lleva su propio cuerpo y su propia cara; nunca reutilices el de otro cambiándole solo la ropa.
- Manos con el pulgar del lado correcto, revisando cada mano.

### Cara con rasgos fuertes
- Forma de mandíbula definida.
- Ojos con párpado y expresión, cejas con dirección clara, nariz y boca con volumen.
- Barba por capas: sombra base y luego trazos finos.
- Piel con sombras en las mejillas, bajo la mandíbula y en el cuello.
- Pelo y accesorios de cabeza dibujados por mechones o pliegues.

### Traje por capas (cada una en su propio grupo SVG)
1. Base con sombreado tipo cel: luz, tono medio y sombra.
2. Paneles, costuras, cierre y acanalados.
3. Acolchado: cuello grueso, hombreras y bandas en los codos.
4. Arnés y correas con hebillas, en antebrazos y muslos.
5. Cinturón ancho con pocas bolsas grandes. Es mejor menos y más grandes, porque muchas chiquitas se ven cargadas.
6. Fundas y equipo en un lugar que no choque con articulaciones ni rodilleras.
7. Rodilleras con remaches, espinilleras y guantes acolchados.
8. Botas robustas con suela, correas, talón y puntera.
9. Brillo del material con degradado suave, nunca con trazos planos.

En todo el traje:
- Silueta limpia en cadera y hombros, sin escalones.
- Nada flotando.
- Armas y objetos en la orientación correcta y con agarre natural.
- Vehículos con la orientación correcta (alas hacia atrás, en la dirección del vuelo).

### Secundarios
Cada uno lleva su propia cara, complexión y ropa. Las interacciones (abrazos, brazo en el hombro) se dibujan con poses hechas a medida para esa escena, nunca con un brazo pegado.

### Fotos para aprobar
- Renderiza a 2×: cuerpo completo de frente, de espalda y en pose de acción; acercamiento de cara; una foto por escena clave (gancho, bebé y 2 escenas más) y la portada.
- Arma una hoja de contacto con todo y un acercamiento de cara y de cuerpo.
- Revísalas tú mismo con lupa: anatomía, manos, pies, cuello, objetos, texto encimado y marcas de agua.
- Manda el guion, la ficha y las fotos, y di honestamente los puntos débiles. No sigas hasta tener la aprobación.

---

## FASE 2 · Voz
- ElevenLabs con la voz de narración del usuario y el modelo eleven_v3, el más expresivo.
- Genera el audio desde el texto con escritura fonética.
- Alinea palabra por palabra con Whisper para tener el tiempo de inicio y fin de cada palabra. Luego mapea las palabras fonéticas a las del texto correcto para los subtítulos.
- Recorta los silencios largos para que el ritmo quede ágil.

## FASE 2 · Animación (cómo se mueve todo)

### Plan de tomas
- Divide la narración en unas 40 a 50 tomas de 2 a 4 s, sincronizadas con las frases de la voz.
- Cada toma lleva una acción concreta del personaje, no solo un zoom.

### Movimiento del personaje en cada toma
- **Caminar y correr:** flexión real de cadera, rodilla y tobillo; el pie apoya en el suelo sin deslizarse (el pie de apoyo queda fijo mientras el cuerpo avanza); brazo contrario a la pierna; leve rebote del torso.
- **Brazos y manos:** se doblan solo por las articulaciones reales, con muñecas sin quiebres raros.
- **Gestos activos:** apuntar, agacharse, cubrirse, voltear la cabeza, mirar con los ojos, respirar (el pecho sube y baja), parpadear.
- **Ropa y equipo:** correas, bolsas, tela y pelo se mueven con un pequeño retraso respecto al cuerpo.
- **Acciones grandes:** saltos, golpes, disparos con retroceso y caídas, con anticipación, acción y asentamiento (squash/stretch sutil).
- Menos del 25% de los fotogramas pueden quedar quietos.

### Escenario y cámara
- Fondos con 3 capas de profundidad (lejos, medio y cerca) que se mueven a distinta velocidad (parallax).
- Elementos vivos en el fondo: humo, nieve, luces que parpadean, pájaros, vehículos, partículas.
- Acercamientos lentos con easeInOutCubic, paneos suaves y sacudida de cámara en los impactos.
- Transiciones: barridos con whoosh, zoom de entrada o salida, y corte en el golpe de sonido.

### Gráficos en pantalla
- **Lista LO QUE TIENES:** tachado animado con un trazo que cruza el texto.
- **Chips de habilidad:** entran con un rebote y un sonido de "blip".
- **Sellos:** caen con escala de 1.4 a 1, giro leve y golpe de sonido.
- **Edad y año:** una etiqueta pequeña en la esquina, por ejemplo "6 AÑOS".
- **Callback y lista final ✓:** cada palomita entra con un sonido.
- Que nada se encime con los subtítulos ni con la cara del personaje.

## FASE 2 · Subtítulos
- Grandes, en la mitad inferior, de 2 a 4 palabras por línea, con contorno oscuro grueso.
- Sincronizados palabra por palabra con la alineación, con la palabra actual en amarillo y el resto en blanco.

## FASE 2 · Sonido
- Un efecto en cada acción: pasos, golpes, disparos, whooshes en transiciones, risers antes de momentos grandes, blips en los chips, golpe en los sellos, tachado en la lista, ambiente de cada lugar.
- Música de fondo que cambia de intensidad según la etapa de la historia, baja bajo la voz (ducking).
- Mezcla final a −14 LUFS integrados, con la voz siempre clara.

## FASE 2 · Revisión antes de entregar
- Saca un fotograma cada 3 s y revisa: anatomía, manos, pies (que no se deslicen), objetos y armas, texto encimado, subtítulos a tiempo y marcas de agua.
- Escucha completo: sincronía de voz, efectos y volumen.
- Corrige lo que esté mal antes de entregar.

## Entrega
- `final/[personaje]_final.mp4`.
- La portada: la pregunta grande "¿Y SI NACIERAS COMO [NOMBRE]?" con el personaje grande en pose de acción.
- El título para publicar.
- Una lista honesta de los puntos débiles que queden.
