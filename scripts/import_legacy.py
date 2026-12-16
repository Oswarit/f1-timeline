"""Rebuild both static catalogues with the MIT-licensed historical GP routes.
Input: seven unchanged LineStrings, https://github.com/bacinger/f1-circuits
f1-circuits.geojson, Git blob f9cc33f0e461ebc1a3777240bba9f5b2125ca252.
F1 race layout checks: https://www.formula1.com/en/racing/ + year/event below.
Run before scripts/release_site.py. No network or third party packages.
"""
import json, math, re
from pathlib import Path
src = Path(__file__).resolve().parent/'geo'
site = src.parents[1]/'site'
gp = {
    'fr-1969':('ricard','2022/france',5842),
    'de-1932':('hockenheimring','2019/germany',4574),
    'ru-2014':('sochi','2021/russia',5848),
    'de-1927':('nurburgring','2020/germany',5148),
    'pt-2008':('portimao','2020/portugal',4653),
    'it-1914':('mugello','2020/tuscany',5245),
    'tr-2005':('istanbul','2021/turkey',5338)
}
def xy(pair):
    return ' '.join(f'{v/10:g}' for v in pair)
def vec(a,b):
    return (b[0]-a[0],b[1]-a[1])
def side(a,b,p):
    x,y=vec(a,b)
    u,v=vec(a,p)
    return x*v-y*u
def check(points,cw):
    assert points[0]==points[-1] and len(set(points))==len(points)-1
    edges=list(zip(points,points[1:]))
    assert (sum(side((0,0),a,b) for a,b in edges)>0)==cw
    for i,(a,b) in enumerate(edges):
        for c,d in edges[i+2:]:
            assert not (side(a,b,c)*side(a,b,d)<0 and side(c,d,a)*side(c,d,b)<0)
def routes():
    data={}
    for feature in json.loads((src/'legacy.geojson').read_text())['features']:
        sid=feature['properties']['id']
        key,event,length=gp[sid]
        ll=feature['geometry']['coordinates']
        ll=[v for i,v in enumerate(ll) if not i or ll[i-1]!=v]  # consecutive duplicate at Nürburgring
        # Source Paul Ricard traverses the main straight toward the last bend.
        if key=='ricard': ll=ll[::-1]
        lon,lat=ll[0]
        pts=[((x-lon)*111195*math.cos(math.radians(lat)),(lat-y)*111195) for x,y in ll]
        cw=key!='istanbul'
        check(pts,cw)
        x,y=zip(*pts)
        scale=4440/max(max(x)-min(x),max(y)-min(y))
        center=[(min(q)+max(q))/2 for q in (x,y)]
        px=[tuple(round(2500+(v-c)*scale) for v,c in zip(p,center)) for p in pts]
        check(px,cw)
        measured=sum(math.dist(a,b) for a,b in zip(px,px[1:]))/scale
        assert abs(measured/length-1)<.01 and feature['properties']['length']==length
        path='M'+xy(px[0])+''.join('l'+xy(vec(a,b)) for a,b in zip(px,px[1:-1]))+'z'
        data[key]=dict(path=path,viewBox='0 0 500 500',direction='cw' if cw else 'ccw',lengthM=length,
                       source=dict(api='GeoJSON',id=sid,license='MIT',event=event))
        print(key,round(measured),length,len(px),data[key]['direction'])
    assert len(set(d['path'] for d in data.values()))==len(gp)
    return data
def archived():
    years={}
    for f in sorted((site/'data/seasons').glob('*.json')):
        for doc in json.loads(f.read_text()).values():
            for race in doc.get('MRData',{}).get('RaceTable',{}).get('Races',[]):
                years.setdefault(race['Circuit']['circuitId'],set()).add(int(race['season']))
    return years
if __name__=='__main__':
    data=routes()
    years=archived()
    chunk='/* LEGACY_ROUTES:BEGIN\nhttps://github.com/bacinger/f1-circuits · MIT\n'+(src/'LICENSE.md').read_text()+'\n'+'\n*/\nObject.assign(TRACK_OUTLINES,'+json.dumps(data,separators=(',',':'))+');\n/* LEGACY_ROUTES:END */'
    for f in [next((site/'assets').glob('app.*.js')),site/'f1_timeline.html']:
        s=f.read_text()
        assert s.count('/* TRACK_OUTLINES:END */')==1
        s=re.sub(r'/\* LEGACY_ROUTES:BEGIN.*?LEGACY_ROUTES:END \*/\n','',s,flags=re.S)
        s=s.replace('/* TRACK_OUTLINES:END */','/* TRACK_OUTLINES:END */\n'+chunk+'\n')
        s=s.replace(chunk+'\n\n',chunk+'\n')
        for k in data:
            s,n=re.subn(r'^(  "'+k+r'": \{"sectorSplits".*?"seasons": )\[[^\]]+\]',lambda m:m[1]+str(sorted(years[k])),s,flags=re.M)
            assert n==1,k
        f.write_text(s)
