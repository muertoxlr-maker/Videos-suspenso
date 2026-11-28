from faster_whisper import WhisperModel
import json, soundfile as sf, sys
m=WhisperModel("medium",device="cpu",compute_type="int8")
audio,_=sf.read(sys.argv[1],dtype="float32")
segs,info=m.transcribe(audio,language="es",word_timestamps=True,beam_size=5,initial_prompt="León, Resident Evil, Raccoon City, Umbrella, Claire Redfield, Ada Wong, FBI, Sherry, William Birkin, Ashley, Luis, Krauser, Benford, España.")
W=[]
for s in segs:
    for w in s.words: W.append({"w":w.word.strip(),"s":round(w.start,3),"e":round(w.end,3)})
json.dump(W,open(sys.argv[2],"w"),ensure_ascii=False,indent=0)
print(len(W)); print(" ".join(x["w"] for x in W))
