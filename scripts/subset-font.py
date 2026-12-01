"""Rebuild public/fonts/archivo-display.woff2: Archivo variable, limited to
wdth 100-125 and wght 400-800, Basic Latin + common punctuation.
Run: python3 scripts/subset-font.py  (needs: pip install fonttools brotli)"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset

src = Path('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')
out = Path('public/fonts/archivo-display.woff2')
f = TTFont(src)
f = instantiateVariableFont(f, {'wdth': (100, 125), 'wght': (400, 800)})
opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'liga']
s = subset.Subsetter(opts)
s.populate(unicodes=list(range(0x20, 0x7F)) + [0xA0, 0xA9, 0xB7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2190, 0x2192, 0x2193, 0x2197, 0x2713])
s.subset(f)
f.flavor = 'woff2'; f.save(out)
print(out, out.stat().st_size, 'bytes')
