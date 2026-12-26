"""Renders the whole Woku set in one Blender, one picture after another.
blender -b -P render.py -- [stills|expressions|moves|files|all] [only=<text in the name>] [size=<px>] [samples=<n>]
Pictures go to a temporary folder outside the repository (WOKU_RENDERS, or <temp>/woku-renders); ../../site/scripts/export-mascot.mjs turns them into the published files."""
import sys, os, time, traceback, tempfile
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.environ.get('WOKU_RENDERS') or os.path.join(tempfile.gettempdir(),'woku-renders'); sys.path.insert(0,HERE)
from jobs import STILLS, EXPRESSIONS, MOVES, FILES
args=sys.argv[sys.argv.index('--')+1:]; opt=dict(a.split('=',1) for a in args if '=' in a); want=[a for a in args if '=' not in a] or ['all']
src=compile(open(os.path.join(HERE,'build.py')).read(),os.path.join(HERE,'build.py'),'exec')
jobs=[]
def add(kind,rows):
    if kind in want or 'all' in want: jobs.extend(r for r in rows if opt.get('only','') in r[0])
if 'skip' in opt: STILLS=[r for r in STILLS if r[0] not in opt['skip'].split(',')]
add('stills',STILLS); add('expressions',EXPRESSIONS); add('moves',MOVES); add('files',FILES)
bad=[]; t0=time.time()
for n,(name,size,samples,view,face,pose,keys) in enumerate(jobs):
    out=os.path.join(OUT,name+'.png'); os.makedirs(os.path.dirname(out),exist_ok=True)
    size=opt.get('size',size); samples=opt.get('samples',samples) if int(samples) else 0
    sys.argv=['blender','--',out,str(size),str(samples),view,face,pose]+[f'{k}={v}' for k,v in keys.items()]
    try: exec(src,{'__name__':'woku','__file__':os.path.join(HERE,'build.py')})
    except Exception: bad.append(name); traceback.print_exc()
    print(f'WOKU {n+1}/{len(jobs)} {name} {time.time()-t0:.0f}s',flush=True)
print('WOKU FAILED' if bad else 'WOKU DONE',bad,flush=True)
