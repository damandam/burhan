# Generates the 8 "Proving God" diagrams as SVG into the repo's shots/ folder.
import html, os
OUT='/Users/noelabedin/Documents/burhan/shots'
BG='#111015'; PANEL='#1c1a23'; LINE='#4a4458'; GOLD='#d4a84b'; CREAM='#ece2c8'; MUTED='#a79f8a'; RED='#d97a62'; GREEN='#86b98f'; BLUE='#8fa8d9'
SERIF="Georgia, 'Times New Roman', serif"; SANS="Helvetica, Arial, sans-serif"
def esc(s): return html.escape(s, quote=False)
class D:
    def __init__(s,w,h,title,sub=None):
        s.w,s.h=w,h; s.parts=[]
        s.parts.append(f'<rect width="{w}" height="{h}" fill="{BG}"/>')
        s.text(w/2,46,title,30,GOLD,SERIF,anchor='middle')
        if sub: s.text(w/2,76,sub,17,MUTED,SANS,anchor='middle')
    def text(s,x,y,t,size=18,fill=CREAM,font=SANS,anchor='start',weight='normal',italic=False):
        st=' font-style="italic"' if italic else ''
        s.parts.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{weight}"{st}>{esc(t)}</text>')
    def lines(s,x,y,ls,size=18,fill=CREAM,font=SANS,anchor='middle',lh=None,weight='normal'):
        lh=lh or size*1.3
        for i,l in enumerate(ls): s.text(x,y+i*lh,l,size,fill,font,anchor,weight)
    def box(s,x,y,w,h,ls,stroke=LINE,fill=PANEL,size=18,tcol=CREAM,r=12,font=SANS,weight='normal',dash=None):
        d=f' stroke-dasharray="{dash}"' if dash else ''
        s.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"{d}/>')
        lh=size*1.3; y0=y+h/2-(len(ls)-1)*lh/2+size*0.35
        s.lines(x+w/2,y0,ls,size,tcol,font,'middle',lh,weight)
    def arrow(s,x1,y1,x2,y2,col=GOLD,label=None,lcol=None,lsize=15,dash=None,curve=None):
        mid=f'm{x1}{y1}{x2}{y2}{col}'.replace('.','').replace('#','').replace('-','')
        s.parts.append(f'<defs><marker id="a{mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker></defs>')
        d=f' stroke-dasharray="{dash}"' if dash else ''
        if curve:
            cx,cy=curve; s.parts.append(f'<path d="M{x1},{y1} Q{cx},{cy} {x2},{y2}" fill="none" stroke="{col}" stroke-width="2.5"{d} marker-end="url(#a{mid})"/>')
            lx,ly=(x1+2*cx+x2)/4,(y1+2*cy+y2)/4
        else:
            s.parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="2.5"{d} marker-end="url(#a{mid})"/>')
            lx,ly=(x1+x2)/2,(y1+y2)/2
        if label: s.text(lx+8,ly-6,label,lsize,lcol or col,SANS)
    def circle(s,x,y,r,fill=PANEL,stroke=LINE,label=None,size=15,tcol=CREAM,dash=None):
        d=f' stroke-dasharray="{dash}"' if dash else ''
        s.parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"{d}/>')
        if label: s.text(x,y+size*0.35,label,size,tcol,SANS,'middle')
    def raw(s,x): s.parts.append(x)
    def save(s,name):
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}">'+''.join(s.parts)+'</svg>'
        open(os.path.join(OUT,name),'w').write(svg); print(name,len(svg))

# 1 · The proof as a flowchart
d=D(800,1040,"Ibn Sīnā's Proof of the Truthful","Burhān al-Ṣiddīqīn as a flowchart")
d.box(250,110,300,64,["There is existence"],GOLD,size=21,weight='bold')
d.text(400,196,"even doubt is something",15,MUTED,SANS,'middle',italic=True)
d.arrow(400,206,400,240)
d.box(220,244,360,70,["Is this existing thing","contingent or necessary?"],LINE,size=19)
d.arrow(300,314,170,372,GOLD)
d.text(180,336,"necessary",16,GREEN,SANS,"middle")
d.arrow(500,314,630,372,GOLD)
d.text(625,336,"contingent",16,RED,SANS,"middle")
d.box(40,376,260,96,["Goal reached:","a Necessary Being","exists ✓"],GREEN,size=18,tcol=CREAM)
d.box(500,376,260,96,["Put ALL contingent","things into one set","(finite or infinite)"],RED,size=17)
d.arrow(630,472,630,520)
d.box(470,524,320,80,["A set of dependents","is itself dependent"],RED,size=18)
d.text(630,624,"if the part is gone, the whole is gone",14,MUTED,SANS,'middle',italic=True)
d.arrow(630,634,630,672)
d.box(440,676,350,58,["Who gives the set its existence?"],GOLD,size=18)
d.arrow(500,734,150,800); d.arrow(615,734,420,800); d.arrow(730,734,690,800)
d.box(20,804,250,104,["A member of the set?","✗ it needs a","giver itself"],RED,size=16)
d.box(290,804,250,104,["Another contingent","thing outside?","✗ the set has them all"],RED,size=16)
d.box(560,804,230,104,["Something necessary","outside the set","✓"],GREEN,size=16)
d.arrow(675,908,520,970,GREEN)
d.box(250,968,300,58,["A Necessary Being exists"],GOLD,fill='#2a2416',size=20,tcol=GOLD,weight='bold')
d.save('pg-proof-flow.svg')

# 2 · The set of dependents
d=D(800,600,"Why the whole collection needs a giver","Every member “needs”; so does the set, however big")
d.raw(f'<ellipse cx="300" cy="330" rx="250" ry="200" fill="#16151c" stroke="{RED}" stroke-width="2.5" stroke-dasharray="8 6"/>')
d.text(300,118,"all contingent things (even infinitely many)",16,RED,SANS,'middle')
import math
pts=[(180,250),(300,220),(420,260),(160,360),(280,330),(400,360),(220,440),(340,450),(450,430)]
for i,(x,y) in enumerate(pts):
    d.circle(x,y,26,PANEL,LINE,"needs",13,MUTED)
for (a,b) in [(0,1),(1,2),(3,4),(4,5),(6,7),(7,8),(0,3),(2,5),(4,7)]:
    x1,y1=pts[a]; x2,y2=pts[b]; dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy)
    d.arrow(x1+dx/L*28,y1+dy/L*28,x2-dx/L*30,y2-dy/L*30,MUTED)
d.text(300,560,"…and so on, forever: still only receivers of existence",15,MUTED,SANS,'middle',italic=True)
d.arrow(552,330,618,330,GOLD,None)
d.box(622,250,160,160,["al-Ghanī","the Self-","Sufficient"],GOLD,fill='#2a2416',size=19,tcol=GOLD,weight='bold')
d.lines(700,450,["“You are the needy (al-fuqarāʾ)","before Allah, and Allah is","the Self-Sufficient” (35:15)"],14,MUTED,SANS,'middle')
d.save('pg-set-of-dependents.svg')

# 3 · Train without an engine
d=D(800,470,"Infinity doesn't help","An endless train of carriages with no engine never moves")
y=140
for i in range(5):
    x=40+i*140; d.box(x,y,120,60,["carriage"],LINE,size=16,tcol=MUTED)
    d.circle(x+28,y+70,10,BG,LINE); d.circle(x+92,y+70,10,BG,LINE)
    if i<4: d.arrow(x+120,y+30,x+140,y+30,MUTED)
d.text(745,y+40,"… ∞",26,MUTED,SANS)
d.text(400,y+112,"each one only RECEIVES motion → nothing moves",17,RED,SANS,'middle')
y=300
d.box(40,y,120,60,["ENGINE"],GOLD,fill='#2a2416',size=17,tcol=GOLD,weight='bold')
d.circle(68,y+70,10,BG,GOLD); d.circle(132,y+70,10,BG,GOLD)
for i in range(1,5):
    x=40+i*140; d.arrow(x-20,y+30,x,y+30,GOLD); d.box(x,y,120,60,["carriage"],LINE,size=16,tcol=MUTED)
    d.circle(x+28,y+70,10,BG,LINE); d.circle(x+92,y+70,10,BG,LINE)
d.text(400,y+112,"one source that GIVES motion → the whole train moves",17,GREEN,SANS,'middle')
d.text(400,452,"Receivers of existence, however many, need a Giver of existence.",16,CREAM,SERIF,'middle',italic=True)
d.save('pg-train.svg')

# 4 · Infinity: adding vs removing
d=D(800,640,"Can an actual infinite exist?","Two ways Muslim philosophers tested it")
d.box(20,100,370,410,[],LINE)
d.text(205,138,"al-Ghazālī: ADDING",21,GOLD,SERIF,'middle',weight='bold')
d.box(50,170,310,64,["∞ past events"],LINE,size=19)
d.text(205,262,"+ 1 more (today)",18,RED,SANS,'middle')
d.arrow(205,272,205,300,RED)
d.box(50,304,310,64,["∞ + 1 = ?"],RED,size=21)
d.lines(205,398,["adding to the infinite =","“exhausting the inexhaustible”","(Hilbert's hotel; odd and even","planetary turns)"],15,MUTED,SANS,'middle')
d.box(410,100,370,410,[],LINE)
d.text(595,138,"Ibn Sīnā: REMOVING",21,GOLD,SERIF,'middle',weight='bold')
d.box(440,170,310,54,["set A: 1, 2, 3, 4, … ∞"],LINE,size=17)
d.box(440,240,310,54,["set B: A minus one member"],LINE,size=17)
d.text(595,322,"both “infinite”?",17,RED,SANS,'middle')
d.text(595,348,"then the part equals the whole ✗",17,RED,SANS,'middle')
d.lines(595,394,["impossible only if the members","1) are ORDERED and","2) all EXIST AT ONCE","(e.g. an infinite multiverse now)"],15,MUTED,SANS,'middle')
d.box(20,530,760,90,["Ibn Rushd: past events no longer exist together, so nothing is","really added to an actual infinite. → The course argues from","DEPENDENCY instead: it works whether the past is finite or not."],LINE,size=15)
d.save('pg-infinity.svg')

# 5 · Two kinds of dependence
d=D(800,620,"Which kind of “depends on” proves God?","Only external neediness, and it never applies to Allah")
d.box(20,100,370,500,[],RED)
d.text(205,138,"External neediness ✓",21,RED,SERIF,'middle',weight='bold')
d.text(205,162,"iftiqār: propped up by a separable other",14,MUTED,SANS,'middle')
rows=[("charger","phone"),("builder","house"),("parents","child"),("parts","universe")]
for i,(a,b) in enumerate(rows):
    y=190+i*92; d.box(40,y,120,56,[a],LINE,size=16); d.arrow(160,y+28,222,y+28,RED,None); d.box(226,y,140,56,[b],LINE,size=16)
d.text(205,578,"this is what points to a Giver",15,RED,SANS,'middle',italic=True)
d.box(410,100,370,500,[],GREEN)
d.text(595,138,"Distinction only ✗",21,GREEN,SERIF,'middle',weight='bold')
d.text(595,162,"two aspects of one thing, nothing propping",14,MUTED,SANS,'middle')
rows=[("face","smile"),("set","its members"),("knife","its sharpness")]
for i,(a,b) in enumerate(rows):
    y=190+i*92; d.box(430,y,140,56,[a],LINE,size=16); d.text(595,y+36,"·",26,MUTED,SANS,'middle'); d.box(620,y,140,56,[b],LINE,size=16)
d.box(430,470,330,104,["Allah's essence & attributes:","distinct, real, never removable,","none props up another (42:11)"],GOLD,fill='#2a2416',size=15,tcol=GOLD)
d.save('pg-dependence-kinds.svg')

# 6 · Objection decision tree
d=D(800,1000,"If the atheist says … answer …","The main objections to the argument from dependency")
rows=[("“Causation isn't real” (Hume)","We argue from dependence, not causes"),
      ("“The chain is infinite”","Infinitely many receivers still only receive"),
      ("“Fallacy of composition” (Russell)","We add up lacks; lacks never add up to existence"),
      ("“The universe just is”","Special pleading: why exempt the universe?"),
      ("“Parts cause each other”","Mutual relations don't give existence"),
      ("“Then everything is necessary”","Allah creates by will: the world stays contingent"),
      ("“Who made God?”","Only the needy need a giver; He isn't needy"),
      ("“Attributes are parts”","Not removable or assembled parts"),
      ("“God knows infinite things”","Not a set of ordered, coexisting created things")]
for i,(q,a) in enumerate(rows):
    y=100+i*98
    d.box(20,y,350,76,[q],RED,size=16)
    d.arrow(372,y+38,428,y+38,GOLD)
    d.box(432,y,350,76,[a],GREEN,size=15)
d.save('pg-objection-tree.svg')

# 7 · Timeline (vertical, phone-friendly)
d=D(800,860,"Who answered whom","Muslim thinkers on the proof, 1037 → 1328")
people=[("1037","Ibn Sīnā","the proof; emanation; no attributes",RED),
        ("1111","al-Ghazālī","refutes him; will; infinity impossible",BLUE),
        ("1198","Ibn Rushd","answers al-Ghazālī; Aristotelian",BLUE),
        ("1210","Fakhr al-Dīn al-Rāzī","Ashʿarī; matter & form; oneness",BLUE),
        ("1274","Naṣīr al-Dīn al-Ṭūsī","Shīʿī follower of Ibn Sīnā",RED),
        ("1328","Ibn Taymiyya","refutes philosophers & mutakallimūn",GOLD)]
d.raw(f'<line x1="150" y1="120" x2="150" y2="820" stroke="{LINE}" stroke-width="4"/>')
for i,(yr,n,what,col) in enumerate(people):
    y=140+i*120
    d.circle(150,y+30,14,col,col)
    d.text(120,y+36,yr,20,MUTED,SANS,'end')
    d.box(190,y,420,64,[n],col,size=19,weight='bold')
    d.text(200,y+90,what,15,MUTED,SANS)
d.arrow(612,272,612,170,BLUE,"refutes",BLUE,14,None,(700,220))
d.arrow(612,392,612,290,BLUE,"answers",BLUE,14,None,(700,340))
d.arrow(612,752,612,170,GOLD,None,None,14,None,(780,460))
d.lines(735,470,["refutes","both sides"],14,GOLD,SANS,"middle")
d.save('pg-timeline.svg')

# 8 · Oneness
d=D(800,700,"Why there can't be two necessary beings","Ibn Sīnā's oneness argument (Peter Adamson's example)")
d.box(80,110,280,90,["Necessary Being 1"],GOLD,size=19)
d.box(440,110,280,90,["Necessary Being 2","+ a moustache"],GOLD,size=19)
d.text(400,160,"≠ ?",26,MUTED,SANS,'middle')
d.arrow(580,200,580,262)
d.box(380,266,400,90,["whatever makes NB2 different","could have been otherwise"],RED,size=17)
d.arrow(580,356,580,412)
d.box(380,416,400,76,["→ that feature is contingent","→ NB2 isn't purely necessary"],RED,size=17)
d.arrow(220,200,220,412)
d.box(20,416,330,76,["no difference at all","→ they are not two"],RED,size=17)
d.arrow(185,492,330,560,GOLD); d.arrow(580,492,470,560,GOLD)
d.box(250,564,300,64,["Only ONE Necessary Being"],GOLD,fill='#2a2416',size=20,tcol=GOLD,weight='bold')
d.text(400,668,"“Had there been gods in them other than Allah, both would have been ruined” (21:22)",15,MUTED,SANS,'middle',italic=True)
d.save('pg-oneness.svg')
