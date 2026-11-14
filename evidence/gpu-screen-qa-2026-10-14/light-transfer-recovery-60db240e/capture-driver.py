import os, subprocess, json, pathlib, sys
W=pathlib.Path('/tmp/barocss-gpu-tester-wiki-20261013')
E=W/'evidence/gpu-screen-qa-2026-10-14/light-transfer-recovery-60db240e'
env=os.environ.copy(); env['PATH']='/Users/user/.nvm/versions/node/v22.22.0/bin:'+env['PATH']
CLI=['/Users/user/.codex/skills/playwright/scripts/playwright_cli.sh','-s=light-transfer-60db']
def cli(*args):
    p=subprocess.run(CLI+list(args),cwd=W,env=env,text=True,capture_output=True,timeout=50)
    with (E/'cli-transcript.log').open('a') as f: f.write(p.stdout+p.stderr+'\n')
    if p.returncode or '### Error' in p.stdout: raise RuntimeError(p.stdout+p.stderr)
    return p.stdout
def action(code): return cli('run-code','async page => {'+code+'}')
def read(expression):
    s=cli('eval',expression)
    return json.loads(s.split('### Result\n',1)[1].split('\n### Ran',1)[0])
def capture(name):
    action('await page.screenshot({fullPage:true,path:'+json.dumps(str(E/(name+'-page.png')))+'}); await page.locator("canvas:visible").screenshot({path:'+json.dumps(str(E/(name+'-canvas.png')))+'});')
    data=read('()=>{const c=[...document.querySelectorAll("canvas")].find(c=>c.getClientRects().length);return {raw:c.toDataURL(),text:document.body.innerText,focus:{tag:document.activeElement.tagName,text:document.activeElement.textContent,aria:document.activeElement.getAttribute("aria-label")},fields:[...document.querySelectorAll("input,select")].map(e=>({label:e.getAttribute("aria-label"),value:e.value,checked:e.checked,disabled:e.disabled})),buttons:[...document.querySelectorAll("button")].map(e=>({name:e.getAttribute("aria-label")||e.textContent,disabled:e.disabled})),canvas:{width:c.width,height:c.height,rect:c.getBoundingClientRect().toJSON(),webgpu:!!c.getContext("webgpu")},devices:window.__qaGpu?.records};}')
    import base64
    (E/(name+'-gpu.png')).write_bytes(base64.b64decode(data.pop('raw').split(',',1)[1]))
    (E/(name+'.json')).write_text(json.dumps(data,indent=2)+'\n')
    print(name,data['text'].splitlines()[-5:],flush=True)
    return data
def save(name):
    action('const waiting=page.waitForEvent("download"); await page.getByRole("button",{name:"Save accepted",exact:true}).click(); const d=await waiting; await d.saveAs('+json.dumps(str(E/(name+'.light-scene.json')))+');')
def export(name):
    action('const w=page.waitForEvent("download");await page.getByRole("button",{name:"Export accepted material",exact:true}).click();const d=await w;await d.saveAs('+json.dumps(str(E/(name+'.material.json')))+');')
def select(body):
    action('await page.getByRole("button",{name:'+json.dumps('Edit body body_preview_'+body)+',exact:true}).click();await page.getByRole("button",{name:"Edit body Material",exact:true}).click();')
def uploadMaterial(path):
    action('await page.getByRole("button",{name:"Import material…",exact:true}).click();')
    return cli('upload',str(path))
def apply():
    action('await page.getByRole("button",{name:"Apply",exact:true}).click();await page.getByRole("button",{name:"Apply",exact:true}).waitFor({state:"visible"});await page.waitForFunction(()=>document.body.innerText.includes("Scene accepted.") && document.body.innerText.includes("WebGPU · ready"));')
