import json, numpy as np
from scipy.interpolate import RBFInterpolator
from PIL import Image, ImageDraw
S='.'
D=json.load(open('items.json'))
A=np.array([[a[1],a[2],a[3],a[4]] for a in D['anchors']])
ll=A[:,:2]; px=A[:,2:]
# affine base
M=np.c_[ll,np.ones(len(ll))]
coef,_,_,_=np.linalg.lstsq(M,px,rcond=None)
def aff(p): return np.c_[p,np.ones(len(p))]@coef
res=px-aff(ll)
rbf=RBFInterpolator(ll,res,kernel='thin_plate_spline',smoothing=2.0)
def proj(lat,lon):
    p=np.array([[lat,lon]]); return (aff(p)+rbf(p))[0]
if __name__=='__main__':
    for a in D['anchors']:
        x,y=proj(a[1],a[2]); print(a[0],'err',round(x-a[3],1),round(y-a[4],1))
    out=[]
    im=Image.open('../src/assets/images/india-map.jpg').convert('RGB'); d=ImageDraw.Draw(im)
    for it in D['items']:
        if 'targets' in it:
            ts=[]
            for n,la,lo,r in it['targets']:
                x,y=proj(la,lo); ts.append([n,round(x),round(y),r]); d.ellipse([x-r,y-r,x+r,y+r],outline=(80,200,255),width=1)
            it['px']=ts
        else:
            x,y=proj(it['lat'],it['lon']); it['px']=[round(x),round(y)]
            d.ellipse([x-3,y-3,x+3,y+3],fill=(255,70,70))
    json.dump(D,open('items.px.json','w'),indent=1)
    im.save(f'{S}/ov2.png')
    for nm,box in {'s':(180,760,460,1100),'w':(40,440,340,800),'e':(380,480,700,800),'n':(180,80,470,460),'ne':(600,330,896,640),'c':(200,420,560,780)}.items():
        x0,y0,x1,y1=box; sc=2.5
        c=im.crop(box).resize((int((x1-x0)*sc),int((y1-y0)*sc)),Image.LANCZOS); dd=ImageDraw.Draw(c)
        for it in D['items']:
            if 'targets' in it: continue
            x,y=it['px']
            if x0<=x<=x1 and y0<=y<=y1: dd.text(((x-x0)*sc+6,(y-y0)*sc-6),it['id'].split('-',1)[1][:10],fill=(255,255,0))
        c.save(f'{S}/ov2_{nm}.png')
