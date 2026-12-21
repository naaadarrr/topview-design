#!/usr/bin/env python3
"""
Topview logo Lottie generator — v4
Animation sequence:
  Phase 1  (F 0→18)   : Outer rounded-rect scales in with bounce at center
  Phase 2  (F18→32)   : Inner graphic springs from 0 (grow animation)
                         purple: white inner PNG scales up over the box
                         white : inverted-alpha matte carves the inner shape
                                 out of the white box as it grows
  Phase 3  (F30→50)   : Icon slides left to final position
  Phase 4  (F30→58)   : Letters rise with stagger, synced with the slide
  Sparkles             : Icon F52, Word F60

All animated properties are transform (position/scale/rotation) + opacity —
compositor-friendly, no paint- or layout-triggering animation.
"""
import base64, io, json
from pathlib import Path
from PIL import Image

ROOT    = Path('/Users/nadarlau/Work/1 Projects/Work/Design System/topview-ds-v3')
PREVIEW = ROOT / 'lottie-logo-preview/public'
OUTPUT  = ROOT / 'public/lottie'
PNG_DIR = ROOT / 'public/logo/Topview_Logo_New_RGB/PNG'
LOTTIE  = ROOT / 'public/lottie'

# ── Composition ───────────────────────────────────────────────────────────
W, H, FR = 1024, 288, 60
OP = 124                           # ~2.07 s total (extended for letter tail)

SCALE  = 20.5
ICON_W = ICON_H = 840
HPNG_W, HPNG_H  = 3753, 840

ICON_POS   = [131, 144]
CENTER_POS = [512, 144]
ICON_ANC   = [420, 420]

TEXT_POS = [430, 144]
TEXT_ANC = [HPNG_W / 2, HPNG_H / 2]

CORNER_RADIUS = 179
PURPLE_BG = [0.4510, 0.1137, 0.9843, 1]
WHITE_BG  = [1.0,    1.0,    1.0,    1]

# ── Letter column bounds (PNG x-space) ────────────────────────────────────
LETTERS = ['T', 'o', 'p', 'v', 'i', 'e', 'w']
LETTER_COLS = [
    (1087, 1492),
    (1492, 1892),
    (1892, 2293),
    (2293, 2664),
    (2664, 2862),
    (2862, 3246),
    (3246, 3752),
]

# ── Timing (frames @ 60 fps) ──────────────────────────────────────────────
# Phase 1 — outer box scales at center, longer settle for a weightier feel
ICON_SCALE_PEAK = 14       # peak a touch later
ICON_SCALE_END  = 26       # 18→26: extra 8 frames of settle (+0.13 s)

# Phase 2 — inner graphic grows, overlapping the outer settle
INNER_GROW_S    = 18       # starts as outer is past peak
INNER_GROW_PEAK = 30       # mild overshoot peak
INNER_GROW_END  = 38       # settles into the hold beat

# Beat — finished icon holds at center before sliding
HOLD_END = 46              # pause 8 frames after settle (~0.13 s)

# Phase 3 — icon slides left
ICON_MOVE_S = HOLD_END
ICON_MOVE_E = HOLD_END + 20   # 66

# Icon sparkle (right after icon arrives)
ICON_SPA_S    = 68
ICON_SPA_PEAK = 78

# Phase 4 — word pulled out from behind the icon.
# Word slide ends WITH the icon (no trailing drift after the lockup arrives).
# The wipe matte may continue a few frames longer to finish revealing the
# tail letters on a stationary word — that reads as "done", not "still moving".
TEXT_SLIDE_S = ICON_MOVE_S
TEXT_SLIDE_E = ICON_MOVE_E
TEXT_SLIDE_D = 0     # X slide handled entirely by the rig parent; 0 here keeps mattes aligned
WIPE_S       = ICON_MOVE_S
WIPE_E       = ICON_MOVE_E + 6

# Per-letter stagger rise (T first, w last).
LETTER_RISE    = 36   # comp px — larger travel so the rise reads clearly
LETTER_DUR     = 16   # slightly longer so the bigger move is visible
LETTER_FADE    = 3
LETTER_FIRST   = ICON_MOVE_S + 4
LETTER_STAGGER = 4
T_STARTS = [LETTER_FIRST + i * LETTER_STAGGER for i in range(7)]

# Word sparkle (after last letter lands)
WORD_SPA_S    = T_STARTS[-1] + LETTER_DUR + 4
WORD_SPA_PEAK = WORD_SPA_S + 10

# ── Sparkle positions ─────────────────────────────────────────────────────
ICON_STAR = [
    ICON_POS[0] + (310.9 - ICON_ANC[0]) * SCALE / 100,
    ICON_POS[1] + (259.6 - ICON_ANC[1]) * SCALE / 100,
]
WORD_STAR = [
    TEXT_POS[0] + (2765.0 - TEXT_ANC[0]) * SCALE / 100,
    TEXT_POS[1] + (157.7  - TEXT_ANC[1]) * SCALE / 100,
]

# ── Easing helpers ────────────────────────────────────────────────────────
def kf(t, s, ox=0.5, ix=None, oy=0.0, iy=1.0):
    """Keyframe with cubic-bezier easing.
    ox/oy = outgoing handle, ix/iy = incoming handle of the NEXT segment.
    ix defaults to mirror (1-ox)."""
    if ix is None: ix = 1 - ox
    return {"t": t, "s": list(s),
            "o": {"x": [ox], "y": [oy]},
            "i": {"x": [ix], "y": [iy]}}

def gt():
    return {"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},
            "s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},
            "sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}

def star_path(r):
    h = r * 0.55
    v = [[0,-r],[r,0],[0,r],[-r,0]]
    t = [[0,h],[-h,0],[0,-h],[h,0]]
    return {"c":True,"v":v,"i":t,"o":t}

# ── Shared keyframe builders ──────────────────────────────────────────────
def icon_scale_kfs():
    """Outer box — expo-out launch with one mild overshoot (104%), then a
    long, soft settle. Kept subtle so it reads as 'arrive', not 'bounce'."""
    S = SCALE
    return [
        kf(0,               [S*0.01, S*0.01, 100], ox=0.05, ix=0.20),
        kf(ICON_SCALE_PEAK, [S*1.04, S*1.04, 100], ox=0.35, ix=0.35),
        {"t": ICON_SCALE_END, "s": [S, S, 100]},
    ]

def inner_scale_kfs():
    """Inner graphic grow — starts while the outer box is still settling so
    both read as one continuous gesture. Mild 106% overshoot, soft settle."""
    S = SCALE
    return [
        kf(0,               [0.01, 0.01, 100]),
        # hold at ~0 until the outer box has nearly landed
        kf(INNER_GROW_S,    [0.01, 0.01, 100], ox=0.15, ix=0.30),
        kf(INNER_GROW_PEAK, [S*1.06, S*1.06, 100], ox=0.35, ix=0.35),
        {"t": INNER_GROW_END, "s": [S, S, 100]},
    ]

def icon_pos_kfs():
    """Holds at CENTER_POS, then glides left: fast launch, long soft landing."""
    return [
        kf(0,           CENTER_POS + [0]),
        kf(ICON_MOVE_S, CENTER_POS + [0], ox=0.55, ix=0.10),
        {"t": ICON_MOVE_E, "s": ICON_POS + [0]},
    ]

SLIDE_DX = CENTER_POS[0] - ICON_POS[0]   # 381 — distance the lockup travels

def rig_pos_kfs():
    """Text rig: starts shifted right by SLIDE_DX and glides to 0 with the
    exact same timing/easing as the icon, so icon + text move as one lockup
    and keep a constant gap (no collision while letters appear)."""
    return [
        kf(0,           [SLIDE_DX, 0, 0]),
        kf(ICON_MOVE_S, [SLIDE_DX, 0, 0], ox=0.55, ix=0.10),
        {"t": ICON_MOVE_E, "s": [0, 0, 0]},
    ]

# ── Layer builders ────────────────────────────────────────────────────────

def layer_bg(ind):
    return {"ddd":0,"ind":ind,"ty":4,"nm":"bg","sr":1,
            "ks":{"o":{"a":0,"k":100},"r":{"a":0,"k":0},
                  "p":{"a":0,"k":[W/2, H/2, 0]},"a":{"a":0,"k":[0,0,0]},
                  "s":{"a":0,"k":[100,100,100]}},
            "ao":0,
            "shapes":[{"ty":"gr","nm":"bg","it":[
                {"ty":"rc","p":{"a":0,"k":[0,0]},"s":{"a":0,"k":[W,H]},"r":{"a":0,"k":0}},
                {"ty":"fl","c":{"sid":"bgColor"},"o":{"a":0,"k":100},"r":1},
                gt()]}],
            "ip":0,"op":OP,"st":0,"bm":0}


def layer_icon_box(ind, bg_color, tt=None):
    """Outer rounded rect — scale bounce at center, then slides left.
    Pass tt=2 to receive an inverted-alpha matte (white version: the growing
    inner graphic carves transparent holes out of this box)."""
    layer = {"ddd":0,"ind":ind,"ty":4,"nm":"icon_box","sr":1,
            "ks":{"o":{"a":0,"k":100},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":icon_pos_kfs()},
                  "a":{"a":0,"k":ICON_ANC+[0]},
                  "s":{"a":1,"k":icon_scale_kfs()}},
            "ao":0,
            "shapes":[{"ty":"gr","nm":"box_grp","it":[
                {"ty":"rc","p":{"a":0,"k":list(ICON_ANC)},
                 "s":{"a":0,"k":[ICON_W, ICON_H]},
                 "r":{"a":0,"k":CORNER_RADIUS}},
                {"ty":"fl","c":{"a":0,"k":list(bg_color)},"o":{"a":0,"k":100},"r":1},
                gt()]}],
            "ip":0,"op":OP,"st":0,"bm":0}
    if tt is not None:
        layer["tt"] = tt
    return layer


def layer_icon_inner(ind, ref_id, td=None):
    """Inner graphic image — springs from 0 after outer box settles.
    With td=1 it acts as the matte source instead of being drawn."""
    layer = {"ddd":0,"ind":ind,"ty":2,"nm":"icon_inner","refId":ref_id,"sr":1,
            "ks":{"o":{"a":0,"k":100},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":icon_pos_kfs()},
                  "a":{"a":0,"k":ICON_ANC+[0]},
                  "s":{"a":1,"k":inner_scale_kfs()}},
            "ao":0,"ip":0,"op":OP,"st":0,"bm":0}
    if td is not None:
        layer["td"] = td
    return layer


# Icon geometry in rig space: the rig and the icon share identical motion,
# so inside the rig the icon is STATIC at ICON_POS. The reveal edge sits a
# few px inside the icon's right edge (icon is drawn above and hides the seam).
ICON_HALF_W  = ICON_W * SCALE / 100 / 2          # ≈ 86
REVEAL_EDGE  = ICON_POS[0] + ICON_HALF_W - 8     # ≈ 209


def layer_text_rig(ind):
    """Invisible null that carries the word + reveal matte: the whole text
    assembly glides left in lockstep with the icon."""
    return {"ddd":0,"ind":ind,"ty":3,"nm":"text_rig","sr":1,
            "ks":{"o":{"a":0,"k":0},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":rig_pos_kfs()},
                  "a":{"a":0,"k":[0,0,0]},
                  "s":{"a":0,"k":[100,100,100]}},
            "ao":0,"ip":0,"op":OP,"st":0,"bm":0}


def reveal_matte_layer(ind, parent):
    """Wide rect matte whose RIGHT edge sweeps rightward from the icon's edge
    (position-only animation): the word is revealed left→right, T first.
    At rest the matte's LEFT edge parks at the icon's right edge, permanently
    clipping the icon embedded in the horizontal lockup PNG."""
    # Width ≈ word width + margin: the sweep speed then matches the word, so
    # letters are revealed progressively instead of all at once.
    matte_w = 700
    # start: right edge at REVEAL_EDGE (word fully hidden)
    # end  : left edge at REVEAL_EDGE (word fully shown, icon area clipped)
    cx_start = REVEAL_EDGE - matte_w / 2
    cx_end   = REVEAL_EDGE + matte_w / 2
    # gentle launch (low ox) → T is eased out, not snapped; soft landing
    p_kfs = [
        kf(0,      [cx_start, H/2, 0]),
        kf(WIPE_S, [cx_start, H/2, 0], ox=0.25, ix=0.12),
        {"t": WIPE_E, "s": [cx_end, H/2, 0]},
    ]
    return {"ddd":0,"ind":ind,"ty":4,"nm":"reveal_matte","td":1,"sr":1,
            "parent":parent,
            "ks":{"o":{"a":0,"k":100},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":p_kfs},
                  "a":{"a":0,"k":[0,0,0]},
                  "s":{"a":0,"k":[100,100,100]}},
            "ao":0,
            "shapes":[{"ty":"gr","nm":"reveal_rect","it":[
                {"ty":"rc","p":{"a":0,"k":[0,0]},
                 "s":{"a":0,"k":[matte_w, H + 10]},
                 "r":{"a":0,"k":0}},
                {"ty":"fl","c":{"a":0,"k":[1,1,1,1]},"o":{"a":0,"k":100},"r":1},
                gt()]}],
            "ip":0,"op":OP,"st":0,"bm":0}


# The horizontal lockup PNG embeds the icon at its left (x 0..~840). Crop it
# off so the word layer contains ONLY the letters — otherwise the embedded
# icon peeks out during the wipe.
WORD_CROP_X = 1040


def word_pos_x(img_w):
    """Comp x for the cropped word so letters land exactly where the
    full-lockup math put them."""
    crop_cx = (WORD_CROP_X + img_w) / 2
    return TEXT_POS[0] + (crop_cx - TEXT_ANC[0]) * SCALE / 100


def letter_y_pos_kfs(t0, t1, x):
    """Shared Y-rise keyframes — matte and word PNG must move together or the
    column clip slides over the wrong pixels during the rise."""
    return [
        kf(0,  [x, TEXT_POS[1] + LETTER_RISE, 0]),
        # Strong ease-out: most of the 36px travel happens in the first half
        kf(t0, [x, TEXT_POS[1] + LETTER_RISE, 0], ox=0.18, ix=0.04),
        {"t": t1, "s": [x, TEXT_POS[1], 0]},
    ]


def letter_col_matte(ind, letter_idx, parent):
    """Column clip matte (td=1) — Y animates in sync with the word PNG below."""
    raw_xs, raw_xe = LETTER_COLS[letter_idx]
    col_w_png = raw_xe - raw_xs
    col_cx_png = (raw_xs + raw_xe) / 2
    cx_rig = TEXT_POS[0] + (col_cx_png - TEXT_ANC[0]) * SCALE / 100
    w_comp  = col_w_png * SCALE / 100
    letter  = LETTERS[letter_idx]
    t0 = T_STARTS[letter_idx]
    t1 = t0 + LETTER_DUR
    return {"ddd":0,"ind":ind,"ty":4,"nm":f"col_{letter}","td":1,"sr":1,
            "parent":parent,
            "ks":{"o":{"a":0,"k":100},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":letter_y_pos_kfs(t0, t1, cx_rig)},
                  "a":{"a":0,"k":[0,0,0]},
                  "s":{"a":0,"k":[100,100,100]}},
            "ao":0,
            "shapes":[{"ty":"gr","nm":f"col_rect_{letter}","it":[
                {"ty":"rc","p":{"a":0,"k":[0,0]},
                 "s":{"a":0,"k":[w_comp, H + 20]},
                 "r":{"a":0,"k":0}},
                {"ty":"fl","c":{"a":0,"k":[1,1,1,1]},"o":{"a":0,"k":100},"r":1},
                gt()]}],
            "ip":0,"op":OP,"st":0,"bm":0}


def letter_word_layer(ind, letter_idx, ref_id, crop_w, crop_h, pos_x, parent):
    """Cropped word PNG clipped to one column by the matte above.
    Matte and PNG share identical Y-rise keyframes."""
    t0 = T_STARTS[letter_idx]
    t1 = t0 + LETTER_DUR
    p_kfs = letter_y_pos_kfs(t0, t1, pos_x)
    # Opacity: snap in within 3 frames, then letter is fully visible for the
    # remaining ~11 frames of upward travel.
    o_kfs = [
        kf(t0,               [0],   ox=0.20),
        kf(t0 + LETTER_FADE, [100], ox=0.30),
        {"t": OP, "s": [100]},
    ]
    letter = LETTERS[letter_idx]
    return {"ddd":0,"ind":ind,"ty":2,"nm":f"letter_{letter}",
            "refId":ref_id,"sr":1,"tt":1,"parent":parent,
            "ks":{"o":{"a":1,"k":o_kfs},"r":{"a":0,"k":0},
                  "p":{"a":1,"k":p_kfs},
                  "a":{"a":0,"k":[crop_w/2, crop_h/2, 0]},
                  "s":{"a":0,"k":[SCALE, SCALE, 100]}},
            "ao":0,"ip":0,"op":OP,"st":0,"bm":0}


def layer_sparkle(ind, name, cx, cy, fill, t_start, t_peak,
                  r_start=-45, r_end=0, radius=13):
    """4-point star twinkle — scale + rotate + opacity only.
    `fill` is either a color list or {"sid": ...} slot reference."""
    t_fade = t_peak + 12
    s_kfs = [
        kf(t_start, [0,   0,   100], ox=0.15, ix=0.20),
        kf(t_peak,  [115, 115, 100], ox=0.40, ix=0.30),
        kf(t_fade,  [75,  75,  100]),
        {"t": t_fade + 8, "s": [75, 75, 100]},
    ]
    o_kfs = [
        kf(t_start,     [0],   ox=0.30),
        kf(t_start + 4, [100], ox=0.30),
        kf(t_peak + 8,  [0]),
        {"t": t_fade + 8, "s": [0]},
    ]
    r_kfs = [kf(t_start, [r_start], ox=0.20, ix=0.20), {"t": t_peak, "s": [r_end]}]
    fill_prop = fill if isinstance(fill, dict) else {"a":0,"k":list(fill)}
    return {"ddd":0,"ind":ind,"ty":4,"nm":name,"sr":1,
            "ks":{"o":{"a":1,"k":o_kfs},"r":{"a":1,"k":r_kfs},
                  "p":{"a":0,"k":[cx, cy, 0]},
                  "a":{"a":0,"k":[0,0,0]},
                  "s":{"a":1,"k":s_kfs}},
            "ao":0,
            "shapes":[{"ty":"gr","nm":name+"_grp","it":[
                {"ty":"sh","nm":"star","ks":{"a":0,"k":star_path(radius)}},
                {"ty":"fl","c":fill_prop,"o":{"a":0,"k":100},"r":1},
                gt()]}],
            "ip":0,"op":OP,"st":0,"bm":0}


# ── Main generator ────────────────────────────────────────────────────────

def gen(version):
    purple = (version == "purple")

    inner_path = LOTTIE / "inner_purple.png"   # alpha shape shared by both
    text_path  = PNG_DIR / f"Horizontal_{'Purple' if purple else 'White'}.png"

    # Crop the embedded icon off the horizontal lockup → word-only PNG
    with Image.open(text_path) as im:
        tw, th = im.size
        word_img = im.crop((WORD_CROP_X, 0, tw, th))
        buf = io.BytesIO()
        word_img.save(buf, format="PNG")
        word_b64 = base64.b64encode(buf.getvalue()).decode()
        ww, wh = word_img.size

    inner_b64 = base64.b64encode(inner_path.read_bytes()).decode()
    word_ref, inner_ref = f"word_{version}", "inner_shape"

    assets = [
        {"id": word_ref,  "w": ww,     "h": wh,     "u":"", "p": f"data:image/png;base64,{word_b64}",  "e": 1},
        {"id": inner_ref, "w": ICON_W, "h": ICON_H, "u":"", "p": f"data:image/png;base64,{inner_b64}", "e": 1},
    ]
    slots = {"bgColor": {"p": {"a":0, "k": [1,1,1,1] if purple else [0.055,0.055,0.055,1]}}}

    box_color    = PURPLE_BG if purple else WHITE_BG
    sparkle_icon = [1,1,1,1] if purple else {"sid": "bgColor"}
    sparkle_word = [0,0,0,1] if purple else [1,1,1,1]

    layers = []
    ind = 1

    layers.append(layer_sparkle(ind, "word_sparkle",
                                WORD_STAR[0], WORD_STAR[1], sparkle_word,
                                WORD_SPA_S, WORD_SPA_PEAK, r_start=-45, r_end=0, radius=14))
    ind += 1

    layers.append(layer_sparkle(ind, "icon_sparkle",
                                ICON_STAR[0], ICON_STAR[1], sparkle_icon,
                                ICON_SPA_S, ICON_SPA_PEAK, r_start=-30, r_end=0, radius=11))
    ind += 1

    # Icon ABOVE the word so the word visibly slides out from BEHIND it
    if purple:
        # White inner PNG drawn on top of the purple box, growing from 0.
        layers.append(layer_icon_inner(ind, inner_ref))
        ind += 1
        layers.append(layer_icon_box(ind, box_color))
        ind += 1
    else:
        # Inner shape acts as an inverted-alpha matte: as it grows it carves
        # transparent holes out of the white box, letting the page background
        # show through (matches the punched-out Symbol_White design).
        layers.append(layer_icon_inner(ind, inner_ref, td=1))
        ind += 1
        layers.append(layer_icon_box(ind, box_color, tt=2))
        ind += 1

    rig_ind = ind
    layers.append(layer_text_rig(rig_ind))
    ind += 1

    # Per-letter column matte + Y-rise word PNG pairs (w→T order, topmost first).
    # Each letter's column matte clips the full word PNG to just that glyph;
    # opacity + Y-rise stagger creates the left→right sequential reveal.
    pos_x = word_pos_x(tw)
    for li in reversed(range(7)):
        layers.append(letter_col_matte(ind, li, rig_ind))
        ind += 1
        layers.append(letter_word_layer(ind, li, word_ref, ww, wh, pos_x, rig_ind))
        ind += 1

    layers.append(layer_bg(ind))

    return {"v":"5.7.0","fr":FR,"ip":0,"op":OP,"w":W,"h":H,
            "nm":f"Topview logo {version}","ddd":0,
            "assets":assets,"slots":slots,"layers":layers}


# ── Write output ──────────────────────────────────────────────────────────
controls = {"controls":[{"sid":"bgColor","label":"Background color"}]}

for version in ("purple", "white"):
    doc = gen(version)
    s = json.dumps(doc, separators=(',',':'))
    assert json.loads(s), "JSON round-trip failed"

    preview_name = "lottie.json" if version == "purple" else "lottie-white.json"
    (PREVIEW / preview_name).write_text(s, encoding="utf-8")
    (PREVIEW / "controls.json").write_text(json.dumps(controls, indent=2), encoding="utf-8")

    (OUTPUT / f"topview-logo-{version}.json").write_text(s, encoding="utf-8")
    (OUTPUT / f"topview-logo-{version}-controls.json").write_text(
        json.dumps(controls, indent=2), encoding="utf-8")

    print(f"{version}: {len(doc['layers'])} layers, {(PREVIEW/preview_name).stat().st_size//1024}KB")
    print(f"  outer  : F0→F{ICON_SCALE_END} bounce | inner grow F{ICON_SCALE_END}→F{INNER_GROW_END}"
          f" ({'overlay' if version=='purple' else 'inverted matte'})")
    print(f"  slide  : icon F{ICON_MOVE_S}→F{ICON_MOVE_E} | word F{TEXT_SLIDE_S}→F{TEXT_SLIDE_E}"
          f" (slide-out {TEXT_SLIDE_D}px, edge {REVEAL_EDGE:.0f})  OP={OP}")

print("\nDone.")
