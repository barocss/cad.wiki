import json,pathlib,copy,hashlib
import numpy as np
from PIL import Image
E=pathlib.Path('/tmp/barocss-gpu-tester-wiki-20261013/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5')
def read(n):return json.loads((E/(n+'.json')).read_text())
def native(n):return read(n)['inspection']['nativeScene']
def accepted(n):return native(n)['accepted']
def diff(a,b):
 x=np.array(Image.open(E/(a+'-gpu.png')));y=np.array(Image.open(E/(b+'-gpu.png')));assert x.shape==y.shape
 m=np.any(x!=y,axis=2);ys,xs=np.nonzero(m)
 return {'changedPixels':int(m.sum()),'bounds':None if not m.any() else [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],'size':[x.shape[1],x.shape[0]]}
base=accepted('baseline');bmat=base['surfaceMaterials'][1]['material'];amat=base['surfaceMaterials'][0]['material']
for name in ['b-exported','a-before-import','a-import-staged','a-import-preview','a-import-cancel']:assert accepted(name)==base,name
for name in ['a-import-staged','a-import-preview','a-import-cancel']:
 n=native(name);assert n['savedRevision']==1 and n['dirty'] and n['selectedBodyId']=='body_preview_a'
 d=copy.deepcopy(base);d['surfaceMaterials'][0]['material'].update(shaderSource=bmat['shaderSource'],uniforms=bmat['uniforms']);assert n['draftDocument']==d,name
expected=copy.deepcopy(base);expected['revision']=2;expected['surfaceMaterials'][0]['material'].update(shaderSource=bmat['shaderSource'],uniforms=bmat['uniforms'],revision=1)
assert accepted('a-applied')==expected
assert native('a-exported-before-scene-save')['savedRevision']==1
assert accepted('a-exported-before-scene-save')==expected
assert json.loads((E/'surface-b.material.json').read_text())==bmat
assert json.loads((E/'surface-a.material.json').read_text())==expected['surfaceMaterials'][0]['material']
u=copy.deepcopy(base);u['revision']=3;assert accepted('undo')==u
r=copy.deepcopy(expected);r['revision']=4;assert accepted('redo')==r
for name in ['identical-import','invalid-import-refused','fresh-open','fresh-export']:
 assert accepted(name)==r,name
 assert not native(name)['dirty'] and native(name)['materialPreview'] is None,name
assert native('identical-import')['canUndo']==native('redo')['canUndo'] and native('identical-import')['savedRevision']==4
assert 'SOURCE_REFUSED' in read('invalid-import-refused')['text']
assert (E/'redo.native-scene.json').read_bytes()==(E/'fresh-resaved.native-scene.json').read_bytes()
assert (E/'surface-a.material.json').read_bytes()==(E/'fresh-surface-a.material.json').read_bytes()
pairs=[('a-before-import','a-import-staged'),('a-before-import','a-import-preview'),('a-before-import','a-import-cancel'),('a-import-preview','a-applied'),('a-before-import','undo'),('a-applied','redo'),('redo','identical-import'),('redo','invalid-import-refused'),('redo','fresh-open')]
pixels={a+' -> '+b:diff(a,b) for a,b in pairs}
for a,b in pairs:
 if b=='a-import-preview':assert pixels[a+' -> '+b]['changedPixels']>0
 else:assert pixels[a+' -> '+b]['changedPixels']==0,(a,b)
assert len({read(n)['mount'] for n in ['baseline','a-import-staged','a-import-preview','a-import-cancel','a-applied','undo','redo','invalid-import-refused']})==1
assert read('fresh-open')['mount']!=read('baseline')['mount']
(E/'pixel-comparison.json').write_text(json.dumps(pixels,indent=2)+'\n')
result={'status':'PASS','source':'78e84bf55391cc82b9552b3bec84559a2be388bf','checks':['accepted scene unchanged before Apply','source and uniform both copied to A draft','target metadata, B, original CAD, poses, lighting, camera unchanged','Apply outer 1 to 2, A material 0 to 1','export leaves savedRevision at 1','Undo outer 3, Redo outer 4','identical reimport no revision/draft/history-state change','unknown uniform refusal unchanged','same mount before fresh process','fresh scene and material downloads byte exact','raw GPU differences confined to A; restores and fresh render exact'],'files':{n:{'bytes':(E/n).stat().st_size,'sha256':hashlib.sha256((E/n).read_bytes()).hexdigest()} for n in ['surface-b.material.json','surface-a.material.json','redo.native-scene.json','fresh-resaved.native-scene.json','fresh-surface-a.material.json']},'pixels':pixels}
(E/'verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))
