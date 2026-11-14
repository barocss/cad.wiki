import os,subprocess,json,pathlib,sys,base64
W=pathlib.Path('/tmp/barocss-gpu-tester-wiki-20261013')
E=W/'evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5'
env=os.environ.copy();env['PATH']='/Users/user/.nvm/versions/node/v22.22.0/bin:'+env['PATH']
SESSION='native-transfer-78e84'
def cli(*args):
 p=subprocess.run(['/Users/user/.codex/skills/playwright/scripts/playwright_cli.sh','-s='+SESSION]+list(args),cwd=W,env=env,text=True,capture_output=True,timeout=50)
 with (E/'cli-transcript.log').open('a') as f:f.write(p.stdout+p.stderr+'\n')
 if p.returncode or '### Error' in p.stdout:raise RuntimeError(p.stdout+p.stderr)
 return p.stdout
def action(code):return cli('run-code','async page => {'+code+'}')
def read(expression):
 out=cli('eval',expression)
 return json.loads(out.split('### Result\n',1)[1].split('\n### Ran',1)[0])
def capture(name):
 action('await page.screenshot({fullPage:true,path:'+json.dumps(str(E/(name+'-page.png')))+'}); await page.locator("canvas").screenshot({path:'+json.dumps(str(E/(name+'-canvas.png')))+'});')
 data=read('()=>({rawCanvas:document.querySelector("canvas").toDataURL(),inspection:JSON.parse(document.querySelector("[data-testid=material-preview-state]").textContent),mount:document.querySelector("canvas").dataset.mountId,fields:[...document.querySelectorAll("input,textarea")].map(e=>({label:e.getAttribute("aria-label"),value:e.value,disabled:e.disabled,readOnly:e.readOnly})),buttons:[...document.querySelectorAll("button")].map(e=>({name:e.getAttribute("aria-label")||e.textContent,testid:e.dataset.testid,disabled:e.disabled})),text:document.body.innerText,previewStatus:document.querySelector("[data-testid=native-material-preview-status]")?.textContent})')
 (E/(name+'-gpu.png')).write_bytes(base64.b64decode(data.pop('rawCanvas').split(',',1)[1]))
 (E/(name+'.json')).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 n=data['inspection']['nativeScene'];v=next(x for x in data['fields'] if x['label']=='Uniform amount')
 print(name,{'accepted':n['accepted']['revision'],'dirty':n['dirty'],'preview':n['materialPreview'],'raw':v['value'],'status':data['previewStatus']},flush=True)
 return data
def save(name):
 action('const wait=page.waitForEvent("download");await page.getByRole("button",{name:"Save",exact:true}).click();const d=await wait;await d.saveAs('+json.dumps(str(E/(name+'.native-scene.json')))+');')
