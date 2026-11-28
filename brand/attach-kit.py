"""Embed the brand kit files inside the PDF as attachments and set its metadata.

Needs pypdf (pip install pypdf). Run from the project root:
    python3 brand/attach-kit.py brand/Nostavia-Brand-Theme.pdf
"""
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter

pdf = Path(sys.argv[1])
kit = Path(__file__).parent / "kit"
files = ["README-for-AI.md", "nostavia-theme.css", "tailwind.preset.js", "components.tsx",
         "document-template.html", "logo.png"]

writer = PdfWriter(clone_from=PdfReader(pdf))
for name in files:
    writer.add_attachment(name, (kit / name).read_bytes())
writer.add_metadata({
    "/Title": "Nostavia brand theme",
    "/Author": "Nostavia Technologies Pvt. Ltd.",
    "/Subject": "Aura: colour, type, parts and code for portals, products, documents and agreements",
})
with open(pdf, "wb") as out:
    writer.write(out)
print(f"Attached {len(files)} files to {pdf}")
