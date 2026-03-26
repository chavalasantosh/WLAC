import json, os

d = os.path.join(os.path.dirname(__file__), "app", "data", "languages")
total = 0
for f in sorted(os.listdir(d)):
    if f.endswith(".json"):
        with open(os.path.join(d, f), encoding="utf-8") as fh:
            count = len(json.load(fh))
            total += count
            print(f"  {f}: {count}")
print(f"\nTOTAL: {total}")
