"""WCAG contrast check for the colour tokens used in src/index.css (AA text needs >= 4.5)."""
def lum(h):
    h=h.lstrip('#'); r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c: c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
light=dict(surface='#f5f6f2',card='#ffffff',elev='#eceee7',text='#121410',muted='#4b5045',primary='#3f7a00',onprimary='#ffffff',psub='#e5f3c8',onpsub='#223f00',accent='#6d28d9',asub='#ede9fe',correct='#15803d',csub='#dcfce7',incorrect='#b91c1c',isub='#fee2e2',near='#92400e',nsub='#fef3c7',history='#a84300')
dark=dict(surface='#101210',card='#1a1d18',elev='#242820',text='#f3f5ef',muted='#a8ada0',primary='#b6ff3b',onprimary='#121f00',psub='#223600',onpsub='#d4ff92',accent='#a78bfa',asub='#2a1a5c',correct='#4ade80',csub='#0e2e1a',incorrect='#f87171',isub='#3b1214',near='#fbbf24',nsub='#3a2a07',history='#ff9a57')
pairs=[('text','surface'),('text','card'),('muted','surface'),('muted','card'),('muted','elev'),('primary','surface'),('primary','card'),('onprimary','primary'),('onpsub','psub'),('accent','asub'),('accent','card'),('correct','csub'),('incorrect','isub'),('near','nsub'),('incorrect','card'),('correct','card')]
bad=0
for name,t in (('light',light),('dark',dark)):
    for a,b in pairs:
        r=cr(t[a],t[b]); flag='' if r>=4.5 else '  <-- FAIL'; bad+= r<4.5
        print(f'{name:5} {a:9} on {b:8} {r:5.2f}{flag}')
print('failures:',bad)
