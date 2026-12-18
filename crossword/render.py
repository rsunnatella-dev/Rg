import json
d=json.load(open('cw.json'))
cells={(r,c):ch for r,c,ch in d['cells']};nums={(r,c):v for r,c,v in d['nums']}
def grid(ans):
    h=f'<div class="g" style="grid-template-columns:repeat({d["w"]},31px);grid-template-rows:repeat({d["h"]},31px)">'
    for r in range(d['h']):
        for c in range(d['w']):
            if (r,c) in cells:
                n=nums.get((r,c),'')
                h+=f'<div class="c"><i>{n}</i><b>{cells[(r,c)] if ans else ""}</b></div>'
            else: h+='<div></div>'
    return h+'</div>'
def clues():
    f=lambda L:''.join(f'<li><b>{n}.</b> {t}</li>' for n,t,w in L)
    return f'<div class="cl"><div><h3>По горизонтали</h3><ul>{f(d["across"])}</ul></div><div><h3>По вертикали</h3><ul>{f(d["down"])}</ul></div></div>'
css='''@page{size:A4;margin:14mm}body{font-family:Calibri,Arial,sans-serif;color:#14202E}
h1{font-family:Cambria,serif;color:#24506B;text-align:center;margin:0 0 4px;font-size:22px}
p.s{text-align:center;margin:0 0 10px;color:#555;font-size:13px}
.g{display:grid;width:max-content;margin:0 auto}
.c{border:1.5px solid #14202E;margin:-0.75px;position:relative;background:#fff;box-sizing:border-box}
.c i{position:absolute;top:1px;left:2px;font-size:9px;font-style:normal;color:#24506B;font-weight:bold}
.c b{display:block;text-align:center;line-height:28px;font-size:17px;color:#24506B}
.cl{display:flex;gap:24px;margin-top:14px;font-size:13px}.cl>div{flex:1}h3{margin:0 0 4px;color:#24506B;font-size:15px}
ul{list-style:none;padding:0;margin:0}li{margin-bottom:4px;line-height:1.25}.pb{page-break-before:always}'''
html=f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>'
html+='<h1>Кроссворд: «Религия и мораль» (аль-Газали, «Тавба»)</h1><p class="s">Впишите ответы в клетки по номерам</p>'+grid(False)+clues()
html+='<div class="pb"><h1>Ответы</h1><p class="s">Кроссворд: «Религия и мораль» (аль-Газали, «Тавба»)</p>'+grid(True)+'</div></body></html>'
open('cw.html','w').write(html)
