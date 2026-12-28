import math,random
random.seed(11);R=random.uniform
def g(x,y,a,s,b):return f'<g transform="translate({x:.0f} {y:.0f}) rotate({a:.0f}) scale({s:.2f})">{b}</g>'
def grad(i,*c):return f'<linearGradient id="{i}" x1="0" y1="1" x2=".35" y2="0">'+''.join(f'<stop offset="{n/(len(c)-1)}" stop-color="{v}"/>' for n,v in enumerate(c))+'</linearGradient>'
D='<defs>'+grad('w','#d9c58f','#fbf4e2','#fff')+grad('y','#77752a','#cdbb45','#f6e998')+grad('l','#0b241b','#24533b','#6d9560')+grad('m','#7d1838','#d4637f','#f7c3cc')+'<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="3" dy="7" stdDeviation="5" flood-opacity=".38"/></filter></defs>'
def petal(a,L,W,f,v='#b08f7a'):
    s=f'<path d="M0 0C{W} {-L*.15} {W*1.15} {-L*.8} {W*.2} {-L}Q0 {-L*.93} {-W*.25} {-L}C{-W*1.1} {-L*.75} {-W} {-L*.2} 0 0" fill="url(#{f})" filter="url(#s)"/>'
    s+=''.join(f'<path d="M0 -4Q{k*W*.45} {-L*.45} {k*W*.5} {-L*(.86-abs(k)*.15)}" fill="none" stroke="{v}" stroke-width=".8" opacity=".45"/>' for k in(-1,-.5,0,.5,1))
    s+=f'<path d="M0 0Q{W*.55} {-L*.2} 0 {-L*.5}Q{-W*.55} {-L*.2} 0 0" fill="#8a6a2a" opacity=".16"/><path d="M0 {-L*.12}Q{W*.12} {-L*.55} {W*.04} {-L*.9}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>'
    return g(0,0,a,1,s)
def stamen(c='#d9a62e'):return ''.join(f'<circle cx="{R(-7,7):.0f}" cy="{R(-7,7):.0f}" r="{R(2,4):.1f}" fill="{c}"/>' for _ in range(9))
melati=lambda:''.join(petal(i*45+R(-8,8),48,15,'w') for i in range(8))+''.join(petal(i*72+20,27,10,'w') for i in range(5))+stamen('#e5c556')
anggrek=lambda:''.join(petal(a,80,23,'w') for a in(0,138,222))+petal(76,84,55,'w')+petal(-76,84,55,'w')+petal(152,40,17,'m')+petal(208,40,17,'m')+petal(180,34,13,'y')+stamen()
def kpetal(a,L,f):return g(0,0,a,1,f'<path d="M-5 0C-24 {-L*.3} 16 {-L*.48} -6 {-L*.72}C-15 {-L*.88} 2 {-L*.96} 14 {-L}C10 {-L*.84} 24 {-L*.74} 17 {-L*.56}C6 {-L*.36} 30 {-L*.22} 7 0Z" fill="url(#{f})" filter="url(#s)"/><path d="M1 -6C-8 {-L*.3} 20 {-L*.47} 5 {-L*.7}Q-1 {-L*.85} 11 {-L*.96}" fill="none" stroke="#7d7422" stroke-width="1.3" opacity=".6"/>')
kenanga=lambda:''.join(kpetal(i*120+R(-12,12),R(118,132),'y') for i in range(3))+''.join(kpetal(i*120+60+R(-12,12),R(88,104),'y') for i in range(3))+stamen('#66521a')
def leaf():return '<path d="M0 0C85 -45 95 -175 6 -270C-105 -180 -85 -40 0 0" fill="url(#l)" filter="url(#s)"/><path d="M0 0C85 -45 95 -175 6 -270Q8 -130 0 0" fill="#06160f" opacity=".28"/><path d="M0 0Q8 -130 6 -255'+''.join(f'M4 {-y}q22 -10 {58-y/7:.0f} -46M4 {-y}q-24 -12 {-60+y/7:.0f} -44' for y in range(28,215,23))+'" fill="none" stroke="#b9cf9a" stroke-width="1.2" opacity=".55"/>'
def stem(d,w=5):return f'<path d="{d}" fill="none" stroke="#557047" stroke-width="{w}" stroke-linecap="round"/>'
def save(n,b,vb='0 0 400 400'):open(f'assets/flora/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{D}{b}</svg>')

spray=lambda side:stem(f'M0 0Q{side*25} -110 {side*5} -215',4)+''.join(g(side*13*math.sin(i/6*3.14),-28-i*33,(-1)**i*(56-i*4),.5-i*.03,leaf()) for i in range(6))+g(side*5,-212,side*4,.34,leaf())
save('foliage',''.join(g(200,330,a,R(.9,1.05),spray(1 if a>0 else -1)) for a in(-62,-20,24,66)),'-125 -20 655 475')
save('fern',''.join(g(200,390,a,1,stem(f'M0 0Q{a} -170 0 -340',3)+''.join(g(a*.9*math.sin(y/340*3.14),-y,d*58,1-y/390,petal(0,70,11,'l','#b9cf9a')) for y in range(24,340,22) for d in(-1,1))) for a in(-34,4,36)),'-55 0 520 440')
save('melati',''.join(g(200+R(-20,20),200,i*72,.45,leaf()) for i in range(5))+''.join(g(x,y,R(0,70),s,melati()) for x,y,s in[(140,150,1.1),(245,135,.8),(215,230,1.35),(120,255,.75),(290,235,.9),(180,85,.55)])+''.join(g(x,y,R(-60,60),.5,petal(0,46,17,'w')) for x,y in[(320,160),(95,190),(260,305)]))
save('anggrek',stem('M20 390C60 200 180 60 385 45')+''.join(g(x,y,R(-25,25),s,anggrek()) for x,y,s in[(115,235,1.05),(205,135,.9),(300,80,.68)])+g(375,48,30,.35,petal(0,60,40,'w'))+g(345,42,-20,.28,petal(0,60,40,'w')),'-12 0 420 400')
save('kenanga',g(200,220,-40,.55,leaf())+g(200,220,70,.6,leaf())+g(170,170,0,1.15,kenanga())+g(260,270,40,.85,kenanga()))
sp=''
for x,a in((150,-14),(215,4),(268,19)):
    b=stem('M0 0Q14 -190 0 -370')
    for i in range(3):b+=g((-1)**i*5,-366+i*16,(-1)**i*18,1,'<ellipse cx="0" cy="-9" rx="4.5" ry="11" fill="url(#w)"/>')
    for i in range(10):
        y=-140-i*21;d=(-1)**i;b+=g(0,y,d*(64-i*4),1-i*.04,'<path d="M0 0Q2 -18 0 -30" fill="none" stroke="#d9d0a8" stroke-width="7" stroke-linecap="round"/>'+g(0,-30,0,1,''.join(petal(k,30,10,'w') for k in(-70,-38,0,38,70))))
    sp+=g(x,400,a,1,b)
save('sedap',sp,'-25 -15 500 445')
bud=lambda:'<path d="M0 -20C11 -14 12 4 0 10C-12 4 -11 -14 0 -20" fill="url(#w)" filter="url(#s)"/><path d="M0 -20Q4 -6 0 10" fill="none" stroke="#c9b98a" stroke-width="1"/><path d="M-5 9Q0 3 5 9L0 15Z" fill="#557047"/>'
r='<path d="M50 0V330" stroke="#cdbd8c" stroke-width="2"/>'+''.join(g(50+d*9+R(-2,2),10+i*13,d*R(125,160),.95,bud()) for i in range(24) for d in(-1,1))+g(50,344,0,.6,kenanga())+''.join(g(50,362,a,.75,petal(0,46,12,'w')) for a in(155,180,205))
save('ronce',r,'-25 -10 150 450')
for n in('01','02','03','05','06','07','10'):
    open(f'assets/plates/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">{D}<rect width="600" height="800" fill="url(#l)"/>'+''.join(f'<path d="M{x} 0C{x+90} 250 {x-90} 550 {x+40} 800" stroke="#e9d9ac" stroke-width="22" fill="none" opacity=".05"/>' for x in range(0,650,85))+f'<text x="300" y="{250 if n=="01" else 410}" fill="#f4f0e8" font-family="Georgia" font-size="28" text-anchor="middle">Tempat foto {n}</text></svg>')
