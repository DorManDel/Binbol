import re,base64,pathlib,json
P=pathlib.Path(__file__).resolve().parent
def inline(name):
 s=(P/name).read_text()
 def css(m):return '<style data-source="'+m.group(1)+'">\n'+(P/m.group(1)).read_text()+'\n</style>'
 def js(m):return '<script data-source="'+m.group(1)+'">\n'+(P/m.group(1)).read_text().replace('</script>','<\\/script>')+'\n</script>'
 s=re.sub(r'<link rel="stylesheet" href="(assets/[^"]+)"\s*/?>',css,s)
 s=re.sub(r'<script src="(assets/[^"]+)"(?: defer)?\s*></script>',js,s)
 icon=P/'assets/favicon.svg'
 if icon.exists():s=s.replace('href="assets/favicon.svg"','href="data:image/svg+xml;base64,'+base64.b64encode(icon.read_bytes()).decode()+'"')
 return s
home=inline('index.html')
work=inline('workspace.html')
# Preserve route-home action in an iframe (no extra website request).
work=work.replace('</body>',"""<script>document.addEventListener('click',function(e){const a=e.target.closest('a[href="index.html"]');if(a){e.preventDefault();parent.postMessage({type:'binbol-preview-home'},'*')}})</script></body>""")
# original home already includes metadata and approved glyph artwork. Overlay only adds the Workspace as srcdoc.
encoded=base64.b64encode(work.encode('utf-8')).decode('ascii')
wrapper=r'''
<style id="bb-all-in-one-css">#bbAllOverlay{position:fixed;inset:0;z-index:9999;background:#030b10}#bbAllFrame{width:100%;height:100%;display:block;border:0;background:#030b10}</style>
<script>(function(){'use strict';const PACK=__PACK__;function unpack(){return new TextDecoder().decode(Uint8Array.from(atob(PACK),x=>x.charCodeAt(0)))}
function close(){const wasOpen=!!document.getElementById('bbAllOverlay');document.getElementById('bbAllOverlay')?.remove();document.body.style.overflow='';try{history.replaceState(null,'',location.pathname+'#home')}catch(e){}if(wasOpen)window.dispatchEvent(new Event('binbol:home-entry'));}
function open(route,guided){if(!['discover','lab','explorer','forge','research','dev'].includes(route))route='discover';close();const layer=document.createElement('div');layer.id='bbAllOverlay';const frame=document.createElement('iframe');frame.id='bbAllFrame';frame.title='BinBol interactive workspace';layer.append(frame);document.body.append(layer);document.body.style.overflow='hidden';frame.onload=()=>{try{frame.contentWindow.BinBolTemplate.route(route)}catch(e){console.warn('Preview routing error:',e)}};let html=unpack();if(guided){html=html.replace('<head>','<head><script>window.__BINBOL_GUIDED__=true<\/script>')}frame.srcdoc=html;try{history.replaceState(null,'','#'+route)}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="workspace.html"]');if(!a)return;e.preventDefault();const u=new URL(a.getAttribute('href'),'https://binbol.local/');open((u.hash||'#discover').slice(1),u.searchParams.has('guided'))});window.addEventListener('message',e=>{if(e.source===document.getElementById('bbAllFrame')?.contentWindow&&e.data?.type==='binbol-preview-home')close()});
const initial=(location.hash||'').slice(1);if(['discover','lab','explorer','forge','research'].includes(initial)){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>open(initial));else open(initial)}
})();</script>
'''.replace('__PACK__','[\n'+',\n'.join(json.dumps(encoded[i:i+4096]) for i in range(0,len(encoded),4096))+'\n].join(\"\")')
home=home.replace('</body>',wrapper+'</body>')
# Header accessible title - iframe script body contexts may still use non-working local dev link; staged project has it.
(P/'BinBol-All-in-One-v1.4.html').write_text(home)
print('standalone bytes',len(home),'source workspace bytes',len(work))
