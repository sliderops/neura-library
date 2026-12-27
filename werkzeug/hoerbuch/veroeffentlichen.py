# Packt nur vollstaendig aufgenommene Buecher
import json,glob,os,subprocess
for slug in open('werkzeug/hoerbuch/auftrag.txt').read().split():
    kap=json.load(open(f'buecher/{slug}.json'))['chapters']
    soll=sum(c[0] not in ('Impressum','Inhalt') for c in kap);ist=len(glob.glob(f'out/{slug}/*.mp3'))
    print(slug,ist,'von',soll)
    if ist==soll: subprocess.run(['python3','werkzeug/hoerbuch/paket.py',f'out/{slug}',slug],check=True)
