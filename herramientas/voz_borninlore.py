"""Voz de un video «¿Y si nacieras como…?»: texto → ElevenLabs (una sola vez) → pausas apretadas → tiempos por palabra.

Uso:  python3 herramientas/voz_borninlore.py borninlore/<slug> [--generar]

Lee:
  <carpeta>/guion.md            la narración va después del título «## Narración completa»
  <carpeta>/audio/fonetica.txt  una línea por nombre: Original=Como suena   (ej. Sub-Zero=Sabsírou)
                                 Cada reemplazo debe tener EL MISMO número de palabras (si no, los subtítulos se corren).
Escribe en <carpeta>/audio/:
  script_text.txt (texto real, para subtítulos) · vo_text.txt (fonético, para la voz)
  vo_raw.mp3 (solo con --generar y si no existe: la voz se paga UNA vez) · vo48.wav · vo_tight48.wav · vo_tight16.wav
  words.json (Whisper) · words_final.json (palabras REALES del guion con sus tiempos: lo usan shots.js, mix.py y make_ass.py)
Voz: «PARA VIDIOS 2» (8q8DJ4QwjjobVYL3zvdZ), modelo eleven_v3 (pedido del usuario). La llave la pone el proxy (xi-api-key).
"""
import base64
import json
import subprocess
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
K = RAIZ / "borninlore" / "proyecto_kratos"
C = (RAIZ / sys.argv[1]).resolve() if not Path(sys.argv[1]).is_absolute() else Path(sys.argv[1])
AU = C / "audio"; AU.mkdir(exist_ok=True)
VOZ, MODELO = "8q8DJ4QwjjobVYL3zvdZ", "eleven_v3"

guion = (C / "guion.md").read_text()
texto = guion.split("## Narración completa", 1)[1].split("\n## ", 1)[0].strip() + "\n"
(AU / "script_text.txt").write_text(texto)
pares = []
fon = AU / "fonetica.txt"
if fon.exists():
    for ln in fon.read_text().splitlines():
        if "=" in ln and not ln.strip().startswith("#"):
            a, b = ln.split("=", 1); pares.append((a.strip(), b.strip()))
pares.sort(key=lambda p: -len(p[0]))  # primero los nombres largos («Hanzo Hasashi» antes que «Hanzo»)
vo = texto
for a, b in pares:
    if len(a.split()) != len(b.split()):
        sys.exit(f"«{a}» y «{b}» no tienen el mismo número de palabras")
    vo = vo.replace(a, b)
(AU / "vo_text.txt").write_text(vo)
n1, n2 = len(texto.split()), len(vo.split())
print(f"palabras: guion {n1} · voz {n2} · caracteres {len(vo)}")
if n1 != n2:
    sys.exit("el texto de la voz no tiene las mismas palabras que el guion")

raw = AU / "vo_raw.mp3"
if not raw.exists():
    if "--generar" not in sys.argv:
        sys.exit("falta vo_raw.mp3: revisa el texto y vuelve a correr con --generar (cuesta créditos, una sola vez)")
    body = json.dumps({"text": vo.strip(), "model_id": MODELO}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOZ}/with-timestamps?output_format=mp3_44100_192",
                                 data=body, headers={"xi-api-key": "dummy", "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=900))
    raw.write_bytes(base64.b64decode(d["audio_base64"]))
    print("voz generada")

run = lambda *a: subprocess.run(a, check=True)
run("ffmpeg", "-v", "error", "-y", "-i", str(raw), "-ar", "48000", "-ac", "2", str(AU / "vo48.wav"))
run("python3", str(K / "herramientas/tighten.py"), str(AU / "vo48.wav"), str(AU / "vo_tight48.wav"))
run("ffmpeg", "-v", "error", "-y", "-i", str(AU / "vo_tight48.wav"), "-ar", "16000", "-ac", "1", str(AU / "vo_tight16.wav"))
nombres = ", ".join(a for a, _ in pares) or "videojuego"
al = (K / "audio/align.py").read_text().replace('"large-v3"', '"medium"')
al = al.split('initial_prompt="')[0] + 'initial_prompt="' + nombres.replace('"', "") + '"' + al.split('initial_prompt="', 1)[1].split('"', 1)[1]
(AU / "align.py").write_text(al)
subprocess.run(["python3", str(AU / "align.py"), str(AU / "vo_tight16.wav"), str(AU / "words.json")], check=True, stdout=subprocess.DEVNULL)
out = subprocess.run(["python3", str(K / "herramientas/map_words.py"), str(AU / "vo_text.txt"), str(AU / "words.json")], check=True, capture_output=True, text=True).stdout
W = json.loads(out)
S = texto.split()
for w, s in zip(W, S):
    w["w"] = s
json.dump(W, open(AU / "words_final.json", "w"), ensure_ascii=False, indent=0)
dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(AU / "vo_tight48.wav")], capture_output=True, text=True).stdout.strip()
print(f"duración de la voz apretada: {dur} s  → pon DUR = {float(dur) + 0.8:.1f} en anim/shots.js, mix.py y render_todo.sh")
prev, linea = "", ""
for w in W:
    if not prev or prev.endswith((".", "?", "…", ":", "».")):
        print(linea); linea = f"{w['s']:7.2f} "
    linea += w["w"] + " "; prev = w["w"]
print(linea)
