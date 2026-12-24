"""Henter et gratis foto fra Pexels og gemmer det i sitets format (1200 x 800).

Brug: python3 tools/photo.py <pexels-id> public/img/<navn>.jpg
Id'et er tallet sidst i fotoets adresse på pexels.com. Fotoet noteres i public/img/KILDER.md.
Se på billedet, før du bruger det: ingen kanyler, ingen ansigter, ingen før-og-efter, ingen varemærker.
"""
import sys, urllib.request, pathlib

pid, out = sys.argv[1], pathlib.Path(sys.argv[2])
url = f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
out.write_bytes(data)
log = out.parent / "KILDER.md"
lines = log.read_text(encoding="utf-8").splitlines() if log.exists() else ["# Billedkilder", "", "Fotos fra Pexels, brugt efter Pexels' licens.", ""]
lines = [l for l in lines if not l.startswith(f"- `{out.name}`")]
lines.append(f"- `{out.name}`: https://www.pexels.com/photo/{pid}/")
log.write_text("\n".join(lines) + "\n", encoding="utf-8")
print("skrev", out, len(data), "bytes")
