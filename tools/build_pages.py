"""Generates the static information pages in public/ (about, privacy, terms, contact).
Run: python3 -I tools/build_pages.py   (from the project root)"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://mappractice.pages.dev'
EMAIL = 'geniusxjunaid@gmail.com'   # public contact address shown on the Contact page
UPDATED = '23 December 2026'

PAGES = {
 'about': ('About MAPpractice', 'About MapPractice | CBSE Class 10 SST map practice',
  'What MapPractice is, who it is for and how the CBSE Class 10 Social Science map and quiz practice works.', f'''
<p>MAPpractice is a free website that helps CBSE Class 10 students practise Social Science map work and chapter-wise multiple choice questions. It runs in a web browser on a phone, tablet or computer.</p>
<h2>Why it exists</h2>
<p>Map pointing is a fixed part of the Class X Social Science paper, but students rarely get enough practice with a blank map. MAPpractice gives quick, repeatable practice with instant feedback.</p>
<h2>What you can practise</h2>
<ul>
<li><strong>Geography:</strong> soil types, dams, crop areas, minerals and energy sources, industries, ports and airports on an India map, plus MCQs for the chapters.</li>
<li><strong>History:</strong> Congress sessions and the places of the Kheda, Champaran and Ahmedabad Satyagrahas, Jallianwala Bagh and the Dandi March, plus MCQs for all chapters.</li>
<li><strong>Political Science and Economics:</strong> chapter-wise MCQs. These subjects have no map work.</li>
</ul>
<h2>How it works</h2>
<p>Choose a subject and a chapter, then choose map questions, MCQs or both. Every test has at least 10 questions. For map questions you tap the place on the map (Locate) or name the marked place (Identify). At the end you see your score, the correct answer for every question and a short fact about each place.</p>
<h2>No account, nothing saved</h2>
<p>There is no login and no history. Your answers and scores stay in your browser only while the page is open. When you close or refresh the page they are gone.</p>
<h2>Syllabus and accuracy</h2>
<p>Chapters and the map list follow the CBSE Class X Social Science syllabus for 2026-27. Questions are written for revision and may contain mistakes, so please check important facts against your NCERT textbook and school notes. Crop and soil answers use approximate state regions. MAPpractice is an independent project and is not affiliated with, or endorsed by, CBSE or NCERT.</p>
<p>Found a wrong answer or a wrongly placed point? Please tell us on the <a href="/contact">contact page</a>.</p>
'''),
 'privacy': ('Privacy Policy', 'Privacy Policy | MapPractice',
  'How MapPractice handles data, cookies and advertising. No login, no accounts and no saved student data.', f'''
<p><em>Last updated: {UPDATED}</em></p>
<p>This policy explains what happens to information when you use MAPpractice at {SITE}. We keep it short because we collect very little.</p>
<h2>What we do not collect</h2>
<ul>
<li>There are no accounts, logins or sign-up forms.</li>
<li>We do not ask for your name, email, phone number, school or any other personal details.</li>
<li>Your answers, scores and progress are kept only in your browser's memory while the page is open. They are not sent to us and are not stored in cookies or local storage.</li>
</ul>
<h2>Hosting and server logs</h2>
<p>The website is hosted on Cloudflare Pages. Like most web hosts, Cloudflare may process technical data such as your IP address, browser type and the pages requested, to deliver the site and keep it secure. See Cloudflare's own privacy policy for details.</p>
<h2>Fonts</h2>
<p>The site loads its fonts from Google Fonts. Your browser therefore makes a request to Google's servers, which receive your IP address as part of that request.</p>
<h2>Analytics</h2>
<p>At the time of writing we do not run an analytics tool on the site. If that changes, this policy will be updated.</p>
<h2>Advertising</h2>
<p>MAPpractice may show ads served by Google AdSense in the future, to help cover the cost of running the site. If ads are shown:</p>
<ul>
<li>Third-party vendors, including Google, use cookies or similar technologies to serve ads based on your previous visits to this and other websites.</li>
<li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and other sites on the internet.</li>
<li>You can opt out of personalised advertising by visiting <a href="https://adssettings.google.com" rel="noopener">Google Ads Settings</a>. You can also visit <a href="https://www.aboutads.info" rel="noopener">aboutads.info</a> to opt out of some third-party vendors' use of cookies for personalised advertising.</li>
<li>Learn how Google uses information from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>.</li>
</ul>
<p>Ads are never placed on the map or quiz screen while you are answering questions.</p>
<h2>Cookies</h2>
<p>MAPpractice itself does not set cookies. Cookies may be set by Cloudflare for security, and by Google if ads are shown. You can block or delete cookies in your browser settings; the practice tool works without them.</p>
<h2>Children</h2>
<p>MAPpractice is made for Class 10 students, who are usually 14 to 16 years old. It is not directed at children under 13 and does not knowingly collect personal information from anyone.</p>
<h2>Changes to this policy</h2>
<p>If we change how the site works, we will update this page and its date.</p>
<h2>Contact</h2>
<p>Questions about this policy? Email <a href="mailto:{EMAIL}">{EMAIL}</a> or see the <a href="/contact">contact page</a>.</p>
'''),
 'terms': ('Terms and Conditions', 'Terms and Conditions | MapPractice',
  'The terms for using MapPractice, a free CBSE Class 10 SST map and quiz practice website.', f'''
<p><em>Last updated: {UPDATED}</em></p>
<p>By using MAPpractice ({SITE}) you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>Use of the site</h2>
<p>MAPpractice is free to use for personal study and classroom revision. Please do not misuse the site, attempt to disrupt it, or copy it in bulk, for example by scraping, to republish elsewhere.</p>
<h2>Study aid, not official material</h2>
<p>The questions, map positions and explanations are written for revision. We try to keep them accurate and aligned with the CBSE Class X Social Science syllabus, but we do not guarantee that they are complete, error-free or identical to what appears in an exam. Always verify important facts with your NCERT textbooks and teachers. MAPpractice is not affiliated with or endorsed by CBSE or NCERT.</p>
<h2>Maps</h2>
<p>The India map is a simplified study map. It is not a legal or survey map and should not be used for navigation or to settle boundary questions.</p>
<h2>No warranty and limitation of liability</h2>
<p>The site is provided "as is" and "as available". To the fullest extent allowed by law, we are not liable for any loss arising from your use of the site, including exam results.</p>
<h2>Advertising and third-party services</h2>
<p>The site may display ads from Google AdSense and uses third-party services such as Cloudflare and Google Fonts. Their own terms and privacy policies apply. See our <a href="/privacy">Privacy Policy</a>.</p>
<h2>Intellectual property</h2>
<p>The text, questions and design of MAPpractice belong to the site owner unless stated otherwise. Names such as CBSE and NCERT belong to their respective owners and are used only to describe the syllabus.</p>
<h2>Changes</h2>
<p>We may change the site or these terms at any time. The date above shows the latest update.</p>
<h2>Contact</h2>
<p>Questions? Email <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
'''),
 'contact': ('Contact', 'Contact MapPractice',
  'Contact MapPractice to report a wrong answer, a misplaced map point or to share feedback.', f'''
<p>We read every message. The most useful things to send are corrections and ideas that help students revise better.</p>
<h2>Email</h2>
<p><a href="mailto:{EMAIL}">{EMAIL}</a></p>
<h2>What to write about</h2>
<ul>
<li>A question or answer that looks wrong. Please include the subject, chapter and the question text.</li>
<li>A map point that is in the wrong place, with the name of the place.</li>
<li>A bug, or something that does not work on your phone or browser. Please mention the device and browser.</li>
<li>Suggestions for new features or chapters.</li>
</ul>
<h2>Please note</h2>
<p>Please do not send personal details of students. We cannot answer individual homework or exam questions. MAPpractice is an independent project, so replies can take a few days.</p>
'''),
}

TEMPLATE = '''<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="{site}/{slug}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="MapPractice" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:url" content="{site}/{slug}" />
<meta property="og:image" content="{site}/og.png" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<style>
:root {{ --bg:#101210; --card:#1a1d18; --text:#f3f5ef; --muted:#b9bfb0; --line:#33382f; --accent:#b6ff3b; --link:#b6ff3b; }}
@media (prefers-color-scheme: light) {{ :root {{ --bg:#f5f6f2; --card:#ffffff; --text:#1a1d18; --muted:#4b5045; --line:#cfd3c7; --accent:#3f7a00; --link:#2f5f00; }} }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--bg); color:var(--text); font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }}
header, footer {{ max-width:46rem; margin:0 auto; padding:1.25rem 1rem; display:flex; flex-wrap:wrap; gap:.75rem 1.5rem; align-items:center; justify-content:space-between; }}
header a.brand {{ display:inline-flex; align-items:center; gap:.5rem; font-weight:700; font-size:1.125rem; color:var(--text); text-decoration:none; }}
header a.brand img {{ height:36px; width:auto; }}
header a.brand span span {{ color:var(--accent); }}
main {{ max-width:46rem; margin:0 auto; padding:1rem; }}
article {{ background:var(--card); border:1px solid var(--line); border-radius:1rem; padding:1.5rem; }}
h1 {{ font-size:2rem; line-height:1.2; margin:0 0 1rem; }}
h2 {{ font-size:1.25rem; margin:1.75rem 0 .5rem; }}
p, li {{ color:var(--text); }}
p {{ margin:.5rem 0 1rem; }}
li {{ margin:.35rem 0; }}
a {{ color:var(--link); text-underline-offset:3px; }}
nav a {{ color:var(--muted); font-size:.9375rem; }}
.btn {{ display:inline-block; padding:.7rem 1.1rem; border-radius:.75rem; background:var(--accent); color:#101210; font-weight:600; text-decoration:none; }}
footer {{ border-top:1px solid var(--line); margin-top:2rem; color:var(--muted); font-size:.875rem; justify-content:center; text-align:center; }}
</style>
</head>
<body>
<header>
<a class="brand" href="/"><img src="/icon-192.png" width="36" height="36" alt="" /><span>MAP<span>practice</span></span></a>
<a class="btn" href="/">Start practising</a>
</header>
<main>
<article>
<h1>{h1}</h1>
{body}
</article>
</main>
<footer>
<nav aria-label="Site information"><a href="/about">About</a> &nbsp; <a href="/privacy">Privacy Policy</a> &nbsp; <a href="/terms">Terms</a> &nbsp; <a href="/contact">Contact</a></nav>
<p>MAPpractice is an independent study aid and is not affiliated with CBSE.</p>
</footer>
</body>
</html>
'''
for slug, (h1, title, desc, body) in PAGES.items():
    open(f'{ROOT}/public/{slug}.html', 'w').write(TEMPLATE.format(title=title, desc=desc, slug=slug, site=SITE, h1=h1, body=body.strip()))
    print('wrote', slug)
urls = [f'{SITE}/'] + [f'{SITE}/{s}' for s in PAGES]
with open(f'{ROOT}/public/sitemap.xml', 'w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u in urls:
        f.write(f'  <url>\n    <loc>{u}</loc>\n    <lastmod>2026-12-23</lastmod>\n  </url>\n')
    f.write('</urlset>\n')
