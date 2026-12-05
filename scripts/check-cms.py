#!/usr/bin/env python3
"""Fails if .pages.yml and src/data disagree (needs PyYAML). Run: python3 scripts/check-cms.py"""
import json, re, sys, yaml

errors = []

def check(value, field, where):
    if isinstance(value, list):
        for i, item in enumerate(value):
            check(item, field, f"{where}[{i}]")
    elif field.get("type") == "object":
        walk(value, field["fields"], where)
    elif isinstance(value, str) and value:
        pattern = field.get("pattern")
        if pattern and not re.search(pattern["regex"], value):
            errors.append(f"{where}: {value!r} does not match the pattern")
        if field.get("type") == "select" and value not in field["options"]["values"]:
            errors.append(f"{where}: {value!r} is not a select value")
        if field.get("type") in ("image", "file"):
            try:
                open("public" + value, "rb").close()
            except OSError:
                errors.append(f"{where}: missing file public{value}")

def walk(data, fields, where):
    known = {f["name"]: f for f in fields}
    for key, value in data.items():
        if key not in known:
            errors.append(f"{where}.{key}: not declared in .pages.yml")
        else:
            check(value, known[key], f"{where}.{key}")
    for name, field in known.items():
        if field.get("required") and not data.get(name):
            errors.append(f"{where}.{name}: required but empty")

config = yaml.safe_load(open(".pages.yml"))
for entry in config["content"]:
    data = json.load(open(entry["path"]))
    for i, item in enumerate(data if entry.get("list") else [data]):
        walk(item, entry["fields"], f"{entry['name']}[{i}]")

# the select values must be the groups the page renders
skills = next(e for e in config["content"] if e["name"] == "skills")
groups = next(f for f in skills["fields"] if f["name"] == "group")["options"]["values"]
page = open("src/lib/site.mjs").read()
errors += [f"group {g!r} is not listed in src/lib/site.mjs" for g in groups if f'"{g}"' not in page]

print("\n".join(errors) or "CMS config matches data")
sys.exit(bool(errors))
