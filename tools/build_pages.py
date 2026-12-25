"""Generates the static information pages in public/ (about, privacy, terms, contact).
Run: python3 -I tools/build_pages.py   (from the project root)"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://mappractice.pages.dev'
CONTACT_URL = 'https://thecraftragency.com'   # public contact shown on the Contact page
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
<p>MAPpractice includes Google AdSense code and may show ads served by Google, to help cover the cost of running the site. When ads are shown:</p>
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
<p>Questions about this policy? Please use the details on the <a href="/contact">contact page</a>.</p>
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
<p>The site includes Google AdSense and uses third-party services such as Cloudflare and Google Fonts. Their own terms and privacy policies apply. See our <a href="/privacy">Privacy Policy</a>.</p>
<h2>Intellectual property</h2>
<p>The text, questions and design of MAPpractice belong to the site owner unless stated otherwise. Names such as CBSE and NCERT belong to their respective owners and are used only to describe the syllabus.</p>
<h2>Changes</h2>
<p>We may change the site or these terms at any time. The date above shows the latest update.</p>
<h2>Contact</h2>
<p>Questions? Please use the details on the <a href="/contact">contact page</a>.</p>
'''),
 'contact': ('Contact', 'Contact MapPractice',
  'Contact MapPractice to report a wrong answer, a misplaced map point or to share feedback.', f'''
<p>We read every message. The most useful things to send are corrections and ideas that help students revise better.</p>
<h2>How to reach us</h2>
<p>Visit <a href="{CONTACT_URL}" rel="noopener">thecraftragency.com</a> and use the contact details there. Please mention "MAPpractice" in your message.</p>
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
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9633105642686647" crossorigin="anonymous"></script>
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<style>
:root {{ --bg:#101210; --card:#1a1d18; --text:#f3f5ef; --muted:#b9bfb0; --line:#33382f; --accent:#b6ff3b; --link:#b6ff3b; --btnfg:#101210; }}
@media (prefers-color-scheme: light) {{ :root {{ --bg:#f5f6f2; --card:#ffffff; --text:#1a1d18; --muted:#4b5045; --line:#cfd3c7; --accent:#3f7a00; --link:#2f5f00; --btnfg:#ffffff; }} }}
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
.btn {{ display:inline-block; padding:.7rem 1.1rem; border-radius:.75rem; background:var(--accent); color:var(--btnfg); font-weight:600; text-decoration:none; }}
table {{ width:100%; border-collapse:collapse; font-size:.9375rem; margin:.5rem 0 1.25rem; }}
th, td {{ text-align:left; vertical-align:top; padding:.55rem .6rem; border-bottom:1px solid var(--line); }}
th {{ color:var(--muted); font-weight:600; }}
.scroll {{ overflow-x:auto; }}
.cards {{ display:grid; gap:.75rem; grid-template-columns:repeat(auto-fit,minmax(15rem,1fr)); padding:0; list-style:none; }}
.cards a {{ display:block; padding:1rem; border:1px solid var(--line); border-radius:.75rem; text-decoration:none; color:var(--text); }}
.cards a:hover {{ border-color:var(--accent); }}
.cards small {{ display:block; color:var(--muted); }}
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
<nav aria-label="Site information"><a href="/map-work">Map work guides</a> &nbsp; <a href="/syllabus">Syllabus</a> &nbsp; <a href="/faq">FAQ</a> &nbsp; <a href="/about">About</a> &nbsp; <a href="/privacy">Privacy Policy</a> &nbsp; <a href="/terms">Terms</a> &nbsp; <a href="/contact">Contact</a></nav>
<p>MAPpractice is an independent study aid and is not affiliated with CBSE.</p>
</footer>
</body>
</html>
'''
for slug, (h1, title, desc, body) in PAGES.items():
    os.makedirs(os.path.dirname(f'{ROOT}/public/{slug}.html'), exist_ok=True)
    open(f'{ROOT}/public/{slug}.html', 'w').write(TEMPLATE.format(title=title, desc=desc, slug=slug, site=SITE, h1=h1, body=body.strip()))
    print('wrote', slug)

# ---------------- chapter map-work guides (generated from the app's own map data) ----------------
import json, re, html
items = json.loads(re.search(r'MapItem\[\] = (\[.*\]);', open(f'{ROOT}/src/data/mapData.ts').read(), re.S).group(1))
GUIDES = [
 ('resources-and-development', 'Geography', 'Chapter 1: Resources and Development', 'Soil types of India',
  'Identify the major soil types of India on the map: alluvial, black, red and yellow, laterite, arid, and forest and mountain soil.',
  ['In this chapter the board paper asks you to <strong>identify</strong> the major soil types, not to point at a single town. Learn which part of India each soil covers.',
   'The soil regions on this site are approximate state regions, which is fine for revision. In the exam, follow the shading in your textbook map.'],
  ['Alluvial soil is the widest: the northern plains and the eastern coastal plains.', 'Black soil sits on the Deccan lava plateau and suits cotton.', 'Laterite soil goes with heavy rain (Kerala, Meghalaya), arid soil with the Thar desert (Rajasthan), forest and mountain soil with the Himalayas.']),
 ('water-resources', 'Geography', 'Chapter 3: Water Resources', 'Dams and multipurpose projects',
  'Locate the eight dams in the CBSE list: Salal, Bhakra Nangal, Tehri, Rana Pratap Sagar, Sardar Sarovar, Hirakud, Nagarjuna Sagar and Tungabhadra.',
  ['Every dam on the list sits on a named river, so the river is your best clue. Mark each dam with a small symbol on the river line, not in the middle of a state.',
   'Learn the dams from north to south. That order also helps you place them on the map.'],
  ['North to south: Salal, Bhakra Nangal, Tehri, Rana Pratap Sagar, Sardar Sarovar, Hirakud, Nagarjuna Sagar, Tungabhadra.', 'Rivers in the same order: Chenab, Satluj, Bhagirathi, Chambal, Narmada, Mahanadi, Krishna, Tungabhadra.', 'Hirakud is in western Odisha, not on the coast.']),
 ('agriculture', 'Geography', 'Chapter 4: Agriculture', 'Crop-growing areas and top producer states',
  'Identify the major rice and wheat areas, and the largest producer states of sugarcane, tea, coffee, rubber, cotton and jute.',
  ['Agriculture map questions are for <strong>identification</strong>. You may be asked to name the crop shown on a shaded map, or to mark the leading states of a crop.',
   'Pair every crop with its top state first, then learn the other states.'],
  ['Rice: eastern and southern plains and deltas. Wheat: the north and north-west plains.', 'Tea: Assam and West Bengal. Coffee: Karnataka (also Kerala, Tamil Nadu). Rubber: Kerala.', 'Cotton: Gujarat and Maharashtra (black soil). Jute: West Bengal. Sugarcane: Uttar Pradesh, then Maharashtra and Karnataka.']),
 ('minerals-and-energy', 'Geography', 'Chapter 5: Minerals and Energy Resources', 'Mines, oil fields and power plants',
  'Locate iron ore mines, coal mines, oil fields, thermal power plants and nuclear power plants from the CBSE list.',
  ['This chapter has the longest list: 22 places in five groups. Learn one group at a time, and note the state of each place.',
   'Several places are in the same region (for example the Damodar valley coal mines), so grouping them makes them easy to remember.'],
  ['Mumbai High and Bassein are offshore: mark them in the sea, not on land.', 'Nuclear plants from north to south: Narora, Kakrapara, Tarapur, Kalpakkam.', 'Digboi and Naharkatia are oil fields in Assam, close to each other.']),
 ('manufacturing-industries', 'Geography', 'Chapter 6: Manufacturing Industries', 'Cotton textile, iron and steel, software parks',
  'Locate cotton textile centres, iron and steel plants and software technology parks from the CBSE list.',
  ['Industries follow raw material, power and markets. Cotton textile centres lie near cotton-growing black soil, and iron and steel plants lie near iron ore and coal.',
   'Software technology parks are mostly in big cities and state capitals. Learn them as one city list.'],
  ['Iron and steel plants: Durgapur, Bokaro, Jamshedpur, Bhilai, Vijayanagar, Salem.', 'Cotton textile: Mumbai, Indore, Surat, Kanpur, Coimbatore.', 'Software parks include Noida, Gandhinagar, Pune, Hyderabad, Bengaluru, Chennai and Thiruvananthapuram, along with Mumbai.']),
 ('lifelines', 'Geography', 'Chapter 7: Lifelines of National Economy', 'Sea ports and international airports',
  'Locate the major sea ports and international airports from the CBSE list. This chapter is assessed through map pointing only.',
  ['Chapter 7 has no theory questions in the board paper; only map pointing is evaluated. That makes the ports and airports list worth learning well.',
   'Go round the coast: west coast ports first, then the east coast. Airports are named after leaders, so learn the city and the airport name together.'],
  ['West coast: Kandla, Mumbai, Marmagao, New Mangalore, Kochi. South tip: Tuticorin.', 'East coast: Chennai, Visakhapatnam, Paradip, Haldia.', 'Airports: Amritsar, Delhi, Mumbai, Chennai, Kolkata, Hyderabad.']),
 ('nationalism-in-india', 'History', 'Nationalism in India', 'Congress sessions and Gandhian movements',
  'Locate the Congress sessions at Calcutta, Nagpur and Madras and the places of the Kheda, Champaran and Ahmedabad Satyagrahas, Jallianwala Bagh and the Dandi March.',
  ['History map work in Class 10 covers eight places. Pair each place with its year and what happened there.',
   'The three Satyagrahas of 1917-18 were Champaran (indigo), Kheda (revenue) and Ahmedabad (mill workers). Jallianwala Bagh (1919) is in Amritsar and Dandi (1930) is on the Gujarat coast.'],
  ['Congress sessions: Calcutta (Sept 1920), Nagpur (Dec 1920), Madras (1927).', 'Champaran is in Bihar. Kheda and Ahmedabad are in Gujarat.', 'Dandi is on the coast of Gujarat, the end of the Salt March.']),
]
def e(s): return html.escape(s)
def guide_body(slug, subject, kicker, sub, desc, intro, tips):
    its = [i for i in items if i['chapterId'] == slug]
    groups = {}
    for i in its: groups.setdefault(i['kind'], []).append(i)
    out = [f'<p><strong>{e(subject)} · {e(kicker)}</strong></p>']
    out += [f'<p>{t}</p>' for t in intro]
    out.append('<h2>Quick tips</h2><ul>' + ''.join(f'<li>{e(t)}</li>' for t in tips) + '</ul>')
    out.append(f'<h2>All {len(its)} map items</h2>')
    for kind, gl in groups.items():
        out.append(f'<h3>{e(kind)}</h3><div class="scroll"><table><thead><tr><th>Name</th><th>Where</th><th>Remember</th></tr></thead><tbody>')
        for i in gl:
            nm = i['name'].replace(': major producing states', '')
            out.append(f'<tr><td><strong>{e(nm)}</strong></td><td>{e(i["hint"])}</td><td>{e(i["fact"])}</td></tr>')
        out.append('</tbody></table></div>')
    out.append('<h2>Practise this chapter</h2><p>Test yourself on this chapter with the interactive map. Every test has at least 10 questions.</p><p><a class="btn" href="/">Start practising</a></p>')
    out.append('<p>More: <a href="/map-work">all Class 10 SST map work guides</a>.</p>')
    return '\n'.join(out)

for slug, subject, kicker, sub, desc, intro, tips in GUIDES:
    path = f'map-work/{slug}'
    n = len([i for i in items if i['chapterId'] == slug])
    title = f'{kicker.split(": ")[-1]} Map Work, CBSE Class 10 SST | MapPractice'
    PAGES[path] = (f'{kicker.split(": ")[-1]}: {sub}', title, desc, guide_body(slug, subject, kicker, sub, desc, intro, tips))
hub = ['<p>This is the CBSE Class X Social Science map work list for 2026-27, chapter by chapter. Each guide lists every place with its location and a short fact, and links to interactive practice.</p>',
       '<p>In the board paper, map items are worth a few marks, and they come from the official list in the syllabus. Geography has 5 chapters with map work and History has one. Political Science and Economics have no map work.</p>',
       '<ul class="cards">']
for slug, subject, kicker, sub, desc, intro, tips in GUIDES:
    n = len([i for i in items if i['chapterId'] == slug])
    hub.append(f'<li><a href="/map-work/{slug}"><strong>{e(kicker)}</strong><small>{e(subject)} · {n} items · {e(sub)}</small></a></li>')
hub.append('</ul><p>New to map work? Read our <a href="/map-work-tips">study tips</a> and the <a href="/syllabus">syllabus overview</a>. Always cross-check with your school and the latest CBSE circular. <a href="/">Start practising</a>.</p>')
PAGES['map-work'] = ('CBSE Class 10 SST Map Work 2026-27', 'CBSE Class 10 SST Map Work List 2026-27 | MapPractice',
  'Chapter-wise CBSE Class 10 Social Science map work for 2026-27: soils, dams, crops, minerals, industries, ports, airports and Nationalism in India.', '\n'.join(hub))

# ---------------- extra pages: syllabus, map-work tips, FAQ ----------------
chap = json.loads(re.search(r'CHAPTERS: Chapter\[\] = (\[.*\]);', open(f'{ROOT}/src/data/chapters.ts').read(), re.S).group(1))
SUBJ_NAMES = {'geography': 'Geography', 'history': 'History', 'political-science': 'Political Science', 'economics': 'Economics'}
NOTES = {
 'making-of-a-global-world': 'For the board paper, only the pre-modern world part (sub-topics 1 to 1.3) is assessed.',
 'age-of-industrialisation': 'Assessed through periodic assessment, not the board paper.',
 'globalisation': 'Only "What is globalisation?" and the factors that enabled globalisation are covered; the rest is an interdisciplinary project.',
 'lifelines': 'Only map pointing is evaluated for this chapter.',
}
quiz = json.loads(re.search(r'QUIZ_QUESTIONS: QuizQuestion\[\] = (\[.*\]);', open(f'{ROOT}/src/data/quizData.ts').read(), re.S).group(1))
syl = ['<p>MAPpractice follows the CBSE Class X Social Science syllabus for 2026-27. This page lists the chapters and what you can practise for each. Always confirm details with your school and the latest CBSE circular.</p>']
for sid, sname in SUBJ_NAMES.items():
    syl.append(f'<h2>{sname}</h2><ul>')
    for c in [c for c in chap if c['subject'] == sid]:
        m = len([i for i in items if i['chapterId'] == c['id']]); q = len([x for x in quiz if x['chapterId'] == c['id']])
        parts = ([f'<a href="/map-work/{c["id"]}">{m} map items</a>'] if m else []) + ([f'{q} MCQs'] if q else [])
        note = f' <em>{e(NOTES[c["id"]])}</em>' if c['id'] in NOTES else ''
        syl.append(f'<li><strong>{e(c["title"])}</strong>: {e(c["description"])} ({", ".join(parts)}).{note}</li>')
    syl.append('</ul>')
syl.append('<p>Consumer Rights (Economics) is project work in the syllabus, so it has no quiz here.</p><p><a class="btn" href="/">Start practising</a></p>')
PAGES['syllabus'] = ('CBSE Class 10 SST Syllabus 2026-27: Chapters and Practice', 'CBSE Class 10 SST Syllabus 2026-27 Chapter List | MapPractice',
  'Chapter list of the CBSE Class X Social Science syllabus 2026-27 for Geography, History, Political Science and Economics, with map work and MCQ practice for each.', '\n'.join(syl))

PAGES['map-work-tips'] = ('How to Practise Map Work for Class 10 SST', 'How to Practise CBSE Class 10 SST Map Work: Study Tips | MapPractice',
  'Simple, practical tips to learn and remember CBSE Class 10 SST map work: group places, use rivers and coasts as clues, and practise until you can mark without hints.', """
<p>Map work is easy marks if you practise it the right way. These tips come from how the places on the list are connected.</p>
<h2>1. Learn in groups, not one by one</h2>
<p>Do one group at a time: the eight dams, then the coal mines, then the ports. A group of 5 to 8 places is easy to hold in your head.</p>
<h2>2. Use rivers and coasts as clues</h2>
<p>Every dam sits on a river. Ports sit on the west or east coast. Mines and plants cluster in regions such as the Damodar valley. If you know the river or the coast, you know roughly where to mark.</p>
<h2>3. Go north to south</h2>
<p>Learn each list from the top of the map to the bottom. It gives you a fixed order, and it stops you from skipping places.</p>
<h2>4. Pair every place with its state</h2>
<p>If you forget the exact spot, the state still gets you close. Revise place and state together, for example "Bailadila: Chhattisgarh".</p>
<h2>5. Practise both ways</h2>
<p>Practise <strong>Locate</strong> (mark the place) and <strong>Identify</strong> (name the marked place). Board papers can ask either way. In MAPpractice, choose Mixed to practise both.</p>
<h2>6. Take small, repeated tests</h2>
<p>Ten questions a day for a week beats one long session. Use the review at the end of each test and practise your mistakes again.</p>
<h2>7. In the exam</h2>
<ul>
<li>Follow the instructions on your question paper for how to mark and label.</li>
<li>Write the names with correct spelling and keep your marking neat.</li>
<li>Offshore items such as Mumbai High and Bassein go in the sea, not on land.</li>
</ul>
<p>Ready? <a href="/map-work">Read the chapter guides</a> or <a href="/">start a practice test</a>.</p>
""")

PAGES['faq'] = ('Frequently Asked Questions', 'FAQ: MapPractice CBSE Class 10 SST Practice',
  'Answers about MapPractice: is it free, do I need to log in, is my score saved, how many questions, does it work on a phone and is it official.', """
<h2>Is MAPpractice free?</h2>
<p>Yes. It is free to use. The site may show ads to cover its running costs.</p>
<h2>Do I need to log in?</h2>
<p>No. There is no login, sign-up or account.</p>
<h2>Is my score or progress saved?</h2>
<p>No. Everything stays in your browser only while the page is open. If you close or refresh the page, it is gone.</p>
<h2>How many questions are in a test?</h2>
<p>At least 10. You can choose more for chapters that have enough questions.</p>
<h2>Why does the test open in full screen?</h2>
<p>Full screen helps you focus. If you leave full screen or press the Back button, the test restarts from question 1 with the questions reshuffled. On some phones, such as iPhone Safari, full screen is not available, but Back still restarts the test.</p>
<h2>Does it work on a phone?</h2>
<p>Yes. On the map you can drag to move, pinch to zoom, and tap to place your marker. On a computer you can use the mouse wheel to zoom.</p>
<h2>Does it have sound?</h2>
<p>Yes, short sound effects play for correct and wrong answers. Use the speaker button at the top to turn sound off.</p>
<h2>Which syllabus does it follow?</h2>
<p>The CBSE Class X Social Science syllabus for 2026-27. See the <a href="/syllabus">syllabus page</a> for the chapter list.</p>
<h2>Is MAPpractice official?</h2>
<p>No. It is an independent study aid, not affiliated with CBSE or NCERT. Questions can contain mistakes, so check important facts with your textbook.</p>
<h2>I found a mistake. What should I do?</h2>
<p>Please tell us on the <a href="/contact">contact page</a>.</p>
""")

for slug in ['map-work', 'syllabus', 'map-work-tips', 'faq'] + [f'map-work/{g[0]}' for g in GUIDES]:
    h1, title, desc, body = PAGES[slug]
    os.makedirs(os.path.dirname(f'{ROOT}/public/{slug}.html'), exist_ok=True)
    open(f'{ROOT}/public/{slug}.html', 'w').write(TEMPLATE.format(title=title, desc=desc, slug=slug, site=SITE, h1=h1, body=body))
    print('wrote', slug)
urls = [f'{SITE}/'] + [f'{SITE}/{s}' for s in PAGES]
with open(f'{ROOT}/public/sitemap.xml', 'w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u in urls:
        f.write(f'  <url>\n    <loc>{u}</loc>\n    <lastmod>2026-12-23</lastmod>\n  </url>\n')
    f.write('</urlset>\n')
