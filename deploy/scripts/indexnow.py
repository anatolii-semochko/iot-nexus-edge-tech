#!/usr/bin/env python3
"""Tells the search engines that take IndexNow (Bing, Yandex, Seznam, Naver...) which pages of the
site changed - deploy.sh runs it after a new build went live.

  indexnow.py <dist> <state file> <site url> <key> <endpoint> [--dry-run]

The pages - the sitemap's addresses (<dist>/sitemap-*.xml); a page's content - its built HTML file, the
hashed asset names (/_astro/...) left out, so a new stylesheet alone does not mark every page changed.
The state file keeps each address' hash of the last submit: only new and changed pages go (the first run -
all of them); the state is saved only after the endpoint accepted the list. The key file itself
(<site>/<key>.txt) is written into the build by deploy.sh.
"""
import glob
import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

BATCH = 10000  # the protocol's limit of addresses per request
ASSET = re.compile(rb"/_astro/[^\"'\s)]+")
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


def page_file(dist, url):
    path = urlparse(url).path.lstrip("/")
    if path == "" or path.endswith("/"):
        return os.path.join(dist, path, "index.html")
    return os.path.join(dist, path)


def page_hashes(dist):
    hashes = {}
    for sitemap in sorted(glob.glob(os.path.join(dist, "sitemap-*.xml"))):
        if sitemap.endswith("sitemap-index.xml"):
            continue
        for loc in ET.parse(sitemap).getroot().iter(NS + "loc"):
            url = loc.text.strip()
            try:
                with open(page_file(dist, url), "rb") as f:
                    hashes[url] = hashlib.sha256(ASSET.sub(b"", f.read())).hexdigest()
            except FileNotFoundError:
                print(f"indexnow: no file for {url} - skipped", file=sys.stderr)
    return hashes


def submit(endpoint, site, key, urls):
    host = urlparse(site).hostname
    for i in range(0, len(urls), BATCH):
        body = json.dumps({"host": host, "key": key, "keyLocation": f"{site.rstrip('/')}/{key}.txt",
                           "urlList": urls[i:i + BATCH]}).encode()
        req = urllib.request.Request(endpoint, data=body, method="POST",
                                     headers={"Content-Type": "application/json; charset=utf-8"})
        with urllib.request.urlopen(req, timeout=30) as r:
            if r.status not in (200, 202):
                raise RuntimeError(f"HTTP {r.status}")


def main():
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    dry = len(args) != len(sys.argv) - 1
    if len(args) != 5:
        sys.exit(__doc__)
    dist, state_file, site, key, endpoint = args
    if not re.fullmatch(r"[A-Za-z0-9-]{8,128}", key):
        sys.exit("indexnow: the key must be 8-128 letters, digits or dashes")
    try:
        with open(state_file) as f:
            state = json.load(f)
    except (FileNotFoundError, ValueError):
        state = {}
    hashes = page_hashes(dist)
    changed = sorted(u for u, h in hashes.items() if state.get(u) != h)
    if not changed:
        print("indexnow: no page changed")
        return
    if dry:
        print(f"indexnow (dry run): {len(changed)} of {len(hashes)} pages would be submitted")
        for u in changed[:20]:
            print("  " + u)
        return
    try:
        submit(endpoint, site, key, changed)
    except (urllib.error.URLError, RuntimeError) as e:
        print(f"indexnow: the submit failed ({e}) - the pages go again next deploy", file=sys.stderr)
        sys.exit(1)
    with open(state_file, "w") as f:
        json.dump(hashes, f, indent=0, sort_keys=True)
    print(f"indexnow: {len(changed)} of {len(hashes)} pages submitted")


if __name__ == "__main__":
    main()
