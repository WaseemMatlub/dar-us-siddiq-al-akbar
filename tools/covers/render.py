"""Draws every Library cover (draw.js) and saves data/covers/<id>.webp.
   python3 tools/covers/render.py [id,id…]   needs: playwright, pillow, numpy, and the open fonts Amiri, Aref Ruqaa and Reem Kufi (npm @fontsource) in FONTS."""
import base64, io, json, os, sys
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", ".."); FONTS = os.environ.get("FONTS", "/tmp/cov/node_modules/@fontsource")
OUT = os.environ.get("OUT", os.path.join(ROOT, "data", "covers")); BOOKS = {b["id"]: b for b in json.load(open(os.path.join(HERE, "books.json"), encoding="utf8"))}

# ground, deep, second colour, third colour
PAL = {
 "green": ("#14493A", "#0B2E25", "#7A1F2B", "#1E4F7A"), "bottle": ("#0F3D3E", "#082728", "#8A5A1E", "#7A1F2B"), "emerald": ("#1B5E4B", "#0E3A2E", "#173A63", "#8A2F2F"),
 "navy": ("#1A3157", "#0F1E38", "#7A1F2B", "#1D6A6A"), "royal": ("#23457F", "#142A52", "#8A5A1E", "#7A1F2B"), "midnight": ("#141E33", "#0A1020", "#1F5B5B", "#7A1F2B"),
 "maroon": ("#661E2C", "#40101A", "#173A5E", "#1F5B45"), "crimson": ("#84222B", "#50121A", "#143C3C", "#8A5A1E"), "wine": ("#4A1830", "#2C0C1C", "#1F5B5B", "#8A5A1E"),
 "tan": ("#8A5426", "#54300F", "#173A5E", "#1F5B45"), "umber": ("#54331B", "#331D0D", "#7A1F2B", "#1F5B5B"), "chestnut": ("#6E3519", "#431D0B", "#14473F", "#1D3F7A"),
 "teal": ("#10565E", "#08353B", "#7A1F2B", "#C08A2E"), "plum": ("#4B2550", "#2D1331", "#1F5B5B", "#8A5A1E"), "olive": ("#4A5122", "#2B3011", "#6E2A1C", "#173A5E"),
 "forest": ("#2B4A2A", "#172C17", "#7A3A16", "#7A1F2B"), "slate": ("#33435A", "#1D2838", "#7A3A16", "#1F5B5B"), "black": ("#1B1A1C", "#0C0B0D", "#6A1A22", "#8A5A1E"), "indigo": ("#2E2F66", "#191A3D", "#7A1F2B", "#1D6A6A"),
}
# every book by hand: binding, palette, variation. Neighbours on a shelf never share a binding.
PLAN = {
 # Aqeedah
 "t_tahawiyya":("medallion","green",0), "t_umm":("mihrab","teal",1), "t_jawhara":("shamsa","navy",0), "t_fiqhakbar":("opus","maroon",1), "t_iqtisad":("girih","bottle",0), "t_milal":("marble","indigo",1),
 # Fiqh
 "t_risala_m":("girih","tan",1), "t_minhaj":("medallion","royal",2), "t_umda":("tile","olive",1), "t_nur":("mihrab","navy",0), "t_maraqi":("page","royal",0), "t_quduri":("girih","crimson",1), "t_majalla":("tooled","umber",0), "t_ikhtiyar":("medallion","bottle",1), "t_tuhfa":("tile","royal",1), "t_kanz":("shamsa","maroon",1), "t_hidaya":("opus","green",0), "t_tabyin":("band","navy",0), "t_badai":("girih","wine",2), "t_radd":("opus","midnight",1), "t_mabsut":("tooled","crimson",1), "t_ridwi":("shamsa","emerald",1),
 # Hadith
 "t_arbain":("shamsa","maroon",2), "t_riyad":("mihrab","emerald",2), "t_nuzha":("marble","crimson",0), "t_bayquniyya":("page","maroon",1), "t_tajrid":("girih","navy",0), "t_muwatta":("opus","chestnut",0), "t_sharhmaani":("band","wine",1), "t_muslim":("medallion","maroon",2), "t_bukhari":("opus","navy",1), "t_abudawud":("tile","emerald",0), "t_tirmidhi":("shamsa","plum",0), "t_nasai":("tooled","teal",2), "t_ibnmajah":("girih","tan",1), "t_mishkat":("mihrab","midnight",0),
 # Tafsir
 "t_nasafi":("medallion","teal",3), "t_baydawi":("page","bottle",2), "t_jalalayn":("opus","crimson",1),
 # Tajweed
 "t_tibyan":("band","emerald",2), "t_jazariyya":("tile","teal",2), "t_tamhid":("shamsa","chestnut",1), "t_shatibiyya":("medallion","indigo",1),
 # Seerah
 "t_fusul":("tooled","green",1), "t_nawawi_seerah":("page","plum",0), "t_burda":("medallion","emerald",0), "t_nuryaqin":("shamsa","bottle",1), "t_shamail":("mihrab","maroon",1), "t_shifa":("girih","green",0), "t_husn_maqsid":("band","crimson",0), "t_ibnhisham":("opus","umber",1),
 # Usul
 "t_shashi":("marble","navy",1), "t_manar":("mihrab","slate",2), "t_usul_sarakhsi":("tooled","midnight",1), "t_mizan_usul":("page","slate",1), "t_tawdih":("girih","chestnut",2),
 # Tasawwuf
 "t_adhkar":("shamsa","olive",2), "t_ayyuha":("page","forest",0), "t_munqidh":("tooled","chestnut",2), "t_bidaya":("mihrab","forest",0), "t_risala":("opus","olive",0), "t_taarruf":("marble","green",0), "t_hikam":("medallion","midnight",2), "t_kashf":("tile","forest",0), "t_qut":("band","maroon",1), "t_ihya":("opus","emerald",1), "t_ghunya":("girih","olive",1),
 # History, Signs
 "t_qisas":("mihrab","umber",1), "t_tarikh_khulafa":("tooled","black",0), "t_tadhkira":("opus","black",0), "t_nihaya_fitan":("girih","maroon",2), "t_fitan":("marble","umber",1),
 # Arabic
 "t_ajurrum":("page","chestnut",1), "t_nahwmir":("tooled","tan",0), "t_azhari":("medallion","chestnut",1), "t_miatamil":("marble","tan",0), "t_hidayatnahw":("shamsa","slate",0), "t_mukhtar":("opus","tan",0), "t_qatr":("mihrab","tan",2), "t_kafiya":("tile","navy",1), "t_maqamat":("page","umber",2), "t_maqayis":("girih","umber",0), "t_lubb":("band","tan",2), "t_mughni":("medallion","umber",3), "t_mukhtasar":("marble","teal",1), "t_talkhis":("shamsa","crimson",1), "t_alfiyya":("opus","royal",1),
 # lesson books
 "arabic1":("girih","tan",0), "arabic2":("girih","chestnut",0), "arabic3":("girih","emerald",0), "signs":("mihrab","black",0), "sarf":("page","tan",1), "w_quran":("shamsa","emerald",0), "juz_amma":("medallion","royal",1), "irab":("tile","chestnut",0),
 # added 24 December 2026: the other three schools, and more of every subject
 "t_safina":("shamsa","teal",1), "t_abushuja":("page","royal",2), "t_hadramiyya":("tile","teal",1), "t_fath_qarib":("opus","royal",2), "t_umdat_salik":("mihrab","bottle",1), "t_muhadhdhab":("girih","navy",1), "t_umm_shafii":("tooled","midnight",0),
 "t_akhdari":("medallion","olive",1), "t_qawanin":("tile","forest",1), "t_khalil":("shamsa","green",1), "t_bidayat_mujtahid":("opus","forest",1), "t_mudawwana":("band","olive",1),
 "t_akhsar":("mihrab","plum",1), "t_dalil_talib":("girih","plum",1), "t_zad_mustaqni":("medallion","wine",2), "t_khiraqi":("page","wine",0), "t_kafi":("opus","plum",0), "t_tuhfat_muluk":("page","emerald",1), "t_lubab":("band","crimson",2),
 "t_waraqat":("tile","slate",1), "t_mahalli_waraqat":("medallion","slate",1), "t_luma":("shamsa","slate",2), "t_rawda":("opus","slate",1), "t_risala_shafii":("medallion","indigo",2), "t_kashf_asrar":("band","midnight",1),
 "t_luma_ashari":("page","navy",2), "t_farq":("tooled","bottle",1), "t_tabyin_kadhib":("tile","navy",2), "t_tawhid_maturidi":("medallion","bottle",3), "t_mawaqif":("opus","teal",2),
 "t_mustarshidin":("tile","olive",2), "t_tabaqat_sufiyya":("shamsa","forest",1), "t_qawaid_tasawwuf":("girih","forest",2), "t_manazil":("band","green",2), "t_mishkat_anwar":("mihrab","royal",2), "t_awarif":("page","olive",2), "t_sirr_asrar":("medallion","black",1),
 "t_durra":("mihrab","teal",2), "t_tayyiba":("opus","indigo",1), "t_itqan":("girih","teal",2), "t_tadrib":("page","crimson",2), "t_ibnaqil":("tile","tan",1), "t_khasais_kubra":("marble","emerald",1), "t_mawahib":("medallion","green",2), "t_saadat_darayn":("shamsa","emerald",2),
 # Mantiq
 "t_isaghuji":("girih","indigo",2), "t_tarifat":("page","indigo",1),
}
def hexrgb(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], float)
def marble(kind, pal, seed):
    """Combed or stone-patterned marbled paper."""
    k = 2; w, h = 400, 580; y, x = np.mgrid[0:h:1/k, 0:w:1/k].astype(float); r = np.random.default_rng(seed); cols = np.array([hexrgb(c) for c in ("#EDE0BE", pal[0], "#C99B45", pal[2], pal[3])])
    if kind == 0:                                   # nonpareil: drawn stripes pulled by a fine comb, never quite even
        n = np.floor(x / 21).astype(int); q = (x / 21) % 1; am = r.uniform(20, 34, 40)[n]; sh = r.uniform(-7, 7, 40)[n]; e = np.abs(q - .5) * 2
        u = y + am * (1 - e ** 2.6) + sh * (1 - e ** 2) + 6 * np.sin(y / 47 + x / 80) + 4 * np.sin(x / 61 - y / 33); W = np.array([9, 4, 2, 6, 3, 8, 2, 5, 3, 7]); C = np.array([1, 0, 2, 3, 0, 1, 2, 4, 0, 1]); t = u % W.sum(); im = cols[C[np.searchsorted(np.cumsum(W), t, side="right").clip(0, 9)]]
    else:                                           # stone: drops of colour with fine veins between them
        im = np.broadcast_to(cols[1], y.shape + (3,)).copy(); xx = x + 7 * np.sin(y / 33) + 4 * np.sin(x / 19 + y / 27); yy = y + 7 * np.cos(x / 29) + 3 * np.sin(y / 15 + x / 41)
        for _ in range(520):
            R = r.choice([5, 9, 15, 24], p=[.35, .32, .22, .11]) * r.uniform(.8, 1.2); a = r.uniform(0, 3.14); u, v = xx - r.uniform(-20, w + 20), yy - r.uniform(-20, h + 20); d = np.hypot((u * np.cos(a) + v * np.sin(a)), (v * np.cos(a) - u * np.sin(a)) * r.uniform(1.1, 1.5)) / R
            im[d < 1] = cols[r.choice([0, 2, 0])]; im[d < 1 - 1.3 / R] = cols[r.choice([0, 1, 1, 3, 4])]
    im = im.reshape(h, k, w, k, 3).mean((1, 3)) + r.normal(0, 2.5, (h, w, 3)); b = io.BytesIO(); Image.fromarray(im.clip(0, 255).astype("uint8")).save(b, "PNG"); return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()
def main():
    ids = sys.argv[1].split(",") if len(sys.argv) > 1 and sys.argv[1] else list(PLAN); os.makedirs(os.path.join(OUT, "s"), exist_ok=True)
    miss = set(BOOKS) - set(PLAN); assert not miss, miss
    ff = lambda n, f, w: "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}" % (n, w, base64.b64encode(open(f"{FONTS}/{f}", "rb").read()).decode())
    css = ff("Amiri", "amiri/files/amiri-arabic-700-normal.woff2", 700) + ff("Aref Ruqaa", "aref-ruqaa/files/aref-ruqaa-arabic-700-normal.woff2", 700) + ff("Reem Kufi", "reem-kufi/files/reem-kufi-arabic-600-normal.woff2", 600)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 400, "height": 580}); pg.on("pageerror", lambda e: print("ERR", e))
        pg.set_content(f"<style>{css}body{{margin:0;background:#fff}}#o{{width:400px;height:580px;overflow:hidden}}svg{{display:block}}</style><p style='position:absolute;left:-999px'><i style=\"font:700 9px Amiri\">بِ</i><i style=\"font:700 9px 'Aref Ruqaa'\">بِ</i><i style=\"font:600 9px 'Reem Kufi'\">بِ</i></p><div id=o></div>")
        pg.add_script_tag(path=os.path.join(HERE, "draw.js")); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300); tot = 0
        for i in ids:
            k, pl, v = PLAN[i]; q = PAL[pl]; m = marble(v % 2, q, len(i) * 7 + v) if k == "marble" else ""
            pg.evaluate("([b,k,c,v,m])=>{window.MARBLE=[()=>m];document.querySelector('#o').innerHTML=cover(b,k,c,v)}", [BOOKS[i], k, {"b": q[0], "d": q[1], "x": q[2], "y": q[3]}, v, m])
            pg.wait_for_timeout(40); im = Image.open(io.BytesIO(pg.locator("#o").screenshot())).convert("RGB"); f = os.path.join(OUT, i + ".webp"); im.save(f, "WEBP", quality=80, method=6); tot += os.path.getsize(f)
            os.makedirs(os.path.join(OUT, "m"), exist_ok=True); im.resize((320, 464), Image.LANCZOS).save(os.path.join(OUT, "m", i + ".webp"), "WEBP", quality=72, method=6)   # shelf-size copy
            im.resize((132, 191), Image.LANCZOS).save(os.path.join(OUT, "s", i + ".webp"), "WEBP", quality=78, method=6)   # list-size copy, also kept for offline
        print(len(ids), "covers", tot // 1024, "KB"); b.close()
main()
