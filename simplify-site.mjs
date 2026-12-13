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
const homeStyles=`<style>
  :root {
    color-scheme: dark;
    --mono: ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
    --error: #ff7575;
    --muted: #a8a8b2;
    --line: #353539;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    padding: 40px 24px;
    background: #101012;
    color: #f4f4f5;
    font: 16px/1.5 system-ui, sans-serif;
  }
  main {
    --inset: 30px;
    width: min(100%, 860px);
    margin: auto;
    border: 1px solid var(--line);
    border-top: 3px solid #ff5656;
    border-radius: 7px;
    background: #1a1a1d;
    box-shadow: 0 16px 48px #0004;
    overflow-wrap: anywhere;
  }
  h1 {
    display: flex;
    gap: 12px;
    align-items: center;
    margin: 0;
    padding: 26px var(--inset) 0;
    font-size: 24px;
    font-weight: 600;
    line-height: 1.3;
  }
  h1 svg { color: var(--error); flex: none; }
  .message {
    margin: 14px var(--inset) 26px;
    color: var(--error);
    font: 15px/1.6 var(--mono);
  }
  .location {
    padding: 12px var(--inset);
    color: #d4d4d8;
    font: 13px/1.6 var(--mono);
    border-block: 1px solid var(--line);
    background: #212124;
  }
  .location span, .stack span { color: var(--muted); }
  .source {
    display: block;
    padding: 15px 0;
    background: #141416;
    border-bottom: 1px solid var(--line);
    font: 14px/1.8 var(--mono);
  }
  .source > span {
    display: grid;
    grid-template-columns: 5ch minmax(0, 1fr);
    padding: 0 var(--inset);
    white-space: pre-wrap;
  }
  .source > span::before { content: attr(data-line); color: #909099; }
  .source .fault { background: #ff53531a; box-shadow: inset 3px 0 #ff5656; }
  .source .fault::before { color: var(--error); }
  .kw { color: #cba5ff; }
  .fn { color: #8bc8ff; }
  .type { color: #77debd; }
  .fault .fn { text-decoration: underline wavy #ff6565; text-underline-offset: 4px; }
  summary {
    cursor: pointer;
    padding: 18px var(--inset);
    font-size: 16px;
    font-weight: 600;
  }
  summary::marker { color: var(--muted); font-size: 12px; }
  summary:hover { background: #ffffff05; }
  summary:focus-visible { outline: 2px solid #8bc8ff; outline-offset: -3px; }
  .stack { list-style: none; margin: 0; padding: 0 var(--inset) 21px; }
  .stack li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 5px 0;
    font: 13px/1.55 var(--mono);
  }
  @media (max-width: 620px) {
    body { padding: 14px 10px; }
    main { --inset: 16px; }
    h1 { font-size: 20px; gap: 9px; padding-top: 20px; }
    .message { font-size: 14px; margin-block: 12px 20px; }
    .location, .source { font-size: 12px; }
    .source > span { grid-template-columns: 3.5ch minmax(0, 1fr); }
    .stack li { display: block; }
    .stack span { display: block; font-size: 12px; }
  }
</style>`;
function write(file,title,body){
 const home=file==='index.html';
 const active=nav.find(([f])=>f===file)?.[0];
 const pageTitle=home?title:`${title} | Tejas Ramdas`;
 const styles=home?homeStyles:'<link rel="stylesheet" href="minimal.css?v=20261129">';
 const content=home?body:`<a class="skip-link" href="#main">Skip to content</a><header><div class="shell masthead"><a class="brand" href="index.html">Tejas Ramdas</a><nav aria-label="Main navigation">${nav.map(([f,label])=>`<a href="${f}"${f===active?' aria-current="page"':''}>${label}</a>`).join('')}</nav></div></header><main id="main" class="shell">${body}</main><footer class="shell"><span>Tejas Ramdas</span><div><a href="${cornell}">Cornell website</a><a href="mailto:tr336@cornell.edu">Email</a><a href="privacy.html">Privacy</a></div></footer>`;
 const preview=home?'':`<meta property="og:image" content="${base}assets/tejas-ramdas-portrait-wide.jpg">`;
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(pageTitle)}</title><meta name="description" content="${e(home?title:description)}"><meta name="robots" content="noindex, follow"><meta name="google-site-verification" content="HO2lcfGB0txjI-IF2DABt29dFvfqq5JjdVegt3W-X1k"><link rel="canonical" href="${base}${home?'':file}">${preview}${styles}<script src="script.js?v=20261129" defer></script></head><body>${content}</body></html>`;
 writeFileSync(join(root,file),html);
}
// Static diagnostic only. No exception is thrown and no runtime files are exposed.
write('index.html','Unhandled Runtime Error',`<main id="main">
  <h1>
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
    </svg>
    Unhandled Runtime Error
  </h1>
  <p class="message"><strong>TypeError:</strong> Cannot read properties of null (reading 'getBoundingClientRect')</p>
  <div class="location">src/renderer/layout.ts:86:13 <span>@ measureRoot</span></div>
  <code class="source">
    <span data-line="84"><span><span class="kw">function</span> <span class="fn">measureRoot</span>(root: <span class="type">Root</span>) {</span></span>
    <span data-line="85"><span>  <span class="kw">const</span> el = root.container;</span></span>
    <span data-line="86" class="fault"><span>  <span class="kw">return</span> el.<span class="fn">getBoundingClientRect</span>();</span></span>
    <span data-line="87"><span>}</span></span>
  </code>
  <details open>
    <summary>Call Stack</summary>
    <ol class="stack">
      <li>measureRoot <span>src/renderer/layout.ts:86:13</span></li>
      <li>computeLayout <span>src/renderer/layout.ts:142:18</span></li>
      <li>commitLayoutEffects <span>src/renderer/commit.ts:309:7</span></li>
      <li>commitRoot <span>src/renderer/commit.ts:421:5</span></li>
      <li>performSyncWorkOnRoot <span>src/runtime/scheduler.ts:218:11</span></li>
      <li>flushSyncCallbacks <span>src/runtime/queue.ts:57:9</span></li>
    </ol>
  </details>
</main>`);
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
