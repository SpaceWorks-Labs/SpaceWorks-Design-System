"""Woku, the Space Works mascot, in 3D. Everything about him is built by this file; nothing is modelled by hand.
blender -b -P build.py -- <out.png> <size or WxH> <samples> <view> <face> <pose> [key=value ...]
views: hero front three side back icon right left. Keys tune one frame (see K below); blend= and glb= also save 3D files,
and anim=<loop> puts that loop's movement in them as keyframes.
render.py runs the whole set."""
import bpy, math, sys, os
from mathutils import Vector, Matrix, Euler
A=sys.argv[sys.argv.index('--')+1:]
OUT,SIZE,SAMP,VIEW,FACE,POSE=A[0],[int(x) for x in A[1].split('x')],int(A[2]),A[3],A[4],A[5]
HERE=os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else os.getcwd()
# one frame's offsets: helmet up / roll / sideways, head roll / height, squash, whole-body bob / shift / lean, iris x / z,
# blink, effect phase 0..1, walk phase 0..1 (-1 = standing), wave angle, grumpy scribble
K=dict(hat=0,hroll=0,hx=0,roll=0,head=0,sq=1,bob=0,dx=0,lean=0,ix=0,iz=0,blink=0,p=.5,walk=-1,wave=0,mark=0); SAVE={}
for q in A[6:]:
    k,v=q.split('=',1)
    if k in('blend','glb','anim'): SAVE[k]=v
    else: assert k in K,k; K[k]=float(v)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(n,h,rough=.5,sss=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True
    b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=lin(h); b.inputs['Roughness'].default_value=rough
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.12,.12,.12)
    if coat: b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    return m
SKIN=mat('skin','#F8DAAC',.55,.18); SKIN2=mat('inner ear','#D9A878',.6,.1); HAT=mat('hat','#9ACB3E',.38,0,.22)
CAPE=mat('cape','#0D554B',.85); BOOT=mat('boot','#0C4F47',.6); BLK=mat('eye','#050606',.45,0,.12); INKM=mat('line','#17100C',.55)
MOU=mat('mouth','#3A120C',.6); TNG=mat('tongue','#FF7447',.45); FANG=mat('fang','#FFFDF5',.3); STEEL=mat('steel','#A9B7BC',.35,0,.3)
GLINT=mat('glint','#FFE9D2',.3); DROOL=mat('drool','#A9D3F5',.08,0,.8); BLUSH=mat('blush','#F5B08E',.55); BOX=mat('box','#FF7447',.6); BOX2=mat('box side','#0F8F80',.6); DARK=mat('box inside','#0B2B28',.8)
IRIS=mat('iris','#FF5A1F',.4,0,.12)
_b=next(x for x in IRIS.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); _a=IRIS.node_tree.nodes.new('ShaderNodeVertexColor'); _a.layer_name='c'
IRIS.node_tree.links.new(_a.outputs[0],_b.inputs['Base Color']); IRIS.node_tree.links.new(_a.outputs[0],_b.inputs['Emission Color']); _b.inputs['Emission Strength'].default_value=.9

def obj(n,v,f,m,smooth=True):
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(n,me); S.collection.objects.link(o)
    me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
LIGHT=bool(SAVE)      # 3D files use a lighter mesh than the pictures
N=16 if LIGHT else 28
def cube_dirs():
    idx,v,f={},[],[]
    def add(p):
        k=tuple(round(c,5) for c in p)
        if k not in idx: idx[k]=len(v); v.append(Vector(p))
        return idx[k]
    for ax in range(3):
        for s in(-1,1):
            for i in range(N):
                for j in range(N):
                    q=[]
                    for a,b in((i,j),(i+1,j),(i+1,j+1),(i,j+1)):
                        p=[0,0,0]; p[ax]=s; p[(ax+1)%3]=math.tan((2*a/N-1)*math.pi/4); p[(ax+2)%3]=math.tan((2*b/N-1)*math.pi/4); q.append(add(p))
                    f.append(q if s>0 else q[::-1])
    return v,f
CV,CF=cube_dirs()
def blob(n,loc,abc,m,p=2.,rot=(0,0,0),warp=None,parent=None):
    "superellipsoid: p=2 is an egg, higher p is squarer"
    v=[]
    for d in CV:
        r=sum(abs(d[i]/abc[i])**p for i in range(3))**(-1/p); q=d*r
        v.append(warp(q) if warp else q)
    o=obj(n,v,CF,m); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    if parent: o.parent=parent
    return o
def tube(n,pts,r,m,parent=None,taper=None):
    c=bpy.data.curves.new(n,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for i,(b,q) in enumerate(zip(s.bezier_points,pts)):
        b.co=q; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=taper[i] if taper else 1
    s.resolution_u=20
    o=bpy.data.objects.new(n,c); S.collection.objects.link(o); c.materials.append(m)
    if parent: o.parent=parent
    for q in(pts[0],pts[-1]):
        k=(taper[0] if q is pts[0] else taper[-1]) if taper else 1
        blob(n+' cap',q,(r*k,)*3,m,parent=parent)
    return o
def lathe(n,prof,m,wave=0,sq=(1,1),K=96):
    v,f=[],[]
    for i,(r,z) in enumerate(prof):
        t=i/(len(prof)-1)
        for k in range(K):
            a=2*math.pi*k/K; w=1+wave*t*t*math.cos(6*a+.6); v.append((r*w*sq[0]*math.cos(a),r*w*sq[1]*math.sin(a),z-wave*.8*t*t*math.cos(6*a+.6)))
    for i in range(len(prof)-1):
        for k in range(K): f.append((i*K+k,i*K+(k+1)%K,(i+1)*K+(k+1)%K,(i+1)*K+k))
    o=obj(n,v,f,m); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.06; q=o.modifiers.new('b','SUBSURF'); q.levels=q.render_levels=2; return o


def smooth(a,b,x): t=min(1,max(0,(x-a)/(b-a))); return t*t*(3-2*t)
def dirs(n):
    global N; old,N=N,n; r=cube_dirs(); N=old; return r

for m in(BLK,IRIS): next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs['Specular IOR Level'].default_value=.12; next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs['Coat Weight'].default_value=0
_b=next(x for x in BLUSH.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); _a=BLUSH.node_tree.nodes.new('ShaderNodeVertexColor'); _a.layer_name='c'; BLUSH.node_tree.links.new(_a.outputs[0],_b.inputs['Base Color']); BLUSH.node_tree.links.new(_a.outputs[1],_b.inputs['Alpha'])
# ---- head -------------------------------------------------------------
HA,HP=(1.20,.98,.84),2.75
HZ=2.12
head=bpy.data.objects.new('HEAD',None); S.collection.objects.link(head); head.location=(0,0,HZ+K['head'])
CH=.09
def cheeks(q): k=1+CH*(-q.z/HA[2]); return Vector((q.x*k,q.y*k,q.z))
blob('head',(0,0,0),HA,SKIN,HP,warp=cheeks,parent=head)
def face(x,z,out=0):
    k=1+CH*(-z/HA[2]); r=1-abs(x/k/HA[0])**HP-abs(z/HA[2])**HP
    return Vector((x,-k*HA[1]*max(r,0)**(1/HP)-out,z))
def ear(s):
    "long pointed elf ear, thick at the root, tip lifting"
    def prof(t): return (1.0-.80*t**1.5)
    def mk(L,H,D,m,dy,dz,lift):
        v=[];K=40;M=36;f=[]
        for i in range(M+1):
            t=i/M; k=prof(t)*math.sqrt(max(0,1-max(0,(t-.9)/.1)**2)) if t>.9 else prof(t)
            for j in range(K):
                a=2*math.pi*j/K; c,sn=math.cos(a),math.sin(a)
                y=math.copysign(abs(c)**.9,c)*D*k; z=math.copysign(abs(sn)**.9,sn)*H*k
                if c<0 and m is SKIN: y+=D*k*.95*max(0,1-(sn/.72)**2)*smooth(.02,.2,t)*smooth(.98,.6,t)   # scooped front
                v.append((s*(1.02+L*t),y+dy+.10*t*t,z+dz+lift*t*t-.10*math.sin(math.pi*t)))
        for i in range(M):
            for j in range(K): f.append((i*K+j,i*K+(j+1)%K,(i+1)*K+(j+1)%K,(i+1)*K+j)[::s])
        f.append(tuple(range(M*K,M*K+K))[::s]); o=obj('ear',v,f,m); o.parent=head; return o
    mk(.90,.31,.17,SKIN,.02,-.14,.20)
    mk(.64,.17,.05,SKIN2,-.012,-.15,.13)
ear(1); ear(-1)

# ---- helmet: one moulded shell ----------------------------------------
# lid height, lid tilt (+ = angry), iris x, iris z, brow, mouth, blush, hat drop, head roll
FACES={'grumpy':(.06,0,0,0,'','flat',0,0,0),'happy':(.02,-7,0,0,'up','open',1,.05,5),'sly':(.0,9,.06,0,'','smirk',0,0,4),
 'angry':(.02,24,0,0,'','wave',0,.05,0),'shock':(.30,0,0,.03,'up','o',0,.94,-3),'sad':(.03,-20,0,-.02,'','frown',0,0,-5),
 'sleep':(None,0,0,0,'','tiny',1,-.05,9),'side':(.05,0,.13,0,'one','side',0,.02,-4)}
lid,tilt,ix,iz,brow,mouth,blush,drop,roll=FACES[FACE]
DROP,ROLL=drop,roll; ix+=K['ix']; iz+=K['iz']; drop+=K['hat']; lashes=FACE=='sleep'
if K['blink']: lid=None
hat=bpy.data.objects.new('HAT',None); S.collection.objects.link(hat); hat.parent=head
AIR=min(1,max(0,drop/.94)) if FACE=='shock' else 0
HB=(1.30,1.20,1.0)
def shell(q):
    if q.z<0: return Vector((q.x,q.y,-.02))
    t=q.z/HB[2]; up=smooth(.12,.34,t)
    x=abs(q.x)/(1-.18*t)
    h=.085*(1-smooth(.23,.29,x))                                       # broad centre rib
    h+=.040*smooth(.42,.47,x)*(1-smooth(.66,.72,x))                    # side ribs
    g=1+h*up+.02*(1-smooth(.05,.12,t)); return Vector((q.x*(1+.3*h*up),q.y*g,q.z*(1+1.1*h*up)))
CVs,CFs=CV,CF; CV,CF=dirs(48 if LIGHT else 90)
SHELLS=[blob('helmet',(0,.05,0),HB,HAT,2.2,warp=shell,parent=hat)]
CV,CF=CVs,CFs
def brim(q):
    f=max(0,-q.y/1.5); e=.075*math.tanh(q.z/.07); return Vector((q.x,q.y-.16*f*f,e-.09*f*f))
SHELLS.append(blob('brim',(0,.03,0),(1.45,1.42,.34),HAT,2.25,warp=brim,parent=hat))
if not LIGHT:
    for o in SHELLS: q=o.modifiers.new('smooth','SUBSURF'); q.levels=q.render_levels=2      # a round edge at poster size
for s in(-1,1):                                                        # strap clips
    for yaw in(42,128):
        a=math.radians(yaw); x,y=math.sin(a)*1.33,-math.cos(a)*1.23+.05
        blob('clip',(s*x,y,.13),(.17,.07,.12),HAT,5,(0,0,s*yaw),parent=hat)

# ---- face, moulded to the head ----------------------------------------
def decal(n,cx,cz,rx,rz,m,out,top=None,tilt=0,bulge=0,col=None,pw=2.):
    "a patch lying on the face; top/tilt cut it with a straight lid line"
    R,K=16,72; v=[];f=[];cols=[]; tt=math.tan(math.radians(tilt))
    c0=min(0,(top if top is not None else 0)-rz*.45)
    def cut(x,z): return min(z,top+x*tt) if top is not None else z
    for i in range(R+1):
        for k in range(K):
            a=2*math.pi*k/K; c,sn=math.cos(a),math.sin(a); r=(abs(c)**pw+abs(sn)**pw)**(-1/pw)
            x=rx*c*r; z=cut(x,rz*sn*r); t=i/R; x,z=x*t,c0+(z-c0)*t
            v.append(face(cx+x,cz+z,out+bulge*math.sqrt(max(0,1-t*t))-(.02 if i==R else 0))); cols.append((x,z))
    for i in range(R):
        for k in range(K): f.append((i*K+k,(i+1)*K+k,(i+1)*K+(k+1)%K,i*K+(k+1)%K))
    o=obj(n,v,f,m); o.parent=head
    if col:
        l=o.data.color_attributes.new('c','FLOAT_COLOR','POINT')
        for i,(x,z) in enumerate(cols): l.data[i].color=col(x,z)
    return o
def line(pts,r=.024,m=None,taper=None,out=.004): return tube('line',[face(x,z,out) for x,z in pts],r,m or INKM,head,taper)
EX,EZ,RX,RZ=.50,-.06,.335,.30
for s in(-1,1):
    cx=s*EX
    if lid is None:
        line([(cx-.27,EZ-.02),(cx-.14,EZ-.10),(cx,EZ-.13),(cx+.14,EZ-.10),(cx+.27,EZ-.02)],.026)
        for d in(-.15,0,.15) if lashes else(): line([(cx+d,EZ-.12+abs(d)*.15),(cx+d*1.25,EZ-.20+abs(d)*.15)],.015)
        continue
    L,tl=lid,-s*tilt*-1
    decal('eye',cx,EZ,RX,RZ,BLK,.012,L,tl,.055,pw=2.3)
    def heat(x,z,b=-.25):
        t=smooth(-.24,.02,z+iz*-1) if FACE!='shock' else smooth(-.13,.16,z); return (1.0*(1-t)**1.6+.002,.13*(1-t)**2.2+.001,.012*(1-t)**3,1)
    k=.62 if FACE=='shock' else 1; decal('iris',cx+ix,EZ-.085*k+iz,.205*k,.165*k,IRIS,.070,min(L+.06,.16),tl,.018,col=heat)
    decal('glint',cx+ix+.075,EZ-.035+iz,.032,.032,GLINT,.094,min(L,.03),tl)
    tt=math.tan(math.radians(tl)); e=RX*1.02
    if FACE!='shock': line([(cx-e,EZ+L-e*tt),(cx,EZ+L),(cx+e,EZ+L+e*tt)],.026,None,[.75,1,.75])
    if brow=='up' or(brow=='one' and s>0): line([(cx-.12,EZ+L+.13),(cx,EZ+L+.165),(cx+.12,EZ+L+.13)],.015,None,[.5,1,.5])
def soft(x,z):
    k=smooth(1,.25,math.hypot(x/.17,z/.10)) if 0 else 1-smooth(.25,1,math.hypot(x/.17,z/.10)); a,b=lin('#F8DAAC'),lin('#F58F6C'); return b[:3]+[k*.8]
if blush:
    for s in(-1,1): decal('blush',s*.84,-.36,.17,.10,BLUSH,.003,col=soft)
MZ=-.44
def lip(x,z,rx,rz,out=.0): decal('lip',x,z,rx,rz,SKIN,out,None,0,.045)
def rim(cx,cz,rx,rz,top,r=.02,pw=2.):
    "ink line round an open mouth"
    pts=[]
    for i in range(33):
        a=2*math.pi*i/32; c,sn=math.cos(a),math.sin(a); q=(abs(c)**pw+abs(sn)**pw)**(-1/pw); pts.append((cx+rx*c*q,cz+min(rz*sn*q,top)))
    line(pts,r)
if mouth=='flat':       # pout: short down-turned line over a fat lower lip
    lip(0,MZ-.085,.085,.045); line([(-.125,MZ-.045),(-.06,MZ),(0,MZ+.012),(.06,MZ),(.125,MZ-.045)],.022,None,[.6,1,1.1,1,.6])
elif mouth=='side':     # unimpressed, pushed to one cheek
    line([(-.02,MZ-.03),(.07,MZ+.0),(.17,MZ-.005),(.27,MZ+.05)],.024,None,[.6,1,1,.6])
elif mouth=='tiny':     # asleep, mouth open, dribbling
    decal('open',0,MZ-.01,.085,.075,MOU,.006); rim(0,MZ-.01,.085,.075,1,.017); decal('tongue',0,MZ-.05,.05,.028,TNG,.014,None,0,.01)
    decal('drool',.075,MZ-.12,.026,.075,DROOL,.012,None,0,.03); decal('drool',.078,MZ-.18,.040,.045,DROOL,.012,None,0,.045)
elif mouth=='smirk':    # long crooked grin
    line([(-.20,MZ-.0),(-.07,MZ-.065),(.09,MZ-.055),(.21,MZ+.02),(.255,MZ+.10)],.024,None,[.6,1,1.1,1,.6])
elif mouth=='wave':     # gritted teeth
    decal('teeth',0,MZ-.02,.21,.085,FANG,.008,None,0,.02,pw=4); rim(0,MZ-.02,.21,.085,1,.022,4)
    line([(-.20,MZ-.02),(-.10,MZ-.012),(0,MZ-.028),(.10,MZ-.012),(.20,MZ-.02)],.012,out=.028)
    for x in(-.105,0,.105): line([(x,MZ+.055),(x,MZ-.095)],.011,out=.028)
elif mouth=='frown':    # wobbling lower lip
    lip(0,MZ-.115,.105,.05); line([(-.16,MZ-.075),(-.10,MZ-.015),(-.04,MZ-.025),(.03,MZ+.005),(.10,MZ-.015),(.16,MZ-.08)],.022,None,[.6,1,1,1,1,.6])
elif mouth=='o':        # dropped jaw
    decal('open',0,MZ-.055,.15,.185,MOU,.006); rim(0,MZ-.055,.15,.185,1,.022); decal('tongue',0,MZ-.155,.10,.06,TNG,.014,None,0,.015)
elif mouth=='open':     # big laugh
    decal('open',0,MZ+.02,.29,.25,MOU,.006,.05); decal('tongue',.02,MZ-.13,.175,.10,TNG,.012,None,0,.02)
    rim(0,MZ+.02,.29,.25,.05,.023)

# ---- one small effect per mood, floating in front of the head frame -----
FX=bpy.data.objects.new('FX',None); S.collection.objects.link(FX); FX.location=(0,-.2,HZ)
PUFF=mat('puff','#D5E3E6',.9); ORM=mat('fx orange','#FF7447',.5); TEM=mat('fx teal','#0F8F80',.5)
def fx(pts,r,m,t=None): return tube('fx',[(x,0,z) for x,z in pts],r,m,FX,t)
P=K['p']; w01=lambda x: x-math.floor(x)
if FACE=='shock' and AIR>.25:
    tube('hair',[(-.16,-.25,.80),(-.17,-.26,.98),(-.25,-.26,1.10),(-.35,-.26,1.07),(-.33,-.26,.99)],.030,INKM,head,[1.1,1,.9,.8,.5])      # the secret under the helmet
    if AIR>.6:
        for x,z,dx,l in((-1.16,.84,-.13,.26),(-.84,.98,-.07,.26),(1.06,.70,.12,.20),(1.30,.56,.18,.18)): fx([(x,z),(x+dx/2,z+l/2),(x+dx,z+l)],.034,ORM,[1,1,.6])
elif FACE=='sleep':
    for n in range(3):
        t=w01(n/3+P/3+.12); k=.075+.11*t; x,z=1.34+.62*t,.82+.95*t; g=min(1,t/.12,(1-t)/.10)
        if g<=.05: continue
        for a,b in(((-k,k),(k,k)),((k,k),(-k,-k)),((-k,-k),(k,-k))): fx([(x+a[0],z+a[1]),(x+(a[0]+b[0])/2,z+(a[1]+b[1])/2),(x+b[0],z+b[1])],k*.21*g,TEM)
elif FACE=='angry':
    for q in(-1,1):
        for n in range(4):
            t=w01(n/4+P); k=(.09+.13*t)*min(1,(1-t)/.25,t/.08+.3); blob('steam',(q*(1.50+.62*t),-.1,.34+.34*t+.07*(n%2)),(k,k*.8,k*.9),PUFF,2,parent=FX)
elif FACE=='sad':
    t=w01(P); z=-.36-.34*t; g=min(1,.45+t*1.2)*min(1,(1-t)/.10)
    if g>.05: decal('tear',-.52-.02*t,z,.055*g,.075*g,DROOL,.012,None,0,.05*g); decal('tear',-.52-.02*t,z+.065*g,.026*g,.07*g,DROOL,.012,None,0,.03*g)
elif FACE=='side':
    for i in range(3):
        if P*4>=i+.9: blob('dot',(1.35+i*.24,0,1.0+i*.04),(.075,)*3,TEM,2,parent=FX)
elif FACE=='happy' and POSE in('stand','cheer'):
    o=.10*math.sin(2*math.pi*P)
    for a in(38,52,66): q=math.radians(a); fx([((1.72+o)*math.cos(q)+.1,(1.62+o)*math.sin(q)+.1),((1.9+o)*math.cos(q)+.1,(1.8+o)*math.sin(q)+.1),((2.06+o)*math.cos(q)+.1,(1.96+o)*math.sin(q)+.1)],.045,ORM)
elif FACE=='grumpy' and K['mark']:
    o=.05*math.sin(2*math.pi*P)
    fx([(1.30+o,.98),(1.62+o,1.12),(1.22-o,1.16),(1.66-o,1.30),(1.30+o,1.36),(1.62-o,1.48),(1.42,1.54)],.026,INKM)

# ---- body -------------------------------------------------------------
blob('body',(0,.02,.88),(.52,.44,.46),SKIN,2.3)
HIPS,SHOULDERS={},{}
for s in(-1,1):
    hip=HIPS[s]=bpy.data.objects.new('HIP',None); S.collection.objects.link(hip)
    blob('leg',(0,0,-.38),(.225,.23,.42),SKIN,2.8,parent=hip)
    blob('boot',(s*.005,-.03,-.67),(.245,.25,.155),BOOT,3.0,parent=hip); blob('toe',(s*.02,-.17,-.71),(.235,.24,.115),BOOT,2.4,parent=hip)
def cape():
    K,M=(144,24) if LIGHT else (288,48); v=[];f=[]
    for i in range(M+1):
        t=i/M; r=.44+.46*t**.72
        for k in range(K):
            a=2*math.pi*k/K; c,sn=math.cos(a),math.sin(a); fr=max(0,-sn); bk=max(0,sn); sd=abs(c)
            w=1+smooth(.12,.95,t)*(.075*(abs(math.cos(4.5*a+.35))**.7-.6)+.02*math.cos(13*a+1))
            z=1.41-.70*t**1.12-.21*t**3*(fr**2.5+.7*bk**3)+.05*t**3*sd**6
            v.append((r*w*1.10*c*(1+.10*t*sd**4),r*w*.84*sn,z))
    for i in range(M):
        for k in range(K): f.append((i*K+k,(i+1)*K+k,(i+1)*K+(k+1)%K,i*K+(k+1)%K))
    global ROBE; ROBE=o=obj('cape',v,f,CAPE); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.05; q.offset=1; q=o.modifiers.new('b','SUBSURF'); q.levels=q.render_levels=1
cape()
def logo(cx,cz,w,on=None):
    "the white Space Works mark, printed on the cloth: each point is dropped straight onto the robe"
    im=bpy.data.images.load(os.path.join(HERE,'logo-white.png')); h=w*im.size[1]/im.size[0]; n=70
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); ev=(on or ROBE).evaluated_get(dg); v=[];f=[]
    for j in range(n+1):
        for i in range(n+1):
            x,z=cx+w*(i/n-.5),cz+h*(j/n-.5); iv=ev.matrix_world.inverted(); hit,p,_,_=ev.ray_cast(iv@Vector((x,-5,z)),iv.to_3x3()@Vector((0,1,0))); p=ev.matrix_world@p; assert hit,'logo is off the robe'
            v.append((x,p.y-.006,z))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; f.append((a,a+1,a+n+2,a+n+1))
    m=mat('logo','#FFFFFF',.7); o=obj('logo',v,f,m); uv=o.data.uv_layers.new(name='uv')
    for l in o.data.loops: j,i=divmod(l.vertex_index,n+1); uv.data[l.index].uv=(i/n,j/n)
    nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; t.extension='CLIP'
    nt.links.new(t.outputs['Alpha'],next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED').inputs['Alpha'])
logo(.29,.845,.40)
def hood(R,r,z,y,tip,seed):
    "a soft rolled fold of the hood, dipping to a V at the front"
    K,M=140,28; v=[];f=[]
    for k in range(K):
        a=2*math.pi*k/K; c,sn=math.cos(a),math.sin(a); fr=max(0,-sn)
        rr=r*(1+.13*math.sin(3*a+seed)+.07*math.sin(5*a+seed*2)); dz=-tip*fr**5+.05*max(0,sn)
        for j in range(M):
            b=2*math.pi*j/M; q=R+rr*math.cos(b)*1.15; v.append((q*c,q*.86*sn+y,z+dz+rr*math.sin(b)*.8))
    for k in range(K):
        for j in range(M): f.append((k*M+j,((k+1)%K)*M+j,((k+1)%K)*M+(j+1)%M,k*M+(j+1)%M))
    obj('hood',v,f,CAPE)
hood(.66,.155,1.31,-.05,.22,.5); hood(.56,.135,1.45,-.03,.12,2.1)
def hand(p,s,way='down'):
    "a mitt with three soft fingers: down, up (open palm), out (sideways), grip, point"
    x,y,z=p; blob('hand',p,(.165,.15,.175),SKIN,2.2)
    if way=='up':
        blob('thumb',(x-s*.15,y-.06,z+.02),(.095,.065,.06),SKIN,2,(0,s*35,0))
        for i in(-1,0,1): blob('finger',(x+i*.092,y-.02,z+.17-abs(i)*.025),(.056,.07,.115),SKIN,2.1,(0,i*11,0))
    elif way=='out':
        blob('thumb',(x-s*.02,y-.08,z+.15),(.06,.065,.09),SKIN,2,(0,s*20,0))
        for i in(-1,0,1): blob('finger',(x+s*(.165-abs(i)*.02),y-.03+i*.03,z+.02+i*.085),(.11,.07,.052),SKIN,2.1)
    elif way=='point':
        blob('finger',(x+s*.24,y-.03,z+.06),(.19,.06,.06),SKIN,2.3); blob('thumb',(x+s*.02,y-.06,z+.16),(.055,.06,.08),SKIN,2)
        for i in(0,1): blob('finger',(x+s*.09,y-.12,z-.03-i*.085),(.10,.06,.05),SKIN,2.1)
    elif way=='grip':
        blob('thumb',(x-s*.12,y-.09,z+.05),(.06,.065,.095),SKIN,2,(0,-s*28,0))
        for i in(-1,0,1): blob('finger',(x+.02,y-.13,z+i*.075),(.10,.06,.045),SKIN,2.1)
    else:
        blob('thumb',(x-s*.12,y-.09,z+.05),(.06,.065,.095),SKIN,2,(0,-s*28,0))
        for i in(-1,0,1): blob('finger',(x+i*.075,y-.04,z-.10+abs(i)*.02),(.062,.09,.085),SKIN,2.1)
def arm(s,mode):
    old=set(S.objects); limb(s,mode); new=[o for o in S.objects if o not in old]
    e=SHOULDERS[s]=bpy.data.objects.new('SHOULDER',None); S.collection.objects.link(e); e.location=(s*.55,0,1.06); e['up']=mode=='up'
    bpy.context.view_layer.update()
    for o in new:
        if o.parent is None: o.parent=e; o.matrix_parent_inverse=e.matrix_world.inverted()
def limb(s,mode):
    if mode=='down': tube('arm',[(s*.50,-.02,1.0),(s*.76,-.05,.80),(s*.90,-.10,.66)],.12,SKIN); hand((s*.95,-.13,.56),s); return
    pts,way={'up':([(s*.55,0,1.16),(s*1.04,-.12,1.24),(s*1.56,-.36,1.62)],'up'),
         'hold':([(s*.55,0,1.14),(s*.98,-.24,1.02),(s*1.14,-.42,1.16)],'grip'),
         'box':([(s*.58,0,1.12),(s*.86,-.42,.94),(s*.56,-.88,.77)],'grip'),
         'card':([(s*.58,0,1.12),(s*.90,-.46,.96),(s*.50,-1.02,.88)],'grip'),
         'stop':([(s*.55,0,1.14),(s*.98,-.52,1.02),(s*1.02,-1.02,1.24)],'up'),
         'point':([(s*.55,0,1.14),(s*1.0,-.14,1.12),(s*1.42,-.26,1.20)],'point'),
         'shrug':([(s*.55,0,1.12),(s*1.0,-.16,.96),(s*1.40,-.36,1.16)],'out'),
         'chin':([(s*.55,0,1.12),(s*.98,-.62,1.0),(s*.52,-1.24,1.42)],'grip')}[mode]
    p=pts[-1]; tube('arm',pts,.125,SKIN); hand(p,s,way)
    q=[Vector(pts[0]),Vector(pts[0]).lerp(Vector(pts[1]),.55),Vector(pts[1])]; tube('sleeve',q,.235,CAPE,None,[1.05,1.0,1.02])
POSES={'stand':('down','down'),'walk':('down','down'),'sit':('down','down'),'wrench':('down','hold'),'cheer':('up','up'),'wave':('down','up'),'box':('box','box'),
 'scan':('card','card'),'stop':('down','stop'),'point':('down','point'),'shrug':('shrug','shrug'),'think':('down','chin')}
L,R=POSES[POSE]
if FACE=='shock' and POSE=='cheer' and AIR<.35: L=R='down'      # arms fly up with the helmet
arm(-1,L); arm(1,R)
if POSE=='scan':      # a stock label with a real QR code to spaceworkslabs.tech
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-1.10,.93),rotation=(math.radians(-8),0,0)); o=bpy.context.object; o.scale=(.86,.045,.86); bpy.ops.object.transform_apply(location=False,rotation=False); o.data.materials.append(mat('card','#FFFFFF',.6))
    q=o.modifiers.new('b','BEVEL'); q.width=.02; q.segments=4
    im=bpy.data.images.load(os.path.join(HERE,'qr-label.png')); m=mat('qr','#FFFFFF',.6); nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; t.interpolation='Closest'
    nt.links.new(t.outputs[0],next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED').inputs['Base Color'])
    k=.36; f=obj('qr',[(-k,-.026,-k),(k,-.026,-k),(k,-.026,k),(-k,-.026,k)],[(0,1,2,3)],m,False); f.parent=o; uv=f.data.uv_layers.new(name='uv')
    for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))): uv.data[i].uv=c
if POSE=='wrench':
    W=bpy.data.objects.new('WRENCH',None); S.collection.objects.link(W); W.location=(1.18,-.46,1.20); W.rotation_euler=(math.radians(6),math.radians(14),0); W.scale=(1.15,)*3
    v2=[(-.07,-.42),(.07,-.42),(.07,.30),(.17,.38),(.20,.52),(.14,.66),(.075,.66),(.075,.50),(0,.45),(-.075,.50),(-.075,.66),(-.14,.66),(-.20,.52),(-.17,.38),(-.07,.30)]
    n=len(v2); d=.05
    o=obj('wrench',[(x,-d,z) for x,z in v2]+[(x,d,z) for x,z in v2],[list(range(n)),list(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],STEEL,False); o.parent=W
    b=o.modifiers.new('b','BEVEL'); b.width=.028; b.segments=5; b.limit_method='ANGLE'
if POSE=='box':
    def slab(c,d,m,rot=(0,0,0)):
        bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=[math.radians(a) for a in rot]); o=bpy.context.object; o.scale=d; bpy.ops.object.transform_apply(location=False,rotation=False); o.data.materials.append(m); b=o.modifiers.new('b','BEVEL'); b.width=.02; b.segments=4; return o
    bx=slab((0,-1.0,.80),(.86,.56,.52),BOX2); logo(0,.71,.30,bx); slab((0,-1.0,1.05),(.76,.46,.04),DARK)
    slab((0,-1.36,1.02),(.84,.03,.16),BOX,(62,0,0)); slab((-.54,-1.0,1.13),(.26,.56,.03),BOX,(0,28,0)); slab((.54,-1.0,1.13),(.26,.56,.03),BOX,(0,-28,0))

ROOT=bpy.data.objects.new('WOKU',None); S.collection.objects.link(ROOT)
for o in list(S.objects):
    if o.parent is None and o is not ROOT: o.parent=ROOT
def place(k):
    "put every moving part where one frame wants it; stills, loops and the keyframes in the 3D files all use this"
    d,ro=DROP+k['hat'],ROLL+k['roll']; deg=math.radians; air=min(1,max(0,d/.94)) if FACE=='shock' else 0
    head.location=(0,0,HZ+k['head']); head.rotation_euler=(deg(-1),deg(-ro),0)
    hat.location=(.20*air+k['hx'],.02,.40+d); hat.rotation_euler=(deg(7 if FACE=='angry' else 4+5*air),deg(15*air+k['hroll']-(0 if FACE in('shock','angry') else ro*.35)),deg(-6*air))
    w=k['walk']
    for s in(-1,1):
        h=HIPS[s]; ph=2*math.pi*w+(math.pi if s<0 else 0); sw=math.sin(ph) if w>=0 else 0
        h.location=(s*.27,.02,.82+(.09*max(0,math.cos(ph)) if w>=0 else 0)); h.rotation_euler=(deg(30*sw),0,0)
        if POSE=='sit': h.location.y=-.12; h.rotation_euler=(deg(-84),0,deg(s*17))
        a=SHOULDERS[s]; a.rotation_euler=(deg(-24*sw),deg(s*11*k['wave']) if a['up'] else 0,0)      # arms swing against the legs
    q=k['sq']; ROOT.scale=(1+(1-q)*.55,1+(1-q)*.55,q); ROOT.location=(k['dx'],0,k['bob']-(.60 if POSE=='sit' else 0)); ROOT.rotation_euler=(deg(k['lean']),0,0)
place(K)
if 'anim' in SAVE:
    import jobs,json; base=dict(K); S.render.fps=30; keys=jobs.KEYS[SAVE['anim']]; ms,hold=json.load(open(os.path.join(HERE,'pace.json')))[SAVE['anim']]
    at=[1]+[1+round(.03*(hold+ms*i)) for i in range(len(keys))]; S.frame_start,S.frame_end=1,at[-1]-1
    for f,k in zip(at,keys+keys[:1]):
        place({**base,**k})
        for o in(ROOT,head,hat,*HIPS.values(),*SHOULDERS.values()):
            for path in('location','rotation_euler','scale'): o.keyframe_insert(path,frame=f)
    S.frame_set(1)
bpy.context.view_layer.update()
if 'glb' in SAVE:      # glTF can't carry the painted glow, so the web file gets a plain faint one
    n=IRIS.node_tree; b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED'); l=b.inputs['Emission Color'].links[0]; old=l.from_socket; n.links.remove(l)
    b.inputs['Emission Color'].default_value=lin('#FF4A10'); b.inputs['Emission Strength'].default_value=.12
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(SAVE['glb']),export_format='GLB',export_apply=True,export_yup=True,export_animations='anim' in SAVE,export_animation_mode='SCENE',export_anim_scene_split_object=False,export_draco_mesh_compression_enable=True)
    n.links.new(old,b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.9

# ---- stage ------------------------------------------------------------
def light(loc,size,e,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=e; l.color=col; o=bpy.data.objects.new('l',l); S.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector((0,0,1.4))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
rig=bpy.data.objects.new('RIG',None); S.collection.objects.link(rig)
yaw={'hero':-24,'front':0,'three':-42,'side':-90,'back':180,'icon':0,'right':-52,'left':52}[VIEW]
cam=bpy.data.cameras.new('c'); cam.lens=85; co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); co.location=(0,-12.0,2.1); co.rotation_euler=(Vector((0,0,1.62))-co.location).to_track_quat('-Z','Y').to_euler(); co.parent=rig
for a in(((-4.2,-4.5,6.6),5,540,1),((5,-4,3),5,90,0),((2.5,5,5),3,190,0)):
    l=light(*a[:3]); l.parent=rig; l.data.use_shadow=bool(a[3])
rig.rotation_euler=(0,0,math.radians(yaw)); S.camera=co
if VIEW in('right','left'): cam.lens=70; co.location=(0,-12,2.1); co.rotation_euler=(Vector((0,0,1.76))-co.location).to_track_quat('-Z','Y').to_euler()
if VIEW=='icon': cam.lens=112; co.location=(0,-12,2.5); co.rotation_euler=(Vector((0,0,2.40))-co.location).to_track_quat('-Z','Y').to_euler()
if VIEW in('front','three','side','back'): cam.lens=84; co.location=(0,-12,2.4); co.rotation_euler=(Vector((0,0,2.12))-co.location).to_track_quat('-Z','Y').to_euler()
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); bg.inputs[0].default_value=(1,.97,.93,1); bg.inputs[1].default_value=.62
S.render.engine='CYCLES'; S.cycles.samples=SAMP; S.cycles.use_denoising=True; S.cycles.denoising_use_gpu=False
try:
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices(); [setattr(d,'use',True) for d in p.devices]; S.cycles.device='GPU'
except Exception as e: print('CPU',e)
S.render.film_transparent=True; S.view_settings.view_transform='Standard'
S.render.resolution_x=SIZE[0]; S.render.resolution_y=SIZE[-1]; S.render.filepath=os.path.abspath(OUT); S.render.image_settings.color_mode='RGBA'
if 'blend' in SAVE: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(SAVE['blend']),compress=True)
if SAMP: bpy.ops.render.render(write_still=True)
