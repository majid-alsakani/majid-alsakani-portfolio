(() => {
'use strict';
// Shared geometry for the website intro, replay and exported motion ident.
const identity=(()=>{
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ease=(x,a,b)=>{const v=clamp((x-a)/(b-a));return v*v*(3-2*v)}
 const lerp=(a,b,t)=>a+(b-a)*t
 const shapes=[
 [[0,32.5,26,6.5,29,3.5,40,14.5,34,20.5,28,26.5,22,32.5,40,50.5,29,61.5],
  [0,40,32,0,44,0,60,20,52,40,38,22.5,24,40,44,65,20,65]],
 [[80,14.5,91,3.5,94,6.5,120,32.5,91,61.5,80,50.5,98,32.5,89,23.5,80,14.5],
  [51,65,77,0,88,0,120,40,100,65,76,65,96,40,84,25,68,65]]
 ]
 const fmt=x=>String(Math.round(x*1000)/1000)
 function mark(t){
  const snap=ease(t,.27,.65),arrive=ease(t,0,.235)
  const halves=shapes.map(([a,b],k)=>{
   const coords=a.map((val,j)=>fmt(lerp(val,b[j],snap)+(j%2?0:(1-arrive)*(k?22:-22))))
   return '<path d="M'+coords.join(' ')+'Z"/>'
  }).join('')
  const light=ease(t,.07,.24)*(1-ease(t,.33,.57))
  const slash='<path d="M42 65 65 0H78L55 65Z" fill="#F2FBFF" opacity="'+fmt(light)+'" transform="translate(60 32.5) scale('+fmt(1-ease(t,.31,.58))+' 1) translate(-60 -32.5)"/>'
  return '<g fill="#47EED2" opacity="'+fmt(.08+.92*arrive)+'">'+halves+'</g>'+slash
 }
 const signature="<g transform=\"translate(97.93478260869566 416.1208439897698) scale(0.06074168797953964 -0.06074168797953964)\" fill=\"#F2FBFF\"><path transform=\"translate(0 0)\" d=\"M477 -344Q336 -344 237 -296.5Q138 -249 86 -159.5Q34 -70 34 57Q34 91 38 126Q42 161 48 199L190 170Q184 136 181.5 110Q179 84 179 62Q179 -57 250 -111.5Q321 -166 472 -166Q562 -166 621.5 -150Q681 -134 710.5 -109.5Q740 -85 740 -59Q740 -39 724.5 -24.5Q709 -10 678.5 4.5Q648 19 604 36L648 185Q688 168 731 147.5Q774 127 811 99Q848 71 871 32.5Q894 -6 894 -58Q894 -100 877 -141Q860 -182 826.5 -218.5Q793 -255 743.5 -283.5Q694 -312 627 -328Q560 -344 477 -344ZM789 0Q619 0 532 85L639 211Q648 204 669.5 196Q691 188 722.5 183Q754 178 789 178L901 178L901 0ZM901 0L901 178Q910 178 915.5 154Q921 130 921 90Q921 49 915.5 24.5Q910 0 901 0ZM560 -585Q529 -585 508.5 -564.5Q488 -544 488 -514Q488 -482 508.5 -461.5Q529 -441 560 -441Q591 -441 611.5 -461.5Q632 -482 632 -514Q632 -544 611.5 -564.5Q591 -585 560 -585ZM395 -585Q364 -585 343.5 -564.5Q323 -544 323 -514Q323 -482 343.5 -461.5Q364 -441 395 -441Q426 -441 446.5 -461.5Q467 -482 467 -514Q467 -544 446.5 -564.5Q426 -585 395 -585Z\"/><path transform=\"translate(901 0)\" d=\"M0 0L0 178L55 178Q95 178 115 185Q135 192 143 210.5Q151 229 151 261L151 513L304 513L304 261Q304 178 275 120Q246 62 190.5 31.5Q135 1 55 0ZM400 0Q319 0 264 30.5Q209 61 180 119.5Q151 178 151 261L304 261Q304 229 311.5 210.5Q319 192 340 185Q361 178 400 178L436 178L436 0ZM436 0L436 178Q445 178 450.5 154Q456 130 456 90Q456 49 450.5 24.5Q445 0 436 0ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178ZM219 629Q181 629 156 654Q131 679 131 717Q131 756 156 780.5Q181 805 219 805Q258 805 282.5 780.5Q307 756 307 717Q307 679 282.5 654Q258 629 219 629Z\"/><path transform=\"translate(1337 0)\" d=\"M565 0Q484 0 428.5 30.5Q373 61 344 119.5Q315 178 315 261L315 267L468 255L469 253Q470 223 478 206.5Q486 190 506.5 184Q527 178 565 178L601 178L601 0ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178ZM0 0L0 178L174 178Q220 178 251.5 188Q283 198 299 215Q315 232 315 252Q315 266 307.5 280Q300 294 277.5 315.5Q255 337 212 371.5Q169 406 97 458L31 508L125 649L195 597Q268 543 320 500.5Q372 458 405 420Q438 382 453.5 341.5Q469 301 469 252Q469 175 431 118.5Q393 62 326.5 31Q260 0 174 0ZM31 508L31 665L521 891L521 699ZM601 0L601 178Q610 178 615.5 154Q621 130 621 90Q621 49 615.5 24.5Q610 0 601 0Z\"/><path transform=\"translate(1938 0)\" d=\"M1028 0Q948 0 892.5 30.5Q837 61 808 119.5Q779 178 779 261L933 261Q933 229 940.5 210.5Q948 192 968.5 185Q989 178 1028 178L1065 178L1065 0ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178ZM726 0Q679 0 635 21Q591 42 560.5 87Q530 132 524 201L612 247Q616 210 641.5 191Q667 172 696 172Q728 172 753.5 194Q779 216 779 261L779 513L933 513L933 236Q933 155 902.5 102.5Q872 50 825 25Q778 0 726 0ZM0 0L0 178L55 178Q94 178 114.5 185Q135 192 142.5 210.5Q150 229 150 261L150 415L304 415L304 261Q304 178 275 119.5Q246 61 190.5 30.5Q135 0 55 0ZM413 0Q365 0 321.5 21Q278 42 247.5 87Q217 132 210 201L299 247Q303 210 328 191Q353 172 382 172Q414 172 439.5 194Q465 216 465 261L465 464L619 464L619 236Q619 155 589 102.5Q559 50 512 25Q465 0 413 0ZM1065 0L1065 178Q1074 178 1079.5 154Q1085 130 1085 90Q1085 49 1079.5 24.5Q1074 0 1065 0Z\"/><path transform=\"translate(3003 0)\" d=\"M0 0L0 178L142 178L142 866L296 866L296 0ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178Z\"/><path transform=\"translate(3353 0)\" d=\"M74 0L74 866L228 866L228 0Z\"/><path transform=\"translate(3655 0)\" d=\"\"/><path transform=\"translate(3925 0)\" d=\"M451 0L451 178L643 178L643 0ZM643 0L643 178Q652 178 657.5 154Q663 130 663 90Q663 49 657.5 24.5Q652 0 643 0ZM413 0Q412 106 376.5 189Q341 272 273.5 327Q206 382 109 406L142 572Q272 543 366.5 463Q461 383 513.5 265Q566 147 567 0ZM34 0L34 178L515 178L515 0Z\"/><path transform=\"translate(4568 0)\" d=\"M443 97L443 267Q443 303 422 330.5Q401 358 361 374Q321 390 264 390Q222 390 180 380.5Q138 371 107 357L41 504Q91 536 148.5 552Q206 568 265 568Q332 568 391.5 547.5Q451 527 497.5 488.5Q544 450 570 394Q596 338 596 267L596 97ZM0 0L0 178L634 178L602 0ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178ZM298 -293Q260 -293 235 -268Q210 -243 210 -205Q210 -166 235 -141.5Q260 -117 298 -117Q337 -117 361.5 -141.5Q386 -166 386 -205Q386 -243 361.5 -268Q337 -293 298 -293Z\"/><path transform=\"translate(5248 0)\" d=\"M222 0L222 178L339 178L339 0ZM74 0L74 866L228 866L228 0ZM339 0L339 178Q348 178 353.5 154Q359 130 359 90Q359 49 353.5 24.5Q348 0 339 0Z\"/><path transform=\"translate(5587 0)\" d=\"M0 0L0 178Q42 178 71.5 191Q101 204 126 232Q151 260 178 301Q203 338 232 375.5Q261 413 296 444.5Q331 476 374.5 495Q418 514 473 514Q529 514 572 490.5Q615 467 644 426Q673 385 688 330.5Q703 276 703 213Q703 157 689 92.5Q675 28 648 -27L502 37Q525 77 537 122Q549 167 549 213Q549 278 528.5 308.5Q508 339 471 339Q446 339 420 324.5Q394 310 365 279Q336 248 303 198Q257 129 212.5 85.5Q168 42 118 21Q68 0 0 0ZM640 151L648 -27Q549 -33 476 -26Q403 -19 348.5 0Q294 19 251.5 48Q209 77 172 115L274 223Q308 188 357 170.5Q406 153 475 149.5Q544 146 640 151ZM0 0Q-9 0 -14.5 24.5Q-20 49 -20 90Q-20 130 -14.5 154Q-9 178 0 178Z\"/></g><g transform=\"translate(97.56047636769631 503.8784977398995) scale(0.03535541496092296 -0.03535541496092296)\" fill=\"#A2B9C4\"><path transform=\"translate(0 0)\" d=\"M69 0L69 700L294 700L430 81L447 81L584 700L808 700L808 0L692 0L692 613L675 613L539 0L339 0L203 613L186 613L186 0Z\"/><path transform=\"translate(1064 0)\" d=\"M20 0L212 700L421 700L613 0L489 0L447 160L186 160L144 0ZM214 270L419 270L325 625L308 625Z\"/><path transform=\"translate(1883 0)\" d=\"M266 -14Q159 -14 96.5 44.5Q34 103 34 210L34 273L154 273L154 210Q154 158 182 128Q210 98 263 98Q313 98 338.5 128Q364 158 364 210L364 591L244 591L244 700L563 700L563 591L485 591L485 210Q485 101 427 43.5Q369 -14 266 -14Z\"/><path transform=\"translate(2675 0)\" d=\"M69 0L69 700L190 700L190 0Z\"/><path transform=\"translate(3120 0)\" d=\"M46 0L46 106L140 106L140 594L46 594L46 700L331 700Q471 700 545 629Q619 558 619 416L619 284Q619 142 545 71Q471 0 331 0ZM260 109L332 109Q417 109 458 153Q499 197 499 280L499 419Q499 504 458 547.5Q417 591 332 591L260 591Z\"/><path transform=\"translate(3971 0)\" d=\"\"/><path transform=\"translate(4400 0)\" d=\"M20 0L212 700L421 700L613 0L489 0L447 160L186 160L144 0ZM214 270L419 270L325 625L308 625Z\"/><path transform=\"translate(5219 0)\" d=\"M69 0L69 700L190 700L190 109L518 109L518 0Z\"/><path transform=\"translate(5910 0)\" d=\"M71 204L71 307L367 307L367 204Z\"/><path transform=\"translate(6534 0)\" d=\"M310 -14Q230 -14 168.5 14.5Q107 43 72 97Q37 151 37 229L37 255L156 255L156 229Q156 160 198 126Q240 92 310 92Q381 92 417 121Q453 150 453 196Q453 227 436 246.5Q419 266 386.5 278Q354 290 308 301L278 307Q209 323 158.5 347.5Q108 372 81 411Q54 450 54 513Q54 576 84 621Q114 666 169 690Q224 714 298 714Q372 714 430 689Q488 664 521.5 614Q555 564 555 489L555 456L436 456L436 489Q436 532 419 558Q402 584 371 596Q340 608 298 608Q236 608 204 584Q172 560 172 516Q172 488 186.5 468.5Q201 449 229.5 436.5Q258 424 301 415L331 408Q403 392 457 367.5Q511 343 541.5 303Q572 263 572 199Q572 136 539.5 88Q507 40 448.5 13Q390 -14 310 -14Z\"/><path transform=\"translate(7327 0)\" d=\"M20 0L212 700L421 700L613 0L489 0L447 160L186 160L144 0ZM214 270L419 270L325 625L308 625Z\"/><path transform=\"translate(8146 0)\" d=\"M69 0L69 700L190 700L190 415L207 415L451 700L606 700L301 355L616 0L457 0L207 291L190 291L190 0Z\"/><path transform=\"translate(8954 0)\" d=\"M20 0L212 700L421 700L613 0L489 0L447 160L186 160L144 0ZM214 270L419 270L325 625L308 625Z\"/><path transform=\"translate(9773 0)\" d=\"M69 0L69 700L299 700L464 81L480 81L480 700L599 700L599 0L370 0L205 619L188 619L188 0Z\"/><path transform=\"translate(10627 0)\" d=\"M69 0L69 700L190 700L190 0Z\"/></g>"
 function frame(t){
  const rise=ease(t,.47,.73),type=ease(t,.56,.78)
  const k=lerp(2.92,2.32,rise),y=lerp(270,174,rise)
  const x=480-k*60,top=y-k*32.5
  const flare=Math.sin(Math.PI*ease(t,.17,.77))
  return '<defs><radialGradient id="glint"><stop stop-color="#0c4148"/><stop offset="1" stop-color="#06101B"/></radialGradient><linearGradient id="shine"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#f4ffff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="ms-mask"><path transform="translate('+x+' '+top+') scale('+k+')" d="M'+shapes[0][1].join(' ')+'Z M'+shapes[1][1].join(' ')+'Z"/></clipPath></defs>'+
   '<rect width="960" height="540" fill="#06101B"/><ellipse cx="480" cy="'+y+'" rx="465" ry="312" fill="url(#glint)" opacity="'+fmt(.24+.56*flare)+'"/>'+
   '<g transform="translate('+x+' '+top+') scale('+k+')">'+mark(t*1.55)+'</g>'+
   '<g clip-path="url(#ms-mask)" opacity="'+fmt(.6*Math.sin(Math.PI*ease(t,.425,.75)))+'"><path transform="translate('+fmt(150+590*ease(t,.425,.75))+' 0) skewX(-20)" d="M0 0H105V450H0Z" fill="url(#shine)"/></g>'+
   '<g opacity="'+fmt(type)+'" transform="translate(190 '+fmt(-62+(1-type)*18)+')">'+signature+'</g>'
 }
 return {mark,frame}
})()

// Animate only the monogram. The original product reel stays opt-in.
const find = selector => document.querySelector(selector)
const story = find('.ms-story')
const target = find('.ms-symbol')
const dialog = find('#ms-dialog')
const film = find('.ms-film')
const signature = find('.ms-logo')
const hero = find('.hero-portrait-wrap')
const name = find('.ms-name')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const original = signature.innerHTML
let introFrame, replayFrame, overlay

function finishIntro() {
  cancelAnimationFrame(introFrame)
  signature.innerHTML = original
  overlay?.remove()
  overlay = null
  story.style.removeProperty('opacity')
  target.style.removeProperty('opacity')
}

function intro() {
  if (reduce.matches || scrollY > 12 || location.hash) return
  overlay = document.createElement('div')
  overlay.className = 'ms-intro'
  overlay.setAttribute('aria-hidden','true')
  overlay.innerHTML = '<svg viewBox="0 0 120 65"></svg>'
  hero.append(overlay)
  const heroMark = overlay.firstElementChild
  let landing
  target.style.opacity = 0
  const start = performance.now()
  const smooth = t => { t = Math.max(0,Math.min(1,t)); return t*t*(3-2*t) }
  function animate(now) {
    const t = Math.max(0,(now-start)/2350)
    if (t >= 1) { finishIntro(); return }
    const glyph = identity.mark(Math.min(1,t*1.18))
    heroMark.innerHTML = glyph
    signature.innerHTML = glyph.replace('#47EED2','currentColor').replace('#F2FBFF','var(--cinema-ink)')
    // Land on the button's actual glyph, including RTL and mobile layouts.
    const exit = smooth((t-.71)/.29)
    if (exit > 0) {
      if (!landing) {
        const a = heroMark.getBoundingClientRect()
        const b = target.getBoundingClientRect()
        landing = {
          x: b.left-a.left+(b.width-a.width)/2,
          y: b.top-a.top+(b.height-a.height)/2,
          scale: b.width/a.width
        }
      }
      const scale = 1+(landing.scale-1)*exit
      heroMark.style.transform = 'translate('+landing.x*exit+'px,'+landing.y*exit+'px) scale('+scale+')'
      overlay.style.setProperty('--veil', 1-smooth((t-.76)/.2))
    }
    story.style.opacity = smooth((t-.72)/.24)
    if (t >= .53) name.classList.add('ms-lit')
    introFrame = requestAnimationFrame(animate)
  }
  animate(start)
}

function replay() {
  cancelAnimationFrame(replayFrame)
  const start = performance.now()
  let painted = -100
  function step(now) {
    if (!dialog.open) return
    const elapsed = now-start
    if (elapsed-painted>=30 || elapsed>=4600) {
      film.innerHTML = identity.frame(Math.min(1,elapsed/4600))
      painted = elapsed
    }
    if (elapsed < 4600) replayFrame = requestAnimationFrame(step)
  }
  step(start)
}

if (typeof dialog.showModal !== 'function') return
story.hidden = false
story.addEventListener('click', () => {
  finishIntro()
  dialog.showModal()
  dialog.scrollTop = 0
  if (reduce.matches) film.innerHTML = identity.frame(1)
  else replay()
})
find('.ms-replay').addEventListener('click',replay)
find('.ms-close').addEventListener('click',()=>dialog.close())
dialog.addEventListener('click',event=>{
  if (event.target !== dialog) return
  const b=dialog.getBoundingClientRect()
  if (event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) dialog.close()
})
dialog.addEventListener('close',()=>{
  cancelAnimationFrame(replayFrame)
  film.replaceChildren()
})
reduce.addEventListener?.('change',()=>{
  if (!reduce.matches) return
  finishIntro()
  cancelAnimationFrame(replayFrame)
  if (dialog.open) film.innerHTML = identity.frame(1)
})
story.addEventListener('focus',finishIntro)
find('[data-reel-control]').addEventListener('click',finishIntro,{once:true})
window.addEventListener('scroll',finishIntro,{once:true,passive:true})
intro()
})()
