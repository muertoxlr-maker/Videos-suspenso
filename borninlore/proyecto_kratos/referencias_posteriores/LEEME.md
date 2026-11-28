# Referencias posteriores (NO son parte del render de Kratos)

Son mejoras que aprendimos DESPUÉS de Kratos, en los videos de Link y Arthur Morgan. Aquí solo sirven para consultarlas. No se cargan en `anim/anim.html`.

- `link_pies_reales.js`: busca `linkLeg` y `linkFoot`. Es el pie real (tobillo, talón y punta, con la suela plana en y=708), dibujado derecho aunque la pierna esté girada. Así se corrigió el "pie deforme".
- `arthur_elenco_propio.js`: cada personaje secundario tiene su propia cara (`FACE_LY`, `FACE_JO`, `FACE_MI`…) y su complexión (`bodySX`, `headScale`). Así se corrigió el "se ve igual que el anterior con otra ropa".
- `arthur_helpers.js`: `checkOK` (la lista final ✓), `struck` (un chip tachado), `bigX`, `glow`, `shadowE` (la sombra en el piso para que nada flote), `walkLegs` y `bob` (caminar).
- `arthur_shoot.sh`: renderiza stills a 2x y luego los baja a 1080×1920 con Lanczos.
- `link_script_text.txt` contra `link_vo_text_fonetico.txt`: el mismo guion, y al lado el texto que se le manda a la voz, con los nombres escritos como suenan (Hyrule → Jáirul, Mipha → Mifa, Rhoam → Roam).
