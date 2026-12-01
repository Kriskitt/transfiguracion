(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`/transfiguracion/supermesh/assets/trans_abstractlogo-ueTh3BjC.svg`,t={width:1920,height:1080},n=[`¿Qué existe en el futuro que imaginas?`,`¿Qué observas?`,`¿Qué escuchas?`],r=.92,i={totalDuration:24e3,firstDuration:2e3,middleDuration:16e3,randomDurationRange:[500,1500],randomCountRange:[16,24],collageDuration:4e3,finalDuration:2e3},a={stage2EventsPerOccurrence:4,referenceBlurPx:140,maxBlurMultiplier:1.15,stage1BlurRange:[.82,1.15],cellBlurChance:.54,stage2Columns:4,stage2Rows:3,collageFragments:48,collageMutationChance:.18},o={video:{facingMode:`user`,width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30,max:60}},audio:!1},s=class{constructor(e,t=globalThis.navigator?.mediaDevices){this.video=e,this.mediaDevices=t,this.stream=null,this.onInterrupted=null,this.generation=0,this.cancelFrameWait=null}async start(){this.stop();let e=this.generation;if(!this.mediaDevices?.getUserMedia)throw this.createPublicError(`UNSUPPORTED`,`Este navegador no permite acceder a la cámara desde esta página.`);try{let t=await this.mediaDevices.getUserMedia(o);if(e!==this.generation)throw t.getTracks().forEach(e=>e.stop()),this.createPublicError(`CANCELLED`,``);if(this.stream=t,this.video.srcObject=this.stream,this.bindTrackEnd(),await this.video.play(),e!==this.generation||(await this.waitForUsableFrame(),e!==this.generation))throw this.createPublicError(`CANCELLED`,``);return this.stream}catch(e){throw this.stop(),this.toPublicError(e)}}stop(){this.generation+=1,this.cancelFrameWait?.(),this.cancelFrameWait=null,this.stream&&=(this.stream.getTracks().forEach(e=>{e.onended=null,e.stop()}),null),this.video.pause(),this.video.removeAttribute(`src`),this.video.srcObject=null,this.video.load()}bindTrackEnd(){this.stream?.getVideoTracks().forEach(e=>{e.onended=()=>{this.onInterrupted?.()}})}waitForUsableFrame(){return new Promise((e,t)=>{let n=!1,r=null,i=(i=null)=>{n||(n=!0,clearTimeout(a),this.video.removeEventListener?.(`loadeddata`,o),this.video.removeEventListener?.(`canplay`,o),r!==null&&this.video.cancelVideoFrameCallback?.(r),this.cancelFrameWait=null,i?t(i):e())},a=setTimeout(()=>{i(this.createPublicError(`NO_FRAME`,`La cámara se abrió, pero no entregó una imagen utilizable.`))},8e3),o=()=>{n||this.video.videoWidth>0&&this.video.videoHeight>0&&i()};this.cancelFrameWait=()=>i(this.createPublicError(`CANCELLED`,``)),`requestVideoFrameCallback`in this.video?r=this.video.requestVideoFrameCallback(o):(this.video.addEventListener(`loadeddata`,o),this.video.addEventListener(`canplay`,o),o())})}toPublicError(e){if(e?.code===`CANCELLED`||e?.publicMessage)return e;let t=e?.name;return t===`NotAllowedError`||t===`SecurityError`?this.createPublicError(`DENIED`,`No se pudo usar la cámara. Si está bloqueada, habilítala en la configuración del navegador y reintenta.`):t===`NotFoundError`||t===`OverconstrainedError`?this.createPublicError(`NO_DEVICE`,`No se encontró una cámara disponible en este equipo.`):t===`NotReadableError`||t===`AbortError`?this.createPublicError(`BUSY`,`La cámara no está disponible ahora. Puede estar en uso por otra aplicación.`):this.createPublicError(`UNKNOWN`,`No se pudo iniciar la cámara. Inténtalo de nuevo.`)}createPublicError(e,t){let n=Error(e);return n.code=e,n.publicMessage=t,n}};function c(e,t,n,r){let i=e/t,a=n/r;if(i>a){let e=a/i;return{x:(1-e)/2,y:0,width:e,height:1}}let o=i/a;return{x:0,y:(1-o)/2,width:1,height:o}}function l(e,t,n,r){return{x:t.x+t.width*(e.x/n),y:t.y+t.height*(e.y/r),width:t.width*(e.width/n),height:t.height*(e.height/r)}}function u(e){let t=Math.min(e.width,1),n=Math.min(e.height,1);return{x:Math.min(Math.max(e.x,0),1-t),y:Math.min(Math.max(e.y,0),1-n),width:t,height:n}}var d=class{constructor(e){this.random=e,this.stageId=null,this.mutationIndex=0,this.cells=[],this.output={width:0,height:0},this.video={width:0,height:0},this.cover={x:0,y:0,width:1,height:1},this.stage1Blur=1,this.stage2Level=0,this.occurrence=null,this.distortedHalf=0}updateFrame(e,t,n,r){let i=this.output,a=this.output.width!==n||this.output.height!==r||this.video.width!==e||this.video.height!==t;if(this.output={width:n,height:r},this.video={width:e,height:t},this.cover=c(e,t,n,r),a&&this.stageId!==null){if(this.stageId>=4&&i.width&&i.height){let e=n/i.width,t=r/i.height;this.cells=this.cells.map(n=>({...n,dest:{x:n.dest.x*e,y:n.dest.y*t,width:n.dest.width*e,height:n.dest.height*t}}))}else this.buildStage(this.stageId)}}getCells(e,t){if(e.id!==this.stageId||e.occurrence!==this.occurrence){let t=e.id===3&&e.group===`final-collage`&&this.stageId===3;this.stageId=e.id,this.occurrence=e.occurrence,this.mutationIndex=0,e.id===2&&(this.stage2Level=0),t||this.buildStage(e.id)}return this.applyDueMutations(e.id,t,e.duration),this.cells}buildStage(e){e===0&&(this.cells=this.createStage0()),e===1&&(this.cells=this.createStage1()),e===2&&(this.cells=this.createStage2()),e===3&&(this.cells=this.createStage3())}applyDueMutations(e,t,n){let r=this.getSchedule(e,n);for(;r[this.mutationIndex]<=t;)this.mutate(e),this.mutationIndex+=1}getSchedule(e,t=3e3){return e===1?[.25,.5,.75].map(e=>e*t):e===2?Array.from({length:a.stage2EventsPerOccurrence},(e,n)=>(n+1)*t/(a.stage2EventsPerOccurrence+1)):e===3?[.25,.5,.75].map(e=>e*t):[]}mutate(e){if(e===1){this.distortedHalf=1-this.distortedHalf,this.stage1Blur=this.random.range(...a.stage1BlurRange),this.cells=this.createStage1();return}if(e===2){this.stage2Level=Math.min(4,this.stage2Level+1),this.cells=this.createStage2();return}e===3&&(this.cells=this.cells.map((e,t)=>{if(t===0||t!==1&&!this.random.chance(a.collageMutationChance))return e;let n={...e.dest,x:e.dest.x+this.random.range(-.035,.035)*this.output.width,y:e.dest.y+this.random.range(-.025,.025)*this.output.height};return{...this.withVisualTreatment(this.createCell(n,null,0)),rotation:e.rotation}}))}createStage0(){let e=this.fullDest();return[this.createCell(e,l(e,this.cover,this.output.width,this.output.height),0)]}createStage1(){let e=Math.floor(this.output.height/2),t={x:0,y:0,width:this.output.width,height:e},n={x:0,y:e,width:this.output.width,height:this.output.height-e};return[this.createCell(t,l(t,this.cover,this.output.width,this.output.height),this.distortedHalf===0?this.scaledBlurPx(this.stage1Blur):0),this.createCell(n,l(n,this.cover,this.output.width,this.output.height),this.distortedHalf===1?this.scaledBlurPx(this.stage1Blur):0)]}createStage2(){let e=[],t=a.stage2Columns,n=a.stage2Rows,r=this.equalEdges(this.output.width,t),i=this.equalEdges(this.output.height,n),o=t*n,s=e=>(e*.61803398875+.31)%1,c=Array.from({length:o},(e,t)=>t).sort((e,t)=>s(e)-s(t)),l=new Set(c.slice(0,Math.round(o*(this.stage2Level+1)/5)));for(let o=0;o<n;o+=1)for(let n=0;n<t;n+=1){let s={x:r[n],y:i[o],width:r[n+1]-r[n],height:i[o+1]-i[o]},c=o*t+n;e.push(l.has(c)?this.createCell(s,this.randomSourceForDest(s),this.random.chance(a.cellBlurChance)?this.scaledBlurPx(this.random.range(.32,a.maxBlurMultiplier)):0):this.createCell(s,null,0))}return e}createStage3(){return[this.createCell(this.fullDest(),null,0),...Array.from({length:a.collageFragments},(e,t)=>this.createCollageFragment(t))]}createCollageFragment(e){let t=e<12,n=e%4,r=Math.floor(e/4)%3,i=this.output.width*.78*this.random.range(t?.22:.075,t?.43:.23),a=this.output.height*.78*this.random.range(t?.24:.08,t?.49:.27),o={x:t?this.output.width*(n/4+this.random.range(-.1,.05)):this.output.width*this.random.range(-.08,.99),y:t?this.output.height*(r/3+this.random.range(-.09,.05)):this.output.height*this.random.range(-.06,.94),width:i,height:a};return{...this.withVisualTreatment(this.createCell(o,null,0)),rotation:e===2||this.random.chance(.19)?180:0}}withVisualTreatment(e){let t=this.random.chance(.34)&&e.source?e.source:this.randomSourceForDest(e.dest),n=this.random.chance(a.cellBlurChance)?this.scaledBlurPx(this.random.range(.32,a.maxBlurMultiplier)):0;return this.createCell(e.dest,t,n)}randomSourceForDest(e){let t=l(e,this.cover,this.output.width,this.output.height),n=e.width/e.height,r=this.video.width/this.video.height,i=this.random.range(.72,2.25),a=t.width/i,o=a*r/n;o>1&&(o=Math.min(1,t.height/i),a=o*n/r),a=Math.min(a,1),o=Math.min(o,1);let s=this.random.chance(.72)?this.cover:{x:0,y:0,width:1,height:1},c=Math.max(s.x,s.x+s.width-a),d=Math.max(s.y,s.y+s.height-o);return u({x:this.random.range(s.x,c),y:this.random.range(s.y,d),width:a,height:o})}createCell(e,t,n){return{dest:e,source:u(t??l(e,this.cover,this.output.width,this.output.height)),blurPx:n,rotation:0}}scaledBlurPx(e=1){return a.referenceBlurPx*(this.output.width/t.width)*e}fullDest(){return{x:0,y:0,width:this.output.width,height:this.output.height}}equalEdges(e,t){return Array.from({length:t+1},(n,r)=>r===t?e:Math.round(e*r/t))}},f=(e,t,n)=>Math.min(n,Math.max(t,e)),p=(e,t)=>Number.isFinite(Number(e))?Number(e):t,m=(e,t,n)=>e+(t-e)*n;function h(e){let t=2166136261;for(let n of String(e))t^=n.charCodeAt(0),t=Math.imul(t,16777619);return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ee(e,t){let n=[],r=[0,0],i=([n,r])=>[f(n,0,e),f(r,0,t)];return{segments:n,mark:()=>n.length,line(e,t){let a=i([e,t]);Math.hypot(a[0]-r[0],a[1]-r[1])>1e-4&&(n.push({type:`L`,from:r,to:a}),r=a)},curve(e,t,a){let o=i(a);n.push({type:`C`,from:r,c1:i(e),c2:i(t),to:o}),r=o}}}function g(e,t){let n=1-t;return[0,1].map(r=>n**3*e.from[r]+3*n*n*t*e.c1[r]+3*n*t*t*e.c2[r]+t**3*e.to[r])}function _(e,t,n,r){let i=e=>(Math.round(e*100)/100).toString(),a=e=>`${i(e[0])},${i(e[1])}`;return{role:e,d:`M${a(t[0].from)}`+t.map(e=>e.type===`L`?` L${a(e.to)}`:` C${a(e.c1)} ${a(e.c2)} ${a(e.to)}`).join(``)+(n?` Z`:``),segments:t,samples:t.flatMap((e,t)=>e.type===`L`?t===0?[e.from,e.to]:[e.to]:Array.from({length:9},(t,n)=>g(e,n/8)).filter((e,n)=>t===0||n>0)),fill:`none`,strokeWidth:r}}function v(e){let t=[[142.1,28.2],[114.3,20.9],[112.3,40.4],[121.2,35.3],[106,46.2]];for(;t.length>e;){let e=t.length===5?1:t.length-2;t.splice(e,2,[t[e][0]+t[e+1][0],t[e][1]+t[e+1][1]])}for(;t.length<e;){let e=t.reduce((e,n,r)=>n[0]>t[e][0]?r:e,0),[n,r]=t[e];t.splice(e,1,[n*.54,r*.42],[n*.46,r*.58])}return t}function te(e,t,n,r,i,a,o,s){let c=s?[o,[.74,.2],[.78,.28],[.8,.33],[.8,.38],[.87,.47],[.89,.47],[.9,.45],[.94,.43],[.97,.42],[1,.414]].map((e,r)=>r?[e[0]*t,e[1]*n]:e):[o,[.77,.262],[.79,.3],[.831,.367],[.832,.425],[.882,.494],[.892,.493],[.909,.46],[.939,.433],[.973,.42],[1,.414]].map((e,r)=>r?[e[0]*t,e[1]*n]:e),l=[1,9,10,0,7,0,3,9,6,3],u=[.4,11,8,0,4,0,4,12,9,2],d=0;for(let t=0;t<c.length-1;t++){let n=c[t],o=c[t+1],s=c[Math.max(0,t-1)],p=c[Math.min(c.length-1,t+2)],h=t===3,ee={from:n,c1:h?[n[0],m(n[1],o[1],1/3)]:[n[0]+(o[0]-s[0])/6,n[1]+(o[1]-s[1])/6],c2:h?[o[0],m(n[1],o[1],2/3)]:[o[0]-(p[0]-n[0])/6,o[1]-(p[1]-n[1])/6],to:o},_=1+Math.round(l[t]*(i?.35+.65*i:0));if(h){e.line(o[0],o[1]);continue}let v=[n];for(let e=1;e<_;e++){let n=e/_,o=g(ee,n),s=g(ee,Math.max(0,n-.01)),c=g(ee,Math.min(1,n+.01)),l=c[0]-s[0],p=c[1]-s[1],m=Math.max(.001,Math.hypot(l,p));d=f(d*.68+(a()-.5)*u[t]*r*2,-u[t]*r,u[t]*r);let h=i*d*Math.sin(Math.PI*n),te=t===1&&e===Math.round(_*.5)||t===2&&e===Math.round(_*.35)||t===7&&e===Math.round(_*.58)||t===8&&e===Math.round(_*.48)?i*(t===8?14:24)*r:0;v.push([o[0]-p/m*h-te,o[1]+l/m*h+te*.08])}v.push(o);for(let n=1;n<v.length;n++){let r=v[n-1],o=v[n],s=v[Math.max(0,n-2)],c=v[Math.min(v.length-1,n+1)],l=Math.hypot(o[0]-r[0],o[1]-r[1]),u=Math.max(.001,Math.hypot(o[0]-s[0],o[1]-s[1])),d=Math.max(.001,Math.hypot(c[0]-r[0],c[1]-r[1])),f=l/3,p=f*(1+(a()-.5)*i*.3),m=f*(1+(a()-.5)*i*.3);(t===1||t===2||t===7||t===8)&&n%3==0?e.line(o[0],o[1]):e.curve([r[0]+(o[0]-s[0])/u*p,r[1]+(o[1]-s[1])/u*p],[o[0]-(c[0]-r[0])/d*m,o[1]-(c[1]-r[1])/d*m],o)}}}function ne(e,t,n,r,i,a,o){let s=e/t<.72,c=Math.min(e/1920,t/1080),l=ee(e,t),u={},d=(e,t)=>{u[e]=[t,l.mark()]},f=.77+o*.46;l.line(e*(s?.19:.375),0);let p=l.mark(),m=s?2+Math.round(i*2):3+Math.round(i*4),h=e*(s?.59:.73),_=Math.min(280*c,t*(s?.16:.3))*f,ne=l.segments.at(-1).to[0],re=v(m),y=0,ie=0,ae=re.map(([e])=>(y=y*.5+(n()-.5)*.16,e*(1+y))),b=re.map(([,e])=>(ie=ie*.5+(n()-.5)*.12,e*(1+ie))),oe=ae.reduce((e,t)=>e+t,0),se=b.reduce((e,t)=>e+t,0);l.line(ne,_*.39);let x=ne,S=_*.39;for(let e=0;e<m;e++)if(x=e===m-1?h:x+(h-ne)*ae[e]/oe,l.line(x,S),S=e===m-1?_:S+_*.61*b[e]/se,a>0&&(e===1||e===m-1)){let e=a*(2+r()*3)*c;l.line(x,S-e),l.line(x-e*.5,S-e*.4),l.curve([x-e*.3,S-e*.35],[x+e*.15,S-e*.2],[x,S])}else l.line(x,S);l.line(h,_),d(`topSteps`,p),p=l.mark(),te(l,e,t,c,a,r,[h,_],s),d(`roughRight`,p),p=l.mark(),l.line(e,t*.91);let ce=t-Math.max(176*c,t*.16),le={from:[e,t*.91],c1:[e*.96,t*.875],c2:[e*.88,ce-5*c],to:[e*.84,ce]},ue=1+Math.round(a*3),C=[le.from],de=0;for(let e=1;e<ue;e++){let t=e/ue,n=g(le,t);de=.65*de+(r()-.5)*2.5*c,C.push([n[0],n[1]+a*de*Math.sin(Math.PI*t)])}if(C.push(le.to),ue===1)l.curve(le.c1,le.c2,le.to);else for(let e=1;e<C.length;e++){let t=C[e-1],n=C[e],r=C[Math.max(0,e-2)],i=C[Math.min(C.length-1,e+1)];l.curve([t[0]+(n[0]-r[0])/3,t[1]+(n[1]-r[1])/3],[n[0]-(i[0]-t[0])/3,n[1]-(i[1]-t[1])/3],n)}let fe=t-Math.max(111*c,t*.1),pe=t-Math.max(53*c,t*.05),w=t-Math.max(25*c,t*.023),T=[.79,.74,.695,.635].map((t,r)=>e*t+(n()-.5)*c*(r+2)*3),me=a*2.8*c;l.line(T[0]+me,ce),me&&l.curve([T[0]+me*.45,ce],[T[0],ce+me*.4],[T[0],ce+me]),l.line(T[0],fe),l.line(T[1],fe),l.line(T[1],pe),l.line(T[2],pe),l.line(T[2],w),l.line(T[3],w),l.line(T[3],t),d(`lowerRight`,p),p=l.mark(),l.line(e*.35,t),l.line(e*.35,t-20*c),l.line(e*.294,t-20*c),l.line(e*.294,t-49*c),l.line(e*.229,t-49*c),l.line(e*.229,t),d(`bottomPlate`,p),l.line(0,t),p=l.mark();let E=0,he=[110,47,70,115,37].map(e=>(E=.55*E+(n()-.5)*.08,e*c*f*(1+E))),D=[.967,.913,.809,.699,.615,.453,.345].map(e=>t*e+(n()-.5)*4*c),[O,ge,_e,k,A]=he;l.line(O,t),l.line(O,D[0]+a*2.5*c),a&&l.curve([O,D[0]+a*c],[O-a*c,D[0]],[O-a*2*c,D[0]]),l.line(ge,D[0]),l.line(ge,D[1]),l.line(_e,D[1]),l.line(_e,D[2]),l.line(k,D[2]),l.line(k,D[3]+a*1.8*c),a&&l.curve([k,D[3]+a*.7*c],[k-a*.8*c,D[3]],[k-a*1.4*c,D[3]]),l.line(_e,D[3]),l.line(_e,D[4]),l.line(k,D[4]),l.line(k,D[5]),l.line(A,D[5]),l.line(A,D[6]),l.line(0,D[6]),d(`lowerLeft`,p),p=l.mark();let j=t*(s?.2:.314),M=f*(1+(n()-.5)*.08);l.line(0,j),l.line(2.3*c,j-14*c),l.line(2.3*c,j-89*c),l.line(51*c*M,j-89*c),l.line(51*c*M,j-176*c),l.line(101*c*M,j-176*c),l.line(101*c*M,j-211*c),l.line(130*c*M,j-211*c),l.line(130*c*M,0),l.line(0,0),d(`upperLeft`,p);let N=Math.min(s?Math.max(c,.36):c,e/180,t/160)*(.85+o*.3),ve=44.9*N,ye=136.7*N,be=145.7*N,xe=68.9*N,Se=[{x:e-e*.075-ve,y:t*.212,width:ve,height:ye,fill:`none`,strokeWidth:.5},{x:e-e*.073-be,y:t-xe,width:be,height:xe,fill:`none`,strokeWidth:.5}];return{segments:l.segments,ranges:u,rectangles:Se,stepCount:m+4,maxIntrusion:Math.max(_,...he),portrait:s}}function re(e={}){let t=f(p(e.width,1920),1,1e4),n=f(p(e.height,1080),1,1e4),r=f(p(e.complexity,.5),0,1),i=f(p(e.irregularity,.5),0,1),a=f(p(e.density,.5),0,1),o=e.seed??`reference`,s=ne(t,n,h(o),h(`${o}:detail`),r,i,a),c=.5,l=[_(`primary`,s.segments,!0,c)];for(let[e,[t,n]]of Object.entries(s.ranges))l.push(_(e,s.segments.slice(t,n),!1,c));return{width:t,height:n,layout:s.portrait?`portrait`:`wide`,paths:l,rectangles:s.rectangles,strokeWidth:c,stepCount:s.stepCount,maxIntrusion:s.maxIntrusion}}var y={width:1920,height:1080,xPitch:24,yPitch:7.62,yOrigin:335.7},ie=7.6/24;function ae(e){let t=2166136261;for(let n of String(e))t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t>>>0}function b(e,t,n){let r=Math.imul(e+2654435769,2246822507)^Math.imul(t+3266489909,668265263)^n;return r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),((r^r>>>16)>>>0)/4294967296}function oe(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=(e-r)**2*(3-2*(e-r)),o=(t-i)**2*(3-2*(t-i)),s=b(r,i,n)*(1-a)+b(r+1,i,n)*a,c=b(r,i+1,n)*(1-a)+b(r+1,i+1,n)*a;return s*(1-o)+c*o}function se(e){let t=new Set;return e.template.rows.forEach((e,n)=>{for(let[r,i]of e)for(let e=r;e<=i;e++)t.add(`${e},${n}`)}),t}function x(e){let t=[],n=new Set;for(let r of e){if(n.has(r))continue;let i=[r],a=[];for(n.add(r);i.length;){let t=i.pop();a.push(t);let[r,o]=t.split(`,`).map(Number);for(let t of[`${r-1},${o}`,`${r+1},${o}`,`${r},${o-1}`,`${r},${o+1}`])e.has(t)&&!n.has(t)&&(n.add(t),i.push(t))}t.push(a)}t.sort((e,t)=>t.length-e.length);let r=new Map;return t.forEach((e,t)=>{let n=e.map(e=>Number(e.split(`,`)[0])),i=e.map(e=>Number(e.split(`,`)[1])),a=n.reduce((e,t)=>e+t,0)/e.length,o=i.reduce((e,t)=>e+t,0)/e.length,s=t===0?0:t===1?1:a>=60?2:a<31&&o<43?0:1;e.forEach(e=>r.set(e,s))}),r}function S(e,t,n){return Number(e.has(`${t-1},${n}`))+Number(e.has(`${t+1},${n}`))+Number(e.has(`${t},${n-1}`))+Number(e.has(`${t},${n+1}`))}function ce(e,t,n){let r=b(e,t,n^1681257498);if(r>.999)return`#f7f7f7`;if(r<.049){let r=Math.floor(b(e,t,n^4164063562)*31).toString(16).padStart(2,`0`);return`#${r}${r}${r}`}return`#000000`}function le(e,t,n){let r=se(e),i=x(r),a=[],o=ae(t);for(let t=0;t<e.template.gridHeight;t++)for(let s=0;s<e.template.gridWidth;s++){let e=Math.round(s+(oe(s/10,t/9,o)-.5)*3.2),c=Math.round(t+(oe(s/9,t/11,o^2051776023)-.5)*2.2),l=`${e},${c}`,u=r.has(l),d=S(r,e,c),f=oe(s/3.4,t/4.2,o^957054041);if(!(u?d>=3||f>.55-n*.45:d>=2&&f>.92-n*.35))continue;let p=i.get(l)??(e>=60?2:e<31&&c<43?0:1);a.push({column:s,row:t,motif:p,color:ce(s,t,o)})}return a}function ue(e,t,n,r){let i=Math.min(t/y.width,n/720)*r,a=y.xPitch*i,o=7.6*i,s=(t-y.width*i)/2,c=(n-y.height*i)/2;return{layout:`wide`,width:t,height:n,moduleWidth:a,moduleHeight:o,cells:e.map(e=>({...e,x:s+e.column*a,y:c+(y.yOrigin+e.row*y.yPitch)*i})).filter(e=>e.x>=0&&e.y>=0&&e.x+a<=t+.01&&e.y+o<=n+.01)}}function C(e,t,n,r){let i=[0,1,2].map(t=>e.filter(e=>e.motif===t)),a=i.map(e=>({minX:Math.min(...e.map(e=>e.column)),minY:Math.min(...e.map(e=>e.row)),columns:Math.max(...e.map(e=>e.column))-Math.min(...e.map(e=>e.column))+1,rows:Math.max(...e.map(e=>e.row))-Math.min(...e.map(e=>e.row))+1})),o=Math.max(...a.map(e=>e.columns)),s=a.reduce((e,t)=>e+t.rows,0)+30,c=Math.min(t/(o*1.27+2),n/(s*y.yPitch/y.xPitch*1.27))*r,l=c*ie,u=c*y.yPitch/y.xPitch,d=u*15,f=(n-(a.reduce((e,t)=>e+t.rows*u,0)+d*2))/2,p=[];return i.forEach((e,n)=>{let r=a[n],i=r.columns*c,o=n===0?Math.max(0,t*.04):n===1?t-i-t*.04:t-i-t*.075;e.forEach(e=>p.push({...e,x:o+(e.column-r.minX)*c,y:f+(e.row-r.minY)*u})),f+=r.rows*u+d}),{layout:`mobile`,width:t,height:n,moduleWidth:c,moduleHeight:l,cells:p.filter(e=>e.x>=0&&e.y>=0&&e.x+c<=t+.01&&e.y+l<=n+.01)}}function de(e,t){let n=Math.max(1,Number(t.width)),r=Math.max(1,Number(t.height)),i=Math.min(1,Math.max(0,Number(t.density??.5))),a=Math.min(1.2,Math.max(.7,Number(t.moduleScale??1))),o=le(e,t.seed??`reference`,i);return n/r<.7?C(o,n,r,a):ue(o,n,r,a)}var fe={source:`references/noise.svg`,measured:{viewBox:[0,0,1920,1080],elementCount:1361,elementTypes:{rect:1361},module:{width:24,heightMode:7.6,heightOutlier:{width:24,height:7.9,x:767.8,y:663.3},aspectRatio:3.157895},lattice:{columnPitch:24,rowPitchApprox:7.62,originApprox:[0,335.7],columnsOccupied:79,rowsOccupied:74,coordinateNote:`Illustrator exports 0.1-unit rounding and several offset right-side rows; lattice indices use nearest 24 and 7.62 units.`,observedAdjacentHorizontalSteps:{"24.0":1001,"23.9":64},observedAdjacentVerticalSteps:{"7.6":859,"7.7":290,"7.5":1,"7.4":1},intervalMethod:`Differences between consecutive rectangle x positions on the same exact y, or y positions on the same exact x; restricted to steps <=25 and <=8 respectively.`},bounds:{minX:0,minY:335.7,maxRight:1894.9,maxBottom:899.9},adjacency:{horizontalPairs:1065,verticalPairs:1151,full2x2Blocks:898,fourNeighborComponents:52,isolatedModules:24,largestComponents:[{count:777,gridBounds:[0,0,30,41]},{count:359,gridBounds:[22,31,51,63]},{count:57,gridBounds:[68,12,74,28]},{count:25,gridBounds:[32,48,39,54]},{count:24,gridBounds:[75,6,78,14]}]},horizontalBands:[{xRange:[0,384],count:510},{xRange:[384,768],count:353},{xRange:[768,1152],count:293},{xRange:[1152,1536],count:85},{xRange:[1536,1920],count:120}],verticalBands:[{yRange:[0,335.7],count:0},{yRange:[335.7,450],count:235},{yRange:[450,550],count:460},{yRange:[550,650],count:372},{yRange:[650,750],count:186},{yRange:[750,900],count:108},{yRange:[900,1080],count:0}],palette:{default:`#000000`,classFills:{st0:`#1B1B1B`,st1:`#080808`,st2:`#121212`,st3:`#F7F7F7`,st4:`#141414`,st5:`#0B0B0B`,st6:`#010101`,st7:`#040404`,st8:`#0F0F0F`,st9:`#0D0D0D`,st10:`#030303`,st11:`#0E0E0E`,st12:`#101010`,st13:`#050505`,st14:`#1E1E1E`,st15:`#171717`,st16:`#070707`,st17:`#0A0A0A`,st18:`#191919`,st19:`#FDFDFD`,st20:`#060606`,st21:`#020202`,st22:`#090909`,st23:`#151515`,st24:`#111111`,st25:`#131313`},classCounts:{default:1298,st0:1,st1:2,st2:3,st3:1,st4:2,st5:5,st6:8,st7:6,st8:5,st9:4,st10:2,st11:1,st12:1,st13:2,st14:2,st15:1,st16:3,st17:5,st18:1,st19:1,st20:1,st21:1,st22:1,st23:1,st24:2,st25:1},background:`transparent (appears white on white page)`},coverage:{moduleAreaApprox:248246.4,artboardArea:2073600,artboardFractionApprox:.1197,occupiedLatticeFraction:.2328}},inferred:{composition:`A left mass, a lower middle mass, and small right islands; scattered debris sits near cluster boundaries. Two largest four-neighbor components hold about 83.5% of modules.`,generativeRule:`Use this measured occupancy lattice as a structural prior. Apply seeded low-frequency displacement and neighborhood-dependent erosion/growth; preserve compact interiors and broad voids. Recompose three motif groups vertically on narrow screens.`,caveat:`The SVG records one arrangement only; its original authoring algorithm and stochastic rules cannot be measured from this file.`},template:{gridWidth:79,gridHeight:74,rows:[[[0,4]],[[0,6],[43,43]],[[0,8],[43,43]],[[1,9]],[[1,12]],[[1,13],[75,75]],[[0,1],[3,15],[75,75],[77,77]],[[0,0],[5,15],[76,78]],[[0,0],[5,16],[75,78]],[[0,1],[4,4],[8,8],[11,12],[14,15],[18,19],[65,65],[75,78]],[[0,1],[3,4],[7,7],[12,12],[14,15],[18,21],[30,30],[64,66],[75,77]],[[0,1],[3,5],[12,14],[18,26],[65,65],[75,77]],[[0,5],[7,7],[9,9],[12,12],[14,14],[18,29],[69,69],[75,77]],[[0,4],[17,26],[28,30],[69,71],[75,76]],[[0,6],[17,25],[28,30],[41,41],[69,71],[76,76]],[[0,5],[17,24],[27,30],[41,42],[69,70]],[[0,6],[8,8],[11,11],[16,24],[26,30],[42,42],[69,72],[78,78]],[[0,14],[17,24],[26,27],[29,30],[69,72],[78,78]],[[0,14],[17,26],[29,30],[40,40],[69,72],[77,77]],[[0,14],[16,25],[29,30],[40,40],[69,72],[76,77]],[[0,12],[14,18],[21,25],[27,29],[47,47],[51,51],[69,70],[72,72],[76,76]],[[0,12],[14,19],[21,24],[26,26],[28,29],[51,51],[69,73]],[[0,24],[26,26],[28,30],[40,40],[51,52],[68,70],[72,74],[76,76]],[[0,24],[26,29],[31,31],[52,52],[70,70],[74,74],[76,76]],[[0,29],[41,41],[70,70],[73,74],[76,77]],[[0,29],[40,41],[52,52],[70,71],[73,74]],[[0,7],[10,29],[40,41],[52,52],[70,71],[73,74]],[[0,6],[9,29],[40,42],[48,48],[70,70],[73,74],[76,76]],[[3,3],[5,6],[10,29],[40,42],[45,45],[73,74]],[[0,0],[5,6],[8,8],[12,29],[40,42],[45,46],[48,49]],[[1,2],[6,7],[9,11],[13,28],[48,49],[70,72],[74,74]],[[1,2],[6,7],[9,27],[31,31],[48,48],[70,70],[72,72],[74,74]],[[0,7],[9,20],[22,25],[27,27],[30,31],[48,48],[68,68],[74,74]],[[0,6],[8,22],[30,31],[40,40],[48,48],[68,68],[74,74]],[[0,2],[4,6],[9,16],[19,19],[30,32],[36,36],[39,39],[41,41],[48,48],[50,50],[68,68],[74,74]],[[0,7],[9,14],[30,39],[47,48],[68,69],[74,74]],[[0,13],[15,15],[30,40],[44,45],[68,71],[74,74]],[[0,12],[30,43],[50,50]],[[0,11],[30,42],[49,50]],[[0,11],[30,42],[49,50]],[[0,10],[30,44],[46,46],[49,51]],[[0,11],[30,38],[41,41],[43,46],[49,51]],[[22,32],[37,37],[43,51]],[[22,30],[32,32],[37,37],[41,41],[43,51]],[[22,22],[24,29],[43,51]],[[24,28],[38,38],[44,51]],[[25,29],[38,38],[44,51]],[[27,27],[44,51]],[[37,37],[44,51]],[[37,38],[44,51]],[[30,30],[33,39],[44,51]],[[30,30],[32,37],[44,51]],[[33,36],[42,42],[44,51]],[[33,35],[39,39],[42,51]],[[29,30],[33,34],[42,51]],[[39,40],[42,51]],[[32,32],[39,40],[42,51]],[[28,28],[32,32],[39,40],[42,51]],[[35,35],[38,51]],[[38,51]],[[38,38],[40,51]],[[39,43],[46,51]],[[32,32],[47,51]],[[31,31],[34,34],[49,49]],[],[],[[44,44]],[[44,44]],[[44,44]],[[43,43]],[],[[42,43]],[],[[35,35]]]}},pe=`<?xml version="1.0" encoding="utf-8"?>
<!-- Generator: Adobe Illustrator 28.2.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 1920 1080" style="enable-background:new 0 0 1920 1080;" xml:space="preserve">
<style type="text/css">
	.st0{fill:#FFFFFF;stroke:#000000;stroke-miterlimit:10;}
</style>
<g>
	<path class="st0" d="M1561.6,464.7C1561.6,464.4,1561.5,464.2,1561.6,464.7L1561.6,464.7z"/>
	<path class="st0" d="M1907.7,576.3c-30.5-8.7-109.8-30.9-140-40c-16.2-4.9-32.4-9.8-48.5-14.8c4-3.6,7.7-7.3,11-11.2
		c13.7-15.8,20.6-33.4,21.7-50.7c1.1-17.5-4-34.7-13.1-50.3c-9.5-16.4-23.5-31.3-40.9-44.1c-17.6-13-38.6-23.8-62.5-31.6
		c-23.3-7.6-49.4-12.1-76.6-12.3c-27.6-0.2-56.1,3.8-82.9,10.7c-23.6,6.1-46.1,14.6-66.9,24.7c-9.3-4.6-19.2-8.6-29.9-11.7
		c-13.5-3.8-27.8-6.5-43.3-6c-13.9,0.5-27.6,3.3-39.9,8.7c-3.2,1.4-6.3,3-9.2,4.7c-1.3-0.6-2.6-1.2-3.8-1.8c-1.6-0.8-3.2-1.5-5-2.2
		c-1.6-0.6-3.3-1.3-5.4-0.6c-2.6,0.8-3.2,2.9-1.8,4.2c1.2,1.1,2.9,2,4.5,2.8c1.5,0.8,3,1.6,4.4,2.4c-5.2,3.9-9.8,8.1-13.6,12.6
		c-8.2,9.6-12.8,20.3-16.3,30.7c-6.5,19.5-7.4,39.3-4.3,58.5c-14.6-2-29.3-3.5-44.3-4.5c-21.8-6.6-43.8-13-66-19.1
		c1.4-14.9-1-29.6-9.9-42.5c-6.6-9.6-16.8-18-30.5-23.3c-14-5.5-30.6-7.9-47.7-7.4c-35.5,1.1-71.1,12.3-101.6,26.1
		c-14.4,6.6-27.7,14.1-40.5,22c-12.7,7.9-24.9,16.2-36.6,24.8c-24,17.8-45.6,37-63.9,57.4c-4.3,4.8-8.5,9.8-12.4,14.7
		c-1.5-2.4-3.3-4.8-5.2-7c-6.4-7.5-15.4-13.9-26.9-17.9c-11.3-3.9-24.9-5-38.3-3.1c-16.8,2.4-32.8,8.8-46.2,16.5
		c-16.3,9.4-30.4,20.3-42.2,32.2c-9.2,9.2-17.1,19-23.8,29c-11.1-11.6-23.8-22.4-37.5-32.4c-15.2-11.2-32.2-21.4-50.9-30
		c-9.7-4.5-20.1-8.6-31.3-11.4c-9.1-2.2-19.4-3.8-29.7-2.3c-10.2,1.5-18.2,6-23.5,12.1c-1.8,2-2.4,4.6-3,6.8
		c-0.7,2.4-1.1,4.9-1.3,7.4c-0.4,5.1,0,10.2,1.2,15.1c2.5,10.9,7.7,21.2,13.9,31.1c6.6,10.4,14.5,20.4,22.9,30.2
		c7.3,8.6,14.8,17.2,23.3,25.2c8.3,7.9,16.6,15.7,25.2,23.4c19.7,17.7,40.3,35,62.7,51.2c3.5,2.6,7.1,5.1,10.7,7.6
		c-1,0.4-2,0.9-3,1.3c-0.2,0.1-0.8,0.3-0.9,0.4c-0.3,0.1-0.6,0.2-0.8,0.3c-0.9,0.3-1.7,0.7-2.6,1c-1.7,0.6-3.4,1.3-5.1,1.9
		c-7.2,2.5-14.6,4.7-22.1,6.6c-2,0.5-3.9,1-5.9,1.4c-1,0.2-2,0.5-3,0.7c-0.1,0-0.2,0-0.3,0.1c-0.2,0-0.4,0.1-0.5,0.1
		c-0.6,0.1-1.2,0.2-1.7,0.4c-4.2,0.9-8.3,1.7-12.5,2.4c-8.8,1.6-17.7,2.8-26.7,3.9c-9.4,1.1-18.8,2-28.2,2.6
		c-10.2,0.7-19,1.1-28.9,1.5c-20.6,0.6-41.1,0.5-61.5-0.1c-21-0.6-41.8-1.9-62.5-3.6c-18-1.5-35.8-3.3-53.6-5.5
		c10.3-5.2,20.3-10.7,29.8-16.6c30.6-18.8,55.9-41.7,71.4-67c1.9-3.1,3.7-6.3,5.2-9.5c3,10,8,19.7,14.8,28.6
		c5.8,7.7,12.9,15.1,21.6,21.3c7.1,5.1,18.1,11.9,30.6,8.9c1.3-0.3,2.5-0.8,3.6-1.3c1.8-0.8,2.8-1.8,3.7-3.1c1.6-2.4,2.2-5,2.2-7.5
		c0.1-5.4-2.9-10.7-6.2-15.3c-7.8-10.8-18.8-20.4-31.2-29c-10.1-7-21.2-13.3-33-18.9c0.1-0.3,0.2-0.7,0.3-1c0.6-2.8,1.4-5.8,0.9-8.5
		c-0.2-1-0.4-2.1-1.5-2.8c-1.6-1.1-4.4-0.9-6.1,0.5c-1.7,1.4-2,3.6-2.4,5.2c-0.2,0.8-0.3,1.7-0.3,2.5c-0.7-0.3-1.4-0.6-2.1-0.9
		c-32.3-13.8-68.9-23.3-106.7-30.1c-29.9-5.4-61.1-9.1-92.6-10.7c-30.3-1.5-62.3-1.1-92.8,5.2c-14.4,3-28.3,7.3-40.9,13.3
		c-3,1.4-5.9,3-8.6,4.6c-2.9,1.7-5.3,3.5-7.6,5.6c-3.8,3.6-7,7.4-9,11.5c-8.4,16.5,1.3,32.2,14.9,44.4c14.9,13.3,34.8,24,55.7,32.9
		c7.3,3.1,14.9,6,22.4,8.9c5.7,2.2,11.7,4.2,17.7,6.1c14.5,4.4,29.6,8.1,44.9,11.4c18.5,4,37.4,7.4,56.5,10.3
		c8.9,1.4,17.9,2.7,26.9,3.9c-1.4,0.7-2.8,1.3-4.2,2c-19.9,9.3-40.4,17.9-61,26.5c-1.8,0.8-2.1,2.6-1,3.6c1.3,1.1,3.4,1,5.3,0.3
		c23.8-9.9,47.8-19.9,70.6-31.1c9.5,1.2,19,2.3,28.6,3.3c22.6,2.4,45.4,4.2,68.4,5.4c22.7,1.2,45.5,1.8,68.5,1.6
		c21.8-0.2,43.7-1.1,65.6-3.2c19.6-1.9,39.2-4.7,58.3-9.1c15.2-3.5,30.1-8,43.7-14.2c2.5,1.7,5.1,3.4,7.7,5.1
		c6.8,7.5,15,14.3,24.9,20.1c14.3,8.4,31.7,14.1,50.6,17.2c3.7,1.2,7.4,2.3,11.3,3.2c13.3,3.4,28.1,5.4,43,1.7
		c4.4-1.1,8.4-2.7,11.9-4.6c25.4-3.1,50.5-9.4,73.9-17.4c4.7-1.6,9.4-3.3,14-5.1c3,1.5,6,2.9,9,4.3c24.4,11,51.9,19.2,80.8,24.8
		c29.5,5.7,60.5,8.8,91.9,9.5c22.8,0.5,46-0.2,69.1-2.2c3.5,0.6,7.1,1.2,10.6,1.8c27.4,4.2,56,6,84.9,6.1c29.3,0.1,59-1.5,88.5-4.3
		c27.5-2.6,54.9-6.4,82.1-11.3c31.7-5.7,63.3-12.5,94-20.9c9.5-2.6,18.9-5.4,28.2-8.4c11.2-2.4,22-5.8,32-10.2
		c5.9-2.6,11.6-5.6,16.8-8.9c2.4-1.2,4.8-2.4,7.2-3.6c10.6,1.3,21.7,1.6,32.8,0.6c13.6-1.2,27.8-4.8,38.4-11.6
		c11.8-7.5,17.8-17.6,19.5-27.7c1.3-8,0.4-16.1-1.1-23.8c-1.6-8.1-4.3-16.1-7.8-23.8c-4.5-10-10.3-19.7-17-29.1
		c0.5-0.1,1.1-0.2,1.6-0.3c25.1-5.2,49.5-12.3,72.1-22.1c17.3-7.5,33.1-16.9,46.2-27.7c22.5,7,45.1,13.9,67.8,20.6
		c40.5,12,81.2,23.7,122.2,35L1907.7,576.3z M418.6,624.2c8.7,6.6,16.6,13.9,22.5,21.8c2.6,3.5,5.1,7.3,6,11.3
		c0.8,3.2,0.6,6.3-1.5,9.3c-0.1,0-0.2,0.1-0.3,0.1c0,0,0,0-0.1,0c-0.1,0.1-0.3,0.1-0.4,0.2c-0.4,0.1-0.7,0.2-1.1,0.3
		c-0.2,0.1-0.3,0.1-0.4,0.1c-0.1,0-0.2,0-0.4,0c-0.4,0.1-0.8,0.1-1.1,0.2c-0.2,0-0.6,0-0.8,0.1c-0.7,0-1.5,0-2.2-0.1
		c-0.2,0-0.4,0-0.6-0.1c0,0,0,0,0,0c-0.4-0.1-0.7-0.1-1.1-0.2c-0.9-0.2-1.7-0.4-2.6-0.6c-1.6-0.5-2.8-0.9-4.6-1.8
		c-7.5-3.5-13.2-8.3-18.6-13.4c-5-4.8-9-9.4-12.6-14.5c-6.1-8.5-10.5-17.6-13.1-27c-0.6-2.2-1.1-4.4-1.5-6.7
		C396.8,609.4,408.3,616.3,418.6,624.2z M257.6,704.3c-2.8-0.4-4.2-0.6-6.6-0.9c-4.7-0.7-9.5-1.3-14.2-2.1
		c-9.1-1.4-18.2-2.8-27.2-4.4c-16.4-2.9-32.6-6.1-48.4-9.8c-13-3-25.8-6.4-38-10.4c-1.3-0.4-2.6-0.9-3.9-1.3
		c-0.3-0.1-0.6-0.2-0.9-0.3c-0.1,0-0.1,0-0.2-0.1c0,0,0,0,0,0c-0.6-0.2-1.3-0.5-1.9-0.7c-2.3-0.8-4.5-1.7-6.7-2.6
		c-3.6-1.5-7.4-2.8-11-4.2c-4.4-1.8-8.8-3.6-13.1-5.5c-18.8-8.4-36.3-18.1-49.6-30.2c-6.2-5.7-11.1-11.4-14.1-18.4
		c-1.2-2.9-2-6-2.1-9.5c0-1.8,0-2.7,0.4-4.6c0.3-1.7,0.9-3.4,1.6-5.1c0.4-1,0.4-0.9,1-2c0.5-0.9,1-1.8,1.6-2.7
		c0.6-0.8,1.1-1.6,1.8-2.4c0.3-0.4,0.7-0.8,1-1.2c0.2-0.2,0.4-0.5,0.6-0.7c0,0,0.3-0.4,0.4-0.5c1.6-1.7,3.4-3.5,5.4-5
		c1.8-1.4,4.8-2.9,7.2-4.2c10.5-5.6,22.2-9.7,34.6-12.8c26.6-6.6,55.1-7.9,82.1-7.3c27.8,0.6,55.4,3.4,81.8,7.1
		c16.4,2.3,32.4,5.3,48.1,8.7c16.8,3.6,33.3,7.9,49.1,12.9c13.7,4.4,27,9.4,39.4,15.1c0.1,0.6,0.1,1.3,0.2,1.9
		c-0.1,0.3-0.2,0.6-0.3,0.8c-1.9,5.9-4.7,11.6-8,17.3c-7.1,12-16.6,23.6-27.7,34.4c-11.5,11.1-24.7,21.3-39.4,30.6
		c-11.9,7.5-24.6,14.4-37.7,20.9C261.1,704.7,259.4,704.5,257.6,704.3z M1431,352.6c21.4-9,45.4-16.4,69.2-20.8
		c24.6-4.6,49.6-6.5,73.8-4.8c23.4,1.7,46.5,6.8,66.2,14.2c20.6,7.7,39,17.7,54.2,29.4c15.3,11.8,27.7,25,36.5,39.6
		c8.5,14.2,13.5,29.2,13.6,45.1c0.1,14.9-4.6,30.5-14.5,44.8c-4.7,6.8-10.6,13.3-17.4,19.3c-11.6-3.6-23.2-7.3-34.7-11
		c-29.8-9.5-59.3-19.2-88.6-29.2c-24-8.2-47.8-16.5-71.4-25.2c-1.7-2.3-3.4-4.6-5.1-6.8c-15.2-20-31.8-39.5-52.7-56.8
		c-11.7-9.7-24.4-18.8-38.5-26.9c-2.2-1.2-4.4-2.5-6.6-3.6C1420.3,357.3,1425.6,354.9,1431,352.6z M1471.3,709.4
		c-5.2,1-10.4,1.9-15.7,2.4c-15.3,1.5-30.4,0.4-44.8-1.7c-30.2-4.6-57-14.6-79.2-28c-4.5-2.7-8.7-5.5-12.8-8.5
		c20.4-14.9,37.5-31.8,49.1-50.1c3,2.1,6.1,4.3,9.2,6.4c25,16.7,53,31.9,84,43.7c8.8,3.4,17.9,6.4,27.4,9.1
		c9.1,2.6,18.4,4.6,27.9,6.5c1.2,0.2,2.4,0.4,3.5,0.7c-0.7,0.4-1.4,0.9-2.1,1.3C1503.2,698.1,1487.4,704.1,1471.3,709.4z
		 M1086.8,745.7c-5.5-1-11.1-2.2-16.5-3.5c-21.8-5.2-41.7-12.5-58.6-22.7c-16.5-10-29.2-22.9-36.9-37.3c-4.2-8-6.9-16.4-8.4-25.1
		c-0.8-4.8-0.9-9.7-0.4-14.6c13.4-9.6,26.4-19.5,38.9-29.5c28.4-22.8,54.5-46.9,76.2-72.5c0.5-0.5,0.9-1.1,1.3-1.6
		c2.2,0.6,4.3,1.2,6.5,1.8c23.1,6.4,46.9,12,70.9,17.1c24.5,5.1,49.5,9.7,74.7,13.6c4.5,1.6,9,3.1,13.5,4.6
		c2.1,17.4,8.2,34.2,17.5,50c10.4,17.6,24.8,33.9,43.1,47.9c-15.9,11.1-33.8,21.1-52.7,29.8c-26.3,12-55,21.5-84.5,28.5
		c-27.3,6.5-55.4,10.9-83.4,13.4C1087.6,745.7,1087.2,745.7,1086.8,745.7z M967.6,632c3.5-16.7,11.7-32.8,23.8-48.3
		c12.1-15.5,28-30.1,46.4-43.1c5-3.6,10.3-7,15.8-10.4c7.3,2.4,14.8,4.7,22.3,6.8c-4.2,5-8.6,10-13.2,14.9
		c-21.1,22.7-45.4,44.2-71.6,64.6c-7.9,6.1-15.9,12.2-24.1,18.2C967.2,633.8,967.4,632.9,967.6,632z M1052.2,523.9
		c-4.5-1.5-8.8-3-12.6-4.4c-20.1-7.3-39.6-15.4-57.9-24.4c-18.2-9-35.4-18.7-49.3-30.5c-3.1-2.6-5.9-5.3-8.5-8.2
		c-2.4-2.6-4.1-4.8-6-7.9c-0.8-1.4-1.6-2.7-2.2-4.1c-0.3-0.7-0.6-1.3-0.8-2c-0.1-0.3-0.2-0.6-0.3-0.9c0-0.1,0-0.1,0-0.1
		c-0.1-0.2-0.1-0.5-0.2-0.7c-0.4-1.4-0.7-2.7-0.8-4.1c-0.1-0.6-0.1-1.3-0.1-2c0-0.3,0-0.6,0-1c0-0.2,0-0.4,0-0.6c0,0,0,0,0,0
		c0,0,0,0,0-0.1c0.2-1.4,0.4-2.7,0.8-4.1c0.2-0.6,0.4-1.3,0.7-1.9c0.1-0.2,0.2-0.5,0.3-0.7c0.1,0,0.4-0.4,0.6-0.6
		c1.1-1.2,2.4-2.3,3.7-3.3c0.3-0.3,0.7-0.5,1-0.7c0.2-0.1,0.3-0.2,0.5-0.3c0,0,0,0,0.1,0c0.8-0.5,1.6-1,2.5-1.5
		c0.8-0.4,1.6-0.8,2.4-1.2c0.4-0.2,0.8-0.4,1.3-0.6c0.3-0.1,0.5-0.2,0.8-0.3c0,0,0,0,0.1,0c0,0,0.1,0,0.1,0c1.9-0.7,3.9-1.4,5.9-2
		c1-0.3,2-0.6,3-0.8c0.5-0.1,1-0.2,1.5-0.4c0.1,0,0.4-0.1,0.6-0.1c0.2,0,0.5-0.1,0.7-0.1c2.3-0.5,4.6-0.9,6.9-1.2
		c2.4-0.3,4.9-0.6,7.3-0.8c1.2-0.1,2.4-0.2,3.6-0.3c0.6,0,1.2-0.1,1.8-0.1c0.3,0,0.6,0,0.9,0c0.1,0,0.6,0,0.7,0
		c5.5-0.2,10.9-0.2,16.3-0.1c11.7,0.3,23.3,1.4,34.6,2.8c11,1.3,22.3,3.1,33.3,5.1c10.1,1.8,20,3.8,29.9,6
		c17.7,3.9,34.9,8.4,52,13.1c-0.7,5.7-2,11.4-3.8,17c-6.1,0.9-12.1,2.1-18,3.8c-11.5,3.4-22,9.3-24.5,17.7
		c-2.4,8.2,2.6,16.1,8.3,22.5c1.2,1.3,2.5,2.6,3.8,3.9c-14.2,6.1-27.7,13-40.4,20.5C1052.7,524.1,1052.5,524,1052.2,523.9z
		 M1526.1,685.4c-8.4-1.3-16.6-3-24.5-5c-17.3-4.3-33.6-10-49-16.6c-26.4-11.2-50.6-24.7-72.4-39.6c-3-2.1-6-4.2-8.9-6.3
		c0.8-1.4,1.6-2.8,2.3-4.2c17.8,4.7,35.9,9.2,54.2,13.2c17.9,4,36,7.6,54.6,10.3c16,2.4,32.6,4.5,49.5,4.4c8.9,0,19.1-0.5,27.4-3.8
		c-1.9,5.2-4.2,10.3-6.9,15.4c-5.2,9.7-11.5,19.4-21,27.9C1529.6,682.6,1527.9,684,1526.1,685.4z M1117.7,521.1
		c13.8,7.9,28.3,15.3,43.6,22.1c14.6,6.5,29.8,12.5,45.2,18.2c-18.6-3.3-37-6.9-55.3-10.9c-21.4-4.7-42.5-9.8-63.1-15.6
		c-0.6-0.2-1.3-0.4-1.9-0.5c6-7.4,11.7-14.9,16.8-22.5C1107.7,515.1,1112.6,518.2,1117.7,521.1z M1149.1,531.1
		c-12.4-6.1-24.7-12.5-35.5-19.8c-2.4-1.6-4.7-3.3-6.9-5c0.8-1.2,1.5-2.3,2.2-3.5c19.6-7.6,40.7-13.8,61.8-17.8
		c24.5-4.7,49.3-6.6,73.6-5.3c2.2,0.1,4.4,0.3,6.5,0.5c2.5,7.8,5.6,15.5,9.1,23.1c-0.8,1.9-1.6,3.9-2.3,5.8
		c-7,18.4-10.8,37.2-10.3,55.7c0,1.1,0.1,2.2,0.1,3.3c-3.2-0.5-6.3-1-9.5-1.5C1207.2,556.1,1176.9,544.6,1149.1,531.1z
		 M1556.7,616.4C1556.7,616.5,1556.8,616.5,1556.7,616.4c0.1,0.1,0.1,0.1,0.1,0.2c0.1,0.1,0.2,0.2,0.3,0.3c0.3,0.3,0.5,0.7,0.8,1
		c0.8,1.1,1.5,2.3,2.2,3.5c0.3,0.5,0.5,1,0.7,1.6c0.1,0.3,0.2,0.5,0.3,0.8c0,0,0,0.1,0,0.1c0,0.1,0.1,0.2,0.1,0.3c0.3,1,0.4,2,0.4,3
		c0,0.1,0,0.2,0,0.2c0,0.2,0,0.4-0.1,0.6c-0.1,0.5-0.2,0.9-0.4,1.4c0,0.1,0,0.1-0.1,0.2c-0.1,0.2-0.2,0.3-0.3,0.5
		c-0.3,0.4-0.6,0.8-0.9,1.2c0,0,0-0.1,0.1-0.1c0,0-0.1,0.1-0.1,0.1c-0.2,0.2-0.4,0.3-0.6,0.5c-0.2,0.2-0.4,0.3-0.6,0.5
		c-0.1,0.1-0.1,0.1-0.1,0.1c0,0-0.1,0-0.1,0.1c-0.5,0.3-1,0.6-1.6,0.9c-0.3,0.1-0.6,0.3-0.9,0.4c0,0,0,0,0,0c0,0,0.1,0,0.1-0.1
		c0,0-0.1,0-0.1,0.1c-0.2,0.1-0.6,0.2-0.3,0.1c0,0-0.1,0-0.1,0c-1.5,0.5-2.9,0.9-4.5,1.3c-0.2,0.1-0.7,0.1-0.8,0.2
		c-0.5,0.1-0.9,0.2-1.4,0.2c-1.1,0.2-2.1,0.3-3.2,0.5c-5.3,0.6-9.2,0.7-14.5,0.7c-15.4-0.1-30.5-1.9-45.1-4.1
		c-16.8-2.5-33.3-5.7-49.5-9.2c-20.4-4.4-40.5-9.4-60.4-14.6c3.3-6.9,5.7-14,7.1-21.1c0-0.1,0-0.3,0.1-0.4
		c13.5,0.7,27.1,1.2,40.7,1.5c29.7,0.6,59.7,0,89.7-2.2c1-0.1,2.1-0.2,3.1-0.2c6.7,3.8,13.2,7.8,19.1,12c7.1,5,13.9,10.3,19.3,16.2
		C1555.7,615.2,1556.2,615.8,1556.7,616.4z M1561.1,623.9C1561.2,624,1561.2,624.2,1561.1,623.9L1561.1,623.9z M1469.3,583.7
		c-27.7,0.6-55.3,0-82.5-1.4c-0.9,0-1.8-0.1-2.8-0.2c1.1-9,0.6-17.9-1.5-26.5c-3.8-15.5-12.5-29.9-25.8-42c2.7,1,5.4,2.1,8,3.1
		c33.3,13.1,65.7,27.1,97.2,41.9c15.3,7.2,30.5,14.5,45.1,22.3c0.6,0.3,1.3,0.7,1.9,1.1C1495.6,582.9,1482.4,583.4,1469.3,583.7z
		 M1366,535.7c8.7,14.2,12.2,30,10.4,46.1c-17.9-1.1-35.6-2.5-53.2-4.2c-15-14.8-28.2-30.5-39.3-46.9c-6.1-9.1-11.5-18.4-16.2-27.9
		c2.6-6.1,5.6-12.2,8.9-18.2c19.8,6.8,39.4,13.8,58.7,21C1348.6,513.9,1359,524.2,1366,535.7z M1312.6,576.4
		c-2.9-0.3-5.8-0.6-8.7-0.9c-16.4-1.8-32.6-3.9-48.8-6.3c-1-14,0.6-28.1,4.3-42.3c1.3-5.1,2.9-10.1,4.8-15.1c2.4,4.5,5,9,7.7,13.4
		C1283.1,543.2,1296.9,560.3,1312.6,576.4z M1270.1,482.5c-2.1,3.9-4.2,7.8-6,11.7c-1.9-4.4-3.5-8.7-5-13.2
		C1262.7,481.4,1266.4,481.9,1270.1,482.5z M1318.4,582.2c5.2,5.1,10.6,10.1,16.2,15c-23.2-6.7-46.1-13.8-68.7-21.2
		C1283.2,578.4,1300.7,580.4,1318.4,582.2z M1329.2,583.3c1,0.1,2,0.2,3,0.3c14.4,1.3,29,2.4,43.6,3.3c-0.2,1.3-0.5,2.7-0.8,4
		c-1.3,5.4-3.2,10.8-5.7,16.1c-6.5-1.8-12.9-3.5-19.3-5.4C1342.7,595.7,1335.8,589.5,1329.2,583.3z M1366.8,612
		c-0.4,0.7-0.7,1.3-1.1,2c-1.6-1.2-3.2-2.4-4.7-3.6C1362.9,610.9,1364.9,611.5,1366.8,612z M1559.2,609
		c-6.8-6.9-15.3-12.9-24.1-18.7c-2.5-1.6-5.1-3.2-7.8-4.8c12.8-1.2,25.7-2.7,38.5-4.6c0.4,4,0.6,7.9,0.7,11.9
		c0.1,7.5-0.3,15.1-1.5,22.7C1563.3,613.2,1561.3,611,1559.2,609z M1565.2,576c-5.9,0.9-11.8,1.7-17.7,2.4c-9.2,1.1-18.5,2-27.7,2.8
		c-7.2-4-14.6-7.9-22.1-11.7c-16.9-8.5-34.1-16.7-51.6-24.6c-34.1-15.5-69.4-29.9-105.5-43.5c-16.7-10.6-37.9-18.1-60.7-22.4
		c0.5-0.8,0.9-1.5,1.4-2.3c1.3-2.1,2.6-4.2,4-6.3c10.2,1.8,20.3,3.7,30.3,5.8c19.4,4,38.6,8.4,57.4,13.3
		c21.6,5.5,42.7,11.5,63.3,18.3c20.9,6.8,41.1,14.4,60.5,23.1c18.2,8.2,35.9,17.6,50.5,28c6.4,4.6,12.3,9.4,17.6,14.5
		C1565,574.1,1565.1,575,1565.2,576z M1273.1,477.3c-5.6-1.9-11.2-3.8-16.9-5.6c-0.6-2.1-1.1-4.2-1.5-6.3c7.9,1.1,15.7,2.4,23.5,3.7
		C1276.4,471.8,1274.7,474.6,1273.1,477.3z M1247.7,468.9c-7.5-2.4-15-4.8-22.5-7.2c7.2,0.8,14.4,1.7,21.5,2.6
		C1247,465.8,1247.3,467.4,1247.7,468.9z M1248.1,474.9c-21.4-1.4-43.5-0.2-65.2,3c-24,3.6-47.6,9.8-69.7,17.8
		c6.6-11.3,12.1-22.9,16.2-34.6c0.1-0.4,0.3-0.8,0.4-1.3c13.4-1.6,27-1.8,40.2-1.7c9.7,0.1,19.3,0.5,28.9,1.1
		C1215.4,464.4,1231.8,469.6,1248.1,474.9z M1113,481.6c-3,6-6.4,12-10,18c-0.2,0.1-0.5,0.2-0.7,0.3c-0.8,0.3-1.5,0.6-2.2,0.9
		c-3-2.8-5.6-5.7-7.7-8.7c-1.1-1.6-2-3.2-2.8-4.9c-0.4-0.8-0.6-1.6-0.8-2.1c-0.2-0.8-0.4-1.7-0.5-2.5c-0.1-0.7-0.1-1.5-0.1-2.2
		c0-0.1,0-0.2,0-0.2c0-0.1,0-0.4,0-0.4c0.1-0.4,0.1-0.9,0.2-1.3c0.2-0.7,0.4-1.4,0.7-2.1c0-0.1,0.1-0.1,0.1-0.2
		c0-0.1,0.2-0.3,0.2-0.4c0.2-0.4,0.5-0.8,0.7-1.2c0.4-0.6,0.9-1.2,1.4-1.8c0.1-0.1,0.6-0.6,0.7-0.7c0.4-0.4,0.8-0.8,1.3-1.1
		c1.7-1.3,2.9-2.1,5.4-3.3c2.5-1.2,4.6-2,7.5-2.9c3.2-1,6.6-1.9,9.9-2.5c1.8-0.4,3.7-0.7,5.5-1C1119.5,468,1116.4,474.9,1113,481.6z
		 M1097.6,507.5c0.1,0.1,0.2,0.1,0.3,0.2c-5.5,8.4-11.7,16.6-18.2,24.7c-5.2-1.5-10.3-3-15.4-4.6c-1.5-0.5-2.9-0.9-4.4-1.4
		C1071.7,519.5,1084.4,513.1,1097.6,507.5z M1278.7,633c-11.7-16.9-19.4-35.2-22.4-54.2c20,6.6,40.2,12.9,60.6,19
		c9.3,2.8,18.7,5.5,28.1,8.2c5.7,4.7,11.6,9.2,17.7,13.7c-0.2,0.3-0.3,0.5-0.4,0.8c-6.8,11.1-15.7,21.7-26.3,31.7
		c-6.7,6.3-13.9,12.3-21.7,18C1299.8,658.9,1287.9,646.4,1278.7,633z M1563.2,646.7c9.5-21.1,12.2-42.8,10.5-63.8
		c2.3,2.9,4.3,5.8,6.1,8.9c3.5,6.1,5.7,11.7,6.8,18.2c0.6,3.3,0.8,6.6,0.7,9.9c-0.1,1.6-0.1,2.7-0.4,4.6c-0.2,1.7-0.6,3.4-1,5.1
		c-0.4,1.7-0.9,3.4-1.5,5.2c-0.7,2-2.2,4.4-3.5,6.6c-2.9,4.7-6.3,9.3-10.3,13.6c-7.1,7.8-16,15-25.9,21.4
		C1552.9,667,1558.6,656.8,1563.2,646.7z M1572.2,570.9c-0.8-5.3-1.9-10.5-3.2-15.8c5.1,5.8,10,11.7,14.5,17.7c-2.7,0.5-5.4,1-8,1.4
		C1574.4,573.2,1573.3,572.1,1572.2,570.9z M1562.9,562.5c-4.3-3.6-8.9-7-13.7-10.2c-17.4-11.8-37.4-21.7-58.4-30.6
		c-22.1-9.3-45.4-17.3-69.3-24.6c-22.2-6.7-45.1-12.8-68.3-18.2c-21.2-5-42.7-9.5-64.7-13.4c8.7-12.8,18.9-25.3,30.4-37
		c11-11.3,23.1-22.1,36.5-32.2c11.4,6.6,22.8,13.3,33.9,20.1c18.9,11.5,37.4,23.3,55.4,35.5c19,12.8,37.4,26,54.9,39.8
		c17.4,13.6,34,27.7,49.3,42.5c3,2.9,5.9,5.8,8.8,8.8C1559.6,549.4,1561.5,555.9,1562.9,562.5z M1530.8,508.8
		c-18.3-15.7-37.9-30.7-58.3-45.2c-20-14.2-40.7-27.9-61.9-41.2c-7-4.4-14.2-8.8-21.3-13.1c17.9,7.7,35.9,15.2,54.2,22.4
		c22.6,9,45.4,17.7,68.5,26.2c3.2,4.4,6.3,8.9,9.3,13.3c12.2,18.2,22.7,37.1,30.7,56.6C1545.1,521.4,1538.1,515,1530.8,508.8z
		 M1434.5,421.9c-24.4-9.9-48.5-20.2-72.1-30.9c2.4-1.7,4.8-3.4,7.3-5.1c11.9-8.1,24.9-15.8,38.7-22.8c3.6,1.9,7,3.8,10.4,5.8
		c24.5,14.4,45.2,31.9,62.2,50.6c8.9,9.7,17.1,19.8,24.8,30.1C1481.8,440.6,1458,431.4,1434.5,421.9z M1307.5,348.8
		c11.1-3.6,23-5.1,34.7-4.7c13.9,0.5,26.8,3.4,38.8,7.3c7.6,2.4,14.7,5.4,21.5,8.7c-0.3,0.2-0.7,0.4-1,0.5
		c-16.1,8.3-31.1,17.7-44.9,27.7c-5.1-2.3-10.1-4.7-15.1-7c-15.8-9-31.8-17.8-48.5-26C1297.3,352.8,1302.2,350.6,1307.5,348.8z
		 M1253,418.5c1.5-9.4,4.3-18.8,8.4-28.1c4-9,9.3-17.8,18-25.5c1.9-1.7,3.9-3.3,6-4.9c3.8,2,7.6,4,11.5,6
		c12.8,6.6,25.9,13,39.1,19.2c0.6,0.3,1.1,0.6,1.7,1c4.1,2.3,8.2,4.6,12.3,7c-4.1,3.1-8.1,6.3-12,9.5c-19.1,15.9-35.5,33.1-49,51
		c-2.7,3.5-5.2,7.1-7.6,10.7c-9.2-1.5-18.4-3-27.7-4.4C1251.1,446.4,1250.7,432.5,1253,418.5z M1157.9,447.3c6.9,2,13.8,4,20.7,6
		c-5-0.1-10-0.2-15-0.1c-10.5,0.1-21.4,0.4-32.1,1.5c1.4-4.6,2.5-9.3,3.2-14C1142.5,442.9,1150.2,445.1,1157.9,447.3z M847.6,459.2
		c19.3-16.6,40.8-32.2,64-46.4c11.6-7.1,23.6-13.9,36.5-19.9c13.9-6.4,28.5-12,43.8-16.5c28.8-8.4,61.8-13.1,89.5-5.7
		c13.3,3.6,24.1,9.8,31.7,17.7c7.5,7.8,11.7,17,13.7,26.4c1.2,6,1.6,12.2,1.2,18.3c-7.1-1.9-14.2-3.9-21.4-5.8
		c-21-5.6-42.8-10.2-65-14c-24.2-4.1-49.6-7.6-75.6-7c-19.8,0.5-43.9,3.7-56.1,16.5c-1.6,1.7-2.4,3.3-3.1,5.2
		c-0.5,1.5-0.8,3-0.9,4.5c-0.3,3.3,0,6.5,1,9.7c2.1,6.9,6.6,13.1,12.1,18.8c13.2,13.7,31.9,24.9,51.1,34.7
		c19.9,10.3,41.4,19.3,63.6,27.4c4.3,1.6,8.7,3.1,13.1,4.6c-5,3.1-9.8,6.3-14.5,9.7c-20.4,14.4-37.8,30.8-50.6,48.3
		c-12.7,17.3-20.9,35.9-22.9,54.4c0,0.1,0,0.3,0,0.4c-14.9,10.6-30.5,20.8-46.9,30.5c-23.6,13.9-48.8,26.7-75.9,37.3
		c-16.3-8.5-30.7-18.3-42.7-29.6c-7.6-7.1-14.1-14.7-19.5-22.8c-4.7-7.1-8.1-14.5-10.5-22.2c20.4-21.9,33.3-46.5,37.6-71
		c2.1-11.7,2.1-23.4-0.1-34.7c-1-5.1-2.7-10.1-5-15c0.1-0.1,0.1-0.2,0.2-0.2C810.3,494.1,827.8,476.1,847.6,459.2z M790.6,520.2
		c0.4,1.1,0.8,2.3,1.2,3.4c2.8,9.5,3.6,19.7,2.8,29.7c-0.9,11-3.7,22-8.1,32.9c-5.6,13.9-14,27.7-25.2,40.6
		c-4.1-18.2-2.7-37.1,3.2-55.8C769.9,553.6,779,536.6,790.6,520.2z M614.6,561.6c14.7-23.1,36.1-45.2,65.4-62
		c11.9-6.9,26.1-12.8,41-15.2c6.2-1,11.7-1.3,17.7-1c5.5,0.3,10.3,1.2,15.4,2.7c4.5,1.4,9.1,3.4,13.2,5.8c4,2.4,7.7,5.3,10.8,8.5
		c3.9,3.9,7,8.3,9.5,12.9c-10.2,13.7-18.7,27.8-24.9,42.3c-9.3,21.4-13.3,43.5-10.3,64.7c0.6,4.4,1.6,8.8,2.8,13.1
		c-3.3,3.4-6.9,6.8-10.6,10.1c-2.5-3-5.1-6-7.9-8.8c-15.7-15.9-38.9-29.8-69.2-32.4c-7.4-0.6-15.2-0.5-22.8,0.4c-1,0.1-2,0.3-3,0.4
		c-2.9-6.9-6.6-13.7-10.9-20.1c-4.8-7.3-10.3-14.3-16.4-21C614.5,561.8,614.6,561.7,614.6,561.6z M744,732.2
		c-5.5,0.6-11.1,1.2-16.7,1.5c-14.9,0.9-29.7,0.3-43.7-1.9c-4.5-1.4-8.9-3-13.1-4.7c-21.8-8.6-41.3-19.5-59.4-31.2
		c-1.7-2-3.4-4-4.9-6c4.1-2.2,8-4.6,11.6-7.1c4,1.7,8.4,3,13.1,3.9c15,2.9,31.9,1.5,47.4-2.3c24.9-6,46.8-17.9,64.4-31.7
		c8,11.4,13.4,23.9,15.8,36.7c1.6,8.4,2.3,17.3-0.7,26C755.6,721.8,751.2,727.8,744,732.2z M640.1,636c0,0,0,0.1,0,0.1
		c-0.1,1.3-0.3,2.7-0.5,4c-0.4,2.6-1,5.2-1.8,7.7c-0.4,1.2-0.8,2.5-1.3,3.7c-0.2,0.6-0.5,1.1-0.7,1.7c-0.1,0.3-0.2,0.6-0.4,0.8
		c-0.1,0.1-0.1,0.2-0.2,0.3c0,0,0,0,0,0c0,0,0,0.1-0.1,0.1c-2.2,4.5-5.2,8.9-8.9,13.1c-0.2,0.2-0.4,0.5-0.6,0.7
		c-0.1,0.1-0.2,0.2-0.2,0.3c-0.5,0.5-1,1-1.5,1.6c-1,1-2,1.9-3.1,2.9c-1.1,1-2.3,2-3.5,2.9c-1.9-1.1-3.6-2.2-5.1-3.4
		c-3.3-2.6-5.8-5.3-7.8-8.2c-1-1.6-1.9-3.2-2.7-4.8c-0.8-1.8-1.2-2.9-1.6-4.7c-0.8-3.3-1.1-7.2-0.7-10.2c0.2-1.8,0.6-3.6,1.1-5.3
		c0.2-0.8,0.5-1.7,0.8-2.5c0.2-0.4,0.3-0.8,0.5-1.2c0.1-0.2,0.2-0.5,0.3-0.7c0-0.1,0.1-0.3,0.2-0.4c0.8-1.7,1.8-3.4,2.9-5
		c0.5-0.8,1.1-1.6,1.7-2.3c0.3-0.4,0.6-0.8,1-1.1c0.2-0.2,0.4-0.5,0.6-0.7c0.1-0.1,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1
		c3-3.1,6.7-6.1,10.4-8.3c4.6-2.7,9-4.6,14.3-6.3c0.9-0.3,1.7-0.5,2.6-0.8c1.6,4.5,2.8,9.2,3.4,13.9c0.4,2.9,0.6,5.9,0.6,8.8
		c0,0.7,0,1.3,0,2c0,0.3,0,0.7,0,1c0,0.1,0,0.3,0,0.4C640.1,635.9,640.1,635.9,640.1,636z M624.9,608c-11.4,4.6-20.5,11.3-26.1,19.2
		c-10.9,15.3-8.9,33.5,4.1,46c2.6,2.5,5.7,4.7,9.1,6.7c-0.2,0.1-0.4,0.3-0.6,0.4c-0.2,0.1-0.3,0.2-0.5,0.3c0,0,0,0-0.1,0
		c-1.3,0.8-2.6,1.7-4,2.5c-1.3,0.8-2.6,1.5-3.9,2.2c-0.4-0.7-0.9-1.3-1.3-2c-10.3-16.9-14.1-35.9-12.3-54.9
		c0.9-10.2,3.5-20.4,7.3-30.6c3.8-10,8.3-19.9,13.9-29.7c8,9.2,14.8,18.8,20.1,29c1.3,2.5,2.5,5.1,3.6,7.7
		C631,605.8,627.9,606.9,624.9,608z M611,680.7C611.2,680.5,611.2,680.5,611,680.7L611,680.7z M656.5,682.9
		c-6.4,0.5-12.9,0.4-19-0.4c-4.4-0.6-10.3-2.1-14-3.6c-0.1,0-0.2-0.1-0.3-0.1c4-3.2,7.6-6.6,10.7-10.2c8.6-10,12.8-21.1,13.7-32
		c0.8-9.8-0.8-19.4-4-28.6c2.8-0.5,5.6-0.7,8.6-0.9c6.3-0.3,12.9,0,19,0.8c25.7,3.4,45.6,16.2,59.4,30.2c3.1,3.2,6,6.5,8.7,9.9
		C718.1,665,688.8,680.5,656.5,682.9z M443.1,495C443.1,494.9,443.2,494.9,443.1,495L443.1,495z M543.9,645.2
		c-8.8-7.5-17.4-15.2-25.8-22.9c-3.9-3.6-7.7-7.1-11.5-10.7c-3.5-3.3-7.2-6.6-10.5-10.1c-15.2-16.2-30.1-32.7-41.4-50.6
		c-5.6-8.9-10.5-18.1-13-27.9c-2.2-8.5-2.8-17.4,0.7-26.3c0.2-0.5,0.4-1,0.6-1.5c0-0.1,0.1-0.2,0.2-0.3c0.1-0.2,0.3-0.3,0.4-0.5
		c0.1-0.1,0.2-0.2,0.3-0.3c0.1-0.1,0.3-0.3,0.4-0.4c0.3-0.3,0.7-0.7,1.1-1c0.7-0.6,1.4-1.2,2.1-1.8c0.3-0.3,0.7-0.5,1.1-0.8
		c0,0,0.1-0.1,0.1-0.1c0.1,0,0.4-0.3,0.5-0.3c0.8-0.5,1.6-0.9,2.4-1.3c0.4-0.2,0.8-0.4,1.2-0.6c0.2-0.1,0.3-0.1,0.5-0.2
		c0.1,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0c0.9-0.3,1.7-0.6,2.6-0.9c0.4-0.1,0.9-0.2,1.3-0.4c0.2-0.1,0.9-0.2,1.1-0.3
		c1.8-0.4,3.7-0.6,5.5-0.8c0.4,0,0.8-0.1,1.1-0.1c0.1,0,0.9,0,1.1,0c1.1,0,2.2,0,3.3,0c2.2,0.1,4.3,0.3,6.4,0.5
		c0.2,0,0.4,0.1,0.6,0.1c0.1,0,0.1,0,0.1,0c0,0,0.1,0,0.2,0c0.5,0.1,1.1,0.2,1.6,0.2c1.2,0.2,2.4,0.4,3.5,0.6
		c10.2,2,18.7,5.1,27.2,8.7c9.5,4,18.4,8.5,26.9,13.3c4.1,2.3,8.1,4.7,12.1,7.1c1.9,1.1,3.7,2.3,5.5,3.5c0.8,0.5,1.7,1.1,2.5,1.6
		c0.4,0.3,0.8,0.5,1.2,0.8c0.1,0,0.1,0.1,0.1,0.1c0,0,0.1,0.1,0.2,0.1c0.2,0.2,0.5,0.3,0.7,0.5c7.8,5.3,15,10.9,22,16.6
		c9.2,7.6,17.9,15.5,25.7,23.9c-8.4,13.7-14.8,27.9-19.2,42c-6.9,21.9-7.1,44.3,0.4,65.1c1.8,4.8,4,9.6,6.7,14.2
		C576.1,671.8,559.6,658.6,543.9,645.2z M824.7,712.7c-22,7.9-45.4,14.3-69.2,17.9c2.9-2.6,5.2-5.6,6.9-8.6
		c5.5-9.8,5.7-20.1,4.3-29.9c-2.1-15.4-8.6-30.4-18.5-43.9c3.2-2.7,6.2-5.4,9.1-8.2c1.4,4.1,3.1,8.2,5.3,12.1
		c5.4,9.3,12.3,18.1,20.4,26.3c12.4,12.5,27.9,23.6,45.4,33C827.2,711.8,826,712.2,824.7,712.7z M1002.4,747.5
		c-28.1-1.3-55.6-4.6-81.7-10.1c-25.8-5.4-50.2-12.9-72.1-22.8c-2.2-1-4.3-2-6.5-3c26.8-10.7,51.9-23.5,75.4-37.4
		c14.1-8.3,27.6-17.1,40.6-26.1c-0.1,2.1,0,4.3,0.1,6.4c0.5,5.1,1.7,10.2,3.2,15.1c2.8,9,7,17.8,13.1,25.9
		c11.3,15.2,28.5,27.9,49.5,37.3c13.4,6,28.1,10.7,43.5,14.4C1045.7,748.4,1023.9,748.6,1002.4,747.5z M1300.1,746.1
		c-26,3.3-52.3,5.7-78.3,6.9c-26.6,1.2-53.3,1.2-79.4-0.5c-12.6-0.8-24.9-2-36.9-3.7c2-0.2,4.1-0.5,6.1-0.7
		c30.7-3.9,61.4-10.1,90.6-18.9c35-10.5,68.2-24.6,96.9-42.3c4.9-3,9.7-6.2,14.4-9.4c2.5,1.8,5,3.5,7.6,5.2
		c23.6,15.4,53.2,27.1,86.6,32.2c12,1.8,24.3,2.9,36.8,2.6c-23,6.4-46.6,11.6-70.2,16.4C1349.6,738.7,1325,742.9,1300.1,746.1z
		 M1587,577.6c5.1,7.1,9.6,14.3,13.5,21.8c3.6,6.9,6.8,14.3,8.9,21.2c2.1,6.9,3.4,14,3.8,21.1c0.1,1.7,0.1,3.5,0.1,5.2
		c0,0.8-0.1,1.6-0.1,2.5c-0.1,1-0.1,1.3-0.2,2.4c-0.7,4.7-2.3,9.5-5.3,14c-5,7.4-13.7,13.3-24.6,16.9c-11.7,3.8-24.7,4.9-37.1,4.6
		c-2.7-0.1-5.4-0.3-8.1-0.5c12.9-7.3,24.7-15.5,34.2-24.8c9.2-9,17.5-19.3,20.5-29.7c4.3-15,1.8-29.9-6-43.2
		c-2.1-3.6-4.6-7-7.3-10.3c2.5-0.4,5-0.9,7.5-1.4C1586.9,577.4,1586.9,577.5,1587,577.6z M1682.7,540.3
		c-19.3,10.7-40.7,18.5-63.7,24.6c-9.1,2.5-18.4,4.6-27.8,6.5c-3.8-5.1-7.8-10.1-12.1-15.1c-4.6-5.4-9.5-10.7-14.5-15.9
		c-3.4-10.3-7.7-20.5-12.5-30.4c-8-16.4-17.6-32.4-28.4-47.9c7.7,2.8,15.4,5.5,23.1,8.3c37.6,13.3,75.8,26.1,114.2,38.5
		c15.5,5,31,9.9,46.6,14.8C1700.2,529.7,1691.8,535.3,1682.7,540.3z"/>
	<path class="st0" d="M1559.9,468.1C1559.9,468.1,1559.9,468.1,1559.9,468.1c-0.1,0.1-0.2,0.2-0.2,0.2
		C1559.7,468.3,1559.8,468.2,1559.9,468.1z"/>
</g>
</svg>
`,w=(e,t,n)=>Math.min(n,Math.max(t,e)),T=(e,t)=>Number.isFinite(Number(e))?Number(e):t,me=e=>String(Math.round(e*1e3)/1e3),E=e=>`${me(e[0])},${me(e[1])}`;function he(e){let t=2166136261;for(let n of String(e))t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,(t>>>0)/4294967296}function D(e,t,n){let r=(.85+n*.3)*(1+(t-4)*.012),i=([e,t])=>{let n=w((Math.abs(t)-3)/3.5,0,1);return[e*(1+(r-1)*n),t]},a=i(e[0].points[0]),o=e.map(e=>{let t=e.points.map(i);return e.type===`C`?`C${E(t[1])} ${E(t[2])} ${E(t[3])}`:`L${E(t[1])}`});return{id:`ornament-${t}`,d:`M${E(a)} ${o.join(` `)} Z`,fill:`#000`}}function O(e,t,n,r,i,a,o,s,c){let l=Math.max(0,r-n),u=Math.max(1,Math.ceil(l/(6.9*o*(.8+s*.4)))+1);for(let s=0;s<u;s++){let d=u===1?(n+r)/2:n+l*s/(u-1),f=he(`${c}:${t}:${Math.floor(s/11)}`),p=he(`${c}:${t}:${s}`),m=w(Math.round(4+(f-.5)*5+(p-.5)*1.2),0,8);e.push({side:t,x:t===`top`||t===`bottom`?d:i,y:t===`left`||t===`right`?d:i,angle:a,scale:o,variant:m})}}function ge(e,t,n,r,i,a){let o=9.05*r,s=[[t-o,n-o],[t+o,n-o],[t+o,n+o],[t-o,n+o]],c={tl:0,tr:1,br:2,bl:3}[e],l=s.map((e,t)=>s[(t+c)%4]);return[{id:`clip-${e}-a`,points:[l[0],l[2],l[3]],x:t,y:n,angle:i,scaleX:r*2.6,scaleY:r,variant:4},{id:`clip-${e}-b`,points:[l[0],l[1],l[2]],x:t,y:n,angle:a,scaleX:r*2.6,scaleY:r,variant:4}]}function _e(e,t={}){let n=w(T(t.width,1920),1,1e4),r=w(T(t.height,1080),1,1e4),i=w(T(t.spacing,.5),0,1),a=w(T(t.bead,.5),0,1),o=w(T(t.inset,.5),0,1),s=String(t.seed??`reference`),c=Math.min(Math.max(.75,Math.min(n/1920,r/1080)),n/120,r/200),l=.82+o*.36,u=35.2*c*l,d=n-u,f=73*c*l,p=r-f,m=Array.from({length:9},(t,n)=>D(e.measured.canonicalMotif.segments,n,a)),h=[];O(h,`top`,u+12.6*c,d-12.6*c,f,0,c,i,s),O(h,`right`,f+12.6*c,p-12.6*c,d,90,c,i,s),O(h,`bottom`,u+12.6*c,d-12.6*c,p,180,c,i,s),O(h,`left`,f+12.6*c,p-12.6*c,u,270,c,i,s);let ee=[...ge(`tl`,u,f,c,0,270),...ge(`tr`,d,f,c,0,90),...ge(`br`,d,p,c,180,90),...ge(`bl`,u,p,c,180,270)],g=.9*c,_=6.7*c,v=[];for(let e of[f,p])for(let t of[-_,_])v.push({x:u+9*c,y:e+t-g/2,width:d-u-18*c,height:g});for(let e of[u,d])for(let t of[-_,_])v.push({x:e+t-g/2,y:f+9*c,width:g,height:p-f-18*c});return{width:n,height:r,layout:n/r<.72?`portrait`:`wide`,definitions:m,motifs:h,corners:ee,rails:v,ground:{x:u,y:f,width:d-u,height:p-f},bounds:{left:u-9.05*c,right:d+9.05*c,top:f-9.05*c,bottom:p+9.05*c},fill:`#000`,stroke:`none`}}var k={source:`references/ornament-06.svg`,sha256:`10634ab280049ce0b099a486743c03741c9a422650d033bfced5d232385dc303`,measured:{viewBox:[0,0,1920,1080],groupCount:810,pathCount:806,commandCounts:{cubic:20956,line:2418,move:806,close:806},subpathCount:806,regularMotifCount:798,clippedCornerPathIndices:[798,799,800,801,802,803,804,805],clippedPathCount:8,clipPathCount:8,definitionPolygonCount:8,clipUseCount:8,clipPolygons:[{id:`SVGID_1_`,points:[[44.3,82],[26.2,64],[26.2,82]],bounds:[26.2,64,44.3,82]},{id:`SVGID_00000054967013552478884070000013298323919734546854_`,points:[[44.3,82],[26.2,64],[44.3,64]],bounds:[26.2,64,44.3,82]},{id:`SVGID_00000043446849066988666440000011207326237219552655_`,points:[[1875.7,82],[1893.8,64],[1875.7,64]],bounds:[1875.7,64,1893.8,82]},{id:`SVGID_00000092414682470373522850000013991840430641449875_`,points:[[1875.7,82],[1893.8,64],[1893.8,82]],bounds:[1875.7,64,1893.8,82]},{id:`SVGID_00000138563648585870226740000009127465272281426315_`,points:[[1875.7,998],[1893.8,1016],[1893.8,998]],bounds:[1875.7,998,1893.8,1016]},{id:`SVGID_00000018936916681127560920000012286329733812990655_`,points:[[1875.7,998],[1893.8,1016],[1875.7,1016]],bounds:[1875.7,998,1893.8,1016]},{id:`SVGID_00000017506324212625271570000005540633756322567574_`,points:[[44.3,998],[26.2,1016],[44.3,1016]],bounds:[26.2,998,44.3,1016]},{id:`SVGID_00000116944114807764353040000016535478350731342250_`,points:[[44.3,998],[26.2,1016],[26.2,998]],bounds:[26.2,998,44.3,1016]}],unusedClipCssClasses:[`st1`,`st2`,`st3`,`st4`,`st5`,`st6`,`st7`,`st8`],templateFamilies:[{count:100,representativePath:137,segmentCount:29},{count:100,representativePath:536,segmentCount:29},{count:98,representativePath:532,segmentCount:29},{count:97,representativePath:133,segmentCount:29},{count:68,representativePath:136,segmentCount:29},{count:68,representativePath:535,segmentCount:29},{count:51,representativePath:3,segmentCount:29},{count:51,representativePath:402,segmentCount:29},{count:48,representativePath:0,segmentCount:29},{count:48,representativePath:399,segmentCount:29},{count:34,representativePath:1,segmentCount:29},{count:34,representativePath:400,segmentCount:29},{count:1,representativePath:140,segmentCount:29},{count:1,representativePath:798,segmentCount:29},{count:1,representativePath:799,segmentCount:29},{count:1,representativePath:800,segmentCount:29},{count:1,representativePath:801,segmentCount:29},{count:1,representativePath:802,segmentCount:29},{count:1,representativePath:803,segmentCount:29},{count:1,representativePath:804,segmentCount:29},{count:1,representativePath:805,segmentCount:29}],sides:{top:{count:266,bounds:[44.362,63.95,1875.838,81.987],widthQuantiles:{0:6.826,"0.25":6.875,"0.5":6.875,"0.75":6.876,1:6.876},heightQuantiles:{0:18.037,"0.25":18.037,"0.5":18.037,"0.75":18.037,1:18.037},centerPitchQuantiles:{0:6.799,"0.25":6.899,"0.5":6.9,"0.75":6.9,1:6.925}},right:{count:133,bounds:[1875.813,82.162,1893.85,998.038],widthQuantiles:{0:18.037,"0.25":18.037,"0.5":18.037,"0.75":18.037,1:18.037},heightQuantiles:{0:6.874,"0.25":6.874,"0.5":6.875,"0.75":6.875,1:6.876},centerPitchQuantiles:{0:6.799,"0.25":6.899,"0.5":6.9,"0.75":6.9,1:6.901}},bottom:{count:266,bounds:[44.163,998.013,1875.637,1016.05],widthQuantiles:{0:6.874,"0.25":6.875,"0.5":6.875,"0.75":6.876,1:6.876},heightQuantiles:{0:18.037,"0.25":18.037,"0.5":18.037,"0.75":18.037,1:18.037},centerPitchQuantiles:{0:6.799,"0.25":6.899,"0.5":6.9,"0.75":6.9,1:6.901}},left:{count:133,bounds:[26.15,81.962,44.187,997.838],widthQuantiles:{0:18.037,"0.25":18.037,"0.5":18.037,"0.75":18.037,1:18.037},heightQuantiles:{0:6.874,"0.25":6.874,"0.5":6.875,"0.75":6.875,1:6.876},centerPitchQuantiles:{0:6.799,"0.25":6.899,"0.5":6.9,"0.75":6.9,1:6.901}}},sampledBounds:[26.15,63.95,1893.85,1016.05],cubicChordQuantiles:{0:.361,"0.25":1.5,"0.5":1.603,"0.75":2.202,1:6.3},cubicHandleQuantiles:{0:.1,"0.25":.5,"0.5":.64,"0.75":.922,1:2.915},cubicChordDeviationQuantiles:{0:0,"0.25":.22,"0.5":.302,"0.75":.342,1:.898},declaredTransforms:0,whiteGroundRectangle:{x:35.2,y:73,width:1849.5,height:934},renderStyle:{ground:`white rectangle via .st0`,motifs:`black fill and no stroke (SVG defaults)`,order:`ground rectangle, regular motifs, eight clipped corner paths`},centralEmptyRegion:{box:[45,83,1875,997],sampledPointCount:0},canonicalMotif:{sourcePathIndex:133,center:[47.7995,72.9685],bounds:[44.362,63.95,51.237,81.987],segments:[{type:`C`,points:[[.901,6.331],[.001,6.731],[1.7,7.631],[.901,8.631]]},{type:`C`,points:[[.901,8.631],[.501,9.131],[-.2,9.131],[-.599,8.731]]},{type:`C`,points:[[-.599,8.731],[-1.099,8.331],[-1.2,7.631],[-.7,7.131]]},{type:`C`,points:[[-.7,7.131],[-.599,7.031],[-.599,6.631],[-.7,6.431]]},{type:`C`,points:[[-.7,6.431],[-1.3,5.731],[-1.9,7.331],[-2.999,6.531]]},{type:`C`,points:[[-2.999,6.531],[-3.399,6.231],[-3.499,5.531],[-3.2,5.031]]},{type:`C`,points:[[-3.2,5.031],[-2.8,4.531],[-2.2,4.431],[-1.599,4.831]]},{type:`C`,points:[[-1.599,4.831],[-1.399,5.031],[-.999,5.131],[-.8,4.931]]},{type:`C`,points:[[-.8,4.931],[-.099,4.431],[-1.099,4.031],[-1.099,2.831]]},{type:`L`,points:[[-1.099,2.831],[-1.099,-3.969]]},{type:`L`,points:[[-1.099,-3.969],[-.8,-4.769]]},{type:`C`,points:[[-.8,-4.769],[-.8,-4.869],[-.9,-5.069],[-1,-5.069]]},{type:`C`,points:[[-1,-5.069],[-1.5,-5.169],[-2.3,-4.069],[-3.1,-4.869]]},{type:`C`,points:[[-3.1,-4.869],[-3.5,-5.269],[-3.6,-5.869],[-3.1,-6.369]]},{type:`C`,points:[[-3.1,-6.369],[-2.1,-7.369],[-1.4,-5.969],[-.8,-6.369]]},{type:`C`,points:[[-.8,-6.369],[-.2,-6.869],[-1.7,-7.669],[-.8,-8.669]]},{type:`C`,points:[[-.8,-8.669],[-.4,-9.069],[.2,-9.169],[.7,-8.769]]},{type:`C`,points:[[.7,-8.769],[1.1,-8.469],[1.3,-7.769],[.8,-7.269]]},{type:`C`,points:[[.8,-7.269],[.6,-7.069],[.5,-6.669],[.7,-6.469]]},{type:`C`,points:[[.7,-6.469],[1.2,-5.869],[2.1,-7.569],[3.1,-6.469]]},{type:`C`,points:[[3.1,-6.469],[3.5,-6.069],[3.5,-5.469],[3,-4.969]]},{type:`C`,points:[[3,-4.969],[2,-3.969],[1,-5.869],[.7,-4.769]]},{type:`C`,points:[[.7,-4.769],[1,-4.469],[1.2,-4.069],[1.2,-3.669]]},{type:`L`,points:[[1.2,-3.669],[1.1,3.031]]},{type:`C`,points:[[1.1,3.031],[1.1,4.031],[.3,4.331],[.8,4.831]]},{type:`C`,points:[[.8,4.831],[1.4,5.331],[2.1,3.931],[3,4.731]]},{type:`C`,points:[[3,4.731],[3.5,5.132],[3.6,5.831],[3.2,6.231]]},{type:`C`,points:[[3.2,6.231],[2.8,6.731],[2.1,6.831],[1.6,6.331]]},{type:`C`,points:[[1.6,6.331],[1.401,6.331],[1,6.331],[.901,6.331]]}]}},inferredRules:{status:`Hypotheses from one Illustrator export, not a proven authoring sequence`,motif:`One 29-span rosette-ended bar is repeated by translation and quarter-turns; near-equal control shapes differ mainly through export rounding`,layout:`Four tightly pitched runs form a linked rail around a large blank field; group count does not equal distinct motif count`,corners:`Eight triangular clipped copies, two per corner, resolve the diagonal meeting of perpendicular bars`,variation:`Small correlated changes to pitch and bead width can preserve the linked rhythm without distributing motifs independently`}},A=(e,t,n)=>Math.min(n,Math.max(t,e)),j=(e,t)=>Number.isFinite(Number(e))?Number(e):t,M=e=>String(Math.round(e*1e3)/1e3),N=e=>`${M(e[0])},${M(e[1])}`;function ve(e){let t=2166136261;for(let n of String(e))t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,(t>>>0)/4294967296}function ye(e,t,n,r){let i=(t-3)*.018,a=(.82+n*.36)*(1+i),o=(.72+r*.56)*(1+i*.4),s=([e,t])=>[e*a,t+e*i*.018],c=s(e[0].points[0]),l=[];for(let t of e){let e=t.points.map(s);if(t.type===`L`)l.push(`L${N(e[1])}`);else{let[t,n,r,i]=e,a=[t[0]+(i[0]-t[0])/3,t[1]+(i[1]-t[1])/3],s=[t[0]+2*(i[0]-t[0])/3,t[1]+2*(i[1]-t[1])/3],c=a.map((e,t)=>e+(n[t]-e)*o),u=s.map((e,t)=>e+(r[t]-e)*o);l.push(`C${N(c)} ${N(u)} ${N(i)}`)}}return{id:`mark-${t}`,d:`M${N(c)} ${l.join(` `)} Z`,fill:`#000`}}function be(e,t,n,r,i,a,o,s,c){let l=Math.max(0,r-n),u=Math.max(1,Math.round(l/(19.3*o*(.78+s*.44)))+1);for(let s=0;s<u;s++){let d=u===1?(n+r)/2:n+l*s/(u-1),f=ve(`${c}:${t}:${Math.floor(s/7)}`),p=ve(`${c}:${t}:${s}`),m=A(Math.round(3+(f-.5)*4.2+(p-.5)*1.2),0,6);e.push({side:t,x:t===`top`||t===`bottom`?d:i,y:t===`left`||t===`right`?d:i,angle:a,scale:o,variant:m})}}function xe(e,t={}){let n=A(j(t.width,1920),1,1e4),r=A(j(t.height,1080),1,1e4),i=A(j(t.spacing,.5),0,1),a=A(j(t.length,.5),0,1),o=A(j(t.curvature,.5),0,1),s=String(t.seed??`reference`),c=Math.min(Math.max(.45,Math.min(n/1920,r/1080)),n/80,r/80),l=Array.from({length:7},(t,n)=>ye(e.measured.canonicalMotif.segments,n,a,o)),u=[],d=(e,t,a,o,l)=>be(u,e,A(t*c,0,e===`top`||e===`bottom`?n:r),A(a,0,e===`top`||e===`bottom`?n:r),o,l,c,i,s);d(`top`,31.5,n-37.5*c,10.1*c,180),d(`bottom`,28.5,n-21.5*c,r-10.2*c,0),d(`left`,27.6,r-30.7*c,9.2*c,90),d(`right`,40.4,r-37.3*c,n-9.3*c,270);let f=[{x:9.2*c,y:10.1*c,angle:0},{x:n-9.3*c,y:10.1*c,angle:90},{x:n-9.3*c,y:r-10.2*c,angle:180},{x:9.2*c,y:r-10.2*c,angle:270}].map(e=>({...e,scale:c,d:`M-1,13 L-1,3 C-1,0 0,-1 3,-1 L13,-1 L13,1 L3,1 C1,1 1,2 1,3 L1,13 Z`,fill:`#000`}));return{width:n,height:r,layout:n/r<.72?`portrait`:`wide`,definitions:l,marks:u,corners:f,fill:`#000`,stroke:`none`}}var Se={source:`references/lineframe-05.svg`,sha256:`f896f4038106ad50ff2a29f1749326fb4170d5d82c0b2c6ddf62bd96afc3a40b`,measured:{viewBox:[0,0,1920,1080],groupCount:310,pathCount:307,commandCounts:{cubic:1250,line:630,move:307,close:307},subpathCount:307,regularSixSpanPathCount:302,cornerOrJoinPathIndices:[98,153,251,252,306],templateFamilies:[{count:98,representativePath:0,segmentCount:6},{count:83,representativePath:158,segmentCount:6},{count:53,representativePath:253,segmentCount:6},{count:45,representativePath:99,segmentCount:6},{count:11,representativePath:154,segmentCount:6},{count:9,representativePath:105,segmentCount:6},{count:3,representativePath:155,segmentCount:6},{count:1,representativePath:98,segmentCount:14},{count:1,representativePath:153,segmentCount:16},{count:1,representativePath:251,segmentCount:15},{count:1,representativePath:252,segmentCount:14},{count:1,representativePath:306,segmentCount:9}],sides:{top:{count:97,bounds:[21.888,8.305,1891.592,11.925],widthQuantiles:{0:19.204,"0.25":19.204,"0.5":19.204,"0.75":19.205,1:19.304},heightQuantiles:{0:3.52,"0.25":3.52,"0.5":3.52,"0.75":3.52,1:3.62},centerPitchQuantiles:{0:19.199,"0.25":19.25,"0.5":19.3,"0.75":19.3,1:19.301}},right:{count:53,bounds:[1908.975,30.788,1912.495,1052.292],widthQuantiles:{0:3.52,"0.25":3.52,"0.5":3.52,"0.75":3.52,1:3.52},heightQuantiles:{0:19.204,"0.25":19.204,"0.5":19.204,"0.75":19.205,1:19.205},centerPitchQuantiles:{0:19.199,"0.25":19.299,"0.5":19.3,"0.75":19.3,1:19.301}},bottom:{count:98,bounds:[18.808,1068.075,1907.812,1071.595],widthQuantiles:{0:19.204,"0.25":19.204,"0.5":19.204,"0.75":19.205,1:19.205},heightQuantiles:{0:3.52,"0.25":3.52,"0.5":3.52,"0.75":3.52,1:3.52},centerPitchQuantiles:{0:19.199,"0.25":19.299,"0.5":19.3,"0.75":19.3,1:19.301}},left:{count:54,bounds:[7.405,18.008,11.025,1058.912],widthQuantiles:{0:3.52,"0.25":3.52,"0.5":3.52,"0.75":3.52,1:3.62},heightQuantiles:{0:19.204,"0.25":19.204,"0.5":19.204,"0.75":19.205,1:19.205},centerPitchQuantiles:{0:19.199,"0.25":19.299,"0.5":19.3,"0.75":19.3,1:19.301}}},sampledBounds:[7.405,8.305,1912.595,1071.595],cubicChordQuantiles:{0:.2,"0.25":1.14,"0.5":1.414,"0.75":3.805,1:6.76},cubicHandleQuantiles:{0:0,"0.25":.854,"0.5":1.077,"0.75":1.414,1:2.335},cubicChordDeviationQuantiles:{0:0,"0.25":.199,"0.5":.232,"0.75":.636,1:.704},declaredTransforms:0,renderStyle:{fill:`black (SVG default)`,stroke:`none (SVG default)`},centralEmptyRegion:{box:[50,50,1870,1030],sampledPointCount:0},canonicalMotif:{sourcePathIndex:0,center:[1898.21,1069.835],bounds:[1888.608,1068.075,1907.812,1071.595],segments:[{type:`C`,points:[[-8.21,-.435],[-9.71,-.635],[-10.01,-1.135],[-9.21,-1.435]]},{type:`C`,points:[[-9.21,-1.435],[-8.21,-1.835],[-6.41,-1.835],[-5.01,-1.635]]},{type:`L`,points:[[-5.01,-1.635],[8.39,.565]]},{type:`C`,points:[[8.39,.565],[9.79,.765],[9.99,1.165],[9.09,1.465]]},{type:`C`,points:[[9.09,1.465],[8.29,1.765],[6.69,1.865],[5.29,1.665]]},{type:`L`,points:[[5.29,1.665],[-8.21,-.435]]}]}},inferredRules:{status:`Hypotheses from one Illustrator export, not a proven authoring sequence`,motif:`A short tapered slanted capsule is reused by translation and quarter-turns; six exceptional paths resolve the corners`,layout:`Four near-periodic edge runs preserve a vast empty center; the 310 groups do not imply 310 distinct designs`,variation:`Correlated changes to cadence, length and bend can vary the border without scattering marks into the center`}};function Ce(e){return[[`tl`,0,4,!1,!1],[`tl`,1,5,!1,!1],[`tr`,0,7,!0,!1],[`tr`,1,6,!0,!1],[`bl`,2,5,!1,!0],[`bl`,3,4,!1,!0],[`br`,2,6,!0,!0],[`br`,3,7,!0,!0]].map(([t,n,r,i,a])=>{let o=e.rails[n],s=e.rails[r],c=i?o.x+o.width:o.x,l=o.y+o.height/2,u=s.x+s.width/2,d=a?s.y+s.height:s.y;return{corner:t,width:o.height,points:[[c,l],[u,l],[u,d]]}})}function we(e){let t=1779033703^e.length;for(let n=0;n<e.length;n+=1)t=Math.imul(t^e.charCodeAt(n),3432918353),t=t<<13|t>>>19;return()=>(t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^=t>>>16)>>>0)}function Te(e){return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ee(){return new URLSearchParams(window.location.search).get(`seed`)}function De(e){if(e)return e;let t=new Uint32Array(2);return window.crypto?.getRandomValues?.(t),`${Date.now()}-${t[0]??Math.random()}-${t[1]??``}`}function Oe(e){let t=Te(we(String(e))());return{value:t,range(e,n){return e+t()*(n-e)},int(e,t){return Math.floor(this.range(e,t+1))},chance(e){return t()<e},pick(e){return e[Math.floor(t()*e.length)]}}}var ke=`http://www.w3.org/2000/svg`,Ae=null,je=null,P=(e,t={})=>{let n=document.createElementNS(ke,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n};function Me(e,t,n,r=null){e.width=Math.round(t.width*n),e.height=Math.round(t.height*n);let i=e.getContext(`2d`);i.setTransform(n,0,0,n,0,0);for(let e of t.cells)(r===null||e.motif===r)&&(i.fillStyle=e.color,i.fillRect(e.x,e.y,t.moduleWidth+1/n,t.moduleHeight+1/n))}function Ne(){Ae?.cancel(),Ae=null,je=null}function Pe(e,t){if(Ae&&je===t)return;Ne(),je=t;let n=Oe(`${t}:outline-motion`),r=()=>{let t=Ae,i=e.animate([{transform:`translateY(60px)`,offset:0,easing:`ease-in-out`},{transform:`translateY(85px)`,offset:.25,easing:`ease-in-out`},{transform:`translateY(35px)`,offset:.75,easing:`ease-in-out`},{transform:`translateY(60px)`,offset:1}],{duration:n.range(6e3,1e4),fill:`forwards`});Ae=i,t?.cancel(),i.onfinish=()=>{Ae===i&&r()}};r()}function Fe(e,t,n,r){let i=re({width:n,height:r,seed:`${t}:frame`}),a=e.querySelector(`.gen-frame`);a.setAttribute(`viewBox`,`0 0 ${n} ${r}`),a.replaceChildren(...i.paths.map(e=>P(`path`,{d:e.d,fill:`none`,stroke:`#222`,"stroke-width":e.strokeWidth,"vector-effect":`non-scaling-stroke`})),...i.rectangles.map(e=>P(`rect`,{...e,fill:`none`,stroke:`#222`,"stroke-width":e.strokeWidth,"vector-effect":`non-scaling-stroke`})));let o=Math.min(devicePixelRatio||1,1.5);Me(e.querySelector(`.gen-noise`),de(fe,{width:n,height:r,seed:`${t}:noise`,density:.18,moduleScale:1}),o);let s=Oe(`${t}:noise-motion`),c=[.95,.82,1];e.querySelectorAll(`.gen-noise-dense`).forEach((e,i)=>{Me(e,de(fe,{width:n,height:r,seed:`${t}:noise`,density:c[i],moduleScale:1}),o,i);let a=s.range(10,18);e.style.animationDuration=`${a}s`,e.style.animationDelay=`-${s.range(0,a)}s`});let l=e.querySelector(`.gen-outline`);l.firstElementChild||(l.innerHTML=pe,l.querySelector(`svg`).setAttribute(`preserveAspectRatio`,`none`)),Pe(l,t);let u=xe(Se,{width:n,height:r,seed:`${t}:lineframe`}),d=e.querySelector(`.gen-lineframe`);d.setAttribute(`viewBox`,`0 0 ${n} ${r}`);let f=P(`defs`);u.definitions.forEach(e=>f.append(P(`path`,{id:e.id,d:e.d}))),d.replaceChildren(f,...u.marks.map(e=>P(`use`,{href:`#mark-${e.variant}`,transform:`translate(${e.x} ${e.y}) rotate(${e.angle}) scale(${e.scale})`,fill:`#000`})),...u.corners.map(e=>P(`path`,{d:e.d,transform:`translate(${e.x} ${e.y}) rotate(${e.angle}) scale(${e.scale})`,fill:`#000`})))}function Ie(e,t,n,r){let i=_e(k,{width:n,height:r,seed:t});e.setAttribute(`viewBox`,`0 0 ${n} ${r}`);let a=P(`defs`);i.definitions.forEach(e=>a.append(P(`path`,{id:e.id,d:e.d}))),i.corners.forEach(e=>{let t=P(`clipPath`,{id:e.id});t.append(P(`polygon`,{points:e.points.map(e=>e.join(`,`)).join(` `)})),a.append(t)}),e.replaceChildren(a,...i.rails.map(e=>P(`rect`,{...e,fill:`#000`})),...Ce(i).map(e=>P(`path`,{class:`corner-bridge`,d:`M ${e.points.map(e=>e.join(` `)).join(` L `)}`,fill:`none`,stroke:`#000`,"stroke-width":e.width,"stroke-linejoin":`round`,"stroke-linecap":`butt`})),...i.motifs.map(e=>P(`use`,{href:`#ornament-${e.variant}`,transform:`translate(${e.x} ${e.y}) rotate(${e.angle}) scale(${e.scale})`})),...i.corners.map(e=>P(`use`,{href:`#ornament-${e.variant}`,transform:`translate(${e.x} ${e.y}) rotate(${e.angle}) scale(${e.scaleX} ${e.scaleY})`,"clip-path":`url(#${e.id})`})))}var F=1280,I=Object.freeze({x:0,y:0,z:73}),Le=[0,.16,.43,.76,1],Re=[0,.24,.61,1],ze=.43,Be=.85,Ve=1.3,He=.75,Ue=3,We=[.25,.5,.72],L=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),R=(e,t,n)=>e+(t-e)*n,z=(e,t,n,r)=>R(e,t,1-Math.exp(-n/r));function Ge(e){let t=e.reduce((e,t)=>e+t,0),n=0;return[0,...e.map(e=>(n+=e)/t)]}var Ke=class{constructor(e){this.last=e,this.dt=.001,this.x=0,this.y=0,this.vx=0,this.vy=0,this.energy=0,this.phase=0,this.anchorHold=0,this.anchors=[],this.z=I.z,this.regions=Array.from({length:12},(e,t)=>({id:t,energy:0,anchor:0,local:0,levels:[0,0,0],active:[!1,!1,!1]})),this.echoes=Array.from({length:Ue},()=>({amount:0,active:!1,patchId:null}))}update(e,t=I){let n=this.dt=L((e-this.last)/1e3,.001,.05);this.last=e,this.z=t.z;let r=this.x,i=this.y;this.x=z(r,t.x,n,.085),this.y=z(i,t.y,n,.085);let a=z(this.vx,(this.x-r)/n,n,.075),o=z(this.vy,(this.y-i)/n,n,.075),s=Math.hypot(a,o),c=Math.hypot(a-this.vx,o-this.vy)/n,l=a*this.vx+o*this.vy<0&&s>.18;this.vx=a,this.vy=o;let u=L((s-.08)*.62+Math.min(c*.008,.22)+(l?.15:0));this.energy=L(this.energy*Math.exp(-n/Ve)+u*n*2.4),this.phase+=n*u*.74,this.anchorHold-=n,this.anchorHold<=0&&(this.anchorHold=.65,this.anchors=this.regions.map(e=>({id:e.id,score:((e.id%4+.5)/4-.5)*this.x+((Math.floor(e.id/4)+.5)/3-.5)*this.y+.42*Math.sin(e.id*1.83+this.phase)-.22*e.energy+.12*e.anchor})).sort((e,t)=>t.score-e.score).slice(0,Math.round(this.regions.length*ze)).map(e=>e.id));for(let e of this.regions){e.anchor=z(e.anchor,+!!this.anchors.includes(e.id),n,.28+.195);let t=.55+.45*Math.sin(e.id*2.17+a*1.6+o*1.3+this.phase*.7),r=Ve*(.8+.35*Math.sin(e.id+1));e.energy=L(e.energy*Math.exp(-n/r)+u*n*2.8*t*(1-.5*e.anchor)),e.local=L((.45*this.energy+.75*e.energy)*(1-e.anchor*Be)),We.forEach((t,r)=>{let i=e.local>t-(e.active[r]?.1:0);e.active[r]=i,e.levels[r]=z(e.levels[r],+!!i,n,i?.13:.36)})}}drawPatches(){let e=this.buildPatches(),t=e.filter(({region:e})=>e.anchor<.45&&e.local>.3).sort((e,t)=>t.region.local-e.region.local),n=[];this.echoes.forEach((r,i)=>{let a=.46+i*.105;if(r.active=this.energy>a-(r.active?.12:0),r.active&&r.patchId===null&&t.length&&(r.patchId=t[i*7%t.length].id),r.amount=z(r.amount,r.active&&r.patchId!==null?1:0,this.dt,r.active?.11:.28),r.amount<.015){r.patchId=null;return}let o=e[r.patchId];if(!o)return;let s=r.amount*He*(1-o.region.anchor*Be);if(s<.02)return;let c=L(o.w*R(1,[.2,2.5,.65][i],s),5,F*.7),l=L(o.h*R(1,[2.1,.4,1.65][i],s),5,720*.7),u=L(o.x+(i+1)*F*.065*s*(i%2?-1:1),0,F-c),d=L(o.y+(i+1)*720*.075*s*(i%2?1:-1),0,720-l);n.push({...o,x:u,y:d,w:c,h:l})}),e.push(...n);for(let t of e)t.w+=.25,t.h+=.25;return e}buildPatches(){let e=.55+this.z/100*.75,t=Ge(Le.slice(0,-1).map((t,n)=>{let r=(this.regions[n].anchor+this.regions[n+4].anchor+this.regions[n+8].anchor)/3;return(Le[n+1]-t)*Math.exp(this.x*e*1.55*(1-Be*r)*Math.cos(n*1.6+.3))})),n=Ge(Re.slice(0,-1).map((t,n)=>{let r=this.regions.slice(n*4,n*4+4).reduce((e,t)=>e+t.anchor,0)/4;return(Re[n+1]-t)*Math.exp(this.y*e*1.55*(1-Be*r)*Math.cos(n*2+.4))})),r=[];for(let e of this.regions){let i=e.id%4,a=Math.floor(e.id/4),o=.18+.48*Math.abs(Math.sin(e.id*2.7+1)),s=o+(1-o)*.57,c=.2+.56*Math.abs(Math.cos(e.id*3.2)),l=[0,o,s,1],u=[0,c,1],d=t=>t+e.local*Math.cos(e.id*2.3)*(.35+this.x*.55)*.29*Math.sin(Math.PI*t),f=t=>t+e.local*Math.sin(e.id*1.6)*(.35+this.y*.55)*.29*Math.sin(Math.PI*t),p=R(o,d(o),e.levels[0]),m=[0,p,L(R(s,d(s),e.levels[2]),p+.005,.995),1],h=[0,R(c,f(c),e.levels[1]),1];for(let o=0;o<2;o+=1)for(let s=0;s<3;s+=1)r.push({id:r.length,region:e,sx:F*R(Le[i],Le[i+1],l[s]),sy:720*R(Re[a],Re[a+1],u[o]),sw:F*(Le[i+1]-Le[i])*(l[s+1]-l[s]),sh:720*(Re[a+1]-Re[a])*(u[o+1]-u[o]),x:F*R(t[i],t[i+1],m[s]),y:720*R(n[a],n[a+1],h[o]),w:F*(t[i+1]-t[i])*(m[s+1]-m[s]),h:720*(n[a+1]-n[a])*(h[o+1]-h[o])})}return r}},qe=`#version 300 es
layout(location = 0) in vec4 aDest;
layout(location = 1) in vec4 aSource;
out vec2 vSource;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 dest = aDest.xy + corner * aDest.zw;
  vec2 source = aSource.xy + corner * aSource.zw;
  gl_Position = vec4(dest.x * 2.0 - 1.0, 1.0 - dest.y * 2.0, 0.0, 1.0);
  // Study 009 rectangles start at the top. Framebuffer textures start at the bottom.
  vSource = vec2(source.x, 1.0 - source.y);
}
`,Je=`#version 300 es
precision highp float;
uniform sampler2D uComposition;
in vec2 vSource;
out vec4 outColor;

void main() {
  outColor = texture(uComposition, vSource);
}
`,Ye=8,Xe=class{constructor(e,t){if(this.gl=e,this.program=t,this.sampler=e.getUniformLocation(t,`uComposition`),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.framebuffer=e.createFramebuffer(),this.texture=null,this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),this.instances=new Float32Array(600),this.width=0,this.height=0,this.ready=!1,!this.framebuffer||!this.vao||!this.buffer)throw this.dispose(),Error(`Could not allocate the supermesh pass.`);e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.buffer);for(let t=0;t<2;t+=1)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,Ye*Float32Array.BYTES_PER_ELEMENT,t*4*Float32Array.BYTES_PER_ELEMENT),e.vertexAttribDivisor(t,1);e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}bindTarget(e,t){if(e>this.maxTextureSize||t>this.maxTextureSize)return!1;let n=this.gl;return n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,n.deleteTexture(this.texture),this.texture=n.createTexture(),this.texture&&(n.bindTexture(n.TEXTURE_2D,this.texture),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR)),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),this.ready=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),this.ready||n.bindFramebuffer(n.FRAMEBUFFER,null),this.ready}draw(e){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(21/255,21/255,21/255,1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.uniform1i(this.sampler,0);let n=e.length*Ye;n>this.instances.length&&(this.instances=new Float32Array(n));for(let t=0;t<e.length;t+=1){let{x:n,y:r,w:i,h:a,sx:o,sy:s,sw:c,sh:l}=e[t],u=t*Ye;this.instances[u]=n/F,this.instances[u+1]=r/720,this.instances[u+2]=i/F,this.instances[u+3]=a/720,this.instances[u+4]=o/F,this.instances[u+5]=s/720,this.instances[u+6]=c/F,this.instances[u+7]=l/720}t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.bufferData(t.ARRAY_BUFFER,this.instances.subarray(0,n),t.STREAM_DRAW),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,e.length),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}dispose(){let e=this.gl;e.deleteFramebuffer(this.framebuffer),e.deleteTexture(this.texture),e.deleteVertexArray(this.vao),e.deleteBuffer(this.buffer),e.deleteProgram(this.program)}},Ze=`#version 300 es
in vec2 aPosition;

uniform vec2 uResolution;
uniform vec4 uDest;
uniform vec2 uDrift;

out vec2 vCellUv;

void main() {
  vec2 pixel = uDest.xy + uDrift + aPosition * uDest.zw;
  vec2 clip = vec2((pixel.x / uResolution.x) * 2.0 - 1.0, 1.0 - (pixel.y / uResolution.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vCellUv = aPosition;
}
`,Qe=`#version 300 es
precision highp float;

uniform sampler2D uVideo;
uniform vec4 uSource;
uniform float uBlurTexelRadius;
uniform float uRotation;
uniform float uInvert;
uniform float uExposure;

in vec2 vCellUv;
out vec4 outColor;

void main() {
  vec2 cellUv = mix(vCellUv, vec2(1.0) - vCellUv, uRotation);
  vec2 baseUv = uSource.xy + cellUv * uSource.zw;
  vec2 minUv = uSource.xy;
  vec2 maxUv = uSource.xy + uSource.zw;

  if (uBlurTexelRadius <= 0.00001) {
    vec3 raw = texture(uVideo, clamp(baseUv, minUv, maxUv)).rgb;
    float luminance = dot(raw, vec3(0.2126, 0.7152, 0.0722));
    outColor = vec4(mix(mix(raw, vec3(1.0 - luminance), uInvert), vec3(1.0), uExposure), 1.0);
    return;
  }

  vec4 color = vec4(0.0);
  float weightTotal = 0.0;

  for (int i = -12; i <= 12; i += 1) {
    float position = float(i) / 12.0;
    float weight = 1.0 - abs(position) * 0.58;
    vec2 uv = vec2(clamp(baseUv.x + position * uBlurTexelRadius, minUv.x, maxUv.x), baseUv.y);
    color += texture(uVideo, uv) * weight;
    weightTotal += weight;
  }

  vec3 raw = (color / weightTotal).rgb;
  float luminance = dot(raw, vec3(0.2126, 0.7152, 0.0722));
  outColor = vec4(mix(mix(raw, vec3(1.0 - luminance), uInvert), vec3(1.0), uExposure), 1.0);
}
`,$e=class{constructor(e){if(this.canvas=e,this.gl=e.getContext(`webgl2`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error(`WebGL2 no esta disponible.`);this.program=this.createProgram(Ze,Qe),this.locations={position:this.gl.getAttribLocation(this.program,`aPosition`),resolution:this.gl.getUniformLocation(this.program,`uResolution`),dest:this.gl.getUniformLocation(this.program,`uDest`),drift:this.gl.getUniformLocation(this.program,`uDrift`),source:this.gl.getUniformLocation(this.program,`uSource`),blurTexelRadius:this.gl.getUniformLocation(this.program,`uBlurTexelRadius`),rotation:this.gl.getUniformLocation(this.program,`uRotation`),invert:this.gl.getUniformLocation(this.program,`uInvert`),exposure:this.gl.getUniformLocation(this.program,`uExposure`),video:this.gl.getUniformLocation(this.program,`uVideo`)},this.texture=this.createTexture(),this.hasFrame=!1,this.supermesh=null,this.supermeshFailed=!1,this.createQuad(),this.gl.useProgram(this.program),this.gl.uniform1i(this.locations.video,0),this.gl.disable(this.gl.BLEND),this.gl.disable(this.gl.DEPTH_TEST)}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.round(window.innerWidth*e)),n=Math.max(1,Math.round(window.innerHeight*e));return(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=t,this.canvas.height=n,this.canvas.style.width=`100vw`,this.canvas.style.height=`100vh`),{width:t,height:n}}render(e,t,n={},r=null){let i=this.gl,a=this.canvas.width,o=this.canvas.height,s=e&&r?.length&&this.bindSupermeshTarget(a,o);if(i.viewport(0,0,a,o),i.clearColor(1,1,1,1),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(this.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texture),e&&(i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),this.hasFrame=!0),this.hasFrame){i.uniform2f(this.locations.resolution,a,o),i.uniform1f(this.locations.invert,Math.max(0,Math.min(1,n.invert??0))),i.uniform1f(this.locations.exposure,Math.max(0,Math.min(1,n.exposure??0)));for(let e=0;e<t.length;e+=1){let r=n.driftTime,i=r===void 0?{x:0,y:0}:{x:Math.sin(r*17e-5+e*1.91)*1.8,y:Math.cos(r*12e-5+e*1.37)*1.4};this.drawCell(t[e],i)}s&&this.supermesh.draw(r)}}bindSupermeshTarget(e,t){if(this.supermeshFailed)return!1;try{if(!this.supermesh){let e=this.createProgram(qe,Je);this.supermesh=new Xe(this.gl,e)}return this.supermesh.bindTarget(e,t)}catch{return this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.releaseSupermesh(),this.supermeshFailed=!0,!1}}releaseSupermesh(){this.supermesh?.dispose(),this.supermesh=null,this.supermeshFailed=!1}drawCell(e,t={x:0,y:0}){let n=this.gl,{dest:r,source:i,blurPx:a,rotation:o}=e,s=a>0?a*i.width/Math.max(1,r.width):0;n.uniform4f(this.locations.dest,r.x,r.y,r.width,r.height),n.uniform2f(this.locations.drift,t.x,t.y),n.uniform4f(this.locations.source,i.x,i.y,i.width,i.height),n.uniform1f(this.locations.blurTexelRadius,s),n.uniform1f(this.locations.rotation,+(o===180)),n.drawArrays(n.TRIANGLE_STRIP,0,4)}dispose(){this.releaseSupermesh();let e=this.gl;e.deleteTexture(this.texture),e.deleteProgram(this.program),e.deleteBuffer(this.buffer),this.hasFrame=!1}createTexture(){let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),t}createQuad(){let e=this.gl;this.buffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(this.locations.position),e.vertexAttribPointer(this.locations.position,2,e.FLOAT,!1,0,0)}createProgram(e,t){let n=this.gl,r=this.compileShader(n.VERTEX_SHADER,e),i=this.compileShader(n.FRAGMENT_SHADER,t),a=n.createProgram();if(n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS))throw Error(n.getProgramInfoLog(a)||`No se pudo enlazar WebGL.`);return n.deleteShader(r),n.deleteShader(i),a}compileShader(e,t){let n=this.gl,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)||`No se pudo compilar WebGL.`);return r}},et={camera_idle:new Set([`camera_permission`]),camera_permission:new Set([`camera_running`,`camera_error`,`camera_idle`]),camera_running:new Set([`camera_finalizing`,`camera_error`,`camera_idle`]),camera_finalizing:new Set([`question`,`camera_idle`]),camera_error:new Set([`camera_permission`,`camera_idle`]),question:new Set([`archive`,`camera_idle`,`video`]),archive:new Set([`camera_idle`,`video`]),video:new Set([`question`,`camera_idle`])},tt=class{constructor(){this.current=`camera_idle`,this.aboutOpen=!1}transition(e){return et[this.current]?.has(e)?(this.current=e,this.aboutOpen=!1,!0):!1}openAbout(){return this.aboutOpen||![`question`,`archive`].includes(this.current)?!1:(this.aboutOpen=!0,!0)}closeAbout(){return this.aboutOpen?(this.aboutOpen=!1,!0):!1}},nt=`modulepreload`,rt=function(e){return`/transfiguracion/supermesh/`+e},it={},at=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=rt(t,n),t=s(t),t in it)return;it[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:nt,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ot=50,st=350,ct=(e,t)=>Math.sign(e)*Math.max(0,Math.abs(e)-t),lt=(e,t,n)=>Math.max(t,Math.min(n,e)),ut=async()=>(await at(async()=>{let{createFaceTracker:e}=await import(`./model-BZjfw40b.js`);return{createFaceTracker:e}},[])).createFaceTracker(),dt=class{constructor(e,t=ut){this.video=e,this.load=t,this.generation=0,this.model=null,this.neutral=null,this.motion=I}async start(){this.stop();let e=this.generation;try{let t=await this.load();e===this.generation?this.model=t:t.close()}catch{}}stop(){this.generation+=1;let e=this.model;this.model=null,this.neutral=null,this.motion=I,this.lastTrack=0,this.lastSeen=0,this.lastVideo=-1;try{e?.close()}catch{}}sample(e){if(!this.model)return null;if(e-this.lastTrack>=ot&&(this.lastTrack=e,this.video.readyState>=2&&this.video.currentTime!==this.lastVideo)){this.lastVideo=this.video.currentTime;try{let{faceLandmarks:t}=this.model.detectForVideo(this.video,e),n=t?.[0];n?this.updateFace(n,e):e-this.lastSeen>st&&(this.motion={...this.motion,x:0,y:0})}catch{this.stop()}}return this.neutral?this.motion:null}updateFace(e,t){this.lastSeen=t;let n=e[234],r=e[454],i=e[10],a=e[152],o=this.video.videoWidth/this.video.videoHeight,s=1-(n.x+r.x)/2,c=(i.y+a.y)/2,l=Math.max(.01,Math.hypot((n.x-r.x)*o,n.y-r.y));this.neutral??={x:s,y:c,scale:l};let u=I.z,d=lt(u+Math.log(l/this.neutral.scale)*85,0,100);this.motion={x:lt(ct((s-this.neutral.x)*o,.008)/.2,-1,1),y:lt(ct(c-this.neutral.y,.008)/.15,-1,1),z:Math.round(this.motion.z+(d-this.motion.z)*.18)}}},ft=440,pt=.08,mt=.8,ht=.85,gt=1500,_t=Math.PI/180;function vt(e,t){return Math.min(...[e,t].filter(e=>Number.isFinite(e)&&e>0))}function yt(e){let t=vt(e.innerWidth,e.innerHeight),n=vt(e.screen?.width,e.screen?.height);return e.matchMedia(`(any-pointer: coarse)`).matches&&t<=ft&&(!Number.isFinite(n)||n<=ft)}var bt=class{constructor(e){this.api=e.isSecureContext?e.DeviceOrientationEvent:null,this.status=this.api?typeof this.api.requestPermission==`function`?`prompt`:`automatic`:`unavailable`,this.pending=null}get available(){return this.status===`automatic`||this.status===`granted`}get needsGesture(){return this.status===`prompt`||this.status===`gesture`}get waiting(){return this.status===`requesting`?this.pending:null}request(e=!1){if(this.waiting)return this.waiting;if(this.status!==`prompt`&&!(e&&this.status===`gesture`))return this.status;this.status=`requesting`;let t;try{t=this.api.requestPermission()}catch(e){t=Promise.reject(e)}let n=e=>(this.status===`requesting`&&(this.status=e),this.pending=null,this.status);return this.pending=Promise.resolve(t).then(e=>n(e===`granted`?`granted`:`denied`),t=>n(!e&&[`NotAllowedError`,`InvalidStateError`].includes(t?.name)?`gesture`:`unavailable`)),this.pending}skip(){(this.needsGesture||this.waiting)&&(this.status=`unavailable`)}};function xt(e,t,n){let r=[e,t,n].map(e=>e*_t/2),[i,a,o]=r.map(Math.cos),[s,c,l]=r.map(Math.sin);return[i*a*o-s*c*l,i*c*o-s*a*l,i*a*l+s*c*o,s*a*o+i*c*l]}function St(e,t){let n=e.reduce((e,n,r)=>e+n*t[r],0)<0?-1:1,r=e.map((e,r)=>e+ht*(n*t[r]-e)),i=Math.hypot(...r);return r.map(e=>e/i)}function Ct(e){let t=Math.asin(Math.max(-1,Math.min(1,e)))/_t,n=Math.min(1,(Math.abs(t)-pt)/34.92);return n<=0?0:Math.sign(t)*n**mt}function wt(e,t,n){let[r,i,a,o]=e,[s,c,l,u]=t,d=r*s+i*c+a*l+o*u,f=r*c-i*s-a*u+o*l,p=r*l+i*u-a*s-o*c,m=Math.cos(n*_t),h=Math.sin(n*_t),ee=m*f+h*p,g=m*p-h*f;return{x:Ct(-2*d*g),y:Ct(2*d*ee),z:I.z}}function Tt(e){let t=e.screen?.orientation?.angle,n=Number.isFinite(t)?t:e.orientation;return Number.isFinite(n)?(n%360+360)%360:0}var Et=class{constructor(e){this.view=e,this.active=!1,this.revision=0,this.onReading=e=>this.read(e),this.resetPose()}start(){this.stop();try{this.view.addEventListener(`deviceorientation`,this.onReading),this.active=!0}catch{this.active=!1}}stop(){this.active&&this.view.removeEventListener(`deviceorientation`,this.onReading),this.active=!1,this.resetPose()}resetPose(){this.revision+=1,this.screenAngle=Tt(this.view),this.lastSeen=null,this.calibration=null,this.pose=null,this.motion=null,this.heading=0,this.headingOffset=0,this.hasHeading=!1}checkFrame(e){(this.screenAngle!==Tt(this.view)||this.lastSeen!==null&&e-this.lastSeen>gt)&&this.resetPose()}read({alpha:e,beta:t,gamma:n}){let r=this.view.performance.now();if(this.checkFrame(r),!Number.isFinite(t)||!Number.isFinite(n)||Math.abs(t)>180||Math.abs(n)>90)return;Number.isFinite(e)?(!this.hasHeading&&this.calibration&&(this.headingOffset=this.heading-e),this.heading=e+this.headingOffset,this.hasHeading=!0):this.hasHeading=!1;let i=xt(this.heading,t,n);if(this.lastSeen=r,!this.calibration){this.calibration=this.pose=i,this.motion=I;return}this.pose=St(this.pose,i),this.motion=wt(this.calibration,this.pose,this.screenAngle)}sample(e){return this.active?(this.checkFrame(e),this.motion):null}};function Dt(e){let[t,n]=i.randomDurationRange,r=e.int(...i.randomCountRange),a=Math.floor(i.middleDuration/r),o=i.middleDuration-a*r,s=Array.from({length:r},(e,t)=>a+ +(t<o));for(let i=0;i<4;i+=1)for(let i=0;i<r;i+=1){let a=e.int(0,r-2);a>=i&&(a+=1);let o=Math.min(s[i]-t,n-s[a]);if(o<=0)continue;let c=e.int(1,o);s[i]-=c,s[a]+=c}for(let t=r-1;t>0;--t){let n=e.int(0,t);[s[t],s[n]]=[s[n],s[t]]}let c=[{id:1,group:`initial`,start:0,duration:i.firstDuration,occurrence:0}],l=i.firstDuration;for(let t of s)c.push({id:e.pick([2,3]),group:`random`,start:l,duration:t,occurrence:c.length}),l+=t;return c.push({id:3,group:`final-collage`,start:l,duration:i.collageDuration,occurrence:c.length}),c.push({id:4,group:`final`,start:l+i.collageDuration,duration:i.finalDuration,occurrence:c.length}),c}function Ot(e,t){if(e>=i.totalDuration)return{id:6,localTime:e-i.totalDuration,progress:1};let n=t?.find(t=>e>=t.start&&e<t.start+t.duration);return{...n,id:n?.id??1,localTime:e-(n?.start??0),progress:n?(e-n.start)/n.duration:0}}var kt=class{constructor(){this.startedAt=0,this.running=!1}start(e=performance.now()){this.startedAt=e,this.running=!0}stop(){this.running=!1}getElapsed(e=performance.now()){return this.running?e-this.startedAt:0}},At=class{constructor(e,t,n,r,i){this.panel=e,this.message=t,this.button=n,this.motionAction=r,this.motionSkip=i,this.finishMotion=null}showPending(e=`Solicitando acceso a la cámara.`){this.panel.hidden=!1,this.message.textContent=e,this.button.hidden=!0}chooseMotion(e,t=null){return this.motionSkip.hidden=!1,new Promise(n=>{let r=e=>{if(this.finishMotion===r){this.finishMotion=null;for(let e of[this.motionAction,this.motionSkip])e.hidden=!0,e.onclick=null;n(e)}},i=e=>{this.motionAction.hidden=!0,this.showPending(`Solicitando acceso al movimiento.`),Promise.resolve(e).then(r)};this.finishMotion=r,this.motionSkip.onclick=()=>r(),t?i(t):(this.showPending(`Puedes activar el movimiento del teléfono.`),this.motionAction.hidden=!1,this.motionAction.onclick=()=>i(e()))})}dismissMotion(){this.finishMotion?.()}showRetry(e,t=`Reintentar`){this.panel.hidden=!1,this.message.textContent=e,this.button.textContent=t,this.button.hidden=!1}hide(){this.panel.hidden=!0,this.button.hidden=!0,this.message.textContent=``}},jt=`<?xml version="1.0" encoding="utf-8"?>
<!-- Generator: Adobe Illustrator 28.2.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 314.9 196.8" style="enable-background:new 0 0 314.9 196.8;" xml:space="preserve">
<style type="text/css">
	.st0{fill:none;}
	.st1{fill:#FFFFFF;}
	.st2{clip-path:url(#SVGID_00000165941724270065341460000013599109588929654412_);}
	.st3{clip-path:url(#SVGID_00000139978741084989435940000017573710924069648558_);}
	.st4{clip-path:url(#SVGID_00000181076465943812637060000013680195358969777557_);}
	.st5{clip-path:url(#SVGID_00000101814319504811948750000007688475294051258296_);}
	.st6{clip-path:url(#SVGID_00000151542555543261581530000006402835437801634706_);}
	.st7{clip-path:url(#SVGID_00000000205227072287691740000008095671336193186717_);}
	.st8{clip-path:url(#SVGID_00000005948259159102720920000009281474736078235796_);}
	.st9{clip-path:url(#SVGID_00000150818840592044365110000004654273592397961094_);}
	.st10{clip-path:url(#SVGID_00000052079970947358586250000001206473199604476091_);}
	.st11{clip-path:url(#SVGID_00000042017447326606791840000016352964650227520907_);}
	.st12{clip-path:url(#SVGID_00000117659472278096543010000010490853873430428087_);}
	.st13{clip-path:url(#SVGID_00000047062140399112199320000000414644529290853022_);}
	.st14{clip-path:url(#SVGID_00000146498836442432806630000014585027597824408449_);}
	.st15{clip-path:url(#SVGID_00000016760024933974358630000008615984691891323803_);}
	.st16{clip-path:url(#SVGID_00000018230392428653944580000014917494038373218961_);}
	.st17{clip-path:url(#SVGID_00000182519800874921626320000008130715710914470296_);}
	.st18{clip-path:url(#SVGID_00000026158574738352590220000011576028267364885382_);}
	.st19{clip-path:url(#SVGID_00000070818080972727884690000000159372832910934182_);}
	.st20{clip-path:url(#SVGID_00000149368815923671784630000007489629730101863865_);}
	.st21{clip-path:url(#SVGID_00000009569536856985393050000000656861888150528419_);}
	.st22{clip-path:url(#SVGID_00000106844159958618383060000013317925287203316394_);}
	.st23{clip-path:url(#SVGID_00000044158273283603878230000000259917796812614037_);}
	.st24{clip-path:url(#SVGID_00000163774684613358473090000006186036634741702293_);}
	.st25{clip-path:url(#SVGID_00000050641424937880342340000016379775140752027285_);}
	.st26{clip-path:url(#SVGID_00000089540290281447700260000002545881326590171805_);}
	.st27{clip-path:url(#SVGID_00000077315071871486361700000007271983693957303949_);}
	.st28{clip-path:url(#SVGID_00000147900835578248998620000005565342353909712773_);}
	.st29{clip-path:url(#SVGID_00000062909082744725949680000012166204195940975758_);}
	.st30{clip-path:url(#SVGID_00000046335898351914686280000008007272318740623261_);}
	.st31{clip-path:url(#SVGID_00000083791605750234614680000007310618885579171479_);}
	.st32{clip-path:url(#SVGID_00000016769134468719341180000013333925655752186787_);}
	.st33{clip-path:url(#SVGID_00000174584766223410604690000013939617627365597337_);}
	.st34{clip-path:url(#SVGID_00000119815883947787907140000003612235682806531756_);}
	.st35{clip-path:url(#SVGID_00000155131731535474835590000013261808871841402519_);}
	.st36{clip-path:url(#SVGID_00000109713305014407094030000012738599373623383203_);}
	.st37{clip-path:url(#SVGID_00000107583712259561536610000013505268069676247197_);}
</style>
<g>
	<g>
		<g>
			<g>
				<g>
					<g>
						<path d="M197.9,165.9c0.4,0,0.6,0.6,0.3,0.9c-1.5,1.4-2.9,1.9-4.3,4.4c-0.8,1.4-0.8,3.2-0.2,4.9c0.5,1.3,1.2,2,2.3,2.7
							c1.7,1.1,3.3,1.5,5.4,1.5c0.8,0,1.4,0.1,2.3-0.1c0.9-0.3,2.4-0.5,3.2-1c1.5-0.9,2.8-1.8,3.8-3.3c1.1-1.5,1.4-3.7,1.6-5.6
							c0-0.1,0-0.1,0-0.2l-0.7-2.4c-0.5-1.8-2.6-2.3-4.6-2.6c-0.5-0.1-0.6-0.6-0.2-0.9l2-1.4c2-1.4,3.8-3.2,3.5-5.8
							c0-0.1,0-0.1,0-0.2l-0.9-1.8c-0.7-1.4-1.6-2.1-3-2.7c-0.9-0.4-1.8-0.9-2.8-0.9l-2.4,0c-2.4,0-5.6,1.1-7.3,2.9l-1.7,1.9
							c-0.5,0.5-1.4,1-2.1,0.6c-0.9-0.5-1.4-1.5-1.5-2.6c-0.2-2.3-4.6-1-5.9,0.1l-1.9,1.5c-0.7,0.5-1.4,1.7-1.7,2.4l-0.8,1.6
							c-0.5,1-0.9,2.5-1.1,3.6l-0.3,2.4c0,0,0,0,0,0l-0.1,2.5l0,2.1l0,1.8l0.1,5.1c0,2.2-0.4,4.3-2.2,4.3l-2.1,0
							c-1.4,0-2.8,0.3-4.2-0.3l-1.9-0.8c-1.2-0.5-2.4-0.7-3.6,0c-4.1,2.5-6.2,3-10.9,2.4c-2.6-0.4-4.4-1.8-6.1-3.7c0,0,0,0,0,0
							l-2.1-2c-0.2-0.2-0.4-0.2-0.6,0c-0.8,0.6-0.9,1.5-0.8,2.5c0,0.7-0.2,1.5-0.3,2.1l-0.3,2.5c-0.4,3.4-1.2,5.3-3,8
							c-0.5,0.7-0.8,1.2-1.6,1.6l-3.8,1.9c-2,1-4.2,1.1-6.4,1l-2.9-0.1c-3.9-0.2-9.8-2.6-9.5-5.9c0-0.3,0.4-0.8,0.6-0.9
							c0.3-0.1,0.8,0.1,1.2,0.3c2.4,1,2.5,2.2,4.6,3.1l1.6,0.7c1.7,0.7,3.3,0.8,5.2,0.7c2.8-0.2,4.9-1.4,6.9-3.3
							c1.7-1.6,3.2-4.9,3.4-7.1c0.1-1.2-0.5-2.9-1.7-3.6c-1.3-0.7-2.5,0-3.7,0.5c-2.8,1.1-5.6,1.9-8.6,1.5c-3.3-0.4-6.4-2-8.7-4.5
							l-1.6-1.8l-1.6-1.6c-0.2-0.2-0.5-0.2-0.7,0c-0.4,0.3-0.9,0.9-1,1.2l-0.7,4.3c-0.1,0.8-0.9,1.3-1.5,1.3c-1,0-1.5-0.6-1.5-1.6
							l-0.2-3.4l0-2.7l0.1-2.4c0,0,0,0,0-0.1c0-2.8-0.1-3.8,0-6.6c0,0,0,0,0,0l0.1-3.8c0,0,0,0,0,0c0.2-1.8,0.3-2.9,0.1-4.7
							c-0.1-0.6,0.1-2.1,0-2.7c0-0.1,0-0.1-0.1-0.2c-0.7-1.1-3-1-4-0.8c-2.5,0.6-4.1,2.6-4.1,5.2l-0.1,4.6l-0.1,4.8l0,5.2l0,2.3
							l0.1,3c0,1.8-0.3,3.7-1.8,4.2c-0.1,0.1-0.3,0-0.4-0.1l-1.1-0.8c-0.1-0.1-0.2-0.2-0.2-0.3c-0.4-2.5-0.7-5.1-0.4-7.6
							c0,0,0,0,0-0.1l0-4.6l0-2.2l0-2.3l-0.1-6.5c0-0.8-0.3-1.5-0.6-2.1c-1.6-3.1-3.3-2-3.7-4.1c-0.3-1.5,0.8-1.3,2.9-3.4
							c1.2-1.2,1.6-4.7,0.3-5.9c-1-0.9-2.5-1.1-3.7-1.4c-1.3-0.3-2.7-0.2-4.1-0.1l-2.3,0.3c-1.4,0.2-5-2-6.8-1.5l-2.5,0.7l-3,0.9
							c0,0,0,0-0.1,0l-2.3,0.4c-0.7,0.1-1.9,0.3-2.5,0.2l-3.2-0.5c-1-0.2-2.5-0.7-3.3-1.3c-1.3-1-2.7-2.5-3.3-4.1
							c-1.1-3-1-6.4,0.9-8.8l1.2-1.6c0,0,0.1-0.1,0.1-0.1c2.1-1.5,4.6-2.3,7.1-2.7l1.6-0.3l2.1-0.3c4.5-0.6,8.8-1.1,9.2-5.7
							c0.1-1.7-1.1-3.5-2.6-4.2l-1.6-0.8c-0.1,0-0.1-0.1-0.2-0.1l-4.5,0c-1.4,0-2.6,1.2-3.5,2.1l-1.5,1.4c-4.3,3.9-9.3-1.1-10.7-0.4
							l-2.1,1c0,0-0.1,0-0.1,0.1c-2.7,2-4,5-4.1,8.3c0,0,0,0,0,0.1c-0.5,2.6-0.2,5.4-0.3,8c0,2.1,0.7,5.9-0.8,7.6
							c-0.9,1-2.5,1.7-3.8,1.5l-2.5-0.5c-0.7-0.1-1.3-0.5-2-0.2c-1.5,0.6-3,1-4.6,0.9l-2.1-0.1c-1.4,0-4.6-1-4.9-1.3l-2.3-2.2
							c-0.1-0.1-0.1-0.1-0.1-0.2c-0.6-1.8-1.1-3.6-1.1-5.5l0-2.3c0,0,0,0,0-0.1c0.3-2.2,0.2-4.1,0.2-6.3l0-2.9l-0.2-3.2
							c-0.1-1.3-0.2-2.7-1.2-3.7c-1-1.1-2.7-1.9-3.6-3.1c-0.9-1.3,0.6-2.7,1.7-3.2c1.3-0.7,2-1.7,2.8-2.9c0.9-1.4,0-4.1,1.2-6
							c1-1.5,4.2-1.9,5.5-0.8l1,0.9c0.1,0.1,0.1,0.1,0.1,0.2c0.3,1,0.4,2.1,0.5,3.2c0.2,1.9,0.7,3.5,2,4.8c0.1,0.1,0.1,0.1,0.2,0.1
							l5.8,1.6c0.1,0,0.2,0,0.3,0c2.8-1.2,5.7-1,7.8,1.1c2.2,2.2,5.4-1,7.5-1.8l2-0.8c0.1,0,0.1,0,0.2,0l1.8,0.1
							c1.7,0.1,2.4,1.2,4.7,0.8l5-1c0,0,0,0,0.1,0l1.9-0.1c1.3-0.1,2.3-0.2,3.5-0.2l1.6,0.1c0,0,0,0,0.1,0l3,0.6
							c1.6,0.3,3.5,1,4.8,2.1c1,0.8,2,1.6,3.3,1.6c0.1,0,0.2,0,0.2-0.1c1.5-0.7,1-2.5,3.3-3.1c4.5-1.1,5.9,3.2,11,0.6l2.5-1
							c0,0,0.1,0,0.1,0l3.3-0.7c2.6-0.6,5.3,0.4,7.6,1.7l2.9,1.5c0.1,0,0.2,0.1,0.2,0.1c1,0,2.4-0.6,3.4-1.1
							c3.4-1.6,7.6-2.5,11.3-2.1c2.8,0.3,5.9,0.4,8.4,2c0,0,0,0,0,0l2.5,2c0.6,0.5,1.3,2.1,1.3,2.9c0,0,0,0.1,0,0.1
							c-0.3,1.3-1.9,2-3,2c-2.1-0.1-3.4-1.2-4.8-2.4c-3-2.5-7.4-3-10-0.6c-1.4,1.3-1.8,3.3-0.6,4.8c0.6,0.7,1.2,1.5,2.2,1.9
							c5.3,2.3,9.8,1.8,13.4,4.2c0.7,0.5,1.5,0.8,2.2,1.5l1.8,2.1c0,0,0,0,0.1,0.1c1.7,2.7,0.8,8.1-1.2,9.9l-1.5,1.4
							c-3.1,2.8-9,3.6-13.4,3.3c0,0,0,0,0,0c-2.2-0.3-4.1-0.6-6.1-1.3c-2.2-0.7-3.7-0.3-5.8,0.2c-0.7,0.2-1.7,0.5-2.4,0.4l-2-0.3
							c-1-0.1-2-0.9-3.1-0.7c-1,0.2-2.4,0.6-3.3,0.1c-1.9-1-4.1-1.5-6.1-0.3c0,0-0.1,0-0.1,0.1c-1.3,1.1-2.5,3.1-2.4,4.4l0.1,1.9
							c0,0.4,0.6,1,0.8,1.4c0.8,1.2,1.8,1.7,3.1,2.2c1,0.4,2.1,1.2,3.3,0.8c0.8-0.3,3.4-0.7,4,0.2c0.8,1.1,0.6,2.8,0.7,4.5
							c0,0,0,0.1,0,0.1l0.1,1.7c0,0,0,0.1,0,0.1c0.1,0.2,0.2,0.5,0.4,0.6c0.1,0.2,0.9,0.1,1-0.1l2.2-2.7c0,0,0,0,0,0l3.4-3.2
							c0.6-0.6,1.8-1.3,2.6-1.6c1.7-0.6,3.5-1.1,5.2-1.1l2.8,0c2.7,0,6.6,3.7,9.3,2c1.7-1,3.3-0.9,4.9,0c0.1,0.1,0.3,0.1,0.4,0
							c1.1-0.4,2.6-1.1,3.7-0.4c0.1,0,0.1,0.1,0.2,0.1c0.6,0.8,0.8,2.4,0.8,3.3l-0.1,1.7l0,5.1l0.1,4.6l0,5.2c0,0,0,0,0,0.1l0.3,2.7
							c0.1,1.2,0.4,2.2,1.2,3.1l1.8,2.2c0.7,0.8,1.6,1,2.5,1.3c3.7,1.1,8.5,0.6,10.8-2.9c0,0,1.7-2.6,1.7-2.6
							c0.6-0.8,0.6-1.6,0.8-2.5l0.6-2.5c0.1-0.6,0-1.1,0.1-1.7c0.3-1.2,0.1-2.2,0.1-3.4l0-2.5l0-1.5l0-2.6l0-2.1l0.1-2.8
							c0-0.9,0.4-1.8,1-2.4c0.6-0.7,1.7-0.6,2.6-0.4c1,0.2,1.8,0.1,2.9-0.1c0.8-0.2,1.9,0.7,2.4,1.3c0.8,1,1.8,1.5,3.2,1.2
							c1.2-0.3,2.4-1.3,3.4-2.1c1.7-1.4,4-1.6,5.9-0.3c1.1,0.8,2.1,1.1,3.5,0.6l3.6-1.2c0.9-0.3,1.8-0.6,2.8-0.6l6.3-0.1
							c3.1,0,6.3,1.4,8.2,3.9c0.3,0.4,1.2,1.2,1.7,1.2c1.1-0.1,2-1,2.9-1.6l1.6-1.1c1.7-1.1,4.6-2.3,6.5-2.4l4.3-0.2
							c1.5-0.1,2.8,0.3,4.1,0.9l2.7,1.2c0.6,0.3,1,1,1.5,1.4c1.4,1.2,2.9,2.7,2.6,4.7c-0.1,0.4-0.7,0.9-1.1,0.9
							c-0.4,0.1-1.3-0.1-1.6-0.4l-2.7-2.8c-1.4-1.4-3.4-2.4-5.5-2.7l-2-0.3c-0.1,0-0.1,0-0.2,0l-2.4,0.4c-1.4,0.2-2.8,1-3.9,1.8
							c0,0,0,0-0.1,0.1l-1.2,1.2c-1.1,1-1.8,2.3-2.2,3.7l-1,3.1c-0.2,0.8-0.3,1.6-0.3,2.3l0.3,5.6c0,0.7,0,1.7,0.3,2.4
							c0.7,1.7,1.5,3.4,2.6,4.9c0.7,1,2.1,1.6,3.1,2.3c1.1,0.7,2.5,0.8,3.8,1c1.5,0.2,2.8,0.3,4.3-0.4l2.7-1.2
							c0.6-0.3,1.6-1.2,2-1.7l1.4-2.1c0.8-1.2,2.3-2.5,3.8-1.4c0.8,0.8,0,2.3-0.5,3.1c-2.2,3.6-6.1,6.2-10.2,6.5l-1.8,0.1
							c-1.5,0.1-2.8-0.1-4.3-0.4L223,182c-1.1-0.3-1.9-0.3-2.9,0.2c-1.1,0.5-2.3,0.9-3.6,0.8c-0.6,0-1.3-0.2-1.8-0.5
							c-0.4-0.3-0.8-0.7-1.2-1c-1.8-1.2-4.3-1.6-6.3-0.6c-0.1,0-0.1,0.1-0.2,0.1c-1.8,1.1-3.9,2.1-6,2.1l-4.2-0.1
							c-1.8,0-4.7-1.4-5.7-2.7c-1.2-1.6-2.4-3.9-2.2-5.6l0.3-3c0.1-1.1,1.2-2.4,2.1-3.3C192.9,166.6,195.4,165.8,197.9,165.9z
							 M39,135c0.9,0.1,1.9-0.6,2.2-1.5l0.4-1.5c0.2-0.6,0-1.4,0-2.1l-0.1-2l0-5.6c0-0.7,0.1-1.3,0-2c-0.1-0.9-0.2-1.9,0-2.7
							c0.4-2.1-0.2-5.4-1.3-6.1c-0.7-0.4-1.3-0.2-2-0.2c-3,0-5.2,2.3-5,5.3c-0.2,1.6-0.2,3.3-0.2,4.9l0.1,2c0,0,0,0,0,0l0,2.3l0,2.8
							c0,1.8,0.4,4.2,2.2,5.1l2.3,1.2c0.1,0,0.1,0.1,0.2,0.1L39,135z M104,135.4c1.2-0.1,2.2,0,3.4,0l3,0.2c1.3,0.1,2.5,0.1,2.9-1.4
							c0.2-0.9,0.4-2.2,0.4-3.2l0-4.5l0-2.8l0-1.9c0.1-3.8-0.8-7.4-4.1-9.3c-3.8-2.1-8.8-0.1-10.1,2.8l-0.8,1.8c0,0,0,0.1,0,0.1
							l-0.5,2.3c0,0,0,0,0,0l-0.2,2.1c-0.2,1.7-0.1,3.2-0.2,4.8l0,1.8l0,4.1c0,1.2,0.4,2.7,1.8,3.3c0.5,0.2,1.7,0,2.4-0.1L104,135.4
							z M137.5,135.9c2.3-1,3.9-3.2,3.1-5.5c-0.7-2-2.1-3.2-4-3.7l-6.1-1.8l-2.5-0.6l-2.6-0.6c-1.3-0.3-2.3,0.1-3.1,1.1
							c-0.8,0.9-0.5,3.8,0.8,5l1.7,1.4c0.8,0.7,1.5,1.3,2.1,2.2c0.5,0.7,1.1,1.1,1.8,1.6C131.5,136.7,134.4,137.3,137.5,135.9z
							 M70.6,136.3l2.3,0.3c1.7,0.2,3.2-0.7,4.6-1.6c2.1-1.4,2.1-2.3,2.8-3.7c0.9-1.9,1-3.9-0.4-5.7c-1.2-1.6-3.1-1.6-5-1.2
							c-2.6,0.5-5.2,0.9-7.4,2.8c0,0,0,0-0.1,0.1c-1.7,1.8-2.1,3.7-1.2,6.2C66.8,134.9,68.8,136.1,70.6,136.3z M131.4,179.8
							c0.1,0,0.1,0,0.2,0c2.5-0.8,5.4-3,6.2-5l1.9-4.5c0,0,0-0.1,0-0.1l0.5-2.6c0,0,0-0.1,0-0.1l0-2.2c0-3.3-0.7-6-2.2-8.9
							c-1.7-3-4.6-4.8-8.2-4.8l-2.1,0c-1.8,0-4.9,1.6-6.1,3l-1.9,2.4c-2,2.6-2.3,9-1.7,12.7c0.8,4.9,4.6,10.1,9.4,10.1L131.4,179.8z
							"/>
						<path d="M291.2,164.6l0,1.9l0,3.1l-0.1,2.7c0,0-0.1,6.3-0.1,6.3c0,1-0.6,3.1-1.9,3c-1.2-0.1-1.7-1.7-1.8-2.7
							c0,0-0.1-1.7-0.1-1.9c0,0,0,0,0,0c0-0.4,0.5-5.6-1.5-4.5c-0.5,0.3-0.9,1.1-1.1,1.5l-1.2,1.9c0,0,0,0.1-0.1,0.1l-2.3,2.8
							c0,0-0.1,0.1-0.1,0.1l-1.5,1.3c0,0-0.1,0.1-0.1,0.1c-1.9,1.2-4,2.4-6.2,2.8l-1.7,0.3c-1.6,0.2-3.2,0.1-4.8,0
							c-2.3-0.1-4.6-1.1-6.4-2.5c-1.1-0.8-2.3-1.4-3.1-2.6l-2.5-3.6l-0.9-1.2c-0.2-0.3-0.4-0.6-0.6-0.7c-0.1-0.1-0.3-0.1-0.4,0
							c-0.4,0.1-0.7,0.3-0.7,0.7l-0.4,1.7c0,0,0,0.1,0,0.1l-0.2,2.7c-0.1,0.9-0.3,2.2-0.8,3c-0.1,0.1-0.2,0.2-0.4,0.3
							c-0.2,0.1-0.6,0.2-0.9,0.2c-0.3,0-0.6-0.1-0.9-0.3c-0.6-0.7-0.9-1.6-1-2.5l-0.2-4.9c-0.1-0.9,0-1.8,0.1-2.7c0,0,0,0,0-0.1
							l0.1-2l0-2.3l-0.1-3.3l-0.1-1.8c0,0,0,0,0-0.1l0.1-1.9c0,0,0-0.1,0-0.1l-0.1-2.4c0,0,0-0.1,0-0.1l0.1-2.9c0-0.1,0-0.1,0-0.1
							l0-2.8c0-0.6,0.5-1.1,1.1-1.2c0.3-0.1,0.6-0.1,0.8-0.1c0.4-0.1,1.4,0.1,1.6,0.5c0.6,1.2,0.6,3.3,0.6,4.7
							c0,1.2,0.1,2.8,0.5,3.8c0.3,0.6,1,0.7,1.5,0.3c0.8-0.7,1.2-1.6,1.7-2.6c0.5-1.1,1.5-2.1,2.3-3c2-2.4,3.3-3,5.8-3.9
							c2.8-1.1,5.8-1.2,8.8-0.9c0,0,0,0,0.1,0l1.8,0.3c0,0,0.1,0,0.1,0l2.3,0.8c1,0.4,2,0.8,2.8,1.6l3.6,3.7c0,0,0.1,0.1,0.1,0.1
							l1.4,2.1c0.3,0.4,0.5,1,0.8,1.4c0.4,0.5,1.2,0.4,1.5-0.2c0.4-0.9,0.6-2,0.6-3c0.1-0.7,0.1-1.3,0.3-2c0.2-0.6,0.5-1.3,1-1.8
							c0.6-0.8,1.5-1.3,2.5-1.3c1.2,0.1,2.4,0.6,3.6,0.4c1.8-0.2,3.5-1,5.2-1.5c2-0.6,3.8-0.6,5.9-0.6c1.6,0.1,3.9,0.7,5.1,1.8
							c0.7,0.6,1.3,1.3,1.8,2c1.4,1.9,1.6,3.7,2,5.9c0,0,0,0.1,0,0.1l0,1.6c0,0,0,0,0,0.1l0.2,2.2c0,0,0,0.1,0,0.1l-0.1,8.2l0,2.6
							l0,1.9c0,0,0,0,0,0.1l-0.2,3.9c-0.1,1-1.1,2.6-2.1,2.3c-1.7-0.4-1.6-3.2-1.6-4.5l0.1-5.2c0,0,0-0.1,0-0.1l-0.1-1
							c0,0,0-0.1,0-0.1l0.1-1.8l-0.1-3l0-3.2l0.1-2c0.1-1.2-0.5-3.1-1.1-4.5c-0.3-0.7-0.8-1.3-1.3-1.8c-2.7-2.6-5.5-3.2-9.1-2.5
							c-1.5,0.3-2.8,0.5-3.9,1.6c-1.1,1.1-1.8,2.4-2.7,3.7C292,158.6,291.2,162.6,291.2,164.6z M276,178.2c2.8-2.2,4-4.5,4.9-7.9
							c0.5-2.1,0.6-7.3-0.2-9.3l-0.7-1.8c-1-2.5-3.4-5.5-5.7-6.3c-3.9-1.5-6.5-2-10.5,0.1c-0.8,0.4-1.4,1-2,1.6
							c-2.6,2.2-4.5,7-4.5,10.4l0,1.6c0,0,0,0.1,0,0.1l0.4,3c0.2,1.9,0.8,3.6,1.9,5.1c0.8,1.1,1.7,2.5,2.8,3.3
							c1.8,1.4,4.3,2.1,6.5,2.3C271.6,180.6,273.9,179.8,276,178.2z"/>
						<path d="M270.9,143.4c-0.4,0.5-1.8,0.7-2.3,0.5c-0.7-0.3-1.1-1.8-0.7-2.6c0.8-1.5,2.2-3,3.7-3.4c1.2-0.4,2.3,1.8,1.5,2.7
							L270.9,143.4z"/>
					</g>
				</g>
			</g>
		</g>
	</g>
	<g>
		<g>
			<path class="st0" d="M258.4,84.3l-2.3-0.6c-0.6,0.4-1.1,0.7-2.1,0.9l0.7,1.9c-0.7,1-1.8,2.1-3.1,2.3c-1.1,0.2-2,1.5-1.5,2.3
				c0.3,0.2,1.3,0.6,1.3,0.9l-0.1,1.7c-0.5,0.8-1.2,2.1-0.6,2.9c0.3,0.4,0.7,0.9,0.7,1.2c-0.1,0.7-1.9,0.8-1.8,1l0.4,0.7
				c0.2,0.4,1,0.5,1.7,0.5l0.4,2.2c-0.2,0.2-0.6,0.5-0.8,0.4l-0.8-0.5c-0.1-0.1-0.4-0.3-0.5-0.3l-0.3,0.6c-0.1,0.3-0.3,0.9-0.2,1.2
				c0.1,0.3,0.9,0.5,1.4,0.5l0.6,1.3c0.1,0.1,0.6,0.3,0.5,0.4l-0.4,0.6c-0.1,0.2,0,0.7,0.1,0.9l0.5,0.5c0.1,0.1-0.1,0.5-0.2,0.5
				c-0.8,0-1-0.6-1.3-0.4c-0.1,0.1-0.4,0.5-0.5,0.7c-0.2,1.2,1.8,1,2.2,1.7c0.3,0.6,0.9,1.3,1.5,1.5l1.6-1.9c1-1.2,1.9-2.3,3.7-2
				l0.2,1l0.7-0.6c0.2-0.1,0.8,0.1,0.9,0.2l-0.7,2.2l0.4,0.6l-0.2,0.6l-0.3,1.2c-1.7-0.2-2.7,0.4-3.4,1.8c-0.2,0.4-0.7,1-0.6,1.4
				c0.1,0.5,0.7,0.8,1.4,1.1c0.4,0.2,0.6,1.2,0.4,1.7c-0.2,0.5-0.8,0.9-1.4,1.2l-0.5,0.8c-0.3-0.1-0.9-0.3-0.9-0.1l-0.2,0.9
				c-0.1,0.3,0.7,0.3,1,0.3l1.6,0.2l0.8-0.7c0.2-0.2,0.7,0.3,0.9,0.4l1.7,0.4c0.2,0.7-0.5,1.9-0.9,2.4l-0.1,1c0,0.2-0.6,0.3-0.9,0.4
				l-0.7,0.6l-0.1,0.4l0.6,1.6c0.1,0.2,0,0.8-0.1,1c-0.5,0.7-1-0.5-1.7-1c-0.3-0.1-0.8,0.5-0.9,0.7l-0.6,0.4
				c-0.5,0.3,0.5,1.3-0.4,1.8c-0.4,0.2-0.7,0.6-1,1l-0.6,0.7c-0.1,0.1-0.3,0.4-0.2,0.5l0.3,0.4l2.6-0.5c0.2,0,0.7,0,0.9,0.1
				c1.1,0.5,1.2-0.1,1.7-0.1l0.4,0c0.1,0,0.4,0.1,0.4,0.2l0,0.4c0,0.1,0,0.4,0,0.4l-0.4,0.9l-0.2,0.5c0,0.1,0.4,0.1,0.8,0.1l0.2,2
				l0.9,0.9c0.2,0.2-0.1,1.1-0.2,1.4l0.7,0.9c0.2,0.2-0.2,0.8-0.4,1.2c-0.2,0.3,0,0.8,0.3,1.3c-1.8,1.6-4-1.2-5.5-0.2
				c-0.1,0.1-0.2,0.6-0.1,0.6c1.1,0.4,1.8-0.4,2.8,0.9l0.8,1.2c0.3,0.4-0.4,0.9-0.7,1.2l-1,1.3c-1.8,2.2-2.5,1.5-2.5,2.4
				c0.1,1.5-2.1,0.8-2.6,1.6l-0.6,0.8c-0.2,0.2-0.8,0-1.1,0.1c-1.7,0.6-3.2-0.4-3.1,0.2c0,0.1,0.1,0.4,0.2,0.5l0.9,0.3
				c0.1,0,0.4,0.4,0.3,0.5l-0.4,0.4l-8.8-2c-3.6-1.5-7.2-2.4-11.1-2.7l-0.6-0.4c-0.7-0.4,1.2-1,1.5-1.5c0.2-0.4,0-1.1,0.1-1.6
				l0.1-1.8l-1.2-5.4c-0.4-1.8-2.5-2.6-3.7-3.9l-1.8-2.1c-0.7-0.9-1.1-1.5-2.2-1.8l-5.5-1.1l-6.9-1.2c-2.1-0.7-3.8-1.9-5.6-3
				c-4.7-2.7-9.5-4.7-14.5-6.8l-12.5-5.9l-5.3-2.6l-9.8-4.4l-5.8-2.1c-3.8-1.4-7.6-2.4-11.2-4.2c-4.7-2.3-9.1-4.8-13.5-7.5
				c-4.1-2.6-7.6-5.5-10.8-9.1l-3.1-2.8c-3.1-2.8-6.1-5.5-9.5-7.8c-2-1.4-4.2-2-6.4-3l-5.5-2.6c-3.2-1.5-5.9-0.5-6.4-2.4l-1.5-0.3
				l-0.5-2.3c0.7-0.7,1-1.7,1.3-2.9c0.1-0.7,0.8-1.8,0.8-2.5l-0.2-2.9c0-0.1,0.2-0.6,0.3-0.7c0.1-0.2,0.4,0.2,0.5,0.4l0.9,2.1
				l0.5-0.2c-0.1-0.9,0-1.5-0.2-2L87.7,50l-2.2-5.7c-0.2-0.6-0.4-1.8-0.4-2.5L85,32c0-0.6,0-1.2,0.2-1.8c0.9-2.4-1.1-4.3,0.6-5
				c3-1.3,2.3-8.6-0.8-12.2l-2.3-2.6l-2-1.7c-3-2.5-6.5-4-10.1-5.6c-1-0.4-2.3-0.3-3.3-0.6C63,1.2,58.8,1.4,54.8,3.2
				c-1.1,0.5-2.5,1.1-3.4,1.9l-2,1.7l-3.5,3.6l-1.4,2L41.7,18l-1.5,5.2l-1.1,3.6L38.9,29L38,32.5c-0.6,2.2-0.7,4.5-1.5,6.6L35,42.7
				c-0.4,1-0.4,1.6,0,2.6c0.3,0.6,0,2-0.2,2.9c-0.7-0.1-1.8,0-2,0.6c-0.5,1.6-0.4,3.1-0.4,4.8c0,1.1-0.1,2.3,0.5,3.2
				c0.3,0.4,0.6,1,0.6,1.3c0,0.4-0.7,1.1-1.1,1.1l-4,0c-2.2,0-4.2,0.4-6.4,0.9c-3.2,0.8-6.2,2.4-7.8,5.4c-0.6,1.2-1.4,2.7-1.6,4
				l-0.8,6.3c-0.5,3.8-0.5,7.5-0.4,11.3l0.2,4.6l0.2,3c0.3,4.2,1.6,8.1,2.4,12.3l2.4,11.9l2.6,8.9l1.5,3.8c0.7,1.7-0.1,3.7,0,5.5
				l0.2,3.5l0.2,3.4l0.8,7.2l1.6,12.9c0.1,0.9-0.4,2-0.4,2.8l0,1.3c0,0.1-0.5,0.3-0.5,0.2l-0.1-0.5l-0.1-0.7c-0.2-1-4.5,0.4-6.9,1.4
				l-3.3,1.4c-2,1.4-3.9,2.7-5.7,4.4c-1.2,2.8-3.4,4.8-6.2,5.8"/>
			<g>
				<g>
					<g>
						<rect x="257.4" y="83.9" transform="matrix(0.2453 -0.9695 0.9695 0.2453 113.1421 313.7544)" width="1.4" height="0.6"/>
						<path class="st1" d="M257.7,84.6l0.6,0.1l0.2-0.9l-0.6-0.1L257.7,84.6z M257.5,85.1l0.5-1.9l0.6,0.2l-0.5,1.9L257.5,85.1z"/>
					</g>
					<g>
						<rect x="256.2" y="83.6" transform="matrix(0.2453 -0.9695 0.9695 0.2453 112.538 312.3762)" width="1.4" height="0.6"/>
						<path class="st1" d="M256.5,84.3l0.6,0.1l0.2-0.9l-0.6-0.1L256.5,84.3z M256.4,84.8l0.5-1.9l0.6,0.2l-0.5,1.9L256.4,84.8z"/>
					</g>
					<g>
						<rect x="256.3" y="83.8" transform="matrix(0.2453 -0.9694 0.9694 0.2453 112.8189 313.0518)" width="2.4" height="0.6"/>
					</g>
				</g>
				<g>
					<g>
						<polygon points="255.4,83.3 256.1,84.6 255.8,84.7 255.2,83.4 						"/>
						<path class="st1" d="M255.7,84.5l0.2-0.1l-0.4-0.8l-0.2,0.1L255.7,84.5z M256,84.9l-0.9-1.7l0.2-0.1l1,1.7L256,84.9z"/>
					</g>
					<g>
						<polygon points="255,83.5 255.6,84.8 255.4,84.9 254.8,83.6 						"/>
						<path class="st1" d="M255.3,84.7l0.2-0.1l-0.4-0.8l-0.2,0.1L255.3,84.7z M255.5,85.2l-0.8-1.8l0.2-0.1l0.8,1.7L255.5,85.2z"/>
					</g>
					<g>
						<polygon points="254.8,83.1 255,83 256.1,85.1 255.8,85.2 						"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M259.8,109.7l-0.9-1.1l0.4-0.4l0.2-0.2c0,0,0,0,0.1-0.1c0.1,0,0.2-0.1,0.2-0.1c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0
							c0.1,0,0.2,0,0.3,0l-0.2,1.4c0,0,0,0,0,0l0,0c0,0,0,0,0.1,0c0,0,0.1,0,0.1-0.1c0.1-0.1,0,0,0,0l-0.2,0.2L259.8,109.7z"/>
						<path class="st1" d="M260.3,108.1c-0.1,0-0.1,0-0.2,0c0,0-0.1,0-0.2,0c0,0-0.1,0-0.1,0.1l0,0l-0.2,0.2l-0.4,0.4l0.6,0.7
							l0.4-0.4l0.2-0.2c0,0,0,0,0,0c0,0-0.1,0-0.1,0c0,0,0,0,0,0c0,0,0,0,0,0L260.3,108.1z M260.4,107.6l-0.2,1.9c0,0,0,0,0,0
							c0,0,0,0,0,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.2-0.1c0,0,0.1-0.1,0.1-0.1l0,0l-0.2,0.2l-0.5,0.4l-1.2-1.5l0.5-0.4l0.2-0.2l0,0
							c0,0,0.1-0.1,0.1-0.1c0.1-0.1,0.2-0.1,0.2-0.1c0.1,0,0.1,0,0.2,0l0.1,0C260.2,107.6,260.3,107.6,260.4,107.6z"/>
					</g>
					<g>
						<rect x="260" y="109.1" transform="matrix(0.3036 -0.9528 0.9528 0.3036 76.7912 324.7398)" width="1.2" height="1.4"/>
						<path class="st1" d="M260.8,110.5l0.3-1.1l-0.9-0.3l-0.3,1.1L260.8,110.5z M261.3,110.7l-1.8-0.6l0.4-1.1l1.8,0.6L261.3,110.7
							z"/>
					</g>
					<g>
						<path d="M259.6,108.9l0.1-0.3l0-0.1l0-0.1l0,0v0l0,0c0-0.1,0,1.2,0,0.6l0,0l0,0.1c0,0,0,0.1,0,0.1c0,0.1,0.1,0.1,0.1,0.2
							c0,0.1,0.1,0.1,0.1,0.1c0,0.1,0.1,0.1,0.2,0.1c0,0,0,0,0.1,0l0,0c0,0,0,0,0,0l0,0c0,0-0.1,0-0.1,0l0.3-2.3
							c0.2,0,0.3,0.1,0.5,0.1c0.1,0,0.2,0.1,0.2,0.1c0,0,0.1,0,0.1,0.1l0.1,0l0.1,0.1c0,0,0.2,0.1,0.2,0.2c0,0,0.1,0.1,0.1,0.1
							c0,0.1,0.1,0.1,0.1,0.2c0,0,0,0.1,0,0.1l0,0.1l0,0c0-0.6,0,0.8,0,0.6v0l0,0l0,0l0,0.1l0,0.1l-0.1,0.3L259.6,108.9z"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M257.5,127l1.4,0.2l0,0.2l0.5,1.4c0.1,0.2,0.1,0.6,0.1,0.8c0,0.2,0,0.4-0.2,0.7l-1.3-0.6c0,0,0-0.2,0-0.3
							c0-0.1,0-0.2,0-0.2l-0.6-1.6L257.5,127z"/>
						<path class="st1" d="M259.1,130.1c0.1-0.3,0.1-0.4,0.1-0.6c0-0.2,0-0.4-0.1-0.7l-0.5-1.4l0-0.3l-0.9-0.1l-0.1,0.5l0.6,1.6
							c0,0.1,0,0.2,0,0.3c0,0.1,0,0.3-0.1,0.4L259.1,130.1z M259.5,130.4l-1.7-0.8c0,0.1,0,0,0,0c0,0,0-0.1,0-0.2c0-0.1,0-0.1,0-0.2
							l-0.6-1.7l0.1-0.6l1.9,0.2l0,0.2l0.5,1.3c0.1,0.3,0.1,0.7,0.1,0.9c0,0.1,0,0.2,0,0.4C259.6,130,259.6,130.1,259.5,130.4z"/>
					</g>
					<g>
						<path d="M255.8,128.9l1,1c-0.1,0.1-0.1,0.1-0.2,0.2l-0.1,0.1c0,0-0.1,0.1-0.1,0.1l-0.2,0.1c-0.1,0-0.1,0.1-0.1,0.1
							c0,0.1,0,0.1,0,0.2c0,0,0.1,0.3,0,0.6c0,0.3-0.2,0.7-0.5,0.9l-0.9-1.1c0,0,0,0.1,0,0c0,0,0-0.1-0.1-0.4
							c-0.1-0.3-0.1-0.5,0-0.8c0.1-0.3,0.3-0.4,0.5-0.6l0.4-0.3c0,0,0,0,0,0l0,0C255.6,129.1,255.7,128.9,255.8,128.9z"/>
						<path class="st1" d="M255.4,132.1c0.2-0.2,0.4-0.5,0.4-0.8c0-0.3,0-0.5-0.1-0.6c0-0.1-0.1-0.2,0-0.3c0-0.1,0.1-0.1,0.2-0.2
							l0.2-0.2c0,0,0.1-0.1,0.1-0.1l0.1-0.1c0.1-0.1,0.1-0.1,0.2-0.2l-0.7-0.6c-0.1,0.1-0.2,0.2-0.2,0.3l0,0.1c0,0,0,0-0.1,0
							l-0.3,0.2c-0.2,0.2-0.4,0.3-0.4,0.5c-0.1,0.2,0,0.4,0,0.7c0.1,0.5,0.1,0.5,0,0.6L255.4,132.1z M255.7,132.6l-1.2-1.5
							c0,0-0.1,0.2-0.1,0.2c0,0,0,0,0,0c0,0,0,0,0,0l0-0.1l-0.1-0.2c-0.1-0.3-0.1-0.6,0-0.9c0-0.1,0.1-0.3,0.2-0.4l0.3-0.3l0.4-0.3
							c0,0,0,0,0,0l0,0c0.1-0.1,0.2-0.2,0.3-0.3l1.4,1.4c-0.1,0.1-0.1,0.1-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.2,0.1c0,0-0.1,0-0.1,0.1
							c0,0,0,0.1,0,0.1c0,0,0,0,0,0l0,0.2l0,0.2c0,0.1,0,0.2,0,0.3c0,0.1,0,0.2-0.1,0.3c0,0.1-0.1,0.2-0.1,0.3
							c-0.1,0.1-0.1,0.2-0.2,0.3C255.9,132.4,255.8,132.5,255.7,132.6z"/>
					</g>
					<g>
						<path d="M255.4,128.5c0.1-0.1,0.3-0.3,0.5-0.4c0.1-0.1,0.3-0.2,0.5-0.2c0.1,0,0.1,0,0.2,0c0.1,0,0.2,0,0.3,0
							c0.1,0,0.2,0,0.3,0.1c0.1,0,0.1,0.1,0.2,0.1l0,0c0.4,0.2,0.6,0.5,0.8,0.7c0.2,0.2,0.4,0.4,0.4,0.4c0,0,0,0,0,0c0,0,0,0-0.1,0
							c-0.1,0-0.1,0-0.2-0.1c-0.1,0-0.2,0-0.3,0c-0.1,0-0.2,0.1-0.3,0.1c-0.1,0-0.1,0.1-0.1,0.1c0,0,0,0,0,0l0,0c0,0,0,0.1-0.1,0.1
							l2.1,1c0,0.1-0.1,0.1-0.1,0.2l-0.1,0.1c-0.1,0.1-0.1,0.1-0.2,0.2c-0.1,0.1-0.2,0.2-0.3,0.2c-0.1,0.1-0.3,0.1-0.4,0.2
							c-0.2,0-0.3,0-0.5,0c-0.2,0-0.3-0.1-0.4-0.1c-0.1-0.1-0.2-0.1-0.3-0.1c-0.1-0.1-0.1-0.1-0.2-0.1c-0.4-0.3-0.5-0.5-0.7-0.7
							c-0.1-0.2-0.3-0.3-0.3-0.3c0,0,0,0,0,0c0,0,0.1,0,0.1,0.1c0.1,0,0.2,0.1,0.3,0.1c0.1,0,0.2,0,0.2,0c0,0,0.1,0,0.1,0
							c0.1,0,0.2-0.1,0.2-0.1c0,0,0,0-0.1,0.1L255.4,128.5z"/>
					</g>
				</g>
				<g>
					<g>
						<rect x="259.6" y="138.6" transform="matrix(0.7106 -0.7036 0.7036 0.7106 -22.3849 223.3216)" width="1.4" height="0.6"/>
						<path class="st1" d="M260.8,138.8l-0.4-0.4l-0.6,0.6l0.4,0.4L260.8,138.8z M261.2,138.4l-1.4,1.4l-0.4-0.4l1.4-1.4
							L261.2,138.4z"/>
					</g>
					<g>
						<path d="M260,139.5l1.4,0.1c0,0.3-0.1,0.5-0.2,0.7l-1.3-0.4C260,139.8,260,139.6,260,139.5z"/>
						<path class="st1" d="M261,140.2c0.1-0.2,0.1-0.4,0.1-0.6l-0.9-0.1c0,0.1-0.1,0.3-0.1,0.4L261,140.2z M261.5,140.4l-1.8-0.6
							c0-0.1,0.1-0.3,0.1-0.3l1.9,0.1C261.7,140,261.6,140.2,261.5,140.4z"/>
					</g>
					<g>
						<path d="M259.6,139.5c0,0-0.1,0.1,0.1,0.4c0,0,0.1,0.1,0.1,0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l1.7-1.7l0.1,0.1l0.1,0.1
							l0.1,0.1c0.1,0.1,0.1,0.1,0.1,0.2c0.2,0.3,0.2,0.5,0.2,0.6c0,0.1,0,0.1,0,0.2c0,0.1,0,0.1,0,0.2L259.6,139.5z"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M230.4,145.2l-1.4,0.3l-0.7-3.3l-0.4-1.7l0-0.2l0-0.2c0-0.1-0.1-0.2-0.1-0.3c-0.1-0.2-0.2-0.4-0.4-0.6
							c-0.6-0.7-1.6-1.3-2.5-2.1c-0.5-0.5-0.8-0.9-1.2-1.3l-1.1-1.3c-0.4-0.5-0.7-0.9-1-1.1c-0.2-0.1-0.3-0.2-0.6-0.3
							c-0.2-0.1-0.5-0.1-0.8-0.2l-3.3-0.7l-1.7-0.3l-1.7-0.3l-3.4-0.6l0.2-1.4l3.4,0.6l1.7,0.3l1.7,0.3l3.4,0.7
							c0.3,0.1,0.5,0.1,0.9,0.2c0.3,0.1,0.7,0.2,1,0.5c0.6,0.4,0.9,1,1.3,1.4l1.1,1.3c0.4,0.4,0.7,0.9,1.1,1.2
							c0.7,0.7,1.8,1.3,2.7,2.3c0.2,0.3,0.4,0.5,0.6,0.9c0.1,0.2,0.1,0.3,0.2,0.5l0.1,0.3l0,0.2l0.4,1.7L230.4,145.2z"/>
						<path class="st1" d="M210.3,130.9l3.3,0.6l1.7,0.3l1.6,0.3l3.3,0.7c0.6,0.1,1,0.2,1.4,0.5c0.4,0.3,0.7,0.7,1.1,1.2l1.1,1.3
							c0.4,0.4,0.7,0.9,1.1,1.3c0.9,0.8,1.9,1.4,2.5,2.1c0.3,0.4,0.6,0.8,0.7,1.3l0.4,1.6l0.7,3.3l0.9-0.2l-0.7-3.3l-0.4-1.6
							c-0.1-0.6-0.5-1.2-0.9-1.7c-0.8-0.9-1.9-1.5-2.6-2.2c-0.4-0.3-0.7-0.8-1.1-1.2l-1.1-1.3c-0.3-0.4-0.7-0.9-1.2-1.3
							c-0.3-0.2-0.6-0.3-0.9-0.4c-0.3-0.1-0.6-0.1-0.9-0.2l-3.3-0.7l-1.7-0.3l-1.7-0.3l-3.3-0.6L210.3,130.9z M209.8,131.3l0.3-1.9
							l3.4,0.6c1.1,0.2,2.3,0.4,3.4,0.6l3.4,0.7l0.4,0.1l0.2,0l0.3,0.1c0.4,0.1,0.7,0.3,1.1,0.5c0.3,0.2,0.6,0.5,0.8,0.8l0.6,0.7
							l1.1,1.3l0.6,0.7c0.2,0.2,0.3,0.4,0.5,0.5c0.7,0.7,1.8,1.2,2.7,2.4c0.2,0.3,0.4,0.6,0.6,1c0.1,0.2,0.1,0.4,0.2,0.6
							c0.1,0.2,0.1,0.3,0.1,0.4l0.4,1.7l0.8,3.5l-1.9,0.2l-0.7-3.3l-0.4-1.7c0-0.1-0.1-0.3-0.1-0.4c0-0.1,0-0.2-0.1-0.3
							c-0.1-0.2-0.2-0.3-0.3-0.5c-0.6-0.7-1.6-1.3-2.5-2.1c-0.2-0.2-0.5-0.5-0.7-0.7l-0.6-0.7l-1.1-1.3c-0.4-0.5-0.7-0.9-1-1.1
							c-0.1-0.1-0.3-0.2-0.5-0.2l-0.2,0l-0.2,0l-0.4-0.1l-3.4-0.7c-1.1-0.2-2.3-0.4-3.4-0.6L209.8,131.3z"/>
					</g>
					<g>
						<path d="M185.1,118.1l-0.6,1.3l-6-2.9l-3-1.4l-3-1.5c-1-0.5-2-1-3-1.4l-3-1.3l-6-2.7l-0.7-0.3l0.5-1.3l0.8,0.3l6.1,2.7l3,1.4
							c1,0.4,2,1,3,1.4l3,1.5l3,1.4L185.1,118.1z"/>
						<path class="st1" d="M160,107.7l0.6,0.2l6,2.7c2,0.9,4,1.8,6,2.8l3,1.5l3,1.4l6,2.8l0.4-0.8l-5.9-2.8l-3-1.4l-3-1.5
							c-2-1-4-1.9-6-2.8l-6-2.7l-0.6-0.2L160,107.7z M159.5,108.1l0.7-1.8l1,0.4l6.2,2.7l3.1,1.4c1,0.4,2,1,3,1.5l3,1.5l3,1.4l6,2.9
							l-0.8,1.7l-6.1-2.9l-3-1.4l-3-1.5c-1-0.5-2-1-3-1.5l-3-1.4l-6.1-2.7L159.5,108.1z"/>
					</g>
					<g>
						<path d="M185.4,117.7l3.1,1.5c1,0.5,2.1,0.9,3.2,1.3c2.1,0.9,4.3,1.8,6.4,2.8c2.1,1,4.2,2.1,6.2,3.3c1,0.6,2,1.2,2.9,1.7
							c0.5,0.2,1,0.4,1.5,0.6c0.1,0,0,0,0.1,0l0.2,0l0.4,0.1l0.9,0.1l-0.4,2.3l-0.9-0.1l-0.4-0.1l-0.2,0c-0.1,0-0.3-0.1-0.4-0.1
							c-0.6-0.2-1.2-0.5-1.7-0.7c-1.1-0.5-2.1-1.2-3.1-1.8c-1.9-1.2-4-2.2-6-3.2c-2.1-1-4.2-1.9-6.3-2.8c-1.1-0.4-2.1-0.9-3.2-1.4
							l-3.1-1.5L185.4,117.7z"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M159.8,106.4l-0.5,1.3c-2.1-0.8-4.3-1.6-6.4-2.3c-2.1-0.7-4.3-1.4-6.5-2.3c-1.1-0.4-2.1-0.9-3.2-1.4
							c-1-0.5-2.1-1-3.1-1.5c-2-1.1-4-2.2-6-3.3l0.7-1.2c2,1.1,3.9,2.2,6,3.3c1,0.5,2,1,3,1.5c1,0.5,2,0.9,3.1,1.3
							c2.1,0.8,4.3,1.5,6.4,2.3C155.6,104.9,157.7,105.7,159.8,106.4z"/>
						<path class="st1" d="M134.5,96.8c1.9,1.1,3.9,2.2,5.9,3.3c1,0.5,2,1,3,1.5c1,0.5,2.1,0.9,3.1,1.4c2.1,0.8,4.3,1.5,6.4,2.2
							c2.1,0.7,4.2,1.5,6.3,2.3l0.3-0.8c-2.1-0.8-4.2-1.5-6.4-2.3c-2.1-0.7-4.3-1.4-6.3-2.2c-2.1-0.8-4.1-1.8-6.1-2.8
							c-2-1-3.9-2.1-5.9-3.2L134.5,96.8z M133.9,97l1-1.7c2,1.2,4,2.3,6,3.3c1,0.5,2,1,3.1,1.5c1,0.5,2,0.9,3.1,1.4
							c2.1,0.8,4.3,1.5,6.5,2.3c2.2,0.8,4.4,1.6,6.5,2.3l-0.7,1.8c-2.2-0.8-4.4-1.6-6.5-2.3c-2.2-0.7-4.4-1.5-6.6-2.3
							c-1.1-0.4-2.2-0.9-3.2-1.4c-1-0.5-2.1-1-3.1-1.6C137.9,99.3,135.9,98.2,133.9,97z"/>
					</g>
					<g>
						<path d="M113.2,78.2l-0.9,1.1c-1.7-1.5-3.5-2.9-5.3-4.2l-0.7-0.5c-0.2-0.2-0.4-0.3-0.7-0.4c-0.5-0.3-0.9-0.5-1.5-0.7
							c-1-0.5-2.1-0.8-3.1-1.3c-1.1-0.5-2.1-1-3.1-1.4l-3.1-1.4c-0.5-0.3-1-0.4-1.5-0.6c-0.5-0.2-1-0.3-1.6-0.4
							c-0.5-0.1-1.1-0.1-1.7-0.3c-0.3-0.1-0.6-0.1-1-0.3c-0.3-0.1-0.7-0.4-1-0.7l1.1-0.9c0.2,0.2,0.6,0.4,1.1,0.5
							c0.5,0.1,1.1,0.2,1.7,0.3c0.6,0.1,1.2,0.2,1.8,0.4c0.3,0.1,0.6,0.2,0.9,0.3c0.3,0.1,0.6,0.2,0.8,0.4l3.1,1.4
							c1,0.5,2.1,1,3.1,1.4c1,0.4,2.1,0.8,3.2,1.3c0.5,0.2,1.1,0.5,1.6,0.8c0.3,0.2,0.5,0.3,0.8,0.5l0.7,0.5
							C109.7,75.2,111.5,76.7,113.2,78.2z"/>
						<path class="st1" d="M88.5,67.1c0.1,0.1,0.3,0.2,0.4,0.3c0.2,0.1,0.3,0.1,0.5,0.2c0.3,0.1,0.6,0.2,0.9,0.2l1.7,0.3
							c0.5,0.1,1.1,0.2,1.6,0.4c0.5,0.2,1,0.4,1.5,0.6l3.1,1.4c1,0.5,2,1,3.1,1.4c1,0.4,2.1,0.8,3.1,1.3c0.5,0.2,1,0.5,1.5,0.7
							c0.5,0.3,0.9,0.6,1.4,0.9c1.8,1.3,3.5,2.7,5.2,4.2l0.6-0.7c-1.7-1.5-3.5-2.9-5.3-4.2c-0.5-0.3-0.9-0.7-1.4-1
							c-0.5-0.3-1-0.6-1.5-0.8c-1-0.5-2.1-0.9-3.1-1.3c-1-0.4-2-0.9-3-1.4l-3.1-1.4c-0.5-0.2-1.1-0.5-1.6-0.7
							c-0.6-0.2-1.1-0.3-1.7-0.4l-1.7-0.3c-0.5-0.1-1-0.2-1.3-0.5L88.5,67.1z M87.7,66.9l1.7-1c0,0.1,0.1,0.1,0.2,0.2
							c0.1,0.1,0.3,0.1,0.6,0.2c0.5,0.1,1.1,0.2,1.7,0.3c1.2,0.2,2.5,0.5,3.6,1.1l3.1,1.5c1,0.5,2.1,1,3.1,1.4
							c1,0.4,2.1,0.8,3.2,1.3c0.5,0.3,1.1,0.5,1.6,0.9c0.3,0.2,0.5,0.3,0.8,0.5l0.7,0.5c1.9,1.4,3.7,2.9,5.5,4.4l-1.3,1.5
							c-1.7-1.5-3.5-3-5.4-4.3l-0.7-0.5c-0.2-0.2-0.4-0.3-0.7-0.4c-0.5-0.3-0.9-0.5-1.4-0.8c-1-0.5-2.1-0.9-3.2-1.3
							c-1.1-0.5-2.1-1-3.2-1.5l-3.1-1.5c-1-0.5-1.9-0.7-3.1-0.9c-0.6-0.1-1.1-0.1-1.8-0.3c-0.3-0.1-0.7-0.2-1.1-0.4
							C88.4,67.6,87.9,67.3,87.7,66.9z"/>
					</g>
					<g>
						<path d="M113.6,77.9c1.8,1.5,3.5,3.1,5.2,4.6l1.3,1.2l0.6,0.7l0.6,0.6c0.8,0.8,1.6,1.6,2.4,2.4c1.7,1.5,3.4,2.9,5.3,4.2
							c1.9,1.3,3.9,2.4,5.8,3.6l-1.2,2c-2-1.2-4-2.4-6-3.7c-2-1.3-3.8-2.8-5.6-4.4c-0.9-0.8-1.7-1.6-2.5-2.5l-0.6-0.6l-0.6-0.6
							l-1.2-1.1c-1.7-1.5-3.4-3.1-5.2-4.6L113.6,77.9z"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M91,56.5l-1.4,0.1c0-0.6,0-1.3-0.1-1.5l-0.8-1.6l-1.6-3.2l-1.8-4.7L85,45c-0.1-0.2-0.1-0.4-0.2-0.6
							c-0.1-0.5-0.2-0.9-0.3-1.3c-0.1-0.4-0.1-0.9-0.1-1.3l0-1.3l0-5l0-2.5l0-1.3c0-0.4,0-0.9,0.2-1.5l1.3,0.4
							c-0.1,0.3-0.1,0.6-0.1,1l0,1.3l0,2.5l0,5c0,1.8,0,3.1,0.8,4.7l1.8,4.7l1.6,3.1l0.8,1.6c0.2,0.4,0.2,0.8,0.2,1.1L91,56.5z"/>
						<path class="st1" d="M84.7,30.4c-0.1,0.5-0.1,0.9-0.1,1.3l0,1.2l0,2.5l0,5l0,1.2c0,0.4,0,0.9,0.1,1.3c0.1,0.4,0.1,0.8,0.3,1.3
							l0.5,1.2l1.8,4.7l1.6,3.1l0.8,1.5c0.1,0.2,0.1,0.2,0.1,0.3c0,0.1,0,0.2,0.1,0.4c0,0.3,0,0.6,0,0.8l0.9,0c0-0.3,0-0.6,0-0.9
							c0-0.2,0-0.3-0.1-0.5c0-0.2-0.1-0.4-0.2-0.5l-0.8-1.5l-1.6-3.1l-1.8-4.6c-0.7-1.5-0.8-3-0.8-4.7l0-5l0-2.5l0-1.2
							c0-0.4,0-0.8,0.1-1.1L84.7,30.4z M84.3,29.8l1.8,0.6l-0.1,0.2c0,0.1,0,0.1,0,0.2c0,0.2,0,0.3,0,0.5l0,1.2l0,2.5l0,5.1
							c0,1.8,0,3.1,0.7,4.6l1.8,4.7l1.6,3.2l0.4,0.8l0.2,0.4l0.1,0.2l0.1,0.1c0,0.1,0.1,0.1,0.1,0.2c0.2,0.5,0.2,0.9,0.2,1.2
							c0,0.3,0,0.6,0,0.9l-1.9,0.1c0-0.3,0-0.7,0-0.9c0-0.3,0-0.5-0.1-0.6l-0.8-1.5l-1.7-3.3L85,45.6L84.8,45l-0.1-0.3
							c0-0.1-0.1-0.3-0.1-0.4c-0.1-0.5-0.2-0.9-0.3-1.4c0-0.2-0.1-0.5-0.1-0.7c0-0.2,0-0.5,0-0.7l0-1.3l0-5.1l0-2.5l0-1.3
							c0-0.2,0-0.5,0.1-0.8c0-0.1,0-0.3,0.1-0.4l0.1-0.2C84.3,29.9,84.3,29.9,84.3,29.8z"/>
					</g>
					<g>
						<path d="M78.7,6.4L78,7.6c-1.9-1.2-3.9-2.1-6-3.1l-1.6-0.7c-0.1-0.1-0.2-0.1-0.3-0.1c-0.1,0-0.2-0.1-0.3-0.1
							c-0.2-0.1-0.5-0.1-0.8-0.1c-0.5-0.1-1.1-0.1-1.8-0.2L66.4,3c-0.3-0.1-0.5-0.1-0.8-0.2c-2.1-0.5-4.3-0.6-6.5-0.2
							C58.1,2.8,57,3.1,56,3.5c-0.5,0.2-1,0.4-1.5,0.7c-0.5,0.2-1,0.5-1.5,0.7l-0.7-1.2c0.5-0.3,1.1-0.5,1.6-0.8
							c0.5-0.2,1-0.5,1.6-0.7c1.1-0.4,2.2-0.8,3.4-1c2.3-0.4,4.8-0.3,7,0.2c0.3,0.1,0.6,0.1,0.9,0.2l0.8,0.2C68,2,68.6,2,69.2,2.1
							c0.3,0,0.6,0.1,0.9,0.1c0.2,0,0.3,0.1,0.5,0.1c0.2,0.1,0.3,0.1,0.5,0.2l1.6,0.7C74.7,4.2,76.8,5.1,78.7,6.4z"/>
						<path class="st1" d="M53,4.6c1-0.5,2-1,3-1.4c1-0.4,2.1-0.7,3.1-0.9c2.1-0.4,4.4-0.3,6.5,0.2c0.5,0.1,1,0.3,1.6,0.4
							c0.6,0.2,1.2,0.2,1.7,0.2c0.6,0.1,1,0.1,1.5,0.3L72,4.2c2,0.9,4.1,1.8,5.9,3l0.5-0.8c-1.9-1.2-4-2.2-6-3.1l-1.5-0.7
							c-0.6-0.3-1.2-0.4-1.8-0.4c-0.6-0.1-1.1-0.1-1.6-0.2C67,2,66.4,1.8,65.9,1.7C63.6,1.2,61.3,1,59,1.4c-1.1,0.2-2.2,0.5-3.3,0.9
							c-1.1,0.4-2.1,0.9-3.1,1.4L53,4.6z M53,5.2l-1-1.7c0.5-0.3,1.1-0.6,1.6-0.8l0.8-0.4L55.2,2c1.1-0.5,2.3-0.8,3.5-1
							c2.4-0.4,4.9-0.3,7.3,0.2c0.3,0.1,0.6,0.1,0.9,0.2l0.8,0.2c0.4,0.1,1,0.1,1.6,0.2c0.3,0,0.6,0.1,1,0.1c0.2,0,0.4,0.1,0.5,0.2
							L71,2.2l0.2,0.1L72.8,3C74.9,4,77,5,79.1,6.3L78,7.9c-1.9-1.2-3.9-2.2-6-3.1l-1.6-0.7L70.2,4l-0.1-0.1c-0.1,0-0.2-0.1-0.3-0.1
							c-0.2,0-0.5-0.1-0.7-0.1c-0.5-0.1-1.1-0.1-1.8-0.2l-0.9-0.2c-0.3-0.1-0.5-0.1-0.8-0.2c-2.1-0.5-4.3-0.6-6.5-0.2
							C58,3.1,57,3.4,56,3.8l-0.8,0.3l-0.8,0.4C53.9,4.7,53.4,4.9,53,5.2z"/>
					</g>
					<g>
						<path d="M79.1,6.1c0.8,0.5,1.6,1.1,2.3,1.7l2.1,1.8l1.9,2.2l0.5,0.5c0.2,0.2,0.3,0.4,0.5,0.6c0.3,0.4,0.6,0.9,0.8,1.3
							c1,1.8,1.5,3.8,1.7,5.8c0.1,1,0,2.1-0.2,3.1c-0.1,0.5-0.3,1.1-0.7,1.6c-0.3,0.5-0.8,1-1.4,1.4l-0.3,0.2c0,0,0,0.1,0,0.3
							l0.1,0.6c0.1,0.5,0.2,1,0.2,1.6c0,0.6-0.1,1.2-0.3,1.8l-2.2-0.8c0.2-0.6,0.2-1.3,0-2.1c0-0.2-0.1-0.5-0.1-0.7
							c0-0.3-0.1-0.6,0-1.1c0-0.2,0.1-0.4,0.2-0.7c0.1-0.2,0.2-0.4,0.4-0.6c0.1-0.1,0.2-0.2,0.3-0.2l0.3-0.2l0.2-0.1l0.1,0
							c0.4-0.2,0.8-0.8,0.9-1.5c0.2-0.7,0.2-1.6,0.2-2.4c-0.1-1.7-0.6-3.4-1.4-4.8c-0.2-0.4-0.4-0.7-0.7-1c-0.1-0.2-0.2-0.3-0.4-0.5
							l-0.5-0.5l-1.8-2l-2-1.7c-0.6-0.5-1.3-1-2-1.5L79.1,6.1z"/>
					</g>
				</g>
				<g>
					<g>
						<path d="M10.7,80.8l1.4,0.1c-0.1,3.2,0,6.4,0.2,9.6c0.1,1.6,0.2,3.2,0.3,4.8c0.1,1.6,0.4,3.1,0.7,4.7c0.3,1.6,0.7,3.1,1.1,4.7
							c0.2,0.8,0.4,1.6,0.5,2.4l0.5,2.4l1.9,9.5l0,0l-1.4,0.4l0-0.1l-1.9-9.5c-0.3-1.6-0.6-3.2-1-4.7c-0.4-1.6-0.8-3.1-1.1-4.7
							c-0.3-1.6-0.6-3.2-0.8-4.9c-0.1-1.6-0.2-3.2-0.3-4.9C10.7,87.3,10.5,84,10.7,80.8z"/>
						<path class="st1" d="M17,118.7l-1.9-9.4c-0.3-1.6-0.6-3.1-1-4.7c-0.4-1.6-0.8-3.1-1.1-4.6c-0.3-1.5-0.6-3.1-0.7-4.7
							c-0.1-0.8-0.1-1.6-0.2-2.4c-0.1-0.8-0.1-1.6-0.1-2.4c-0.1-3.2-0.3-6.3-0.2-9.5l-0.9,0c-0.1,3.2,0.1,6.4,0.2,9.6
							c0,0.8,0.1,1.6,0.1,2.4c0.1,0.8,0.1,1.6,0.2,2.4c0.1,1.6,0.4,3.2,0.8,4.8c0.3,1.6,0.7,3.1,1.1,4.7c0.4,1.5,0.7,3.1,1,4.7
							l1.9,9.4L17,118.7z M17.6,119.1l-1.8,0.5l-0.1-0.4l-1.9-9.6l-0.5-2.4c-0.2-0.8-0.3-1.6-0.5-2.3c-0.4-1.6-0.8-3.1-1.1-4.8
							c-0.3-1.6-0.6-3.3-0.8-4.9c-0.1-1.6-0.2-3.3-0.3-4.9c-0.1-3.2-0.3-6.5-0.2-9.8l1.9,0.1c-0.1,3.2,0,6.4,0.2,9.7
							c0.1,1.6,0.2,3.2,0.3,4.8c0.1,1.6,0.4,3.1,0.7,4.7c0.3,1.6,0.7,3.1,1.1,4.7c0.2,0.8,0.4,1.6,0.5,2.4l0.5,2.4l1.9,9.5
							L17.6,119.1z"/>
					</g>
					<g>
						<path d="M22.1,158.1l1.4-0.2l0.5,4.4l0.1,1.1l0.1,0.5c0,0.1,0,0.2,0,0.3c0,0.1,0,0.2,0,0.3c0,0.4-0.1,0.8-0.2,1.2
							c0,0.1-0.1,0.5-0.1,0.8c0,0.3,0,0.7,0,1l0,0.2c0,0,0,0.1,0,0.1l-0.1,0.2l-0.2,0.4l-0.2,0.4c-0.1,0.1-0.3,0.2-0.5,0.2
							c0,0-0.1,0-0.1,0c0,0,0,0,0,0l0-0.1l0-0.2l0-0.2c0-0.1-0.3,0-0.7-0.3l-0.1,0l0,0l0,0l0-0.1l0-0.3c0-0.1,0-0.3,0-0.3l0,0
							c0,0-0.1,0-0.2,0c-0.1,0-0.3,0-0.4,0c-0.3,0-0.6,0.1-0.9,0.1c-0.6,0.1-1.2,0.3-1.7,0.5c-1.2,0.4-2.3,0.8-3.4,1.3l-1.7,0.7
							l-0.9,0.4c-0.2,0.1-0.1,0-0.3,0.2L12,171c-1,0.7-2,1.4-3,2.2c-0.5,0.4-0.9,0.8-1.4,1.2l-0.3,0.3l-0.2,0.1c0,0,0,0-0.1,0.1
							l-0.2,0.3c-0.1,0.1-0.2,0.3-0.2,0.4c-1.2,2.3-3.4,4.2-5.8,5.2l-0.5-1.3c2.2-0.8,4-2.5,5.1-4.5c0.1-0.1,0.1-0.3,0.2-0.4
							l0.2-0.5c0.1-0.1,0.2-0.2,0.3-0.3l0.2-0.2l0.4-0.3c0.5-0.4,1-0.8,1.5-1.2c1-0.8,2-1.5,3.1-2.2l0.4-0.3l0.1-0.1
							c0.1,0,0.1-0.1,0.2-0.1l0.3-0.1l0.9-0.4l1.7-0.7c1.1-0.5,2.4-1,3.6-1.3c0.6-0.2,1.2-0.4,1.9-0.5c0.3-0.1,0.6-0.1,1-0.2
							c0.2,0,0.4,0,0.5,0c0.2,0,0.5,0,0.5,0c0.1,0,0.1,0.2,0.2,0.3l0,0.2l0,0.1c0,0,0,0.1,0.1,0c0.1,0,0.1,0,0.2-0.1l0-0.2l0-0.4
							c0-0.1,0-0.1,0-0.2l0.1-0.3c0.1-0.4,0.1-0.7,0.2-1c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0-0.2l-0.1-0.5l-0.1-1.1L22.1,158.1z"/>
						<path class="st1" d="M1,180.4c1.2-0.5,2.3-1.2,3.2-2.1c0.9-0.9,1.7-1.9,2.3-3.1c0.1-0.1,0.1-0.3,0.2-0.4
							c0.1-0.1,0.1-0.2,0.2-0.3c0.2-0.2,0.4-0.4,0.7-0.6c0.5-0.4,0.9-0.8,1.4-1.2c1-0.8,2-1.5,3-2.2l0.4-0.3c0,0,0.1,0,0.1-0.1
							l0.2-0.1l0.9-0.4l1.7-0.7c1.1-0.5,2.3-0.9,3.4-1.3c0.6-0.2,1.2-0.3,1.7-0.5c0.3-0.1,0.6-0.1,0.9-0.1c0.1,0,0.3,0,0.4,0
							c0.1,0,0.1,0,0.2,0c0,0,0,0,0,0l0,0.1l0,0.2l0,0.1l0,0.1l0,0l0.1,0.1c0.1,0.1,0.3,0.1,0.4,0.1c0.1,0,0.1,0.1,0.1,0.1l0,0.3
							l0,0.3l0,0.1c0,0.1,0.1,0.1,0.2,0c0.2,0,0.4-0.1,0.5-0.2l0.1-0.4l0.1-0.4l0-0.2c0,0,0-0.1,0-0.1l0-0.2c0-0.3,0-0.6,0-0.8
							c0-0.1,0-0.3,0.1-0.4l0.1-0.3c0.1-0.4,0.2-0.7,0.2-1.1c0-0.2,0-0.4,0-0.6l-0.1-0.5l-0.1-1.1l-0.5-4.3l-0.9,0.1l0.5,4.3
							l0.1,1.1l0.1,0.5c0,0.1,0,0.3,0,0.4c0,0.3-0.1,0.7-0.2,1l-0.1,0.4c0,0.1,0,0.2,0,0.3c0,0.2,0,0.4,0,0.6l0,0.3
							c0,0.1-0.2,0.1-0.2,0.1c0,0-0.1,0-0.1-0.1l0-0.1l0-0.3l0-0.3c0-0.1-0.1-0.2-0.2-0.2c0,0-0.1,0-0.2,0c-0.1,0-0.2,0-0.3,0
							c-0.2,0-0.3,0-0.5,0c-0.3,0-0.6,0.1-1,0.2c-0.6,0.1-1.2,0.3-1.8,0.5c-1.2,0.4-2.4,0.8-3.5,1.3l-1.7,0.7l-0.9,0.4l-0.2,0.1
							c-0.1,0-0.2,0.1-0.3,0.1l-0.4,0.3c-1,0.7-2,1.4-3,2.2c-0.5,0.4-1,0.8-1.4,1.2c-0.2,0.2-0.5,0.4-0.7,0.7
							c-0.1,0.1-0.2,0.1-0.2,0.2L6,174.5c-0.1,0.1-0.1,0.3-0.2,0.4c-0.5,1.1-1.3,2-2.1,2.8c-0.9,0.8-1.9,1.4-3,1.9L1,180.4z
							 M0.6,181.1L0,179.3c1.1-0.4,2.1-1,3-1.7c0.9-0.7,1.6-1.6,2.2-2.6c0.1-0.3,0.3-0.5,0.4-0.8l0.2-0.4c0.1-0.1,0.2-0.2,0.3-0.3
							l0.4-0.3c0.5-0.4,1-0.9,1.5-1.3c1-0.8,2.1-1.6,3.1-2.3l0.4-0.3l0.2-0.1l0.2-0.1c0.1,0,0.1-0.1,0.2-0.1l0.9-0.4l1.7-0.7
							c0.6-0.2,1.2-0.5,1.8-0.7c0.6-0.2,1.2-0.4,1.8-0.6c0.6-0.2,1.2-0.4,1.9-0.5c0.3-0.1,0.7-0.1,1-0.2c0.2,0,0.4,0,0.6,0
							c0.1,0,0.2,0,0.3,0l0.2,0l0.1,0c0.1,0,0.1,0.1,0.1,0.1c0,0,0,0.1,0,0.2c0,0,0.1,0,0.1,0v-0.1l0-0.2c0,0,0-0.1,0-0.1l0.1-0.3
							c0.1-0.4,0.1-0.7,0.2-1c0-0.2-0.1-0.6-0.1-1l-0.1-1.1l-0.6-4.5l1.9-0.2l0.6,4.5l0.1,1.1l0.1,0.6c0,0.1,0.1,0.5,0,0.7
							c0,0.5-0.1,0.9-0.2,1.3l-0.1,0.3c0,0.2-0.1,0.3-0.1,0.5c0,0.4,0,0.8,0,1.2l0,0.2c0,0.1,0,0.1-0.1,0.1l-0.1,0.2l-0.2,0.4
							c-0.1,0.1-0.1,0.2-0.2,0.4c-0.2,0.1-0.4,0.2-0.6,0.2c0,0-0.1,0-0.1,0c0,0,0,0,0,0l0,0l0-0.1c0,0,0-0.1,0-0.1c0,0-0.1,0-0.3,0
							c-0.1,0-0.2,0-0.3-0.1l-0.3-0.2l-0.1-0.9l0-0.1c0,0,0,0,0,0l0,0l0,0c0,0-0.1,0-0.1,0c-0.1,0-0.2,0-0.4,0
							c-0.3,0-0.6,0.1-0.8,0.1c-0.6,0.1-1.2,0.3-1.7,0.5c-0.6,0.2-1.2,0.4-1.7,0.6c-0.6,0.2-1.1,0.5-1.7,0.7l-1.7,0.7l-0.9,0.4
							c0,0,0,0,0,0l-0.2,0.1l-0.4,0.3c-1,0.7-2,1.4-3,2.2c-0.5,0.4-0.9,0.8-1.4,1.2l-0.3,0.3c0,0,0,0-0.1,0.1
							c-0.1,0.3-0.3,0.6-0.5,0.9c-0.7,1.2-1.6,2.3-2.6,3.2C3.1,180,1.9,180.7,0.6,181.1z"/>
					</g>
					<g>
						<path d="M21.6,158l-0.9-7.5l-0.4-3.8c-0.1-1.3-0.3-2.5-0.4-3.8l-0.2-3.8l-0.1-1.9c0-0.8,0.1-1.4,0.1-2.1
							c0.1-0.6,0.1-1.2,0.1-1.7c0-0.3,0-0.5-0.1-0.7c-0.1-0.2-0.1-0.4-0.2-0.7l-1.5-3.6l-2.5-8.7l2.3-0.6l2.5,8.6l1.4,3.5
							c0.1,0.2,0.3,0.7,0.4,1.1c0.1,0.4,0.1,0.8,0.1,1.2c0,0.8-0.1,1.4-0.1,2.1c-0.1,0.6-0.1,1.2-0.1,1.7l0.1,1.9l0.2,3.8
							c0.1,1.3,0.2,2.5,0.4,3.8l0.4,3.8l0.9,7.5L21.6,158z"/>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_1_" d="M244.7,61.2l4.4,12.6l2.2,6.3l1.1,3.1l0.5,1.6l0.3,0.8l0.1,0.4l0.1,0.2l0,0.1l0,0l0,0l0,0l0,0
								c0,0,0,0,0-0.1l0.3,0.1l0.3,0.1l0.3,0.1l0.3,0.1l1.3,0.2l-9.1-26.3L244.7,61.2z"/>
						</defs>
						<clipPath id="SVGID_00000031168779473177205100000001117058571633928097_">
							<use xlink:href="#SVGID_1_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000031168779473177205100000001117058571633928097_);">
							<rect x="248.1" y="60.4" transform="matrix(0.9448 -0.3277 0.3277 0.9448 -9.0041 85.3587)" width="1.4" height="17.9"/>
							<path class="st1" d="M252.1,77.6l-5.8-16.7l-0.9,0.3l5.8,16.7L252.1,77.6z M252.7,77.7l-1.8,0.6l-6-17.2l1.8-0.6L252.7,77.7z
								"/>
						</g>
						<g style="clip-path:url(#SVGID_00000031168779473177205100000001117058571633928097_);">
							<polygon points="268.5,97.8 268.9,97.3 269.2,96.9 269.4,96.6 297.6,116.8 297.4,117.1 296.7,118.1 295.9,119.1 							"/>
							<path class="st1" d="M297.3,116.7l-27.8-19.9l-0.5,0.8l27.3,20.6l0.9-1.3L297.3,116.7z M297.9,116.8l-0.3,0.4l-0.5,0.7
								l-0.5,0.7l-0.5,0.7l-0.5,0.7l-27.4-22l0.5-0.6l0.4-0.6l0.3-0.4L297.9,116.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000031168779473177205100000001117058571633928097_);">
							<path d="M267.9,98.2l-13.6-11.2l-0.8-0.7l-0.1,0l0,0c0,0.1,0,0.1,0,0.1l0,0l0,0l0-0.1l0-0.1l-0.1-0.3l-0.4-1.1l-0.7-2.1
								l-1.5-4.3l2.2-0.8l3,8.6l0.2,0.5l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0.1l0.2,0.2l0.4,0.3l1.8,1.3l3.6,2.6l7.2,5.1l-0.4,0.5
								l-0.3,0.4l-0.3,0.4l-0.3,0.4L267.9,98.2z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000029751717964735009910000014050709177658235804_" d="M259.3,101.1l-6.7,0.1l-0.8,0l-0.2,0l-0.2,0l-0.3,0
								l-0.3,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2-0.1l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0
								l0,0l0,0l-0.1-0.1l0,0c0,0,0,0,0,0l0,0l0,0l-0.1-0.1l0,0l0,0l-0.2-0.5l1.2-2.1l-0.1-0.1l-0.1-0.2l-0.1-0.1l0,0l0,0l0,0
								l-0.1-0.2l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0-0.2l0-0.2l0-0.1l0,0l0,0l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2v0l0-0.3l0-0.5l-0.2-0.1l-0.2-0.1l-0.1,0l-0.1,0l0,0l0,0
								l0,0l-0.1-0.1l-0.2-0.1l-0.2-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0-0.1l-0.1-0.2l0-0.1l0,0l0,0l0,0l-0.1-0.2l0,0l0,0l0-0.1l0-0.1
								l0,0l0,0l0,0l0-0.2l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0.1-0.2l0,0l0,0l0,0l0,0l0-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.2-0.1l0.3-0.1l0.1,0l0.1,0l0,0
								l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.3,0.1l0.3,0.1l0.3,0.1l0.3,0.1l1.3,0.2l-0.5,0.7l-0.2,0.2l-0.2,0.2l-0.2,0.2
								l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3,0.1l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0.5,0.3l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0
								l0,0.4l-0.1,1.1l0,0.6l0,0.1l0,0.1c0,0,0,0,0,0l0,0l0,0l-0.1,0.2l-0.2,0.3l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.1
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0v0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0.2,0.3l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.2l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1
								l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0.2l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0
								l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0L252,99L252,99l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l0,0l0,0l-0.1,0l-0.1,0
								l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.3,0.1l-0.1,0l0,0l0,0l0,0l0.1,0l0,0l0.1,0l0,0l0,0l0,0l0-0.1c0,0,0-0.1,0.1-0.1
								c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0-0.1c0,0,0-0.1,0-0.1
								s0-0.1,0-0.1c0,0,0-0.1-0.1-0.1c0,0,0,0,0,0l0,0l0,0l0.1,0.1l0.2,0.3l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.2,0l0.2,0l0.2,0
								l0.2,0l0.4,0l7-0.1L259.3,101.1z"/>
						</defs>
						<clipPath id="SVGID_00000015317020045595767870000007785673014892272007_">
							<use xlink:href="#SVGID_00000029751717964735009910000014050709177658235804_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000015317020045595767870000007785673014892272007_);">
							<rect x="270.6" y="74.7" transform="matrix(0.9448 -0.3276 0.3276 0.9448 -8.6966 98.4726)" width="34.7" height="0.7"/>
							<path class="st1" d="M271.8,80.9l32.3-11.2l-0.2-0.4l-32.3,11.2L271.8,80.9z M271.5,81.3l-0.3-0.9l33.2-11.5l0.3,0.9
								L271.5,81.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000015317020045595767870000007785673014892272007_);">
							<path d="M250.7,92.5l1.4,0l-0.1,1.3l0,0.1l0,0c0,0,0,0,0,0l0,0l0,0l-0.1,0.1l-0.1,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.2l-0.1,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0
								l0,0l0,0l0,0.1l0.1,0.1l0.1,0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0
								l0.2,0l0.3,0l0.6,0l2.2,0l4.5,0l0,1.4l-4.5,0l-2.2,0l-0.6,0l-0.3,0l-0.3,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.3
								l-0.1-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l-0.1-0.2l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0
								l-0.1-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.2l0.1-0.2l0-0.1
								l0-0.1l0.1-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.3l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0L250.7,92.5z"/>
							<path class="st1" d="M259,99.5l-4.4,0l-2.2,0l-0.6,0l-0.3,0l-0.3,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l-0.2-0.4l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.2-0.1l0.3-0.1l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2l-0.1-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.2l0.2-0.3l0.1-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0-0.2l0-0.3l0-0.6l-0.9-0.1l0,0.6l0,0.2l0,0.1l0,0l0,0l0,0
								c0,0,0,0,0,0l0,0l0,0l-0.1,0.2l-0.1,0.3l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.3l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2
								l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0.2l0,0.2l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0.1,0.2l0.1,0.2l0,0l0,0l0,0.1l0.1,0.1
								l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0
								l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.1,0l-0.2,0l-0.1,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l0.1,0.1l0.1,0.3l0.1,0.2l0,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0.1,0.1l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.2,0l0.2,0l0.2,0l0.1,0l0.3,0l0.3,0l0.6,0l2.2,0l4.4,0
								L259,99.5z M259.3,99l0,1.9l-4.5,0l-2.3,0l-0.6,0l-0.3,0l-0.3,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1-0.1l0-0.1
								l0-0.1l-0.1-0.1l-0.1-0.3l-0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0-0.1,0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								c0,0,0,0,0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.1-0.1l0.1,0l0.3-0.1l0.1,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l0-0.1l0,0l0-0.1l-0.1-0.2l-0.1-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0.1-0.2
								l0.1-0.2l0.1-0.2l0.1-0.2L250,94l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0,0l0,0l0,0l0,0v0v0l0,0l0.1-0.9l1.9-0.2l-0.1,1.4l0,0.3
								l0,0c0,0,0,0,0,0l0,0l0,0l0,0.1l-0.1,0.1l-0.2,0.3l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0.1l0,0.1l0,0l0,0
								l0,0l0,0l0,0v0l0,0l0,0.1l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0v0v0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.3,0.4
								l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1
								l-0.2,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0.1l0.1,0.1l0.1,0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0.1,0l0.2,0l0.2,0l0.3,0l0.6,0l2.3,0L259.3,99z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000015317020045595767870000007785673014892272007_);">
							<path d="M250.2,92.5l-0.2-0.1l-0.3-0.1l-0.1-0.1l0,0l0,0l-0.1,0l-0.2-0.2l-0.1-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0-0.1l-0.1-0.2
								l-0.1-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0-0.3l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0
								l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.3l0,0l0,0l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1
								l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.2-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2-0.1l0.2,0l0.1,0l0,0l0,0l0,0l0.1,0
								l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1-0.1l0,0l0,0l0.1-0.1l0,0l0,0l0.1-0.1l0.2-0.1l0.2-0.2l0.1-0.1l0.1-0.1l0.2-0.2
								l0.1-0.1l0,0l0,0c0,0.1,0,0.1,0,0.1l0,0l0,0l0,0l1-0.4l16.6-5.8l0.4,1.2l-8.3,2.9l-4.2,1.4l-2.1,0.7l-0.5,0.2l-0.3,0.1
								l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.3,0.5l-0.2,0.3l-0.2,0.3l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.2
								l-0.3,0.2L254,89l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.1,0l0,0l0,0l-0.2,0.1l0,0l0,0
								l-0.1,0l-0.2,0.1l-0.4,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0.3,0.2l0.1,0.1l0,0l0,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0l0,0l0.1,0.1l0.1,0.1
								l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0.3l0,0l0,0l0,0.1l0,0.1L250.2,92.5z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000154403321368531409020000005728645834715262638_" d="M268.1,65.7l-12.6,17.7l-1.6,2.2l-0.2,0.3l-0.2,0.2
								l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0.1l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0
								l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.3,0.1l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l0,0
								l0,0l-0.1,0l-0.1,0.1l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.2l-0.1,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0.1l-0.1,0.2l0,0.1l0,0l0,0l0,0l0,0.2l0,0.1l0,0l0,0l0,0l0,0.2l0,0.2l0,0.2l0,0.2
								l0,0.2l0,0.2l0,0.1l0,0.1l0.1,0.1l0.1,0.3l0,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0l0.1,0l0.1,0.1l0.2,0.1l0.2,0.1
								l-0.1,0.8l0,0l0,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.2l0,0.3l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.1l0,0l0,0l0,0.2l0,0.1l0,0l0,0l0.1,0.2l0.3,0.6l-0.2,0.1l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1c0,0-0.1,0.1-0.1,0.1c0,0.1-0.1,0.1-0.1,0.2
								c0,0.1-0.1,0.1-0.1,0.2c0,0.1,0,0.2,0,0.3c0,0.1,0,0.2,0,0.2c0,0.1,0,0.1,0.1,0.2c0,0.1,0.1,0.2,0.1,0.2l0,0.1l0.1,0.1
								l0.2,0.4l0,0.1l0,0.1l0,0.1l0,0l0,0c0,0,0,0,0,0l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0l0.1,0l0.1,0
								l0.1,0l0.2,0.1l0.2,0l0.1,0l0,0l0,0c0.1,0.1-0.2-0.1,0.3,0.1l2-2.4l-0.7,0l-0.3,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l0,0l0,0l0,0l0,0l0,0l-0.2-0.4l0,0c0,0,0,0,0,0.1c0,0.1,0,0.1,0.1,0.2c0,0.1,0,0.1,0,0.2c0,0.1,0,0.2,0,0.3
								c0,0.1-0.1,0.2-0.1,0.2c0,0.1-0.1,0.1-0.1,0.2c0,0-0.1,0.1-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0.3-0.1l0.3-0.1l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0L252,99l0.1-0.1
								l0.1-0.1l0,0l0,0l0-0.1l0.1-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0,0l0,0c0,0,0,0,0,0l0,0
								l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l0-0.1
								l-0.1-0.1l-0.2-0.3l-0.2-0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0h0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0v0l0,0
								l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.3-0.5l0,0c0,0,0,0,0,0l0,0l0-0.1l0-0.2l0-0.3l0.1-0.7l0-0.3l0-0.2l0-0.1l0,0l0,0l0-0.3l0-0.1c0,0,0,0,0,0l0,0l0,0
								l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0
								l-0.1,0l-0.1,0l-0.1,0l-0.2-0.1l0,0l0-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.2-0.1l0.2-0.1
								l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.2-0.3
								l0.4-0.6l0.8-1.2l13.2-18.5L268.1,65.7z"/>
						</defs>
						<clipPath id="SVGID_00000148634159115239081930000008373658493646441350_">
							<use xlink:href="#SVGID_00000154403321368531409020000005728645834715262638_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000148634159115239081930000008373658493646441350_);">
							<polygon points="268.4,66.2 269.6,67 261.1,78.9 256.8,84.8 255.8,86.3 255.2,87.1 255.1,87.3 254.9,87.5 254.8,87.7 
								254.6,87.8 254.4,88 254.2,88.2 254.1,88.4 253.9,88.5 253.7,88.7 253.6,88.7 253.6,88.8 253.5,88.8 253.3,88.9 253.2,89 
								253.1,89.1 253,89.1 252.9,89.2 252.8,89.3 252.6,89.3 252.6,89.3 252.5,89.4 252.4,89.4 252.3,89.4 252.2,89.5 252.1,89.5 
								252,89.5 252,89.5 251.7,89.6 251.7,89.6 251.6,89.6 251.6,89.6 251.6,89.6 251.6,89.6 251.5,89.6 251.5,89.6 251.5,89.7 
								251.5,89.7 251.4,89.7 251.3,89.7 250.6,88.6 250.7,88.5 250.9,88.4 250.9,88.4 251,88.4 251,88.3 251.1,88.3 251.2,88.3 
								251.3,88.2 251.3,88.2 251.5,88.2 251.7,88.2 251.7,88.1 251.7,88.1 251.8,88.1 251.9,88.1 251.9,88.1 251.9,88.1 252,88.1 
								252,88 252.1,88 252.1,88 252.2,88 252.2,87.9 252.3,87.9 252.4,87.8 252.5,87.8 252.6,87.7 252.6,87.7 252.6,87.7 
								252.7,87.6 252.8,87.6 252.8,87.6 253,87.5 253.1,87.3 253.3,87.2 253.4,87 253.5,86.9 253.7,86.7 253.8,86.6 254,86.4 
								254.1,86.2 254.6,85.5 255.7,84 259.9,78.1 							"/>
							<path class="st1" d="M251.3,89.4L251.3,89.4l0.2-0.1l0,0l0,0l0,0l0.1,0l0.2,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1
								l0.1-0.1l0.1,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.2-0.1l0.2-0.1l0.2-0.2l0.2-0.2l0.1-0.1l0.1-0.1l0.2-0.2l0.1-0.1l0.1-0.1l0.2-0.2
								l0.2-0.2l0.1-0.2L255,87l0.1-0.2l0.5-0.7l1-1.5l4.2-5.9l8.4-11.7l-0.7-0.5l-8.4,11.7l-4.2,5.9l-1,1.5l-0.5,0.7l-0.1,0.2
								l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1
								l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.2,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0
								l-0.1,0.1L251.3,89.4z M251.4,90l-1.2-1.5l0.1-0.1l0.1-0.1l0.1,0l0,0l0,0l0.2-0.1l0.1,0l0,0l0,0l0.2-0.1l0,0l0,0l0,0l0.1,0
								l0.2,0l0.2,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.5-0.7l1.1-1.5l4.3-6l8.6-12.1
								l1.6,1.1L261.3,79l-4.3,6l-1.1,1.5l-0.6,0.8l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0
								l-0.1,0l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.3,0.1l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0
								l0,0l0,0L251.4,90L251.4,90z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000148634159115239081930000008373658493646441350_);">
							<rect x="268.9" y="93.1" transform="matrix(0.9837 -0.1798 0.1798 0.9837 -12.1777 52.9967)" width="34.7" height="1.2"/>
							<path class="st1" d="M303,90.2l-33.6,6.1l0.1,0.7l33.6-6.1L303,90.2z M303.4,89.7l0.3,1.6l-34.6,6.3l-0.3-1.6L303.4,89.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000148634159115239081930000008373658493646441350_);">
							<path d="M269.2,97.8l-17.3,3.2l-1.1,0.2l-0.1,0l0,0c-0.2-0.1-0.2-0.1-0.2-0.1l0,0l0,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1-0.1c0,0,0,0,0,0l0,0l0,0l0,0l-0.1-0.1
								l-0.1-0.2l-0.1-0.2l-0.1-0.2l0-0.1l0-0.1c0,0,0-0.1-0.1-0.1c0,0,0-0.1,0-0.1c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0-0.2
								c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0.1-0.2c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1l0.1-0.1l0,0l0.1,0l0.1,0l0,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2-0.1l0.2-0.1l0,0l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l0-0.1l0,0l0,0l-0.1-0.2l0-0.1
								l0-0.1l-0.1-0.2l0-0.2l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0.1-0.3l0.1-0.3
								l0.1-0.3l0.1-0.2l0.1-0.3l0-0.6l0-0.2v0v0l-0.2-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.4-0.2l0,0c0,0,0,0,0,0l0,0l0,0
								l0-0.1l-0.1-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0-0.2l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.2l0-0.1l0-0.1
								l0.1-0.2l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l1.4,1.9l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.2,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0
								l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0.2l0,0.1l0,0.1l0,0.7l0,0.5
								l0,0.4l0,0.2l0,0.1l0,0l0,0c0,0,0,0,0,0l-0.1,0.1l-0.2,0.4l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l0,0.1l0,0l0,0
								l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0v0v0l0,0l0,0l0,0l0,0l0,0l0,0v0h0
								l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.3,0.4l0.1,0.2l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0
								l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1v0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0
								l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.1,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0-0.1
								c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1,0-0.2
								c0-0.1,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1-0.1-0.1c0-0.1,0-0.1,0-0.1l0,0l0,0.1l0.1,0.2l0.1,0.2l0,0l0,0l0,0l0,0l0,0
								l0.1,0l0.2,0l0.2,0l0.2,0l0.2,0l0.9,0l0.1,0l0.1,0l0.1,0l0.3,0l0.5-0.1l2.2-0.4l4.3-0.8l8.7-1.6L269.2,97.8z"/>
						</g>
					</g>
					<g>
						<defs>
							<polygon id="SVGID_00000016766350335999303030000015148668890865136001_" points="258.5,143.9 250.7,101.2 252.7,98.8 
								260.8,143.5 							"/>
						</defs>
						<clipPath id="SVGID_00000033328116122322545950000015804063046618981306_">
							<use xlink:href="#SVGID_00000016766350335999303030000015148668890865136001_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000033328116122322545950000015804063046618981306_);">
							<polygon points="256,47.7 255.3,47.7 254.6,47.6 254,47.6 253.4,47.6 252.3,47.5 251.2,47.5 251.8,47.5 252.1,82.2 
								251.5,82.2 251.8,82.2 252.1,82.2 252.4,82.2 252.8,82.2 							"/>
							<path class="st1" d="M251.9,81.9l-0.3-34.2l-0.4,0l0.7,0l0.7,0l0.7,0l0.8,0L252.3,82L251.9,81.9l-0.4,0L251.9,81.9z
								 M252.3,82.4l-0.8,0l0.4,0L252.3,82.4l0.2,0l0.3,0l0.3,0l0.3,0l5-34.8l-0.6-0.1l-0.6-0.1l-1.1-0.1l-1-0.1l-0.9-0.1l-0.8,0
								l-0.8,0l-0.8,0l-0.7,0l0.8,0L252.3,82.4z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000033328116122322545950000015804063046618981306_);">
							<rect x="256.3" y="114.5" transform="matrix(0.9837 -0.1798 0.1798 0.9837 -19.0207 48.3027)" width="1.4" height="29.2"/>
							<path class="st1" d="M260.1,143.2l-5.2-28.3L254,115l5.2,28.3L260.1,143.2z M260.6,143.5l-1.9,0.3l-5.3-29.2l1.9-0.3
								L260.6,143.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000033328116122322545950000015804063046618981306_);">
							<path d="M253.2,114.8l-1.3-7.3l-0.7-3.6l-0.3-1.8l-0.1-0.5l0-0.2l0-0.1l0-0.1c-0.3-0.1-0.2-0.1-0.2-0.1l0,0l0,0l0,0l0.2-1.1
								l3.5-17.2l-0.5-0.1l-0.4-0.1l-0.4,0l-0.3,0l-0.3,0l-0.3,0l-0.5,0l1,0l0.1,8.8l0,4.4l0,2.2l0,0.5l0,0.3l0,0.1l0,0l0,0l0,0l0,0
								l0,0.1l0.2,0.9l2.7,14.6L253.2,114.8z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000099659252773964674370000005746355792225088959_" d="M245.2,71.1l2.8,15.3l1.4,7.6l0.7,3.8l0.3,1.9
								l0.2,1l0.1,0.5l0,0.2l0,0.1l0,0.1l0,0l0,0l0,0c0.2-0.1,0.2-0.1,0.2-0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0
								l0,0l0,0l0.1,0l0.1,0l0.1,0.1l0.2,0.1l0.3,0.1l1.3,0.5l-5.8-32L245.2,71.1z"/>
						</defs>
						<clipPath id="SVGID_00000045583738609684587770000002146250105840339846_">
							<use xlink:href="#SVGID_00000099659252773964674370000005746355792225088959_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000045583738609684587770000002146250105840339846_);">
							<rect x="247.6" y="70.9" transform="matrix(0.9837 -0.1797 0.1797 0.9837 -10.5758 45.9504)" width="1.4" height="20.9"/>
							<path class="st1" d="M250.6,91.4l-3.7-20.3l-0.9,0.2l3.7,20.3L250.6,91.4z M251.1,91.6l-1.9,0.3l-3.8-20.9l1.9-0.3
								L251.1,91.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000045583738609684587770000002146250105840339846_);">
							<polygon points="261.7,117.2 262.3,116.8 262.6,116.5 263.1,116.2 263.4,115.9 284.8,143.2 284.5,143.5 283.5,144.2 
								282.5,145 281.9,145.4 281.1,146 							"/>
							<path class="st1" d="M284.6,143.1l-21.1-26.9l-0.2,0.2l-0.7,0.5l20.3,27.5l1-0.8l0.5-0.4L284.6,143.1z M285.1,143.3l-0.5,0.4
								l-0.5,0.4l-0.5,0.4l-0.7,0.5l-0.8,0.6l-1.1,0.7l-0.6,0.4l-0.8,0.5l-0.8,0.5l-1,0.6l-17.5-30.5l0.4-0.2l0.3-0.2l0.5-0.3
								l0.4-0.3l0.3-0.2l0.5-0.3l0.3-0.2l0.5-0.4L285.1,143.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000045583738609684587770000002146250105840339846_);">
							<path d="M258.3,118.8l-6.8-16.2l-0.4-1l0-0.1l0,0c-0.2,0.2-0.2,0.2-0.2,0.2l0,0l0,0l0-0.1l0-0.2l-0.1-0.3l-0.2-1.3l-0.5-2.6
								l-1-5.2l2.3-0.4l1.9,10.4l0.1,0.7l0,0l0,0l0,0c0,0,0,0,0,0l0,0.1l0.1,0.1l0.2,0.2l0.3,0.4l1.4,1.7l2.7,3.5l5.4,6.9L263,116
								l-0.3,0.3l-0.3,0.2l-0.4,0.3l-0.5,0.3l-0.3,0.2l-0.3,0.2l-0.4,0.3l-0.5,0.3l-0.3,0.2l-0.4,0.2l-0.4,0.2L258.3,118.8z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000162341563055772736780000009433683929171251644_" d="M276.5,108.4l-15.4-1.8l-7.7-0.9l-1.9-0.2l-0.5-0.1
								l-0.3,0l-0.3,0l-0.3-0.1l-0.2,0l-0.2,0l-0.2-0.1l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1
								l0,0l0,0l-0.1-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0.1-0.1l0.2-0.4l0.1-0.1l0-0.1l0,0c0,0,0,0,0.1-0.1
								c0.1-0.1,0.1-0.2,0.2-0.2c0.1-0.1,0.2-0.1,0.3-0.2c0.1,0,0.2-0.1,0.2-0.1c0.1,0,0.2,0,0.2,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0.1l0.1,0l0.1,0.1l0.1,0.1l0.2,0.1l0,0l0,0l0.1,0l0.1,0.1l0.4,0.3l0.2,0.1l0,0c0,0,0,0,0,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1
								l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0.1l0.2,0.1l0.3,0.1l1.3,0.5L253,103l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l0,0l0,0l-0.1-0.1l-0.2-0.1l-0.4-0.3l-0.1,0l-0.1-0.1l0,0l-0.1-0.1l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0
								c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.2,0c0.1,0,0.2,0,0.2-0.1c0.1,0,0.1-0.1,0.2-0.1c0.1-0.1,0.2-0.1,0.2-0.2
								c0.1-0.1,0.1-0.2,0.1-0.2l0,0l0,0l-0.1,0.1l-0.1,0.2l-0.1,0.2l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0l0,0l0,0v0v0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0.1,0l0.2,0l0.2,0l0.5,0.1l1,0.1l8.1,1l16.1,1.9L276.5,108.4z"/>
						</defs>
						<clipPath id="SVGID_00000182491050611402408110000016320591811246375342_">
							<use xlink:href="#SVGID_00000162341563055772736780000009433683929171251644_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000182491050611402408110000016320591811246375342_);">
							<rect x="269.3" y="95.5" transform="matrix(0.9837 -0.1796 0.1796 0.9837 -12.5594 53.0512)" width="34.7" height="0.9"/>
							<path class="st1" d="M269.9,99.2l33.6-6.1l-0.1-0.5l-33.6,6.1L269.9,99.2z M269.5,99.6l-0.2-1.1l34.6-6.3l0.2,1.1L269.5,99.6
								z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000182491050611402408110000016320591811246375342_);">
							<rect x="265.4" y="95.5" transform="matrix(0.1175 -0.9931 0.9931 0.1175 129.5731 357.7887)" width="1.4" height="20.9"/>
							<path class="st1" d="M276.4,106.8l-20.5-2.4l-0.1,0.9l20.5,2.4L276.4,106.8z M276.8,106.3l-0.2,1.9l-21.1-2.5l0.2-1.9
								L276.8,106.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000182491050611402408110000016320591811246375342_);">
							<path d="M255.5,105.9l-2.6-0.3l-1.3-0.2l-0.7-0.1l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l0,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l0-0.1l0,0l0,0
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0.1-0.2l0.2-0.3l0.1-0.1l0,0l0,0l0,0c0,0,0.1-0.1,0.1-0.2c0-0.1,0.1-0.1,0.2-0.2c0.1-0.1,0.1-0.1,0.2-0.1
								c0.1,0,0.1-0.1,0.2-0.1c0.1,0,0.1,0,0.2-0.1s0.1,0,0.2,0c0.1,0,0.1,0,0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.2,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.3,0.2l0.3,0.2l0.1,0l0,0l0,0l0,0l0,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l0,0c-0.3,0.3-0.2,0.1-0.2,0.2l0,0l0,0l0,0l1.1-0.2l17.3-3.2
								l0.3,1.4l-8.7,1.6l-4.3,0.8l-2.2,0.4l-0.5,0.1l-0.3,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.5,0.4l-0.1,0.1l-0.2,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3-0.2l-0.3-0.2l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0.1,0
								l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0c0,0,0.1,0,0.1,0c0.1,0,0.1,0,0.2,0c0.1,0,0.1,0,0.2-0.1c0.1,0,0.1,0,0.2-0.1
								c0.1,0,0.1-0.1,0.2-0.1c0.1,0,0.1-0.1,0.1-0.2c0-0.1,0.1-0.1,0.1-0.2l0,0l0,0l0,0l-0.1,0.1l-0.2,0.3l-0.1,0.1l0,0h0h0l0,0
								l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.3,0l0.7,0.1l1.3,0.2l2.6,0.3L255.5,105.9z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000037675547868131273860000007578871013273092504_" d="M271.1,85.8l-11.9,9.3l-5.9,4.7l-1.5,1.2l-0.4,0.3
								l-0.2,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0,0l0,0l-0.4-0.2l-0.4-0.2l0,0l0,0L251,101l-0.2-0.1l-0.1-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0c0,0-0.1,0-0.1,0c-0.1,0-0.2,0-0.2,0c-0.1,0-0.2,0-0.2,0.1c-0.1,0-0.2,0.1-0.2,0.2c-0.1,0.1-0.2,0.2-0.2,0.2l-0.1,0.1
								l0,0l-0.1,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.1l0,0.1l0,0.1l-0.1,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.2,0.1l0.2,0.1l0.1,0l0,0l0,0l0,0c0.1,0.1,0.1,0.1,0.2,0.1l1.6-2.2l-0.5-0.1l-0.2,0l-0.2,0l-0.2,0
								l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0
								l0,0l0,0v0l0,0l0,0l0,0v0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0v0l0,0l0,0h0l0,0v0l0,0v0l0,0l0,0l0.2-0.4l0.1-0.1l0-0.1
								c0,0-0.1,0.1-0.1,0.2c-0.1,0.1-0.2,0.2-0.2,0.2c-0.1,0.1-0.2,0.1-0.2,0.1c-0.1,0-0.2,0.1-0.2,0.1c-0.1,0-0.2,0-0.2,0
								c0,0-0.1,0-0.1,0c0,0-0.1,0-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0.1,0.1l0.1,0l0.1,0l0.1,0.1l0.2,0.1l0.4,0.3l0.1,0.1
								l0.1,0l0,0l0.1,0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.4-0.3l0.8-0.6l6.2-4.9l12.4-9.8L271.1,85.8z"/>
						</defs>
						<clipPath id="SVGID_00000044869037859584294550000000907046453611912578_">
							<use xlink:href="#SVGID_00000037675547868131273860000007578871013273092504_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000044869037859584294550000000907046453611912578_);">
							<rect x="253.5" y="92.4" transform="matrix(0.7864 -0.6177 0.6177 0.7864 -1.197 182.7497)" width="20.3" height="1.4"/>
							<path class="st1" d="M256.1,99.6l15.8-12.4l-0.6-0.7l-15.8,12.4L256.1,99.6z M256.2,100.2l-1.2-1.5L271.2,86l1.2,1.5
								L256.2,100.2z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000044869037859584294550000000907046453611912578_);">
							<rect x="266" y="90.3" transform="matrix(0.924 -0.3824 0.3824 0.924 -13.1671 115.2476)" width="34.7" height="0.8"/>
							<path class="st1" d="M299,84L267.5,97l0.2,0.5l31.6-13.1L299,84z M299.4,83.5l0.4,1L267.3,98l-0.4-1L299.4,83.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000044869037859584294550000000907046453611912578_);">
							<path d="M267.4,98.1l-16.3,6.7l-1,0.4l-0.1,0l0,0c-0.1-0.1-0.1-0.1-0.2-0.1l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1
								l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0-0.1l0,0l0,0l-0.1-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0.1-0.2l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.3l0.1-0.1l0,0
								l0,0l0,0c0-0.1,0.1-0.1,0.1-0.2c0-0.1,0.1-0.1,0.2-0.2c0.1,0,0.1-0.1,0.2-0.1c0.1,0,0.1-0.1,0.2-0.1c0.1,0,0.1,0,0.2-0.1
								c0.1,0,0.1,0,0.2,0c0,0,0.1,0,0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.2,0.1l0,0
								l0,0l0,0l0,0l0,0l0.1,0.1l0.3,0.2l0.3,0.2l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0
								l0,0l-0.1,0l0,0l-0.1,0l3.8-3l1.5,1.9l-2,1.6l-1,0.8l-0.5,0.4l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l0,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l0,0l-0.1,0l-0.3-0.2l-0.3-0.2l-0.1-0.1l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0c0,0,0.1,0,0.1,0c0.1,0,0.1,0,0.2,0c0.1,0,0.1,0,0.2,0c0.1,0,0.1,0,0.1-0.1
								c0.1,0,0.1-0.1,0.2-0.1c0.1,0,0.1-0.1,0.1-0.2c0-0.1,0.1-0.1,0.1-0.2c0,0,0,0,0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.3l-0.1,0.1
								l0,0v0l0,0v0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1
								l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.3,0l0.6,0.1l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0
								l0.1-0.1l0.3-0.1l0.5-0.2l2-0.8l4.1-1.7l8.1-3.4L267.4,98.1z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000054248670309925196620000018363711132249647551_" d="M271.1,118.3l-14.5-4.2l-1.8-0.5l-0.9-0.3l-0.5-0.1
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2-0.1l-0.2-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1
								l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0v0l0,0l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.2-0.1l-0.2-0.1l-0.1,0l0,0l0,0l0,0l-0.2-0.1l0,0l0,0l0,0l-0.1-0.1l-0.2-0.1
								l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1-0.1l0-0.1l0,0l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0-0.1l-0.1-0.1l-0.1-0.1
								l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0-0.2l0,0l0,0v0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.2l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0.1-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1-0.1l0.1,0l0.1,0l0.1,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0c0,0,0,0,0.1,0.1l0.4,0.6c0,0,0.1,0.1,0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1c0,0,0,0.1,0.1,0.1c0,0,0,0.1,0.1,0.1c0,0,0,0.1,0,0.1l0,0l-0.3-0.4l-0.1-0.1l0,0
								l0,0l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.2-0.3l0.1-0.1l0,0l0,0l0,0c0,0,0,0.1-0.1,0.1c0,0,0,0.1-0.1,0.1
								c0,0,0,0.1,0,0.1c0,0.1,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.1-0.1c0,0,0,0,0,0l0,0l0,0l0-0.1l-0.2-0.4l-0.2-0.5l1.6-2.2l0.7,1.6
								l0,0l0.1,0.1l0.1,0.1l0.1,0l0.1,0.1l0.1,0.1l0,0l0.1,0.1l0.1,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1c0,0,0,0.1,0,0.1
								c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.2c0,0.1,0,0.1-0.1,0.2s0,0.1-0.1,0.2l0,0.1l0,0l-0.1,0.1l-0.1,0.1l0.1,0.2
								l0.1,0.1l0,0l0,0l0,0c0,0,0.1,0.1,0.1,0.1c0,0,0,0.1,0.1,0.1c0,0,0,0.1,0.1,0.1c0,0,0,0.1,0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.5,0.1l1.9,0.6
								l15.2,4.4L271.1,118.3z"/>
						</defs>
						<clipPath id="SVGID_00000088131497842808788720000001690862051986384041_">
							<use xlink:href="#SVGID_00000054248670309925196620000018363711132249647551_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000088131497842808788720000001690862051986384041_);">
							<polygon points="260.5,52.6 259.6,52.4 258.7,52.3 257.9,52.2 257.1,52.1 257.5,52.1 253.4,86.6 253,86.5 253.4,86.6 
								253.9,86.7 							"/>
							<path class="st1" d="M253.3,86.3l4-33.9l-0.3,0l1,0.1l1.1,0.2l-5.6,33.7L253.3,86.3l-0.3,0L253.3,86.3z M253.5,86.8l-0.6-0.1
								l0.3,0L253.5,86.8l0.3,0.1l0.4,0.1l7.9-34.3l-0.8-0.2l-0.7-0.1l-0.7-0.1l-0.6-0.1l-1.2-0.2l-1.1-0.1l0.6,0.1L253.5,86.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000088131497842808788720000001690862051986384041_);">
							<polygon points="251.7,110.9 253,110.3 253,110.4 253.1,110.5 253.2,110.6 253.3,110.7 253.3,110.8 253.4,110.9 253.5,110.9 
								253.5,111 253.6,111.1 253.7,111.1 253.7,111.2 253.8,111.2 253.9,111.3 253.9,111.3 253.9,111.3 253.9,111.3 253.9,111.3 
								254,111.3 254,111.3 254,111.3 254,111.3 254.1,111.4 254.5,111.5 256.9,112.2 261.8,113.6 271.5,116.5 271.1,117.8 
								261.4,115 256.5,113.5 254.1,112.8 253.8,112.7 253.6,112.7 253.5,112.7 253.4,112.6 253.4,112.6 253.4,112.6 253.3,112.6 
								253.3,112.6 253.2,112.6 253.1,112.5 253.1,112.5 253.1,112.4 253,112.4 252.8,112.3 252.7,112.2 252.7,112.1 252.6,112.1 
								252.5,112 252.4,111.9 252.4,111.8 252.3,111.7 252.1,111.6 252,111.4 251.9,111.3 251.8,111.1 							"/>
							<path class="st1" d="M271.3,116.7l-9.6-2.8l-4.8-1.4l-2.4-0.7l-0.6-0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0
								l-0.1,0l0,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1L252,111l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0l0,0l0,0l0.1,0
								l0.6,0.2l2.4,0.7l4.8,1.4l9.6,2.8L271.3,116.7z M271.7,116.3l-0.5,1.8l-9.9-2.9l-4.9-1.4l-2.5-0.7l-0.3-0.1l-0.1,0l-0.1,0
								l0,0l0,0l-0.1-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.2-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2
								l-0.1-0.2l-0.1-0.2l-0.1-0.2l-0.1-0.2l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l1.6-1l0.1,0.1l0,0.1l0,0l0.1,0.1l0.1,0.1l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0.3,0.1l2.5,0.7l4.9,1.4L271.7,116.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000088131497842808788720000001690862051986384041_);">
							<path d="M251.3,111.1L251.3,111.1L251.3,111.1l0.1,0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0L251.3,111.1l-0.1,0.1l0,0
								l0,0l-0.3-0.1l-0.3-0.1l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l-0.1,0l-0.1-0.1l-0.1,0l0,0l0,0l0,0l0,0l-0.2-0.1l0,0
								l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0
								l0,0l0,0v0l0-0.2l0-0.2l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0,0l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.6,0.7l0,0l0,0l0,0l0,0l0,0
								l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1c0,0,0,0,0,0l0,0l0,0l0,0
								l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0,0l0,0l0-0.1l0.2-0.4l0-0.1
								l0,0l0,0l0,0c0,0,0,0.1-0.1,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1l0,0.1l0,0.1v0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1-0.1l-0.3-0.2c0,0,0,0,0,0l0,0l0,0l0,0l0-0.1
								l-0.1-0.1l-0.2-0.5l-0.1-0.1l0-0.1l0,0c-0.2-0.1-0.1-0.1-0.2-0.1l0,0l0,0l0,0l0.3-1.1l4.5-17l-0.3-0.1l-0.3-0.1l-0.5-0.1
								l-0.4-0.1l-0.3,0l0.7,0.1l-1,8.7l-0.5,4.4l-0.3,2.2l-0.1,0.5l0,0.3l0,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0.2,0.6l0.4,1l0,0
								l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1l-0.1,0.1l0,0l0,0.1l-0.1,0.2l0,0l0,0v0l0,0l0,0l0,0v0l0,0
								l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1L253,109l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0.6,0.6L251.3,111.1z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000178908870371337269530000009913600568148096391_" d="M234.2,136.4l12.3-14.1l6.1-7l3.1-3.5l0.8-0.9
								l0.4-0.4l0.2-0.2l0.2-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.2-0.1
								l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0c-0.2-0.1-0.2-0.1-0.3-0.1l2-2.1l-0.6-0.1l-0.2,0l-0.2,0l-0.2,0l-0.1,0l0,0
								l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l0,0l0,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0.1l-0.1,0l-0.1,0l-0.1,0
								l-0.2,0.1l-0.2,0.1l-0.1,0l-0.1,0.1l-0.2,0.1l0,0l0,0l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.2,0.2l-3.2,3.7l-6.4,7.4l-12.8,14.7L234.2,136.4z"/>
						</defs>
						<clipPath id="SVGID_00000158721207168775664380000007378224151603821998_">
							<use xlink:href="#SVGID_00000178908870371337269530000009913600568148096391_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000158721207168775664380000007378224151603821998_);">
							<rect x="229.1" y="125.3" transform="matrix(0.6568 -0.754 0.754 0.6568 -12.0779 225.4484)" width="25.1" height="1.4"/>
							<path class="st1" d="M249.4,116.4L233.2,135l0.7,0.6l16.3-18.7L249.4,116.4z M249.3,115.7l1.4,1.3L234,136.2l-1.4-1.3
								L249.3,115.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000158721207168775664380000007378224151603821998_);">
							<rect x="276.5" y="101.8" transform="matrix(0.986 -0.1669 0.1669 0.986 -12.9472 50.4732)" width="34.7" height="1"/>
							<path class="st1" d="M310.6,99.1l-33.7,5.7l0.1,0.6l33.7-5.7L310.6,99.1z M311,98.6l0.2,1.4l-34.7,5.9l-0.2-1.4L311,98.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000158721207168775664380000007378224151603821998_);">
							<path d="M276.7,106l-17.3,2.9l-1.1,0.2l-0.1,0l0,0c0.2,0.1,0.2,0.1,0.3,0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0
								l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.2,0.3l-0.5,0.6l-1,1.2l-4.2,4.8l-1.8-1.5l4.2-4.8l1-1.2l0.5-0.6l0.3-0.3l0.2-0.2l0.2-0.2l0.1-0.1
								l0.1-0.1l0.2-0.2l0.2-0.2l0,0l0.1,0l0.1-0.1l0.1-0.1l0.1,0l0.1,0l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0
								l0.3-0.1l0.3-0.1l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.3,0l0.1,0l0.1,0l0.1,0l0.3,0l0.8,0.1l0,0l0,0l0,0c0,0,0,0,0,0
								l0.1,0l0.1,0l0.3,0l0.5-0.1l2.2-0.4l4.3-0.7l8.7-1.5L276.7,106z"/>
						</g>
					</g>
					<g>
						<defs>
							<polygon id="SVGID_00000003089699490689314090000003036388908603830698_" points="264.4,146 258.1,109.2 260.2,107.1 
								266.7,145.6 							"/>
						</defs>
						<clipPath id="SVGID_00000049206874998069103300000010425717072273641864_">
							<use xlink:href="#SVGID_00000003089699490689314090000003036388908603830698_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000049206874998069103300000010425717072273641864_);">
							<polygon points="258.9,55.6 260,55.6 261.1,55.7 262.2,55.7 263.1,55.8 264.1,55.9 265,56 266,56.1 266.9,56.2 267.4,56.3 
								262.3,90.6 261.8,90.5 261.1,90.4 260.3,90.4 260,90.3 259.6,90.3 259.2,90.3 258.7,90.3 							"/>
							<path class="st1" d="M262.1,90.3l5-33.8l-0.3,0l-1.2-0.2l-1.2-0.1l-1.2-0.1L262,56l-2.1,34.1l0.5,0l0.5,0l0.5,0.1l0.5,0.1
								L262.1,90.3z M262.4,90.9l-0.7-0.1l-0.5-0.1l-0.5-0.1l-0.5,0l-0.2,0l-0.3,0l-0.6,0l-0.6,0l-0.6,0l-0.3,0l-0.3,0l-1.9-35.1
								l0.8,0l0.8,0l0.7,0l0.7,0l0.7,0l0.7,0l0.7,0l0.7,0l0.7,0l0.6,0l1.3,0.1l1.3,0.1l1.3,0.2l0.7,0.1L262.4,90.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000049206874998069103300000010425717072273641864_);">
							<rect x="262.7" y="120.7" transform="matrix(0.9859 -0.1671 0.1671 0.9859 -18.5625 45.8893)" width="1.4" height="25.1"/>
							<path class="st1" d="M265.9,145.4l-4.1-24.4l-0.9,0.2l4.1,24.4L265.9,145.4z M266.5,145.7l-1.9,0.3l-4.3-25.2l1.9-0.3
								L266.5,145.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000049206874998069103300000010425717072273641864_);">
							<path d="M260.1,120.9l-1.1-6.3l-0.5-3.1l-0.3-1.6l-0.1-0.4l0-0.2l0-0.1l0,0c0.4,0.1,0.2,0.1,0.3,0.1l0,0l0,0l0,0l-0.1-1.1
								l-1.9-17.5l0.7-0.1l0.7,0l0.7,0l0.7,0l0.7,0l0.6,0l0.6,0.1l0.6,0.1l0.8,0.1l-1.3,8.7l-0.6,4.3l-0.3,2.2l-0.1,0.5l0,0.3l0,0.1
								l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0.1,0.8l2.1,12.6L260.1,120.9z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<polygon id="SVGID_00000073718980989643546420000014860987047005847951_" points="245.7,91.7 259.3,111.7 261.9,111.3 
								247.6,90.4 							"/>
						</defs>
						<clipPath id="SVGID_00000093885011410309706300000000603081746008030372_">
							<use xlink:href="#SVGID_00000073718980989643546420000014860987047005847951_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000093885011410309706300000000603081746008030372_);">
							<rect x="250.6" y="89.7" transform="matrix(0.8267 -0.5626 0.5626 0.8267 -11.5204 158.3375)" width="1.4" height="16.3"/>
							<path class="st1" d="M256.2,104.3l-9-13.3l-0.7,0.5l9,13.3L256.2,104.3z M256.8,104.2l-1.6,1.1l-9.3-13.7l1.6-1.1
								L256.8,104.2z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000093885011410309706300000000603081746008030372_);">
							<rect x="294" y="103.9" transform="matrix(0.2769 -0.9609 0.9609 0.2769 96.3472 370.5099)" width="0.7" height="34.7"/>
							<path class="st1" d="M310.8,125.8l-32.8-9.5l-0.1,0.4l32.8,9.5L310.8,125.8z M311.4,125.7l-0.2,0.9l-33.8-9.7l0.2-0.9
								L311.4,125.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000093885011410309706300000000603081746008030372_);">
							<path d="M277.4,116.9l-16.9-4.9l-1.1-0.3l-0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l0-0.1l-0.1-0.1l-0.1-0.2l-0.6-0.9l-1.2-1.7
								l-2.3-3.4l1.9-1.3l4.6,6.8l0.3,0.4l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0l0.3,0.1l0.5,0.2l2.1,0.6l4.2,1.2l8.5,2.4
								L277.4,116.9z"/>
						</g>
					</g>
					<g>
						<defs>
							<polygon id="SVGID_00000082361328854902582700000010853069326698657170_" points="252.6,135 259.3,111.7 261.9,111.3 
								254.9,135.6 							"/>
						</defs>
						<clipPath id="SVGID_00000114765593053711748230000014954739224527346309_">
							<use xlink:href="#SVGID_00000082361328854902582700000010853069326698657170_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000114765593053711748230000014954739224527346309_);">
							<rect x="272.3" y="91.4" transform="matrix(0.8267 -0.5627 0.5627 0.8267 -1.4196 178.8882)" width="34.7" height="0.7"/>
							<path class="st1" d="M275.6,101.5l28.2-19.2l-0.2-0.4l-28.2,19.2L275.6,101.5z M275.3,102l-0.5-0.7l29.1-19.8l0.5,0.7
								L275.3,102z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000114765593053711748230000014954739224527346309_);">
							<rect x="247.9" y="126.7" transform="matrix(0.2769 -0.9609 0.9609 0.2769 62.7553 338.1173)" width="16.3" height="1.4"/>
							<path class="st1" d="M254.2,135.2l4.4-15.4l-0.9-0.3l-4.4,15.4L254.2,135.2z M254.7,135.6l-1.8-0.5l4.6-15.9l1.8,0.5
								L254.7,135.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000114765593053711748230000014954739224527346309_);">
							<path d="M257.2,119.1l1.1-4l0.6-2l0.3-1l0.1-0.2l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0.9-0.6l14.5-9.9l0.6,0.9l-7.3,4.9
								l-3.6,2.5l-1.8,1.2l-0.5,0.3l-0.2,0.2l-0.1,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.1,0.5l-2.3,7.9L257.2,119.1z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000182495994222370478710000016098214870928220055_" d="M271.2,70.4l-6,20.8l-3,10.4l-1.5,5.2l-0.7,2.6
								l-0.4,1.3l-0.2,0.7l-0.1,0.3l0,0.2l0,0.1l0,0l0,0l0,0c-0.1,0,0.3-0.1-0.3,0.1l0.1,0.1l0.1,0.1l0.2,0.1l0.2,0.1l0.1,0.1
								l0.1,0.2l0.1,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.9,1.3L273.5,71L271.2,70.4z"/>
						</defs>
						<clipPath id="SVGID_00000153692320475721513710000004186580111244116126_">
							<use xlink:href="#SVGID_00000182495994222370478710000016098214870928220055_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000153692320475721513710000004186580111244116126_);">
							<rect x="253.7" y="84.2" transform="matrix(0.2769 -0.9609 0.9609 0.2769 112.3861 319.175)" width="29.1" height="1.4"/>
							<path class="st1" d="M264.7,98.8l7.9-27.6l-0.9-0.3l-7.9,27.6L264.7,98.8z M265.1,99.4l-1.8-0.5l8.2-28.4l1.8,0.5L265.1,99.4
								z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000153692320475721513710000004186580111244116126_);">
							<polygon points="259.6,131 259.2,131 258.8,131 258.5,131 258.2,131 258.8,131 255,165.5 254.5,165.5 255.1,165.5 
								255.7,165.6 256.3,165.6 257,165.7 257.7,165.7 258.4,165.7 259.2,165.7 259.9,165.7 							"/>
							<path class="st1" d="M254.9,165.2l3.7-34l-0.4,0l0.2,0l0.2,0l0.5,0l-1.3,34.1l-0.9,0l-0.8-0.1l-0.8-0.1l-0.8-0.1L254.9,165.2
								z M255.2,165.8l-0.8-0.1L255.2,165.8l0.9,0.1l0.9,0.1l1,0l1,0l1,0l1.2,0l1.2-0.1l-2.1-35.1l-0.3,0l-0.3,0l-0.3,0l-0.3,0
								l-0.5,0l-0.2,0l-0.2,0l0.8,0.1L255.2,165.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000153692320475721513710000004186580111244116126_);">
							<path d="M260.9,130.8l-1.9-17.5l-0.1-1.1l0-0.1l0,0c0.2-0.1,0.2-0.1,0.3-0.1l0,0l0,0l0-0.1l0.1-0.2l0.1-0.4l0.5-1.8l1-3.6
								l2-7.1l2.3,0.7l-4.1,14.2l-0.3,0.9l0,0.1l0,0.1l0,0.1l0,0.3l-0.1,0.5l-0.2,2.2l-0.5,4.4l-0.9,8.7l-1-0.1l0.3,0l0.3,0l0.3,0
								l0.3,0l0.3,0l0.4,0l0.4,0L260.9,130.8z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000149379960105781191530000008650271908803741325_" d="M238.8,148.3l11-18.7l5.5-9.3l0.2-0.4l0.2-0.3l0,0
								l0,0l0,0l0.1,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0v0l-0.3-0.1l-0.2-0.1l-0.1-0.1l-0.1-0.1
								l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0c0,0,0,0,0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.2l0-0.2l0-0.1l0-0.1
								l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0.1-0.2l0.1-0.1l0.1-0.2l0.2-0.3l0.1-0.3l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2
								l0.1-0.1l0.1-0.1l0.2-0.2l0.2-0.2l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0.1,0l0.2-0.1l0.1,0l0.1,0l0.1-0.1l0.1-0.1l0.1,0l0.2-0.1
								l0.2-0.1l0.1,0l0.1,0l0.2,0l0.2,0l0.1,0.1l0.1,0.1l0.2,0.1l0.2,0.1l0.1,0.1l0.1,0.2l0.1,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.9,1.3
								l-0.7-0.1l-0.3,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1
								l0,0.1l0,0.1l-0.2,0.3l-0.2,0.3l-0.1,0.1l0,0l0,0l0.1,0l0.1,0.1l0.1,0.1l0.2,0.1l0.1,0l0.1,0l0.2,0.1c0,0,0,0,0,0l0,0l0,0
								l0.1,0l0,0l0,0l0,0l0.1,0.1l0,0l0,0l0,0l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0l0,0l0.1,0.2l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0l0,0l-0.1,0.2
								c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1v0l-0.1,0.1l-0.7,1.2l-1.4,2.4l-2.9,4.9l-11.5,19.5L238.8,148.3z"/>
						</defs>
						<clipPath id="SVGID_00000157274690269505325710000000054354834891538593_">
							<use xlink:href="#SVGID_00000149379960105781191530000008650271908803741325_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000157274690269505325710000000054354834891538593_);">
							<rect x="293.2" y="105.7" transform="matrix(0.2768 -0.9609 0.9609 0.2768 94.2986 371.3215)" width="1.2" height="34.7"/>
							<path class="st1" d="M277.3,118.6l32.8,9.5l0.2-0.7l-32.8-9.5L277.3,118.6z M276.7,118.9l0.4-1.6l33.8,9.7l-0.4,1.6
								L276.7,118.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000157274690269505325710000000054354834891538593_);">
							<rect x="232.7" y="135.5" transform="matrix(0.5058 -0.8626 0.8626 0.5058 4.7281 280.5794)" width="29.1" height="1.4"/>
							<path class="st1" d="M240.4,148.8l14.5-24.8l-0.8-0.5l-14.5,24.8L240.4,148.8z M240.6,149.4l-1.7-1l15-25.5l1.7,1
								L240.6,149.4z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000157274690269505325710000000054354834891538593_);">
							<path d="M253.7,122.9l0.9-1.6l0.5-0.8l0.3-0.5l0.2-0.4l0,0l0.1,0l0.1-0.1l0.2-0.1l0.2-0.1l0.1,0l0.1-0.1l0.1,0l0.1,0l0.1,0
								l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.2-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.2-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0
								l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0,0
								l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0.1-0.2
								l0.1-0.2l0.1-0.1l0.1-0.2l0-0.1l0-0.1l0.1-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.2-0.1l0.1,0l0,0l0,0l0.3-0.1
								l0.3-0.1l0.2,0l0.1,0c0.3-0.1,0.2-0.1,0.3-0.1l0,0l0,0l0,0l1.1,0.3l16.9,4.9l-0.5,1.9l-8.5-2.4l-4.2-1.2l-2.1-0.6l-0.5-0.2
								l-0.3-0.1l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l-0.9-0.1l-0.2,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.2,0l-0.1,0l-0.1,0
								l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0.1l0,0
								l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l-0.5,0.9l0.1,0l0.2,0.1l0.3,0.1l0.1,0l0.1,0l0.1,0.1l0,0l0,0c0,0,0,0,0,0l0,0
								l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1
								c0,0,0,0,0,0l0,0l0,0l-0.1,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0c0,0,0,0,0,0l0,0l0,0v0v0v0v0l-1.6,2.7
								L253.7,122.9z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000124133123621450689970000017301993188180184460_" d="M294.4,115.8l-22.7-2.4l-11.3-1.2l-0.2,0l-0.2,0
								l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0.1l0,0
								l0,0l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l0,0l-0.2,0.2l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.1,0.2
								l0,0l0,0l-0.1,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.3l-0.2,0.3l-0.1,0.2l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0.1,0.2
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.2,0.1l0.1,0.1l0.1,0.1l0.4,0.2
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.1,0l0,0l0,0c-0.8,0.6,1.9-1.4-1.9,1.4l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0
								l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.2l0.5,1.5
								l0.8-1.3l0.1-0.2v0v0l0,0l0,0l0,0l0.1-0.1l0.2-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.2l0.1-0.2l0,0c0,0,0,0,0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l-0.1-0.2l0-0.1l0-0.1l0-0.1l0,0l0,0l-0.1-0.2l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0
								l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0c0,0,0,0,0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.2-0.1l-0.2-0.1l-0.1-0.1l-0.1,0l0.2-0.4l0.2-0.3
								l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.3,0l1.5,0.2l3,0.3
								l5.9,0.6l23.7,2.6L294.4,115.8z"/>
						</defs>
						<clipPath id="SVGID_00000114782553709301967800000001944746279785930380_">
							<use xlink:href="#SVGID_00000124133123621450689970000017301993188180184460_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000114782553709301967800000001944746279785930380_);">
							<rect x="278.1" y="100" transform="matrix(0.1071 -0.9942 0.9942 0.1071 134.3078 380.1715)" width="1.4" height="30.7"/>
							<path class="st1" d="M263.7,114.1l30.1,3.2l0.1-0.9l-30.1-3.2L263.7,114.1z M263.2,114.6l0.2-1.9l31,3.3l-0.2,1.9
								L263.2,114.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000114782553709301967800000001944746279785930380_);">
							<polygon points="251.8,138.5 251.5,138.4 251.1,138.4 250.6,138.2 250.2,138.1 249.9,138 249.6,137.9 249.4,137.8 
								248.9,137.6 249.5,137.8 235.7,169.7 235.1,169.4 236,169.8 236.8,170.1 237.7,170.5 238.7,170.8 239.8,171.2 240.4,171.3 
								241.1,171.5 241.9,171.8 242.7,172 243.7,172.2 244.9,172.5 							"/>
							<path class="st1" d="M235.6,169.3l13.6-31.3l-0.4-0.2l0.3,0.1l0.3,0.1l0.3,0.1l0.4,0.1L240,171l-0.7-0.2l-0.7-0.2l-0.6-0.2
								l-0.6-0.2l-1.1-0.4l-1.1-0.5L235.6,169.3z M235.8,170l-0.8-0.3l0.6,0.3l0.6,0.2l0.6,0.2l0.6,0.2l0.6,0.2l0.7,0.2l0.7,0.2
								l0.8,0.3l0.9,0.3l1.1,0.3l0.7,0.2l0.7,0.2l0.7,0.2l0.9,0.2l0.9,0.2l1.1,0.2l0.7,0.1l0.7,0.1l0.7,0.1l0.7,0.1l0.9,0.1l1,0.1
								l1,0.1l1,0l1.2,0l0.8,0l0.8,0l0.8,0l0.8,0l0.8-0.1l0.8-0.1l-3.3-35l-0.5,0l-0.5,0l-0.5,0l-0.4,0l-0.3,0l-0.3,0l-0.3,0l-0.3,0
								l-0.4,0l-0.4-0.1l-0.3-0.1l-0.3-0.1l-0.5-0.1l-0.4-0.1l-0.3-0.1l-0.3-0.1l-0.5-0.1l-0.4-0.1l-0.3-0.1l-0.3-0.1l0.8,0.3
								L235.8,170z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000114782553709301967800000001944746279785930380_);">
							<path d="M272.1,125.6l-17-4.4l-1.1-0.3l-0.1,0l0,0c1.4-1,2-1.5,1.9-1.4l0,0l0.1,0l0.2-0.1l0.1-0.1l0.1,0l0.1-0.1l0.1-0.1
								l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l-0.2-0.1l-0.1-0.1
								l-0.1-0.1l-0.2-0.1l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0l0.2-0.1
								l0,0l0,0l0.1,0l0.2-0.1l0,0l0,0l0.1,0l0.2-0.1l0,0l0,0l0.1,0l0.2,0l0,0l0,0l0.1,0l0.2,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.3,0
								l0.3,0l0.1,0l0.1,0l0.1,0l0.5,0.1l1,0.1l1.9,0.2l-0.3,2.3l-1.9-0.2l-1-0.1l-0.5,0l-0.2,0l-0.2,0l-0.2,0l0,0l0,0l-0.1,0l0,0
								l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0
								l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.2
								l-0.1,0.2l-0.2,0.3l0.1,0l0.2,0.1l0.3,0.1l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0,0l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0.1,0.1
								l0,0l0,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.2l-0.1,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1v0l-0.3,0.6l-0.5,0.8l0,0.1l0,0.1l-0.1,0.1l-0.1,0.3
								l-0.2,0.5l-0.9,2l-1.7,4l-3.5,8.1l-1-0.4l0.4,0.2l0.4,0.2l0.5,0.2l0.3,0.1l0.4,0.1l0.5,0.1l0.3,0.1l0.4,0.1l0.4,0.1l0.5,0.1
								l0.6,0.1l0.4,0l0.4,0l0.4,0l0.5,0l0.3,0l0.3,0l0.3,0l0.3,0l0.3,0l0.4,0l0.6-0.1l0.5-0.1l0.5-0.1l0.5-0.1l0.5-0.2l0.3-0.1
								l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.4-0.2l0.5-0.3l0.3-0.2l0.3-0.2l0.3-0.2l0.3-0.2l0.3-0.2
								l0.3-0.2l0.3-0.2l0.3-0.2l0.3-0.3l0.3-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3
								l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.4l0.2-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4L272.1,125.6
								L272.1,125.6C272.1,125.6,272.1,125.6,272.1,125.6L272.1,125.6L272.1,125.6L272.1,125.6L272.1,125.6z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000000202070603948014740000018105145815639504773_" d="M299,128.9l-22.6-2.8l-11.3-1.4l-5.7-0.7l-2.8-0.4
								l-0.7-0.1l-0.1,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1
								l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1c0,0,0-0.1-0.1-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1
								c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1l0,0l0,0l0,0l0-0.1l0.2-0.7l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.2
								l0.5,1.5l-0.7-0.3l-0.3-0.1l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0
								c0,0,0.1,0,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0-0.1l0,0l0,0
								l0,0l0,0.1L256,122l0,0.2l0,0.1l0,0l0,0c0,0,0,0,0-0.1c0,0,0-0.1,0-0.1s0-0.1,0-0.1c0,0,0-0.1,0-0.1l0-0.1c0,0,0-0.1,0-0.1
								c0,0,0-0.1,0-0.1c0,0,0-0.1-0.1-0.1l0-0.1l0-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0h0l0.1,0
								l0.1,0l0.4,0l0.4,0l1.5,0.2l5.9,0.7l11.8,1.5l23.7,3L299,128.9z"/>
						</defs>
						<clipPath id="SVGID_00000044136736076826381940000006533237040739253383_">
							<use xlink:href="#SVGID_00000000202070603948014740000018105145815639504773_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000044136736076826381940000006533237040739253383_);">
							<rect x="285.7" y="121.7" transform="matrix(0.5058 -0.8626 0.8626 0.5058 21.5374 315.6788)" width="1.2" height="34.7"/>
							<path class="st1" d="M271.3,130.7l29.5,17.3l0.4-0.7l-29.5-17.3L271.3,130.7z M270.7,130.9l0.4-0.7l0.2-0.4l0.1-0.1l0,0l0,0
								l0,0l0,0l0,0.1l-1.5,2.5l27,23.4l4.7-8l0.1-0.3l0,0l0,0l0,0l0,0l-0.1,0.1l-0.2,0.4l-0.4,0.7L270.7,130.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000044136736076826381940000006533237040739253383_);">
							<rect x="282.9" y="110.4" transform="matrix(0.1237 -0.9923 0.9923 0.1237 123.7378 391.7139)" width="1.4" height="30.7"/>
							<path class="st1" d="M298.7,127.2l-30-3.7l-0.1,0.9l30,3.7L298.7,127.2z M299.2,126.8l-0.2,1.9l-30.9-3.9l0.2-1.9
								L299.2,126.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000044136736076826381940000006533237040739253383_);">
							<path d="M268.1,125l-7.7-1l-3.9-0.5l-0.5-0.1l-0.2,0l-0.1,0v0l0,0l-0.1,0l-0.3,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0-0.1l0-0.1c2.4-1.7,1.3-1,1.9-1.4l0,0l0,0
								l0,0l0.7,0.9l11.6,13.7l0.8-0.4l0.2-0.1l0.1,0l0,0l0,0l0,0c0,0,0,0,0,0l0.1-0.1l0.2-0.4l0.9-1.6l0.9-1.6l0.1-0.2l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0.1l-0.3,0.4l-0.5,0.9l-7.6-4.4l-3.8-2.2l-1.9-1.1l-0.5-0.3l-0.2-0.1l-0.1-0.1l0,0l0,0l0,0l-0.1,0
								l-0.9-0.4l-0.2-0.1l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0l0,0
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0
								l-0.1,0l0,0l0,0l0,0l0,0l0,0h0l0,0l0,0l0,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.5,0.1l3.9,0.5l7.7,1
								L268.1,125z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000107559722291884268290000007055558710930604966_" d="M236.5,143.1l12-10.9l6-5.4l3-2.7l0.7-0.7l0.4-0.3
								l0.2-0.2l0.1-0.1l0,0l0,0l0,0c0,0,0,0,0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0.1l0.2,0.2l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0l0.2,0.1l0.3,0.1l0.2,0.1
								l0.1,0l0.1,0l0,0l0,0l0,0c-0.1-0.4-0.1-0.4-0.2-0.5l0.2,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1
								l0.1-0.1l1-1l-2.1-0.5l-0.1,0v0l-0.1-0.1l-0.2-0.1l-0.2-0.1l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l-0.1,0.1
								l-0.4,0.4l-3.1,2.8l-6.3,5.7l-12.5,11.4L236.5,143.1z"/>
						</defs>
						<clipPath id="SVGID_00000166638457771685325810000006965395569514006919_">
							<use xlink:href="#SVGID_00000107559722291884268290000007055558710930604966_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000166638457771685325810000006965395569514006919_);">
							<rect x="233" y="134.1" transform="matrix(0.7405 -0.6721 0.6721 0.7405 -27.2692 198.9048)" width="21.8" height="1.4"/>
							<path class="st1" d="M251.6,127.2l-15.9,14.4l0.6,0.7l15.9-14.4L251.6,127.2z M251.5,126.6l1.3,1.4l-16.4,14.9l-1.3-1.4
								L251.5,126.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000166638457771685325810000006965395569514006919_);">
							<polygon points="278.5,125.3 278.6,124.7 278.6,124.1 278.6,123.4 278.6,123 278.6,122.6 278.6,122.2 278.6,121.7 
								278.6,121.3 278.5,120.8 278.5,120.2 278.4,119.6 278.3,119.1 278.2,118.5 278.1,118.1 311.8,110.2 311.9,110.7 312.1,111.5 
								312.3,112.2 312.4,113 312.6,113.8 312.7,114.6 312.8,115.5 312.9,116.3 313,117.1 313.1,117.9 313.2,118.6 313.2,119.8 
								313.3,121 313.3,122.2 313.3,123.4 313.3,124.6 313.3,125.5 313.2,126.4 313.1,127.3 313.1,128.2 313,129.1 312.9,129.9 
															"/>
							<path class="st1" d="M311.6,110.4l-33.3,7.8l0.1,0.3l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0,0.4l0,0.4l0,0.3l0,0.6l0,0.6
								l0,0.6l0,0.5l34.1,1.3l0-0.7l0-0.8l0-0.8l0-0.8l0-0.8l0-0.8l0-0.8l-0.1-0.8l-0.1-0.9l-0.1-1l-0.1-1l-0.1-1l-0.2-1l-0.2-1
								l-0.2-1l-0.2-1L311.6,110.4z M312,110l0.1,0.6l0.2,1.1l0.2,1.1l0.2,1.1l0.2,1.1l0.2,1.1l0.1,1.1l0.1,1.1l0.1,0.8l0,0.8l0,0.8
								l0,0.8l0,0.8l0,0.8l0,0.8l0,0.8l0,0.6l-0.1,1.2l-0.1,1.2l-0.1,1.2l-0.1,1.1l-0.1,0.9l-0.2,0.9l-0.2,0.9l-0.2,0.9l-34.5-7.1
								l0.1-0.6l0.1-0.7l0-0.4l0-0.4l0-0.4l0-0.4l0-0.5l0-0.6l0-0.6l0-0.6l0-0.3l0-0.4l0-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4L278,119
								l-0.1-0.4l-0.1-0.6L312,110z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000166638457771685325810000006965395569514006919_);">
							<path d="M277.8,127.7l-17-4.4l-1.1-0.3l-0.1,0l0,0c0.2,0.5,0.2,0.5,0.2,0.5l0,0l0,0l-0.1,0l-0.2,0l-0.3-0.1l-0.6-0.1l0,0
								c0,0,0,0,0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.3,0.2l-0.5,0.5
								l-1,0.9l-4.1,3.7l-1.6-1.7l4.1-3.7l1-0.9l0.5-0.5l0.3-0.2l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0.1l0.2,0.1l0.1,0.1
								l0.1,0l1.3,0.3l0.7,0.2l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0l0.3-0.1l0.5-0.1l2.1-0.5l4.3-1l8.6-2l0.2,0.7l0.1,0.5l0.1,0.5
								l0.1,0.5l0.1,0.5l0.1,0.5l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.3l0,0.5l0,0.5l-0.1,0.5l-0.1,0.4l-0.1,0.4l-0.1,0.4
								l-0.1,0.4L278,127L277.8,127.7z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000101097900093281072150000001209371628405962672_" d="M236.4,143.8l12.4-10.4l6.2-5.2l3.1-2.6l0.1-0.1
								l0,0c0.5-0.3,0.3-0.2,0.4-0.2l0,0l0,0l0.1,0l0,0l0-0.3l0-0.3l0-0.1l0,0c0,0,0,0,0,0l0,0l0.1-0.1l0.1-0.2l0.1-0.1l0,0l0.1-0.2
								l0.1-0.2l0.1-0.2l0.1-0.2l0-0.1l0-0.1l0,0l0,0l0-0.1l0.2,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1
								l0.1-0.1l1-1l0.1,0.5l0,0.1l0,0.1l0,0.1l0,0.2l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1
								l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.3l-0.2,0.3l-0.1,0.2l0,0.1l0,0.5l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0l0,0l0,0l-0.1,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0.1l0,0l0,0c0.3-0.2,0.3-0.1,0.4-0.2l0,0l0,0l-0.1,0.1l-0.2,0.2
								l-0.4,0.3l-1.6,1.4l-6.5,5.5l-13,10.9L236.4,143.8z"/>
						</defs>
						<clipPath id="SVGID_00000098927196526728797040000017818094751051356571_">
							<use xlink:href="#SVGID_00000101097900093281072150000001209371628405962672_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000098927196526728797040000017818094751051356571_);">
							<rect x="251.1" y="87.8" transform="matrix(0.2179 -0.976 0.976 0.2179 123.8257 331.0795)" width="34.7" height="0.9"/>
							<path class="st1" d="M265,105l7.4-33.3l-0.6-0.1l-7.4,33.3L265,105z M265.2,105.6l-1.2-0.3l7.7-34.3l1.2,0.3L265.2,105.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000098927196526728797040000017818094751051356571_);">
							<rect x="234.7" y="136.9" transform="matrix(0.7651 -0.6439 0.6439 0.7651 -30.9194 190.48)" width="21.8" height="1.4"/>
							<path class="st1" d="M237.7,144.9l16.4-13.8l-0.6-0.7l-16.4,13.8L237.7,144.9z M237.8,145.5l-1.2-1.5l16.9-14.2l1.2,1.5
								L237.8,145.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000098927196526728797040000017818094751051356571_);">
							<path d="M253.3,129.6l4.2-3.6l0.5-0.4l0.1-0.1l0,0l0,0c0.5-0.3,0.3-0.2,0.4-0.2l0,0l0.1,0l0.1,0l0-0.3l0-0.3l0,0c0,0,0,0,0,0
								l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0,0c0.3,0.7,0.1,0.4,0.2,0.5l0,0l0,0l0,0l0.2-1.1l3.8-17.2l1.4,0.3l-1.9,8.6l-1,4.3l-0.5,2.1l-0.1,0.5l-0.1,0.3l0,0.1l0,0
								l0,0c0,0,0,0,0,0l0,0l0,0l0.2,0.7l0,0.2l0,0.1l0,0.1l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.2,0.3l0,0.4l0,0.3l-0.1,0.3l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1
								l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.2,0.1l-0.3,0.1l-0.1,0l0,0l0,0c0.4-0.2,0.4-0.2,0.4-0.2l0,0l0,0l-0.1,0.1l-0.5,0.4l-4.2,3.6L253.3,129.6z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000069361723779518413170000006821534382573326271_" d="M210.2,143.5l25.7-4.7l12.9-2.4l6.4-1.2l0.8-0.1
								l0.1,0l0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0v0v0v0v0v0v0v0v0v0l0,0l0,0l0.1,0.1l0.1,0l0.1,0
								l0.1,0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.2-0.1l0,0l0,0l0,0l0,0l0,0v0l0.1,0l0.2,0c0,0,0,0,0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0c0,0-0.1,0-0.1-0.1
								c0,0,0,0-0.1-0.1c0-0.1-0.1-0.1-0.1-0.2c0-0.1-0.1-0.2-0.1-0.3c0-0.2,0-0.2,0-0.1l0,0l0,0l0,0.1l0,0.2v0h0h0h0v0l0,0l0,0l0,0
								l0,0v0v0v0v0v0v0v0v0l0,0l-0.1,0.2l-0.2,0.4l-0.1,0.2l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0c0.3,0.9-0.7-2,0.7,2.1l2.2-2.6l-0.9,0.1
								l-0.4,0l-0.2,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0c0,0,0.1,0.1,0.2,0.1
								c0.1,0.1,0.1,0.1,0.2,0.2c0.1,0.1,0.1,0.2,0.2,0.3c0,0.1,0.1,0.2,0.1,0.3c0,0.1,0,0.2,0,0.3c0,0.1,0,0.1,0,0.1l0,0l0-0.1
								l0.1-0.4l0.3-0.8l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1c0-0.1-0.1-0.3-0.1-0.4
								c0-0.1-0.1-0.1-0.1-0.2c-0.1-0.1-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1L260,133l-0.1,0l-0.1-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0c0,0,0,0,0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l0,0l-0.1,0l-0.1,0l-0.2,0.1l-0.1,0l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.1,0
								l-0.1,0l-0.1,0l-0.3,0l-0.4,0.1l-1.7,0.3l-3.4,0.6l-13.5,2.5l-26.9,4.9L210.2,143.5z"/>
						</defs>
						<clipPath id="SVGID_00000163779991025974756260000002204498356553028254_">
							<use xlink:href="#SVGID_00000069361723779518413170000006821534382573326271_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000163779991025974756260000002204498356553028254_);">
							<rect x="210" y="138.4" transform="matrix(0.9835 -0.1809 0.1809 0.9835 -21.4084 43.4482)" width="35.2" height="1.4"/>
							<path class="st1" d="M244.5,135.5l-34.1,6.3l0.2,0.9l34.1-6.3L244.5,135.5z M244.9,134.9l0.3,1.9l-35.1,6.5l-0.3-1.9
								L244.9,134.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000163779991025974756260000002204498356553028254_);">
							
								<rect x="277.3" y="132.7" transform="matrix(0.9966 -8.214369e-02 8.214369e-02 0.9966 -9.9666 24.6537)" width="34.7" height="1.4"/>
							<path class="st1" d="M311.6,131.6l-34.1,2.8l0.1,0.9l34.1-2.8L311.6,131.6z M312.1,131l0.2,1.9l-35.1,2.9l-0.2-1.9L312.1,131
								z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000163779991025974756260000002204498356553028254_);">
							<path d="M277.3,136.1l-17.5,1.4l-1.1,0.1l-0.1,0l0,0c-0.6-1.7-0.6-1.8-0.7-2l0,0l0,0l0.1-0.2l0.1-0.3l0.2-0.5l0,0v0l0-0.1
								l0,0l0,0v0v0h0h0h0h0h0l0-0.2l0-0.1l0,0l0,0c0,0.1,0,0,0,0.1c0,0.1,0,0.2,0.1,0.2c0,0.1,0.1,0.1,0.1,0.2c0,0,0,0.1,0.1,0.1
								c0,0,0.1,0.1,0.1,0.1l0,0l0.1,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0c0,0,0,0,0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0
								l0,0v0v0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0
								l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0c0,0,0,0,0,0v0v0v0v0v0v0v0
								v0v0v0v0v0v0v0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-2.1,0.4l-8.8,1.6l-0.4-2.3l8.8-1.6l1.1-0.2l0.5-0.1l0.3-0.1
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0.1l0,0l0,0l0.1,0l0,0l0,0
								l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0c0,0,0,0,0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0.1l0,0l0.1,0.1l0.1,0.1c0,0,0.1,0.1,0.1,0.1
								c0,0,0.1,0.1,0.1,0.1c0,0,0.1,0.1,0.1,0.2c0,0.1,0.1,0.2,0.1,0.2c0,0.1,0,0.1,0,0.1l0,0l0,0l0,0.1l0,0.3l0,0.1l0,0.1l0,0.1
								l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l-0.2,0.5l-0.1,0.2l-0.1,0.2l-0.1,0.3l0,0c0,0,0-0.1,0-0.1c0-0.1,0-0.1,0-0.2
								c0-0.1,0-0.1,0-0.2c0-0.1,0-0.1-0.1-0.2c0-0.1-0.1-0.1-0.1-0.2c0-0.1-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1
								c0,0-0.1-0.1-0.1-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.3,0l1.1-0.1l1.1-0.1l2.2-0.2
								l4.4-0.4l8.8-0.7L277.3,136.1z"/>
						</g>
					</g>
					<g>
						<defs>
							<polygon id="SVGID_00000173864890412162936670000012094139530745847177_" points="262.8,189.8 258.5,137.6 260.7,135 
								265.2,189.6 							"/>
						</defs>
						<clipPath id="SVGID_00000093879372113227451740000017493090632136374971_">
							<use xlink:href="#SVGID_00000173864890412162936670000012094139530745847177_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000093879372113227451740000017493090632136374971_);">
							<polygon points="276.9,87.1 275.9,86.7 275.4,86.5 274.4,86.2 273.3,85.9 272.3,85.6 271.2,85.3 270.2,85.1 269.1,84.9 
								268.5,84.8 267.4,84.6 266.2,84.4 265,84.2 264.1,84.2 263.4,84.1 262.7,84 262,84 261.4,84 260.5,83.9 259.6,83.9 
								258.9,83.9 258.3,83.9 257.3,83.9 256.5,84 256,84 255.1,84.1 254.7,84.1 254.5,84.1 254.5,84.1 254.5,84.1 254.5,84.1 
								255.2,84 258.6,118.6 257.9,118.6 257.8,118.6 257.8,118.6 257.8,118.6 258.2,118.6 258.6,118.6 258.9,118.6 259.3,118.6 
								259.6,118.6 259.8,118.6 260.3,118.6 260.7,118.7 261,118.7 261.4,118.7 261.8,118.8 262.2,118.9 262.7,119 263.1,119.1 
								263.5,119.1 263.8,119.2 264.2,119.4 264.5,119.5 265,119.6 							"/>
							<path class="st1" d="M258.3,118.3l-3.3-34l-0.5,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0.4,0l0.9-0.1l0.7,0l1,0l1.1,34.1l-0.5,0
								l-0.2,0l0,0l0,0l0,0l0,0l0,0l0.1,0L258.3,118.3z M258.9,118.8l-1,0.1l-0.1,0l0.1,0l0.3,0l0.3,0L258.9,118.8l0.5,0.1l0.4,0
								l0.6,0l0.3,0l0.4,0l0.5,0.1l0.5,0.1l0.3,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.6,0.2l0.5,0.2l0.5,0.2l0.5,0.2l0.4,0.2
								l0.4,0.2l0.4,0.2l0.4,0.2l0.3,0.2l0.4,0.3l0.4,0.3l0.4,0.3l0.4,0.3l0.4,0.3l0.4,0.3l0.4,0.3l0.4,0.4l0.3,0.4l0.3,0.4l0.3,0.4
								l0.3,0.4l0.2,0.2l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.3l0.2,0.4l0.2,0.4l0.2,0.4l0.1,0.4l0.1,0.4
								l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0,0.3l0.1,0.6l0.1,0.6l0,0.6l0,0.6l0,0.6l0,0.6
								l-0.1,0.6l-0.1,0.6l-0.1,0.6L276,140l-0.1,0.6l-0.2,0.6c0,0.1,0,0,0,0.1v0l0,0l0,0l0,0l0-0.1l33.7,10l0,0.1l0,0l0,0l0,0v0
								c0-0.1,0,0,0-0.2l0.2-0.9l0.2-0.9l0.2-0.9l0.2-0.9l0.2-0.9l0.2-0.9l0.2-0.9l0.1-0.9l0.1-0.9l0.1-0.9l0.1-0.9l0.1-0.9l0.1-0.9
								l0-0.9l0-0.9l0-0.9l0-0.9l0-0.9l0-0.9l-0.1-0.9l-0.1-0.9l-0.1-0.9l-0.1-0.9l-0.1-0.9l-0.1-0.9l-0.2-1.1l-0.2-1.1l-0.2-1.1
								l-0.3-1.1l-0.3-1.1l-0.3-1.1l-0.3-1.1l-0.4-1.1l-0.4-1.1l-0.4-1.1l-0.4-1.1l-0.5-1.1l-0.5-1.1l-0.5-1.1l-0.5-1l-0.6-1l-0.6-1
								l-0.6-1l-0.6-1l-0.6-1l-0.7-0.9l-0.7-0.9l-0.5-0.7l-0.5-0.6l-0.5-0.6l-0.5-0.6l-0.5-0.6l-0.5-0.6l-0.5-0.6l-0.5-0.6l-0.5-0.5
								l-0.5-0.5l-0.5-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.5l-0.6-0.4l-0.6-0.4
								l-0.6-0.4l-0.6-0.4l-0.6-0.4l-0.9-0.6l-0.6-0.4l-0.6-0.4l-0.6-0.4l-0.7-0.4l-0.7-0.3l-0.7-0.3l-0.7-0.3l-0.7-0.3l-0.7-0.3
								l-0.7-0.3l-0.7-0.3l-0.7-0.3l-0.7-0.3l-0.7-0.3l-1.1-0.4l-0.7-0.2l-0.7-0.2l-0.7-0.2l-0.7-0.2l-0.7-0.2l-0.7-0.2l-0.7-0.2
								l-0.7-0.2l-0.7-0.2l-0.8-0.2l-0.8-0.1l-0.8-0.1l-0.8-0.1l-0.8-0.1l-1.2-0.1l-1-0.1l-1-0.1l-0.8,0l-1.2,0l-1,0l-0.8,0l-1.3,0
								l-0.9,0l-1.1,0.1l-0.5,0l-0.1,0l0.1,0l1-0.1L258.9,118.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000093879372113227451740000017493090632136374971_);">
							
								<rect x="261.8" y="154.3" transform="matrix(0.9966 -8.210619e-02 8.210619e-02 0.9966 -13.2262 22.1376)" width="1.4" height="35.2"/>
							<path class="st1" d="M264.4,189.1l-2.8-34.6l-0.9,0.1l2.8,34.6L264.4,189.1z M265,189.6l-1.9,0.2l-2.9-35.6l1.9-0.2
								L265,189.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000093879372113227451740000017493090632136374971_);">
							<path d="M259.9,154.2l-0.7-8.9l-0.4-4.4l-0.2-2.2l0-0.6l0-0.3l0-0.1l0-0.1c-0.9-2.6-0.5-1.4-0.7-2l0,0l0,0l0,0l1.1,0.3
								l16.9,5l-0.1,0.3l0,0.1l0,0l0,0l0,0v0l0-0.1l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0.1-0.4l0-0.4l0-0.4l0-0.4
								l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5
								l-0.2-0.5l-0.2-0.5l-0.2-0.4l-0.2-0.4l-0.2-0.4l-0.2-0.4l-0.2-0.4l-0.2-0.4l-0.2-0.4l-0.3-0.4l-0.3-0.4l-0.3-0.4l-0.2-0.3
								l-0.2-0.2l-0.4-0.5l-0.4-0.5l-0.4-0.4l-0.4-0.4l-0.5-0.4l-0.5-0.4l-0.5-0.4l-0.5-0.4l-0.5-0.3l-0.4-0.3l-0.5-0.3l-0.5-0.3
								l-0.5-0.3l-0.6-0.3l-0.6-0.2l-0.6-0.2l-0.3-0.1l-0.6-0.2l-0.6-0.2l-0.6-0.1l-0.5-0.1l-0.3-0.1l-0.3-0.1l-0.3,0l-0.3,0l-0.4,0
								l-0.4,0l-0.6,0l-0.4,0l-0.6,0l-0.3,0l-0.2,0l-0.2,0l0.1,0l1.2-0.1l0.9,8.8l0.4,4.4l0.2,2.2l0.1,1.1l0.1,1.1l1.5,17.8
								L259.9,154.2z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000129927001585304786670000001677260853791741312_" d="M235.9,109.3l12.6,17.2l6.3,8.6l3.2,4.3l1.6,2.1
								l0.3,0.4l0,0.1l-0.1,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0
								c0.2,0-0.4,0,0.4,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0l1.5,0.2l-0.4-0.6l-0.2-0.3l-0.1-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0
								l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.2l0.1-0.1l0.1-0.2l0.1-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0-0.1l-0.1-0.1l0-0.1l0,0
								l0,0l0,0l-0.1-0.1l-0.2-0.2l-0.8-1.1l-3.3-4.5l-6.6-9l-13.2-18L235.9,109.3z"/>
						</defs>
						<clipPath id="SVGID_00000165233521284267903900000010590808328122086561_">
							<use xlink:href="#SVGID_00000129927001585304786670000001677260853791741312_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000165233521284267903900000010590808328122086561_);">
							<rect x="244.7" y="106" transform="matrix(0.8054 -0.5927 0.5927 0.8054 -23.548 168.8823)" width="1.4" height="28.7"/>
							<path class="st1" d="M254.2,131.4l-16.8-22.8l-0.7,0.5l16.8,22.8L254.2,131.4z M254.8,131.5l-1.5,1.1L236,109.2l1.5-1.1
								L254.8,131.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000165233521284267903900000010590808328122086561_);">
							<polygon points="267.9,160.5 268.3,160.3 268.6,160.2 269,160 269.3,159.8 269.5,159.7 269.6,159.6 269.9,159.5 270.5,159.1 
								271,158.7 271.6,158.3 272.1,157.9 272.7,157.4 273.1,157.1 295.9,183.2 295.4,183.6 294.7,184.2 294,184.8 293.3,185.4 
								292.5,185.9 291.8,186.5 291,187 290.2,187.6 289.5,188.1 288.7,188.6 287.9,189.1 287.1,189.6 286.7,189.8 286.2,190.1 
								285.3,190.6 284.3,191.1 283.4,191.6 282.4,192 							"/>
							<path class="st1" d="M295.6,183.1l-22.5-25.8l-0.3,0.2l-0.3,0.3l-0.3,0.3l-0.4,0.3l-0.4,0.3l-0.4,0.3l-0.4,0.3l-0.4,0.2
								l-0.4,0.2l17.6,29.3l1-0.6l1-0.7l1-0.7l1-0.7l1-0.7l0.9-0.7l0.9-0.8l0.9-0.8L295.6,183.1z M296.2,183.3l-0.6,0.5l-1,0.8
								l-1,0.8l-1,0.8l-1,0.8l-1,0.7l-1.1,0.7l-1.1,0.7l-1.1,0.7l-0.6,0.3l-0.6,0.4l-0.6,0.3l-0.6,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.3
								l-0.7,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.3l-0.7,0.2l-0.7,0.2l-11-33.4l0.5-0.2l0.5-0.2l0.5-0.2
								l0.5-0.2l0.5-0.2l0.5-0.2l0.5-0.2l0.2-0.1l0.2-0.1l0.4-0.2l0.4-0.2l0.4-0.3l0.4-0.3l0.4-0.3l0.4-0.3l0.4-0.3l0.4-0.3l0.6-0.5
								L296.2,183.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000165233521284267903900000010590808328122086561_);">
							<path d="M264,161.6l-3.9-17.2l-0.2-1.1l0-0.1l0,0c-0.3,0-0.4-0.1-0.4-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.2l0.1-0.1l-0.3-0.4l-2.2-2.9l-4.3-5.9l1.9-1.4l4.3,5.9l2.2,2.9l0.3,0.4l0.3,0.4l0,0l0,0
								l0,0l0,0l0.1,0.1l0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1l0,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0-0.1l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0,0
								l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.5,0.8l0,0l0,0.1l0.1,0.1l0.2,0.2l0.4,0.4l1.4,1.7
								l2.9,3.3l5.8,6.6l-0.7,0.6l-0.4,0.4l-0.4,0.3l-0.5,0.3l-0.5,0.3l-0.5,0.3l-0.5,0.3l-0.2,0.1l-0.3,0.1l-0.6,0.3l-0.6,0.3
								l-0.6,0.3l-0.6,0.3l-0.6,0.2l-0.6,0.2l-0.3,0.1l-0.3,0.1l-0.6,0.2L264,161.6z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000118378709214604419170000003324741603575164834_" d="M236.8,164.3l8-7l2-1.8l1-0.9l0.3-0.2l0.1-0.1
								c0,0,0,0,0,0c-0.1,0-0.1,0.1-0.1,0.2c0,0.1-0.1,0.1-0.1,0.2c0,0.1,0,0.1-0.1,0.1c0,0,0,0.1,0,0.1c0,0,0,0.1,0,0.1l0,0.1
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l-0.1,0l-0.2,0
								l-0.6-0.2l0,0l0,0c-0.1,0-0.1,0-0.2-0.1c0,0-0.1,0-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l-0.1-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0,0,0-0.1c0,0,0-0.1,0-0.1
								c0,0,0-0.1,0-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0,0,0.1-0.1l0.1-0.1
								l0.1-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.2,0l0.1,0l0.1,0l0.1,0l0.2,0l0.3,0.1l0.3,0l0.3,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.2-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.2,0l0,0l0.1-0.2l0.1-0.2l0.1-0.1c0,0,0,0,0,0l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1,0
								l0.2-0.1l0.1,0l0,0l0,0l0.3-0.1l0.2,0l0.2,0l0.3,0l0.3-0.1l0-0.1l0-0.1v0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0.1-0.1l0-0.1
								l0,0l0,0l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.3-0.2l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1,0l0.1,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0-0.1l0.2-0.2l0.2-0.2l0.8-1l0.2-0.3l0.1-0.2l0.1-0.1l0.1-0.1
								l0.1-0.1l0,0l0-0.1l-0.4-0.5l-0.1-0.2l-0.1-0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0h0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0c0,0-0.1,0-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1
								c0,0-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0,0-0.1-0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1v-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0,0
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0,0l0,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.3,0l0.1,0l0,0l0,0l0,0l0.1,0l0.2,0l0.1,0l0,0l0,0
								l0.1,0l0.2,0.1l0.1,0l0.1,0l0,0l0.2,0.1l0.2,0.1l0.2,0.1l0.6,0.2l0.3,0.1l0.3,0.1l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0,0
								l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0,0l0,0
								l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l1.5,0.2l-0.5,0.5l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.3,0.1l-0.3,0.1
								l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.3,0.1l-0.1,0l-0.1,0l-0.1,0l-0.3,0l-0.1,0l0,0l0,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0
								l-0.1,0l0,0l-0.2-0.1l-0.2-0.1l-0.2-0.1l-0.3-0.1l-0.3-0.1l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0
								l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1-0.1
								l0.1-0.1l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0-0.1-0.1-0.1
								c0,0,0-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0-0.1,0-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.3,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.2,0.1l0.1,0l0.1,0
								l0.1,0.1l0.1,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0,0l0.2,0.2l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.1l0.2,0.3l0.3,0.4l0.2,0.3
								l0.2,0.3c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0
								l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.3,0.2
								l-0.1,0.1v0v0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.2,0.3l-0.4,0.5L258,150l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.3,0.3l-0.3,0.3l0,0l0,0
								l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.1,0.1l0,0
								c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1
								l0,0.1l0,0.2l0,0.2l0,0l0,0l0,0l0,0.1l-0.1,0.2l0,0.1l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0
								l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0l-0.4,0.1
								l-0.2,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.3,0.4l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1c0,0,0,0,0,0l0,0l0,0
								l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l0,0l-0.2,0.1
								l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.4-0.1
								l-0.3-0.1l-0.1,0l0,0l0,0h0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1l0.1-0.1
								c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1c0,0,0-0.1,0-0.1l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0-0.1-0.1
								c0,0,0,0-0.1-0.1c0,0-0.1,0-0.1-0.1c0,0-0.1,0-0.1-0.1c0,0,0,0,0,0l0,0l0,0l0.1,0l0.2,0l0.3,0.1l0.2,0l0.1,0l0,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1c0,0,0,0.1,0,0.1c0,0.1,0,0.1,0,0.2s0,0.1-0.1,0.2c0,0-0.1,0.1-0.1,0.2c0,0.1-0.1,0.1-0.2,0.2l-0.1,0.1
								l-0.1,0.1l-0.3,0.2l-0.5,0.5l-2.1,1.8l-8.4,7.3L236.8,164.3z"/>
						</defs>
						<clipPath id="SVGID_00000096763350856048029070000007990572180087644345_">
							<use xlink:href="#SVGID_00000118378709214604419170000003324741603575164834_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000096763350856048029070000007990572180087644345_);">
							<polygon points="310,125.6 309.8,125 309.5,124.3 309.3,123.7 309.1,123.1 308.6,122.1 308.1,121.1 307.7,120.1 307.2,119.2 
								306.7,118.4 306.3,117.6 306.6,118.1 276.6,135.6 276.3,135.1 276.5,135.3 276.6,135.5 276.7,135.8 276.9,136.1 277,136.4 
								277.1,136.7 277.3,137 277.4,137.4 							"/>
							<path class="st1" d="M276.7,135.3l29.5-17.2l-0.2-0.3l0.3,0.5l0.3,0.5l0.3,0.5l0.3,0.6l0.3,0.6l0.3,0.6l0.3,0.6l0.3,0.7
								l-31.2,14l-0.2-0.4l-0.2-0.4L276.7,135.3l-0.2-0.3L276.7,135.3z M276.5,135.9l-0.4-0.7l0.2,0.3L276.5,135.9l0.1,0.3l0.2,0.4
								l0.2,0.5l0.2,0.5l0.1,0.3l0.1,0.3l0.1,0.4l0.1,0.4l34.1-8.6l-0.2-0.6l-0.2-0.6l-0.4-1.2l-0.3-1.1l-0.3-1l-0.3-0.9l-0.3-0.9
								l-0.3-0.8l-0.3-0.8l-0.3-0.7l-0.3-0.7l-0.3-0.6l-0.3-0.6l-0.3-0.6l-0.3-0.6l-0.3-0.6l-0.3-0.6l0.4,0.7L276.5,135.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000096763350856048029070000007990572180087644345_);">
							<path d="M256.4,149l1,1l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.2l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l-0.1,0l-0.2,0.2l-0.2,0.1
								l-0.2,0.1l-0.4,0.2l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0v0l0,0l0,0l0,0v0l0,0l0,0.1l0,0.1l0,0.1l0,0.2l0,0.1l0,0l0,0l0,0l0,0l-0.1,0.2l0,0.1l0,0l0,0l0,0l0,0l-0.1,0.2l0,0.1l0,0
								l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.2,0.1l-0.1,0l-0.1,0
								l-0.3,0.1l-0.2,0l-0.4,0.1l-0.2,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.2l-0.2,0.2l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.2,0l-0.2,0l-0.1,0l0,0l0,0l0,0l0,0l-0.3,0.1l-0.3,0.1l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3,0l-0.3,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.4-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0.1,0l0.2,0.1l0.4,0.1l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0
								l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0l0,0.1l0,0.1l0,0.1c0,0,0,0,0,0.1
								c0,0,0,0.1,0,0.1s0,0.1-0.1,0.1c0,0,0,0-0.1,0.1l0,0l0,0l-0.3,0.3l-10.8,9.4l-0.9-1.1l10.8-9.4l0.3-0.3l0,0l0,0l0,0
								c0,0,0,0,0,0c0,0,0,0-0.1,0.1c0,0,0,0-0.1,0.1c0,0,0,0,0,0.1l0,0.1l0,0.1l0,0.1l0,0.1v0.1l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1,0l-0.1,0l-0.4-0.1l-0.2-0.1l-0.1,0l0,0l-0.1,0
								l-0.1,0l-0.1,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0
								l0.1,0l0.1,0l0.1,0l0,0l0.2,0l0.3,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.2,0l0.2,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0
								l0,0l0.2,0l0.2,0l0.2,0l0,0c0,0,0,0,0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.2l0.1-0.2l0.1-0.1l0.1-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0
								l0,0l0,0l0.2-0.1l0.1,0l0.1,0l0.1,0l0.3-0.1l0.5-0.1l0.2,0l0.2,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0,0v0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1
								l0-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0.1,0l0.4-0.2l0.2-0.1l0.2-0.1l0.2-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0
								l0.1-0.1l0.1-0.1l0.1-0.1L256.4,149z"/>
							<path class="st1" d="M238.2,165.2l10.7-9.3l0.3-0.3l0,0l0,0l0,0c0,0,0,0,0,0c0,0,0,0,0-0.1c0,0,0,0,0-0.1c0,0,0,0,0,0l0,0
								l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0
								l-0.1,0l-0.1,0l-0.4-0.1l-0.2-0.1l-0.1,0l-0.1,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0-0.1l0-0.1l0-0.1
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.2,0l0.2,0l0.1,0l0,0l0,0l0.1,0l0.2-0.1l0,0l0,0l0,0l0,0l0.1,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.2-0.2l0.2-0.2l0.3-0.3l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1l0,0l0,0
								l0.1,0l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.2
								l0-0.2l0-0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.2-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0l0.1,0l0.2-0.1l0.2-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1
								l0.2-0.2l0.1-0.1l0.1-0.1l-0.6-0.6l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.2,0.1l-0.2,0.1l0,0l0,0
								l-0.1,0.1l-0.1,0l-0.1,0l-0.2,0.1l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l-0.1,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0
								l0,0l0,0.1l0,0.1l0,0v0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0
								l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l-0.9,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0.1l0,0l0,0l-0.1,0
								l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1l-0.4,0.6l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l0,0l0,0l0,0l-0.2,0l-0.2,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0.2,0.1l0.4,0.1l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0
								v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0c0,0,0,0,0,0c0,0,0,0,0,0l0,0l0,0l0,0l-0.3,0.3l-10.7,9.3L238.2,165.2z
								 M238.2,165.9l-1.3-1.4l11-9.6l0.3-0.3l0,0l0,0c0,0,0,0,0,0c0,0-0.1,0.1-0.1,0.1c0,0,0,0.1-0.1,0.1c0,0,0,0.1-0.1,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0v0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.4-0.1l-0.2-0.1l-0.2,0l-0.1,0l-0.1,0c0,0-0.1,0-0.1,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1
								l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0c0,0,0,0,0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0
								l0,0l0,0l0.1,0l0.1,0l0.1,0l0.3,0l0.2,0l0.2,0l0.2,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0.2,0l0.2,0l0,0l0,0l0.1,0
								l0.1,0l0,0l0,0l0,0l0,0l0.2-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0.1-0.2l0.2-0.2l0.1-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0.1-0.1l0.2-0.1l0.1-0.1l0.1,0l0.2-0.1l0,0l0,0l0.1,0l0.2,0l0.1,0
								l0.1,0l0.1,0l0.4-0.1l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1
								l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0
								l0.1-0.1l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l1.4,1.3l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0l-0.1,0l-0.2,0.2l-0.2,0.1l-0.2,0.1l-0.2,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0.1l0,0.2l0,0.2l0,0l0,0l0,0.1l-0.1,0.2l0,0l0,0l-0.1,0.1l-0.1,0.2l-0.1,0.1
								l-0.1,0.1l0,0l0,0l0,0l0,0L255,153l0,0l0,0l0,0l0,0l-0.1,0l-0.2,0.1l0,0l0,0l-0.1,0l-0.2,0.1l-0.2,0l-0.2,0l-0.1,0l-0.5,0.1
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.4,0.5l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0
								l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3,0l-0.3,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.3,0l-0.2,0l-0.4-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0c0,0,0,0,0,0l0,0l0,0l0,0l0.1,0l0.2,0.1l0.4,0.1l0.1,0l0.1,0l0,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1c0,0,0,0.1-0.1,0.1c0,0-0.1,0.1-0.1,0.1c0,0-0.1,0.1-0.1,0.1l0,0l0,0
								l0,0l-0.3,0.3L238.2,165.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000096763350856048029070000007990572180087644345_);">
							<path d="M256.1,148.6l0.3-0.3l0.3-0.4l0.6-0.7l0.1-0.2l0.1-0.2l0.1-0.1l0,0l-0.2-0.3l-0.3-0.4l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.2,0l-0.2,0l-0.3,0l-0.2,0
								l-0.1,0l-0.1,0l-0.2,0l0,0l0,0l-0.1,0l-0.2,0l-0.2-0.1l-0.1,0l0,0l0,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1c0,0,0,0-0.1-0.1
								l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0-0.1l0.1-0.1l0.1-0.1l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.2-0.1l0.2-0.1
								l0.1,0l0,0l0,0l0.2-0.1l0.2,0l0.1,0l0.1,0l0.2,0l0.2,0l0,0l0,0l0,0l0.1,0l0.3,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.3,0.1l0.2,0.1l0.8,0.3l0.1,0l0.1,0l0.2,0.1l0.2,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0
								c-0.5-0.1-0.3,0-0.4,0l0,0l0,0l0,0l1.1-0.1l17.5-2.2l-0.1-0.4l-0.1-0.4l-0.1-0.3l-0.1-0.3l-0.1-0.6l-0.1-0.5l-0.1-0.4
								l-0.1-0.4l-0.1-0.3L277,137l-0.2-0.5l-0.2-0.5l-0.2-0.4l-0.2-0.4l0.5,0.8l-7.6,4.4l-3.8,2.2l-1.9,1.1l-0.5,0.3l-0.2,0.1
								l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l-0.7,0.6l-0.3,0.2l-0.1,0.1l-0.1,0l0,0l0,0l0,0l0,0l-0.2,0.1l-0.2,0.1l-0.1,0l0,0l0,0l0,0l0,0
								l-0.2,0l-0.4,0.1l0,0l0,0l0,0l-0.1,0l-0.2,0l-0.2,0l0,0l0,0l0,0l-0.1,0l-0.3,0l-0.1,0l-0.1,0l-0.1,0l-0.3-0.1l-0.3-0.1
								l-0.1,0l-0.1,0l-0.9-0.3l-0.1,0l-0.1,0l-0.2-0.1l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l-0.1-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1
								c0,0,0,0-0.1-0.1c0,0-0.1,0-0.1-0.1c0,0-0.1,0-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0
								l0.1,0l0.4,0l0.3,0l0.2,0l0.1,0l0.1,0l0.2,0l0.2,0.1l0.1,0l0.1,0l0.2,0.1l0.2,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0
								l0.1,0.1l0.1,0.1l0,0l0,0l0.2,0.2l0.3,0.4l0.3,0.5l0.3,0.4l0.1,0.2l0.1,0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1
								l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l0,0l0,0l-0.3,0.3l0,0l0,0l-0.1,0.2l-0.6,0.7l-0.3,0.4l-0.3,0.4L256.1,148.6z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000039849431109644283500000010488295988117100434_" d="M259.3,143.3L259.3,143.3l-0.1,0l0,0l0,0l-0.2,0
								l-0.1,0l-0.1,0l-0.2-0.1l-0.8-0.3l-0.5-0.1l-0.3-0.1l-0.1,0l-0.1,0l-0.1,0l-0.3,0l-0.1,0l0,0l0,0l0,0l-0.2,0l-0.2,0l-0.1,0
								l0,0l0,0l0,0l0,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0.1l0,0.1l0,0.1
								l0,0l-0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0.1
								l0,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0.1,0l0,0l0.2,0.1l0.1,0l0,0l0,0l0.2,0l0.1,0l0,0l0,0l0.2,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.4,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0,0.1l0.1,0.1l0.1,0.2l0.2,0.3l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.2l-0.5,0.6l-0.3,0.3l-0.2,0.3l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l0,0l0,0
								l-0.1,0l-0.1,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.4,0.2l-0.1,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0.1l-0.1,0l-0.4,0.1l-0.2,0l-0.3,0
								l-0.1,0l-0.1,0l-0.2,0l0,0l0,0l-0.1,0l-0.2,0.1l-0.1,0l-0.1,0.1l-0.2,0.1l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0c0,0,0,0,0,0
								l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.2l0,0v0v0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0
								l0,0c0,0,0,0,0,0l0,0l-0.3,0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.2,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l-0.2,0l-0.4-0.1l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								c0,0,0,0,0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0.2l0.1,0.2l0,0.1l0.1,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1
								l0.1,0.1l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.2,0.1l0.4,0.1l0.2,0.1l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0
								l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1c0.2-0.3-0.4,0.6,0.4-0.7l0.6,2.6
								l0.7-0.6l0.2-0.1l0,0l0,0l0,0c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0-0.1,0-0.1,0.1-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1
								l0-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.2-0.1l-0.4-0.1l-0.1,0
								l-0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0.1l0,0l0.1,0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0c0,0,0,0,0,0l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0h0l0,0l0,0l0,0l0.1,0l0.4,0.1l0.2,0l0.3,0l0.3,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.3,0l0.3,0l0.1,0l0.1,0l0.3-0.1l0.3-0.1l0,0l0,0l0,0v0v0v0v0v0l0,0l0,0c0,0,0,0,0,0l0,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1
								l0.2-0.3l0.2-0.2l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.2,0l0.2,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.2-0.1l0.1,0l0.1,0l0.2-0.1
								l0,0l0,0l0,0l0.1-0.1l0.2-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.2l0-0.1l0-0.1l0,0l0,0
								l0,0l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0.2-0.1l0.2-0.1l0.2-0.1l0.2-0.2l0.1,0l0.1,0l0.1-0.1l0.1-0.1l0.1-0.1l0.2-0.2l0.4-0.3l0.3-0.4l0.3-0.4l1.1-1.3l0,0
								l0,0l0,0l0.1-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0,0l0,0l0.1-0.1l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1
								l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l-0.1-0.2l-0.7-1
								l-0.1-0.2l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.2-0.1l0,0l0,0l0,0l-0.1,0
								l-0.1,0l0,0l0,0l0,0l-0.2-0.1l0,0l0,0l-0.1,0l-0.2,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.1,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0
								l0.1,0l0.2,0.1l0.8,0.3l0.2,0.1l0.1,0l0.1,0l0.2,0.1l0.1,0l0.1,0l0.1,0L259.3,143.3z"/>
						</defs>
						<clipPath id="SVGID_00000108301545661000035560000015075356581157073303_">
							<use xlink:href="#SVGID_00000039849431109644283500000010488295988117100434_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000108301545661000035560000015075356581157073303_);">
							<polygon points="259,143.7 258.7,145.1 258.6,145.1 258.5,145.1 258.4,145 258.3,145 258.1,144.9 257.6,144.7 257.3,144.6 
								257.2,144.6 257.1,144.5 256.8,144.5 256.6,144.4 256.6,144.4 256.5,144.4 256.5,144.4 256.5,144.4 256.4,144.4 256.3,144.4 
								256.2,144.4 256.1,144.4 256.1,144.4 256.1,144.4 256.1,144.4 256.1,144.4 256.1,144.4 256,144.4 256,144.4 256,144.4 
								256,144.4 256,144.4 256,144.4 255.9,144.4 255.9,144.4 255.9,144.4 255.9,144.5 255.8,144.5 255.8,144.5 255.8,144.5 
								255.8,144.5 255.9,144.4 255.9,144.4 255.9,144.4 256,144.4 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 
								256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 256,144.3 
								256,144.3 256,144.3 256,144.2 256,144.2 256,144.2 256,144.1 255.9,144.1 255.9,144.1 255.9,144 255.8,144 255.8,144 
								255.8,143.9 255.8,143.9 255.7,143.9 255.7,143.9 255.6,143.9 255.6,143.9 255.7,143.9 255.8,143.9 255.8,143.9 255.8,143.9 
								255.8,143.9 255.9,143.9 255.9,143.9 255.9,143.9 255.9,143.9 255.9,143.9 256,143.9 256,143.9 256,143.9 256.1,143.9 
								256.1,143.9 256.2,143.9 256.3,143.9 256.6,143.9 256.8,143.9 256.9,143.9 256.9,143.9 257,143.9 257.1,143.9 257.1,143.9 
								257.1,144 257.2,144 257.3,144 257.3,144 257.3,144 257.5,144 257.6,144 257.6,144.1 257.6,144.1 257.6,144.1 257.7,144.1 
								257.8,144.1 257.8,144.2 257.8,144.2 257.9,144.2 258,144.3 258.1,144.3 258.1,144.3 258.2,144.5 258.3,144.5 258.3,144.5 
								258.3,144.5 258.4,144.6 258.5,144.7 258.5,144.7 258.5,144.8 258.6,144.8 258.6,144.9 258.7,145 258.8,145.1 259,145.3 
								259.4,145.9 259.5,146.1 259.6,146.2 259.6,146.3 259.6,146.3 259.6,146.3 259.7,146.4 259.7,146.5 259.7,146.5 259.7,146.5 
								259.7,146.5 259.7,146.6 259.8,146.6 259.8,146.6 259.8,146.7 259.8,146.7 259.8,146.7 259.8,146.8 259.8,146.8 259.8,146.9 
								259.8,146.9 259.8,146.9 259.8,146.9 259.8,147 259.8,147 259.7,147 259.7,147.1 259.7,147.2 259.7,147.2 259.7,147.3 
								259.6,147.3 259.6,147.3 259.6,147.4 259.5,147.5 259.5,147.6 259.4,147.6 259.4,147.6 259.3,147.7 259.3,147.8 259.2,147.9 
								259,148 258.9,148.1 258.9,148.2 258.7,148.4 258.3,148.8 258,149.3 257.6,149.7 257.5,149.8 257.4,149.9 257.2,150.1 
								257.2,150.2 257.1,150.3 257,150.4 256.9,150.5 256.8,150.5 256.8,150.6 256.7,150.7 256.6,150.7 256.5,150.8 256.3,151 
								256.1,151 256.1,151.1 256,151.1 255.9,151.2 255.7,151.3 255.5,151.4 255.4,151.4 255.4,151.5 255.4,151.5 255.4,151.5 
								255.4,151.5 255.4,151.5 255.4,151.4 255.4,151.4 255.5,151.4 255.5,151.4 255.5,151.4 255.5,151.4 255.5,151.4 255.5,151.4 
								255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.3 255.5,151.4 
								255.5,151.5 255.5,151.6 255.5,151.8 255.5,151.9 255.5,151.9 255.5,151.9 255.4,152 255.4,152.2 255.2,152.4 255.2,152.4 
								255.2,152.5 255.2,152.5 255.2,152.5 255.1,152.6 255,152.7 255,152.7 255,152.7 255,152.7 255,152.7 254.8,152.9 
								254.7,152.9 254.7,152.9 254.6,153 254.5,153 254.4,153 254.4,153 254.2,153.1 254.1,153.1 254.1,153.1 254,153.2 
								253.8,153.2 253.3,153.3 253,151.9 253.6,151.8 253.8,151.8 253.8,151.7 253.8,151.7 253.8,151.7 253.9,151.7 253.9,151.7 
								253.9,151.7 253.9,151.7 254,151.7 254,151.7 254,151.7 254,151.7 254,151.7 254,151.6 254,151.6 254,151.6 254,151.6 
								254,151.6 254,151.6 254.1,151.5 254.1,151.5 254.1,151.5 254.1,151.5 254.1,151.5 254.1,151.4 254.1,151.4 254.1,151.3 
								254.1,151.2 254.1,151.2 254.1,151.2 254.1,151.1 254.1,151 254.2,150.9 254.2,150.8 254.2,150.7 254.3,150.7 254.3,150.6 
								254.3,150.5 254.4,150.5 254.4,150.5 254.4,150.5 254.5,150.4 254.5,150.4 254.6,150.3 254.6,150.3 254.6,150.3 254.6,150.3 
								254.7,150.2 254.8,150.2 255.1,150 255.2,150 255.3,149.9 255.3,149.9 255.4,149.9 255.5,149.8 255.7,149.7 255.7,149.6 
								255.7,149.6 255.8,149.5 255.9,149.5 255.9,149.4 256,149.3 256.1,149.2 256.2,149.2 256.2,149.2 256.4,149 256.5,148.9 
								256.5,148.8 256.9,148.4 257.2,147.9 257.6,147.5 257.8,147.3 257.9,147.2 257.9,147.1 258,147.1 258.1,147 258.1,146.9 
								258.2,146.9 258.2,146.9 258.2,146.9 258.2,146.8 258.2,146.8 258.2,146.8 258.2,146.8 258.2,146.8 258.2,146.8 258.2,146.8 
								258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.2,146.7 258.1,146.6 
								258.1,146.5 257.8,146.2 257.7,145.9 257.6,145.8 257.5,145.7 257.5,145.7 257.5,145.7 257.5,145.7 257.5,145.7 257.4,145.6 
								257.4,145.6 257.3,145.5 257.3,145.5 257.3,145.5 257.3,145.5 257.2,145.5 257.2,145.5 257.2,145.4 257.2,145.4 257.2,145.4 
								257.2,145.4 257.1,145.4 257.1,145.4 257,145.4 257,145.4 257,145.4 257,145.4 257,145.4 257,145.4 256.9,145.3 256.9,145.3 
								256.9,145.3 256.9,145.3 256.9,145.3 256.8,145.3 256.8,145.3 256.6,145.3 256.4,145.3 256.2,145.4 256.1,145.4 256,145.3 
								256,145.3 255.9,145.3 255.9,145.3 255.7,145.3 255.6,145.3 255.6,145.3 255.5,145.3 255.4,145.3 255.4,145.3 255.4,145.2 
								255.3,145.2 255.1,145.2 255.1,145.2 255,145.1 255,145.1 255,145.1 254.9,145.1 254.9,145 254.9,145 254.8,145 254.8,144.9 
								254.8,144.9 254.7,144.8 254.7,144.8 254.7,144.7 254.7,144.7 254.6,144.6 254.6,144.6 254.6,144.5 254.6,144.5 254.6,144.4 
								254.6,144.4 254.6,144.3 254.6,144.2 254.6,144.2 254.6,144.1 254.6,144.1 254.6,144 254.6,143.9 254.7,143.9 254.7,143.8 
								254.7,143.7 254.7,143.7 254.8,143.6 254.8,143.6 254.8,143.5 254.9,143.5 254.9,143.4 254.9,143.4 255,143.4 255,143.3 
								255,143.3 255.1,143.3 255.1,143.3 255.1,143.2 255.2,143.2 255.4,143.1 255.5,143.1 255.5,143.1 255.5,143.1 255.5,143.1 
								255.5,143.1 255.6,143 255.8,143 255.9,143 255.9,143 255.9,143 256,143 256,143 256.2,143 256.4,143 256.6,143 256.8,143 
								256.8,143 256.8,143 256.8,143 256.9,143 257.2,143.1 257.5,143.2 257.7,143.3 257.8,143.3 258.1,143.4 258.6,143.6 
								258.7,143.6 258.8,143.7 258.9,143.7 259,143.7 259,143.7 							"/>
							<path class="st1" d="M253.4,153l0.3,0l0.1,0l0.1,0l0.1,0l0.2,0l0.2-0.1l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.2-0.1l0,0l0,0
								l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0.1-0.2l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.2l0-0.1l0-0.1l0-0.1l0,0l0,0v0v0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1-0.1l0.3-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1,0
								l0.1,0l0.2-0.2l0.2-0.2l0.2-0.2l0.1-0.1l0.1-0.1l0.2-0.2l0.2-0.2l0.2-0.2l0.2-0.2l0.3-0.4l0.3-0.4l0.2-0.2l0,0l0,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l-0.1-0.2l-0.1-0.2l-0.4-0.5l-0.2-0.2l-0.1-0.1l-0.1-0.1
								l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.2-0.1l0,0l0,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l0,0l0,0l-0.2,0l-0.2,0l-0.3,0l-0.3,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.2,0l0.2,0.1l0.1,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.3,0.1l0.5,0.2l0.3,0.1l0.3,0.1l0.2-0.9l-0.2-0.1l-0.2-0.1l-0.5-0.2l-0.3-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.3-0.1l-0.3,0l0,0l0,0l0,0l0,0l-0.1,0l-0.2,0l-0.1,0l0,0l0,0l0,0l0,0l-0.2,0l-0.2,0l-0.2,0.1l-0.2,0.1l0,0l0,0l0,0l0,0
								l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0.1,0l0.2,0.1l0.2,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.2,0l0.3,0
								l0.3,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0,0l0,0l0,0l0,0l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.2,0.2l0.3,0.4l0.1,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.3,0.4l-0.3,0.4l-0.2,0.2l-0.2,0.2
								l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.2,0.2l-0.1,0l-0.1,0l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.1,0.1l0,0
								l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.2
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.3,0L253.4,153z M253.2,153.6l-0.3-1.9l0.6-0.1l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0-0.1l0-0.2l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1
								l0.1-0.1l0,0l0,0l0.1-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.1,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.2-0.2l0.2-0.2l0.1-0.1l0.1-0.1l0.3-0.4l0.4-0.4l0.4-0.4l0.2-0.2l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.3-0.4l-0.2-0.2l0-0.1l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l-0.1-0.1l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.3,0l-0.2,0
								l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0
								l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0-0.1l0.1-0.1l0,0l0.1-0.1l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0.2-0.1l0.1-0.1l0.1,0l0,0
								l0,0l0,0l0.2-0.1l0.2,0l0,0l0,0l0,0l0.1,0l0.1,0l0.2,0l0.1,0l0,0l0,0l0,0l0.1,0l0.2,0l0.1,0l0,0l0,0l0.2,0l0.2,0l0,0l0,0
								l0.1,0l0.3,0.1l0.5,0.2l0.5,0.2l0.2,0.1l0.1,0l0,0l0,0l0.1,0l-0.4,1.9l-0.2,0l0,0l0,0l-0.1,0l-0.3-0.1l-0.6-0.2l-0.5-0.2
								l-0.2-0.1l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0h0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0
								l0,0l0-0.1l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0-0.1l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0.1,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.3,0l0.2,0l0.1,0l0,0l0.1,0l0.2,0l0.2,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0
								l0.1,0.1l0,0l0,0l0.1,0l0.2,0.1l0.2,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.2,0.2l0.4,0.6l0.1,0.2
								l0,0l0,0l0,0.1l0.1,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l-0.2,0.2
								l-0.1,0.1l0,0l0,0l0,0l0,0l-0.2,0.2l-0.4,0.4l-0.4,0.4l-0.4,0.5l-0.1,0.1l-0.1,0.1l-0.2,0.2l-0.2,0.2l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l0,0l0,0h0l0,0v0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0v0l0,0v0l0,0l0,0l0,0.1l0,0.1
								l0,0.3l0,0.1l0,0l0,0l0,0l0,0.1l-0.1,0.2l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l-0.2,0.2L255,153l-0.1,0l0,0l0,0
								l0,0l-0.1,0.1l-0.1,0.1l-0.1,0l0,0l0,0l-0.2,0.1l-0.1,0l-0.1,0l-0.2,0l-0.2,0L253.2,153.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000108301545661000035560000015075356581157073303_);">
							<rect x="223.1" y="189.5" transform="matrix(0.2277 -0.9737 0.9737 0.2277 0.8576 380.7858)" width="34.7" height="0.7"/>
							<path class="st1" d="M236.8,206.5l7.8-33.3l-0.5-0.1l-7.8,33.3L236.8,206.5z M237,207.1l-1-0.2l8-34.3l1,0.2L237,207.1z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000108301545661000035560000015075356581157073303_);">
							<path d="M243.9,172.6l4-17.1l0.3-1.1l0-0.1l0,0c-0.3,0.5-0.4,0.7-0.4,0.7l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l-0.1,0l-0.3-0.1l-0.3-0.1l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l-0.1-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1l0-0.1l-0.1-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0
								l0,0l0.1-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0.2,0l0.5,0.1l0.2,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.2,0l0.2,0l0.2-0.1l0.1,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0
								l0.1,0l0.1,0l0.1,0l0.2,0l0.2-0.2l0.1-0.1l0,0l0,0l0-0.1l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0.1-0.1l0,0l0,0l0,0c0,0,0,0,0,0l0,0
								l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0l0.1-0.1l0.1-0.1l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.4,2.3l-0.2,0l0,0l-0.5,0.6
								l-0.2,0.2l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3,0l0,0l0,0l0,0l0,0l0,0l0,0v0v0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.4,0.1
								l-0.4,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2,0l-0.3,0l-0.6-0.1l-0.1,0l0,0l0,0v0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0v0l0,0l0,0l0,0l0-0.1l0,0l-0.1-0.1
								l-0.1-0.1l-0.1,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0l0.3,0.1l0.3,0.1l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0,0l0.1,0.1l0.1,0l0.1,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0
								l-0.4,0.4l-0.4,0.4l0,0l0,0l0,0c0,0,0,0,0,0l0,0.1l0,0.1l-0.1,0.3l-0.1,0.5l-0.5,2.1l-1,4.3l-2,8.6L243.9,172.6z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000166634161866045610750000018270741325183841967_" d="M231,145.5L231,145.5L231,145.5l0,0.1l0,0.1l0,0.2
								l0,0.2l0,0.4l-0.1,0.8l0,0.2l0,0.1l0,0.2l0,0.2l0,0.2l0,0.3l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l-0.1,0.2l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.4,0.2
								l-0.3,0.2l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.2,0.1l0.1,0.1l0,0l0,0
								l0,0l0.1,0l0.4,0l0.4,0l0.4,0l0.4,0.1l0.4,0.1l0.4,0.1l0.4,0.1l0.4,0.1l0.4,0.1l0.8,0.2l0.8,0.2l0.4,0.1l0.4,0.1l0.8,0.2
								l0.4,0.1l0.4,0.1l0.8,0.3l0.8,0.3l0.8,0.3l0.4,0.2l0.2,0.1l0,0v0v0v0l0,0l0.1,0l1.6,0.4l6.4,1.5l0.6,2.6l-6.7-1.6l-1.7-0.4
								l-0.8-0.2l-0.2,0l-0.2-0.1l-0.2-0.1l-0.4-0.2l-0.8-0.3l-0.8-0.3l-0.4-0.1l-0.4-0.1l-0.4-0.1l-0.4-0.1l-0.8-0.2l-0.4-0.1
								l-0.4-0.1l-0.4-0.1l-0.4-0.1l-0.4-0.1l-0.4-0.1l-0.8-0.1l-0.8-0.1l-0.4-0.1l-0.4,0l-0.4,0l-0.4,0l-0.4,0l-0.1,0l-0.1,0l0,0
								c0,0,0,0,0,0l0,0l-0.2-0.1l-0.5-0.3l-0.1-0.1l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1c0,0,0,0,0,0l0,0l-0.1-0.1l-0.1-0.1
								l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1c0,0,0,0,0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0-0.1
								l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1,0l0.1-0.1l0.1-0.1l0.2-0.1l0.4-0.2l0.2-0.1l0-0.2l0-0.5l0-0.1l0-0.2l0-0.3l0.1-1.5
								L231,145.5z"/>
						</defs>
						<clipPath id="SVGID_00000060021689048841213150000011028852400836253613_">
							<use xlink:href="#SVGID_00000166634161866045610750000018270741325183841967_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000060021689048841213150000011028852400836253613_);">
							<rect x="271.2" y="164.8" transform="matrix(0.7537 -0.6572 0.6572 0.7537 -52.812 223.316)" width="0.7" height="34.7"/>
							<path class="st1" d="M260.2,169.4l22.4,25.8l0.3-0.3l-22.5-25.8L260.2,169.4z M259.6,169.2l0.7-0.6l23.1,26.5l-0.7,0.6
								L259.6,169.2z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000060021689048841213150000011028852400836253613_);">
							<path d="M239.9,152.9l-0.5,1.3l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.3-0.1l-0.3-0.1l-0.5-0.1
								l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.3,0l-0.3,0l-0.5-0.1l-0.5-0.1l-0.6,0l-0.2,0l-0.1,0l0,0
								l0,0c0,0,0,0,0,0l0,0l-0.1-0.1l-0.3-0.2l-0.2-0.1l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0
								l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0.1-0.1l0,0l0,0l0.1-0.1l0.1,0
								l0.1,0l0.1-0.1l0.2-0.1l0.2-0.1l0.2-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1
								l0-0.1l0-0.2l0-0.3l0-0.3l0-0.2l0-0.2l0-0.6l0.1-1.1l1.4,0l-0.1,1.1l0,0.6l0,0.1l0,0.1l0,0.2l0,0.3l0,0.2l0,0.2l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0
								l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.1,0.1l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.2,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.5,0l0.6,0.1
								l0.6,0.1l0.3,0l0.3,0l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.5,0.1l0.5,0.1l0.3,0.1l0.3,0.1l0.5,0.2l0.5,0.2
								l0.5,0.2l0.5,0.2l0.5,0.2l0.5,0.2L239.9,152.9z"/>
							<path class="st1" d="M229.3,145.8l-0.1,1.1l0,0.6l0,0.2l0,0.2l0,0.3l0,0.3l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0L229,149l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l-0.1,0.1l0,0
								l0,0l0,0l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0
								l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.2,0.1l0.3,0.2l0,0l0,0l0,0l0,0l0,0l0.1,0l0.2,0l0.6,0l0.5,0.1l0.5,0.1l0.3,0l0.3,0
								l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.1l0.5,0.2l0.5,0.2l0.5,0.2l0.5,0.2l0.5,0.2l0.5,0.2
								l0.5,0.2l0.3-0.8l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.1l-0.5-0.1l-0.5-0.1
								l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.3,0l-0.3,0l-0.6-0.1l-0.6-0.1l-0.5,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0
								l-0.2-0.1l-0.2-0.1l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1
								l0.3-0.2l0.2-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1
								l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.3l0-0.3l0-0.1l0-0.1l0-0.5l0.1-1.1L229.3,145.8z M228.8,145.7l1.9-0.2l0,0
								c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l0,0.2l0,0.3l0,0.6l0,0.6l0,0.2l0,0.1l0,0.1l0,0.6l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l-0.1,0.1l0,0.1l0,0l-0.1,0.1l0,0l0,0L230,150l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.3,0.2
								l-0.2,0.1l-0.2,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.2,0.1l0.1,0.1l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0.5,0l0.6,0.1l0.6,0.1l0.3,0l0.3,0l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.1l0.6,0.2
								l0.6,0.2l0.6,0.2l0.6,0.2l0.5,0.2l0.5,0.2l0.5,0.2l1,0.4l-0.6,1.8l-1.1-0.4l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2l-0.5-0.2
								l-0.5-0.2l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.5-0.1l-0.3,0l-0.3,0l-0.5-0.1l-0.5-0.1
								l-0.6-0.1l-0.3,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1,0l-0.1-0.1l-0.4-0.2l-0.2-0.1l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0
								l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0,0l0,0l0.2-0.1l0.3-0.2l0.2-0.1l0.2-0.1l0.1-0.1l0,0l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.5l0-0.2l0-0.2l0-0.2l0-0.1l0-0.6L228.8,145.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000060021689048841213150000011028852400836253613_);">
							<path d="M240.1,152.5l4.3,1l2.2,0.5l1.1,0.3l0.3,0.1l0.1,0l0.1,0l0,0c-0.5,0.8-0.3,0.5-0.4,0.6l0,0l0,0l0,0l1.1,0.2l17.2,3.5
								l-0.1,0.5l-0.1,0.5l-0.1,0.5l-0.2,0.5l-0.2,0.5l-0.2,0.5l-0.2,0.5l-0.1,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3
								l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.3,0.3L262,167l-0.3,0.3l-0.3,0.3l-0.3,0.3l-0.8,0.7
								l-0.1,0l-0.1,0.1l-0.2,0.2l-0.5,0.4l-5.8-6.6l-2.9-3.3l-1.4-1.7l-0.4-0.4l-0.2-0.2l-0.1-0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0
								l-0.5-0.1l-8.9-2.1L240.1,152.5z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<polygon id="SVGID_00000005266349067852534160000001705362577490158267_" points="120.6,71.6 87.9,64.7 85.9,66.7 
								120.1,73.9 							"/>
						</defs>
						<clipPath id="SVGID_00000165953655189966771670000001662917669175025067_">
							<use xlink:href="#SVGID_00000005266349067852534160000001705362577490158267_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000165953655189966771670000001662917669175025067_);">
							<rect x="108.5" y="59.2" transform="matrix(0.2072 -0.9783 0.9783 0.2072 17.6901 162.6097)" width="1.4" height="22.5"/>
							<path class="st1" d="M98.3,68.5l21.7,4.6l0.2-0.9l-21.7-4.6L98.3,68.5z M97.8,69l0.4-1.9l22.3,4.7l-0.4,1.9L97.8,69z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000165953655189966771670000001662917669175025067_);">
							<rect x="35.2" y="72.6" transform="matrix(0.9777 -0.2101 0.2101 0.9777 -14.1743 12.6691)" width="34.7" height="0.9"/>
							<path class="st1" d="M35.9,76.9l33.4-7.2l-0.1-0.6l-33.4,7.2L35.9,76.9z M35.5,77.4l-0.3-1.2l34.4-7.4l0.3,1.2L35.5,77.4z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000165953655189966771670000001662917669175025067_);">
							<path d="M69.5,68.6l17.2-3.7l1.1-0.2l0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l0.1,0l0.2,0l0.3,0.1l1.4,0.3l2.8,0.6l5.6,1.2l-0.5,2.3
								l-11.2-2.4l-0.7-0.1l0,0l0,0l0,0c0,0,0,0,0,0l-0.1,0l-0.1,0l-0.3,0.1l-0.5,0.1l-2.1,0.5l-4.3,0.9l-8.6,1.8L69.5,68.6z"/>
						</g>
					</g>
					<g>
						<defs>
							<polygon id="SVGID_00000127011822788703990650000014481107637009964718_" points="80.9,32 87.9,64.7 85.9,66.7 78.6,32.5 
															"/>
						</defs>
						<clipPath id="SVGID_00000049908076778750991470000004900573377038495646_">
							<use xlink:href="#SVGID_00000127011822788703990650000014481107637009964718_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000049908076778750991470000004900573377038495646_);">
							<rect x="62.3" y="99.6" transform="matrix(0.2072 -0.9783 0.9783 0.2072 -34.7525 157.1967)" width="34.7" height="0.9"/>
							<path class="st1" d="M82.9,83.3l-7.1,33.4l0.6,0.1l7.1-33.4L82.9,83.3z M82.7,82.7l1.2,0.3l-7.3,34.4l-1.2-0.3L82.7,82.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000049908076778750991470000004900573377038495646_);">
							<rect x="81.4" y="32.2" transform="matrix(0.9777 -0.2102 0.2102 0.9777 -7.289 18.2287)" width="1.4" height="22.5"/>
							<path class="st1" d="M79.3,32.7L84,54.3l0.9-0.2l-4.7-21.7L79.3,32.7z M78.8,32.5l1.9-0.4l4.8,22.3l-1.9,0.4L78.8,32.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000049908076778750991470000004900573377038495646_);">
							<path d="M85.6,54.3l1.2,5.6l0.6,2.8l0.3,1.4l0.1,0.3l0,0.2l0,0.1l0,0l0,0.1l-0.2,1.1L84,83l-1.5-0.3l1.8-8.6l0.9-4.3l0.5-2.2
								l0.1-0.5l0.1-0.3l0-0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.1-0.7l-2.4-11.1L85.6,54.3z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000109735584062947626880000006505551202026775986_" d="M93.2,89.4l-2.8-12.8l-1.4-6.4l-0.7-3.2L88,65.3
								l-0.2-0.8l-0.1-0.4l0-0.2l0-0.1l0-0.1l0,0l0,0l0,0c0-0.1,0-0.1,0.1-0.2l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0
								l-0.2,0L85.1,63l5.8,26.8L93.2,89.4z"/>
						</defs>
						<clipPath id="SVGID_00000171686196925716891130000012290688502602964905_">
							<use xlink:href="#SVGID_00000109735584062947626880000006505551202026775986_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000171686196925716891130000012290688502602964905_);">
							<rect x="89.5" y="72" transform="matrix(0.9777 -0.2102 0.2102 0.9777 -14.9802 20.7594)" width="1.4" height="17.7"/>
							<path class="st1" d="M87.9,72.4l3.7,17l0.9-0.2l-3.7-17L87.9,72.4z M87.3,72.3l1.9-0.4L93,89.4l-1.9,0.4L87.3,72.3z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000171686196925716891130000012290688502602964905_);">
							<polygon points="72.4,52.3 72.6,52.1 72.8,51.9 73,51.7 73.1,51.5 72.9,51.7 47.1,28.6 47.3,28.3 46.7,29.1 46,29.9 
								45.4,30.6 44.8,31.4 							"/>
							<path class="st1" d="M47.3,28.7l25.5,22.8l0.2-0.2l-0.2,0.3l-0.2,0.3L45.9,30.4l0.8-1l0.4-0.5l0.4-0.5L47.3,28.7z M46.8,28.5
								l0.3-0.4l-0.5,0.5l-0.4,0.5l-0.9,1.1l-0.4,0.5l-0.4,0.5l-0.4,0.5l-0.4,0.5l28.7,20.4l0.2-0.3l0.2-0.3l0.2-0.3l0.2-0.3L73,52
								L46.8,28.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000171686196925716891130000012290688502602964905_);">
							<path d="M72.2,53l14.6,9.8l0.9,0.6l0.1,0l0,0c-0.1,0.1-0.1,0.1-0.1,0.2l0,0l0,0l0,0.1l0,0.1l0.1,0.3l0.2,1.1l0.5,2.2l0.9,4.4
								l-2.3,0.5l-1.9-8.8L85.1,63l0,0l0,0l0,0c0,0,0,0,0,0l-0.1,0L85,62.9l-0.2-0.2l-0.4-0.4l-1.6-1.5l-3.3-2.9l-6.6-5.9l0.4-0.4
								l-0.2,0.2L73,52l-0.3,0.4l-0.3,0.4L72.2,53z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000072992416731627208700000016730380941621363586_" d="M94.2,70.7l-4.9-12.2l-1.2-3l-0.1-0.2l0,0l0,0l0,0
								l0,0l0,0l0,0.1l0,0l0,0l0,0v0v0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0
								l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1-0.1c0,0,0.1,0,0.1-0.1l0.1-0.1
								c0,0,0,0,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1l0-0.1l0,0l0,0l-0.1,0.2l-0.1,0.2l0.1,1.3l0.1,0.8l0,0.4l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.2l0,0.1l0,0.1l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l-0.1,0.2L89,60.2l-0.1,0.2l-0.1,0.1l0,0.1l0,0.1l0,0.2
								l-0.1,0.2l-0.1,0.2l-0.1,0.2L88.5,62l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1L88.1,63L88,63.1l-0.1,0.1l-0.1,0.1
								l-0.1,0.1l-0.1,0.1l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0L85.1,63l0.3-0.3l0.1-0.2l0.1-0.1l0-0.1l0-0.1
								l0-0.1l0.1-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0-0.2l0-0.2l0-0.2l0.1-0.4l0-0.1l0-0.1l0-0.1
								l0.1-0.3l0.2-0.4l0.2-0.4l0.1-0.2l0.1-0.2l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								c0,0,0,0,0,0l0,0l0-0.1l0-0.4l-0.1-1.7l0-0.4l0-0.2l0-0.1l0-0.1l0-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1
								l0.1-0.2l0.1-0.1l0.1-0.2l0-0.1l0-0.1l0,0c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1
								c0,0,0.1-0.1,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0.1,0,0.1-0.1c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1
								l0,0.1l0,0.1l0.1,0.1l0,0l0,0.1l0.1,0.2l0.3,0.8l0.6,1.6l5.2,12.7L94.2,70.7z"/>
						</defs>
						<clipPath id="SVGID_00000112616736347208905470000002088465323867394208_">
							<use xlink:href="#SVGID_00000072992416731627208700000016730380941621363586_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000112616736347208905470000002088465323867394208_);">
							<rect x="34.7" y="70.4" transform="matrix(0.9776 -0.2103 0.2103 0.9776 -13.7141 12.5308)" width="34.7" height="0.7"/>
							<path class="st1" d="M68.7,66.9l-33.4,7.2l0.1,0.4l33.4-7.2L68.7,66.9z M69.1,66.6l0.2,1L35,74.9l-0.2-1L69.1,66.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000112616736347208905470000002088465323867394208_);">
							<polygon points="89,55 87.7,54.5 87.8,54.2 87.8,54.1 87.9,54.1 87.9,54 87.9,54 88,53.9 88,53.9 88,53.9 88.1,53.8 
								88.1,53.8 88.1,53.8 88.2,53.7 88.2,53.7 88.3,53.7 88.4,53.7 88.4,53.7 88.4,53.7 88.5,53.7 88.5,53.7 88.6,53.7 88.6,53.7 
								88.7,53.7 88.7,53.7 88.7,53.7 88.8,53.7 88.8,53.7 88.9,53.7 88.9,53.7 89,53.8 89,53.8 89.1,53.8 89.1,53.9 89.2,54 
								89.3,54 89.4,54.1 89.5,54.2 89.5,54.3 89.6,54.3 89.6,54.4 89.6,54.4 89.6,54.5 89.7,54.5 90.1,55.6 90.9,57.6 92.6,61.7 
								95.9,69.9 94.6,70.4 91.3,62.2 89.6,58.1 88.8,56.1 88.4,55.1 88.4,55.1 88.3,55.1 88.3,55.1 88.4,55.1 88.4,55.1 88.4,55.1 
								88.4,55.1 88.4,55.1 88.4,55.1 88.4,55.1 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 88.3,55 
								88.4,55 88.4,55 88.4,55.1 88.5,55.1 88.5,55.1 88.5,55.1 88.6,55.1 88.6,55.1 88.7,55.1 88.7,55.1 88.7,55 88.8,55 88.8,55 
								88.9,55 88.9,55 88.9,54.9 89,54.9 89,54.9 89,54.9 89.1,54.8 89.1,54.8 89.1,54.8 89.1,54.7 89.1,54.7 89.1,54.7 89.1,54.7 
								89.1,54.7 89.1,54.8 							"/>
							<path class="st1" d="M95.6,69.9l-3.3-8.1l-1.6-4l-0.8-2l-0.4-1l-0.1-0.1l0-0.1l0-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1
								l-0.1-0.1l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1
								l0,0.1l0,0l0,0l0,0.1L88,54.4l0.8,0.4l0.1-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0.4,1l0.8,2l1.6,4
								l3.3,8.1L95.6,69.9z M96.2,69.9l-1.8,0.7L91,62.3l-1.7-4.2l-0.8-2.1l-0.2-0.5l-0.1-0.3l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0
								l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l-0.1,0.2l-1.8-0.6l0.1-0.2l0.1-0.1l0.1-0.1
								l0-0.1l0,0l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0
								l0.1,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0l0.1,0.1l0.1,0.3l0.2,0.5l0.8,2.1l1.7,4.2L96.2,69.9z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000112616736347208905470000002088465323867394208_);">
							<path d="M89.4,55.3l0.1,1.7l0,0.6l0,0.3l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2
								l-0.1,0.3L89,60.2l-0.1,0.2l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l-0.1,0.3l-0.1,0.3l-0.1,0.3l0,0.2L88.5,62l-0.1,0.2l-0.1,0.2
								l-0.1,0.2l-0.1,0.2l-0.1,0.2L88.1,63L88,63.1l-0.1,0.2l-0.1,0.1l0,0.1l0,0c-0.1,0.2-0.1,0.1-0.1,0.2l0,0l0,0l0,0l-1.1,0.2
								l-17.2,3.7l-0.3-1.2l8.6-1.8l4.3-0.9l2.1-0.5l0.5-0.1l0.3-0.1l0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0.4-0.4l0.1-0.1l0.1-0.1
								l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0-0.2l0-0.2l0-0.1l0-0.1
								l0-0.1l0-0.1l0.1-0.2l0.1-0.3l0.2-0.5l0.1-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0,0l-0.1-1L87.1,56l0-0.6l0-0.2l0-0.1l0,0v0
								c0,0,0,0,0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1L89.4,55.3z"/>
						</g>
					</g>
				</g>
				<g>
					<g>
						<defs>
							<path id="SVGID_00000080194990686980062670000013963702924451696525_" d="M51.9,3.4l-0.4,0.2l-0.2,0.1l-0.2,0.1L51,4
								l-0.2,0.1l-0.3,0.3l-1.1,1l-0.6,0.5L48.6,6L48.6,6l-0.1,0.1l-0.1,0.1l-0.3,0.3l-1.1,1.1L45,9.7l0,0l0,0l-0.1,0.1l-0.1,0.1
								l-0.1,0.2l-0.2,0.3L44,11l-0.4,0.6l-0.1,0.2l0,0l0,0l0,0l0,0.1l0,0.1l-0.2,0.3l-1.3,2.7l-0.7,1.3l-0.3,0.7l-0.2,0.4l0,0l0,0
								l0,0.1l0,0.1L40.5,18l-0.8,2.9l-0.4,1.4l-0.1,0.4L39,23l-0.2,0.7l-0.4,1.4l-0.2,0.7L38,26.2l-0.1,0.2l0,0.1l0,0c0,0,0,0,0,0
								l0,0l0,0.3l-0.1,1.5l0,0.4l0,0.1l0,0l0,0h0l0,0l0,0l0,0l0,0l0,0l-0.2,0.7l-0.8,2.9l-0.1,0.4l-0.1,0.4L36.4,34l-0.3,1.5
								L36,36.2l-0.2,0.7l-0.1,0.3l-0.1,0.3l-0.1,0.3l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.3L35,39.6l-0.6,1.4l-0.6,1.4
								l-0.1,0.2l-0.1,0.2L33.6,43l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.2l0,0l0,0l0,0l0,0v0l0,0l0,0v0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0
								l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.3l0,0.2l0,0.1l0,0l0,0l0,0c-0.1,0,0.3-0.1-0.3,0.1l0.1,0l0.1,0l0.1,0.1l0,0l0,0l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.2,0.1l0.1,0.2l0.1,0.2l0.1,0.2l0.9,1.3l0.3-1.6l0.1-0.4l0.1-0.4l0-0.4l0-0.2l0-0.2l0-0.1
								l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0-0.1L36,44.7l-0.1-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1
								l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0-0.1l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.2l0.1-0.4l0.3-0.7
								l0.6-1.4l0.3-0.7l0.1-0.4l0.2-0.4l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2L38,38l0.1-0.2l0-0.2l0.1-0.4l0.1-0.4l0.2-0.8
								l0.3-1.5l0.1-0.7l0.1-0.4l0.1-0.4l0.4-1.5l0.4-1.5l0.1-0.4l0-0.2l0-0.2l0,0l0,0l0-0.1l0.1-0.8l0.1-1.3l0.5-1.5l0.5-1.5
								l0.2-0.8l0.2-0.8l0.9-3l0.2-0.8l0.1-0.2l0-0.1l0,0l0,0l0,0l0,0l0,0l0-0.1l0.1-0.2l0.7-1.4L45,14l0.4-0.7l0.1-0.2l0,0l0,0l0,0
								l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0.2-0.3l0.9-1.3l0.1-0.2l0-0.1v0v0l0,0l0,0v0l0.1-0.1l0.1-0.1l0.6-0.6l1.1-1.1
								l1.1-1.1l0.5-0.5l0.6-0.5l1.2-1L52.2,6l0.1,0l0.1,0l0.1,0l0.1,0l0.3-0.2l0.3-0.2L51.9,3.4z"/>
						</defs>
						<clipPath id="SVGID_00000022560352424871207780000016827600845167873944_">
							<use xlink:href="#SVGID_00000080194990686980062670000013963702924451696525_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000022560352424871207780000016827600845167873944_);">
							<path d="M51.9,3.9l0.7,1.2l-0.2,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1L52,5.6l-0.1,0.1l-0.8,0.6l-0.8,0.7L50,7.3l-0.1,0.1l0,0l0,0
								l-0.2,0.2l-2.8,2.9l-0.4,0.4l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0.2l-0.6,0.8l-0.6,0.8l0,0.1l0,0.1l-0.1,0.2l-0.2,0.4l-1.8,3.6
								l-0.5,0.9l-0.1,0.2l-0.1,0.2l-0.1,0.5l-0.6,1.9L41,22.8l-0.1,0.5l-0.1,0.5l-0.3,1l-0.6,1.9l-0.1,0.2l0,0l0,0l0,0.1l0,0.5
								l-0.1,1l0,0.5l0,0.1l0,0.1l0,0l0,0l0,0l0,0.2l-0.1,0.2l-0.3,1l-0.5,1.9l-1.4-0.4l0.5-1.9l0.3-1l0.1-0.2l0-0.1l0,0l0,0l0,0
								l0-0.5l0.1-1l0-0.5l0-0.2l0-0.1c0,0,0,0,0,0l0,0l0,0l0,0l0.1-0.3l0.6-1.9l0.3-1l0.1-0.5l0.1-0.5l0.6-1.9l0.6-1.9l0.1-0.5
								l0.1-0.3l0.1-0.3l0.5-0.9l1.8-3.6l0.2-0.4l0.1-0.2l0.1-0.2l0.1-0.1l0.6-0.8l0.6-0.8l0.2-0.2l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1
								l0.4-0.4l2.8-2.9l0.2-0.2l0,0l0,0L49,6.3l0.1-0.1l0.4-0.3l0.8-0.7L51,4.5l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.2-0.2L51.9,3.9z
								"/>
							<path class="st1" d="M38.5,32.2l0.5-1.9l0.3-1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0-0.3l0-0.5l0.1-1l0-0.5l0,0l0,0l0,0l0,0l0,0
								l0-0.1l0.1-0.2l0.6-1.9l0.3-0.9l0.1-0.5l0.1-0.5l0.6-1.9l0.6-1.9l0.1-0.5l0-0.1l0,0l0,0l0,0l0,0l0.1-0.2l0.4-0.9l1.8-3.5
								l0.2-0.4l0.1-0.2l0.1-0.1l0,0l0,0l0.6-0.8L46,11l0.1-0.2l0.1-0.1l0,0l0,0l0,0l0,0l0.3-0.3l2.8-2.8l0.3-0.3l0.4-0.3l0.8-0.6
								l0.8-0.6l0.2-0.2l0.1-0.1l0.1-0.1l0.2-0.1L52.3,5l-0.5-0.8l-0.2,0.1l-0.2,0.2l-0.1,0.1l-0.1,0.1L51,4.9l-0.8,0.6l-0.8,0.6
								l-0.4,0.3l-0.4,0.4l-2.8,2.8l-0.4,0.4l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.2l-0.6,0.8l-0.6,0.8l0,0.1l0,0.1L44,12.4
								l-0.1,0.2l-0.2,0.4l-1.8,3.5l-0.4,0.9l-0.1,0.2l0,0l0,0l0,0l0,0l0,0.1l0,0.1L41,18.5l-0.6,1.9l-0.6,1.9l-0.1,0.5l-0.1,0.5
								l-0.3,0.9l-0.6,1.9l-0.1,0.2l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.5l-0.1,1l0,0.5l0,0.2l0,0l0,0l0,0l0,0.1l-0.3,1L37.7,32
								L38.5,32.2z M38.9,32.8L37,32.3l0.5-2l0.3-1l0.1-0.5l0,0l0,0l0,0l0-0.1l0-0.3l0.1-1l0-0.5l0-0.3l0-0.1l0,0l0,0c0,0,0,0,0,0
								l0-0.1l0.1-0.2l0.6-1.9l0.3-1l0.2-0.5l0.1-0.5l0.6-2l0.6-2l0.1-0.5l0.1-0.3l0,0l0,0l0,0l0-0.1l0-0.1l0.1-0.1l0.5-0.9l1.8-3.7
								l0.2-0.5l0.1-0.2l0-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.6-0.8l0.6-0.8L45,9.9l0.1-0.1l0.1-0.1l0.2-0.2l0.4-0.4l2.9-2.9l0.1-0.1
								l0.1-0.1l0.2-0.2l0.4-0.3l0.8-0.7l0.4-0.3l0.2-0.2l0.1-0.1L51,4.2l0.1-0.1L51.3,4l0.1-0.1l0.1-0.1l0.2-0.2L52,3.6l1,1.7
								l-0.2,0.1l-0.2,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1L52,5.8L51.9,6l-0.4,0.3L50.7,7l-0.4,0.3l-0.2,0.2L50,7.6
								L50,7.6l-2.9,2.9l-0.4,0.4L46.6,11l0,0l0,0l-0.1,0.1L45.9,12l-0.6,0.8l-0.1,0.1l0,0l-0.1,0.2l-0.2,0.5l-1.8,3.7l-0.5,0.9
								l-0.1,0.1l0,0.2L42.4,19l-0.6,2l-0.6,2l-0.1,0.5l-0.2,0.5l-0.3,1l-0.6,2l0,0l0,0l0,0l0,0l0,0.2l0,0.5l-0.1,1l0,0.3l0,0.2
								l0,0.1l0,0c0,0,0,0,0,0l0,0l0,0.1l-0.1,0.5l-0.3,1L38.9,32.8z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000022560352424871207780000016827600845167873944_);">
							<polygon points="34.6,66 34.1,66 33.6,66 33.1,65.9 32.9,65.9 32.7,65.9 33.3,66 29.2,100.4 28.5,100.3 29.4,100.4 
								30.2,100.5 31,100.6 31.8,100.6 32.7,100.6 33.6,100.7 34.5,100.7 35.5,100.7 							"/>
							<path class="st1" d="M29,100.1l4.1-33.9l-0.4-0.1l0.3,0l0.3,0l0.3,0l0.3,0l-1,34.2l-1.1,0l-1.1-0.1l-1.1-0.1l-1.1-0.1
								L29,100.1z M29.4,100.7l-0.9-0.1l1.1,0.1l1.1,0.1l1.1,0.1l0.6,0l0.6,0l0.6,0l0.6,0l1.3,0l0.7,0l0.7,0l0.8-0.1l0.8-0.1
								l-3.1-35l-0.4,0l-0.4,0l-0.4,0l-0.3,0l-0.3,0l-0.3,0l-0.3,0l-0.3,0l0.9,0.1L29.4,100.7z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000022560352424871207780000016827600845167873944_);">
							<path d="M36.5,65.6l-2.7-17.4l-0.2-1.1l0-0.1l0,0c0.2-0.1,0.3-0.1,0.3-0.1l0,0l0,0l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0,0l0,0
								l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l-0.1-0.1l-0.1-0.3l-0.1-0.2l-0.1-0.2l0-0.2l0-0.2
								l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0.1-0.1l0.1-0.3l0.2-0.5l0.8-1.9
								l0.4-0.9l0.2-0.5l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.5l0.1-0.5l0.1-0.5l0.2-1l0.2-1l0.1-0.5l0.1-0.5l0.1-0.5l0.1-0.5
								l2.3,0.6L39,33.3l-0.1,0.5l-0.1,0.5l-0.1,0.5l-0.2,1l-0.2,1l-0.1,0.5l-0.1,0.5L38,38.3l-0.1,0.3l-0.1,0.3l-0.1,0.3l-0.1,0.3
								l-0.2,0.5L37,40.8l-0.8,1.9L36,43.2L36,43.4l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0
								l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2
								l0,0.2l0,0.2l0,0.2l0,0.2l0,0.3l0,0.3l0,0.3l-0.1,0.5L36,48.5l-0.2,1l0,0.1l0,0.1l0,0.1l0,0.3l-0.1,0.5l-0.3,2.2l-0.5,4.4
								l-1.1,8.7l-1.1-0.1l0.4,0l0.4,0l0.4,0l0.4,0l0.5,0l0.5,0l0.3,0l0.3,0l0.3,0L36.5,65.6z"/>
						</g>
					</g>
					<g>
						<defs>
							<path id="SVGID_00000043439481557132133380000011605757998820692618_" d="M10.2,80.5l0-0.8l0-0.8l0.1-0.8l0.1-0.8l0.1-0.8
								l0.1-0.8l0.2-1.5l0.4-3l0.2-1.5l0-0.4l0.1-0.4l0-0.2l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.4l0.2-0.4l0.2-0.4
								l0.2-0.4l0.2-0.4l0.3-0.7l0.2-0.3l0.2-0.4l0.1-0.2l0,0l0,0l0.1-0.1l0.2-0.4l0.1-0.1l0,0l0,0l0.1-0.2l0.3-0.3l0.3-0.3l0.1-0.2
								l0,0l0,0l0.1-0.1l0.3-0.3l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.3-0.3l0.2-0.1l0.2-0.1l0.3-0.2l0.3-0.2l0.2-0.1
								l0.1-0.1l0.1,0l0.4-0.2l0.1,0l0.1,0l0.2-0.1l0.4-0.2l0.4-0.2l0.2-0.1l0.2-0.1l0.4-0.1l0.1,0l0.1,0l0.2-0.1l0.4-0.1l0.4-0.1
								l0.2-0.1l0.2,0l0.8-0.2l0.7-0.2l0.7-0.2l0.8-0.1l0.8-0.1l0.8-0.1l0.4,0l0.4,0l0.4,0l0.4,0l0.4,0l0.4,0l1.5,0l2.4,0l0.1-0.1
								L32,57.8l-0.2-0.3l-0.1-0.2l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0-0.2l0-0.2l0-0.2l0-0.4l0-0.4l0-0.7l0-1.5l0-0.4l0-0.4l0-0.4l0-0.4l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0.1-0.2l0.1-0.2
								l0.1-0.3l0,0l0,0l0,0l0-0.1l0,0c0,0,0,0,0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0.1-0.1
								l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.2-0.1l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0.1l0,0l0,0l0.1,0.1
								l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.2,0.1l0.1,0.2l0.1,0.2l0.1,0.2l0.9,1.3L35,49.4l-0.4,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
								l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0v0v0l0,0l0,0l0,0l-0.1,0.2l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1
								l0,0.2l0,0.2l0,0.2l0,0.2l0,0.4l0,0.4l0,0.7l0,0.8l0,1.5l0,0.3l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1l0,0.1l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0.1l-0.1,0.1
								l-0.1,0.1l0,0l0,0L34,59.4l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0.1l-0.1,0.1L33.4,60L33.3,60l-0.2,0.1L33,60.2
								l-0.2,0.1l-0.1,0l0,0l0,0c0,0,0,0,0,0l-0.1,0l0,0c0,0,0,0,0,0l0,0l-0.1,0l0,0l0,0l-0.3,0l-0.8,0l-3.1,0l-0.4,0l-0.4,0l-0.4,0
								l-0.4,0l-0.4,0l-0.4,0l-0.4,0.1l-0.4,0.1l-0.7,0.1L23.6,61l-0.7,0.2l-0.7,0.2l-0.4,0.1l-0.2,0l-0.2,0.1l-0.3,0.1l-0.3,0.1
								l-0.2,0.1l-0.2,0.1L20.1,62l-0.3,0.1l-0.2,0.1l-0.1,0l-0.1,0l-0.3,0.2l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.1,0l-0.1,0
								l-0.3,0.2l-0.1,0L18,63l-0.1,0.1l-0.1,0.1l-0.1,0l0,0l0,0l-0.3,0.2l-0.1,0.1l0,0l0,0l-0.1,0.1L16.8,64l-0.2,0.2l-0.1,0.1
								l-0.1,0.1l-0.2,0.3L15.9,65l-0.1,0.1l0,0l0,0l0,0.1l-0.2,0.3l0,0.1l0,0.1l-0.1,0.1l-0.2,0.3L15,66.5l-0.3,0.7l-0.2,0.3
								l-0.1,0.3l-0.1,0.3l-0.1,0.3L14,68.7L14,68.8l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0.1l0,0.2l-0.2,1.6l-0.4,3.1L12.9,76l-0.1,0.8
								l-0.1,0.8l-0.1,0.8L12.6,79l0,0.8l0,0.8L10.2,80.5z"/>
						</defs>
						<clipPath id="SVGID_00000157284724892730180010000010644231382291152787_">
							<use xlink:href="#SVGID_00000043439481557132133380000011605757998820692618_"  style="overflow:visible;"/>
						</clipPath>
						<g style="clip-path:url(#SVGID_00000157284724892730180010000010644231382291152787_);">
							<polygon points="86.7,56.3 86.5,57.5 86.3,58.3 86.2,59 52.2,52.3 52.3,51.6 52.5,50.5 							"/>
							<path class="st1" d="M52.5,52.1L86,58.7l0.3-1.6L52.7,51L52.5,52.1z M51.9,52.5l0.2-0.9l0.1-0.7l0.1-0.9l34.8,5.4l-0.1,0.9
								l-0.1,0.8l-0.2,1.2l-0.2,0.9L51.9,52.5z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000157284724892730180010000010644231382291152787_);">
							<polygon points="29.2,58.5 29.2,59.9 28.2,59.9 28,59.9 27.7,59.9 27.2,60 26.7,60 26.3,60 25.8,60.1 25.3,60.2 24.8,60.3 
								24.3,60.3 23.4,60.5 22.4,60.8 21.9,60.9 21.7,60.9 21.6,61 21.4,61 21,61.1 20.5,61.3 20.4,61.3 20.3,61.4 20.1,61.5 
								19.8,61.5 19.6,61.6 19.4,61.7 19.3,61.8 19.2,61.8 19,61.9 18.9,62 18.8,62 18.8,62 18.4,62.3 17.9,62.5 17.8,62.6 
								17.8,62.6 17.6,62.8 17.4,62.9 17.2,63.1 17,63.2 17,63.2 16.9,63.3 16.8,63.4 16.6,63.5 16.6,63.6 16.5,63.6 16.5,63.7 
								16.1,64 15.8,64.3 15.8,64.4 15.7,64.5 15.7,64.5 15.7,64.5 15.5,64.7 15.4,64.9 15.3,65.1 15.1,65.3 15.1,65.4 15,65.5 
								14.8,65.9 14.3,66.8 14.1,67.2 13.9,67.7 13.7,68.1 13.7,68.3 13.6,68.5 13.5,68.8 13.4,69 13.4,69.2 13.4,69.3 13.3,69.4 
								13.3,69.5 13.3,69.5 13.3,69.6 13.3,69.9 13.2,70.4 12.9,72.4 12.4,76.3 12.3,77.3 12.2,78.3 12.1,79.3 12.1,80.3 10.7,80.2 
								10.7,79.2 10.8,78.2 10.9,77.2 11,76.2 11.5,72.2 11.8,70.2 11.9,69.7 11.9,69.4 11.9,69.3 11.9,69.2 12,69.1 12,69 12,68.9 
								12.1,68.6 12.2,68.3 12.2,68.1 12.3,67.8 12.4,67.6 12.6,67.1 12.9,66.6 13.1,66.1 13.5,65.2 13.8,64.8 13.9,64.6 14,64.5 
								14.1,64.3 14.3,64.1 14.4,63.9 14.6,63.6 14.6,63.6 14.6,63.6 14.7,63.5 14.8,63.4 14.9,63.2 15,63.1 15.1,63.1 15.1,63 
								15.5,62.6 15.5,62.6 15.6,62.6 15.7,62.5 15.9,62.3 16,62.2 16.1,62.2 16.1,62.1 16.3,61.9 16.5,61.8 16.7,61.6 17,61.5 
								17.1,61.4 17.2,61.3 17.6,61 18.1,60.8 18.2,60.8 18.2,60.7 18.4,60.7 18.6,60.6 18.7,60.5 18.8,60.4 19.1,60.3 19.3,60.2 
								19.6,60.1 19.8,60 19.9,60 20.1,60 20.6,59.8 21.1,59.6 21.2,59.6 21.3,59.6 21.6,59.5 22.1,59.4 23.1,59.2 24.1,59 
								24.6,58.9 25.1,58.8 25.6,58.7 26.1,58.6 26.6,58.6 27.1,58.5 27.7,58.5 27.9,58.5 28.2,58.5 							"/>
							<path class="st1" d="M11.8,80.1l0.1-1l0.1-1l0.1-1l0.1-1l0.5-3.9l0.3-2l0.1-0.5l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
								l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2l0.2-0.4l0.2-0.4l0.2-0.4l0.5-0.9l0.2-0.4l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.2l0.1-0.2
								l0.1-0.1l0.1-0.1l0.3-0.4l0.3-0.3l0,0l0,0l0.1-0.1l0.2-0.2l0.1-0.1l0,0l0,0l0.2-0.1l0.2-0.1l0,0l0,0l0.1-0.1l0.2-0.1l0.1-0.1
								l0,0l0.1,0l0.4-0.3l0.4-0.2l0.1-0.1l0.1-0.1l0.2-0.1l0.2-0.1l0.2-0.1l0.2-0.1l0.1,0l0.1,0l0.4-0.2l0.5-0.2l0.1,0l0.1,0
								l0.2-0.1l0.2-0.1l0.2-0.1l0.5-0.1l1-0.2l1-0.2l0.5-0.1l0.5-0.1l0.5-0.1l0.5-0.1l0.5-0.1l0.5,0l0.5,0l0.5,0l1,0l0-0.9l-1,0
								l-0.5,0l-0.5,0l-0.5,0l-0.5,0.1L25.4,59l-0.5,0.1l-0.5,0.1l-0.5,0.1l-1,0.2l-1,0.2l-0.5,0.1l-0.2,0.1L21,59.9L20.8,60l-0.1,0
								l-0.1,0L20,60.2l-0.5,0.2l-0.1,0l-0.1,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1l-0.2,0.1L18.3,61l-0.1,0.1l-0.5,0.2l-0.4,0.3l-0.1,0.1
								l-0.1,0.1l-0.2,0.1l-0.1,0.1l-0.1,0l-0.1,0l-0.2,0.2l-0.2,0.2l-0.1,0l0,0L16,62.5l-0.2,0.2l-0.1,0.1l0,0l0,0l-0.4,0.4
								l-0.3,0.4l-0.1,0.1l-0.1,0.1L14.6,64l-0.2,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.1L14,64.9l-0.3,0.5l-0.5,0.9l-0.2,0.5l-0.2,0.5
								l-0.2,0.5l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.3l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.3l-0.1,0.5l-0.3,2L11.3,76l-0.1,1
								l-0.1,1L11,79l-0.1,1L11.8,80.1z M12.3,80.6l-1.9-0.1l0.1-1l0.1-1l0.1-1l0.1-1l0.5-4.1l0.3-2l0.1-0.5l0-0.3l0-0.3l0.1-0.3
								l0.1-0.3l0.1-0.3l0.1-0.3l0.1-0.3l0.1-0.3l0.1-0.3l0.1-0.3l0.2-0.5l0.2-0.5l0.5-0.9l0.3-0.5l0.1-0.1l0.1-0.1l0.2-0.2l0.2-0.2
								l0.2-0.2l0.2-0.2l0-0.1l0-0.1l0.1-0.1l0.2-0.2l0.1-0.1l0-0.1l0,0l0.4-0.4l0.4-0.4l0.1-0.1l0.1-0.1l0.2-0.2l0.1-0.1l0.1,0
								l0.1,0l0.2-0.2l0.2-0.2l0.1,0l0.1,0l0.1-0.1l0.2-0.1l0.1-0.1l0.1-0.1l0.5-0.3l0.5-0.2l0.1-0.1l0.1-0.1l0.3-0.1l0.1-0.1
								l0.1-0.1l0.3-0.1l0.3-0.1l0.3-0.1l0.3-0.1l0.1,0l0.1,0l0.5-0.2l0.5-0.1l0.5-0.1l1-0.2l1-0.2l0.5-0.1l0.5-0.1l0.5-0.1l0.5-0.1
								l0.5,0l0.5,0l0.5,0l0.5,0l1,0l0,1.9l-1,0l-0.5,0l-0.5,0l-0.5,0l-0.5,0L26,60.3l-0.5,0.1L25,60.5l-0.5,0.1l-1,0.2l-1,0.2
								l-0.5,0.1l-0.5,0.1l-0.5,0.1l-0.1,0l-0.1,0l-0.2,0.1l-0.2,0.1l-0.2,0.1L20,61.7l-0.1,0l-0.1,0l-0.2,0.1l-0.1,0L19.4,62
								l-0.4,0.2l-0.4,0.2l-0.1,0.1l-0.1,0.1l-0.2,0.1L18,62.8l0,0l0,0L17.7,63l-0.2,0.1l0,0l0,0l-0.1,0.1l-0.2,0.1l-0.1,0.1
								L17,63.5l-0.3,0.3l-0.3,0.3l0,0l0,0l-0.1,0.1L16,64.5L16,64.6l0,0l0,0l-0.1,0.2L15.6,65l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1
								L15,66l-0.5,0.9l-0.2,0.4l-0.2,0.4L14,68L14,68.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l-0.1,0.2l0,0.2l0,0.2l0,0.3l-0.1,0.5
								l-0.3,2l-0.5,4l-0.1,1l-0.1,1l-0.1,1L12.3,80.6z"/>
						</g>
						<g style="clip-path:url(#SVGID_00000157284724892730180010000010644231382291152787_);">
							<path d="M29.4,58l2,0l0.5,0l0.2,0l0,0v0l0,0v0l0,0l0,0l0-0.1L32,57.7l-0.1-0.2l-0.1-0.1l-0.1-0.2l-0.1-0.1l0-0.1l-0.1-0.2
								l-0.1-0.2l0-0.1l0-0.1l-0.1-0.2l0-0.2l0-0.2l0-0.2l0-0.3l0-0.3l0-0.3l0-0.3l0-2.1l0-0.5l0-0.5l0-0.5l0-0.3l0-0.3l0-0.3l0-0.3
								l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.3l0.1-0.2l0-0.1l0,0l0,0l0-0.1l0.1-0.2l0,0l0,0l0-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0
								l0,0l0,0l0.1-0.1l0.1,0l0.1,0l0.1-0.1l0,0l0,0l0.1,0l0.1-0.1l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0
								c-0.1,0,0.3-0.1,0.3-0.1l0,0l0,0l0,0l1.1,0.2l17.4,2.4l-0.1,0.6l-0.1,0.5l-0.2,0.9l-0.2,1.1L43.2,51l-4.3-0.8l-2.2-0.4
								l-0.5-0.1l-0.3-0.1l-0.1,0l0,0l0,0l-0.1,0l-1-0.1l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0
								l0,0l0,0v0l0,0l0,0l-0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.5l0,0.5l0,0.5l0,2l0,0.2l0,0.2
								l0,0.2l0,0.2l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0.1l0.1,0.1l0.2,0.2l0.2,0.3l0.1,0.2l0.1,0.1l0.1,0.1
								l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0c0,0,0,0,0,0l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1
								l0,0.1L34.3,59l0,0.1l0,0.1l-0.1,0.1l0,0.1l0,0l0,0L34,59.4l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1
								L33.4,60l-0.1,0.1l-0.1,0l-0.1,0L33,60.2l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l-0.1,0l-0.1,0
								l-0.4,0l-0.5,0l-2,0L29.4,58z"/>
						</g>
					</g>
				</g>
			</g>
		</g>
		<g>
			<g>
				<g>
					<path d="M187.9,142.9l-0.1,1.4l-5-0.2l-6.5-0.8c-2.2-0.4-4.3-0.8-6.4-1.2c-4.3-0.8-8.6-1.5-12.8-2.4l0.3-1.4
						c4.3,0.9,8.5,1.7,12.8,2.4c2.1,0.4,4.3,0.8,6.4,1.2l6.4,0.8L187.9,142.9z"/>
					<path class="st1" d="M157.4,139.5c4.2,0.9,8.5,1.6,12.7,2.4c2.1,0.4,4.2,0.8,6.4,1.2l6.5,0.8l4.7,0.2l0-0.9L183,143l-6.4-0.8
						c-2.1-0.3-4.2-0.8-6.3-1.2c-4.2-0.8-8.5-1.5-12.7-2.4L157.4,139.5z M156.9,139.9l0.4-1.9c4.3,0.9,8.6,1.7,12.9,2.5
						c2.2,0.4,4.3,0.8,6.4,1.2l6.5,0.8l5.1,0.2l-0.1,1.9l-5.2-0.3l-6.6-0.8c-2.2-0.4-4.3-0.8-6.5-1.2
						C165.5,141.6,161.1,140.8,156.9,139.9z"/>
				</g>
				<g>
					<path d="M128.9,126.9l-1,1l-0.3-0.3c-0.1-0.1-0.2-0.2-0.3-0.2c-0.2-0.1-0.4-0.2-0.5-0.2c-0.2,0-0.4,0-0.6,0.1
						c-0.2,0.1-0.5,0.3-0.9,0.4c-0.3,0.1-0.9,0.2-1.3,0.1c-0.1,0-0.2-0.1-0.3-0.1c-0.1,0-0.2-0.1-0.3-0.2l-0.3-0.2c0,0,0,0,0,0
						c0,0,0,0,0,0c-0.1,0-0.1,0-0.2,0c-0.1,0-0.2,0-0.4,0l-0.4,0c-0.2,0-0.3,0-0.5,0c-0.2,0-0.3,0-0.5-0.1c-0.1,0-0.3-0.1-0.4-0.1
						l-0.6-0.2l-0.2-0.1c-0.1,0-0.2-0.1-0.2-0.1c-0.1,0-0.2,0-0.2,0l-0.2,0.1l-0.3,0.1c-0.2,0.1-0.4,0.1-0.6,0.1
						c-0.4,0.1-0.8,0.1-1.2,0.1c-0.8,0-1.6-0.1-2.4-0.4c-0.4-0.1-0.7-0.3-1.1-0.5l-0.9-0.6l-1.8-1.1c0,0-0.1-0.1-0.2-0.1
						c-0.1,0-0.1,0-0.2,0c-0.1,0-0.3,0.1-0.4,0.1c-0.2,0-0.3,0.1-0.5,0.1c-0.3,0.1-0.7,0-1-0.1c-0.3-0.1-0.5-0.2-0.7-0.3
						c-0.4-0.2-0.8-0.5-1.2-0.7c-0.6-0.4-1.4-0.5-2.3-0.7l-5.2-1.4c-0.1,0-0.1,0-0.1-0.1l0.6-1.3c0,0,0,0,0,0l5,1.4
						c0.8,0.2,1.8,0.4,2.7,0.9c0.4,0.2,0.7,0.5,1.1,0.7c0.2,0.1,0.3,0.2,0.5,0.2c0.2,0,0.2,0.1,0.3,0l0.4-0.1c0.1,0,0.3-0.1,0.5-0.1
						c0.1,0,0.4-0.1,0.7-0.1c0.2,0,0.5,0.1,0.7,0.2l1.9,1.2l0.9,0.6c0.3,0.2,0.6,0.3,0.9,0.4c0.6,0.2,1.2,0.3,1.8,0.3
						c0.3,0,0.6,0,0.9-0.1c0.2,0,0.3-0.1,0.5-0.1l0.2-0.1l0.3-0.1c0.3-0.1,0.6-0.1,0.9,0c0.2,0,0.3,0.1,0.4,0.1l0.3,0.1
						c0.4,0.2,0.8,0.3,0.8,0.3l0.9-0.1c0.2,0,0.4,0,0.6,0c0.2,0,0.5,0.1,0.7,0.2c0.1,0,0.1,0.1,0.2,0.1c0,0,0.1,0.1,0.2,0.1l0.1,0.1
						c0,0,0.1,0,0.1,0.1c0,0,0.1,0,0.1,0c0.1,0,0.3,0,0.5-0.1c0.2-0.1,0.5-0.2,0.8-0.4c0.3-0.1,0.8-0.3,1.2-0.2
						c0.5,0,0.9,0.2,1.2,0.4c0.2,0.1,0.3,0.2,0.5,0.4L128.9,126.9z"/>
					<path class="st1" d="M99.5,121.3l5,1.4c0.9,0.2,1.7,0.4,2.3,0.8c0.4,0.2,0.7,0.5,1.1,0.7c0.2,0.1,0.4,0.2,0.7,0.3
						c0.2,0.1,0.6,0.1,0.9,0.1c0.4-0.1,0.6-0.2,0.9-0.2c0.1,0,0.2,0,0.3,0c0.1,0,0.2,0,0.3,0.1l1.8,1.1l0.9,0.6
						c0.3,0.2,0.7,0.4,1,0.5c0.7,0.3,1.5,0.4,2.3,0.4c0.4,0,0.8-0.1,1.1-0.1c0.2,0,0.4-0.1,0.6-0.1l0.3-0.1l0.2-0.1
						c0.2-0.1,0.4,0,0.8,0.2l0.6,0.2c0.2,0.1,0.5,0.2,0.7,0.2c0.4,0,0.6,0,0.9-0.1c0.3,0,0.6,0,0.7,0.1c0,0,0.1,0,0.1,0.1l0.2,0.1
						c0.1,0.1,0.3,0.2,0.5,0.3c0.4,0.1,0.8,0.1,1.2,0c0.7-0.2,1.2-0.6,1.6-0.6c0.4,0,0.8,0.2,1.3,0.7l0.6-0.7
						c-0.1-0.1-0.2-0.2-0.4-0.3c-0.1-0.1-0.1-0.1-0.2-0.2l-0.2-0.1c-0.3-0.2-0.7-0.3-1.1-0.3c-0.4,0-0.7,0.1-1,0.3
						c-0.3,0.1-0.6,0.3-0.8,0.3c-0.2,0.1-0.4,0.1-0.6,0c-0.1-0.1-0.2-0.1-0.3-0.2l-0.2-0.1c-0.1-0.1-0.2-0.1-0.3-0.2
						c-0.4-0.2-0.8-0.1-1.1-0.1l-0.9,0.1c-0.2,0-0.6-0.2-0.9-0.3c-0.2-0.1-0.4-0.2-0.6-0.2c-0.3-0.1-0.5-0.1-0.8,0l-0.3,0.1
						l-0.2,0.1c-0.2,0-0.3,0.1-0.5,0.1c-0.3,0.1-0.7,0.1-1,0.1c-0.7,0-1.3-0.1-1.9-0.3c-0.3-0.1-0.6-0.3-0.9-0.4l-0.9-0.6l-1.9-1.2
						c-0.3-0.3-0.9-0.2-1.2-0.1c-0.3,0.1-0.6,0.2-0.9,0.2c-0.1,0-0.2,0-0.4,0c-0.2-0.1-0.3-0.1-0.5-0.2c-0.4-0.2-0.7-0.4-1.1-0.7
						c-0.8-0.5-1.8-0.7-2.6-0.9l-5-1.4L99.5,121.3z M98.7,121.5l1.1-1.6c0,0,0,0,0.1,0l5,1.4c0.4,0.1,0.8,0.2,1.3,0.3
						c0.5,0.1,1,0.3,1.4,0.6c0.4,0.3,0.7,0.5,1.1,0.7c0.2,0.1,0.3,0.2,0.4,0.2c0.1,0,0.1,0,0.1,0c0,0,0,0,0.1,0l0.4-0.1
						c0.1,0,0.3-0.1,0.5-0.1l0.1,0l0.2,0c0.1,0,0.3,0,0.4,0c0.3,0,0.5,0.1,0.8,0.2l1.9,1.2l0.9,0.6c0.3,0.2,0.5,0.3,0.8,0.4
						c0.6,0.2,1.1,0.3,1.7,0.3c0.3,0,0.6,0,0.9-0.1c0.1,0,0.3-0.1,0.4-0.1l0.2-0.1l0.3-0.1c0.3-0.1,0.7-0.1,1.1,0
						c0.2,0.1,0.3,0.1,0.4,0.1l0.3,0.1c0.4,0.2,0.8,0.3,0.7,0.3l0.4,0c0.2,0,0.3,0,0.5,0c0.2,0,0.4,0,0.6,0c0.2,0,0.6,0.1,0.8,0.2
						c0.1,0,0.1,0.1,0.2,0.1c0,0,0.1,0.1,0.1,0.1l0,0c0,0,0.1,0,0.1,0.1c0.1,0,0.1,0.1,0.1,0.1c0.1,0,0.2,0,0.4-0.1
						c0.2-0.1,0.5-0.3,0.9-0.4c0.4-0.1,0.9-0.3,1.4-0.2c0.5,0.1,1,0.3,1.3,0.6c0.4,0.3,0.5,0.5,0.8,0.7l-1.3,1.4
						c-0.5-0.5-0.8-0.8-1.1-0.8c-0.2-0.1-0.6,0.1-1.3,0.4c-0.4,0.1-0.9,0.3-1.5,0.2c-0.3,0-0.5-0.2-0.8-0.3l-0.3-0.2l-0.1-0.1l0,0
						c0,0,0,0,0,0c0,0,0,0-0.1,0c-0.1,0-0.2,0-0.3,0c-0.1,0-0.3,0-0.4,0l-0.3,0l-0.3,0c-0.2,0-0.4,0-0.5-0.1c-0.2,0-0.3-0.1-0.4-0.1
						l-0.6-0.3l-0.2-0.1c-0.1,0-0.2-0.1-0.1,0c0,0-0.1,0-0.1,0l-0.2,0.1l-0.3,0.1c-0.2,0.1-0.4,0.1-0.6,0.2
						c-0.4,0.1-0.8,0.1-1.2,0.2c-0.8,0-1.7-0.1-2.5-0.4c-0.4-0.2-0.8-0.3-1.1-0.5l-0.9-0.6l-1.7-1.1c0,0-0.1,0-0.1,0c0,0,0,0,0,0
						l-0.1,0c-0.1,0-0.3,0.1-0.4,0.1L110,125l-0.3,0.1c-0.2,0-0.4,0.1-0.6,0c-0.2,0-0.4-0.1-0.5-0.1c-0.3-0.1-0.5-0.2-0.8-0.3
						c-0.4-0.2-0.8-0.5-1.2-0.7c-0.6-0.4-1.3-0.5-2.2-0.7l-5.2-1.4C99,121.7,98.8,121.6,98.7,121.5z"/>
				</g>
				<g>
					<path d="M129.3,126.7l1.2,1.2l1.5,0.9l0.8,0.5l0.4,0.2l0.2,0.1c0.1,0,0.1,0.1,0.2,0.1l0.1,0.1c0.9,0.8,1.8,1.6,2.8,2.3
						c0.5,0.4,1,0.7,1.5,1l0.8,0.5c0.2,0.1,0.5,0.3,0.7,0.4c1,0.5,2,0.9,3.2,1.1l7.3,1.2l7.3,1.5l-0.4,2.3l-7.3-1.5l-7.3-1.2
						c-1.3-0.2-2.6-0.7-3.8-1.3c-0.3-0.2-0.6-0.3-0.9-0.5l-0.8-0.5c-0.5-0.4-1.1-0.7-1.6-1.1c-1-0.8-2-1.6-3-2.4c0,0,0,0,0,0l0,0
						l-0.2-0.1l-0.4-0.2l-0.8-0.5l-1.7-1l-1.4-1.4L129.3,126.7z"/>
				</g>
			</g>
			<g>
				<g>
					<path d="M99.6,120.1l-1,1c-0.2-0.2-0.3-0.4-0.4-0.6c-0.1-0.2-0.2-0.4-0.3-0.6c-0.2-0.4-0.3-0.8-0.4-1.1l-0.7-2.2l-1.5-4.4
						l-0.2-0.5c-0.1-0.3-0.1-0.7-0.1-0.8c0-0.4,0.1-0.8,0.2-1.2c0.1-0.8,0.4-1.6,0.5-2.3c0.2-0.7,0.3-1.5,0.5-2.2l0.4-2.2l0.1-3.8
						l0.8-3.9c0.1-0.3,0.2-0.6,0.3-0.8c0.1-0.2,0.3-0.4,0.5-0.6c0.2-0.2,0.5-0.4,0.8-0.5c0.3-0.1,0.6,0.1,0.9,0.1
						c0.3,0.1,0.5,0.2,0.7,0.3c0.2,0.1,0.4,0.2,0.6,0.3c0.4,0.2,0.7,0.5,1,0.7l-0.9,1.1c-0.3-0.2-0.6-0.5-0.9-0.7
						c-0.2-0.1-0.3-0.2-0.5-0.3c-0.1-0.1-0.3-0.2-0.4-0.2c-0.1,0-0.2-0.1-0.2,0c-0.1,0-0.1,0.1-0.2,0.1c0,0-0.2,0.2-0.2,0.3
						c-0.1,0.1-0.1,0.3-0.2,0.3l-0.8,3.8l-0.1,3.8l-0.5,2.3c-0.2,0.8-0.3,1.5-0.5,2.3c-0.2,0.8-0.4,1.5-0.5,2.2
						c-0.1,0.4-0.1,0.7-0.1,1.1c0,0.2,0,0.2,0,0.3l0.2,0.5L98,116l0.7,2.2c0.1,0.4,0.2,0.7,0.4,1c0.1,0.2,0.1,0.3,0.2,0.5
						C99.4,119.9,99.5,120,99.6,120.1z"/>
					<path class="st1" d="M102,94.7l-0.5-0.4L101,94c-0.2-0.1-0.3-0.2-0.5-0.3c-0.1,0-0.2-0.1-0.3-0.1l-0.4-0.1
						c-0.1,0-0.2-0.1-0.4-0.1c-0.1,0-0.3,0-0.4,0.1c-0.2,0.1-0.4,0.3-0.6,0.5c-0.2,0.2-0.3,0.4-0.4,0.5c-0.1,0.2-0.2,0.4-0.3,0.7
						L96.9,99l-0.1,3.8c-0.3,1.4-0.6,3-0.9,4.4c-0.2,0.7-0.4,1.5-0.5,2.2c-0.1,0.4-0.1,0.8-0.2,1.2c0,0.1,0,0.2,0,0.3
						c0,0.1,0,0.3,0,0.4l0.2,0.6l1.4,4.3l0.7,2.2c0.2,0.7,0.5,1.5,1,2.2l0.7-0.5c-0.4-0.5-0.6-1.3-0.8-2l-0.7-2.2l-1.4-4.3l-0.2-0.5
						c0-0.1,0-0.1,0-0.2c0-0.1,0-0.2,0-0.3c0-0.4,0.1-0.7,0.1-1.1c0.1-0.7,0.3-1.5,0.5-2.2c0.3-1.5,0.6-3,0.9-4.5l0.1-3.8l0.8-3.8
						c0-0.2,0.3-0.6,0.4-0.7c0.1-0.1,0.2-0.2,0.3-0.2c0.1,0,0.1,0,0.2,0c0.1,0,0.1,0,0.2,0.1l0.2,0.1l0.2,0.1
						c0.2,0.1,0.3,0.2,0.5,0.3l0.5,0.3l0.4,0.3L102,94.7z M102.7,94.6l-1.2,1.5c-0.3-0.3-0.6-0.5-0.9-0.7c-0.2-0.1-0.3-0.2-0.5-0.3
						l-0.4-0.2c0,0-0.1,0-0.1,0c0,0-0.1,0-0.1,0.1c0,0,0,0-0.1,0.1c0,0.1-0.1,0.1-0.1,0.2c-0.1,0.1-0.1,0.2-0.1,0.3l-0.8,3.8
						l-0.1,3.8l-0.5,2.4l-0.2,1.1c-0.1,0.4-0.2,0.8-0.3,1.2c-0.2,0.8-0.4,1.5-0.5,2.2c-0.1,0.4-0.1,0.7-0.1,1c0,0.1,0,0.1,0,0.1
						l0,0.1l0.2,0.6l1.5,4.4l0.7,2.2c0.1,0.4,0.2,0.7,0.4,1c0.1,0.3,0.3,0.6,0.3,0.6l-1.1,1.6c-0.1-0.1-0.3-0.2-0.4-0.4
						c-0.1-0.1-0.2-0.2-0.3-0.3c-0.1-0.2-0.2-0.4-0.3-0.6c-0.2-0.4-0.3-0.8-0.5-1.2l-0.7-2.2l-1.5-4.4l-0.2-0.6l-0.1-0.4
						c0-0.2,0-0.4,0-0.5c0-0.5,0.1-0.9,0.1-1.3c0.1-0.8,0.4-1.6,0.5-2.3c0.1-0.4,0.2-0.7,0.2-1.1l0.2-1.1l0.4-2.2l0.1-3.8l0.8-3.9
						c0.1-0.4,0.2-0.6,0.4-0.9c0.1-0.1,0.2-0.2,0.2-0.3c0.1-0.1,0.2-0.3,0.4-0.4c0.3-0.3,0.6-0.5,1-0.5c0.1,0,0.2,0,0.3,0l0.3,0.1
						l0.5,0.1c0.6,0.2,0.9,0.5,1.3,0.7C102,94,102.3,94.3,102.7,94.6z"/>
				</g>
				<g>
					<path d="M128.4,112.5l0.6-1.3c4.6,2.3,9.3,4.5,14,6.7c2.3,1.1,4.7,2.2,7.1,2.9l7.4,2.2l-0.4,1.4l-7.4-2.2
						c-2.5-0.7-4.9-1.8-7.3-3C137.7,117,133,114.9,128.4,112.5z"/>
					<path class="st1" d="M157.2,123.2l-7.3-2.2c-2.4-0.7-4.7-1.8-7-2.9c-4.6-2.2-9.2-4.3-13.8-6.6l-0.4,0.8
						c4.5,2.3,9.2,4.4,13.8,6.6c2.3,1.1,4.7,2.2,7.1,2.9l7.3,2.2L157.2,123.2z M157.8,122.9l-0.6,1.8l-7.5-2.2
						c-2.6-0.8-5.1-1.9-7.4-3c-4.7-2.3-9.5-4.5-14.2-6.8l0.8-1.7c4.7,2.3,9.5,4.6,14.2,6.8c2.4,1.1,4.7,2.2,7.2,2.9L157.8,122.9z"/>
				</g>
				<g>
					<path d="M128.1,112.9l-7.2-3.3c-2.4-1.1-4.8-2.3-7.1-3.6l-1.7-1c-0.6-0.3-1.2-0.7-1.7-1.1c-1.1-0.8-2.2-1.6-3.2-2.5
						c-2-1.7-3.9-3.6-5.8-5.3l1.5-1.8c2.1,1.8,3.9,3.6,5.9,5.3c1,0.8,2,1.6,3,2.3c0.5,0.4,1,0.7,1.6,1l1.7,1c2.3,1.3,4.6,2.4,7,3.5
						l7.1,3.3L128.1,112.9z"/>
				</g>
			</g>
			<g>
				<g>
					<path d="M157.6,124.6l0.4-1.4c2.5,0.7,5,1.5,7.4,2.2l3.7,1.1c0.6,0.2,1.2,0.4,1.9,0.6l1.9,0.4l3.8,0.9l3.8,1l3.8,1l3.7,1.1
						l-0.4,1.4l-3.7-1.1l-3.7-1l-3.7-1l-3.8-0.9l-1.9-0.4c-0.6-0.2-1.2-0.4-1.9-0.6l-3.7-1.1C162.5,126,160,125.3,157.6,124.6z"/>
					<path class="st1" d="M187.6,131.8l-3.7-1.1l-3.7-1l-3.7-1l-3.7-0.9l-1.9-0.4c-0.6-0.2-1.2-0.4-1.8-0.5l-3.7-1.1
						c-2.4-0.7-4.9-1.5-7.3-2.2l-0.3,0.9c2.4,0.7,4.9,1.5,7.3,2.2l3.7,1.1c0.6,0.2,1.2,0.4,1.8,0.5l1.9,0.4l3.7,0.9l3.7,1l3.7,1
						l3.7,1.1L187.6,131.8z M188.1,131.4l-0.5,1.8l-3.8-1.1l-3.8-1l-3.8-1c-1.3-0.3-2.6-0.6-3.8-0.9l-1.9-0.5
						c-0.6-0.2-1.3-0.4-1.9-0.6l-3.8-1.2c-2.5-0.8-5-1.5-7.5-2.3l0.6-1.8c2.5,0.7,5,1.5,7.5,2.3l3.8,1.1c0.6,0.2,1.3,0.4,1.9,0.6
						l1.9,0.5c1.3,0.3,2.5,0.6,3.8,0.9l3.8,1l3.8,1L188.1,131.4z"/>
				</g>
				<g>
					<path d="M215.6,146.1l0.9-1.1c0.1,0.1,0.1,0.1,0.2,0.2c0.1,0.1,0.2,0.2,0.3,0.3c0.1,0.2,0.3,0.4,0.4,0.7c0.2,0.5,0.2,1,0,1.4
						c-0.2,0.4-0.7,0.7-1.2,0.8c-0.2,0.1-0.5,0.1-0.8,0l-0.6-0.1c-1.3-0.2-2.7-0.3-4-0.5c-1.3-0.1-2.7-0.3-4-0.4
						c-0.7-0.1-1.3-0.1-2-0.2l-2.1-0.2l-3.7-0.8c-1.2-0.3-2.4-0.5-3.6-0.8c-2.4-0.6-4.8-1.1-7.2-1.2l0.1-1.4c2.5,0.1,5,0.7,7.4,1.2
						c1.2,0.3,2.4,0.6,3.6,0.8l3.6,0.8l2,0.2c0.7,0.1,1.3,0.1,2,0.2c1.3,0.1,2.7,0.2,4,0.4c1.4,0.1,2.7,0.3,4,0.5l0.4,0
						c0.1,0,0.1,0,0.2,0c0.1,0,0.3-0.1,0.3-0.2c0.1-0.1,0-0.3,0-0.4c0-0.1-0.1-0.1-0.1-0.2l-0.1-0.1
						C215.7,146.2,215.7,146.2,215.6,146.1z"/>
					<path class="st1" d="M188.6,144.1c2.4,0.2,4.8,0.7,7.1,1.2c1.2,0.3,2.4,0.6,3.6,0.8l3.6,0.8c2.7,0.4,5.3,0.4,8,0.8
						c1.3,0.1,2.6,0.3,4,0.5l0.5,0.1c0.2,0,0.5,0.1,0.7,0.1c0.4,0,0.9-0.3,1.2-0.5c0.2-0.3,0.3-0.8,0.2-1.2
						c-0.1-0.2-0.2-0.4-0.3-0.6c-0.1-0.2-0.3-0.4-0.5-0.5l-0.6,0.7c0.1,0.1,0.3,0.3,0.4,0.5c0.1,0.2,0.1,0.4-0.1,0.6
						c-0.2,0.1-0.4,0.2-0.6,0.2l-0.8-0.1c-1.3-0.2-2.6-0.3-4-0.5c-2.6-0.4-5.3-0.4-7.9-0.8l-3.6-0.7c-1.2-0.2-2.4-0.5-3.6-0.8
						c-2.4-0.6-4.8-1.1-7.3-1.2L188.6,144.1z M188.1,144.6l0.1-1.9c2.6,0.1,5.1,0.7,7.6,1.2c1.2,0.3,2.4,0.6,3.7,0.8l3.6,0.8l2,0.2
						c0.7,0.1,1.4,0.1,2,0.2c1.4,0.1,2.7,0.2,4.1,0.4c1.4,0.1,2.7,0.3,4.1,0.5l0.2,0c0,0,0.1,0,0.1,0c0.1,0,0.1-0.1,0.1-0.1
						c0-0.1,0-0.1,0-0.2c0,0,0-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1l-0.2-0.1l1.2-1.5l0.2,0.2c0.1,0.1,0.1,0.1,0.3,0.2
						c0.3,0.2,0.4,0.5,0.6,0.7c0.3,0.5,0.4,1.1,0.2,1.6c-0.2,1.1-1.8,1.6-2.7,1.3c-1.4-0.2-2.7-0.3-4.1-0.5
						c-1.4-0.1-2.7-0.3-4.1-0.4c-0.7-0.1-1.4-0.1-2.1-0.2l-2.1-0.3l-3.7-0.8c-1.2-0.3-2.5-0.6-3.7-0.8
						C192.9,145.2,190.5,144.7,188.1,144.6z"/>
				</g>
				<g>
					<path d="M215.2,146.4c-0.5-0.4-1.3-0.8-2-1.1c-0.7-0.3-1.5-0.6-2.3-0.9l-2.4-0.9l-1.2-0.5c-0.4-0.1-0.8-0.3-1.2-0.5
						c-0.8-0.3-1.7-0.7-2.5-1.2c-0.8-0.5-1.6-1-2.3-1.7c-0.4-0.3-0.7-0.7-1-1.1c-0.1-0.2-0.3-0.4-0.4-0.6l-0.1-0.2c0,0,0,0,0,0
						l-2-1.1l-10.3-3.1l0.7-2.3l10.5,3.2l1.2,0.7l0.6,0.3l0.3,0.2l0.2,0.1c0.1,0.1,0.2,0.1,0.3,0.2c0.2,0.1,0.3,0.3,0.4,0.4l0.2,0.3
						c0.1,0.2,0.2,0.3,0.3,0.5c0.2,0.3,0.5,0.6,0.7,0.8c1.1,1,2.5,1.8,4,2.4c0.4,0.2,0.8,0.3,1.2,0.5l1.2,0.5l2.4,0.9
						c0.8,0.3,1.6,0.6,2.5,1c0.8,0.4,1.6,0.8,2.5,1.4L215.2,146.4z"/>
				</g>
			</g>
		</g>
		<g>
			<g>
				<g>
					<defs>
						<path id="SVGID_00000136410039378625957850000008482176341537920946_" d="M40.7,149.2l0.1,0.1l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0
							l0.1,0.2l0.1,0.2l0,0l0,0l0,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.3,0.5l0.3,0.6l0.3,0.6l0.4,0.6l0.4,0.6l0.4,0.6l0.1,0.1L44,154
							l0.2,0.3l0.2,0.3l0.2,0.2L45,155l0.1,0.1l0.1,0.1l0.5,0.5l0.1,0.1l0.1,0.1l0.3,0.2l0.3,0.2l0.1,0.1l0.1,0.1l0.6,0.4l3.9,2.6
							l0,0l0,0l0,0.1l0,0.1l0,0.1l0.2,0.6l0.1,0.3l0,0.1l0,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.2,0.3
							l0.4,0.5l0.2,0.2l0.2,0.2l0.2,0.2l0.1,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0c0-0.1,0-0.1,0-0.1l0.3,0
							l0.3,0l0.3,0l0.3,0l1.3,0.1l-0.1-0.3l-0.1-0.2l-0.1-0.2l-0.1-0.2l0-0.1l0,0l0-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2
							l-0.1-0.2l-0.1-0.2l-0.1-0.2l-0.2-0.3l-0.2-0.3l-0.4-0.5l-0.2-0.2l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0-0.1
							l0-0.1l-0.1-0.1l-0.2-0.6l-0.1-0.2l-0.1-0.2l0-0.1l-0.1-0.1l0-0.1l0-0.1l-0.1-0.1l0-0.1l0-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1
							l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l0,0c0,0,0,0,0,0l0,0l0,0l-0.1,0l-0.2-0.1l-1.1-0.7l-2.2-1.5l-0.1-0.1l-0.1-0.1l-0.3-0.2
							l-0.3-0.2l-0.1-0.1l-0.1,0l-0.1,0l-0.5-0.4l-0.1-0.1l-0.1,0l-0.1-0.1l-0.2-0.2l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.4-0.4l-0.4-0.5
							l-0.1-0.1l0,0l0,0l-0.1-0.1l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.2-0.3l-0.1-0.1l-0.1-0.1l-0.2-0.3l-0.1-0.1l-0.1-0.1l-0.2-0.3
							l-0.3-0.6l-0.3-0.6l-0.1-0.2l-0.1-0.2l-0.2-0.3l-0.2-0.3l0,0l0,0l-0.1-0.1l-0.2-0.2l-0.1-0.1l0,0l0,0l0,0l-0.2-0.2l-0.1-0.1
							l0,0l0,0l-0.1-0.1L40.7,149.2z"/>
					</defs>
					<clipPath id="SVGID_00000033329065149632160880000016151939488103026091_">
						<use xlink:href="#SVGID_00000136410039378625957850000008482176341537920946_"  style="overflow:visible;"/>
					</clipPath>
					<g style="clip-path:url(#SVGID_00000033329065149632160880000016151939488103026091_);">
						<polygon points="41.1,148.8 42,147.7 42,147.8 42.1,147.9 42.4,148.1 42.4,148.1 42.4,148.1 42.4,148.1 42.5,148.2 
							42.5,148.3 42.6,148.4 42.7,148.4 42.7,148.4 42.7,148.5 42.8,148.7 42.9,148.8 43,148.8 43,148.9 43.2,149.3 43.6,150 
							43.8,150.4 44.1,150.8 44.2,151 44.2,151 44.3,151.1 44.5,151.5 44.5,151.6 44.6,151.6 44.7,151.8 44.8,152 44.9,152.1 
							45,152.2 45.2,152.5 45.3,152.6 45.5,152.8 45.7,153.1 45.8,153.2 45.8,153.2 45.9,153.3 46,153.4 46.3,153.7 46.4,153.8 
							46.5,153.8 46.6,154 46.9,154.2 47,154.3 47,154.4 47.1,154.4 47.2,154.5 47.6,154.8 47.7,154.9 47.8,155 47.9,155 
							48.6,155.5 51.4,157.4 50.7,158.6 47.8,156.7 47,156.2 47,156.1 46.9,156 46.7,155.9 46.3,155.6 46.2,155.5 46.1,155.4 
							46.1,155.4 46,155.3 45.7,155 45.5,154.9 45.4,154.8 45.3,154.7 45,154.4 44.9,154.2 44.8,154.2 44.8,154.1 44.7,154 
							44.4,153.7 44.3,153.5 44.1,153.4 43.8,153 43.8,152.9 43.7,152.8 43.6,152.6 43.4,152.4 43.4,152.3 43.3,152.3 43.1,151.9 
							43,151.8 43,151.7 42.8,151.5 42.6,151.1 42.4,150.7 42,150 41.8,149.6 41.8,149.6 41.7,149.5 41.7,149.5 41.6,149.3 
							41.6,149.3 41.5,149.3 41.5,149.2 41.5,149.2 41.4,149.1 41.4,149.1 41.4,149.1 41.4,149.1 41.4,149.1 41.4,149.1 41.3,149 
							41.2,148.9 						"/>
						<path class="st1" d="M51.2,157.6l-2.8-1.9l-0.7-0.5l0,0l0,0l-0.1-0.1l-0.2-0.1l-0.3-0.3l-0.2-0.1l-0.2-0.1l-0.3-0.3l-0.2-0.1
							l0,0l0,0l-0.1-0.1l-0.3-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.3-0.3l-0.1-0.2l-0.1-0.2l-0.3-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.2
							l-0.2-0.3l-0.2-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.2-0.4l-0.2-0.4l-0.4-0.8l-0.1-0.2l-0.1-0.2l-0.1-0.1l0,0l0,0l-0.1-0.2
							l-0.1-0.1l-0.1-0.1l-0.2-0.2l0,0l0,0l-0.1-0.1l-0.2-0.2l-0.5,0.7l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.2
							l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.2l0.4,0.7l0.2,0.4l0.2,0.4l0.1,0.2l0.1,0.2l0.2,0.4l0.3,0.4l0.1,0.2l0.1,0.1l0.1,0.1l0.3,0.3
							l0.1,0.2l0.1,0.2l0.3,0.3L45,154L45,154l0.2,0.2l0.3,0.3l0.1,0.1l0.1,0.1l0.2,0.1l0.3,0.3l0.2,0.1l0.2,0.1l0.3,0.3l0.2,0.1
							l0.1,0.1l0,0l0,0l0.7,0.5l2.8,1.9L51.2,157.6z M51.7,157.3l-1.1,1.6l-2.9-2l-0.8-0.5l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.4-0.3
							l-0.2-0.1l0,0l0,0l-0.1-0.1l-0.3-0.3l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.3-0.3l-0.2-0.2l0,0l0,0l-0.1-0.1l-0.3-0.4l-0.2-0.2
							l-0.1-0.2l-0.3-0.4l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2l-0.1-0.1l-0.1-0.1l-0.2-0.4l-0.2-0.4l-0.1-0.2l-0.1-0.2l-0.2-0.4
							l-0.4-0.7l-0.2-0.3l-0.1-0.1l0-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l-0.2-0.1l1.1-1.5l0.2,0.1l0.2,0.2
							l0.1,0.1l0,0l0,0l0,0l0,0.1l0.2,0.2l0,0.1l0,0.1l0.1,0.1l0.1,0.2l0.3,0.4l0.4,0.8l0.2,0.4l0.1,0.2l0.1,0.2l0.2,0.4l0.2,0.3
							l0.1,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.1l0.3,0.3l0.1,0.2l0.1,0.2l0.3,0.3L46,153l0,0l0,0l0.1,0.1l0.3,0.3l0.1,0.1
							l0.1,0.1l0.2,0.1l0.3,0.3l0.1,0.1l0,0l0,0l0.2,0.1l0.3,0.3l0.2,0.1l0,0l0,0l0.1,0.1l0.7,0.5L51.7,157.3z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000033329065149632160880000016151939488103026091_);">
						<polygon points="71.3,171 71.2,171.2 71.1,171.4 71.2,171.2 102.5,186.2 102.3,186.5 102.7,185.7 103.1,184.9 						"/>
						<path class="st1" d="M102.2,186.2l-30.8-14.8l-0.1,0.2l0.1-0.2l31.1,14.1l-0.2,0.5l-0.2,0.5L102.2,186.2z M102.7,186.2
							l-0.2,0.3l0.3-0.5l0.3-0.5l0.2-0.6l0.2-0.6l-32.5-13.6l-0.1,0.3l-0.1,0.2L71,171L102.7,186.2z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000033329065149632160880000016151939488103026091_);">
						<path d="M71.2,170.7l-16.3-6.6l-1-0.4l-0.1,0l0,0c0,0.1,0,0.1,0,0.1l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1
							l-0.1-0.2l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.2-0.2l-0.1-0.1l0-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.2l-0.1-0.1l-0.1-0.1
							l-0.1-0.2l-0.1-0.2l-0.1-0.4l-0.1-0.2l-0.1-0.2l-0.1-0.1l0,0l0,0l-0.7-0.5l1.3-2l0.7,0.5l0.1,0l0.1,0.1l0,0l0,0c0,0,0,0,0,0
							l0,0l0,0l0.1,0.1l0,0l0,0L53,158l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.2l0,0.1l0,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.4
							l0.1,0.2l0.1,0.2l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0v0v0l0,0l0,0v0l0,0l0,0l0.1,0.1l0.1,0.2l0.3,0.3l0.3,0.3l0.3,0.4l0.2,0.2
							l0.2,0.2l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.3l0.1,0.3l0.1,0.3l0.1,0.4l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0.1l0.2,0.1l0.5,0.2
							l2,1l4,1.9l7.9,3.8l-0.2,0.4l0.1-0.2l0.1-0.2L71.2,170.7z"/>
					</g>
				</g>
				<g>
					<defs>
						<path id="SVGID_00000065776448234022959870000007805674495995184787_" d="M41.5,166.1l0.1,0l0.1,0l0.3,0l0.3,0l0.3,0l1.3,0
							l0.3,0l0.3,0l0.4,0l0.4,0l1.3,0.1l1.3,0.1l0.3,0l0.3,0l0.3,0l0.3,0l0.3,0l0.2,0l0.2,0l0.2,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0
							l0.1,0l0.2,0.1l0.3,0.1L52,167l1.2,0.5l0-0.2l0-0.4l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.2l0-0.1
							l0-0.1l0-0.2l0-0.1l0-0.1l0.1-0.2l0-0.1l0-0.1l0.1-0.2l0-0.1l0-0.1l0.1-0.2l0.3,0l0.3,0l0.3,0l0.3,0l1.3,0.1l-0.1,0.3
							l-0.1,0.3l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.3l0,0.1
							l0,0.1l0,0.1l0,0.1l0,0.3l0,0.3l0,0.2l0,0.2l0.1,0.7l0,0.2l0,0.2l0,0.2l0,0.1l0,0l0,0l0,0.3l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0
							l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l-0.1,0.1l-0.1,0.1
							l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l-0.2,0
							l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.2-0.1l0,0l0,0l-0.1,0l-0.1-0.1l-0.1,0l0,0
							c0,0,0,0,0,0l0,0l0,0L53,171l-0.1-0.2l0,0l0,0l0-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.1l0-0.1l0,0l-0.2-0.4l0,0l0,0c0,0,0,0,0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.2-0.1l-0.3-0.1l-1.2-0.5l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.7,0l-0.2,0l-0.2,0l-0.4,0l-1.3-0.1l-1.3-0.1l-0.3,0l-0.3,0l-0.3,0l-0.3,0l-1.4,0l-0.4,0
							l-0.4,0l-0.4,0l-0.2,0l-0.2,0L41.5,166.1z"/>
					</defs>
					<clipPath id="SVGID_00000059305193721391827380000013384789477283971969_">
						<use xlink:href="#SVGID_00000065776448234022959870000007805674495995184787_"  style="overflow:visible;"/>
					</clipPath>
					<g style="clip-path:url(#SVGID_00000059305193721391827380000013384789477283971969_);">
						<polygon points="103.3,142.9 103.7,144 104.2,145.2 104.6,146.4 105,147.7 105.1,147.9 72.1,158.5 72,158.3 71.9,157.8 
							71.7,157.3 71.5,156.9 71.4,156.5 						"/>
						<path class="st1" d="M72.3,158.3l32.5-10.4l-0.1-0.2l-0.3-0.8l-0.3-0.8l-0.3-0.8l-0.3-0.8L71.8,157l0.2,0.6l0.2,0.6
							L72.3,158.3z M71.9,158.7l-0.1-0.4l-0.2-0.6l-0.2-0.6l-0.2-0.6l-0.2-0.5l32-14.7l0.3,0.7l0.3,0.7l0.3,0.7l0.3,0.8l0.3,0.8
							l0.3,0.8l0.3,0.8l0.3,0.8l0.1,0.4L71.9,158.7z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000059305193721391827380000013384789477283971969_);">
						<polygon points="53.6,168.7 54.4,171.1 54.3,171.1 54.3,171.1 54.3,171.1 54.3,171.1 54.2,171 54.1,171 54,171 54,171 54,171 
							54,171 54,171 53.9,170.9 53.8,170.8 53.6,170.6 53.4,170.5 53.2,170.3 53,170.2 53,170.1 52.9,170 52.9,170 52.9,170 
							52.9,170 52.9,170 52.7,169.6 52.5,169.4 52.5,169.3 52.4,169.3 52.4,169.3 52.4,169.2 52.4,169.2 52.3,169.2 52.3,169.2 
							52.3,169.2 52.2,169.1 51.4,168.8 50.6,168.5 50.4,168.4 50.3,168.4 50.3,168.3 50.2,168.3 50.2,168.3 50.1,168.3 50.1,168.3 
							50,168.3 50,168.3 49.9,168.3 49.9,168.2 49.8,168.2 49.7,168.2 49.6,168.2 49.5,168.2 49.3,168.2 48.8,168.2 48.6,168.2 
							48.3,168.2 44.9,168 44.5,168 44.1,168 43.2,168 42.8,168 42.3,168 41.9,168 41.6,168 41.4,168 41.5,166.6 41.7,166.6 
							41.9,166.6 42.3,166.6 42.7,166.6 43.2,166.6 44,166.6 44.5,166.6 44.9,166.6 48.4,166.8 48.6,166.8 48.8,166.8 49.2,166.8 
							49.4,166.8 49.7,166.8 49.8,166.8 49.9,166.8 50.1,166.8 50.1,166.9 50.2,166.9 50.3,166.9 50.3,166.9 50.5,166.9 50.6,167 
							50.7,167 50.8,167 50.9,167.1 51,167.1 51.2,167.2 52,167.5 52.8,167.8 52.9,167.9 53,167.9 53,168 53,168 53,168 53,168 
							53,168 53,168 53,168 53,168 53,168 53,168 53.1,168 53.1,168.1 53.2,168.1 53.3,168.2 53.3,168.3 53.4,168.4 53.4,168.5 
							53.4,168.5 53.4,168.6 53.5,168.6 53.5,168.6 53.5,168.6 53.6,168.7 53.6,168.7 53.6,168.7 53.6,168.7 53.6,168.7 						"/>
						<path class="st1" d="M41.5,167.7l0.2,0l0.2,0l0.4,0l0.4,0l0.4,0l0.8,0l0.4,0l0.4,0l3.4,0.3l0.2,0l0.2,0l0.4,0l0.2,0l0.2,0
							l0.2,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.2,0.1l0.2,0.1l0.8,0.3l0.8,0.3l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.2l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.2,0.2l0,0l0,0l0.1,0.1l0.1,0.1
							l0.1,0.1l0,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l-0.5-1.5l-0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1
							l0-0.1l-0.1-0.1l-0.1-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0
							l0,0l0,0l0,0l-0.1-0.1l-0.1,0l-0.1,0l-0.8-0.3l-0.8-0.3l-0.2-0.1l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
							l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.4,0l-0.2,0l-0.2,0l-3.4-0.3l-0.4,0l-0.4,0l-0.9,0l-0.4,0l-0.4,0l-0.4,0l-0.2,0
							l-0.2,0L41.5,167.7z M41.3,168.2l0.2-1.9l0.2,0l0.2,0l0.4,0l0.4,0l0.4,0l0.9,0l0.5,0l0.5,0l0.2,0l0.2,0l0.4,0l0.9,0.1l1.7,0.1
							l0.2,0l0.2,0l0.4,0l0.2,0l0.3,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0.4,0.2l0.8,0.3l0.4,0.2
							l0.2,0.1l0.1,0l0.1,0l0.1,0l0.2,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l1.2,3.2l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0
							l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1,0l-0.1-0.1l-0.1,0l0,0l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l-0.2-0.2l-0.1-0.1l0,0
							l0,0l0,0l0-0.1l-0.1-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0
							l-0.2-0.1l-0.4-0.2l-0.8-0.3l-0.4-0.2l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0
							l-0.4,0l-0.2,0l-0.3,0l-1.8-0.1l-0.9-0.1l-0.4,0l-0.2,0l-0.2,0l-0.4,0l-0.4,0l-0.9,0l-0.5,0l-0.5,0l-0.2,0l-0.2,0l-0.2,0
							L41.3,168.2z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000059305193721391827380000013384789477283971969_);">
						<path d="M53.2,167.5l0-0.4l0-0.2l0-0.2l0-0.3l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0-0.3l0-0.3l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0-0.1
							l0-0.1l0.1-0.2l0-0.1l0-0.1l0,0c0.1,0.1,0,0.1,0.1,0.1l0,0l0,0l0,0l1-0.5l15.8-7.7l0.1,0.3l0.2,0.3l0.3,0.7l0.1,0.4l0.1,0.4
							l0.1,0.4l0.1,0.4l0.1,0.4l-8.4,2.7l-4.2,1.3l-2.1,0.7l-0.5,0.2l-0.3,0.1l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.2,0.4
							l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l0,0.2l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2
							l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0.2l0,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0,0.1l0,0.1l0,0.2l0,0.1l0,0l0,0l0,0.1l0,0.2l0,0l0,0
							l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0
							l-0.1,0.1l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.1,0L53.2,167.5z"/>
					</g>
				</g>
			</g>
			<g>
				<g>
					<defs>
						<path id="SVGID_00000088835295108300501390000010324251877459400332_" d="M62.2,146.1l-4.7,9.8l-2.4,4.9l-1.2,2.5l-0.1,0.2
							l0,0.1l0,0.1l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.4l0,1.1
							l-0.2-0.1l-1.3-0.5l-0.6-0.3l-0.2-0.1l-0.1,0l-0.1,0l-0.2-0.1l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.7,0
							l-0.1,0l-0.1,0l-0.3,0l-0.7-0.1l-1.4-0.1l-0.7-0.1l-0.4,0l-0.4,0l-0.4,0l-0.4,0l-0.7,0l-0.6,0l-0.3,0l-0.3,0l-0.3,0l-0.3,0
							l-0.7-0.1l-0.4-0.1l-0.4,0l-0.4,0l-0.4,0l-0.4,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.1,0l0,0l0,0l0,0c0,0,0.1,0-0.1,0
							l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.7,1.4l0.7-0.1l0.3-0.1l0.2,0l0.2,0l0.3,0l0.3,0l0.2,0l0.2,0l0.2,0l0.2,0l0.3,0l0.3,0
							l0.3,0l0.3,0l0.7,0.1l0.4,0.1l0.2,0l0.2,0l0.4,0l0.4,0l0.4,0l0.4,0l1.4,0l0.3,0l0.3,0l0.7,0.1l1.4,0.1l0.7,0.1l0.4,0l0.2,0
							l0.2,0l0.4,0l0.4,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0.7,0.3l0.7,0.3l0.3,0.1l0.2,0.1l0,0l0,0l0,0l0,0
							l0,0c0,0,0,0,0,0l0,0l0,0c0,0,0,0,0,0l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.1l0.1,0.3l0.1,0.1l0,0.1c0,0,0,0,0,0l0,0l0.3,0.3l0,0
							c0,0,0,0,0,0l0,0l0.1,0l0.1,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0.1,0l0.1,0
							l0,0l0,0l0,0l0.1,0l0.4,0l0.1,0l0,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0.1-0.1l0.1-0.1l0,0l0,0l0-0.1l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0,0c0,0,0,0,0,0
							l0,0l0-0.3l0-0.3l0-0.1l0-0.1l0-0.2l0-0.2l0-0.2l-0.1-0.7l0-0.4l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1
							l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.3l0.1-0.3l0.1-0.3l0.1-0.1l0-0.1l0-0.1l0.1-0.3l0.2-0.3l0.6-1.3l2.5-5.1l4.9-10.3
							L62.2,146.1z"/>
					</defs>
					<clipPath id="SVGID_00000070826858579610663880000001240885846649987762_">
						<use xlink:href="#SVGID_00000088835295108300501390000010324251877459400332_"  style="overflow:visible;"/>
					</clipPath>
					<g style="clip-path:url(#SVGID_00000070826858579610663880000001240885846649987762_);">
						<path d="M62.6,146.5l1.3,0.6l-6.4,13.2l-1.6,3.3l-0.2,0.4l-0.1,0.2l0,0l0,0l0,0.1l0,0.1l0,0l0,0l-0.1,0.2l0,0l0,0l0,0.1l0,0.1
							l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.3l0,0.4l0.1,0.7l0,0.4l0,0.3l0,0.2
							l0,0.1l0,0l0,0l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l-0.1,0l-0.1,0l0,0l0,0l-0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.2-0.2l-0.2-0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.2l0,0l0,0l0,0l0,0l-0.1-0.1
							l-0.1-0.2l0,0l0,0l0,0l-0.1-0.1l-0.1-0.2l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.8-0.3l0.5-1.3l0.9,0.4l0.1,0.1l0.1,0l0,0l0,0l0,0l0,0
							l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.2l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0-0.2l0-0.2l0-0.2l0-0.2l0-0.3l0-0.2
							l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0.1-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.2l0-0.1l0-0.1l0-0.1
							l0-0.1l0-0.1l0-0.1l0.1-0.2l0.2-0.4l1.6-3.3L62.6,146.5z"/>
						<path class="st1" d="M51.7,168.6l0.4,0.2l0.2,0.1l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0.2,0.3l0.2,0.3l0.2,0.2
							l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.2,0.3l0.1,0.1l0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0
							l0.1,0l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.3l0-0.3l0-0.2l0-0.2
							l0-0.3l0-0.2l0-0.2l0-0.2l0-0.2l0-0.2l0-0.1l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0.1-0.2l0-0.1l0-0.1l0.1-0.2
							l0.1-0.2l0-0.1l0-0.1l0.1-0.2l0.2-0.4l1.6-3.3l6.3-13l-0.8-0.4l-6.3,13l-1.6,3.3l-0.2,0.4l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2
							l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.4
							l0,0.3l0,0.3l0,0.3l0,0.3l0,0.1l0,0.1v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0-0.1l0-0.1l-0.1-0.2
							l-0.1-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.2-0.1l-0.4-0.2L51.7,168.6z M51.1,169l0.7-1.8
							l0.9,0.4l0.1,0l0.1,0l0.1,0l0.2,0.1l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0-0.1l0-0.2l0-0.1l0-0.3l0-0.3l0-0.3l0-0.3l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0-0.3l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.3
							l0.1-0.3l0-0.1l0-0.1l0.1-0.2l0.1-0.2l0.2-0.4l1.6-3.3l6.5-13.4l1.7,0.8l-6.5,13.4l-1.6,3.3L56,164l-0.1,0.2l-0.1,0.2
							l-0.1,0.2l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2
							l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0,0.2l0.1,0.4l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0l0,0l0,0.2l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1
							l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0
							l0,0l0,0l0,0l0,0l-0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0
							l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l-0.2-0.2l-0.1-0.1l0,0c0,0,0,0,0,0l0,0
							l0-0.1l-0.2-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.2l0-0.1l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0L51.1,169z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000070826858579610663880000001240885846649987762_);">
						<polygon points="19.8,172.3 20,173 20.2,173.6 20.4,174.2 -11.8,186.9 -12,186.4 -12.6,185 -13,183.6 						"/>
						<path class="st1" d="M-11.7,186.6l31.8-12.5l-0.1-0.4l-0.3-0.8l-32.1,11.6l0.3,0.9l0.3,0.9L-11.7,186.6z M-12,187.2l-0.3-0.8
							l-0.4-0.9l-0.3-0.9l-0.3-0.9l-0.3-0.9l33.4-10.9l0.3,0.9l0.2,0.4l0.2,0.4l0.3,0.8L-12,187.2z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000070826858579610663880000001240885846649987762_);">
						<path d="M19.6,171.4l16.8-5.2l1-0.3l0.1,0l0,0c0.1,0,0.1,0,0.1,0l0,0l0,0l0.1,0l0.3,0l0.3,0l0.3,0l0.3,0l0.3,0l0.3,0l0.3,0
							l0.5,0.1l0.5,0.1l0.5,0.1l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.4,0l0.4,0l0.4,0l0.9,0l0.5,0l0.3,0l0.3,0l0.9,0.1l1.9,0.1
							l0.4,0l0.2,0l0.2,0l0.5,0l0.3,0l0.3,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0l0.1,0l0.2,0l0.2,0l0.1,0l0.1,0l0.1,0.1L52,167l-0.9,2.2
							l-0.9-0.4l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0l-0.1,0l-0.2,0l-0.2,0l-0.5,0l-0.3,0l-0.3,0l-0.5,0
							l-1.9-0.1l-0.9-0.1l-0.2,0l-0.2,0l-0.4,0l-0.9,0l-0.5,0l-0.5,0l-0.3,0l-0.3,0l-0.3,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.3,0
							l-0.4-0.1l-0.4-0.1l-0.4,0l-0.4,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.2,0l-0.9,0.2l-0.1,0
							l-0.1,0l-0.1,0.1l-0.3,0.1l-0.5,0.2l-2,0.8l-4.1,1.6l-8.2,3.2l-0.4-0.9l-0.2-0.5l-0.2-0.5l-0.2-0.5L19.6,171.4z"/>
					</g>
				</g>
				<g>
					<defs>
						<path id="SVGID_00000168817398960940020380000006298279349565015728_" d="M48.9,158l-1.1-0.8l-0.3-0.2l-0.3-0.2l-0.6-0.4
							l-0.6-0.5l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.3-0.2l-0.3-0.2l-0.1-0.1L45,155l-0.5-0.5l-0.5-0.6l-0.1-0.1l-0.1-0.1l-0.2-0.3
							l-0.1-0.1l-0.1-0.2l-0.2-0.3l-0.1-0.2l-0.1-0.2l-0.2-0.3l-0.1-0.2l-0.1-0.2l-0.2-0.3l-0.3-0.6l-0.3-0.6l-0.1-0.1l-0.1-0.1
							l-0.2-0.2l-0.1-0.2l-0.1-0.2l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l-0.1-0.1l-1.1-0.8l-0.6-0.4l-0.5-0.4L38,147
							l-0.5-0.5l-0.5-0.5l-0.3-0.2l-0.3-0.3l-0.3-0.3l-0.2-0.3l-0.2-0.2l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.3l0,0.1l0,0.1l0,0.3l0,0.3
							l0,0.3l0.1,0.7l0.1,0.7l0,0.4l0,0.4l0.1,1.4l0.1,1.4l0.1,0.7l0,0.3l0,0.3l0.2,2.7l0.1,2.7l0.1,1.3l0,0.7l0,0.2l0,0.2l0,0.3
							l0.3,2.7l0,0.3l0,0.3l0.1,0.3l0.1,0.3l0.1,0.3l0.1,0.3l0.1,0.3l0.1,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.2,0.3l-0.7,1.4
							l-0.3-0.7l-0.1-0.3l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l-0.1-0.4l0-0.4
							l-0.1-0.7l-0.2-1.4l-0.1-0.7l0-0.1l0,0l0,0l0-0.2l0-0.4l-0.1-2.9l-0.2-2.8l-0.1-1.4l0-0.4l0-0.4l-0.1-0.7l-0.2-2.8l-0.1-0.7
							l-0.1-0.7l-0.1-0.7l0-0.4l0-0.4l0-0.4l0-0.2l0-0.2l0-0.3l0-0.2l0-0.2l0.1-0.3l0.1-0.3l0.1-0.2l0.1-0.1l0.1-0.3l0,0l0,0l0,0
							l0-0.1l0.1-0.1l0,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0,0l0,0
							l0.1,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.1,0l0.1,0l0.2,0l0.1,0l0,0c0,0,0,0,0,0l0,0l0.2,0.1l0.1,0l0,0l0,0l0,0l0.2,0.1
							l0.1,0l0.1,0l0.1,0.1l0,0l0,0l0.1,0l0.1,0.1l0.1,0.1l0.1,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.2,0.2l0.2,0.2l0.2,0.2l0.5,0.5
							l0.2,0.2l0.2,0.2l0.5,0.4l0.5,0.4l0.5,0.4l1.1,0.8l0.6,0.4l0.1,0.1l0,0l0.1,0l0.2,0.2l0.1,0.1l0,0l0,0l0,0l0,0l0.2,0.2
							l0.1,0.1l0,0l0,0l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.2l0.2,0.3l0.3,0.6l0.2,0.3l0.2,0.3l0.1,0.1l0.1,0.1l0.2,0.3l0.1,0.1
							l0.1,0.1l0.2,0.3l0,0.1l0,0.1l0.1,0.1l0.2,0.3l0,0.1l0,0l0,0l0.1,0.1l0.2,0.2l0.1,0.1l0,0l0,0l0.1,0.1l0.2,0.2l0.2,0.2
							l0.2,0.2l0.2,0.2l0.1,0.1l0,0l0,0l0.1,0.1l0.5,0.4l0.1,0.1l0.1,0.1l0.3,0.2l0.3,0.2l0.1,0.1l0.1,0.1l1.2,0.8L48.9,158z"/>
					</defs>
					<clipPath id="SVGID_00000111177737291200815100000008112785451635261100_">
						<use xlink:href="#SVGID_00000168817398960940020380000006298279349565015728_"  style="overflow:visible;"/>
					</clipPath>
					<g style="clip-path:url(#SVGID_00000111177737291200815100000008112785451635261100_);">
						<polygon points="44.7,219 45.5,218.9 46.2,218.7 46.9,218.6 47.6,218.5 47.1,218.6 39.9,184.7 40.5,184.5 40.3,184.6 
							40.2,184.6 39.9,184.6 						"/>
						<path class="st1" d="M40.1,184.9l7.1,33.4l0.4-0.1l-0.9,0.2l-0.9,0.2L40.1,184.9l0.2,0l0.2,0L40.1,184.9z M39.6,184.4l0.8-0.2
							l-0.2,0l-0.2,0l-0.2,0L39.6,184.4l4,34.9l0.5-0.1l0.5-0.1l1-0.2l1-0.2l1-0.2l-0.8,0.2L39.6,184.4z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000111177737291200815100000008112785451635261100_);">
						<path d="M35.8,152.2l-1.4,0.1l-0.3-3.6l0-0.4l0-0.4l-0.1-0.9l0-0.5l0-0.5l0-0.2l0-0.2l0-0.2l0-0.3l0-0.1l0-0.1l0-0.2l0-0.2
							l0-0.2l0-0.1l0,0l0,0l0,0l0-0.2l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0.1-0.1l0-0.1l0,0l0,0l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0.1-0.1
							l0,0l0,0l0,0c0,0,0,0,0,0l0.1,0l0.1,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0.2,0l0.2,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0
							l0,0l0.2,0l0.2,0.1l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.2,0.1l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1
							l0.1,0.1l0.1,0.1l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.7,0.6l0.7,0.5l0.7,0.5l0.1,0.1l0,0l0,0
							l0.1,0l0.2,0.2l0,0l0,0l0,0l0,0.1l0.1,0.1l0.1,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.4,0.8l0.2,0.4
							l0.2,0.4l0.1,0.2l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.1l0.2,0.4l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.2l0.1,0.1l0.1,0.1l0.3,0.3l0.1,0.2
							l0.2,0.2l0.3,0.3l0.1,0.1l0,0l0,0l0.2,0.1l0.3,0.3l0.1,0.1l0,0l0,0l0.2,0.1l0.3,0.3l0.2,0.1l0,0l0,0l0.1,0.1l0.4,0.3l0.4,0.3
							l0.4,0.3l0.8,0.5l-0.8,1.2l-0.8-0.5l-0.4-0.3l-0.4-0.3l-0.4-0.3l-0.1-0.1l-0.1-0.1l-0.2-0.1l-0.4-0.3l-0.2-0.1l0,0l0,0
							l-0.1-0.1l-0.4-0.3l-0.2-0.2l0,0l0,0l-0.1-0.1l-0.3-0.3l-0.2-0.2l-0.2-0.2l-0.3-0.4l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2
							l-0.1-0.1l-0.1-0.1l-0.3-0.4l-0.1-0.1l-0.1-0.1l-0.1-0.2l-0.1-0.2l-0.1-0.2l-0.2-0.4l-0.2-0.4L42,150l-0.1-0.2l-0.1-0.2
							l-0.1-0.1l-0.1-0.1l-0.1-0.2l0,0l0,0l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l-0.1-0.1l0,0l0,0l0,0l-0.1-0.1l-0.7-0.6l-0.7-0.6
							l-0.7-0.6l-0.4-0.3l-0.4-0.3l-0.4-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.4l0,0.4l0.1,0.9l0.1,0.5l0,0.5L35.8,152.2z"/>
						<path class="st1" d="M49.5,156.4l-0.7-0.5l-0.2-0.1l-0.2-0.1l-0.4-0.3l-0.4-0.3l-0.3-0.3l-0.3-0.3l-0.1-0.1l-0.1-0.1l-0.2-0.1
							l-0.3-0.3l-0.1-0.1l-0.1-0.1l-0.2-0.2l-0.3-0.3l0,0l0,0l-0.1-0.1l-0.1-0.2l-0.3-0.3l-0.3-0.3l-0.1-0.2l-0.1-0.2l-0.3-0.4
							l-0.2-0.4l-0.1-0.2l-0.1-0.2l-0.2-0.4l-0.2-0.4l-0.4-0.8l-0.2-0.4l0-0.1l0-0.1l-0.1-0.1l-0.1-0.2l-0.2-0.2l-0.1-0.1l0,0l0,0
							l-0.1,0l-0.2-0.2l0,0l0,0l-0.1-0.1l-0.7-0.5l-0.7-0.5l-0.7-0.6l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3l-0.3-0.3
							l-0.3-0.3l-0.3-0.3l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0L36,143
							l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l-0.1,0l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l0,0l-0.1,0
							l-0.1,0.1l0,0l0,0l0,0l0,0l-0.1,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0l0,0l0,0l-0.1,0.1l0,0l0,0l0,0.1l-0.1,0.1
							l0,0.1l0,0l0,0l0,0l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.3l0,0.3l0,0.2l0,0.1l0,0.1l0,0.2l0,0.2l0,0.5l0,0.5l0.1,0.9l0.1,0.4
							l0,0.4l0.3,3.6l0.9-0.1l-0.3-3.6l0-0.5l-0.1-0.5l-0.1-0.9l0-0.4l0-0.4l0-0.2l0-0.2l0-0.1l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1
							l0-0.1l0,0l0,0l0-0.1l0,0l0,0l0,0l0-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0.1,0l0.1,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0,0l0,0l0.1,0l0.1,0l0.1,0.1l0.1,0l0.1,0l0.1,0l0,0l0.1,0.1
							l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.4,0.3l0.4,0.3l0.7,0.6l0.7,0.6l0.7,0.5l0.1,0.1l0,0l0,0l0,0l0.1,0.1l0,0
							l0,0l0,0l0.1,0.1l0.1,0.1l0.1,0.2l0.1,0.1l0,0l0,0l0.2,0.4l0.4,0.8l0.2,0.4l0.2,0.4l0.1,0.2l0.1,0.2l0.3,0.4l0.3,0.4l0.1,0.2
							l0.1,0.2l0.3,0.4l0.3,0.4l0.2,0.2L45,154l0,0l0,0l0.3,0.3l0.2,0.2l0.1,0.1l0.1,0.1L46,155l0.2,0.2l0.1,0.1l0.1,0.1l0.4,0.3
							l0.4,0.3l0.4,0.3l0.4,0.3l0.2,0.1l0.2,0.1l0.7,0.5L49.5,156.4z M50.1,156.3l-1.1,1.6l-0.8-0.5l-0.4-0.3l-0.2-0.1l-0.2-0.1
							l-0.4-0.3l-0.2-0.1l-0.1-0.1l-0.1-0.1l-0.8-0.6l-0.7-0.7l-0.3-0.4l-0.2-0.2l-0.1-0.1l-0.1-0.1l-0.3-0.4l-0.2-0.2l-0.2-0.2
							l-0.3-0.4l-0.3-0.4l-0.1-0.2l-0.1-0.2l-0.3-0.4l-0.2-0.4l-0.2-0.4l-0.4-0.8l-0.1-0.2l-0.1-0.2l-0.1-0.1l0,0l0,0l-0.1-0.2
							l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l-0.1-0.1l-0.7-0.6l-0.7-0.6l-0.7-0.6l-0.4-0.3l-0.4-0.3l-0.4-0.3l-0.4-0.3l-0.4-0.3
							l-0.3-0.3l-0.3-0.4l-0.3-0.4l-0.1-0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
							l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0.1l0,0.1l0,0l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.4l0,0.4l0,0.4l0.1,0.9l0.1,0.5l0,0.5
							l0.3,3.7l-1.9,0.1l-0.3-3.7l0-0.4l0-0.4l-0.1-0.9l-0.1-0.5l0-0.5l0-0.2l0-0.3l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1
							l0-0.1l0.1-0.4l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0.1-0.2L34,143l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.1l0,0l0,0
							l0,0l0,0l0.1-0.1l0,0l0,0l0,0l0,0l0.1,0l0,0l0,0l0,0l0,0l0.1,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0,0l0,0l0.2,0l0.2,0l0,0l0,0l0.1,0
							l0.1,0l0,0l0,0l0,0l0,0l0.2,0.1l0.2,0.1l0,0l0,0l0,0l0.1,0.1l0.1,0.1l0,0l0,0l0.2,0.1l0.2,0.1l0,0l0,0l0.1,0.1l0.1,0.1
							l0.1,0.1l0.1,0.1l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l0.7,0.6l0.7,0.6l0.7,0.6l0.1,0.1l0.1,0.1
							l0.1,0.1l0.1,0.1l0.2,0.2l0.1,0.1l0.1,0.1l0.2,0.2l0,0.1l0,0.1l0.1,0.1l0.1,0.2l0.1,0.2l0.5,0.8l0.2,0.4l0.2,0.4l0.2,0.4
							l0.1,0.2l0.1,0.2l0.2,0.4l0.3,0.3l0.1,0.2l0.1,0.2L46,153L46,153l0.1,0.1l0.2,0.2l0.3,0.3l0.6,0.6l0.7,0.5l0.1,0.1l0.1,0.1
							l0.2,0.1l0.4,0.3l0.2,0.1l0.2,0.1l0.4,0.3L50.1,156.3z"/>
					</g>
					<g style="clip-path:url(#SVGID_00000111177737291200815100000008112785451635261100_);">
						<path d="M36.3,152.3l0.2,3.7l0.2,3.7l0,0.5l0,0.5l0.1,0.9l0.2,1.8l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.4l0.1,0.2l0,0.1
							l0,0.1c0.1,0,0.1,0,0.1,0l0,0l0,0l0,0l0.1,1.1l1.6,17.5l0.3,0l0.3,0l0.3,0l0.2,0l-1,0.2l-1.8-8.6l-0.9-4.3l-0.5-2.2l-0.1-0.5
							l-0.1-0.3l0-0.1l0,0l0,0l0,0l0,0l0-0.1l-0.3-0.9l-0.2-0.5l-0.2-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5l-0.1-0.5
							l-0.2-1.9l-0.1-0.9l-0.1-0.5l0-0.5l-0.2-3.7l-0.2-3.7L36.3,152.3z"/>
					</g>
				</g>
			</g>
		</g>
		<g>
			<g>
				<path d="M80.7,61.2l0.6,1.3c-0.1,0.1-0.3,0.1-0.4,0.1c-0.1,0-0.3,0.1-0.4,0.1c-0.3,0-0.6,0-0.9-0.1c-0.5-0.2-0.9-0.4-1.3-0.6
					c-0.4-0.2-0.7-0.4-1-0.5c-0.2-0.1-0.3-0.1-0.5-0.2l-0.1,0l-0.1,0l-0.1,0l-0.5-0.1c-0.4,0-0.6-0.1-0.8-0.2
					c-0.3-0.1-0.4-0.1-0.6-0.3c-0.4-0.2-0.7-0.6-0.8-1.1c-0.1-0.2-0.1-0.5,0-0.7c0-0.2,0.2-0.5,0.3-0.6c0.3-0.3,0.6-0.4,1.1-0.5
					l1.5,1.2c-0.2,0-0.3,0-0.5,0.1c-0.1,0.1-0.2,0.3-0.1,0.4c0.1,0.1,0.2,0.3,0.3,0.3c0.1,0.1,0.3,0,0.5,0.1l0.1,0l0.2,0.1
					c0.2,0.1,0.5,0.1,0.7,0.2c0.4,0.2,0.8,0.4,1.2,0.6c0.4,0.2,0.7,0.4,1,0.5C80.3,61.3,80.5,61.3,80.7,61.2z"/>
				<path class="st1" d="M75.2,58c-0.4,0.1-0.8,0.2-1.1,0.4c-0.3,0.3-0.4,0.8-0.2,1.2c0.1,0.4,0.5,0.7,0.8,0.9
					c0.2,0.1,0.4,0.2,0.6,0.2c0.2,0,0.4,0.1,0.7,0.1l0.4,0c0.1,0,0.2,0,0.2,0l0.1,0c0.2,0,0.4,0.1,0.5,0.2c0.4,0.1,0.7,0.3,1.1,0.5
					c0.4,0.2,0.7,0.4,1.2,0.6c0.5,0.2,1.1,0.1,1.5-0.1l-0.3-0.8c-0.3,0.1-0.6,0.1-0.9,0c-0.3-0.1-0.7-0.3-1-0.5
					c-0.4-0.2-0.8-0.4-1.2-0.6c-0.2-0.1-0.4-0.2-0.6-0.2l-0.3-0.1l-0.2,0c-0.2,0-0.5,0-0.7-0.1c-0.2-0.1-0.4-0.2-0.5-0.5
					c-0.1-0.2-0.1-0.5,0.1-0.6c0.2-0.1,0.5-0.1,0.7-0.1L75.2,58z M74.8,57.5l2,1.7c-0.1,0-0.1,0-0.2,0c-0.1,0-0.1,0.1-0.1,0.2
					c0,0.1,0.1,0.1,0.2,0.1c0.1,0,0.1,0,0.2,0l0.1,0l0.2,0.1c0.2,0.1,0.5,0.1,0.7,0.2c0.5,0.2,0.9,0.4,1.3,0.6
					c0.4,0.2,0.7,0.4,0.9,0.5c0.1,0,0.2,0,0.3,0c0,0,0.1,0,0.1,0c0.1,0,0.1-0.1,0.1-0.1l0,0l0.9,1.7l0,0c-0.2,0.1-0.3,0.1-0.4,0.2
					c-0.2,0-0.3,0.1-0.5,0.1c-0.3,0-0.7,0-1-0.1c-0.6-0.2-1-0.4-1.4-0.6c-0.4-0.2-0.7-0.4-1-0.5c-0.2-0.1-0.3-0.1-0.5-0.2l-0.1,0
					l-0.1,0l-0.1,0l-0.6-0.1c-0.4,0-0.6-0.1-0.9-0.2l-0.2-0.1c-0.1,0-0.1-0.1-0.2-0.1c-0.1-0.1-0.2-0.1-0.3-0.2
					c-0.4-0.3-0.7-0.7-0.8-1.2c-0.1-0.3-0.1-0.5,0-0.8c0.1-0.3,0.2-0.5,0.3-0.6C73.9,57.9,74.3,57.7,74.8,57.5z"/>
			</g>
			<g>
				<path d="M82.6,53.9l0.9-1.7c0.5,0.3,0.7,0.8,0.7,1.4c0,0.3,0,0.6-0.1,0.9l0,0.2l0,0.1l0,0.1c0,0.1,0,0.1,0,0.2
					c0,0.8,0,1.7-0.1,2.6c-0.1,0.9-0.4,1.7-0.8,2.5c-0.1,0.2-0.2,0.4-0.3,0.6l-0.3,0.5c-0.1,0.2-0.2,0.4-0.4,0.6
					c-0.1,0.1-0.2,0.2-0.3,0.3c-0.1,0.1-0.2,0.2-0.4,0.3l-0.7-1.2c0.3-0.2,0.8-1.1,1.1-1.7c0.3-0.7,0.6-1.4,0.7-2.1
					c0.1-0.7,0.1-1.5,0.1-2.3c0-0.1,0-0.3,0-0.4l0-0.1l0-0.1c0-0.1,0-0.2,0-0.2C82.8,54.2,82.7,54,82.6,53.9z"/>
				<path class="st1" d="M81.5,62.1c0.5-0.3,0.6-0.7,0.9-1.1c0.2-0.3,0.4-0.7,0.6-1.1c0.4-0.7,0.7-1.5,0.8-2.4
					c0.1-0.8,0.2-1.7,0.1-2.5l0-0.1c0,0,0-0.1,0-0.1c0-0.1,0-0.2,0-0.3c0-0.3,0.1-0.5,0.1-0.8c0-0.5-0.1-1-0.5-1.3l-0.6,1.1
					c0.2,0.2,0.2,0.4,0.2,0.7c0,0.1,0,0.2-0.1,0.4c0,0.1,0,0.1,0,0.2c0,0.1,0,0.1,0,0.2l0,0.2c0,0.8,0,1.5-0.1,2.3
					c-0.1,0.7-0.4,1.4-0.7,2.1c-0.2,0.3-0.4,0.7-0.6,1c-0.2,0.3-0.4,0.6-0.6,0.8L81.5,62.1z M81.5,62.6l-0.9-1.7
					c0,0,0.3-0.3,0.4-0.6l0.3-0.5c0.1-0.2,0.2-0.3,0.3-0.5c0.3-0.7,0.6-1.3,0.7-2c0.1-0.7,0.1-1.5,0.1-2.2l0-0.2c0-0.1,0-0.2,0-0.2
					l0-0.1c0,0,0-0.1,0-0.1c0-0.1,0-0.2-0.1-0.2l1.1-2.4c0.5,0.3,0.8,0.8,0.9,1.4c0,0.3,0,0.7,0,1l-0.1,0.5c0,0,0,0.1,0,0.1
					c0,0,0,0,0,0.1c0,0.9,0,1.7-0.1,2.7c-0.1,0.9-0.5,1.8-0.9,2.6c-0.1,0.2-0.2,0.4-0.3,0.6l-0.3,0.5c-0.1,0.2-0.3,0.4-0.4,0.6
					c-0.1,0.1-0.2,0.2-0.3,0.3C81.8,62.4,81.7,62.6,81.5,62.6z"/>
			</g>
			<g>
				<path d="M82.2,54.6l-0.3,0.5c-0.1,0.2-0.2,0.4-0.4,0.6c-0.2,0.4-0.5,0.7-0.8,1.1c-0.6,0.7-1.3,1.3-2.1,1.8
					c-0.4,0.3-0.8,0.5-1.2,0.7l-0.3,0.1l-0.1,0l0,0l0,0l-2.4-2.1c0.3-0.1,0.7-0.1,1.1-0.1l0.3,0c0.1,0,0.2,0,0.3,0l0.2-0.1
					c0.3-0.1,0.6-0.3,0.9-0.5c0.6-0.4,1.1-0.9,1.6-1.4c0.2-0.3,0.5-0.6,0.7-0.9c0.1-0.1,0.2-0.3,0.3-0.5l0.3-0.6
					c0.2-0.3,0.4-0.7,0.6-1c0.3-0.3,0.5-0.5,0.8-0.6c0.6-0.3,1.2-0.4,1.8-0.1l0.1,0.1L82.2,54.6z"/>
			</g>
		</g>
		<g>
			<g>
				<defs>
					<path id="SVGID_00000111160746640892492670000015297490380784260247_" d="M143.9,35.3l-36.1,16.1l-18.1,8.1l-4.5,2l-1.8,0.8
						l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
						l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0v0l0,0l0,0v0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
						l0-0.1l0.1-0.1l0.1-0.1l0.2-0.2l0.8-1l0.8-1c0.5-1.2,0.1-0.3,0.2-0.6l0,0l0,0l0-0.1l0-0.2l0-0.3l0.1-0.6l0-0.6l0-0.6l0-0.6
						l0-0.6l0-0.7l0-0.7l0-0.3l0-0.3l0-0.3l0-0.2l0-0.1l0,0l0,0c-0.5,0.1,1.1-0.3-1.1,0.3l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1
						l0-0.2l0-0.1l0-0.1l0-0.1l0-0.3l0,0l0,0l0-0.1l0-0.1l-0.1-0.3l-0.6-2.1l-0.3,1.2l-0.1,0.3l0,0.2L83,50.6l0,0.1l0,0.1l0,0.1
						l0,0.1l0,0.1l0,0.1v0.2l0,0.2l0,0.2l0,0.4l0.1,0.6l0,0.3l0,0.3l0.1,0.6l0,0.6l0,0.6l0,0.6l0,0.6l0,0.6l0,0.6l-0.1,0.6l0,0.1
						c0.1-0.2-0.2,0.6,0.2-0.6l0,0l0,0l-0.1,0.1L83,58.4l-0.8,1l-0.4,0.5l-0.2,0.3l-0.1,0.2l-0.1,0.2l-0.1,0.1l-0.1,0.1l-0.1,0.1
						L81.2,61l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0l0,0l0,0.1l0,0.1l0,0.2l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0.1,0.3
						l0.1,0.2l0,0.1l0,0c0,0,0,0,0,0l0.1,0.1c0,0,0,0,0,0l0,0l0,0.1l0,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0.1l0.1,0l0.1,0.1l0.1,0
						l0.1,0l0.1,0.1l0.1,0.1l0.1,0l0.1,0l0.1,0.1l0.1,0l0.1,0l0.2,0.1l0.2,0l0.1,0l0.1,0l0.2,0l0.1,0l0.1,0l0.1,0l0,0l0,0l0.2,0l0,0
						l0,0l0.1,0l0.1,0l0,0l0,0l0.2,0c0,0,0,0,0,0l0,0l0.1,0l0.1-0.1l0.1,0l0.1-0.1l1.2-0.5l2.4-1.1l18.9-8.4l37.8-16.8L143.9,35.3z"
						/>
				</defs>
				<clipPath id="SVGID_00000020391833118162846650000007170005909756169632_">
					<use xlink:href="#SVGID_00000111160746640892492670000015297490380784260247_"  style="overflow:visible;"/>
				</clipPath>
				<g style="clip-path:url(#SVGID_00000020391833118162846650000007170005909756169632_);">
					<rect x="93.2" y="46.7" transform="matrix(0.9133 -0.4072 0.4072 0.9133 -8.9127 52.8705)" width="53.2" height="1.4"/>
					<path class="st1" d="M96,58.5l47.9-21.4l-0.4-0.8L95.6,57.6L96,58.5z M95.5,59.3l-0.8-1.8l49.3-22l0.8,1.8L95.5,59.3z"/>
				</g>
				<g style="clip-path:url(#SVGID_00000020391833118162846650000007170005909756169632_);">
					<polygon points="99.3,41 98.9,40.4 98.7,40.1 98.4,39.8 98,39.3 97.5,38.8 97.3,38.5 97,38.3 96.5,37.8 96,37.4 95.5,36.9 
						94.7,36.3 116.7,9.5 117.6,10.2 118.2,10.7 118.8,11.3 119.5,11.8 120.1,12.4 120.7,13 121.3,13.6 122,14.2 122.6,14.8 
						123.2,15.5 123.8,16.2 124.4,16.9 125,17.5 125.6,18.3 126.2,19 126.8,19.7 127.3,20.5 					"/>
					<path class="st1" d="M116.9,9.9L95.2,36.3l0.5,0.4l0.7,0.6l0.6,0.6l0.3,0.3l0.3,0.3l0.3,0.3l0.3,0.3l25.6-22.7l-0.8-0.9
						l-0.8-0.8l-0.8-0.8l-0.8-0.8l-0.8-0.7l-0.8-0.7l-0.8-0.7l-0.8-0.7L116.9,9.9z M116.6,9l1.1,0.9l0.9,0.7l0.9,0.8l0.9,0.8
						l0.8,0.8l0.4,0.4l0.4,0.4l0.9,0.9l0.8,0.9l0.8,0.9l0.8,0.9l0.4,0.5l0.4,0.5l0.8,1l0.8,1l0.7,1l0.4,0.5l0.3,0.5l0.7,1.1l0.7,1.1
						l-30.2,18l-0.3-0.4L99.7,42l-0.1-0.2l-0.1-0.2l-0.3-0.4l-0.3-0.4l-0.3-0.4l-0.3-0.4L98,39.7l-0.3-0.4L97.4,39L97,38.7l-0.2-0.2
						l-0.2-0.2L96.4,38L96,37.7l-0.3-0.3l-0.3-0.3l-1.1-0.9L116.6,9z"/>
				</g>
				<g style="clip-path:url(#SVGID_00000020391833118162846650000007170005909756169632_);">
					<path d="M101.1,44.3l-15.8,7.8l-1,0.5l-0.1,0l0,0c0.8-0.2,1.2-0.3,1.1-0.3l0,0l0,0.1l0,0.2l0.1,0.4l0,0.4l0,0.4l0,0.4l0,0.4
						l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.2l0,0.1l0,0.1l0,0l0,0c0.1-0.1-0.4,1.1-0.2,0.6L85,59.7l-1,1.3l-0.3,0.3
						l-0.1,0.1l-0.1,0.1l0,0.1l0,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
						v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0v0l0,0
						l0.4-0.2l1.5-0.7l3.1-1.4l6.2-2.7l1,2.2l-6.2,2.7l-3.1,1.4l-1.5,0.7l-0.4,0.2l-0.2,0.1l0,0l0,0l0,0l-0.1,0l0,0l0,0l0,0l-0.1,0
						l-0.1,0l-0.1,0l-0.1,0h-0.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.2-0.1l-0.1,0l-0.1,0l-0.1,0l0,0l0,0l-0.2-0.1l-0.1-0.1
						l-0.1,0l-0.1,0l-0.1,0L81.9,64L81.8,64l0,0l0,0l-0.2-0.1l-0.1-0.2l-0.1-0.1l-0.1-0.1l0,0l0,0l0,0l0-0.1l0,0c0,0,0,0,0,0l0,0
						l0-0.1l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.2l0-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0
						l0.1-0.2l0.1-0.2l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.3-0.3l1-1.3l0.3-0.3c0.2-0.5-0.3,0.7-0.2,0.6l0,0l0,0
						l0,0l0-0.1l0-0.2l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l-0.1-0.4L83,52.1l0-0.2
						l0-0.3l0-0.1l0-0.1l0-0.1l0-0.2l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.5-1.6l0-0.1l0,0l0,0c0,0,0,0,0,0l0-0.1l0.1-0.1l0.2-0.2
						l0.3-0.4l1.4-1.7l2.8-3.4l5.6-6.8l1.4,1.1l0.4,0.4l0.4,0.4l0.4,0.4l0.2,0.2l0.2,0.2l0.4,0.4l0.4,0.4l0.4,0.4l0.2,0.2l0.2,0.2
						l0.4,0.5l0.4,0.5l0.3,0.5l0.3,0.5l0.3,0.5l0.3,0.5l0.1,0.3l0.1,0.2L101.1,44.3z"/>
				</g>
			</g>
			<g>
				<defs>
					<path id="SVGID_00000150091772014048779360000004840161233849099136_" d="M99.4,0.6L88.8,38.8l-2.7,9.5l-0.7,2.4L85.4,51l0,0.1
						l0,0.1l0,0.1l0,0.1l0,0l0,0.1l0,0.1l0,0.2l0,0.3l0.1,0.6l0,0.3l0,0.3l0.1,0.7l0,0.7l0,0.7l0,0.6l0,0.6l0,0.6l0,0.6l-0.1,0.6
						l0,0.2l0,0.1l0,0l0,0c-0.5,1.2-0.1,0.3-0.2,0.6L85,59.6l-0.8,1l-0.7,1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
						l0,0c0,0,0,0,0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0
						l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0v0l0,0
						l0,0l0,0l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0,0l0.2-0.2l0,0l0,0l0,0l0,0l0.1-0.1l0.1-0.1l0,0l0,0l0,0l0.1-0.2
						l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.1-0.1l0,0l0,0l0-0.1l0.1-0.2l0-0.1l0,0l0,0l0-0.1l0.1-0.3l0.1-0.3l0-0.1l0,0l0,0l0-0.1
						l0-0.3l0-0.1l0-0.1l0-0.1l0-0.3l0-0.3l0-0.1l0-0.1l0-0.3l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.3l-0.1-0.3l0-0.2l0-0.2
						l-0.1-0.3l0-0.3l-0.1-0.6l0-0.3l0-0.3l0-0.1l0-0.1l-0.1-0.3l-0.1-0.2L84.5,53l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l-0.1-0.1l0-0.1
						l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0-0.3l0,0l0,0l0-0.1l0-0.1l-0.1-0.3l-0.6-2.1l1,0.8l0.2,0.2l0.1,0.1
						l0.1,0.1l0.2,0.1l0.1,0.1l0,0l0,0l0,0l0.3,0.3l0,0l0,0l0.1,0.1l0.1,0.2l0.1,0.1l0,0l0,0l0.1,0.2l0.1,0.2l0,0l0,0l0,0.1l0.1,0.2
						l0,0.1l0,0.1l0.1,0.2l0,0.1l0,0l0,0l0.1,0.4l0.1,0.4l0.1,0.4l0,0.2l0,0.2l0.1,0.3l0.1,0.7l0.1,0.6l0.1,0.3l0.1,0.3l0.1,0.4
						l0,0.2l0,0.1l0,0.1l0,0.4l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.4l0,0.1l0,0.1l0,0.2l0,0.4l0,0.4l0,0.2l0,0.2l-0.1,0.4l0,0
						l0,0l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1L87.1,61l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l0,0.1l0,0l0,0L86.6,62l0,0.1l0,0l0,0l-0.1,0.2
						l-0.1,0.2l-0.1,0.1l0,0l0,0L86,63l-0.1,0.1l0,0l0,0l-0.1,0.2l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l-0.3,0.3l-0.1,0.1L85,64l-0.2,0.2
						l-0.1,0.1l-0.1,0.1l-0.1,0l-0.1,0l0,0c0,0,0,0,0,0l-0.1,0.1l0,0c0,0,0,0,0,0l-0.1,0l-0.1,0l0,0l0,0l-0.2,0l0,0l0,0l-0.1,0
						l-0.1,0l0,0l0,0l-0.2,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2,0l-0.1,0l-0.1,0l-0.2-0.1l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1,0
						l-0.1,0L82,64.1l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0c0,0,0,0,0,0l0-0.1l0-0.1
						c0,0,0,0,0,0l0,0L81.1,63l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.1l0-0.1
						l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.2-0.3l0.4-0.5l0.8-1l0.2-0.3l0.1-0.1l0,0
						c-0.5,1.1-0.1,0.3-0.2,0.6l0,0l0-0.1l0.1-0.6l0-0.6l0-0.6l0-0.6l0-0.6l0-0.6l0-0.6l-0.1-0.6l0-0.3l0-0.3L83,52.2l0-0.4l0-0.2
						l0-0.2l0-0.1l0-0.1l0-0.1l0-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0.2-0.7l2.8-10L97.1,0L99.4,0.6z"/>
				</defs>
				<clipPath id="SVGID_00000004536333179883602630000001186383551433412506_">
					<use xlink:href="#SVGID_00000150091772014048779360000004840161233849099136_"  style="overflow:visible;"/>
				</clipPath>
				<g style="clip-path:url(#SVGID_00000004536333179883602630000001186383551433412506_);">
					<polygon points="31.9,56.6 31.9,55.8 31.8,55.1 31.7,54.2 31.7,53.3 31.7,52.2 31.7,51.1 31.7,49.9 31.7,48.7 31.8,47.4 
						31.9,46 32,45.3 32.1,44.5 32.2,43.8 32.3,43.1 32.4,42.3 32.6,41.5 32.7,40.7 32.9,39.9 33.1,39.1 33.3,38.2 33.5,37.4 
						33.7,36.6 34,35.6 67.4,44.9 67.1,45.9 66.9,46.5 66.8,47.1 66.7,47.7 66.6,48.3 66.5,48.8 66.4,49.4 66.4,49.9 66.4,50.4 
						66.4,50.8 66.3,51.3 66.4,51.7 66.4,52.1 66.4,52.8 66.4,53.4 					"/>
					<path class="st1" d="M67,45.2L34.1,36l-0.2,0.7l-0.3,1l-0.3,1l-0.2,1.1l-0.2,1l-0.2,1l-0.2,1l-0.1,1l-0.1,0.9l-0.1,0.9
						l-0.1,0.9l-0.1,0.9L32,48.3l0,0.8l0,0.8l0,0.8l0,0.7l34.2,0l0-0.6l0-0.6l0-0.7l0-0.3l0-0.4l0.1-0.7l0.1-0.4l0.1-0.4l0.1-0.4
						l0.1-0.4l0.1-0.4l0.1-0.4L67,45.2z M67.7,44.6L67.3,46l-0.1,0.4l-0.1,0.4L67,47.2L67,47.6L66.9,48l-0.1,0.4l-0.1,0.7l0,0.4
						l0,0.3l0,0.7l0,0.6v0.6l0,0.5l0,0.5l0,0.4l0,0.4l0.1,0.6l0.1,0.5L32,59.5l-0.1-1.1l-0.1-0.7l-0.1-0.9l-0.1-1l-0.1-1.1l-0.1-1.3
						l0-0.7l0-0.7l0-0.7l0-0.8l0-0.8l0-0.8l0-0.9l0.1-0.9l0.1-0.9l0.1-1l0.1-1l0.1-1l0.2-1.1l0.2-1.1l0.2-1.1l0.3-1.1l0.3-1.1
						l0.3-1.1l0.4-1.4L67.7,44.6z"/>
				</g>
				<g style="clip-path:url(#SVGID_00000004536333179883602630000001186383551433412506_);">
					<polygon points="84.9,51.9 83.5,52.1 83.5,51.9 83.4,51.7 83.4,51.4 83.4,51.3 83.4,51.2 83.5,51 83.5,50.9 83.5,50.8 
						83.5,50.8 83.5,50.7 83.5,50.6 83.6,50.4 83.6,50.2 84.1,48.6 85,45.4 86.8,39 90.3,26.2 97.5,0.5 98.8,0.9 91.7,26.5 
						88.1,39.4 86.3,45.8 85.4,49 85,50.6 84.9,50.8 84.9,50.9 84.9,51 84.9,51 84.9,51.1 84.9,51.1 84.9,51.2 84.9,51.2 84.9,51.3 
						84.8,51.4 84.9,51.6 84.9,51.8 					"/>
					<path class="st1" d="M97.6,0.9l-7,25.3l-3.5,12.6l-1.8,6.3l-0.9,3.2L84,49.9l-0.1,0.4l-0.1,0.2l-0.1,0.2l0,0.1l0,0.1l0,0.1
						l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0.9-0.1l0-0.2l0-0.1l0-0.1l0-0.1l0,0l0,0l0,0l0,0l0-0.1l0-0.2l0.1-0.2l0.1-0.4
						l0.4-1.6l0.9-3.2l1.8-6.3l3.5-12.6l7-25.3L97.6,0.9z M97.3,0.1l1.8,0.5l-7.3,26l-3.6,13l-1.8,6.5l-0.9,3.3L85.1,51l0,0l0,0
						l0,0.1l0,0.1l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0.1,0.4l-1.9,0.3l-0.1-0.4l0-0.2l0-0.3l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1
						l0-0.1l0-0.1l0-0.1l0.5-1.6l0.9-3.3l1.8-6.5l3.6-13L97.3,0.1z"/>
				</g>
				<g style="clip-path:url(#SVGID_00000004536333179883602630000001186383551433412506_);">
					<path d="M85.4,52.1l0.1,0.4l0.1,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0.4l0,0
						c0.1-0.1-0.4,1.1-0.2,0.6l0,0l0,0l-0.1,0.1L85,59.7L84,61l-0.3,0.3l-0.1,0.1l-0.1,0.1l-0.1,0.1l-0.1,0.1l0,0l0,0l0,0l0,0l0,0
						l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0
						l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0l0,0c0,0,0,0,0,0l0,0l0.1,0l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1
						l0.1-0.1l0.1-0.1l0,0l0,0l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0,0l0,0l0-0.1l0.1-0.2l0-0.1l0,0l0,0l0,0l0.1-0.3l0.1-0.3l0-0.1
						l0-0.1l0-0.2l0-0.1l0,0l0,0l0-0.2l0-0.2l0,0l0,0l0-0.1l0-0.2l0-0.1l0,0l0,0l0-0.4l0-0.4l0-0.1l0-0.1l0-0.2l0-0.2l0-0.2l0-0.2
						l0,0l0,0l0-0.1l-0.1-0.4l0-0.2l0-0.2l0-0.2l0-0.2l-0.1-0.8l-0.1-0.4l-0.1-0.4l0-0.2l0-0.1l0-0.1l0-0.2l0,0l0,0l0-0.1L84.5,53
						l-0.1-0.1l0-0.1l0,0l0,0l0,0l0-0.1c1.4-0.4,0.8-0.2,1.1-0.3l0,0l0,0l0,0l-1.1,0.2l-17.4,2.6l-0.1-0.8l-0.1-0.7l0-0.5l0-0.5
						l0-0.6l0-0.7l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0.1-0.5l0.1-0.5l0.1-0.5l0.1-0.5L67,47l0.1-0.5l0.1-0.5l0.5-1.7l8.5,2.4l4.2,1.2
						l2.1,0.6l0.5,0.1l0.3,0.1l0.1,0l0,0l0,0c0,0,0,0,0,0l0,0l0.1,0.1l1.3,1.1l0.4,0.4l0.2,0.2l0.1,0.1l0,0.1l0,0l0,0l0.2,0.2
						l0.1,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.1l0.1,0.1l0.1,0.2l0,0.1l0,0.1l0,0.1l0.1,0.2l0.1,0.2l0,0.1l0,0.1l0.1,0.2l0,0.1l0,0.1
						l0,0.2l0.1,0.5l0.1,0.4l0.1,0.8l0,0.2l0,0.2l0,0.2l0,0.2l0.1,0.5l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.2l0,0.2l0,0.1l0,0.1l0,0.5
						l0,0.5l0,0.1l0,0.1l0,0.1l0,0.2l0,0.1l0,0.1l0,0.1l0,0.2l0,0.2l0,0.1l0,0.1l0,0.1l-0.1,0.2l0,0.1l0,0.1L87,61.1l-0.2,0.5l0,0.1
						l0,0.1l-0.1,0.1L86.6,62l-0.1,0.1l0,0.1l0,0.1l-0.1,0.2l-0.1,0.2l-0.1,0.2L85.9,63l0,0.1l0,0l-0.1,0.1l-0.2,0.2l-0.1,0.1
						l-0.1,0.1l-0.2,0.2l-0.1,0.1l0,0l-0.1,0l-0.3,0.2l-0.1,0.1l0,0l0,0l0,0l-0.2,0.1c0,0,0,0,0,0l0,0l0,0l-0.1,0l-0.1,0l-0.1,0l0,0
						l0,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.1,0l-0.2-0.1l-0.2-0.1l-0.1,0
						l-0.1,0l-0.1,0l-0.1,0l-0.1-0.1L82,64.1l-0.1-0.1L81.9,64l-0.1-0.1l-0.1-0.1l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0l0,0l-0.1-0.1l0,0
						l0,0l0,0l-0.1-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.2l0,0l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0,0l0,0l0-0.2l0-0.2l0,0
						l0,0l0-0.1l0-0.1l0-0.1l0-0.1l0-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.1l0.1-0.2l0.1-0.2l0.3-0.3l1-1.3l0.1-0.2l0.1-0.1
						l0,0l0,0c0.2-0.5-0.3,0.7-0.2,0.6l0,0l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4l0-0.4
						l-0.1-0.4L85.4,52.1z"/>
				</g>
			</g>
		</g>
	</g>
</g>
</svg>
`,Mt=[`Transfiguración es un proyecto transmedia compuesto por un video experimental y una experiencia web.`,`La obra explora una identidad que se construye y transforma en relación con el mundo virtual.`,`El video presenta esta transformación desde la experiencia de una protagonista, mientras que la web invita a cada visitante a experimentarla desde su propia imagen, dando paso finalmente a una construcción colectiva: un archivo de deseos y posibilidades que nos invita a imaginar otras formas de existencia.`],Nt=class{constructor(e,t,n){this.root=e,this.closeButton=e.querySelector(`#aboutClose`),this.logoContainer=e.querySelector(`#aboutLogo`),this.copy=e.querySelector(`#aboutCopy`),this.copy.replaceChildren(...Mt.map(e=>{let t=document.createElement(`p`);return t.textContent=e,t})),this.logoContainer.innerHTML=jt,this.focusReturn=null,this.onRequestClose=n,this.onKeyDown=e=>{if(e.key===`Escape`&&!this.root.hidden&&(e.preventDefault(),this.onRequestClose()),e.key===`Tab`&&!this.root.hidden){let t=this.root.querySelector(`#aboutVideo`);e.shiftKey&&document.activeElement===this.closeButton?(e.preventDefault(),t.focus()):!e.shiftKey&&document.activeElement===t&&(e.preventDefault(),this.closeButton.focus())}},this.closeButton.addEventListener(`click`,this.onRequestClose),window.addEventListener(`keydown`,this.onKeyDown)}open(e){this.focusReturn=e,this.root.hidden=!1,this.closeButton.focus()}close(){this.root.hidden=!0,this.focusReturn?.focus(),this.focusReturn=null}dispose(){this.closeButton.removeEventListener(`click`,this.onRequestClose),window.removeEventListener(`keydown`,this.onKeyDown)}},Pt=6700;function Ft(e){return Math.min(Pt,Math.max(0,e))}function It(e,t,n,r,i){let a=r/Math.max(1,r-t.z),o=(-n/2+100)/a-t.center-t.size/2,s=(n/2-100)/a-t.center+t.size/2,c=Math.max(-i,o),l=Math.min(i,s);return Math.min(Math.max(e,c),l<c?c:l)}var Lt=[`HaasLight`,`HaasLight`,`HaasRoman`,`HaasRoman`,`HaasMedium`],Rt=document.createElement(`canvas`).getContext(`2d`);function zt(e,t,n,r){let i=e.trim().split(/\s+/),a=[],o=[],s=0;for(let e of i){let i=r.pick(Lt),c=r.range(.2,1.5);Rt.font=`${n}px ${i}`;let l=Rt.measureText(e).width*c,u=n*r.range(.07,.15);o.length&&s+l+u>t&&(a.push(o),o=[],s=0),o.push({value:e,font:i,scale:c,width:l,gap:u}),s+=l+u}o.length&&a.push(o);let c=document.createElement(`div`);c.className=`experimental-paragraph`,c.style.fontSize=`${n}px`;for(let e of a){let t=document.createElement(`div`);t.className=`experimental-line`,t.style.height=`${n*1.08}px`,e.forEach((r,i)=>{let a=document.createElement(`span`);a.className=`experimental-word`,a.style.width=`${r.width}px`,a.style.height=`${n*1.08}px`;let o=document.createElement(`span`);if(o.textContent=r.value,o.style.fontFamily=r.font,o.style.transform=`scaleX(${r.scale})`,a.append(o),t.append(a),i<e.length-1){let e=document.createElement(`span`);e.className=`experimental-space`,e.style.width=`${r.gap}px`,t.append(e)}}),c.append(t)}return c}var Bt=[[-410,-290,-250],[505,-210,-690],[-500,275,-1130],[490,280,-1670],[-100,-80,-2410],[490,-270,-3080],[-550,200,-3830],[240,230,-4560],[-150,-150,-6300]],Vt=class{constructor(e,t,n){this.root=e,this.viewport=e.querySelector(`#archiveViewport`),this.random=t,this.entries=n,this.mobile=!1,this.mobileList=e.querySelector(`#mobileReplies`),this.screen=e.querySelector(`#archiveScreen`),this.world=e.querySelector(`#archiveWorld`),this.counter=e.querySelector(`#archiveCounter`),this.coordinates=e.querySelector(`#archiveCoordinates`),this.panels=[],this.targetZ=0,this.cameraZ=0,this.targetX=0,this.targetY=0,this.panX=0,this.panY=0,this.last=0,this.raf=0,this.drag=null,this.active=!1,this.disposed=!1,this.onWheel=this.onWheel.bind(this),this.onPointerDown=this.onPointerDown.bind(this),this.onPointerMove=this.onPointerMove.bind(this),this.onPointerUp=this.onPointerUp.bind(this),this.onKeyDown=this.onKeyDown.bind(this),this.resize=this.resize.bind(this),this.tick=this.tick.bind(this)}async mount(){if(await Promise.all([`HaasLight`,`HaasRoman`,`HaasMedium`].map(e=>document.fonts.load(`64px ${e}`))),!this.disposed){if(this.mobile=matchMedia(`(max-width: 700px)`).matches,this.mobile){this.viewport.hidden=!0,this.mobileList.hidden=!1,this.mobileList.replaceChildren(...this.entries.map((e,t)=>{let n=document.createElement(`div`);return n.className=`mobile-reply`,n.style.fontSize=this.random.chance(.5)?`17px`:`23px`,n.style.marginLeft=`${this.random.range(3,24)}%`,n.style.width=`${this.random.range(70,96)}%`,n.style.marginTop=t?`${this.random.range(-12,28)}px`:`0`,n.textContent=e.text,n})),this.root.querySelector(`.archive-hud`).hidden=!0;return}this.viewport.hidden=!1,this.mobileList.hidden=!0,this.root.querySelector(`.archive-hud`).hidden=!1,this.world.replaceChildren(),this.panels=this.entries.map((e,t)=>{let[n,r,i]=Bt[t]??[this.random.range(-500,500),this.random.range(-300,300),-300-t*560],a=this.random.range(640,990),o=this.random.range(43,68),s=document.createElement(`div`);return s.className=`archive-panel`,s.style.width=`${a}px`,s.append(zt(e.text,a-8,o,this.random)),this.world.append(s),{element:s,x:n+this.random.range(-130,130),y:r+this.random.range(-85,85),z:i+this.random.range(-65,65),width:a,height:s.offsetHeight}}),this.viewport.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.viewport.addEventListener(`pointerdown`,this.onPointerDown),this.viewport.addEventListener(`pointermove`,this.onPointerMove),this.viewport.addEventListener(`pointerup`,this.onPointerUp),this.viewport.addEventListener(`pointercancel`,this.onPointerUp),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`resize`,this.resize),this.resize(),this.update(),this.resume()}}resize(){let e=Math.min(window.innerWidth/1920,window.innerHeight/1080);this.screen.style.transform=`translate(-50%, -50%) scale(${e})`}onWheel(e){if(!this.active)return;e.preventDefault();let t=e.deltaMode===1?28:e.deltaMode===2?700:1;this.targetZ=Ft(this.targetZ+e.deltaY*t*2.1)}onKeyDown(e){this.active&&![`INPUT`,`TEXTAREA`].includes(document.activeElement?.tagName)&&[`ArrowDown`,`PageDown`,` `,`ArrowUp`,`PageUp`,`Home`,`End`].includes(e.key)&&(e.preventDefault(),this.targetZ=e.key===`Home`?0:e.key===`End`?Pt:Ft(this.targetZ+([`ArrowUp`,`PageUp`].includes(e.key)?-620:620)))}onPointerDown(e){!this.active||e.pointerType===`mouse`&&e.button!==0||(this.drag={id:e.pointerId,x:e.clientX,y:e.clientY},this.viewport.setPointerCapture(e.pointerId),this.viewport.classList.add(`dragging`))}onPointerMove(e){if(!this.active||!this.drag||e.pointerId!==this.drag.id)return;let t=Math.min(window.innerWidth/1920,window.innerHeight/1080);this.targetX+=(e.clientX-this.drag.x)/t,this.targetY+=(e.clientY-this.drag.y)/t,this.drag.x=e.clientX,this.drag.y=e.clientY,this.limitPan()}onPointerUp(e){this.drag&&e.pointerId===this.drag.id&&(this.drag=null,this.viewport.classList.remove(`dragging`),this.viewport.hasPointerCapture(e.pointerId)&&this.viewport.releasePointerCapture(e.pointerId))}limitPan(){if(!this.panels.length)return;let e=Math.min(this.panels.length-1,Math.floor(this.cameraZ/Pt*this.panels.length)),t=this.panels[e],n=Math.min(800,t.z+this.cameraZ);this.targetX=It(this.targetX,{center:t.x,size:t.width,z:n},1920,1100,650),this.targetY=It(this.targetY,{center:t.y,size:t.height,z:n},1080,1100,380)}update(){this.world.style.transform=`translate3d(${this.panX}px, ${this.panY}px, 0)`;for(let e of this.panels){let t=e.z+this.cameraZ;e.element.style.transform=`translate3d(${e.x}px, ${e.y}px, ${t}px) translate(-50%, -50%)`,e.element.style.visibility=`visible`,e.element.style.opacity=`1`}let e=Math.min(this.panels.length,Math.floor(this.cameraZ/Pt*this.panels.length)+1);this.counter.textContent=`${e}/${this.panels.length}`,this.coordinates.textContent=`X ${Math.round(this.panX)} / ±650   Y ${Math.round(this.panY)} / ±380   Z ${Math.round(this.cameraZ)}`}tick(e){if(!this.active||this.disposed)return;let t=Math.min(64,e-(this.last||e));this.last=e,this.cameraZ+=(this.targetZ-this.cameraZ)*(1-Math.exp(-t*.009)),this.limitPan(),this.panX+=(this.targetX-this.panX)*(1-Math.exp(-t*.024)),this.panY+=(this.targetY-this.panY)*(1-Math.exp(-t*.024)),this.update(),this.raf=requestAnimationFrame(this.tick)}pause(){this.active=!1,cancelAnimationFrame(this.raf),this.raf=0,this.last=0,this.drag=null,this.viewport.classList.remove(`dragging`)}resume(){this.disposed||this.active||(this.active=!0,this.raf=requestAnimationFrame(this.tick))}dispose(){this.pause(),this.disposed=!0,this.viewport.removeEventListener(`wheel`,this.onWheel),this.viewport.removeEventListener(`pointerdown`,this.onPointerDown),this.viewport.removeEventListener(`pointermove`,this.onPointerMove),this.viewport.removeEventListener(`pointerup`,this.onPointerUp),this.viewport.removeEventListener(`pointercancel`,this.onPointerUp),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`resize`,this.resize),this.world.replaceChildren()}},Ht=64,B=(e,t,n)=>Math.min(n,Math.max(t,e));function Ut(e){let t=0,n=0,r=null,i=()=>({width:Math.min(280,window.innerWidth-16),height:Math.min(window.innerWidth<=700?150:210,window.innerHeight-16)});function a(r,i){t=r,n=i,e.style.setProperty(`--drag-x`,`${t}px`),e.style.setProperty(`--drag-y`,`${n}px`)}function o(e){return{minX:Ht-e.right+t,maxX:window.innerWidth-Ht-e.left+t,minY:Ht-e.bottom+n,maxY:window.innerHeight-Ht-e.top+n}}function s(){if(!e.getClientRects().length)return;if(e.style.width){let t=e.getBoundingClientRect(),n=Math.min(t.width,window.innerWidth-16),r=Math.min(t.height,window.innerHeight-16);c(B(t.left,8,window.innerWidth-8-n),B(t.top,8,window.innerHeight-8-r),n,r);return}let r=o(e.getBoundingClientRect());a(B(t,r.minX,r.maxX),B(n,r.minY,r.maxY))}function c(t,n,r,o){e.style.minHeight=`${i().height}px`,e.style.width=`${r}px`,e.style.height=`${o}px`,a(t-(window.innerWidth-r)/2,n-parseFloat(getComputedStyle(e).top))}e.addEventListener(`pointerdown`,i=>{if(r||i.pointerType===`mouse`&&i.button!==0)return;let a=i.target.closest(`.question-handle`);if(a){let t=[...a.classList].find(e=>e!==`question-handle`);if(e.style.width)s();else{let t=e.getBoundingClientRect();c(B(t.left,8,window.innerWidth-8-t.width),B(t.top,8,window.innerHeight-8-t.height),t.width,t.height)}r={type:`resize`,id:i.pointerId,startX:i.clientX,startY:i.clientY,rect:e.getBoundingClientRect(),horizontal:t.endsWith(`left`)?`left`:`right`,vertical:t.startsWith(`top`)?`top`:t.startsWith(`bottom`)?`bottom`:null}}else{if(i.target.closest(`textarea, button`))return;r={type:`move`,id:i.pointerId,startX:i.clientX,startY:i.clientY,x:t,y:n}}e.setPointerCapture(i.pointerId),i.preventDefault()}),e.addEventListener(`pointermove`,t=>{if(t.pointerId!==r?.id)return;if(r.type===`resize`){let{rect:e,horizontal:n,vertical:a}=r,o=i(),{left:s,right:l,top:u,bottom:d}=e;n===`left`?s=B(e.left+t.clientX-r.startX,8,e.right-o.width):l=B(e.right+t.clientX-r.startX,e.left+o.width,window.innerWidth-8),a===`top`?u=B(e.top+t.clientY-r.startY,8,e.bottom-o.height):a===`bottom`&&(d=B(e.bottom+t.clientY-r.startY,e.top+o.height,window.innerHeight-8)),c(s,u,l-s,d-u),t.preventDefault();return}let n=o(e.getBoundingClientRect());a(B(r.x+t.clientX-r.startX,n.minX,n.maxX),B(r.y+t.clientY-r.startY,n.minY,n.maxY)),t.preventDefault()});let l=t=>{t.pointerId===r?.id&&(r=null,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId))};return e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),window.addEventListener(`resize`,s),{reset(){r=null,e.style.removeProperty(`width`),e.style.removeProperty(`height`),e.style.removeProperty(`min-height`),a(0,0)}}}var Wt=class{constructor(e,t=Math.random){this.element=e,this.random=t,this.timer=0,this.order=[],this.index=0,this.last=null}shuffle(){let e=[...n];for(let t=e.length-1;t>0;t--){let n=Math.floor(this.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}e[0]===this.last&&([e[0],e[1]]=[e[1],e[0]]),this.order=e,this.index=0}next(){this.index===this.order.length&&this.shuffle(),this.last=this.order[this.index++],this.element.textContent=this.last,this.timer=window.setTimeout(()=>this.next(),1e3+this.random()*2e3)}start(){this.stop(),this.order=[],this.index=0,this.last=null,this.next()}stop(){window.clearTimeout(this.timer),this.timer=0}},Gt=`/transfiguracion/supermesh/assets/Transfiguraci%C3%B3n_video-aiz1ouVC.webm`,Kt=88.44;function qt(e){return Number.isFinite(e)&&e>0?e:Kt}function Jt(e,t){return Math.min(1,Math.max(0,(Number.isFinite(e)?e:0)/qt(t)))}var Yt=class{constructor(e,t){this.root=e,this.video=e.querySelector(`#artVideo`),this.video.src=Gt,this.playButton=e.querySelector(`#videoPlay`),this.timeline=e.querySelector(`#videoTimeline`),this.progress=e.querySelector(`#videoProgress`),this.volumeScale=e.querySelector(`#videoVolumeScale`),this.volumeFill=e.querySelector(`#videoVolumeFill`),this.volumeThumb=e.querySelector(`#videoVolumeThumb`),this.volumeValue=e.querySelector(`#videoVolumeValue`),this.onMediaChange=()=>this.update(),this.onPlay=()=>{this.update(),this.startProgressLoop()},this.onPause=()=>{this.stopProgressLoop(),this.update()},this.mediaEvents=[`timeupdate`,`seeking`,`seeked`,`loadedmetadata`,`durationchange`],e.querySelector(`#videoClose`).addEventListener(`click`,t),this.playButton.addEventListener(`click`,()=>this.toggle()),this.video.addEventListener(`click`,()=>this.toggle()),this.timeline.addEventListener(`pointerdown`,e=>{let t=this.timeline.getBoundingClientRect();this.seek((e.clientX-t.left)/t.width)}),this.timeline.addEventListener(`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key))return;e.preventDefault();let t=Jt(this.video.currentTime,this.video.duration);this.seek(e.key===`Home`?0:e.key===`End`?1:t+(e.key===`ArrowRight`?.025:-.025))}),this.video.addEventListener(`volumechange`,()=>this.updateVolume()),this.volumeScale.addEventListener(`pointerdown`,e=>{(e.pointerType!==`mouse`||e.button===0)&&(this.volumeScale.setPointerCapture(e.pointerId),this.setVolumeFromPointer(e),e.preventDefault())}),this.volumeScale.addEventListener(`pointermove`,e=>{this.volumeScale.hasPointerCapture(e.pointerId)&&this.setVolumeFromPointer(e)}),this.volumeScale.addEventListener(`pointerup`,e=>{this.volumeScale.hasPointerCapture(e.pointerId)&&this.volumeScale.releasePointerCapture(e.pointerId)}),this.volumeScale.addEventListener(`keydown`,e=>{if(![`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`,`Home`,`End`].includes(e.key))return;e.preventDefault();let t=this.video.muted?0:this.video.volume*8;this.setVolume(e.key===`Home`?0:e.key===`End`?8:t+([`ArrowUp`,`ArrowRight`].includes(e.key)?1:-1))}),this.updateVolume()}async open(){this.root.hidden=!1;for(let e of this.mediaEvents)this.video.addEventListener(e,this.onMediaChange);this.video.addEventListener(`play`,this.onPlay),this.video.addEventListener(`pause`,this.onPause),this.video.addEventListener(`ended`,this.onPause),this.video.ended&&(this.video.currentTime=0);try{await this.video.play()}catch{this.playButton.hidden=!1}this.update()}close(){this.video.pause(),this.stopProgressLoop();for(let e of this.mediaEvents)this.video.removeEventListener(e,this.onMediaChange);this.video.removeEventListener(`play`,this.onPlay),this.video.removeEventListener(`pause`,this.onPause),this.video.removeEventListener(`ended`,this.onPause),this.root.hidden=!0}async toggle(){if(this.video.paused)try{await this.video.play()}catch{this.playButton.hidden=!1}else this.video.pause();this.update()}seek(e){this.video.currentTime=Math.min(1,Math.max(0,e))*qt(this.video.duration),this.update()}setVolumeFromPointer(e){let t=this.volumeScale.getBoundingClientRect();this.setVolume(Math.round(Math.min(1,Math.max(0,(t.bottom-e.clientY)/t.height))*80)/10)}setVolume(e){let t=Math.min(8,Math.max(0,e));this.video.volume=t/8,this.video.muted=t===0,this.updateVolume()}updateVolume(){let e=this.video.muted?0:this.video.volume*8,t=Math.round(e*10)/10,n=String(t),r=`${e/8*100}%`;this.volumeFill.style.height=r,this.volumeThumb.style.bottom=r,this.volumeValue.style.bottom=r,this.volumeValue.textContent=n,this.volumeScale.setAttribute(`aria-valuenow`,n),this.volumeScale.setAttribute(`aria-valuetext`,`${n} de 8`)}update(){let e=this.video.ended?1:Jt(this.video.currentTime,this.video.duration);this.progress.style.width=`${e*100}%`,this.timeline.setAttribute(`aria-valuenow`,String(Math.round(e*100))),this.playButton.hidden=!this.video.paused,this.playButton.textContent=this.video.ended?`Reproducir de nuevo`:`Reproducir`}startProgressLoop(){this.stopProgressLoop();let e=()=>{this.update(),!this.video.paused&&!this.root.hidden&&(this.progressFrame=requestAnimationFrame(e))};this.progressFrame=requestAnimationFrame(e)}stopProgressLoop(){this.progressFrame!==void 0&&cancelAnimationFrame(this.progressFrame),this.progressFrame=void 0}},Xt=[{text:`Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit.`},{text:`Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam.`},{text:`Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Curabitur blandit tempus porttitor, maecenas faucibus mollis interdum et ullamcorper justo.`},{text:`Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet.`},{text:`Quisque porta lectus vitae metus tempor, sed facilisis magna tristique. Donec feugiat nunc sit amet libero auctor, et rutrum dui varius. Morbi ullamcorper.`},{text:`Nullam id dolor id nibh ultricies vehicula ut id elit. Cras mattis consectetur purus sit amet fermentum. Fusce dapibus tellus ac cursus commodo aliquam.`},{text:`Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae. Suspendisse potenti, sed aliquam nunc nec mauris placerat convallis.`},{text:`Proin faucibus arcu quis ante. In hac habitasse platea dictumst. Etiam imperdiet imperdiet orci, id sapien ut diam vulputate tincidunt in eget mauris.`},{text:`Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore.`}],Zt=class{constructor(){this.entries=Xt.map((e,t)=>({id:`example-${t}`,text:e.text})),this.submitted=new Set}add(e,t){let n=String(e).trim();if(!n||this.submitted.has(t))return null;let r={id:`reply-${t}`,text:n};return this.entries.unshift(r),this.submitted.add(t),r}getAll(){return this.entries.slice()}};function Qt(e,t,n){e.render(null,t,{invert:1,exposure:n})}var V=e=>document.querySelector(e),$t=V(`#output`),H=V(`#camera`),en=V(`#sceneShell`),tn=V(`#postShell`),nn=V(`#questionView`),rn=new Wt(V(`#questionHeading span`)),an=Ut(V(`#questionForm`)),on=V(`#archiveView`),sn=V(`#cameraControls`),cn=V(`#answer`),U=new At(V(`#cameraPanel`),V(`#cameraMessage`),V(`#cameraAction`),V(`#motionAction`),V(`#motionSkip`)),W=new tt,G=new s(H),ln=new URLSearchParams(window.location.search).get(`supermesh`)!==`off`,K=new bt(window),un=new kt,dn=new Zt,fn=Ee(),pn=new Nt(V(`#aboutLayer`),Oe(`${fn??`about`}:about`),Bn),mn=new Yt(V(`#videoView`),Hn),q=null,hn=null,J=null,gn,Y=null,X=null,_n=0,Z=0,Q=``,vn=[],$=null,yn=0,bn=``,xn=0,Sn=V(`#mainLogo`);Sn.innerHTML=`<img src="${e}" alt="" />`,new ResizeObserver(([e])=>{e.contentRect.height&&(V(`.global-nav`).style.height=`${e.contentRect.height*1.2}px`)}).observe(Sn);function Cn(){_n&&cancelAnimationFrame(_n),_n=0}function wn(){U.dismissMotion(),J?.stop(),J=null,hn=null,q?.releaseSupermesh()}function Tn(){X?.dispose(),X=null,on.hidden=!0}function En(){rn.stop(),Ne(),W.aboutOpen&&Bn(),Tn(),tn.hidden=!0,nn.hidden=!1,cn.value=``,V(`#confirmation`).textContent=``,V(`#sendButton`).disabled=!1,V(`#archiveButton`).removeAttribute(`aria-current`),tn.classList.remove(`is-archive`),V(`#capturedBackground`).style.backgroundImage=``,en.classList.remove(`has-capture`),bn=``}function Dn(e=`Para comenzar, permite el uso de tu cámara.`,t=`Permitir cámara`){sn.hidden=!0,W.current!==`camera_idle`&&W.transition(`camera_idle`),U.showRetry(e,t)}async function On(e){if(K.waiting){let t=await U.chooseMotion(null,K.waiting);if(e!==Z)return!1;t===void 0&&K.skip()}if(K.needsGesture){let t=await U.chooseMotion(()=>K.request(!0));if(e!==Z)return!1;t===void 0&&K.skip()}return K.available}async function kn(e=!1){let t=++Z;Cn(),wn(),En(),G.stop(),un.stop(),Y=null,$=null,sn.hidden=!0,W.current!==`camera_idle`&&W.transition(`camera_idle`),W.transition(`camera_permission`),U.showPending();try{q||=new $e($t);let n=ln&&yt(window);if(ln&&(J=n?new Et(window):new dt(H)),n&&e&&K.request(),await G.start(),t!==Z)return;if(n){let e=await On(t);if(t!==Z)return;e?J.start():J=null}gn=J?.revision,Q=De(fn),Y=new d(Oe(`${Q}:camera`)),vn=Dt(Oe(`${Q}:sequence`));let r=performance.now();un.start(r),J&&(hn=new Ke(r)),W.transition(`camera_running`),U.hide(),sn.hidden=!1,_n=requestAnimationFrame(Pn),n||J?.start()}catch(e){if(t!==Z||e?.code===`CANCELLED`)return;wn(),W.transition(`camera_error`);let n=e?.publicMessage||(String(e?.message??``).includes(`WebGL2`)?`Este navegador necesita WebGL2 para mostrar la experiencia.`:`No se pudo iniciar la cámara. Inténtalo de nuevo.`);U.showRetry(n,(e?.code,`Reintentar`))}}async function An(){let e=++Z;Cn(),wn(),G.stop(),un.stop(),mn.close(),En();try{let t=await navigator.permissions?.query({name:`camera`});if(e!==Z)return;if(t?.state===`granted`)return kn()}catch{}e===Z&&Dn()}function jn(e,t){let n=q.resize();Y.updateFrame(H.videoWidth,H.videoHeight,n.width,n.height);let r=Y.getCells(e,e.localTime),i=hn?J.sample(t):null;hn&&J.revision!==gn&&(gn=J.revision,hn=new Ke(t)),hn?.update(t,i??void 0),q.render(H,r,void 0,i?hn.drawPatches():null)}function Mn(){if(!H.videoWidth||!H.videoHeight)return!1;if(wn(),!Y.cells.length){let e=vn[0];jn({...e,localTime:0,progress:0})}Y.getCells(vn.at(-1),0);let e=q.resize();return $={width:H.videoWidth,height:H.videoHeight},Y.updateFrame($.width,$.height,e.width,e.height),Qt(q,Y.cells,r),G.stop(),W.transition(`camera_finalizing`),!0}function Nn(){if(!$)return;let e=q.resize();Y.updateFrame($.width,$.height,e.width,e.height),Qt(q,Y.cells,r)}function Pn(e){if([`camera_running`,`camera_finalizing`].includes(W.current)){if(!document.hidden){let t=Ot(un.getElapsed(e),vn);if(t.id===6){if(W.current===`camera_running`&&!Mn()){_n=requestAnimationFrame(Pn);return}Ln();return}t.id===4?W.current===`camera_running`?Mn():Nn():W.current===`camera_running`&&jn(t,e)}_n=requestAnimationFrame(Pn)}}function Fn(){tn.hidden||Fe(V(`#generativeLayers`),Q,window.innerWidth,window.innerHeight)}function In(){bn||=$t.toDataURL(`image/png`),V(`#capturedBackground`).style.backgroundImage=`url("${bn}")`,en.classList.add(`has-capture`)}function Ln(){Cn(),un.stop(),G.stop(),W.current===`camera_running`&&W.transition(`camera_finalizing`),W.current!==`question`&&W.transition(`question`),sn.hidden=!0,U.hide(),In(),Tn(),nn.hidden=!1,tn.hidden=!1,V(`#archiveButton`).removeAttribute(`aria-current`),tn.classList.remove(`is-archive`),Fn(),an.reset(),rn.start()}function Rn(){W.current===`archive`||W.current!==`question`||W.aboutOpen||(rn.stop(),W.transition(`archive`),nn.hidden=!0,on.hidden=!1,tn.classList.add(`is-archive`),V(`#archiveButton`).setAttribute(`aria-current`,`page`),X=new Vt(on,Oe(`${Q}:archive`),dn.getAll()),X.mount().catch(e=>console.error(`No se pudo preparar el Archivo`,e)))}function zn(){if(!W.openAbout())return;let e=document.activeElement;X?.pause(),en.classList.add(`is-obscured`),en.inert=!0,pn.open(e);let t=V(`.about-dialog`);Ie(V(`#aboutOrnament`),`${Q}:ornament`,t.clientWidth,t.clientHeight)}function Bn(){W.closeAbout()&&(en.inert=!1,en.classList.remove(`is-obscured`),pn.close(),X?.resume())}function Vn(){[`question`,`archive`].includes(W.current)&&(rn.stop(),Ne(),W.aboutOpen&&Bn(),Tn(),W.transition(`video`),tn.hidden=!0,mn.open())}function Hn(){W.current===`video`&&(mn.close(),W.transition(`question`),Ln())}function Un(){(W.current===`camera_running`||W.current===`camera_finalizing`)&&(W.current!==`camera_running`||Mn())&&Ln()}function Wn(){[`camera_running`,`camera_finalizing`].includes(W.current)&&$t.toBlob(e=>{if(!e)return;let t=new Date,n=`${t.getFullYear()}${String(t.getMonth()+1).padStart(2,`0`)}${String(t.getDate()).padStart(2,`0`)}-${String(t.getHours()).padStart(2,`0`)}${String(t.getMinutes()).padStart(2,`0`)}${String(t.getSeconds()).padStart(2,`0`)}`,r=document.createElement(`a`),i=URL.createObjectURL(e);r.href=i,r.download=`transfiguracion-capture-${n}.png`,r.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)},`image/png`)}function Gn(){let e=W.current===`camera_permission`&&J instanceof Et;(W.current===`camera_running`||e)&&(++Z,Cn(),wn(),un.stop(),G.stop(),W.transition(`camera_error`),sn.hidden=!0,U.showRetry(`La cámara dejó de estar disponible. Puedes intentarlo de nuevo.`))}V(`#cameraAction`).addEventListener(`click`,()=>kn(!0)),V(`#mainLogo`).addEventListener(`click`,An),V(`#backButton`).addEventListener(`click`,An),V(`#skipButton`).addEventListener(`click`,Un),V(`#saveButton`).addEventListener(`click`,Wn),V(`#exitButton`).addEventListener(`click`,Rn),V(`#aboutButton`).addEventListener(`click`,zn),V(`#archiveButton`).addEventListener(`click`,Rn),V(`#videoButton`).addEventListener(`click`,Vn),V(`#aboutVideo`).addEventListener(`click`,Vn),V(`#questionForm`).addEventListener(`submit`,e=>{e.preventDefault(),W.current===`question`&&(cn.value=cn.value.slice(0,333),dn.add(cn.value,++yn),Rn())}),G.onInterrupted=Gn,window.addEventListener(`resize`,()=>{clearTimeout(xn),xn=setTimeout(()=>{if(W.current===`camera_finalizing`?Nn():(W.current===`question`||W.current===`archive`)&&Fn(),W.current===`archive`&&X&&X.mobile!==matchMedia(`(max-width: 700px)`).matches&&(X.dispose(),X=new Vt(on,Oe(`${Q}:archive`),dn.getAll()),X.mount().catch(e=>console.error(`No se pudo adaptar el Archivo`,e))),W.aboutOpen){let e=V(`.about-dialog`);Ie(V(`#aboutOrnament`),`${Q}:ornament`,e.clientWidth,e.clientHeight)}},100)});function Kn(){rn.stop(),Ne(),++Z,Cn(),wn(),X?.dispose(),G.stop(),mn.close(),q?.dispose(),q=null}window.addEventListener(`pagehide`,Kn),window.addEventListener(`pageshow`,e=>{e.persisted&&An()}),Dn();