import random, json
W = {
"ТАВБА":"Арабское название книги 31 из «Ихья улум ад-дин»",
"ГАЗАЛИ":"Автор труда «Ихья улум ад-дин»",
"СЕРДЦЕ":"Оно, по Газали, подобно зеркалу, которое нужно очищать",
"МОРАЛЬ":"Нравственные нормы, выросшие из чистой души",
"РЕЛИГИЯ":"Она даёт человеку цель и меру добра и зла",
"ПОКАЯНИЕ":"Русский перевод слова «тавба»",
"ПРОЩЕНИЕ":"Его просят у человека, которого обидели",
"СОВЕСТЬ":"Внутренний голос, подсказывающий, что хорошо и что плохо",
"НАДЕЖДА":"Раджа: то, что не даёт впасть в отчаяние",
"ЗЕРКАЛО":"С ним Газали сравнивает сердце",
"ГРЕХ":"Проступок, от которого человек кается",
"МИЛОСТЬ":"Она шире любой вины человека",
"ИХЬЯ":"Первое слово названия главного труда Газали",
"БАГДАД":"Город, где Газали преподавал в Низамийе",
"РЕШИМОСТЬ":"Твёрдое намерение не повторять грех",
"ЗНАНИЕ":"Первая составляющая тавбы: понимание вреда греха",
"СОЖАЛЕНИЕ":"Скорбь сердца о содеянном",
"ДОБРОДЕТЕЛЬ":"Нравственное достоинство, привычка к добру",
"СТРАХ":"Хавф: не даёт успокоиться на греховном",
"ТУС":"Родной город аль-Газали в Хорасане",
"ОТЧАЯНИЕ":"Состояние, которое Газали считает недопустимым",
"ДЕЙСТВИЕ":"Третья составляющая тавбы: исправить содеянное",
}
words=list(W)
def fits(grid,w,r,c,d):
    dr,dc=(0,1) if d=='A' else (1,0)
    if (r-dr,c-dc) in grid or (r+dr*len(w),c+dc*len(w)) in grid: return False
    inter=0
    for i,ch in enumerate(w):
        p=(r+dr*i,c+dc*i)
        if p in grid:
            if grid[p]!=ch: return False
            inter+=1
        else:
            # neighbours perpendicular must be empty
            for q in ((p[0]+dc,p[1]+dr),(p[0]-dc,p[1]-dr)):
                if q in grid: return False
    return inter>0 or None
def build(seed):
    rnd=random.Random(seed)
    order=sorted(words,key=lambda x:-len(x)+rnd.random()*3)
    grid={};placed=[]
    w=order[0];[grid.__setitem__((0,i),ch) for i,ch in enumerate(w)];placed.append((w,0,0,'A'))
    for w in order[1:]:
        cands=[]
        for (pr,pc),ch in list(grid.items()):
            for i,x in enumerate(w):
                if x!=ch: continue
                for d in 'AD':
                    r,c=(pr,pc-i) if d=='A' else (pr-i,pc)
                    if fits(grid,w,r,c,d):
                        cands.append((r,c,d))
        # require that the word is not collinear overlapping existing same-dir word: handled by neighbour rule
        ok=[]
        for (r,c,d) in cands:
            dr,dc=(0,1) if d=='A' else (1,0)
            pts=list(grid)+[(r,c),(r+dr*(len(w)-1),c+dc*(len(w)-1))]
            if max(x for x,y in pts)-min(x for x,y in pts)<15 and max(y for x,y in pts)-min(y for x,y in pts)<15: ok.append((r,c,d))
        cands=ok
        if cands:
            r,c,d=rnd.choice(cands)
            dr,dc=(0,1) if d=='A' else (1,0)
            for i,x in enumerate(w): grid[(r+dr*i,c+dc*i)]=x
            placed.append((w,r,c,d))
    return grid,placed
best=None
for s in range(30000):
    g,p=build(s)
    rs=[r for r,c in g];cs=[c for r,c in g]
    h=max(rs)-min(rs)+1;wd=max(cs)-min(cs)+1
    score=len(p)*3-max(h,wd)*2-abs(h-wd)
    if len(p)>=15 and (best is None or score>best[0]): best=(score,g,p,h,wd)
score,g,p,h,wd=best
mr=min(r for r,c in g);mc=min(c for r,c in g)
p=[(w,r-mr,c-mc,d) for w,r,c,d in p]
g={(r-mr,c-mc):ch for (r,c),ch in g.items()}
# numbering
starts={}
for w,r,c,d in p: starts.setdefault((r,c),[]).append((w,d))
nums={};n=0
for r in range(h):
    for c in range(wd):
        if (r,c) in starts: n+=1;nums[(r,c)]=n
ac=sorted([(nums[(r,c)],w) for w,r,c,d in p if d=='A']);dn=sorted([(nums[(r,c)],w) for w,r,c,d in p if d=='D'])
print(len(p),h,wd,len(ac),len(dn))
json.dump({"h":h,"w":wd,"cells":[[r,c,ch] for (r,c),ch in g.items()],"nums":[[r,c,v] for (r,c),v in nums.items()],
 "across":[[n,W[w],w] for n,w in ac],"down":[[n,W[w],w] for n,w in dn]},open("cw.json","w"),ensure_ascii=False)
