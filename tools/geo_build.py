"""Build simplified state polygons (SVG px) from udit-001/india-maps-data state GeoJSON.
Usage: python3 -I geo_build.py <states_dir> <out_json>"""
import json, sys, glob, os
from shapely.geometry import shape, Point
from shapely.ops import unary_union
from pyproj import Transformer

LCC = "+proj=lcc +lat_1=12.5 +lat_2=28 +lat_0=20 +lon_0=80 +datum=WGS84 +units=m"
T = Transformer.from_crs("EPSG:4326", LCC, always_xy=True)
W = 896; PAD = 16
def build(states_dir):
    raw = {}
    for f in sorted(glob.glob(os.path.join(states_dir, '*.geojson'))):
        d = json.load(open(f))
        name = d['features'][0]['properties']['st_nm']
        g = unary_union([shape(ft['geometry']).buffer(0.002) for ft in d['features']]).buffer(-0.002)
        raw[name] = g.simplify(0.04, preserve_topology=True)
    xs=[];ys=[]
    def proj_pts(coords):
        return [T.transform(x, y) for x, y in coords]
    projd = {}
    for n, g in raw.items():
        polys = list(g.geoms) if g.geom_type == 'MultiPolygon' else [g]
        out=[]
        for p in polys:
            if p.area < 0.004: continue
            rings=[proj_pts(p.exterior.coords)]+[proj_pts(r.coords) for r in p.interiors]
            out.append(rings)
            for r in rings:
                for x,y in r: xs.append(x); ys.append(y)
        projd[n]=(out, g)
    minx,maxx,miny,maxy=min(xs),max(xs),min(ys),max(ys)
    sc=(W-2*PAD)/(maxx-minx)
    H=int(round((maxy-miny)*sc+2*PAD))
    def tx(x,y): return ((x-minx)*sc+PAD, (maxy-y)*sc+PAD)
    return raw, projd, tx, W, H
def project_ll(tx, lat, lon):
    x,y=T.transform(lon,lat); return tx(x,y)
if __name__=='__main__':
    raw, projd, tx, W, H = build(sys.argv[1])
    states={}
    for n,(polys,g) in projd.items():
        pl=[]
        for rings in polys:
            pl.append([[round(c,1) for xy in (tx(x,y) for x,y in r) for c in xy] for r in rings])
        big=max((g.geoms if g.geom_type=='MultiPolygon' else [g]), key=lambda p:p.area)
        rp=big.representative_point(); lx,ly=tx(*T.transform(rp.x,rp.y))
        states[n]={'polys':pl,'label':[round(lx),round(ly)]}
    json.dump({'width':W,'height':H,'states':states}, open(sys.argv[2],'w'), separators=(',',':'))
    print(W,H,len(states), os.path.getsize(sys.argv[2]))
