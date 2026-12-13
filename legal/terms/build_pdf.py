"""Generate both offline contract attachments. Only run when preparing a reviewed edition."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
from xml.sax.saxutils import escape

from pypdf import PdfReader
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parent
SOURCE = (ROOT / 'terms.json').read_text(encoding='utf-8')
DATA = json.loads(SOURCE)
OUT = ROOT / 'output' / 'pdf'
W, H = A4
LEFT, RIGHT = 46, W - 46
WIDTH = RIGHT - LEFT
INK, MUTED, ACCENT, LINE = map(HexColor, ['#142931', '#435762', '#006662', '#B4C7C9'])
pdfmetrics.registerFont(TTFont('Book', 'Vera.ttf'))
pdfmetrics.registerFont(TTFont('Strong', 'VeraBd.ttf'))


def paragraph(text, font_size, width):
    style = ParagraphStyle('body', fontName='Book', fontSize=font_size,
                           leading=font_size * 1.39, textColor=INK, splitLongWords=False,
                           spaceShrinkage=0)
    result = Paragraph(escape(text), style)
    result.wrap(width, H)
    if any(line[0] < -0.01 for line in result.blPara.lines):
        raise ValueError(f'Long word in {text}')
    return result


def page_layout(t, i, size):
    topic = t['topics'][i]
    blocks = []
    top = H - 92
    if i == 0:
        lead = paragraph(t['description'], 10.5, WIDTH)
        blocks.append(('lead', top - 8, lead))
        top -= lead.height + 38
    else:
        top = H - 76
    blocks.append(('title', top - 16, topic['heading']))
    top -= 35
    for s in topic['sections']:
        label = f"{s['id']}  /  {s['title']}"
        if pdfmetrics.stringWidth(label, 'Strong', 12) > WIDTH:
            raise ValueError(label)
        blocks.append(('heading', top - 12, label))
        top -= 23
        for n, clause in enumerate(s['clauses'], start=1):
            p = paragraph(clause, size, WIDTH - 33)
            blocks.append((f"{s['id']}.{n}", top, p))
            top -= p.height + 8
        top -= 9
    return blocks, top + 17


def create(lang, size):
    t = DATA[lang]
    stream = BytesIO()
    canvas = Canvas(stream, pagesize=A4, pageCompression=1, invariant=1, lang=lang,
                    initialFontName='Book')
    canvas.setAuthor(DATA['company'])
    canvas.setTitle(f"{t['title']} | {DATA['company']} | B2B | {DATA['version']}")
    canvas.setSubject(t['description'])
    canvas.setCreator('step2part GmbH')

    def label(x, y, text, font='Book', pt=9, color=MUTED, right=False):
        canvas.setFillColor(color)
        canvas.setFont(font, pt)
        (canvas.drawRightString if right else canvas.drawString)(x, y, text)

    def rule(y):
        canvas.setStrokeColor(LINE)
        canvas.setLineWidth(0.7)
        canvas.line(LEFT, y, RIGHT, y)
        canvas.setStrokeColor(ACCENT)
        canvas.setLineWidth(2.4)
        canvas.line(LEFT, y, LEFT + 33, y)

    for i, topic in enumerate(t['topics']):
        name = f"topic-{i + 1}"
        canvas.bookmarkPage(name)
        canvas.addOutlineEntry(topic['heading'], name)
        label(LEFT, H - 38, DATA['company'], 'Strong', 12, INK)
        label(RIGHT, H - 37, f"B2B   /   {lang.upper()}   /   {t['edition']}",
              'Strong', 8.5, ACCENT, True)
        rule(H - 51)
        if i == 0:
            label(LEFT, H - 85, t['title'], 'Strong', 21, INK)
        else:
            label(LEFT, H - 69, t['title'], 'Book', 9)
        blocks, bottom = page_layout(t, i, size)
        if bottom < 76:
            raise ValueError(f'Page too long: {lang} {i + 1}')
        for kind, y, data in blocks:
            if kind == 'title':
                label(LEFT, y, data, 'Strong', 16, ACCENT)
            elif kind == 'heading':
                label(LEFT, y, data, 'Strong', 12, INK)
            elif kind == 'lead':
                data.drawOn(canvas, LEFT, y - data.height)
            else:
                label(LEFT, y - size, kind, 'Strong', size - 1, ACCENT)
                data.drawOn(canvas, LEFT + 33, y - data.height)
        rule(61)
        label(LEFT, 44, f"{DATA['company']}   /   {DATA['address']}, {t['country']}",
              'Strong', 8, INK)
        label(LEFT, 30, f"{t['registration']}   /   {DATA['email']}", pt=8)
        label(RIGHT, 37, f"{t['page']} {i + 1} / {len(t['topics'])}", 'Strong', 9, INK, True)
        canvas.showPage()
    canvas.save()
    return stream.getvalue()


def verify(payload, t):
    reader = PdfReader(BytesIO(payload))
    if len(reader.pages) != len(t['topics']) or len(reader.outline) != len(t['topics']):
        raise ValueError('Unexpected page or bookmark count')
    for i, topic in enumerate(t['topics']):
        text = re.sub(r'\s+', '', reader.pages[i].extract_text())
        expected = [t['title'], t['edition'], topic['heading'], DATA['address'], t['registration']]
        if i == 0:
            expected.append(t['description'])
        for s in topic['sections']:
            expected.append(s['title'])
            expected.extend(f"{s['id']}.{n}{c}" for n, c in enumerate(s['clauses'], start=1))
        for fragment in expected:
            if re.sub(r'\s+', '', fragment) not in text:
                raise ValueError(f"Missing PDF content on page {i + 1}: {fragment[:100]}")


def main():
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', DATA['version']):
        raise ValueError('Bad edition')
    hashes = {'source': sha256(SOURCE.encode()).hexdigest(), 'pdf': {}}
    outputs = {}
    for lang in ('de', 'en'):
        t = DATA[lang]
        for n in range(110, 93, -1):
            size = n / 10
            margins = [round(page_layout(t, i, size)[1], 1) for i in range(len(t['topics']))]
            if min(margins) >= 76:
                break
        pdf = create(lang, size)
        verify(pdf, t)
        name = f"step2part-agb-b2b-{DATA['version']}-{lang}.pdf"
        outputs[name] = pdf
        hashes['pdf'][name] = sha256(pdf).hexdigest()
        print(name, len(pdf), 'bytes', size, 'pt', margins)
    OUT.mkdir(parents=True, exist_ok=True)
    for name, payload in outputs.items():
        (OUT / name).write_bytes(payload)
    (ROOT / 'checksums.json').write_text(json.dumps(hashes, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
