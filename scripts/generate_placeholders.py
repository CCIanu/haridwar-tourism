from pathlib import Path

root = Path(__file__).resolve().parents[1]
images_root = root / 'public' / 'images'
for folder in ['hero', 'tours', 'cabs', 'boats', 'destinations', 'guides', 'blog', 'places', 'tempo']:
    (images_root / folder).mkdir(parents=True, exist_ok=True)

def svg(title: str, color1: str = '#b91c1c', color2: str = '#f59e0b', text: str = '#ffffff') -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="{color1}"/>
          <stop offset="100%" stop-color="{color2}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#g)"/>
      <circle cx="1000" cy="150" r="110" fill="rgba(255,255,255,0.1)"/>
      <path d="M0 620 C160 520, 260 520, 420 620 S690 720, 1200 620 L1200 900 L0 900 Z" fill="rgba(15,23,42,0.25)"/>
      <rect x="80" y="80" width="320" height="80" rx="40" fill="rgba(255,255,255,0.15)"/>
      <text x="110" y="130" fill="{text}" font-size="34" font-family="Arial, sans-serif" letter-spacing="6">VARANASI</text>
      <text x="80" y="760" fill="{text}" font-size="68" font-weight="700" font-family="Arial, sans-serif">{title}</text>
    </svg>'''

files = [
    ('hero/varanasi-hero.svg', 'Varanasi Spiritual Journey'),
    ('tours/varanasi-1-day.svg', '1 Day Darshan'),
    ('tours/varanasi-2d.svg', '2 Days / 1 Night'),
    ('tours/varanasi-3d.svg', '3 Days / 2 Nights'),
    ('tours/varanasi-sarnath.svg', 'Varanasi + Sarnath'),
    ('tours/varanasi-ayodhya.svg', 'Varanasi + Ayodhya'),
    ('tours/varanasi-prayagraj.svg', 'Varanasi + Prayagraj'),
    ('tours/varanasi-tri-city.svg', 'Ayodhya + Prayagraj'),
    ('tours/varanasi-yatra.svg', 'Spiritual Yatra'),
    ('tours/ganga-aarti.svg', 'Ganga Aarti Experience'),
    ('tours/custom-tour.svg', 'Custom Tour'),
    ('cabs/swift-dzire.svg', 'Swift Dzire'),
    ('cabs/honda-amaze.svg', 'Honda Amaze'),
    ('cabs/ertiga.svg', 'Ertiga'),
    ('cabs/innova.svg', 'Innova'),
    ('cabs/innova-crysta.svg', 'Innova Crysta'),
    ('cabs/tempo.svg', 'Tempo Traveller'),
    ('cabs/urbania.svg', 'Urbania'),
    ('boats/sunrise.svg', 'Sunrise Boat Ride'),
    ('boats/sunset.svg', 'Sunset Boat Ride'),
    ('boats/aarti.svg', 'Ganga Aarti Boat'),
    ('boats/private.svg', 'Private Boat'),
    ('boats/family.svg', 'Family Boat'),
    ('boats/premium.svg', 'Premium Boat'),
    ('boats/photography.svg', 'Photography Ride'),
    ('destinations/varanasi.svg', 'Varanasi'),
    ('destinations/sarnath.svg', 'Sarnath'),
    ('destinations/ayodhya.svg', 'Ayodhya'),
    ('destinations/prayagraj.svg', 'Prayagraj'),
    ('destinations/vindhyachal.svg', 'Vindhyachal'),
    ('destinations/bodh-gaya.svg', 'Bodh Gaya'),
    ('destinations/chitrakoot.svg', 'Chitrakoot'),
    ('destinations/chunar.svg', 'Chunar'),
    ('guides/guide-1.svg', 'Guide 1'),
    ('guides/guide-2.svg', 'Guide 2'),
    ('guides/guide-3.svg', 'Guide 3'),
    ('guides/guide-4.svg', 'Guide 4'),
    ('blog/varanasi-guide.svg', 'Travel Guide'),
    ('blog/temple-guide.svg', 'Temple Guide'),
    ('blog/best-time.svg', 'Best Time'),
    ('blog/ganga-aarti.svg', 'Aarti Guide'),
    ('blog/ayodhya-guide.svg', 'Ayodhya Guide'),
    ('blog/prayagraj-guide.svg', 'Prayagraj Guide'),
    ('blog/ghats.svg', 'Ghats Guide'),
    ('blog/two-day.svg', '2 Day Plan'),
    ('tempo/tempo-9.svg', '9 Seater'),
    ('tempo/tempo-12.svg', '12 Seater'),
    ('tempo/tempo-17.svg', '17 Seater'),
    ('tempo/tempo-20.svg', '20 Seater'),
    ('tempo/tempo-26.svg', '26 Seater'),
    ('places/kashi-vishwanath.svg', 'Kashi Vishwanath'),
    ('places/dashashwamedh.svg', 'Dashashwamedh Ghat'),
    ('places/assi-ghat.svg', 'Assi Ghat'),
    ('places/manikarnika.svg', 'Manikarnika Ghat'),
    ('places/sarnath.svg', 'Sarnath'),
    ('places/ganga-aarti.svg', 'Ganga Aarti'),
    ('places/ghats.svg', 'Banaras Ghats'),
    ('places/kaal-bhairav.svg', 'Kaal Bhairav'),
    ('places/sankat-mochan.svg', 'Sankat Mochan'),
    ('places/ramnagar-fort.svg', 'Ramnagar Fort'),
]

for rel_path, title in files:
    output_path = images_root / rel_path
    output_path.write_text(svg(title), encoding='utf-8')

print(f'Created {len(files)} SVG placeholders in {images_root}')
