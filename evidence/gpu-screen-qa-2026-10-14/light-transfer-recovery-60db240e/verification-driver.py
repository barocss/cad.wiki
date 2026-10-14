import pathlib,json,hashlib,copy
import numpy as np
from PIL import Image
E=pathlib.Path('/tmp/barocss-gpu-tester-wiki-20261013/evidence/gpu-screen-qa-2026-10-14/light-transfer-recovery-60db240e')
def doc(n):return json.loads((E/(n+'.light-scene.json')).read_text(),parse_int=lambda s:'-0' if s=='-0' else int(s))
def material(n):return json.loads((E/(n+'.material.json')).read_text())
def snap(n):return json.loads((E/(n+'.json')).read_text())
def button(n,label):return next(x for x in snap(n)['buttons'] if x['name']==label)
def field(n,label):return next(x for x in snap(n)['fields'] if x['label']==label)
def imageDiff(a,b):
 x=np.array(Image.open(E/(a+'-gpu.png')));y=np.array(Image.open(E/(b+'-gpu.png')));assert x.shape==y.shape
 m=np.any(x!=y,axis=2);ys,xs=np.where(m)
 return {'changedPixels':int(m.sum()),'bounds':None if not m.any() else [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],'size':[x.shape[1],x.shape[0]]}
result={'status':'PASS','cases':{}}
for k in ['directional','point']:
 b=doc(k+'-baseline');a=b['surfaceMaterials'][0]['material'];donor=b['surfaceMaterials'][1]['material']
 assert b['revision']==0 and a['revision']==0
 assert material(k+'-b')==donor
 assert material(k+'-a-export-while-draft')==a
 assert (E/(k+'-baseline.light-scene.json')).read_bytes()==(E/(k+'-staged-accepted.light-scene.json')).read_bytes()
 assert field(k+'-staged','Uniform amount')['value']=='0.75'
 assert button(k+'-staged','Import material…')['disabled']
 assert not button(k+'-staged','Export accepted material')['disabled']
 expected=copy.deepcopy(b);expected['revision']=1;expected['lights']['revision']=1;expected['surfaceMaterials'][0]['material'].update(shaderSource=donor['shaderSource'],uniforms=donor['uniforms'],revision=1)
 assert doc(k+'-applied')==expected
 assert material(k+'-a-applied')==expected['surfaceMaterials'][0]['material']
 assert 'Unsaved scene' in snap(k+'-export-keeps-unsaved')['text']
 undo=copy.deepcopy(b);undo['revision']=2;undo['lights']['revision']=2;assert doc(k+'-undo')==undo
 redo=copy.deepcopy(expected);redo['revision']=3;redo['lights']['revision']=3;assert doc(k+'-redo')==redo
 for step in ['noop','lost-save','recovered']:
  assert doc(k+'-'+step)==redo
  assert (E/(k+'-'+step+'.light-scene.json')).read_bytes()==(E/(k+'-redo.light-scene.json')).read_bytes()
 assert material(k+'-recovered-a')==redo['surfaceMaterials'][0]['material']
 assert 'same material source and overrides' in snap(k+'-noop')['text']
 for step in ['lost','lost-save-not-acknowledged','remount-canceled']:
  n=k+'-'+step
  assert 'WebGPU · lost' in snap(n)['text']
  assert field(n,'Uniform amount')['value']=='0.2000'
  for control in ['Apply','Discard','Open','Undo','Redo','Import material…','Export accepted material']: assert button(n,control)['disabled'],(n,control)
  assert not button(n,'Save accepted')['disabled']
 assert 'saved marker could not be acknowledged. PRESENTATION_REFUSED' in snap(k+'-lost-save-not-acknowledged')['text']
 assert field(k+'-recovered','Uniform amount')['value']=='0.75'
 assert all(button(k+'-recovered',label)['disabled'] for label in ['Undo','Redo'])
 assert 'WebGPU · ready' in snap(k+'-recovered')['text']
 before=snap(k+'-loss-pending-draft')['devices'];lost=snap(k+'-lost')['devices'];recovery=json.loads((E/(k+'-recovery-observer.json')).read_text());testId=recovery['injected']['id']
 assert len(before)==len(lost) # no auto device replacement
 assert lost[testId]['lost']['reason']=='destroyed'
 assert len(recovery['records'])==len(lost)+1
 assert recovery['records'][-1]['lost'] is None
 assert recovery['records'][testId]['destroyCalls']==2 # explicit tester destroy then runtime terminal cleanup
 assert recovery['dialogs']==['Remount will leave unsaved changes and drafts. Continue?','Restart from retained authorship and clear Undo/Redo history?']
 pairs=[(k+'-a-before',k+'-staged'),(k+'-a-before',k+'-applied'),(k+'-a-before',k+'-undo'),(k+'-applied',k+'-redo'),(k+'-redo',k+'-noop'),(k+'-redo',k+'-loss-pending-draft'),(k+'-redo',k+'-recovered')]
 pixels={x+' -> '+y:imageDiff(x,y) for x,y in pairs}
 for x,y in pairs:
  d=pixels[x+' -> '+y]
  if y==k+'-applied': assert d['changedPixels']==19695 and d['bounds']==[254,251,456,360]
  else: assert d['changedPixels']==0,(x,y)
 freshOriginal=k+'-after-recovery-edit' if k=='point' else k+'-recovered'
 assert (E/(freshOriginal+'.light-scene.json')).read_bytes()==(E/(k+'-fresh-resaved.light-scene.json')).read_bytes()
 expectedFresh=copy.deepcopy(redo)
 if k=='point':expectedFresh['revision']=4;expectedFresh['lights']['revision']=4;expectedFresh['surfaceMaterials'][0]['material'].update(uniforms={'amount':0.6},revision=2);assert doc(freshOriginal)==expectedFresh
 assert material(k+'-fresh-a')==expectedFresh['surfaceMaterials'][0]['material']
 pixels[freshOriginal+' -> '+k+'-fresh-open']=imageDiff(freshOriginal,k+'-fresh-open');assert pixels[freshOriginal+' -> '+k+'-fresh-open']['changedPixels']==0
 reedit=copy.deepcopy(redo);reedit['revision']=4;reedit['lights']['revision']=4;reedit['surfaceMaterials'][0]['material'].update(uniforms={'amount':0.6},revision=2)
 reeditName=k+'-after-recovery-edit' if k=='point' else k+'-fresh-edit'
 assert doc(reeditName)==reedit
 result['cases'][k]={'status':'PASS','outerRevisions':[0,1,2,3,4],'materialRevisions':[0,1,0,1,2],'donorDocumentId':donor['documentId'],'destinationDocumentId':a['documentId'],'deviceLoss':recovery,'pixels':pixels,'reopenedFile':freshOriginal+'.light-scene.json','reeditFile':reeditName+'.light-scene.json'}
result['files']={p.name:{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in E.iterdir() if p.name.endswith(('light-scene.json','material.json'))}
(E/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
(E/'pixel-comparison.json').write_text(json.dumps({k:v['pixels'] for k,v in result['cases'].items()},indent=2)+'\n')
print(json.dumps({'status':result['status'],'cases':{k:{'pixels':v['pixels'],'reopenedFile':v['reopenedFile']} for k,v in result['cases'].items()},'files':result['files']},indent=2))
