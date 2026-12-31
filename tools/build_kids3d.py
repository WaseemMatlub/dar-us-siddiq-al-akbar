"""Builds the 3D children (tools/kids3d/buddy.js and app.js) into one small file that the app loads only when it is needed.
Usage: python3 tools/build_kids3d.py [folder with node_modules that has three and esbuild]"""
import sys, os, re, shutil, subprocess, hashlib
work = sys.argv[1] if len(sys.argv) > 1 else "/tmp/k3"
for a, b in (("tools/kids3d/buddy.js", "buddy.js"), ("tools/kids3d/app.js", "appk.js"), ("tools/kids3d/places.js", "places.js"), ("tools/kids3d/sports.js", "sports.js"), ("tools/kids3d/ride.js", "ride.js"), ("tools/kids3d/fight.js", "fight.js"), ("tools/kids3d/world.js", "world.js"), ("tools/kids3d/explore.js", "explore.js"), ("tools/kids3d/nav.js", "nav.js"), ("tools/kids3d/dust.js", "dust.js"), ("tools/kids3d/house.js", "house.js"), ("tools/kids3d/beasts.js", "beasts.js"), ("tools/kids3d/rooms.js", "rooms.js"), ("tools/kids3d/range.js", "range.js")): shutil.copy(a, f"{work}/{b}")
subprocess.run(["npx", "esbuild", "appk.js", "--bundle", "--minify", "--format=iife", "--global-name=K3", "--outfile=kids.js", "--log-level=error"], cwd=work, check=True)
b = open(f"{work}/kids.js", "rb").read(); h = hashlib.md5(b).hexdigest()[:8]; os.makedirs("data/3d", exist_ok=True)
for f in os.listdir("data/3d"): os.remove("data/3d/" + f)
hb = open("tools/kids3d/horse.bin", "rb").read(); hh = hashlib.md5(hb).hexdigest()[:8]; open(f"data/3d/horse-{hh}.bin", "wb").write(hb)   # the horse, made by tools/horse3d.py
ab = open("tools/kids3d/animals.bin", "rb").read(); ah = hashlib.md5(ab).hexdigest()[:8]; open(f"data/3d/animals-{ah}.bin", "wb").write(ab)   # camels, sheep and goats, made by tools/animals3d.py
open(f"data/3d/kids-{h}.js", "wb").write(b)
s = open("index.html", encoding="utf-8").read(); s, n = re.subn(r'data/3d/kids-[0-9a-f]+\.js', f"data/3d/kids-{h}.js", s); assert n == 1, n
s, n = re.subn(r'data/3d/horse-[0-9a-f]+\.bin', f"data/3d/horse-{hh}.bin", s); assert n == 1, n
s, n = re.subn(r'data/3d/animals-[0-9a-f]+\.bin', f"data/3d/animals-{ah}.bin", s); assert n == 1, n
open("index.html", "w", encoding="utf-8").write(s); print("kids", h, len(b))
