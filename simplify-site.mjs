import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const base='https://tejasramdassds-sudo.github.io/';
const cornell='https://sites.coecis.cornell.edu/tejasramdas/';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const jmp=JSON.parse(readFileSync(join(root,'jmp-current.json'),'utf8'));
const cv='assets/Tejas_Ramdas_CV.pdf';
const management=[
 [jmp.title,'Tejas Ramdas','generative-inventions.html',jmp.abstract],
 ['Shaping the Search Landscape: Generative Inventions and Follow-On Invention','Tejas Ramdas','shaping-the-search-landscape.html'],
 ['Spontaneous Coordination and Common Knowledge in AI Collectives','Tejas Ramdas and Michael W. Macy','ai-collectives.html'],
 ['Generative Inventions and Changing Recombination Spaces','Tejas Ramdas and Y. Samuel Wang'],
 ['The Demand for Executive Skills','Stephen Hansen, Tejas Ramdas, Raffaella Sadun, and Joseph Fuller','https://www.nber.org/papers/w28959'],
 ['Visualizing a Century of Management Ideas','Tejas Ramdas, Raffaella Sadun, and Nicholas Bloom','https://hbr.org/2022/09/visualizing-a-century-of-management-ideas']
];
const statistics=[
 ['The Genesis of Constitutions: A Natural Language Processing Approach','Tejas Ramdas, Patrick Huang, Nuno Garoupa, Martin T. Wells, Yun-chien Chang, and Tom Ginsburg'],
 ['Algorithmic Selection of Iconic Constitutions','Tejas Ramdas, C. Huang, Nuno Garoupa, Martin T. Wells, Yun-chien Chang, and Tom Ginsburg','https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5437774'],
 ['Bellwether Trades: Characteristics of Trades Influential in Predicting Future Price Movements in Markets','Tejas Ramdas and Martin T. Wells','https://arxiv.org/abs/2409.05192'],
 ['A Phylogenetic Tree of Constitutions 1799 to 2025','Tejas Ramdas, Martin T. Wells, and Yun-chien Chang']
];
const researchList=items=>`<ul class="paper-list">${items.map(([title,authors,url,abstract])=>`<li><h3>${url?`<a href="${e(url)}">${e(title)}</a>`:e(title)}</h3><p class="authors">${e(authors)}</p>${abstract?`<details><summary>Abstract</summary><p>${e(abstract)}</p></details>`:''}</li>`).join('')}</ul>`;
const description='Tejas Ramdas, Cornell University. Research on technological innovation, technology strategy, AI collectives, and statistical methods.';
const nav=[['index.html','About'],['research.html','Research'],['teaching.html','Teaching Assistant Experience'],['cv.html','CV']];
function write(file,title,body){
 const active=nav.find(([f])=>f===file)?.[0];
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)} | Tejas Ramdas</title><meta name="description" content="${e(description)}"><meta name="robots" content="noindex, follow"><meta name="google-site-verification" content="HO2lcfGB0txjI-IF2DABt29dFvfqq5JjdVegt3W-X1k"><link rel="canonical" href="${base}${file==='index.html'?'':file}"><meta property="og:image" content="${base}assets/tejas-ramdas-portrait-wide.jpg"><link rel="stylesheet" href="minimal.css?v=20261129"><script src="script.js?v=20261129" defer></script></head><body><a class="skip-link" href="#main">Skip to content</a><header><div class="shell masthead"><a class="brand" href="index.html">Tejas Ramdas</a><nav aria-label="Main navigation">${nav.map(([f,label])=>`<a href="${f}"${f===active?' aria-current="page"':''}>${label}</a>`).join('')}</nav></div></header><main id="main" class="shell">${body}</main><footer class="shell"><span>Tejas Ramdas</span><div><a href="${cornell}">Cornell website</a><a href="mailto:tr336@cornell.edu">Email</a><a href="privacy.html">Privacy</a></div></footer></body></html>`;
 writeFileSync(join(root,file),html);
}
write('index.html','Tejas Ramdas',`<div class="profile"><img class="portrait" src="assets/tejas-ramdas-portrait-wide.jpg" alt="Tejas Ramdas" width="1530" height="1028"><div><h1>Tejas Ramdas</h1><p class="affiliation">Cornell University</p><p>I study technological innovation, technology strategy, and the social dynamics of AI collectives. My work examines how new inventions reshape firms' opportunities to compete.</p><p>I hold a Ph.D. in Management from Cornell University and am a Ph.D. candidate in Statistics (expected May 2027). My statistics research develops and applies methods in machine learning, natural language processing, and network analysis.</p><p class="profile-links"><a href="mailto:tr336@cornell.edu">tr336@cornell.edu</a><a href="${cv}" data-track="download_document" data-track-target="cv">CV</a><a href="https://scholar.google.com/citations?user=CXrL68IAAAAJ">Google Scholar</a><a href="https://www.linkedin.com/in/tejas-ramdas-/">LinkedIn</a></p></div></div>`);
write('research.html','Research',`<h1>Research</h1><section><h2>Management</h2>${researchList(management)}</section><section><h2>Statistics</h2>${researchList(statistics)}</section>`);
write('teaching.html','Teaching Assistant Experience',`<h1>Teaching Assistant Experience</h1><div class="reading"><p>I have served as a teaching assistant for undergraduate, graduate, and MBA courses in strategy, innovation, economics, and quantitative methods.</p><p>My TA experience includes technology and innovation strategy, competitive analysis, entrepreneurship, machine learning, optimization, and time series analysis.</p><h2>Statistical Software Sections</h2><p>Separately, I have led statistical software sections for Statistical Theory and Applications (MATH 1710), Probability and Statistics for Social Science (ECON 3010), and Statistical Methods for the Social Sciences II (ILRST 2110).</p><p><a href="teaching-evaluations.html">Section evaluations</a> &nbsp; <a href="assets/Teaching_Evaluations_Tejas_Ramdas.pdf" data-track="download_document" data-track-target="teaching_evaluations">Complete evaluation reports (PDF)</a></p></div>`);
write('cv.html','Curriculum Vitae',`<h1>Curriculum Vitae</h1><p><a class="cv-link" href="${cv}" data-track="download_document" data-track-target="cv">Download CV (PDF)</a></p><p class="muted">November 2026</p>`);
for(const item of management.slice(0,3)){
 const [title,authors,file,abstract]=item;
 write(file,title,`<article class="reading"><h1>${e(title)}</h1><p class="authors">${e(authors)}</p>${abstract?`<h2>Abstract</h2><p>${e(abstract)}</p>`:''}<p><a href="research.html">Research</a></p></article>`);
}
// Keep existing evaluation reports intact behind a single Teaching link.
const evalFile=join(root,'teaching-evaluations.html');
const evalHtml=readFileSync(evalFile,'utf8');
const main=evalHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];
if(main)write('teaching-evaluations.html','Teaching Evaluations',main);
const privacyHtml=readFileSync(join(root,'privacy.html'),'utf8');
const privacyMain=privacyHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];
if(privacyMain)write('privacy.html','Privacy',privacyMain);
const keep=new Set([...nav.map(x=>x[0]),'generative-inventions.html','shaping-the-search-landscape.html','ai-collectives.html','teaching-evaluations.html','privacy.html']);
for(const file of readdirSync(root).filter(x=>x.endsWith('.html')&&!keep.has(x))){
 write(file,'Research',`<h1>Research</h1><p><a href="research.html">View research</a></p>`);
}
writeFileSync(join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...keep].map(f=>`<url><loc>${base}${f==='index.html'?'':f}</loc></url>`).join('')}</urlset>`);
console.log('Published minimal page content; no paper downloads or research figures.');
