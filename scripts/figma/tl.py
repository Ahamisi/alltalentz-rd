# Lists a frame's motion timeline: python3 -I tl.py fig/<name>.json
import json,sys
N=json.load(open(sys.argv[1]))['nodeChanges']
g=lambda o:f"{o['sessionID']}:{o['localID']}"
by={g(n['guid']):n for n in N}
tracks={}
for n in N:
    if n.get('type')=='KEYFRAME' and n.get('parentIndex'): tracks.setdefault(g(n['parentIndex']['guid']),[]).append(n)
def ids(o):
    if isinstance(o,dict):
        if 'sessionID' in o and 'localID' in o: yield g(o)
        else:
            for v in o.values(): yield from ids(v)
    elif isinstance(o,list):
        for v in o: yield from ids(v)
print('tracks',len(tracks)); seen=set()
for n in N:
    for e in (n.get('parameterConsumptionMap') or {}).get('entries',[]):
        for t in ids(e):
            if t not in tracks: continue
            seen.add(t); o=[]
            for k in sorted(tracks[t],key=lambda k:k.get('timelinePosition',0)):
                v=list(k['keyframeValue']['value'].values())[0]
                if isinstance(v,dict): v=[round(b,3) if isinstance(b,(int,float)) else b for b in v.values()]
                o.append((round(k.get('timelinePosition',0)/1e6,2),v,(k.get('easingData',{}).get('easingType') or '')[:9]))
            print(g(n['guid']),n.get('name'),e.get('variableField'),len(o),o[:9])
print('unlinked',[t for t in tracks if t not in seen][:10])
