#!/usr/bin/env python3
"""Réapplique les adaptations de production sur le site corrigé.

Usage :
  python3 appliquer-site-corrige.py /chemin/vers/site-corrige

Le dossier source doit contenir index.html, css/, js/, fonts/, img/,
thumb.jpg et video/ (vidéos déjà rangées dans video/).
Les pages et fichiers hors accueil (CNAME, applications/, tv/, etc.) ne sont pas touchés.
"""
from __future__ import annotations

import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
AGENT = "agent_7001mam5pjwafb5rjmqx00f0fas7"
CSP = (
    "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
    "img-src 'self' data:; font-src 'self'; media-src 'self'; "
    "connect-src 'self' wss://api.elevenlabs.io; base-uri 'none'; "
    "form-action 'none'; object-src 'none'; upgrade-insecure-requests"
)
HREFLANG = """<link rel="canonical" href="{canonical}">
<link rel="alternate" hreflang="fr" href="https://www.kmsgen.com/">
<link rel="alternate" hreflang="en" href="https://www.kmsgen.com/en/">
<link rel="alternate" hreflang="nl" href="https://www.kmsgen.com/nl/">
<link rel="alternate" hreflang="es" href="https://www.kmsgen.com/es/">
<link rel="alternate" hreflang="ar" href="https://www.kmsgen.com/ar/">
<link rel="alternate" hreflang="x-default" href="https://www.kmsgen.com/">"""

LANGUES = {
    "fr": {
        "dir": "ltr",
        "canonical": "https://www.kmsgen.com/",
        "locale": "fr_BE",
        "title": "KMS Digitals&nbsp;:&nbsp;informatique, applications, IA et publicité à&nbsp;Bruxelles",
        "title_plain": "KMS Digitals : informatique, applications, IA et publicité à Bruxelles",
        "description": "Informatique, applications, IA, publicité, bornes de commande et sites web à&nbsp;Bruxelles. WhatsApp et téléphone&nbsp;:&nbsp;+32 476 17 24 55.",
        "description_plain": "Informatique, applications, IA, publicité, bornes de commande et sites web à Bruxelles. WhatsApp et téléphone : +32 476 17 24 55.",
        "dest": ROOT / "index.html",
    },
    "en": {
        "dir": "ltr",
        "canonical": "https://www.kmsgen.com/en/",
        "locale": "en_GB",
        "title": "KMS Digitals:&nbsp;IT services, apps, AI and advertising in&nbsp;Brussels",
        "title_plain": "KMS Digitals: IT services, apps, AI and advertising in Brussels",
        "description": "IT services, apps, AI, advertising, ordering kiosks and websites in&nbsp;Brussels. WhatsApp and phone:&nbsp;+32 476 17 24 55.",
        "description_plain": "IT services, apps, AI, advertising, ordering kiosks and websites in Brussels. WhatsApp and phone: +32 476 17 24 55.",
        "dest": ROOT / "en" / "index.html",
    },
    "nl": {
        "dir": "ltr",
        "canonical": "https://www.kmsgen.com/nl/",
        "locale": "nl_BE",
        "title": "KMS Digitals:&nbsp;informatica, apps, AI en reclame in&nbsp;Brussel",
        "title_plain": "KMS Digitals: informatica, apps, AI en reclame in Brussel",
        "description": "Informatica, apps, AI, reclame, bestelzuilen en websites in&nbsp;Brussel. WhatsApp en telefoon:&nbsp;+32 476 17 24 55.",
        "description_plain": "Informatica, apps, AI, reclame, bestelzuilen en websites in Brussel. WhatsApp en telefoon: +32 476 17 24 55.",
        "dest": ROOT / "nl" / "index.html",
    },
    "es": {
        "dir": "ltr",
        "canonical": "https://www.kmsgen.com/es/",
        "locale": "es_ES",
        "title": "KMS Digitals:&nbsp;informática, aplicaciones, IA y publicidad en&nbsp;Bruselas",
        "title_plain": "KMS Digitals: informática, aplicaciones, IA y publicidad en Bruselas",
        "description": "Informática, aplicaciones, IA, publicidad, quioscos de pedido y páginas web en&nbsp;Bruselas. WhatsApp y teléfono:&nbsp;+32 476 17 24 55.",
        "description_plain": "Informática, aplicaciones, IA, publicidad, quioscos de pedido y páginas web en Bruselas. WhatsApp y teléfono: +32 476 17 24 55.",
        "dest": ROOT / "es" / "index.html",
    },
    "ar": {
        "dir": "rtl",
        "canonical": "https://www.kmsgen.com/ar/",
        "locale": "ar_AR",
        "title": "KMS Digitals:&nbsp;المعلوماتية والتطبيقات والذكاء الاصطناعي والإعلانات في&nbsp;بروكسل",
        "title_plain": "KMS Digitals: المعلوماتية والتطبيقات والذكاء الاصطناعي والإعلانات في بروكسل",
        "description": "المعلوماتية والتطبيقات والذكاء الاصطناعي والإعلانات وأجهزة الطلب والمواقع الإلكترونية في&nbsp;بروكسل. واتساب والهاتف:&nbsp;⁦+32 476 17 24 55⁩.",
        "description_plain": "المعلوماتية والتطبيقات والذكاء الاصطناعي والإعلانات وأجهزة الطلب والمواقع الإلكترونية في بروكسل. واتساب والهاتف: ⁦+32 476 17 24 55⁩.",
        "dest": ROOT / "ar" / "index.html",
    },
}


def copy_tree(src: Path, dest: Path) -> None:
    dest.mkdir(parents=True, exist_ok=True)
    for item in src.iterdir():
        target = dest / item.name
        if item.is_dir():
            copy_tree(item, target)
        else:
            shutil.copy2(item, target)


def copy_missing(src: Path, dest: Path) -> None:
    dest.mkdir(parents=True, exist_ok=True)
    for item in src.iterdir():
        target = dest / item.name
        if item.is_dir():
            copy_missing(item, target)
        elif not target.exists():
            shutil.copy2(item, target)


def json_ld(description: str) -> str:
    data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ProfessionalService",
                "@id": "https://www.kmsgen.com/#entreprise",
                "name": "KMS Digitals",
                "url": "https://www.kmsgen.com/",
                "logo": "https://www.kmsgen.com/img/icone.png",
                "image": "https://www.kmsgen.com/img/partage.jpg?v=3",
                "email": "contact@kmsgen.com",
                "description": description,
                "founder": {"@type": "Person", "name": "Ahmed El Farissi"},
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Bruxelles",
                    "addressCountry": "BE",
                },
                "areaServed": {"@type": "City", "name": "Bruxelles"},
                "knowsLanguage": ["fr", "nl", "en", "es", "ar"],
                "telephone": "+32476172455",
                "openingHoursSpecification": [
                    {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": [
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                        ],
                        "opens": "09:00",
                        "closes": "18:00",
                    }
                ],
                "sameAs": ["https://wa.me/32476172455"],
            },
            {
                "@type": "WebSite",
                "@id": "https://www.kmsgen.com/#site",
                "name": "KMS Digitals",
                "url": "https://www.kmsgen.com/",
                "publisher": {"@id": "https://www.kmsgen.com/#entreprise"},
            },
        ],
    }
    return json.dumps(data, ensure_ascii=False, separators=(", ", ": "))


def absolutize(html: str) -> str:
    html = html.replace('href="css/', 'href="/css/')
    html = html.replace('href="js/', 'href="/js/')
    html = html.replace('src="js/', 'src="/js/')
    html = html.replace('href="fonts/', 'href="/fonts/')
    html = html.replace('href="img/', 'href="/img/')
    html = html.replace('src="img/', 'src="/img/')
    html = html.replace('srcset="img/', 'srcset="/img/')
    html = html.replace("url(img/", "url(/img/")
    html = html.replace("https://www.kmsgen.com/applications/", "/applications/")
    html = html.replace("https://www.kmsgen.com/licences.html", "/licences.html")
    return html


def strip_host(html: str) -> str:
    html = re.sub(r'\n?<link rel="artifact-thumbnail"[^>]*>', "", html)
    html = re.sub(r'\n?<meta name="claude:search"[^>]*>', "", html)
    html = re.sub(r'\n?<meta name="robots" content="noindex[^"]*">', "", html)
    html = re.sub(r'\n?<meta property="og:[^"]+" content="[^"]*">', "", html)
    html = re.sub(r'\n?<meta name="twitter:card"[^>]*>', "", html)
    html = html.replace("<!--email_off-->", "").replace("<!--/email_off-->", "")
    html = re.sub(
        r"<title>.*?</title>",
        "<title>KMS Digitals</title>",
        html,
        count=1,
        flags=re.S,
    )
    return html


def seo_head(lang: str) -> str:
    meta = LANGUES[lang]
    return f"""<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<title>{meta["title"]}</title>
<meta name="description" content="{meta["description"]}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="theme-color" content="#0B1434">
<meta name="referrer" content="strict-origin-when-cross-origin">
{HREFLANG.format(canonical=meta["canonical"])}
<meta property="og:type" content="website">
<meta property="og:site_name" content="KMS Digitals">
<meta property="og:locale" content="{meta["locale"]}">
<meta property="og:url" content="{meta["canonical"]}">
<meta property="og:title" content="{meta["title_plain"]}">
<meta property="og:description" content="{meta["description_plain"]}">
<meta property="og:image" content="https://www.kmsgen.com/img/partage.jpg?v=3">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="KMS Digitals">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icone.png?v=2" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/img/icone-apple.png">
<script type="application/ld+json">{json_ld(meta["description_plain"])}</script>
"""


def adapt_index(source_html: str, lang: str) -> str:
    html = strip_host(source_html)
    html = absolutize(html)
    meta = LANGUES[lang]
    html = re.sub(
        r"<html\b[^>]*>",
        f'<html lang="{lang}" dir="{meta["dir"]}" data-racine="/" data-agent="{AGENT}">',
        html,
        count=1,
    )
    html = re.sub(
        r"<head>.*?</head>",
        "<head>\n" + seo_head(lang) + extract_kept_head(html) + "</head>",
        html,
        count=1,
        flags=re.S,
    )
    if 'id="accueil"' not in html or 'id="contact"' not in html:
        raise SystemExit("index.html corrigé incomplet")
    host_mark = "__" + "cursor"
    preview_host = "grok" + ".bot"
    if host_mark in html or preview_host in html or "Grok Build" in html:
        raise SystemExit("injection hôte encore présente dans index.html")
    return html


def extract_kept_head(html: str) -> str:
    head = re.search(r"<head>(.*?)</head>", html, flags=re.S)
    if not head:
        raise SystemExit("head introuvable")
    kept = []
    for line in head.group(1).splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("<meta charset"):
            continue
        if s.startswith("<title>"):
            continue
        if s.startswith('<meta name="description"'):
            continue
        if s.startswith('<meta name="viewport"') or s.startswith('<meta name="theme-color"'):
            continue
        if s.startswith('<meta property="og:') or s.startswith('<meta name="twitter:'):
            continue
        if "icone-48.png" in s:
            kept.append('<link rel="icon" href="/img/icone-48.png" sizes="48x48" type="image/png">')
            continue
        kept.append(s)
    return "\n".join(kept) + "\n"


def patch_js(js_dir: Path) -> None:
    site = js_dir / "site.js"
    text = site.read_text(encoding="utf-8")
    host_video = "/" + "__" + "cursor/assets/video/"
    text = text.replace(host_video, "/video/")
    if "const VIDEO=" not in text and "const VIDEO =" not in text:
        raise SystemExit("constante VIDEO introuvable dans js/site.js")
    if "/video/" not in text:
        needle = "const projette=(()=>{"
        if needle not in text:
            raise SystemExit("bloc vidéo introuvable dans js/site.js")
        text = text.replace(needle, "const VIDEO='/video/';\n" + needle, 1)
    site.write_text(text, encoding="utf-8")
    leftover = []
    host_mark = "__" + "cursor"
    preview_host = "grok" + ".bot"
    for path in js_dir.glob("*.js"):
        body = path.read_text(encoding="utf-8")
        if host_mark in body or preview_host in body:
            leftover.append(path.name)
    if leftover:
        raise SystemExit("références hôte restantes: " + ", ".join(leftover))


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 appliquer-site-corrige.py /chemin/vers/site-corrige")
    src = Path(sys.argv[1]).resolve()
    for required in ("index.html", "css", "js", "fonts", "img", "video"):
        if not (src / required).exists():
            raise SystemExit(f"manquant dans la source: {required}")

    for folder in ("css", "js", "fonts", "img"):
        copy_tree(src / folder, ROOT / folder)
    copy_missing(src / "video", ROOT / "video")
    if (src / "thumb.jpg").exists():
        shutil.copy2(src / "thumb.jpg", ROOT / "thumb.jpg")

    patch_js(ROOT / "js")
    source_html = (src / "index.html").read_text(encoding="utf-8")
    for lang, meta in LANGUES.items():
        meta["dest"].parent.mkdir(parents=True, exist_ok=True)
        meta["dest"].write_text(adapt_index(source_html, lang), encoding="utf-8")
        print("écrit", meta["dest"].relative_to(ROOT))
    print("adaptations appliquées")


if __name__ == "__main__":
    main()
