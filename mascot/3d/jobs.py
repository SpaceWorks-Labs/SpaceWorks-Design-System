"""What render.py draws: (name, size, samples, view, face, pose, one-frame offsets). Loops are 12 frames."""
import math
N=12; S=lambda x: math.sin(2*math.pi*x); T=[i/N for i in range(N)]
r=lambda d: {k:round(v,4) for k,v in d.items() if abs(v)>1e-5 or k=='p'}
BIG,MID=('1024','12'),('512','8')
STILLS=[('woku','2048','24','hero','sly','wrench',{}),('icon','1024','16','icon','sly','stand',{})]
STILLS+=[(f'views/{v}',*BIG,v,'grumpy','stand',{}) for v in('front','three','side','back')]
STILLS+=[(f'poses/{n}',*BIG,v,f,p,k) for n,v,f,p,k in(
 ('welcome','front','happy','wave',{}),('returned','front','happy','cheer',{}),('new-stock','front','happy','box',{}),('your-tool','front','sly','wrench',{}),
 ('scan','front','grumpy','scan',{}),('no-access','front','grumpy','stop',{}),('this-way','front','sly','point',{}),('lost-page','front','side','shrug',{'p':.9}),
 ('thinking','front','side','think',{'p':.9}),('nothing-here','front','sleep','sit',{'p':0}),('something-broke','front','sad','shrug',{'p':.35}),('overdue','front','angry','point',{'p':.5}))]
def loop(name,face,pose,f,view='front',size=None): return [(f'{name}/{i+1:02d}',*(size or MID),view,face,pose,r({'p':t,**f(t,i)})) for i,t in enumerate(T)]
HAT=[.15,.13,.42,.76,.92,.98,.94,.80,.52,.24,.13,.15]; SQ=[1,.90,1.06,1.03,1.01,1,1,1,1,1,.93,1.02]
LOOPS={
 'grumpy':('stand',lambda t,i:{'sq':1+.012*S(t),'blink':i==8,'mark':1}),
 'happy':('stand',lambda t,i:{'bob':.16*abs(S(t)),'sq':1+.05*abs(S(t))-.035,'hat':.05*max(0,S(2*t-.12)),'roll':4*S(t)}),
 'sly':('stand',lambda t,i:{'ix':.09*S(t)-.03,'roll':3*S(t),'sq':1+.008*S(2*t),'hroll':2*S(t)}),
 'shock':('cheer',lambda t,i:{'hat':HAT[i]*.94-.94,'sq':SQ[i],'hroll':5*S(t*2) if .2<t<.7 else 0,'bob':.05*max(0,S(t*.9))}),
 'angry':('stand',lambda t,i:{'dx':.028*(-1)**i,'hroll':2.2*(-1)**i,'hat':.03*(i%2),'lean':3}),
 'sad':('stand',lambda t,i:{'sq':1-.012*(1+S(t)),'head':-.02*(1+S(t)),'roll':-1.5*S(t)}),
 'sleep':('stand',lambda t,i:{'sq':1+.022*S(t),'head':.022*S(t),'roll':2.5*S(t)}),
 'side':('stand',lambda t,i:{'ix':-.03+.05*S(t),'blink':i==0,'sq':1+.008*S(t)})}
EXPRESSIONS=[(f'expressions/{f}',*BIG,'front',f,p,{'p':{'sad':.3,'sleep':0,'side':.9}.get(f,.5),**({'mark':1} if f=='grumpy' else {})}) for f,(p,_) in LOOPS.items()]
for f,(p,k) in LOOPS.items(): EXPRESSIONS+=loop(f'loops/{f}',f,p,k)
W=('768x528','8')
DO={'wave':('happy','wave',lambda t,i:{'wave':S(2*t),'roll':3*S(t)}),
 'jump':('happy','cheer',lambda t,i:{'bob':.36*max(0,S(t*.9-.12)),'sq':(.88 if i in(0,1,11) else 1.05 if i in(2,3) else 1),'hat':.16*max(0,S(t*.9-.2))}),
 'lost':('side','shrug',lambda t,i:{'roll':4*S(t),'bob':.05*max(0,S(t)),'blink':i==0}),
 'thinking':('side','think',lambda t,i:{'roll':3*S(t),'ix':.05*S(t),'blink':i==0}),
 'napping':('sleep','sit',lambda t,i:{'sq':1+.022*S(t),'head':.022*S(t),'roll':3*S(t)}),
 'delivery':('happy','box',lambda t,i:{'bob':.10*abs(S(t)),'sq':1+.04*abs(S(t))-.028,'roll':3*S(t),'hat':.04*max(0,S(2*t-.12))})}
MOVES=[]
for n,(f,p,k) in DO.items(): MOVES+=loop(f'loops/{n}',f,p,k)
# the walk keeps the shape apps already use: eight 256x176 frames, frame 6 with the eyes shut for a nap
STEPS=[{'walk':i/8,'bob':round(.045*abs(math.sin(2*math.pi*i/8)),4),'roll':round(2.5*math.sin(2*math.pi*i/8),3)} for i in range(8)]
for d in('right','left'): MOVES+=[(f'walk-{d}/{i+1:02d}',*W,d,'sly' if i!=5 else 'grumpy','walk',{**k,**({'blink':1} if i==5 else {})}) for i,k in enumerate(STEPS)]
# editable .blend and web/AR .glb. An expression's or a move's file holds its loop as keyframes; blinks, tears, steam and z's are drawn per picture, so they are only in the rendered loops
KEYS={n:[r(k(t,i)) for i,t in enumerate(T)] for n,k in[(n,v[1]) for n,v in LOOPS.items()]+[(n,v[2]) for n,v in DO.items()]}
for v in KEYS.values():
    for d in v: d.pop('blink',None); d.pop('ix',None); d.pop('mark',None)
KEYS['walk']=STEPS
def file(name,f,p,k,anim=None): return (f'_files/{name}','64','0','front',f,p,{**k,'blend':f'blend/{name}.blend','glb':f'glb/{name}.glb',**({'anim':anim} if anim else {})})
FILES=[file('woku','grumpy','stand',{})]+[file(f'woku-{f}',f,p,{'p':{'sad':.3,'side':.9}.get(f,.5)},f) for f,(p,_) in LOOPS.items()]
FILES+=[file('woku-walk','sly','walk',{'walk':0},'walk')]
MOVE_OF={'welcome':'wave','returned':'jump','new-stock':'delivery','lost-page':'lost','thinking':'thinking','nothing-here':'napping'}      # the other poses are still
FILES+=[file(f'woku-pose-{n}',f,p,k,MOVE_OF.get(n)) for n,f,p,k in[(j[0].split('/')[1],*j[4:7]) for j in STILLS if j[0].startswith('poses/')]]
