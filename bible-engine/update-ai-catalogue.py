"""Update the public catalogue only for complete AI Bible XML files."""
import gzip
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
ENGINE = ROOT / "bible-engine"
AI = ENGINE / "bibleAI"
CATALOGUE = ROOT / "bible-app/hosting/bible-app/catalogue-v2.json"
NS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"
XML_LANG = "{http://www.w3.org/XML/1998/namespace}lang"


def references(root):
    """Require the exact book/chapter/verse sequence of the source WEB."""
    return [(book.get("osisID"), chapter.get("osisID"), verse.get("osisID"))
            for book in root.iter(NS + "div") if book.get("type") == "book"
            for chapter in book.iter(NS + "chapter")
            for verse in chapter.iter(NS + "verse")]


def main():
    languages = json.loads((AI / "languages.json").read_text(encoding="utf-8"))
    license_text = (AI / "book-names-license.txt").read_text(encoding="utf-8")
    original = references(ET.parse(ENGINE / "bible/en/web.xml").getroot())
    catalogue = [item for item in json.loads(CATALOGUE.read_text(encoding="utf-8"))
                 if not item["id"].startswith("ai-")]
    index_path = ENGINE / "bible_index_public.txt"
    index = [line for line in index_path.read_text(encoding="utf-8").splitlines()
             if not line.startswith("bibleAI/")]
    added = []
    for code, settings in languages.items():
        path = AI / code / (code + ".xml")
        archive = ENGINE / "bibleZip" / ("ai-" + code + ".xml.gz")
        if not path.is_file():
            archive.unlink(missing_ok=True)
            continue
        try:
            raw = path.read_bytes()
            if not 0 < len(raw) < 25_000_000:
                raise ValueError("invalid file size")
            root = ET.fromstring(raw)
            text = root.find(NS + "osisText")
            if text is None or text.get(XML_LANG, "").split("-")[0].lower() != code:
                raise ValueError(f"xml:lang must start with {code}")
            if references(root) != original:
                raise ValueError("book, chapter or verse sequence differs from WEB")
            if any(not "".join(v.itertext()).strip() for v in root.iter(NS + "verse")):
                raise ValueError("empty verse")
            if not archive.exists() or gzip.decompress(archive.read_bytes()) != raw:
                archive.write_bytes(gzip.compress(raw, compresslevel=9, mtime=0))
            relative = path.relative_to(ROOT).as_posix()
            catalogue.append({
                "id": "ai-" + code,
                "language": code,
                "languageName": settings["languageName"],
                "name": settings["title"],
                "file": relative,
                "bytes": len(raw),
                "compressedFile": archive.relative_to(ROOT).as_posix(),
                "compressedBytes": archive.stat().st_size,
                "source": "https://144000.ca/" + relative,
                "bookNames": settings["bookNames"],
                "bookNamesLicense": license_text,
                "bookCount": 66,
                "rights": "Traduction assistée par IA à partir de la World English Bible (domaine public).",
            })
            index.append(f"bibleAI/{code}/{code}.xml;{code};{settings['title']};oui")
            added.append(code)
        except (OSError, ET.ParseError, ValueError) as error:
            print(f"AI {code}: skipped ({error})")
            archive.unlink(missing_ok=True)
    CATALOGUE.write_text(json.dumps(catalogue, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    index_path.write_text("\n".join(index) + "\n", encoding="utf-8")
    print(f"{len(catalogue)} bibles; AI available: {', '.join(added) or 'none'}")


if __name__ == "__main__":
    main()
