---
name: dibujo-pro
description: Método general para que las ilustraciones hechas 100 % con código (SVG + JS) se vean profesionales y detalladas: proporciones medidas, construcción del personaje, peso de línea, luz y color, texturas generadas, composición vertical y revisión en grande. Úsala ANTES de dibujar cualquier escena, fondo, objeto o personaje (original) en cualquier video, no solo uno. Ejemplo aprobado como punto de partida: borninlore/estilo2/imagen1.html.
---

# Dibujo profesional con código (método general)

Lo aprendido con el usuario (dic. 2026): **lo que se ve profesional no es el personaje recargado, son los fondos
llenos de detalle y una luz que pinta todo**. El personaje va sencillo (contorno fino, color plano, una sombra),
bien proporcionado y "metido" en la luz de la escena. Primero se hace UNA imagen fija súper detallada; el usuario
la aprueba y después dice qué se mueve.

Solo personajes **originales** (diseño, nombre e historia propios). No se dibujan personajes de juegos, películas o
caricaturas de otras empresas, ni "parecidos con cambios pequeños".

## 1. Orden de trabajo (siempre)
1. **Boceto de composición** (formato 1080×1920): dónde va el personaje, el foco de luz y los 3 planos
   (fondo / medio / frente). La cara del personaje en el tercio superior-medio; nada importante bajo los subtítulos.
2. **Fondo primero**, con todo su detalle (paso 4).
3. **Personaje** con medidas (paso 2) y construcción (paso 3).
4. **Luz y color** encima de todo (paso 5).
5. **Revisión en grande** (paso 7) → corregir → recién entonces mandar al usuario.
6. Cuando aprueba la imagen, preguntar qué se mueve. No animar antes.

## 2. Proporciones (medir, no adivinar)
Referencia profesional: lámina de A. Fairbanks (1936, CC BY-SA, copia privada en
`referencias_privadas/anatomia/prop1936.jpg`). Unidad **H = largo de la cabeza** (coronilla → barbilla).
- Adulto ≈ 7.5 H de alto. Desde la barbilla: arranque de hombros +0.25 H, hombro (acromion) +0.5 H, axila +0.85 H,
  pecho +1.2 H, cintura +2 H, entrepierna +3 H, rodilla +4.6 H.
- Anchos: cuello 0.36 H, hombros 1.75 H (hombre ~2 H), cintura 1.06 H, cadera 1.63 H.
- Brazo: hombro→codo 1.4 H, codo→muñeca 1.1 H; **el codo cae a la cintura, la muñeca a la entrepierna**.
  Grosor del brazo ≈ 0.2–0.25 H, antebrazo ≈ 0.16–0.2 H (no más: si no, parecen tubos gordos).
- Estilo caricatura sencilla (como el aprobado): se puede subir los hombros a +0.3 H para que el cuello no se vea largo.
- Niños: cabeza más grande (4–5 H de alto), cara redonda, ojos grandes y bajos, nariz chica. **Nunca** la cara de
  adulto achicada.
- Antes de mandar: poner la lámina junto al dibujo con la cabeza al mismo tamaño y trazar líneas (barbilla, hombros,
  pecho, cintura). Guardar la comparación en `referencias_privadas/` (no se sube).

## 3. Construcción del personaje
- **Formas grandes primero** (cabeza, torso, cadera), luego brazos, luego detalles. Cada pieza es UNA forma cerrada
  con contorno (nada de tubos sueltos con tapas redondas que se ven en los codos).
- **Contorno**: fino y del mismo color oscuro cálido (`#2a1a12`), 3–4 px; las líneas interiores (pliegues, mechones)
  más finas (1.5–2.5 px) y del tono de sombra, no negras.
- **Una sola sombra** del lado contrario a la luz (recortada con `clipPath` a la forma). Opcional: luz de borde del
  color de la fuente de luz del lado iluminado (`mix-blend-mode:screen`).
- **Cara**: ojos con blanco, iris de 2 tonos (degradado), pupila, 2 brillos, pliegue del párpado, pestañas cortas;
  cejas con forma; nariz = línea de sombra + puente suave; boca con labio de color; sombra bajo la barbilla.
- **Pelo**: masa de atrás + masa de adelante + mechones finos que NO bajan a la frente + un brillo.
- **Ropa**: degradado suave + trama muy fina; pliegues donde la tela se dobla (axilas, codos, cintura, alrededor de
  botones/cinturón); costuras punteadas; objetos que expliquen la prenda (bolsillo, botones, hebilla).
- Manos: si no se van a dibujar bien, encuadrar para que no salgan o esconderlas en una pose natural (brazos cruzados,
  manos en bolsillos). Nunca manos de "frijol".

## 4. Fondos con mucho detalle (generados con código)
- Usar un generador con semilla (`rng(seed)`) para que **cada piedra, tabla o ladrillo sea distinto** y salga igual en
  cada cuadro. Cada pieza: forma irregular + color variado + brillo arriba + sombra abajo + algún hoyito o grieta.
- Superficies: piedra (pared), madera (tablas con vetas y clavos, vigas), tela (cortinas con pliegues), metal.
- **Llenar el cuarto de objetos que cuenten algo**: repisa con reloj, libros, frascos, velas con cera escurrida,
  cuadros con marco, herramientas, canasta, silla, abrigo colgado, plantas, hierbas, lámpara. Regla: si un espacio de
  la pared queda vacío al tamaño del celular, falta un objeto.
- Oscurecer las esquinas (techo, piso, lados) con degradados: da volumen al cuarto.
- Objetos importantes deben reconocerse a la primera al tamaño del celular (guía §8.6d).
- Nada de puntitos, polvo ni partículas encima de la imagen (parece pantalla sucia). Textura solo DENTRO de superficies
  y muy suave (`feTurbulence` a baja opacidad).
- Fondo nítido (el usuario no quiere fondo borroso).

## 5. Luz y color (lo que más sube la calidad)
- Elegir UNA luz principal (fuego, ventana, lámpara, sol) y una de relleno de otro color (noche azul, cielo).
- Capas en este orden, encima de toda la escena:
  1. `multiply` de un color frío a ~35 % (ambiente),
  2. degradado radial cálido desde la fuente con `overlay` (no `screen`, que lava los negros),
  3. un halo pequeño con `screen` solo cerca de la fuente,
  4. degradado frío del lado lejano con `multiply`,
  5. viñeta.
- El personaje recibe la misma luz (va debajo de esas capas) + su luz de borde + su sombra proyectada suave en la pared,
  del lado contrario a la luz.
- Revisar que la imagen no se vea gris: si se lava, bajar opacidades del ambiente y del grano.

## 6. Piezas de código reutilizables
En `borninlore/estilo2/imagen1.html` (copiar y adaptar):
`rng`, `mix`, `poly`, `paredPiedra`, `techo`, `piso`, `ventana`, `chimenea`/`llama`, `detalles`, `masObjetos`,
`sombraPersonaje`, `personaje`, `cabeza`, y los `<defs>` (grano, manchas, luz de fuego, borde, tela, iris, piedraLuz,
trama, madera, aoTop/aoBot, viñeta). Captura: `node borninlore/estilo2/foto.mjs pagina.html salida.png 1`;
clip: `node borninlore/estilo2/clip.mjs pagina.html carpeta segundos`.

## 7. Revisión antes de mandar (obligatoria)
Ver la imagen completa y **recortes en grande** de la cara, manos/brazos y cada objeto importante. Preguntarse:
- ¿Proporciones iguales a la lámina (líneas)? ¿Cuello no largo? ¿Brazos del grosor correcto?
- ¿Algún trazo cae donde no debe (mechones en la frente, objetos que salen de la cabeza, cosas encimadas)?
- ¿Algún objeto tapa a otro sin querer? ¿Todos se reconocen al tamaño del celular?
- ¿La imagen se ve gris o lavada? ¿La luz viene de un solo lado y el personaje la recibe?
- ¿Hay zonas grandes lisas y vacías (en el fondo o en la ropa)? → agregar detalle.
Decirle al usuario con honestidad qué sigue débil.

## 8. Ideas tomadas de otras skills (revisadas)
De la skill oficial `algorithmic-art` (Anthropic; es para arte abstracto con p5.js, no para ilustración, así que no
se instaló — solo se tomaron estas ideas, con palabras propias):
- **Todo lo aleatorio con semilla**, para que la imagen salga idéntica cada vez y cada cuadro de la animación coincida.
- **Parámetros con nombre** al inicio de cada escena (cantidad de piedras, tamaño, colores, intensidad de luz) en vez
  de números regados: así se afina rápido sin romper nada.
- **Paleta pensada**, no colores al azar: 1 color dominante, 1 de contraste (la luz), neutros de apoyo; variar cada
  pieza dentro de esa paleta con `mix()`.
- **Jerarquía visual**: lo más contrastado y detallado va donde debe mirar el ojo (la cara); el resto, con menos
  contraste. Complejidad sin ruido: detalle sí, pero ordenado.
- **Afinar en vueltas**: cambiar un parámetro, mirar en grande, volver a cambiar. Nunca entregar el primer intento.

## 9. Las 3 reglas que más cambiaron el resultado (comparando lado a lado con la referencia)
1. **Cámara cerca**: el personaje llena la pantalla (la cabeza ≈ 1/4–1/3 del alto). Lejos y chiquito entre muchos
   objetos se ve "de catálogo".
2. **Fondo SIN contornos negros**: pintado suave, con poco contraste (filtro `bajaContraste`), contornos del mismo tono
   que la superficie. Solo el personaje lleva contorno oscuro → resalta solo.
3. **Una sola gama de color** para todo (capa `soft-light` del color de la luz encima del fondo); la ropa del personaje
   en colores apagados que acepten esa luz (nada de azules chillones).
Al acercar la cámara, todo defecto pequeño se ve: quitar rayitas que se salen del pelo y revisar la cara en grande.
Ejemplo: `borninlore/estilo2/imagen2.html`.
