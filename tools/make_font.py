"""Membuat font pixel 5x7 (assets/font/pixel.ttf). Butuh fontTools."""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
import os
# tiap huruf: 7 baris, angka = bitmask 5 kolom
G={'A':'0E11111F111111','B':'1E11111E11111E','C':'0E11101010110E','D':'1E11111111111E','E':'1F10101E10101F','F':'1F10101E101010',
'G':'0E11101713110F','H':'1111111F111111','I':'0E04040404040E','J':'0702020202120C','K':'11121418141211','L':'1010101010101F',
'M':'111B1515111111','N':'11191915131311','O':'0E11111111110E','P':'1E11111E101010','Q':'0E11111115120D','R':'1E11111E141211',
'S':'0F10100E01011E','T':'1F040404040404','U':'1111111111110E','V':'11111111110A04','W':'1111111515150A','X':'11110A040A1111',
'Y':'11110A04040404','Z':'1F01020408101F','0':'0E11131519110E','1':'040C040404040E','2':'0E11010204081F','3':'1F02040201110E',
'4':'02060A121F0202','5':'1F101E0101110E','6':'0608101E11110E','7':'1F010204080808','8':'0E11110E11110E','9':'0E11110F01020C',
'.':'00000000000C0C',',':'000000000C0408',':':'000C0C000C0C00','!':'04040404040004','?':'0E110102040004','-':'0000001F000000',
'+':'0004041F040400','/':'00010204081000','%':'18190204081303','(':'02040808080402',')':'08040202020408','"':'0A0A0000000000',
"'":'04040000000000','=':'00001F001F0000','_':'0000000000001F','*':'00150E1F0E1500','<':'02040810080402','>':'08040201020408',
'[':'0E08080808080E',']':'0E02020202020E','&':'0C12140815120D','#':'0A0A1F0A1F0A0A','|':'04040404040404','…':'00000000000015',
'—':'0000001F000000','–':'0000001F000000','•':'00000E0E0E0000','→':'0004021F020400','←':'0004081F080400','×':'00110A040A1100',
'▶':'10181C1E1C1810','★':'04040E1F0E0A11','✓':'00010102140800','≥':'0804020408001F'}
order=['.notdef','space']; cmap={32:'space',160:'space'}; glyphs={}; adv={'.notdef':(600,0),'space':(400,0)}
glyphs['.notdef']=TTGlyphPen(None).glyph(); glyphs['space']=TTGlyphPen(None).glyph()
for ch,h in G.items():
    name='u%04X'%ord(ch); order.append(name); cmap[ord(ch)]=name
    if ch.isalpha() and ch.isascii(): cmap[ord(ch.lower())]=name
    pen=TTGlyphPen(None)
    for r in range(7):
        bits=int(h[r*2:r*2+2],16)
        for c in range(5):
            if bits>>(4-c)&1:
                x,y=c*100,(6-r)*100
                pen.moveTo((x,y)); pen.lineTo((x,y+100)); pen.lineTo((x+100,y+100)); pen.lineTo((x+100,y)); pen.closePath()
    glyphs[name]=pen.glyph(); adv[name]=(600,0)
fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
for n,g in glyphs.items():
    g.recalcBounds(fb.font['glyf']); adv[n]=(adv[n][0],getattr(g,'xMin',0))
fb.setupHorizontalMetrics(adv); fb.setupHorizontalHeader(ascent=850,descent=-150)
fb.setupNameTable({'familyName':'PejabatPixel','styleName':'Regular'})
fb.setupOS2(sTypoAscender=850,sTypoDescender=-150,usWinAscent=850,usWinDescent=150); fb.setupPost()
fb.save(os.path.join(os.path.dirname(__file__),'..','assets','font','pixel.ttf'))
