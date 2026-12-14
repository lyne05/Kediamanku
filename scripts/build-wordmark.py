"""Build a text wordmark font from the user-supplied logo outline.
Only the Kediamanku wordmark is supported; this is not a general-purpose font.
The DOM retains the literal, selectable brand name through a required ligature.
"""
from pathlib import Path
from PIL import Image
import numpy as np
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
im=Image.open('public/images/kediamanku-logo.png').convert('RGBA')
bg=Image.new('RGBA',im.size,'white');bg.alpha_composite(im)
a=np.array(bg.convert('RGB'))[:180]
mask=a.mean(axis=2)<200
# Trace boundaries between foreground/background pixels, preserving holes.
edges={}
h,w=mask.shape
for y,x in np.argwhere(mask):
    x,y=int(x),int(y)
    for absent,start,end in [(y==0 or not mask[y-1,x],(x,y),(x+1,y)),(x==w-1 or not mask[y,x+1],(x+1,y),(x+1,y+1)),(y==h-1 or not mask[y+1,x],(x+1,y+1),(x,y+1)),(x==0 or not mask[y,x-1],(x,y+1),(x,y))]:
        if absent:edges.setdefault(start,[]).append(end)
pen=TTGlyphPen(None)
while edges:
    start=next(iter(edges));p=start;contour=[]
    while True:
        contour.append(p);ends=edges[p];n=ends.pop()
        if not ends:del edges[p]
        p=n
        if p==start:break
    if len(contour)<4:continue
    # Remove collinear points, keeping exact one-pixel source contours.
    points=[]
    for i,p in enumerate(contour):
        q=contour[i-1];r=contour[(i+1)%len(contour)]
        if (p[0]-q[0])*(r[1]-p[1])!=(p[1]-q[1])*(r[0]-p[0]):points.append(p)
    if len(points)<3:continue
    xy=lambda p:((p[0]-6)*5,(167-p[1])*5)
    pen.moveTo(xy(points[0]))
    for p in points[1:]:pen.lineTo(xy(p))
    pen.closePath()
chars=list(dict.fromkeys('Kediamanku'));names=['.notdef','space']+chars+['wordmark']
fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(names)
fb.setupCharacterMap({ord(c):c for c in chars}|{32:'space'})
glyphs={n:TTGlyphPen(None).glyph() for n in names};glyphs['wordmark']=pen.glyph()
fb.setupGlyf(glyphs);fb.setupHorizontalMetrics({n:(5575,0) if n=='wordmark' else (500,0) for n in names})
fb.setupHorizontalHeader(ascent=850,descent=-150)
fb.setupNameTable({'familyName':'Kediamanku Wordmark','styleName':'Regular','uniqueFontIdentifier':'KediamankuWordmark-1','fullName':'Kediamanku Wordmark','psName':'KediamankuWordmark','version':'Version 1.0'})
fb.setupOS2(sTypoAscender=850,sTypoDescender=-150,usWinAscent=850,usWinDescent=150)
fb.setupPost();fb.setupMaxp()
addOpenTypeFeaturesFromString(fb.font,'feature rlig { sub K e d i a m a n k u by wordmark; } rlig;')
fb.font.flavor='woff';fb.save('public/fonts/kediamanku-wordmark.woff')
print('Created text wordmark:',Path('public/fonts/kediamanku-wordmark.woff').stat().st_size,'bytes')

