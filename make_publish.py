# Membuat satu file HTML mandiri untuk publish (CSS/JS/gambar ditanam). Jalankan: python3 make_publish.py
import re,base64,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
order=open('order.txt').read().split()
def du(p,m): return "data:%s;base64,%s"%(m,base64.b64encode(open(p,'rb').read()).decode())
js='\n'.join([open('js/supabase-config.js',encoding='utf-8').read()]+[open('js/'+f[:-4]+'.js',encoding='utf-8').read() for f in order]).replace('"use strict";\n','')
js=re.sub(r"assets/img/[a-z0-9\-]+\.jpg",lambda m:du(m.group(0),'image/jpeg'),js)
css=open('css/style.css',encoding='utf-8').read()
css=re.sub(r"url\(\.\./(assets/img/[a-z\-]+\.svg)\)",lambda m:"url(%s)"%du(m.group(1),'image/svg+xml'),css)
init=open('js/theme-init.js',encoding='utf-8').read()
html=f'''<!doctype html>
<html lang="id" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>Web Kelas V3 — Portal Kelas</title>
<script>
{init}</script>
<script src="https://cdn.tailwindcss.com/3.4.17"></script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
{css}</style>
</head>
<body class="bg-black text-white antialiased selection:bg-fuchsia-500/30 selection:text-white">
<div id="root"></div>
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script>
{js}
</script>
</body>
</html>
'''
open('/mnt/user-data/outputs/web_kelas_v3_publish.html','w',encoding='utf-8').write(html)
print('bundle',len(html),'bytes')
