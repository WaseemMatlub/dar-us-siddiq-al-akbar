"""Builds the 3D children (tools/kids3d/buddy.js and app.js) into one small file that the app loads only when it is needed.
Usage: python3 tools/build_kids3d.py [folder with node_modules that has three and esbuild]"""
import sys, os, re, shutil, subprocess, hashlib
work = sys.argv[1] if len(sys.argv) > 1 else "/tmp/k3"
for a, b in (("tools/kids3d/buddy.js", "buddy.js"), ("tools/kids3d/app.js", "appk.js")): shutil.copy(a, f"{work}/{b}")
subprocess.run(["npx", "esbuild", "appk.js", "--bundle", "--minify", "--format=iife", "--global-name=K3", "--outfile=kids.js", "--log-level=error"], cwd=work, check=True)
b = open(f"{work}/kids.js", "rb").read(); h = hashlib.md5(b).hexdigest()[:8]; os.makedirs("data/3d", exist_ok=True)
for f in os.listdir("data/3d"): os.remove("data/3d/" + f)
open(f"data/3d/kids-{h}.js", "wb").write(b)
s = open("index.html", encoding="utf-8").read(); s, n = re.subn(r'data/3d/kids-[0-9a-f]+\.js', f"data/3d/kids-{h}.js", s); assert n == 1, n
open("index.html", "w", encoding="utf-8").write(s); print("kids", h, len(b))
