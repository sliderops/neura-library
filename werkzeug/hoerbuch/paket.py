import json,glob,os,shutil,sys
src,slug=sys.argv[1:3];R='.';z=f'{R}/hoerbuch/{slug}';os.makedirs(z,exist_ok=True)
kap=[json.load(open(f)) for f in sorted(glob.glob(src+'/[0-9]*.json')) if os.path.exists(f[:-5]+'.mp3')]
for k in kap: shutil.copy(f'{src}/'+k['f'],z)
s=open(R+'/katalog.json').read();d=json.loads(s);e=[x for x in d if x['datei']==slug][0];e['hoerbuch']=round(sum(k['d'] for k in kap)/60)
json.dump({'stimme':'künstlich erzeugte Stimme (Supertonic 3, F5)','min':e['hoerbuch'],'cover':e.get('cover','cover/'+slug+'.jpg'),'kap':kap},open(z+'/info.json','w'),ensure_ascii=False)
ind=1 if s.startswith('[\n {') else 2 if s.startswith('[\n  {') else None
n=json.dumps(d,ensure_ascii=False,indent=ind) if ind else json.dumps(d,ensure_ascii=False,separators=(',',':') if '","' in s[:300] else None)
open(R+'/katalog.json','w').write(n+('\n' if s.endswith('\n') else ''));print(len(kap),e)
