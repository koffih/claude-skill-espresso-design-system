#!/usr/bin/env python3
"""Contrast ratio (WCAG 2) between two colors given as oklch(L C H), #rrggbb or rgb(r g b).

    python3 scripts/contrast.py "oklch(0.36 0.1 262)" "#ffffff"

Exit 0 when the ratio is 4.5:1 or more (normal text), 1 otherwise. Use it on --brand
against its text color (white in light mode, --primary-foreground in dark mode).
"""
import math, re, sys

def parse(c):
    c = c.strip().lower()
    m = re.fullmatch(r"oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:/\s*[\d.%]+)?\s*\)", c)
    if m:
        L = float(m.group(1)) / (100 if m.group(2) else 1)
        C, H = float(m.group(3)), math.radians(float(m.group(4)))
        a, b = C * math.cos(H), C * math.sin(H)
        l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
        m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
        s_ = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
        rgb = (4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
               -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
               -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_)
        return [min(1, max(0, v)) for v in rgb]  # linear sRGB, clipped to gamut
    m = re.fullmatch(r"#([0-9a-f]{6})", c)
    if m:
        vals = [int(m.group(1)[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    else:
        m = re.fullmatch(r"rgb\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*\)", c)
        if not m:
            sys.exit(f"cannot read color: {c}")
        vals = [int(g) / 255 for g in m.groups()]
    return [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in vals]

def luminance(lin):
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

if len(sys.argv) != 3:
    sys.exit(__doc__)
l1, l2 = sorted((luminance(parse(sys.argv[1])), luminance(parse(sys.argv[2]))), reverse=True)
ratio = (l1 + 0.05) / (l2 + 0.05)
ok = ratio >= 4.5
print(f"{ratio:.2f}:1  {'ok for text' if ok else 'too low for text (needs 4.5:1)'}")
sys.exit(0 if ok else 1)
