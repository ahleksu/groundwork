"""Draws specimen ID cards and income documents for the three judge-path buyers, from docs/sample-data.json.
Each image is a plain layout with no seal, no logo, and a SAMPLE mark. Run: python3 docs/specimens/make_specimens.py"""
import json, os
from datetime import date, timedelta
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = json.load(open(os.path.join(HERE, '..', 'sample-data.json')))
LOAD = date.fromisoformat(DATA['expectedForLoadDate'])
ID_LABEL = {'passport': 'PASSPORT', 'nationalId': 'NATIONAL ID', 'driversLicense': "DRIVER'S LICENSE"}

def font(size, bold=False):
    for path in ['/System/Library/Fonts/Supplemental/Arial Bold.ttf' if bold else '/System/Library/Fonts/Supplemental/Arial.ttf',
                 '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        if os.path.exists(path): return ImageFont.truetype(path, size)
    return ImageFont.load_default()

def stamp(img):
    """Prints the SAMPLE mark across the image."""
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    text = 'SAMPLE · NOT A REAL DOCUMENT'
    f = font(img.width // 22, True)
    w = d.textlength(text, font=f)
    d.text(((img.width - w) / 2, img.height / 2 - 30), text, font=f, fill=(200, 30, 30, 110))
    return Image.alpha_composite(img.convert('RGBA'), layer.rotate(18, center=(img.width / 2, img.height / 2))).convert('RGB')

def rows(d, x, y, pairs, gap=62):
    for label, value in pairs:
        d.text((x, y), label.upper(), font=font(17), fill=(110, 120, 135))
        d.text((x, y + 22), str(value), font=font(27, True), fill=(25, 35, 50))
        y += gap
    return y

def id_card(b, path):
    g = b['documents']['governmentId']
    img = Image.new('RGB', (1000, 630), (245, 247, 250))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((8, 8, 992, 622), 28, outline=(120, 135, 155), width=4)
    d.rectangle((8, 8, 992, 96), fill=(70, 90, 120))
    d.text((40, 32), f"SPECIMEN {ID_LABEL[g['idType']]}", font=font(34, True), fill='white')
    d.rounded_rectangle((40, 140, 300, 470), 12, fill=(205, 212, 222))           # grey silhouette, no photo
    d.ellipse((120, 190, 220, 290), fill=(160, 170, 185))
    d.pieslice((80, 300, 260, 520), 180, 360, fill=(160, 170, 185))
    rows(d, 350, 140, [('Name', g['name']), ('Date of birth', g['birthDate']), ('ID number', g['idNumber'])], 100)
    d.text((40, 560), 'Invented person. Made for a software demonstration. No government issued this card.', font=font(19), fill=(110, 120, 135))
    stamp(img).save(path)

def paper(title, pairs, footer, path):
    img = Image.new('RGB', (1000, 1100), 'white')
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 1000, 120), fill=(70, 90, 120))
    d.text((50, 42), f'SPECIMEN {title}', font=font(34, True), fill='white')
    y = rows(d, 50, 180, pairs, 90)
    d.line((50, y + 30, 950, y + 30), fill=(200, 205, 215), width=2)
    d.text((50, y + 50), footer, font=font(19), fill=(110, 120, 135))
    stamp(img).save(path)

def back(days): return (LOAD - timedelta(days=days)).isoformat()
def peso(n): return f'PHP {n:,.2f}'

FOOT = 'Invented person and invented employer. Made for a software demonstration.'
for b in DATA['buyers'][:3]:
    name = b['buyer']['fullName']
    slug = name.lower().replace(' ', '-')
    docs = b['documents']
    id_card(b, os.path.join(HERE, f'{slug}-id.png'))
    if docs['proofOfIncome']:
        p = docs['proofOfIncome']
        paper('PAYSLIP', [('Employee', name), ('Employer', p['employer']), ('Gross monthly pay', peso(p['grossMonthlyIncome'])),
                          ('Pay date', back(p['daysBeforeLoad']))], FOOT, os.path.join(HERE, f'{slug}-payslip.png'))
    if docs['itr1701']:
        t = docs['itr1701']
        paper('ANNUAL INCOME TAX RETURN', [('Taxpayer', name), ('Business name', docs['businessPermit']['businessName']),
              ('Tax year', t['taxYear']), ('Gross annual income', peso(t['annualIncome']))], FOOT, os.path.join(HERE, f'{slug}-tax-return.png'))
        paper('BUSINESS PERMIT', [('Business name', docs['businessPermit']['businessName']), ('Owner', name),
              ('Date of the permit', back(docs['businessPermit']['daysBeforeLoad']))], FOOT, os.path.join(HERE, f'{slug}-business-permit.png'))
    if docs['overseasProof']:
        o = docs['overseasProof']
        paper('CERTIFICATE OF EMPLOYMENT', [('Employee', name), ('Position', 'Household worker'), ('Employer', o['employer']),
              ('Gross monthly pay', peso(o['grossMonthlyIncome'])), ('Date', back(o['daysBeforeLoad'])),
              ('Copy of employer ID or passport', 'Attached' if o['employerIdCopyAttached'] else 'NOT ATTACHED')], FOOT,
              os.path.join(HERE, f'{slug}-certificate.png'))
print(sorted(f for f in os.listdir(HERE) if f.endswith('.png')))
