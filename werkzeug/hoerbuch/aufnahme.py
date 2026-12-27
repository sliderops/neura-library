import json,re,time,sys,os,numpy as np,subprocess,soundfile as sf
from supertonic import TTS
import difflib
from faster_whisper import WhisperModel
W=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=os.cpu_count())
def norm(x): return re.findall(r'\w+',x.lower())
def pcm(a,r,af,out):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-af',af,'-f','f32le','-ar',str(out),'-'],input=a.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32)
def check(p,a):
    hy=norm(' '.join(x.text for x in W.transcribe(a,language='de',beam_size=1,condition_on_previous_text=False)[0]));rf=norm(p);bad=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,rf,hy,autojunk=False).get_opcodes():
        if tag in('insert','replace') and (j2-j1)>(i2-i1):
            ex=hy[j1:j2];near=hy[max(0,j1-len(ex)-2):j1]+hy[j2:j2+len(ex)+2]
            if any(w in near or w[:3]==n[:3] for w in ex for n in near): bad.append(' '.join(hy[max(0,j1-3):j2+1]))
    return bad
slug,out,skip=sys.argv[1],sys.argv[2],sys.argv[3].split('|')
b=json.load(open(f'buecher/{slug}.json'))
ab=json.load(open(sys.argv[4]));STEPS=int(os.environ.get('STEPS','12'));NOVEL=bool(os.environ.get('NOVEL'));ch=[(k,c) for k,c in enumerate(ab) if c[0] not in skip]
TEIL,TEILE=map(int,os.environ.get('SHARD','0/1').split('/'));os.makedirs(out,exist_ok=True)
t=TTS(auto_download=True);st=t.get_voice_style(voice_name='F5');sr=t.sample_rate
def clean(x):
    x=re.sub('[„“”»«*\u00ad\u200b-\u200f\u2060\ufeff]','',x); return re.sub(r'\s+',' ',x).strip()
def uml(s): 
    for a,c in zip('äöüÄÖÜß',['ae','oe','ue','Ae','Oe','Ue','ss']): s=s.replace(a,c)
    return re.sub('[^A-Za-z0-9]+','-',s).strip('-').lower()
for i,(k,c) in enumerate(ch,1):
    fn=f'{out}/{i:02d}-{uml(c[0])}.mp3'
    if os.path.exists(fn) or (i-1)%TEILE!=TEIL: continue
    t0=time.time();parts=[];marks=[0]
    def say(x,p):
        y=clean(x)
        best=None
        for v in range(4):
            while True:
                try: w,_=t.synthesize(y,voice_style=st,total_steps=STEPS,speed=1.0,lang='de',silence_duration=0.3);break
                except ValueError as e:
                    bad=re.findall(r"'(.)'",str(e))
                    if not bad: raise
                    for z in bad: y=y.replace(z,' ')
            w=pcm(np.asarray(w).squeeze(),sr,'atempo=0.8',sr)
            f=check(y,pcm(w,sr,'anull',16000))
            if best is None or len(f)<len(best[0]): best=(f,w)
            if not f: break
        if best[0]: print('  Rest-Verdacht:',best[0],flush=True)
        parts.append(best[1]);parts.append(np.zeros(int(sr*p)))
    if i==1: say(b['title']+'.',1.0)
    say((c[0].replace(' - ','. ') if NOVEL else f'Geschichte {i}. {c[0]}')+'.',1.3)
    for p in c[1]:
        marks.append(round(sum(map(len,parts))/sr,2))
        if re.search(r'\w',p): say(p,.7)
    parts.append(np.zeros(int(sr*1.5)))
    a=np.concatenate(parts);a=a/np.abs(a).max()*.85
    sf.write('tmp.wav',a,sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-ac','1','-ar','24000','-af','loudnorm=I=-18:TP=-2','-b:a','48k','-metadata',f'title={i}. {c[0]}','-metadata',f"album={b['title']}",'-metadata','artist=Danbu','-metadata',f'track={i}/{len(ch)}','-metadata','comment=Künstlich erzeugte Stimme','teil.mp3'],check=True)
    json.dump({'k':k,'f':os.path.basename(fn),'d':round(len(a)/sr,1),'p':marks},open(fn[:-4]+'.json','w'))
    os.rename('teil.mp3',fn)
    print(i,c[0],round(len(a)/sr),'s Ton,',round(time.time()-t0),'s Rechnen',flush=True)
print('ALLES FERTIG',flush=True)
