const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const search=require("../docs/assets/js/portfolio-refresh.js");
const root=path.resolve(__dirname,"../docs"),prefix="/majid-alsakani-portfolio/";
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".webp":"image/webp",".svg":"image/svg+xml",".mp4":"video/mp4",".ico":"image/x-icon",".json":"application/json",".woff2":"font/woff2"};
const server=http.createServer((req,res)=>{
 try{const url=new URL(req.url,"http://localhost");if(!url.pathname.startsWith(prefix)){res.writeHead(404).end();return}let f=path.resolve(root,decodeURIComponent(url.pathname.slice(prefix.length)));if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403).end();return}if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,"index.html");if(!fs.existsSync(f)){res.writeHead(404).end();return}res.writeHead(200,{"content-type":types[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(res)}catch(e){res.writeHead(400).end()}
});
async function main(){
 assert(search.matches({category:"ai",text:"Omni Agent AI أُومني"},"اومني","ai"));
 assert(search.matches({category:"ai",text:"Omni Agent AI"},"agent omni",""));
 assert(!search.matches({category:"ai",text:"Omni Agent AI"},"omni","data"));
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
 const base="http://127.0.0.1:"+server.address().port+prefix;
 const browser=await chromium.launch({headless:true});
 fs.mkdirSync("visual-qa",{recursive:true});
 try {
  const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:"reduce"});
  const page=await context.newPage();const errors=[],missing=[],videoRequests=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.url().startsWith(base)&&r.status()>=400)missing.push(r.status()+" "+r.url())});
  page.on("request",r=>{if(r.url().endsWith(".mp4"))videoRequests.push(r.url())});
  await page.route("**/formsubmit.co/**",r=>r.abort()); // Never submit an actual enquiry.
  const load=async p=>{await page.goto(base+p,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>document.readyState!=="loading");await page.locator("h1").waitFor({state:"visible"});await page.evaluate(()=>document.fonts.ready).catch(()=>{});};
  const shot=async name=>{await page.screenshot({path:"visual-qa/"+name+".png",animations:"disabled",timeout:30000})};
  const width=async()=>{const info=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll("body *")].filter(n=>{const b=n.getBoundingClientRect();return b.width>0&&(b.right>innerWidth+2||b.left< -2)&&getComputedStyle(n).visibility!=="hidden"}).slice(0,30).map(n=>({name:n.tagName,cls:String(n.className).slice(0,80),left:Math.round(n.getBoundingClientRect().left),right:Math.round(n.getBoundingClientRect().right)}))}));if(info.scroll>info.width+1){console.error(JSON.stringify(info));await shot("overflow-diagnostic");}assert(info.scroll<=info.width+1,"Horizontal overflow at "+page.url())};
  const visibleCount=async()=>page.locator(".projects-archive-card:not([hidden])").count();
  const paths=async selector=>{for(const link of await page.locator(selector).evaluateAll(as=>as.map(a=>a.getAttribute("href")).filter(h=>h&&h.startsWith("/majid-alsakani-portfolio/")))){const u=new URL(link,base);const r=await context.request.get(u.href);assert.equal(r.status(),200,link)}};
  await load("");assert.match(await page.locator("h1").innerText(),/Majid Al-Sakani/);
  await page.locator("[data-reel-control]").waitFor({state:"visible"});assert.equal(await page.locator("video.hero-reel").getAttribute("src"),null);
  assert.equal(videoRequests.length,0,"Decorative video requested before user input");
  assert.equal(await page.locator(".project-index-featured .project-card").count(),3);
  assert.equal(await page.locator(".roadmap-metrics progress").getAttribute("value"),"306");
  assert.equal(await page.locator("#work").getAttribute("open"),null);
  await width();await shot("home-en-desktop");
  await page.locator("#projects").scrollIntoViewIfNeeded();await shot("featured-en-desktop");
  await page.locator("#work summary").click();assert(await page.locator("#work").evaluate(n=>n.open));
  assert.equal(await page.locator("#work .cine-scene:visible").count(),3);await shot("walkthrough-en-desktop");
  await page.locator("#work summary").click();await paths(".project-card-links a, .roadmap-links a, .proof-grid a");
  await page.locator("#theme").click();assert.equal(await page.locator("html").getAttribute("data-theme"),"light");await page.evaluate(()=>window.scrollTo(0,0));await shot("home-en-light");
  await load("projects/");await page.locator("[data-project-filter]").waitFor({state:"visible"});assert.equal(await visibleCount(),14);
  await page.locator("[data-search]").fill("omni");assert.equal(await visibleCount(),1);
  await page.locator("[data-category-select]").selectOption("data");assert.equal(await visibleCount(),0);
  assert(await page.locator("[data-no-results]").isVisible());
  await page.locator("[data-clear]").click();assert.equal(await visibleCount(),14);
  await page.locator("[data-category-select]").selectOption("ai");assert.equal(await visibleCount(),3);await shot("archive-en-filtered");
  await page.locator("[data-clear]").click();await paths(".projects-archive-card a");
  await page.setViewportSize({width:390,height:844});await load("ar/");assert.equal(await page.locator("html").getAttribute("dir"),"rtl");assert.match(await page.locator("h1").innerText(),/ماجد السكني/);
  await page.locator("#theme").click();await width();await shot("home-ar-mobile");
  await page.locator(".cine-menu").click();assert.equal(await page.locator(".cine-menu").getAttribute("aria-expanded"),"true");await shot("navigation-ar-mobile");
  await page.keyboard.press("Escape");assert.equal(await page.locator(".cine-menu").getAttribute("aria-expanded"),"false");
  await page.locator("#projects").scrollIntoViewIfNeeded();await width();await shot("featured-ar-mobile");
  await load("ar/projects/");await page.locator("[data-project-filter]").waitFor({state:"visible"});assert.equal(await visibleCount(),14);
  await page.locator("[data-search]").fill("اومني");assert.equal(await visibleCount(),1);await shot("archive-ar-mobile");
  await page.locator("[data-clear]").click();await width();await paths(".projects-archive-card a");
  await page.setViewportSize({width:320,height:740});await load("ar/");await width();await shot("home-ar-320");
  await page.setViewportSize({width:1440,height:1000});await load("case-studies/developer-roadmap.html");
  assert.equal(await page.locator(".fact").count(),4);assert.match(await page.locator(".facts").innerText(),/74.6%/);assert.equal(await page.locator("link[hreflang=ar]").getAttribute("href"),"https://majid-alsakani.github.io/majid-alsakani-portfolio/ar/case-studies/developer-roadmap.html");await width();await shot("roadmap-case-desktop-en");
  await page.setViewportSize({width:390,height:844});await load("ar/case-studies/developer-roadmap.html");assert.equal(await page.locator("html").getAttribute("dir"),"rtl");assert.equal(await page.locator(".flow>div").count(),4);await width();await shot("roadmap-case-mobile-ar");
  await page.setViewportSize({width:1440,height:1000});await load("case-studies/omni-agent-ai.html");assert.match(await page.locator(".eyebrow").first().innerText(),/PROTOTYPE/);assert.equal(await page.locator(".visual img").evaluate(i=>i.complete&&i.naturalWidth>0),true);await width();await shot("omni-case-desktop-en");
  await page.setViewportSize({width:320,height:740});await load("ar/case-studies/omni-agent-ai.html");await width();await shot("omni-case-mobile-ar");
  await page.setViewportSize({width:1440,height:1000});await load("contact.html");
  const payload='<img src=x onerror="window.__injected=true">';
  await page.locator('input[name="project_type"]').first().check();await page.locator('[data-step="1"] [data-next]').click();await page.locator('[name="challenge"]').fill(payload);await page.locator('[data-step="2"] [data-next]').click();await page.locator('[name="outcome"]').fill("Review a small project");await page.locator('[data-step="3"] [data-next]').click();
  assert((await page.locator('[data-step="4"] [data-flow-summary]').textContent()).includes(payload));assert.equal(await page.locator("[data-flow-summary] img").count(),0);assert.equal(await page.evaluate(()=>window.__injected),undefined);await shot("contact-safe-preview");
  assert.deepEqual(errors,[],"Browser script errors");assert.deepEqual(missing,[],"Missing local assets");
  const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},reducedMotion:"reduce"});
  const staticPage=await noJS.newPage();await staticPage.goto(base+"projects/");assert.equal(await staticPage.locator(".projects-archive-card:visible").count(),14);assert(!(await staticPage.locator("[data-project-filter]").isVisible()));
  await staticPage.goto(base);assert(await staticPage.locator("h1").isVisible());await staticPage.goto(base+"contact.html");assert.equal(await staticPage.locator("fieldset[data-step]:visible").count(),4);assert.equal(await staticPage.locator("form").getAttribute("novalidate"),null);await noJS.close();
  console.log("Portfolio QA passed: bilingual pages, project links, filters, optional motion, theme, keyboard, mobile layout, safe contact preview and no-JS fallback.");
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
