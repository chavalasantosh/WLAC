from fastapi import FastAPI  # type: ignore
from fastapi.middleware.cors import CORSMiddleware  # type: ignore
from fastapi.responses import StreamingResponse  # type: ignore
import json
import glob
import os
import math
import io
from typing import Optional

app = FastAPI(title="WLAC API", docs_url="/docs", redoc_url="/redoc")

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load data into memory directly from JSON files
scripts_db: dict = {}
languages_db: dict = {}

try:
    for filepath in glob.glob("app/data/scripts/*.json"):
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, list):
                for item in data:
                    item["_type"] = "script"
                    scripts_db[item["code"]] = item
            elif isinstance(data, dict):
                data["_type"] = "script"
                scripts_db[data.get("code")] = data

    for filepath in glob.glob("app/data/languages/*.json"):
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, list):
                for item in data:
                    item["_type"] = "language"
                    languages_db[item["code"]] = item
            elif isinstance(data, dict):
                data["_type"] = "language"
                languages_db[data.get("code")] = data
except Exception as e:
    print(f"Warning: Failed to load some seed files: {e}")

print(f"✅ Loaded {len(scripts_db)} scripts, {len(languages_db)} languages")

def wrap(data):  # type: ignore
    """Wrap response in the standard WLAC envelope"""
    return {"success": True, "data": data, "meta": {"request_id": "mock_api", "timestamp": "now"}}

# ══════════════════════════════════════
#   STATS
# ══════════════════════════════════════
@app.get("/api/v1/stats")
def get_stats():
    langs = list(languages_db.values())
    scripts = list(scripts_db.values())
    
    endangered = [l for l in langs if l.get("status") not in ["safe", None]]
    speakers = sum(l.get("speakers", 0) for l in langs)
    
    regions: dict = {}
    for l in langs:
        r = l.get("region", "Unknown")
        if r not in regions:
            regions[r] = {"region": r, "language_count": 0, "total_speakers": 0}
        regions[r]["language_count"] += 1
        regions[r]["total_speakers"] += l.get("speakers", 0)

    # Status breakdown — count ALL statuses dynamically
    status_counts: dict = {}
    for l in langs:
        s = l.get("status", "unknown")
        status_counts[s] = status_counts.get(s, 0) + 1

    # Build family distribution
    families: dict = {}
    for l in langs:
        fam = l.get("family", "Unclassified")
        families[fam] = families.get(fam, 0) + 1
    family_list = sorted([{"family": k, "count": v} for k, v in families.items()], key=lambda x: x["count"], reverse=True)

    stats = {
        "status_breakdown": status_counts,
        "regions": list(regions.values()),
        "script_types": [
            {"type": t, "count": len([s for s in scripts if s.get("type") == t])}
            for t in set(s.get("type", "unknown") for s in scripts)
        ],
        "language_families": list(family_list[:20]),  # type: ignore
        "top_languages_by_speakers": list(sorted(langs, key=lambda x: x.get("speakers", 0), reverse=True)[:10]),  # type: ignore
        "total_languages": len(langs),
        "total_scripts": len(scripts),
        "total_speakers": speakers,
        "endangered_count": len(endangered)
    }
    return wrap(stats)

# ══════════════════════════════════════
#   SCRIPTS
# ══════════════════════════════════════
@app.get("/api/v1/scripts")
def list_scripts(page_size: int = 200):
    items = list(scripts_db.values())
    return wrap({"items": items, "total": len(items), "page": 1, "page_size": page_size, "total_pages": 1})

@app.get("/api/v1/scripts/{code}")
def get_script(code: str):
    return wrap(scripts_db.get(code))

@app.get("/api/v1/scripts/{code}/languages")
def get_script_languages(code: str):
    """Get all languages that use a given script."""
    matched = [l for l in languages_db.values() if l.get("script") == code]
    matched.sort(key=lambda x: x.get("speakers", 0), reverse=True)
    return wrap({"items": list(matched[:100]), "total": len(matched)})  # type: ignore

# ══════════════════════════════════════
#   LANGUAGES
# ══════════════════════════════════════
@app.get("/api/v1/languages")
def list_languages(
    page: int = 1,
    page_size: int = 50,
    region: Optional[str] = None,
    status: Optional[str] = None,
    sort_by: str = "name",
    sort_order: str = "asc",
):
    items = list(languages_db.values())
    
    # Filter
    if region:
        items = [i for i in items if i.get("region") == region]
    if status:
        items = [i for i in items if i.get("status") == status]
    
    # Sort
    reverse = sort_order == "desc"
    if sort_by == "speakers":
        items.sort(key=lambda x: x.get("speakers", 0), reverse=reverse)
    elif sort_by == "family":
        items.sort(key=lambda x: (x.get("family") or "").lower(), reverse=reverse)
    else:
        items.sort(key=lambda x: (x.get("name") or "").lower(), reverse=reverse)
    
    # Paginate
    total = len(items)
    total_pages = max(1, math.ceil(total / page_size))
    start = (page - 1) * page_size
    end = start + page_size
    page_items = list(items[start:end])  # type: ignore
    
    return wrap({
        "items": page_items,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
    })

@app.get("/api/v1/languages/{code}")
def get_language(code: str):
    return wrap(languages_db.get(code))

# ══════════════════════════════════════
#   SEARCH
# ══════════════════════════════════════
@app.get("/api/v1/search")
def search(q: str, page_size: int = 20):
    q_lower = q.lower()
    res = []
    # Search scripts
    for s in scripts_db.values():
        if (q_lower in s.get("name", "").lower() or
            q_lower in s.get("code", "").lower() or
            q_lower in s.get("group", "").lower() or
            q_lower in s.get("description", "").lower()):
            res.append(s)
    # Search languages — name, code, family, native_name, description
    for l in languages_db.values():
        if (q_lower in l.get("name", "").lower() or
            q_lower in l.get("code", "").lower() or
            q_lower in l.get("family", "").lower() or
            q_lower in l.get("native_name", "").lower() or
            q_lower in l.get("description", "").lower()):
            res.append(l)
    return wrap({"items": list(res[:page_size])})  # type: ignore

# ══════════════════════════════════════
#   EXPORT
# ══════════════════════════════════════
@app.get("/api/v1/export/stats")
def export_stats():
    return wrap({
        "formats": ["json", "csv"],
        "total_scripts": len(scripts_db),
        "total_languages": len(languages_db),
    })

@app.get("/api/v1/export/{fmt}")
def export_data(fmt: str, include: Optional[str] = "all"):
    """Export dataset as JSON or CSV."""
    data_out: dict = {}
    if include in ("all", "scripts"):
        data_out["scripts"] = list(scripts_db.values())
    if include in ("all", "languages"):
        data_out["languages"] = list(languages_db.values())
    
    if fmt == "json":
        content = json.dumps(data_out, ensure_ascii=False, indent=2)
        return StreamingResponse(
            io.BytesIO(content.encode("utf-8")),
            media_type="application/json",
            headers={"Content-Disposition": "attachment; filename=wlac_export.json"}
        )
    elif fmt == "csv":
        import csv
        output = io.StringIO()
        writer = csv.writer(output)
        # Languages CSV
        if "languages" in data_out:
            writer.writerow(["code", "name", "native_name", "script", "region", "family", "speakers", "status"])
            for l in data_out["languages"]:
                writer.writerow([l.get("code"), l.get("name"), l.get("native_name", ""), l.get("script", ""), l.get("region", ""), l.get("family", ""), l.get("speakers", 0), l.get("status", "")])
        content = output.getvalue()
        return StreamingResponse(
            io.BytesIO(content.encode("utf-8")),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=wlac_export.csv"}
        )
    elif fmt == "unicode":
        # Export all sample texts
        lines = []
        for s in scripts_db.values():
            if s.get("sample_text"):
                lines.append(f"[{s.get('name')}] {s.get('sample_text')}")
        for l in languages_db.values():
            if l.get("sample_sentence"):
                lines.append(f"[{l.get('name')}] {l.get('sample_sentence')}")
        content = "\n".join(lines)
        return StreamingResponse(
            io.BytesIO(content.encode("utf-8")),
            media_type="text/plain",
            headers={"Content-Disposition": "attachment; filename=wlac_unicode.txt"}
        )
    else:
        return wrap({"error": f"Unsupported format: {fmt}"})

if __name__ == "__main__":
    import uvicorn  # type: ignore
    uvicorn.run("mock_api:app", host="0.0.0.0", port=8000, reload=True)
