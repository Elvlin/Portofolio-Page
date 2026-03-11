var Z={userName:"Elvlin",tagline:"Placeholder demonstrations of my software, presented to reflect product direction and UI concepts.",githubUser:"Elvlin",githubHighlights:[{name:"Elvlin-OS-Portfolio",description:"Interactive Windows XP style portfolio shell with mobile Android fallback."},{name:"AudiobookCreator",description:"Audiobook narration workflow with model presets, subtitle export, and demo playback."},{name:"CopyTrader",description:"Source-inspired Solana copy trading dashboard and simulation UI."},{name:"DeskCS-Hub-Lite",description:"Customer support simulation with staged message flow and auto-reply control."},{name:"Castle-Deck-Defense",description:"Strategy game prototype focused on deck synergies and lane defense."},{name:"Portfolio-Mobile-Shell",description:"Android-style launcher and mobile app screens for the portfolio experience."}],links:{githubUrl:"https://github.com/Elvlin?tab=repositories",shopUrl:"https://shoppy.gg/@cloirecorm",email:"hello@elvlin.dev",socials:{discord:"elvlin#0001",telegram:"https://t.me/elvlin",x:"https://x.com/elvlin"}},games:[{id:"castle-deck-defense",name:"Castle Deck Defense",category:"Strategy",genre:"Strategy",tags:["Web","Tower Defense","Deck Building"],description:"Defend your castle by combining card synergies and lane tactics.",repoUrl:"",demoUrl:"/castle_deck_defense/",downloadUrl:"",icon:"icon/Castle%20Deck%20Defense.png",status:"development"}],storeItems:[{id:"shoppy-audiobook-creator",title:"Audiobook Creator",price:"$30.00",pitch:"Audiobook narration software demo with model-based voice generation and subtitle export workflow.",link:"https://shoppy.gg/@cloirecorm"},{id:"shoppy-customer-service",title:"Customer Service",price:"$10.00",pitch:"Customer support simulation focused on inbox handling, reply flow, and portfolio presentation.",link:"https://shoppy.gg/@cloirecorm"}],audiobookDemo:{appName:"Audiobook Creator",releaseId:"AudiobookCreator_no_audiox",dataRoot:"assets/demo/audiobook/release",storageKey:"os.audiobook.release.v1",artifacts:{inputText:"assets/demo/audiobook/test.txt",outputAudio:"assets/demo/audiobook/test.wav",outputSubtitle:"assets/demo/audiobook/test.ass"},timings:{importMs:700,prepareMs:1e3,splitMs:800,validateMs:900,generateMs:4200,finalizeMs:1e3},modelExamples:{chatterbox_onnx:{label:"Chatterbox ONNX",inputText:"assets/demo/audiobook/examples/chatterbox/Test.txt",outputAudio:"assets/demo/audiobook/examples/chatterbox/Test.wav",outputSubtitle:"assets/demo/audiobook/examples/chatterbox/Test.ass"},kitten_tts:{label:"Kitty",inputText:"assets/demo/audiobook/examples/kitten/Test.txt",outputAudio:"assets/demo/audiobook/examples/kitten/Test.wav",outputSubtitle:"assets/demo/audiobook/examples/kitten/Test.ass"},qwen3_tts:{label:"Qwen3 TTS",inputText:"assets/demo/audiobook/examples/qwen3/Test.txt",outputAudio:"assets/demo/audiobook/examples/qwen3/Test.wav",outputSubtitle:"assets/demo/audiobook/examples/qwen3/Test.ass"}}},copyTraderDemo:{appName:"Solana CopyTrader PRO",exeName:"Solana Copy Trader.exe",baseline:"copytrader_simulated_web",sourceReference:"D:\\\\AI\\\\AppProject\\\\CopyTrader",sourceUiPath:"D:\\\\AI\\\\AppProject\\\\CopyTrader\\\\src\\\\renderer\\\\src\\\\App.tsx",seedKey:"os.copytrader.seed",sessionSeedKey:"os.copytrader.seed",defaultTab:"monitor",defaults:{sandboxEnabled:!0,scanning:!1,logsViewMode:"all",logsPage:1,monitorBucket:"new",targetsView:"active",tradeListView:"active",scanIntervalMs:2400,maxMonitorRows:18,maxTradeRows:32,maxLogRows:60,initialDiscoveries:5},botWallets:[{name:"Primary Bot Wallet",address:"9h2Vf3Li4TZYY5G8o84q3vJfX4kmPqWVi8Qy8AKuT7Ji"},{name:"Scalp Runner",address:"6kCPMvh2P2eyvYx3R6AQh2F6zrFfpPz7E8sEMNyQ8FDo"}],tokenUniverse:[{symbol:"SOL",mint:"So11111111111111111111111111111111111111112"},{symbol:"USDC",mint:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},{symbol:"BONK",mint:"DezXAZ8z7PnrnRJjz3wXBoRgixCa6Qf7S28Tg1VYJz8k"},{symbol:"JUP",mint:"JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"},{symbol:"WIF",mint:"EKpQGSJtjMFqKZKQanSqYXRcFhP5ssJf7x2hF6g9Qiz6"},{symbol:"PYTH",mint:"HZ1JovNiVvGrGNiiYvWAvK6o8B7kM7N8wQn2G4TRxf2Q"}],simulationRanges:{scoreMin:52,scoreMax:97,avgNetMin:-1.8,avgNetMax:3.4,tradeSizeMin:.08,tradeSizeMax:1.7,closeChancePerTick:.58,pnlMin:-.32,pnlMax:.51},simulation:{discoveryIntervalMs:2400,tradeOpenIntervalMs:4200,tradeCloseIntervalMs:6200,rpcLatencyRange:[45,210],botWalletCount:2,discoveredWalletCount:8,openPositionCount:4,closedTradeCount:12},labels:{mode:"Smart Money Leaderboard",source:"DexScreener",providerLive:"jupiter",providerSandbox:"sandbox",simulationBadge:"Simulation only - no real trading"}},assets:{wallpapers:["assets/wallpaper/xp-bliss.jpg","assets/wallpaper/default.svg"],sounds:{boot:"assets/sounds/boot.wav",open:"assets/sounds/open.wav",close:"assets/sounds/close.wav",notify:"assets/sounds/notify.wav",error:"assets/sounds/error.wav"}},pingEndpoint:"assets/ping.txt",pingIntervalMs:2e4,githubCacheMs:216e5};var Ee="assets/icons/fluent",he="icon",Q={desktop:{portfolio:`${he}/portfolio.png`,audiobook:`${he}/audiobook_creator.png`,copyTrader:`${he}/Solana%20Copy%20Trader.png`,customerService:`${he}/customer_service.png`,game:`${he}/games.png`,github:`${he}/github.png`,shop:`${he}/shop.png`,contact:`${he}/contact.png`,settings:`${he}/settings.png`},tray:{volume:`${Ee}/speaker-2.svg`,muted:`${Ee}/speaker-off.svg`,ping:`${Ee}/pulse.svg`},window:{minimize:`${Ee}/subtract.svg`,close:`${Ee}/dismiss.svg`,maximize:`${Ee}/maximize.svg`,restore:`${Ee}/restore.svg`},brand:{start:`${he}/start_elvlin.png`}};var ve={muted:"os.muted",volume:"os.volume",wallpaper:"os.wallpaper",windowPositions:"os.windowPositions",bootSeen:"os.bootSeen.v2"};function nt(e,t){try{let a=localStorage.getItem(e);return a?JSON.parse(a):t}catch{return t}}function it(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function Vt(e,t){try{let a=localStorage.getItem(e);if(a===null)return t;let n=Number(a);return Number.isFinite(n)?n:t}catch{return t}}function Ut(e,t){try{localStorage.setItem(e,String(t))}catch{}}function st(e,t){try{let a=localStorage.getItem(e);return a===null?t:a==="true"}catch{return t}}function rt(e,t){try{localStorage.setItem(e,t?"true":"false")}catch{}}var Ce={getMuted(e=!1){return st(ve.muted,e)},setMuted(e){rt(ve.muted,!!e)},getVolume(e=.7){let t=Vt(ve.volume,e);return Math.min(1,Math.max(0,t))},setVolume(e){let t=Math.min(1,Math.max(0,Number(e)));Ut(ve.volume,t)},getWallpaper(e=""){return nt(ve.wallpaper,e)||e},setWallpaper(e){it(ve.wallpaper,e||"")},getWindowPositions(){return nt(ve.windowPositions,{})},setWindowPositions(e){it(ve.windowPositions,e||{})},getBootSeen(e=!1){return st(ve.bootSeen,e)},setBootSeen(e){rt(ve.bootSeen,!!e)}};var Gt={boot:{freq:320,dur:.26,type:"triangle",glide:520},open:{freq:640,dur:.08,type:"triangle",glide:720},close:{freq:280,dur:.09,type:"sine",glide:220},notify:{freq:880,dur:.12,type:"square",glide:980},error:{freq:180,dur:.2,type:"sawtooth",glide:140}};function lt({config:e,storage:t}){let a=t.getMuted(!1),n=t.getVolume(.7),r=null,i=null,c=!1,l=new Map;function h(){if(!r){let T=window.AudioContext||window.webkitAudioContext;if(!T)return null;r=new T,i=r.createGain(),i.connect(r.destination),m()}return r}function m(){i&&(i.gain.value=a?0:n)}async function u(){let T=h();if(T)try{T.state==="suspended"&&await T.resume(),c=!0}catch{c=!1}}async function s(){let T=e.assets?.sounds||{},_=Object.entries(T);if(!_.length)return;let B=h();B&&await Promise.all(_.map(async([W,O])=>{try{let I=await fetch(O,{cache:"force-cache"});if(!I.ok)return;let Y=await I.arrayBuffer(),w=await B.decodeAudioData(Y);l.set(W,w)}catch{}}))}function k(T){if(!r||!i)return!1;let _=l.get(T);if(!_)return!1;let B=r.createBufferSource();B.buffer=_;let W=r.createGain();return W.gain.value=.9,B.connect(W),W.connect(i),B.start(),!0}function R(T){let _=Gt[T];if(!_||!r||!i)return;let B=r.createOscillator(),W=r.createGain(),O=r.currentTime;B.type=_.type,B.frequency.setValueAtTime(_.freq,O),_.glide&&B.frequency.linearRampToValueAtTime(_.glide,O+_.dur),W.gain.setValueAtTime(1e-4,O),W.gain.exponentialRampToValueAtTime(.25,O+.01),W.gain.exponentialRampToValueAtTime(1e-4,O+_.dur),B.connect(W),W.connect(i),B.start(O),B.stop(O+_.dur+.02)}async function C(T){if(a)return;let _=h();if(!_||!c&&_.state==="suspended")return;k(T)||R(T)}function L(T){a=!!T,t.setMuted(a),m()}function o(){return L(!a),a}function H(T){n=Math.min(1,Math.max(0,Number(T))),t.setVolume(n),m()}function K(){return a}function E(){return n}return window.addEventListener("pointerdown",u,{once:!0}),window.addEventListener("keydown",u,{once:!0}),s(),{play:C,setMuted:L,toggleMuted:o,getMuted:K,setVolume:H,getVolume:E,unlockAudio:u}}var _e=[{at:1,text:"Starting Elvlin OS services..."},{at:8,text:"Checking hardware profile..."},{at:16,text:"Loading system registry..."},{at:24,text:"Mounting local storage volumes..."},{at:32,text:"Initializing audio devices..."},{at:40,text:"Loading user profile..."},{at:48,text:"Applying security policies..."},{at:56,text:"Restoring desktop preferences..."},{at:64,text:"Detecting network interfaces..."},{at:72,text:"Preparing application services..."},{at:80,text:"Launching explorer shell..."},{at:88,text:"Finalizing startup tasks..."},{at:96,text:"Starting Elvlin OS desktop..."},{at:100,text:"Startup complete."}];function Kt(e){return new Promise(t=>window.setTimeout(t,e))}function dt(){return new Promise(e=>window.requestAnimationFrame(()=>e()))}async function ct({overlayEl:e,progressEl:t,statusEl:a,audio:n,storage:r}){let i=document.getElementById("boot-percent"),c=!1,l=()=>{c||(c=!0,r.setBootSeen(!0),e.classList.add("is-hidden"),window.setTimeout(()=>{e.hidden=!0},220))};try{n.play("boot")}catch{}a.textContent=_e[0].text,t.style.width="1%",i&&(i.textContent="1% complete"),await dt();for(let h=1;h<=100&&!c;h+=1){for(let u=_e.length-1;u>=0;u-=1)if(h>=_e[u].at){a.textContent=_e[u].text;break}t.style.width=`${h}%`,i&&(i.textContent=`${h}% complete`),await dt();let m=34;h<12?m=42:h<32?m=36:h<68?m=30:h<90?m=24:m=18,await Kt(m)}l()}var Qt=["n","e","s","w","ne","nw","se","sw"];function ee(e,t,a){return Math.min(a,Math.max(t,e))}function Yt(e){return!!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable))}function Jt(e){return!!(e instanceof HTMLElement&&(e.classList.contains("window-shell-host")||e.classList.contains("xp-folder-shell")||e.classList.contains("ie-shell")||e.classList.contains("ct-shell")||e.classList.contains("abrel-root")))}function pt({windowLayer:e,taskbarAppsEl:t,toastRegion:a,icons:n,config:r,storage:i,audio:c}){let l=new Map,h=new Map,m=1,u=50,s=null,k=i.getWindowPositions();function R(b,y="info"){let D=document.createElement("div");D.className=`toast ${y==="error"?"error":""}`.trim(),D.textContent=b,a.append(D),window.setTimeout(()=>D.remove(),2600)}function C(){let b=document.getElementById("taskbar"),y=b?b.offsetHeight:50;return Math.max(240,window.innerHeight-y)}function L(b){!b||b.state!=="normal"||(k={...k,[b.appId]:{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.w),h:Math.round(b.h)}},i.setWindowPositions(k))}function o(b){b.el.style.left=`${b.x}px`,b.el.style.top=`${b.y}px`,b.el.style.width=`${b.w}px`,b.el.style.height=`${b.h}px`}function H(){h.forEach(b=>{b.taskbarBtn&&b.taskbarBtn.classList.toggle("is-active",b.id===s&&b.state!=="minimized")})}function K(){let b=null;return h.forEach(y=>{y.state==="closed"||y.state==="minimized"||(!b||y.z>b.z)&&(b=y)}),b}function E(b){let y=h.get(b);if(!(!y||y.state==="closed")){if(y.state==="minimized"){_(b);return}u+=1,y.z=u,y.el.style.zIndex=String(y.z),s=b,h.forEach(D=>{D.el.classList.toggle("is-focused",D.id===b)}),H()}}function T(b){let y=h.get(b);if(!(!y||y.state==="closed"||y.state==="minimized")){if(y.state==="normal"&&L(y),y.state="minimized",y.el.classList.add("is-minimized"),s===b){s=null;let D=K();D&&E(D.id)}H()}}function _(b){let y=h.get(b);!y||y.state==="closed"||y.state!=="minimized"||(y.state="normal",y.el.classList.remove("is-minimized"),E(b))}function B(b){let y=h.get(b);if(!y||y.state==="closed"||!y.canMaximize)return;if(!y.isMaximized)y.prevRect={x:y.x,y:y.y,w:y.w,h:y.h},y.x=0,y.y=0,y.w=window.innerWidth,y.h=C(),y.isMaximized=!0,y.state="maximized",y.el.classList.add("is-maximized");else{let X=y.prevRect||{x:50,y:50,w:Math.max(y.minWidth,Math.round(window.innerWidth*.55)),h:Math.max(y.minHeight,Math.round(C()*.55))};y.x=ee(X.x,0,Math.max(0,window.innerWidth-y.minWidth)),y.y=ee(X.y,0,Math.max(0,C()-y.minHeight)),y.w=ee(X.w,y.minWidth,window.innerWidth),y.h=ee(X.h,y.minHeight,C()),y.isMaximized=!1,y.state="normal",y.el.classList.remove("is-maximized"),L(y)}let D=y.el.querySelector("[data-role='maximize-icon']");D&&(D.src=y.isMaximized?n.window.restore:n.window.maximize,D.alt=y.isMaximized?"Restore window":"Maximize window"),o(y),E(b)}function W(b){let y=h.get(b);if(!(!y||y.state==="closed")&&(y.state==="normal"&&L(y),y.state="closed",y.el.remove(),y.taskbarBtn&&y.taskbarBtn.remove(),h.delete(b),c.play("close"),s===b)){s=null;let D=K();D?E(D.id):H()}}function O(b){let y=b.el.querySelector(".window-titlebar");y&&y.addEventListener("pointerdown",D=>{if(D.button!==0||D.target.closest(".window-control")||b.isMaximized)return;E(b.id);let X=D.clientX,ie=D.clientY,q=b.x,ce=b.y,g=$=>{let N=$.clientX-X,z=$.clientY-ie;b.x=ee(q+N,0,Math.max(0,window.innerWidth-b.w)),b.y=ee(ce+z,0,Math.max(0,C()-b.h)),o(b)},f=()=>{window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",f),L(b)};window.addEventListener("pointermove",g),window.addEventListener("pointerup",f),y.setPointerCapture(D.pointerId)})}function I(b){if(!b.canResize)return;b.el.querySelectorAll(".window-resize-handle").forEach(D=>{D.addEventListener("pointerdown",X=>{if(X.button!==0||b.isMaximized)return;let ie=D.dataset.dir;if(!ie)return;E(b.id),X.preventDefault();let q={x:X.clientX,y:X.clientY,left:b.x,top:b.y,width:b.w,height:b.h},ce=f=>{let $=f.clientX-q.x,N=f.clientY-q.y,z=q.left,re=q.top,ge=q.width,te=q.height;ie.includes("e")&&(ge=ee(q.width+$,b.minWidth,window.innerWidth-q.left)),ie.includes("s")&&(te=ee(q.height+N,b.minHeight,C()-q.top)),ie.includes("w")&&(ge=ee(q.width-$,b.minWidth,window.innerWidth),z=ee(q.left+$,0,q.left+q.width-b.minWidth)),ie.includes("n")&&(te=ee(q.height-N,b.minHeight,C()),re=ee(q.top+N,0,q.top+q.height-b.minHeight)),z+ge>window.innerWidth&&(ge=window.innerWidth-z);let pe=C();re+te>pe&&(te=pe-re),b.x=z,b.y=re,b.w=ge,b.h=te,o(b)},g=()=>{window.removeEventListener("pointermove",ce),window.removeEventListener("pointerup",g),L(b)};window.addEventListener("pointermove",ce),window.addEventListener("pointerup",g)})})}function Y(b){b.el.querySelector("[data-action='minimize']")?.addEventListener("click",()=>{T(b.id)}),b.el.querySelector("[data-action='close']")?.addEventListener("click",()=>{W(b.id)}),b.el.querySelector("[data-action='maximize']")?.addEventListener("click",()=>{B(b.id)}),b.el.addEventListener("pointerdown",()=>E(b.id))}function w({id:b,title:y,iconPath:D,canResize:X,canMaximize:ie}){let q=document.createElement("article");return q.className="os-window",q.dataset.windowId=b,q.setAttribute("role","dialog"),q.setAttribute("aria-label",y),q.tabIndex=-1,q.innerHTML=`
      <header class="window-titlebar">
        <div class="window-title">
          <img src="${D}" alt="">
          <span>${y}</span>
        </div>
        <div class="window-controls">
          <button class="window-control" type="button" aria-label="Minimize window" data-action="minimize">
            <img src="${n.window.minimize}" alt="">
          </button>
          ${ie?`
            <button class="window-control" type="button" aria-label="Maximize window" data-action="maximize">
              <img data-role="maximize-icon" src="${n.window.maximize}" alt="Maximize window">
            </button>`:""}
          <button class="window-control close" type="button" aria-label="Close window" data-action="close">
            <img src="${n.window.close}" alt="">
          </button>
        </div>
      </header>
      <section class="window-content"></section>
    `,X&&Qt.forEach(ce=>{let g=document.createElement("div");g.className="window-resize-handle",g.dataset.dir=ce,q.append(g)}),q}function M(b){let y=document.createElement("button");y.className="taskbar-app",y.type="button",y.dataset.windowId=b.id,y.innerHTML=`<img src="${b.icon}" alt=""><span>${b.title}</span>`,y.addEventListener("click",()=>{let D=h.get(b.id);if(D){if(D.state==="minimized"){_(b.id);return}if(s===b.id){T(b.id);return}E(b.id)}}),t.append(y),b.taskbarBtn=y}function A(b,y,D,X=320,ie=220){let q=k?.[b],ce=Math.max(0,C()-ie),g={x:ee(40+(m-1)%7*20,0,Math.max(0,window.innerWidth-y)),y:ee(40+(m-1)%6*20,0,ce),w:ee(y,X,window.innerWidth),h:ee(D,ie,C())};return q?{x:ee(q.x??g.x,0,Math.max(0,window.innerWidth-X)),y:ee(q.y??g.y,0,Math.max(0,C()-ie)),w:ee(q.w??g.w,X,window.innerWidth),h:ee(q.h??g.h,ie,C())}:g}function se(b,y={}){let D=l.get(b);if(!D)return R(`App "${b}" is not registered.`,"error"),c.play("error"),null;if(D.singleInstance){let z=[...h.values()].find(re=>re.appId===b&&re.state!=="closed");if(z)return z.state==="minimized"&&_(z.id),E(z.id),z.id}let X=`${b}-${m++}`,ie=typeof D.getTitle=="function"?D.getTitle(y,r):D.title,q=typeof D.getIcon=="function"?D.getIcon(y,r):D.icon,ce=A(b,D.defaultWidth||720,D.defaultHeight||460,D.minWidth||320,D.minHeight||220),g={id:X,appId:b,title:ie,icon:q,x:ce.x,y:ce.y,w:ce.w,h:ce.h,z:++u,state:"normal",prevRect:null,isMaximized:!1,canResize:D.canResize!==!1,canMaximize:D.canMaximize!==!1,minWidth:D.minWidth||320,minHeight:D.minHeight||220};g.el=w({id:X,title:ie,iconPath:q,canResize:g.canResize,canMaximize:g.canMaximize}),g.el.dataset.appId=b,g.el.style.minWidth=`${g.minWidth}px`,g.el.style.minHeight=`${g.minHeight}px`,g.el.style.zIndex=String(g.z),o(g);let f=g.el.querySelector(".window-content"),$={config:r,icons:n,createToast:R,openApp:se,focusWindow:E,closeWindow:W,minimizeWindow:T,toggleMaximize:B,restoreWindow:_,getActiveWindowId:fe,isTextInput:Yt,getMuted:c.getMuted,setMuted:c.setMuted,toggleMuted:c.toggleMuted},N=D.createContent($,y,g);if(typeof N=="string"?f.innerHTML=N:N instanceof Node&&(f.append(N),Jt(N)&&f.classList.add("window-content--flush")),Y(g),O(g),I(g),M(g),h.set(g.id,g),e.append(g.el),D.startMaximized&&g.canMaximize){g.prevRect={x:g.x,y:g.y,w:g.w,h:g.h},g.x=0,g.y=0,g.w=window.innerWidth,g.h=C(),g.isMaximized=!0,g.state="maximized",g.el.classList.add("is-maximized");let z=g.el.querySelector("[data-role='maximize-icon']");z&&(z.src=n.window.restore,z.alt="Restore window"),o(g)}return E(g.id),c.play("open"),g.id}function ue(b){l.set(b.appId,{canResize:!0,canMaximize:!0,singleInstance:!1,defaultWidth:720,defaultHeight:460,minWidth:320,minHeight:220,startMaximized:!1,...b})}function fe(){return s}function ye(){s&&W(s)}return window.addEventListener("resize",()=>{h.forEach(b=>{b.state==="closed"||b.state==="minimized"||(b.isMaximized?(b.x=0,b.y=0,b.w=window.innerWidth,b.h=C()):(b.x=ee(b.x,0,Math.max(0,window.innerWidth-b.minWidth)),b.y=ee(b.y,0,Math.max(0,C()-b.minHeight)),b.w=ee(b.w,b.minWidth,window.innerWidth-b.x),b.h=ee(b.h,b.minHeight,C()-b.y)),o(b))})}),{registerApp:ue,openApp:se,focusWindow:E,minimizeWindow:T,restoreWindow:_,closeWindow:W,closeTopWindow:ye,getActiveWindowId:fe,createToast:R}}var ut="abrel-styles";function P(e=""){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function oe(e=""){let t=String(e).split(/[\\/]/).filter(Boolean),a=t[t.length-1]||"";try{return decodeURIComponent(a)}catch{return a}}function qe(e=new Date){return e.toLocaleString(void 0,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function $e(){if(document.getElementById(ut))return;let e=document.createElement("style");e.id=ut,e.textContent=`
    .abrel-root{height:100%;display:flex;flex-direction:column;background:#f4f4f4;color:#111;font:13px "Segoe UI",Tahoma,sans-serif;min-width:0;min-height:560px;overflow:hidden}
    .abrel-main-root{background:#f4f6f5}
    .abrel-green-header{height:60px;display:flex;align-items:center;gap:14px;padding:0 20px;background:linear-gradient(90deg,#5f8f76 0%,#4f7d63 100%);border-bottom:1px solid #d8dfdb;color:#fff}
    .abrel-green-header img{width:40px;height:40px;object-fit:contain}
    .abrel-green-header-title{font-size:16px;font-weight:700}
    .abrel-actions{margin-left:auto;display:flex;align-items:center;gap:0;background:#f6f8f7;border:1px solid #d7dfda;border-radius:8px;padding:4px 10px;min-height:42px;flex-wrap:wrap}
    .abrel-head-btn{height:34px;padding:0 14px;border:0;background:transparent;color:#23302a;cursor:pointer;border-radius:6px;display:inline-flex;align-items:center;gap:8px}
    .abrel-head-btn:hover,.abrel-btn:hover,.abrel-list-action:hover,.abrel-tab-btn:hover{background:#e6ece9}
    .abrel-head-btn img{width:16px;height:16px}
    .abrel-head-sep{width:1px;height:20px;background:#d3dbd7;margin:0 4px}
    .abrel-main-body{padding:clamp(14px,2vw,24px);display:flex;flex-direction:column;gap:18px;min-height:0;flex:1;min-width:0;overflow:auto}
    .abrel-tab-strip{display:flex;gap:0;border-bottom:1px solid #c9c9c9;background:#f5f5f5;padding:8px 8px 0}
    .abrel-tab-btn{padding:6px 14px;border:1px solid #bdbdbd;border-bottom:none;background:#ececec;cursor:pointer;margin-right:4px;border-top-left-radius:3px;border-top-right-radius:3px}
    .abrel-tab-btn.is-active{background:#fff}
    .abrel-content{padding:14px 14px 12px;background:#fff;flex:1;min-height:0;display:flex;flex-direction:column}
    .abrel-grid-top{display:grid;grid-template-columns:minmax(320px,1.15fr) minmax(300px,.95fr);gap:18px;align-items:stretch}
    .abrel-card{background:#fff;border:1px solid #e1e6e3;border-radius:12px;padding:20px;box-shadow:0 2px 8px rgba(0,0,0,.04);display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}
    .abrel-card h3,.abrel-groupbox legend{font-size:16px;font-weight:600;color:#1f2723}
    .abrel-card h3{margin:0 0 12px}
    .abrel-label{display:block;margin:0 0 6px}
    .abrel-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .abrel-row+.abrel-row{margin-top:10px}
    .abrel-field,.abrel-select,.abrel-textarea{height:36px;padding:0 10px;border:1px solid #d5ddd8;background:#fff;border-radius:2px;font:inherit;width:100%}
    .abrel-textarea{height:auto;min-height:90px;padding:8px 10px;resize:vertical}
    .abrel-btn{height:34px;padding:0 12px;border:1px solid #c1c9c4;background:#e6ece9;cursor:pointer;border-radius:2px;font:inherit;color:#2f3a34;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
    .abrel-btn.primary{background:#4f7d63;border-color:#4f7d63;color:#fff;font-weight:600;height:42px}
    .abrel-btn.primary:hover{background:#436c55}
    .abrel-btn.small{height:28px;padding:0 10px;font-size:12px}
    .abrel-note{font-size:12px;color:#5b6661;line-height:1.45}
    .abrel-sep{height:1px;background:#e1e6e3;border:0;margin:12px 0}
    .abrel-list{border:1px solid #e1e6e3;background:#fff;min-height:150px;list-style:none;padding:0;margin:8px 0 0;overflow:auto;min-width:0}
    .abrel-list-item{display:grid;grid-template-columns:24px 18px 1fr auto auto;align-items:center;gap:8px;padding:8px 8px;border-bottom:1px solid #e9eeeb;min-height:42px}
    .abrel-list-item.is-selected,.abrel-list-item:hover{background:#f0f3f1}
    .abrel-list-item-meta{display:flex;flex-direction:column;gap:2px;min-width:0}
    .abrel-list-item-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .abrel-list-item-sub{font-size:11px;color:#5c6761}
    .abrel-icon-cell{font-size:14px;color:#82908a}
    .abrel-icon-btn{width:22px;height:22px;padding:0;border:0;background:transparent;cursor:pointer;color:#7c8782}
    .abrel-list-action{height:24px;padding:0 8px;border:1px solid #c1c9c4;background:#eef3f0;border-radius:2px;cursor:pointer;font-size:12px}
    .abrel-queue-card{display:flex;flex-direction:column;flex:1 1 auto;min-height:320px}
    .abrel-queue-wrap{display:flex;flex-direction:column;gap:12px;min-height:0;flex:1 1 auto}
    .abrel-subtabs{display:flex;border-bottom:1px solid #d8dfdb}
    .abrel-subtab{padding:8px 14px;border:1px solid #d8dfdb;border-bottom:none;background:#f7f9f8;margin-right:4px;cursor:pointer;border-top-left-radius:4px;border-top-right-radius:4px}
    .abrel-subtab.is-active{background:#fff}
    .abrel-table{width:100%;border-collapse:collapse;font-size:13px;background:#fff}
    .abrel-table th{background:#f7f9f8;border-bottom:1px solid #e1e6e3;color:#5b6661;font-weight:600;padding:10px;text-align:left;position:sticky;top:0}
    .abrel-table td{padding:8px 10px;border-bottom:1px solid #e9eeeb;vertical-align:middle}
    .abrel-table-scroll{border:1px solid #e1e6e3;overflow:auto;min-height:220px;max-height:none;flex:1 1 auto;background:#fff}
    .abrel-progress{height:6px;background:#e3e8e5;border-radius:3px;overflow:hidden;min-width:120px}
    .abrel-progress > span{display:block;height:100%;background:#4f7d63}
    .abrel-statusbar{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #e1e6e3;padding:8px 14px;background:#f4f6f5;font-size:12px;color:#4a5550;flex:0 0 34px;min-height:34px;overflow:hidden}
    .abrel-groupbox{border:1px solid #cfcfcf;padding:12px 14px 14px;margin:0;background:#f4f4f4}
    .abrel-groupbox legend{padding:0 6px;font-size:14px}
    .abrel-form-grid{display:grid;grid-template-columns:170px 1fr auto;gap:10px 10px;align-items:center}
    .abrel-form-grid.two{grid-template-columns:180px 1fr}
    .abrel-checkbox{display:flex;align-items:center;gap:8px;font-size:13px}
    .abrel-settings-actions{display:flex;justify-content:flex-end;gap:12px;padding-top:12px}
    .abrel-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    .abrel-checklist{display:flex;flex-direction:column;gap:6px;margin-top:8px}
    .abrel-pill{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:28px;padding:0 10px;border-radius:9px;background:#5d9898;color:#fff;font-weight:700;font-size:12px}
    .abrel-script-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
    .abrel-script-actions{display:flex;gap:10px;flex-wrap:wrap}
    .abrel-script-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;margin-top:10px;min-height:0;flex:1}
    .abrel-script-left,.abrel-script-right{background:#f7f7f7;border:1px solid #d6d6d6;border-radius:10px;padding:12px}
    .abrel-part-list{display:flex;flex-direction:column;gap:12px;overflow:auto;max-height:100%}
    .abrel-part-card{border:1px solid #8fb39a;border-radius:10px;padding:8px 10px;background:#fbfdfb}
    .abrel-part-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}
    .abrel-part-head .abrel-voice-chip{margin-left:auto}
    .abrel-voice-chip{padding:5px 10px;border-radius:10px;background:#dfe8df;color:#355;font-size:12px;border:1px solid #c9d5cb}
    .abrel-part-text{width:100%;min-height:130px;border:1px solid #7ea6a8;border-radius:10px;padding:10px;font:24px "Segoe UI",Tahoma,sans-serif;line-height:1.28;resize:vertical;background:#fff7f2;color:#2a1204}
    .abrel-recent-voices{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
    .abrel-chip-btn{border:1px solid #c8d0cb;background:#e9efea;border-radius:10px;padding:5px 8px;cursor:pointer;font:inherit;font-size:12px}
    .abrel-right-actions{display:flex;gap:10px;margin-top:16px;justify-content:flex-end}
    .abrel-muted{color:#6a6a6a}
    .abrel-hidden{display:none !important}
    .abrel-loading{padding:18px;font-size:13px;color:#444}
    .abrel-inline-actions{display:flex;gap:8px;flex-wrap:wrap}
    .abrel-voice-clone-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
    .abrel-section-title{font-size:16px;font-weight:600;margin:0 0 8px}
    .abrel-output-btns{display:flex;gap:8px;justify-content:flex-end}
    .abrel-section-block{display:flex;flex-direction:column;gap:10px;min-width:0}
    .abrel-split-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
    .abrel-input-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
    .abrel-range-row{display:grid;grid-template-columns:auto minmax(120px,1fr) auto;gap:10px;align-items:center}
    .abrel-meta-panel{display:flex;flex-direction:column;gap:10px;padding:0;border:0;border-radius:0;background:transparent}
    .abrel-select--compact{width:auto;min-width:110px;max-width:160px}
    .abrel-list--fill{flex:1 1 auto;min-height:220px}
    .abrel-queue-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
    .abrel-columns--single{grid-template-columns:minmax(0,1fr);flex:1}
    .abrel-form-grid--recording{grid-template-columns:minmax(90px,auto) minmax(220px,320px) auto auto auto}
    .abrel-form-grid--meter{grid-template-columns:minmax(90px,auto) 220px minmax(0,1fr)}
    .abrel-form-grid--sample{grid-template-columns:minmax(90px,auto) minmax(0,1fr) auto auto}
    .abrel-form-grid--clone{grid-template-columns:minmax(90px,auto) minmax(220px,260px) auto auto}
    .abrel-form-grid--prompt{grid-template-columns:minmax(120px,auto) minmax(0,1fr) auto}
    @media (max-width: 1200px){
      .abrel-grid-top,.abrel-columns,.abrel-script-body{grid-template-columns:1fr}
      .abrel-form-grid--recording,.abrel-form-grid--meter,.abrel-form-grid--sample,.abrel-form-grid--clone,.abrel-form-grid--prompt{grid-template-columns:1fr}
    }
    @media (max-width: 760px){
      .abrel-green-header{height:auto;align-items:flex-start;padding:14px;flex-wrap:wrap}
      .abrel-actions{width:100%;margin-left:0}
      .abrel-card{padding:16px}
    }
  `,document.head.append(e)}function Fe(e){return fetch(e,{cache:"no-store"}).then(t=>{if(!t.ok)throw new Error(`Failed to load ${e}`);return t.json()})}function Xt(e=[],t){let a=e.map(n=>{let r=n.name||n.Name||n.path||"";return{display:r.replace(/\.wav$/i,""),fileName:r,path:`assets/demo/audiobook/release/voices/${encodeURIComponent(r).replace(/%2F/g,"/")}`,rawPath:r,synthetic:!1}});return[{display:"Mixed (Prepare Chapter)",fileName:"voice-mixed://prepared",path:"voice-mixed://prepared",rawPath:"voice-mixed://prepared",synthetic:!0},...a]}function Zt(e,t){let a=new Set(t.map(c=>String(c.repoId||"").toLowerCase())),n=a.has("onnx-community/chatterbox-onnx"),r=[...a].some(c=>c.includes("qwen/"))||a.has("zukky/qwen3-tts-onnx-dll")||a.has("xkos/qwen3-tts-12hz-1.7b-onnx"),i=a.has("kittenml/kitten-tts-mini-0.8");return[{key:"chatterbox_onnx",label:`${n?"Installed":"Not Installed"} - Chatterbox ONNX`,repoId:"onnx-community/chatterbox-ONNX",installed:n},{key:"qwen3_tts",label:`${r?"Installed":"Not Installed"} - Qwen3 TTS`,repoId:e.modelRepoId||"Qwen/Qwen3-TTS-12Hz-1.7B-Base",installed:r},{key:"kitten_tts",label:`${i?"Installed":"Not Installed"} - Kitten TTS Mini 0.8`,repoId:"KittenML/kitten-tts-mini-0.8",installed:i}]}function ea(e){let t=e?.modelExamples||{};return{chatterbox_onnx:{label:t.chatterbox_onnx?.label||"Chatterbox ONNX",inputText:t.chatterbox_onnx?.inputText||e?.artifacts?.inputText||"assets/demo/audiobook/test.txt",outputAudio:t.chatterbox_onnx?.outputAudio||e?.artifacts?.outputAudio||"assets/demo/audiobook/test.wav",outputSubtitle:t.chatterbox_onnx?.outputSubtitle||e?.artifacts?.outputSubtitle||"assets/demo/audiobook/test.ass"},kitten_tts:{label:t.kitten_tts?.label||"Kitten TTS",inputText:t.kitten_tts?.inputText||e?.artifacts?.inputText||"assets/demo/audiobook/test.txt",outputAudio:t.kitten_tts?.outputAudio||e?.artifacts?.outputAudio||"assets/demo/audiobook/test.wav",outputSubtitle:t.kitten_tts?.outputSubtitle||e?.artifacts?.outputSubtitle||"assets/demo/audiobook/test.ass"},qwen3_tts:{label:t.qwen3_tts?.label||"Qwen3 TTS",inputText:t.qwen3_tts?.inputText||e?.artifacts?.inputText||"assets/demo/audiobook/test.txt",outputAudio:t.qwen3_tts?.outputAudio||e?.artifacts?.outputAudio||"assets/demo/audiobook/test.wav",outputSubtitle:t.qwen3_tts?.outputSubtitle||e?.artifacts?.outputSubtitle||"assets/demo/audiobook/test.ass"}}}async function bt(e){let t=e?.dataRoot||"assets/demo/audiobook/release",[a,n,r,i,c]=await Promise.all([Fe(`${t}/defaults/app_config.json`),Fe(`${t}/defaults/source_config.json`),Fe(`${t}/projects/New%20Audiobook%20Project.abproj`),Fe(`${t}/voices-manifest.json`),Fe(`${t}/model-install-manifest.json`)]),l=Array.isArray(c)?c:[],h=ea(e),m=a.localModelPreset||"chatterbox_onnx",u=h[m]||h.chatterbox_onnx,s={...r,sourceTextPath:u.inputText,sourceTextFiles:[u.inputText]};return{dataRoot:t,appConfig:a,sourceConfig:n,project:s,modelExamples:h,voices:Xt(Array.isArray(i)?i:[],t),installedModels:l,modelPresets:Zt(a,l),icons:{app:`${t}/icons/app_logo_512.png`,newProject:`${t}/icons/new_project_512.png`,openProject:`${t}/icons/open_project_512.png`,save:`${t}/icons/save_512.png`,settings:`${t}/icons/settings_512.png`,delete:`${t}/icons/delete_512.png`},releaseFlags:{noAudiox:!0},titles:{main:"Audiobook Creator",settings:"Settings",scriptPrep:"Prepare Script"}}}var He=null,j=null;function Ie(e){return JSON.parse(JSON.stringify(e))}function mt(e){return(Array.isArray(e.sourceTextFiles)?e.sourceTextFiles:[]).map((a,n)=>({id:`queue-${n}-${Math.random().toString(36).slice(2,7)}`,fileName:a.split(/[/\\]/).pop()||a,sourcePath:a,isSelected:!0,status:"Queued",progressLabel:"0%",progressValue:0,chunkInfo:"Queued",eta:"Queued",outputPath:"",isRunning:!1,isPaused:!1}))}function ta(e,t){let a=e?.appConfig?.localModelPreset||"chatterbox_onnx",n=e?.modelExamples?.[a]||e?.modelExamples?.chatterbox_onnx||{},r=Ie(e.project);r.sourceTextPath=n.inputText||r.sourceTextPath||"",r.sourceTextFiles=[r.sourceTextPath].filter(Boolean);let i=Array.isArray(r.queueRows)&&r.queueRows.length?Ie(r.queueRows):mt(r);return{ready:!0,data:e,ui:{mainTab:"create",queueTab:"queue",settingsTab:"simple",selectedInputPath:r.sourceTextFiles&&r.sourceTextFiles[0]||r.sourceTextPath||"",selectedHistoryIndex:-1,settingsOpenSection:"runtime"},project:r,appConfig:Ie(e.appConfig),workingAppConfig:Ie(e.appConfig),queueRows:i,historyRows:Array.isArray(r.historyRows)?Ie(r.historyRows):[],preparedScriptsBySourcePath:Ie(r.preparedScriptsBySourcePath||{}),useAllInputFiles:!1,isGenerating:!1,statusText:"Ready",runtimeFooter:"Ready",playback:{currentSrc:"",currentLabel:""},voiceClone:{selectedPreparedScriptIndex:0,recording:!1,recordingTimer:"00:00",recordingStatus:"Recorder idle.",sampleAudioPath:n.outputAudio||"",cloneName:"",qwenPrompt:"",cloneList:[]}}}function gt(e){return e?.storageKey||"os.audiobook.release.v1"}function aa(e,t){return!t||typeof t!="object"?e:{...e,ui:{...e.ui,...t.ui||{}},project:{...e.project,...t.project||{}},appConfig:{...e.appConfig,...t.appConfig||{}},workingAppConfig:{...e.appConfig,...t.appConfig||{}},historyRows:Array.isArray(t.historyRows)?t.historyRows:e.historyRows,preparedScriptsBySourcePath:{...e.preparedScriptsBySourcePath,...t.preparedScriptsBySourcePath||{}},useAllInputFiles:typeof t.useAllInputFiles=="boolean"?t.useAllInputFiles:e.useAllInputFiles,voiceClone:{...e.voiceClone,...t.voiceClone||{}}}}function oa(e){if(!j)return;let t={ui:j.ui,project:j.project,appConfig:j.appConfig,historyRows:j.historyRows,preparedScriptsBySourcePath:j.preparedScriptsBySourcePath,useAllInputFiles:j.useAllInputFiles,voiceClone:j.voiceClone};localStorage.setItem(gt(e),JSON.stringify(t))}function na(){for(let e of j.listeners)e(j)}async function ft(e){return He||(He=bt(e).then(t=>{let a=ta(t,e),n=null;try{n=JSON.parse(localStorage.getItem(gt(e))||"null")}catch{n=null}j=aa(a,n),j.listeners=new Set;let r=j.appConfig?.localModelPreset||"chatterbox_onnx",i=j.data?.modelExamples?.[r]||j.data?.modelExamples?.chatterbox_onnx||{},c="assets/demo/audiobook/test.txt";return(!j.project.sourceTextPath||j.project.sourceTextPath===c)&&(j.project.sourceTextPath=i.inputText||j.project.sourceTextPath||""),(!Array.isArray(j.project.sourceTextFiles)||!j.project.sourceTextFiles.length||j.project.sourceTextFiles.every(l=>l===c))&&(j.project.sourceTextFiles=[j.project.sourceTextPath].filter(Boolean)),(!j.voiceClone.sampleAudioPath||j.voiceClone.sampleAudioPath==="assets/demo/audiobook/test.wav")&&(j.voiceClone.sampleAudioPath=i.outputAudio||j.voiceClone.sampleAudioPath||""),(!Array.isArray(j.project.sourceTextFiles)||!j.project.sourceTextFiles.length)&&(j.project.sourceTextFiles=[j.project.sourceTextPath].filter(Boolean)),(!Array.isArray(j.queueRows)||!j.queueRows.length)&&(j.queueRows=mt(j.project)),j}),He)}function U(e,t){j&&(t(j),oa(e),na())}function ht(e){return j?(j.listeners.add(e),()=>j.listeners.delete(e)):()=>{}}function be(){return j}var vt="demo-dialog-style",xt="demo-dialog-host";function ia(e){return e instanceof ShadowRoot?e:e?.shadowRoot instanceof ShadowRoot?e.shadowRoot:e||document.body}function sa(e){let t=ia(e);if(t.getElementById?.(vt))return t;let a=document.createElement("style");return a.id=vt,a.textContent=`
    .demo-dialog-host {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      pointer-events: none;
    }
    .demo-dialog-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.28);
      pointer-events: auto;
    }
    .demo-dialog {
      position: relative;
      width: min(540px, calc(100vw - 32px));
      max-height: min(640px, calc(100vh - 32px));
      display: flex;
      flex-direction: column;
      background: #ece9d8;
      border: 1px solid #0a246a;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.4);
      pointer-events: auto;
      font-family: Tahoma, "Segoe UI", sans-serif;
      color: #000;
    }
    .demo-dialog-titlebar {
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 8px;
      background: linear-gradient(180deg, #0a7ffb 0%, #0057d8 48%, #003ea8 100%);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      user-select: none;
    }
    .demo-dialog-titletext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: 8px;
    }
    .demo-dialog-close {
      width: 22px;
      height: 22px;
      border: 1px solid rgba(255, 255, 255, 0.7);
      background: linear-gradient(180deg, #ff8a7a 0%, #df4d35 100%);
      color: #fff;
      font-size: 14px;
      cursor: pointer;
      line-height: 1;
    }
    .demo-dialog-close:hover {
      filter: brightness(1.05);
    }
    .demo-dialog-body {
      padding: 14px 16px 10px;
      overflow: auto;
      font-size: 12px;
    }
    .demo-dialog-message {
      margin-bottom: 12px;
      line-height: 1.45;
    }
    .demo-dialog-label {
      display: block;
      margin-bottom: 6px;
      font-weight: 700;
    }
    .demo-dialog-input {
      width: 100%;
      height: 24px;
      padding: 2px 6px;
      border: 1px solid #7f9db9;
      background: #fff;
      font: inherit;
      color: #000;
    }
    .demo-dialog-list {
      border: 1px solid #7f9db9;
      background: #fff;
      min-height: 120px;
      max-height: 260px;
      overflow: auto;
    }
    .demo-dialog-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 6px 8px;
      border-bottom: 1px solid #e6edf7;
      cursor: pointer;
    }
    .demo-dialog-item:last-child {
      border-bottom: none;
    }
    .demo-dialog-item:hover {
      background: #d9ecff;
    }
    .demo-dialog-item.is-selected {
      background: #316ac5;
      color: #fff;
    }
    .demo-dialog-item.is-selected .demo-dialog-item-desc {
      color: rgba(255, 255, 255, 0.9);
    }
    .demo-dialog-item-text {
      flex: 1;
      min-width: 0;
    }
    .demo-dialog-item-title {
      font-weight: 700;
      word-break: break-word;
    }
    .demo-dialog-item-desc {
      color: #555;
      margin-top: 2px;
      word-break: break-word;
    }
    .demo-dialog-checkbox {
      margin-top: 2px;
    }
    .demo-dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 0 16px 14px;
    }
    .demo-dialog-btn {
      min-width: 80px;
      height: 24px;
      border: 1px solid #003c74;
      background: linear-gradient(180deg, #ffffff 0%, #ece9d8 100%);
      box-shadow: inset 0 0 0 1px #fff;
      cursor: pointer;
      font: inherit;
      color: #000;
    }
    .demo-dialog-btn:disabled {
      opacity: 0.55;
      cursor: default;
    }
    .demo-dialog-btn.is-primary {
      border-color: #0b5fc6;
      box-shadow: inset 0 0 0 1px #fff, 0 0 0 1px #8db3e2;
    }
  `,t.append(a),t}function Ve(e){let t=sa(e),a=t.getElementById?.(xt);return a||(a=document.createElement("div"),a.id=xt,a.className="demo-dialog-host",t.append(a),a)}function Me(e){e&&(e.innerHTML="")}function Ne(e,{title:t,message:a,okText:n="OK"}){return new Promise(r=>{let i=Ve(e);i.innerHTML=`
      <div class="demo-dialog-backdrop"></div>
      <div class="demo-dialog" role="alertdialog" aria-modal="true" aria-label="${t}">
        <div class="demo-dialog-titlebar">
          <div class="demo-dialog-titletext">${t}</div>
          <button type="button" class="demo-dialog-close" aria-label="Close">x</button>
        </div>
        <div class="demo-dialog-body">
          <div class="demo-dialog-message">${a}</div>
        </div>
        <div class="demo-dialog-actions">
          <button type="button" class="demo-dialog-btn is-primary" data-action="ok">${n}</button>
        </div>
      </div>
    `;let c=i.querySelector("[data-action='ok']"),l=i.querySelector(".demo-dialog-close"),h=i.querySelector(".demo-dialog-backdrop");function m(){Me(i),r(!0)}c?.addEventListener("click",m,{once:!0}),l?.addEventListener("click",m,{once:!0}),h?.addEventListener("click",m,{once:!0}),c?.focus()})}function Qe(e,{title:t,message:a="",label:n="",defaultValue:r="",placeholder:i="",okText:c="OK",cancelText:l="Cancel",validate:h}){return new Promise(m=>{let u=Ve(e);u.innerHTML=`
      <div class="demo-dialog-backdrop"></div>
      <div class="demo-dialog" role="dialog" aria-modal="true" aria-label="${t}">
        <div class="demo-dialog-titlebar">
          <div class="demo-dialog-titletext">${t}</div>
          <button type="button" class="demo-dialog-close" aria-label="Close">x</button>
        </div>
        <div class="demo-dialog-body">
          ${a?`<div class="demo-dialog-message">${a}</div>`:""}
          ${n?`<label class="demo-dialog-label" for="demo-dialog-input">${n}</label>`:""}
          <input id="demo-dialog-input" class="demo-dialog-input" type="text" value="${r.replaceAll('"',"&quot;")}" placeholder="${i.replaceAll('"',"&quot;")}">
          <div class="demo-dialog-message" id="demo-dialog-error" style="display:none;color:#b00020;margin-top:8px;"></div>
        </div>
        <div class="demo-dialog-actions">
          <button type="button" class="demo-dialog-btn" data-action="cancel">${l}</button>
          <button type="button" class="demo-dialog-btn is-primary" data-action="ok">${c}</button>
        </div>
      </div>
    `;let s=u.querySelector("#demo-dialog-input"),k=u.querySelector("#demo-dialog-error"),R=u.querySelector("[data-action='ok']"),C=u.querySelector("[data-action='cancel']"),L=u.querySelector(".demo-dialog-close"),o=u.querySelector(".demo-dialog-backdrop");function H(){Me(u),m(null)}function K(){let E=String(s?.value||""),T=typeof h=="function"?h(E):"";if(T){k&&(k.textContent=T,k.style.display="block"),s?.focus();return}Me(u),m(E)}R?.addEventListener("click",K),C?.addEventListener("click",H),L?.addEventListener("click",H),o?.addEventListener("click",H),s?.addEventListener("keydown",E=>{E.key==="Enter"?(E.preventDefault(),K()):E.key==="Escape"&&(E.preventDefault(),H())}),s?.focus(),s?.select?.()})}function Ye(e,{title:t,message:a="",okText:n="Open",cancelText:r="Cancel",items:i=[],multi:c=!1,selected:l=[]}){return new Promise(h=>{let m=Ve(e),u=new Set(l);m.innerHTML=`
      <div class="demo-dialog-backdrop"></div>
      <div class="demo-dialog" role="dialog" aria-modal="true" aria-label="${t}">
        <div class="demo-dialog-titlebar">
          <div class="demo-dialog-titletext">${t}</div>
          <button type="button" class="demo-dialog-close" aria-label="Close">x</button>
        </div>
        <div class="demo-dialog-body">
          ${a?`<div class="demo-dialog-message">${a}</div>`:""}
          <div class="demo-dialog-list"></div>
        </div>
        <div class="demo-dialog-actions">
          <button type="button" class="demo-dialog-btn" data-action="cancel">${r}</button>
          <button type="button" class="demo-dialog-btn is-primary" data-action="ok">${n}</button>
        </div>
      </div>
    `;let s=m.querySelector(".demo-dialog-list"),k=m.querySelector("[data-action='ok']"),R=m.querySelector("[data-action='cancel']"),C=m.querySelector(".demo-dialog-close"),L=m.querySelector(".demo-dialog-backdrop"),o=c?"":l[0]||i[0]?.value||"";for(let E of i){let T=document.createElement("div");T.className="demo-dialog-item",T.dataset.value=E.value,!c&&E.value===o&&T.classList.add("is-selected"),T.innerHTML=`
        ${c?`<input class="demo-dialog-checkbox" type="checkbox" ${u.has(E.value)?"checked":""}>`:""}
        <div class="demo-dialog-item-text">
          <div class="demo-dialog-item-title">${E.label}</div>
          ${E.description?`<div class="demo-dialog-item-desc">${E.description}</div>`:""}
        </div>
      `,T.addEventListener("click",()=>{if(c){let _=T.querySelector("input");_.checked=!_.checked}else o=E.value,s.querySelectorAll(".demo-dialog-item").forEach(_=>_.classList.remove("is-selected")),T.classList.add("is-selected")}),T.addEventListener("dblclick",()=>{c||K()}),s.append(T)}function H(){Me(m),h(null)}function K(){if(c){let E=[...s.querySelectorAll(".demo-dialog-item")].filter(T=>T.querySelector("input")?.checked).map(T=>T.dataset.value);Me(m),h(E);return}Me(m),h(o||null)}k?.addEventListener("click",K),R?.addEventListener("click",H),C?.addEventListener("click",H),L?.addEventListener("click",H),k?.focus()})}function yt(e,{title:t,message:a,okText:n="OK",cancelText:r="Cancel"}){return new Promise(i=>{let c=Ve(e);c.innerHTML=`
      <div class="demo-dialog-backdrop"></div>
      <div class="demo-dialog" role="dialog" aria-modal="true" aria-label="${t}">
        <div class="demo-dialog-titlebar">
          <div class="demo-dialog-titletext">${t}</div>
          <button type="button" class="demo-dialog-close" aria-label="Close">x</button>
        </div>
        <div class="demo-dialog-body">
          <div class="demo-dialog-message">${a}</div>
        </div>
        <div class="demo-dialog-actions">
          <button type="button" class="demo-dialog-btn" data-action="cancel">${r}</button>
          <button type="button" class="demo-dialog-btn is-primary" data-action="ok">${n}</button>
        </div>
      </div>
    `;let l=c.querySelector("[data-action='ok']"),h=c.querySelector("[data-action='cancel']"),m=c.querySelector(".demo-dialog-close"),u=c.querySelector(".demo-dialog-backdrop");function s(k){Me(c),i(k)}l?.addEventListener("click",()=>s(!0)),h?.addEventListener("click",()=>s(!1)),m?.addEventListener("click",()=>s(!1)),u?.addEventListener("click",()=>s(!1)),l?.focus()})}function ra(e){return new Promise(t=>window.setTimeout(t,e))}function Je(e=""){return String(e||"").trim().toLowerCase()}function wt(e){let t=Array.isArray(e.project.sourceTextFiles)?e.project.sourceTextFiles:[];return e.useAllInputFiles?t:t.filter(a=>{let n=e.queueRows.find(r=>r.sourcePath===a);return!n||n.isSelected!==!1})}function Xe(e){let t=new Map(e.queueRows.map(a=>[a.sourcePath,a]));e.queueRows=(e.project.sourceTextFiles||[]).map((a,n)=>t.get(a)||{id:`queue-${n}-${Math.random().toString(36).slice(2,7)}`,fileName:oe(a),sourcePath:a,status:"Queued",progressLabel:"0%",progressValue:0,chunkInfo:"Queued",eta:"Queued",outputPath:"",isRunning:!1,isPaused:!1,isSelected:!0})}function la(e){return e.data.voices}function kt(e,t){let a=la(e).find(n=>n.path===t||n.fileName===t);return a?a.display:oe(t)}function Re(e,t,a=""){let n=a||t?.appConfig?.localModelPreset||"chatterbox_onnx",r=t?.data?.modelExamples?.[n],i=e?.modelExamples?.[n];return{label:r?.label||i?.label||n,inputText:r?.inputText||i?.inputText||e?.artifacts?.inputText||"assets/demo/audiobook/test.txt",outputAudio:r?.outputAudio||i?.outputAudio||e?.artifacts?.outputAudio||"assets/demo/audiobook/test.wav",outputSubtitle:r?.outputSubtitle||i?.outputSubtitle||e?.artifacts?.outputSubtitle||"assets/demo/audiobook/test.ass"}}function da(e,t,a=""){return Re(e,t,a).inputText}async function ca(e,t,a=""){let n=await fetch(da(e,t,a),{cache:"no-store"});return n.ok?n.text():""}function pa(e,t){let a=String(e||"").split(/\n\s*\n/).map(r=>r.trim()).filter(Boolean);return(a.length?a:String(e||"").split(/(?<=[.!?])\s+/).filter(Boolean)).map((r,i)=>({id:`part-${i}-${Math.random().toString(36).slice(2,6)}`,order:i,speakerTag:"Narrator",voicePath:"",instruction:"",text:r,locked:!1,disableAutoSfxDetection:!1,soundEffectPrompt:""}))}function ae(e,t){e.statusText=t,e.runtimeFooter||(e.runtimeFooter="Ready")}function ua(e){let t=e.appConfig.localModelPreset;return t==="qwen3_tts"?"Recommended variant for this PC: Qwen3 0.6B Base (Python Worker). Approx download 4.5 GB, disk 9.0 GB. Device: GPU.":t==="kitten_tts"?"Kitten TTS Mini 0.8 uses built-in model voices (no voice cloning). eSpeak-NG required: Installed.":"Recommended tier: Chatterbox ONNX (stable native inference)."}function ba(e){return e.appConfig.localModelPreset==="qwen3_tts"?[{label:"Main model files installed",checked:!0},{label:"Tokenizer repo installed",checked:!0},{label:"RAM: 16+ GB required (Detected: 47.9 GB)",checked:!0},{label:"VRAM: 8+ GB required (Detected: 12 GB)",checked:!0},{label:"Disk space looks sufficient",checked:!0}]:[{label:"Main model files installed",checked:!0},{label:"RAM: 12+ GB required (Detected: 47.9 GB)",checked:!0},{label:"VRAM: 6+ GB required (Detected: 12 GB)",checked:!0},{label:"Disk: 9.8 GB required (247.3 GB free)",checked:!0}]}function St(e,t,a){let n=0;function r({audioSrc:g,trackTitle:f,subtitle:$,windowTitle:N}){g&&e.openApp("winamp-player",{audioSrc:g,trackTitle:f,subtitle:$,windowTitle:N||"ElvAmp"})}function i(){e.openApp("audiobook-settings")}async function c(){let g=await Qe(a,{title:"New Project",label:"Project name:",defaultValue:"New Audiobook Project"});g&&U(t,f=>{let $=g.trim()||"New Audiobook Project";f.project.name=$,f.project.outputDir=`D:\\AI\\AppProject\\AudiobookCreator\\public_release\\AudiobookCreator_no_audiox\\output\\${$}`,f.project.outputBasename="audiobook",f.project.sourceTextPath="",f.project.sourceTextFiles=[],f.project.preparedScriptsBySourcePath={},f.preparedScriptsBySourcePath={},f.queueRows=[],f.historyRows=[],f.ui.selectedInputPath="",ae(f,`Created project ${$}`)})}async function l(){await Ye(a,{title:"Open Project",message:"Select a project to load.",items:[{value:"release-default",label:"New Audiobook Project.abproj",description:"Release default project"}],okText:"Open"})&&U(t,f=>{let $=Re(t,f),N=[$.inputText].filter(Boolean);f.project=JSON.parse(JSON.stringify(f.data.project)),f.project.sourceTextPath=$.inputText,f.project.sourceTextFiles=N,f.project.preparedScriptsBySourcePath=JSON.parse(JSON.stringify(f.preparedScriptsBySourcePath||{})),Xe(f),f.ui.selectedInputPath=N[0]||f.project.sourceTextPath||"",ae(f,"Project loaded: New Audiobook Project")})}async function h(g=!1){U(t,f=>{f.project.preparedScriptsBySourcePath=JSON.parse(JSON.stringify(f.preparedScriptsBySourcePath)),ae(f,`Project saved at ${qe()}`)}),g&&e.closeWindow(e.getActiveWindowId?.())}async function m(){let g=be(),f=["chatterbox_onnx","kitten_tts","qwen3_tts"].map(N=>{let z=Re(t,g,N);return{value:z.inputText,label:`${z.label} - ${oe(z.inputText)}`,description:z.inputText}}),$=await Ye(a,{title:"Add Files",message:"Select input text files.",items:f,selected:wt(g),multi:!0,okText:"Add Files"});!$||!$.length||U(t,N=>{let z=new Set(N.project.sourceTextFiles||[]);$.forEach(re=>z.add(re)),N.project.sourceTextFiles=[...z],N.project.sourceTextPath||(N.project.sourceTextPath=N.project.sourceTextFiles[0]||""),Xe(N),N.ui.selectedInputPath=N.ui.selectedInputPath||N.project.sourceTextFiles[0]||"",ae(N,`${$.length} file(s) added`)})}function u(g){U(t,f=>{f.project.sourceTextFiles=(f.project.sourceTextFiles||[]).filter($=>$!==g),f.queueRows=f.queueRows.filter($=>$.sourcePath!==g),delete f.preparedScriptsBySourcePath[Je(g)],f.project.sourceTextPath===g&&(f.project.sourceTextPath=f.project.sourceTextFiles[0]||""),f.ui.selectedInputPath===g&&(f.ui.selectedInputPath=f.project.sourceTextFiles[0]||""),ae(f,`Removed ${oe(g)}`)})}function s(g){U(t,f=>{f.useAllInputFiles=!!g,ae(f,g?"Using all imported files":"Using selected imported files")})}function k(g,f){U(t,$=>{let N=$.queueRows.find(z=>z.sourcePath===g);N&&(N.isSelected=f)})}function R(g){U(t,f=>{f.ui.selectedInputPath=g})}function C(g){U(t,f=>{f.ui.mainTab=g})}function L(g){U(t,f=>{f.ui.queueTab=g})}function o(g){U(t,f=>{f.ui.settingsTab=g})}function H(g){U(t,f=>{f.project.outputDir=g,ae(f,`Output folder set to ${g}`)})}async function K(){let g=be(),f=await Qe(a,{title:"Browse Output Folder",label:"Output folder:",defaultValue:g?.project?.outputDir||"output"});f&&H(f.trim())}function E(g){U(t,f=>{f.project.voicePath=g,ae(f,`Voice selected: ${kt(f,g)}`)})}async function T(){let g=be();if(!g)return;if(g.project.voicePath==="voice-mixed://prepared"){await Ne(a,{title:"Prepare Script",message:"Mixed mode has no single narrator sample. Use Prepare Script and assign voices per part."});return}let f=g.data.voices.find($=>$.path===g.project.voicePath||$.fileName===oe(g.project.voicePath));!f||f.synthetic||(r({audioSrc:f.path,trackTitle:f.display,subtitle:"Narrator Voice Sample",windowTitle:`ElvAmp - ${f.display}`}),U(t,$=>{$.playback.currentSrc=f.path,$.playback.currentLabel=f.display,ae($,`Playing sample: ${f.display}`)}))}function _(g){U(t,f=>{f.project.settings.atempo=Number(g)})}function B(g){U(t,f=>{f.project.settings.stylePresetKey=String(g||"standard").toLowerCase()})}function W(g){e.openApp("audiobook-script-prep",{sourcePath:g})}function O(g){U(t,f=>{let $=Re(t,f,g);f.appConfig.localModelPreset=g,f.workingAppConfig.localModelPreset=g,g==="chatterbox_onnx"?f.appConfig.modelRepoId="onnx-community/chatterbox-ONNX":g==="qwen3_tts"?f.appConfig.modelRepoId=f.appConfig.modelRepoId&&f.appConfig.modelRepoId.toLowerCase().includes("qwen")?f.appConfig.modelRepoId:"Qwen/Qwen3-TTS-12Hz-1.7B-Base":g==="kitten_tts"&&(f.appConfig.modelRepoId="KittenML/kitten-tts-mini-0.8"),f.project.sourceTextPath=$.inputText,f.project.sourceTextFiles=[$.inputText],f.voiceClone.sampleAudioPath=$.outputAudio,Xe(f),f.workingAppConfig=JSON.parse(JSON.stringify(f.appConfig)),ae(f,`Model preset set to ${g}. Example updated to ${oe($.outputAudio)}.`)})}function I(g,f){U(t,$=>{$.workingAppConfig[g]=f,["preferDevice","backendMode","modelRepoId","additionalModelRepoId","modelCacheDir","apiProvider","apiModelId","apiVoice","llmPrepProvider","llmPrepSplitModel","llmPrepInstructionModel","llmPrepUseSeparateModels","offlineMode","defaultOutputDir","autoDownloadModel","autoRemoveCompletedInputFiles","generateSrtSubtitles","generateAssSubtitles"].includes(g)&&($.appConfig[g]=f)})}function Y(g=!0){if(U(t,f=>{f.appConfig=JSON.parse(JSON.stringify(f.workingAppConfig)),ae(f,`Settings saved at ${qe()}`)}),g){let f=e.getActiveWindowId?.();f&&e.closeWindow(f)}}function w(){U(t,f=>{f.workingAppConfig=JSON.parse(JSON.stringify(f.appConfig)),ae(f,"Settings canceled")});let g=e.getActiveWindowId?.();g&&e.closeWindow(g)}async function M(){await Ne(a,{title:"Download Model",message:"Model download simulated successfully."}),U(t,g=>{ae(g,"Model download completed.")})}function A(){U(t,g=>{ae(g,"Model status refreshed.")})}async function se(){await yt(a,{title:"Remove Cache",message:"Remove local model cache in simulation?",okText:"Remove"})&&U(t,f=>{ae(f,"Model cache removed (simulated).")})}function ue(g,f){U(t,$=>{$.preparedScriptsBySourcePath[Je(g)]=f,$.project.preparedScriptsBySourcePath=JSON.parse(JSON.stringify($.preparedScriptsBySourcePath)),ae($,`Prepared script saved for ${oe(g)}`)})}function fe(g){return be()?.preparedScriptsBySourcePath?.[Je(g)]||null}async function ye(){let g=++n,f=be();if(!f)return;let $=wt(f);if(!$.length){await Ne(a,{title:"Audiobook Creator",message:"Add at least one input text file first."});return}if(f.project.voicePath==="voice-mixed://prepared"){let N=$.filter(z=>{let re=fe(z);return!re||!Array.isArray(re.parts)||!re.parts.some(ge=>String(ge.text||"").trim())});if(N.length){await Ne(a,{title:"Prepare Required",message:`Mixed mode requires prepared parts for each chapter. Missing prepared script: ${oe(N[0])}`});return}}U(t,N=>{N.isGenerating=!0,ae(N,"Generation started."),N.queueRows.forEach(z=>{$.includes(z.sourcePath)&&(z.status="Queued",z.progressValue=0,z.progressLabel="0%",z.chunkInfo="Queued",z.eta="Queued",z.isRunning=!1)})});for(let N of $){let z=be().queueRows.find(te=>te.sourcePath===N);if(!z)continue;let re=z.fileName,ge=[["Preparing...",12,t.timings?.prepareMs||1e3,`Preparing ${re} with ${be().appConfig.modelRepoId}`],["Importing...",24,t.timings?.importMs||700,`Importing ${re}`],["Validating...",36,t.timings?.validateMs||900,"Validating voice and model"],["Generating...",84,t.timings?.generateMs||4200,"Generating audio"],["Finalizing...",96,t.timings?.finalizeMs||1e3,"Finalizing output files"]];for(let[te,pe,Oe,ze]of ge){if(g!==n)return;U(t,je=>{let we=je.queueRows.find(Ke=>Ke.id===z.id);we&&(we.status=te,we.isRunning=!0,we.progressValue=pe,we.progressLabel=`${pe}%`,we.chunkInfo=ze,we.eta=te==="Generating..."?"ETA 00:04":te,ae(je,ze))}),await ra(Oe)}if(g!==n)return;U(t,te=>{let pe=te.queueRows.find(Oe=>Oe.id===z.id);pe&&(pe.status="Done",pe.isRunning=!1,pe.progressValue=100,pe.progressLabel="100%",pe.chunkInfo=te.project.voicePath==="voice-mixed://prepared"?"Prepared pipeline complete":"Completed",pe.eta="Done",pe.outputPath=Re(t,te).outputAudio,te.historyRows.unshift({fileName:pe.fileName,modelLabel:te.appConfig.localModelPreset,deviceLabel:(te.appConfig.preferDevice||"gpu").toUpperCase(),voiceLabel:kt(te,te.project.voicePath),durationLabel:"00:09",completedAt:qe()}),ae(te,`${pe.fileName} completed.`))})}U(t,N=>{N.isGenerating=!1,ae(N,"Generation finished.")})}function b(g){let f=be(),$=Re(t,f).outputAudio;r({audioSrc:$,trackTitle:oe(g||$),subtitle:"Audiobook Creator Demo Output",windowTitle:`ElvAmp - ${oe(g||$)}`}),U(t,N=>{N.playback.currentSrc=$,N.playback.currentLabel=oe(g||$),ae(N,`Playing ${oe(g||$)}`)})}function y(g){return U(t,f=>{let $=f.queueRows.find(N=>N.id===g);$&&($.status="Queued",$.progressValue=0,$.progressLabel="0%",$.chunkInfo="Queued",$.eta="Queued",$.isRunning=!1,$.outputPath="")}),ye()}function D(){n+=1,U(t,g=>{g.isGenerating=!1,g.queueRows.forEach(f=>{f.isRunning&&(f.status="Stopped",f.isRunning=!1,f.eta="Stopped",f.chunkInfo="Stopped by user")}),ae(g,"Generation stopped.")})}async function X(){let g=be(),f=String(g.voiceClone.cloneName||"").trim();if(!f){await Ne(a,{title:"Voice Cloning",message:"Enter a clone name first."});return}U(t,$=>{$.voiceClone.cloneList.unshift({name:f,createdAt:qe()}),$.voiceClone.recordingStatus=`Clone created: ${f}`,ae($,`Clone voice created: ${f}`)})}function ie(g,f){U(t,$=>{$.voiceClone[g]=f})}function q(g){return{recommendedTier:ua(g),checklist:ba(g)}}async function ce(g){let f=be(),$=await ca(t,f),N=pa($,f.project.voicePath);ue(g,{sourcePath:g,sourceSignature:`sig-${Date.now()}`,updatedAt:new Date().toISOString(),parts:N})}return{openSettings:i,newProject:c,openProject:l,saveProject:h,addFiles:m,removeInput:u,toggleUseAll:s,toggleInputSelection:k,selectInput:R,setMainTab:C,setQueueTab:L,setSettingsTab:o,updateOutputDir:H,browseOutputDir:K,changeVoice:E,playSample:T,setSpeed:_,setStylePreset:B,openPrepareFor:W,applyModelPreset:O,updateAppConfigField:I,saveSettings:Y,cancelSettings:w,downloadModelNow:M,refreshModelStatus:A,removeCache:se,updatePreparedDocument:ue,getPreparedDocument:fe,generate:ye,playQueueOutput:b,retryRow:y,stopGeneration:D,createClone:X,setVoiceCloneField:ie,getSettingsMeta:q,autoPrepare:ce}}function $t(e){return e.project.voicePath==="voice-mixed://prepared"?"Mixed mode: use Prepare Script to assign voice per part.":e.appConfig.localModelPreset==="kitten_tts"?"Kitten TTS uses built-in model voices only (no voice cloning). Select a model voice from the list above.":""}function ma(e){let t=e.appConfig.localModelPreset||"chatterbox_onnx";return t==="kitten_tts"?"AI Model: kitten-tts-mini-0.8":t==="qwen3_tts"?"AI Model: Qwen3 TTS":"AI Model: chatterbox-ONNX"}function ga(e){let t=e.project.settings||{};return`Chunk ${t.chunkMode||"auto"} (${t.minChars}-${t.maxChars}) | Pause ${t.chunkPauseMs}/${t.paragraphPauseMs}ms | ${e.appConfig.modelRepoId} | device:${String(e.appConfig.preferDevice||"gpu").toUpperCase()}`}function fa(e){let t=e.appConfig.localModelPreset||"chatterbox_onnx";return e.data.modelExamples?.[t]||e.data.modelExamples?.chatterbox_onnx||{}}function ha(e,t,a){let n=t.data.voices,r=t.project.voicePath,i=t.ui.queueTab||"queue",c=r==="voice-mixed://prepared",l=fa(t),h=(t.project.sourceTextFiles||[]).map(s=>{let k=t.queueRows.find(o=>o.sourcePath===s)||{isSelected:!0},C=t.preparedScriptsBySourcePath[String(s).toLowerCase()]?.parts?.filter(o=>String(o.text||"").trim()).length||0;return`
      <li class="abrel-list-item${t.ui.selectedInputPath===s?" is-selected":""}" data-input-row="${P(s)}">
        <input type="checkbox" data-input-check="${P(s)}" ${t.useAllInputFiles?"disabled":""} ${k.isSelected!==!1?"checked":""}>
        <div class="abrel-icon-cell">&#xE160;</div>
        <div class="abrel-list-item-meta">
          <div class="abrel-list-item-name">${P(oe(s))}</div>
          <div class="abrel-list-item-sub">${c?`Prepared: ${C} part(s)${!1?" (stale)":""}`:P(s)}</div>
        </div>
        ${c?`<button type="button" class="abrel-list-action" data-prepare="${P(s)}">Prepare</button>`:""}
        <button type="button" class="abrel-icon-btn" data-remove-input="${P(s)}">&#xE74D;</button>
      </li>`}).join(""),m=t.queueRows.map(s=>`
    <tr>
      <td>${P(s.fileName)}</td>
      <td>
        <div>${P(s.status)}</div>
        <div class="abrel-progress"><span style="width:${s.progressValue||0}%"></span></div>
      </td>
      <td>${P(s.chunkInfo||"")}</td>
      <td>${P(s.eta||"")}</td>
      <td class="abrel-inline-actions">
        <button type="button" class="abrel-btn small" data-retry-row="${P(s.id)}">Retry</button>
        <button type="button" class="abrel-btn small" data-play-row="${P(s.sourcePath)}" ${s.status!=="Done"?"disabled":""}>Play</button>
      </td>
    </tr>
  `).join(""),u=t.historyRows.map(s=>`
    <tr>
      <td>${P(s.fileName)}</td>
      <td>${P(s.modelLabel)}</td>
      <td>${P(s.deviceLabel)}</td>
      <td>${P(s.voiceLabel)}</td>
      <td>${P(s.durationLabel)}</td>
      <td>${P(s.completedAt)}</td>
    </tr>`).join("");e.innerHTML=`
    <div class="abrel-green-header">
      <img src="${t.data.icons.app}" alt="">
      <div class="abrel-green-header-title">Audiobook Creator</div>
      <div class="abrel-actions">
        <button type="button" class="abrel-head-btn" data-new-project><img src="${t.data.icons.newProject}" alt="">New Project</button>
        <div class="abrel-head-sep"></div>
        <button type="button" class="abrel-head-btn" data-open-project><img src="${t.data.icons.openProject}" alt="">Open Project</button>
        <div class="abrel-head-sep"></div>
        <button type="button" class="abrel-head-btn" data-save-project><img src="${t.data.icons.save}" alt="">Save</button>
        <div class="abrel-head-sep"></div>
        <button type="button" class="abrel-head-btn" data-open-settings><img src="${t.data.icons.settings}" alt="">Settings</button>
      </div>
    </div>
    <div class="abrel-main-body">
      <div class="abrel-tab-strip">
        <button type="button" class="abrel-tab-btn is-active">Create Audiobook</button>
        <button type="button" class="abrel-tab-btn" data-main-tab="voice-cloning">Voice Cloning</button>
      </div>
      <div class="abrel-grid-top">
        <section class="abrel-card">
          <h3>Project Details</h3>
          <div class="abrel-section-block">
            <label class="abrel-label">Project Name</label>
            <div class="abrel-split-actions">
              <select class="abrel-select" data-project-select>
                <option selected>${P(t.project.name||"New Audiobook Project")}</option>
              </select>
              <button type="button" class="abrel-btn" data-new-project-inline>New</button>
            </div>
          </div>
          <hr class="abrel-sep">
          <div class="abrel-section-block">
            <div class="abrel-input-toolbar">
              <div class="abrel-section-title">Input Files</div>
              <button type="button" class="abrel-btn" data-add-files>Add Files</button>
            </div>
            <label class="abrel-checkbox"><input type="checkbox" data-use-all ${t.useAllInputFiles?"checked":""}>Use all imported files</label>
            <ul class="abrel-list abrel-list--fill">${h||'<li class="abrel-list-item"><div></div><div class="abrel-icon-cell">&#xE160;</div><div class="abrel-list-item-name abrel-muted">No input files loaded.</div></li>'}</ul>
          </div>
          <div class="abrel-hidden">
            <label class="abrel-label">Output Folder</label>
            <div class="abrel-row"><input class="abrel-field" value="${P(t.project.outputDir)}"><button class="abrel-btn">Browse</button></div>
          </div>
        </section>
        <section class="abrel-card">
          <h3>Voice Settings</h3>
          <div class="abrel-section-block">
            <label class="abrel-label">Narrator Voice</label>
            <div class="abrel-split-actions">
              <select class="abrel-select" data-voice-select>
                ${n.map(s=>`<option value="${P(s.path)}" ${s.path===r?"selected":""}>${P(s.display)}</option>`).join("")}
              </select>
              <button type="button" class="abrel-btn" data-change-voice>Change</button>
            </div>
            <div class="abrel-split-actions">
              <button type="button" class="abrel-btn" data-play-sample ${r==="voice-mixed://prepared"?"disabled":""}>Play Sample</button>
              <div class="abrel-note${$t(t)?"":" abrel-hidden"}" data-voice-note>${P($t(t))}</div>
            </div>
          </div>
          <hr class="abrel-sep">
          <div class="abrel-section-block">
            <label class="abrel-label">Speaking Style</label>
            <select class="abrel-select" data-style-preset>
              <option value="standard" ${(t.project.settings.stylePresetKey||"standard")==="standard"?"selected":""}>Standard</option>
              <option value="expressive" ${(t.project.settings.stylePresetKey||"")==="expressive"?"selected":""}>Expressive</option>
              <option value="calm" ${(t.project.settings.stylePresetKey||"")==="calm"?"selected":""}>Calm</option>
            </select>
            <div class="abrel-range-row">
              <div>Speech Speed</div>
              <input type="range" min="0.5" max="1.5" step="0.1" value="${Number(t.project.settings.atempo||1).toFixed(1)}" data-speed-slider>
              <div data-speed-label>${Number(t.project.settings.atempo||1).toFixed(1)}x</div>
            </div>
            <div class="abrel-meta-panel">
              <div>${P(ma(t))}</div>
              <div class="abrel-note">${P(ga(t))}</div>
              <div class="abrel-note">Example set: ${P(l.label||"Default")} | ${P(oe(l.inputText||""))} -> ${P(oe(l.outputAudio||""))} + ${P(oe(l.outputSubtitle||""))}</div>
              <div class="abrel-split-actions">
                <div>Device</div>
                <select class="abrel-select abrel-select--compact" data-device-select>
                  <option value="auto" ${t.appConfig.preferDevice==="auto"?"selected":""}>auto</option>
                  <option value="cpu" ${t.appConfig.preferDevice==="cpu"?"selected":""}>cpu</option>
                  <option value="gpu" ${t.appConfig.preferDevice==="gpu"?"selected":""}>gpu</option>
                </select>
              </div>
              <div class="abrel-output-btns">
                <a class="abrel-btn" href="${P(l.outputAudio||"#")}" target="_blank" rel="noopener noreferrer">Open WAV</a>
                <a class="abrel-btn" href="${P(l.outputSubtitle||"#")}" target="_blank" rel="noopener noreferrer">Open ASS</a>
                <button type="button" class="abrel-btn" data-open-settings>Model Controls</button>
                <button type="button" class="abrel-btn" data-open-settings>Advanced Settings</button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section class="abrel-card abrel-queue-card">
        <h3>Job Queue</h3>
        <div class="abrel-queue-wrap">
          <div class="abrel-subtabs">
            <button type="button" class="abrel-subtab ${i==="queue"?"is-active":""}" data-queue-tab="queue">Queue</button>
            <button type="button" class="abrel-subtab ${i==="history"?"is-active":""}" data-queue-tab="history">History</button>
          </div>
          <div class="abrel-table-scroll">
            ${i==="queue"?`
              <table class="abrel-table">
                <thead><tr><th>File / Chapter</th><th>Status</th><th>Chunk Info</th><th>ETA</th><th>Action</th></tr></thead>
                <tbody>${m||'<tr><td colspan="5" class="abrel-muted">No queue rows.</td></tr>'}</tbody>
              </table>
            `:`
              <table class="abrel-table">
                <thead><tr><th>File / Chapter</th><th>Model</th><th>Device</th><th>Voice</th><th>Duration</th><th>Completed</th></tr></thead>
                <tbody>${u||'<tr><td colspan="6" class="abrel-muted">No history rows yet.</td></tr>'}</tbody>
              </table>
            `}
          </div>
          <div class="abrel-queue-footer">
            <label class="abrel-checkbox"><input type="checkbox" data-auto-clear>Auto clear completed jobs</label>
            <div class="abrel-inline-actions">
              <button type="button" class="abrel-btn" data-generate-stop>${t.isGenerating?"Stop":"Generate"}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
    <div class="abrel-statusbar"><div>${P(t.statusText)}</div><div>${P(t.runtimeFooter)}</div></div>
  `,e.querySelectorAll("[data-open-settings]").forEach(s=>s.addEventListener("click",a.openSettings)),e.querySelector("[data-new-project]")?.addEventListener("click",a.newProject),e.querySelector("[data-new-project-inline]")?.addEventListener("click",a.newProject),e.querySelector("[data-open-project]")?.addEventListener("click",a.openProject),e.querySelector("[data-save-project]")?.addEventListener("click",()=>a.saveProject(!1)),e.querySelector("[data-add-files]")?.addEventListener("click",a.addFiles),e.querySelector("[data-use-all]")?.addEventListener("change",s=>a.toggleUseAll(s.currentTarget.checked)),e.querySelectorAll("[data-input-check]").forEach(s=>s.addEventListener("change",k=>a.toggleInputSelection(s.getAttribute("data-input-check"),k.currentTarget.checked))),e.querySelectorAll("[data-input-row]").forEach(s=>s.addEventListener("click",()=>a.selectInput(s.getAttribute("data-input-row")))),e.querySelectorAll("[data-remove-input]").forEach(s=>s.addEventListener("click",k=>{k.stopPropagation(),a.removeInput(s.getAttribute("data-remove-input"))})),e.querySelectorAll("[data-prepare]").forEach(s=>s.addEventListener("click",k=>{k.stopPropagation(),a.openPrepareFor(s.getAttribute("data-prepare"))})),e.querySelector("[data-voice-select]")?.addEventListener("change",s=>a.changeVoice(s.currentTarget.value)),e.querySelector("[data-change-voice]")?.addEventListener("click",()=>{let s=e.querySelector("[data-voice-select]");a.changeVoice(s.value)}),e.querySelector("[data-play-sample]")?.addEventListener("click",a.playSample),e.querySelector("[data-style-preset]")?.addEventListener("change",s=>a.setStylePreset(s.currentTarget.value)),e.querySelector("[data-speed-slider]")?.addEventListener("input",s=>a.setSpeed(s.currentTarget.value)),e.querySelector("[data-device-select]")?.addEventListener("change",s=>a.updateAppConfigField("preferDevice",s.currentTarget.value)),e.querySelectorAll("[data-main-tab]").forEach(s=>s.addEventListener("click",()=>a.setMainTab(s.getAttribute("data-main-tab")))),e.querySelectorAll("[data-queue-tab]").forEach(s=>s.addEventListener("click",()=>a.setQueueTab(s.getAttribute("data-queue-tab")))),e.querySelectorAll("[data-retry-row]").forEach(s=>s.addEventListener("click",()=>a.retryRow(s.getAttribute("data-retry-row")))),e.querySelectorAll("[data-play-row]").forEach(s=>s.addEventListener("click",()=>a.playQueueOutput(s.getAttribute("data-play-row")))),e.querySelector("[data-generate-stop]")?.addEventListener("click",()=>t.isGenerating?a.stopGeneration():a.generate())}function va(e,t,a){let n=["Warm Narration","Dialogue Style","Neutral Reading","Coverage Check"];e.innerHTML=`
    <div class="abrel-green-header">
      <img src="${t.data.icons.app}" alt="">
      <div class="abrel-green-header-title">Audiobook Creator</div>
      <div class="abrel-actions">
        <button type="button" class="abrel-head-btn" data-back-main><img src="${t.data.icons.openProject}" alt="">Back</button>
      </div>
    </div>
    <div class="abrel-main-body">
      <div class="abrel-tab-strip">
        <button type="button" class="abrel-tab-btn" data-main-tab="create">Create Audiobook</button>
        <button type="button" class="abrel-tab-btn is-active">Voice Cloning</button>
      </div>
      <div class="abrel-columns abrel-columns--single">
        <section class="abrel-card">
          <div class="abrel-voice-clone-grid">
            <div class="abrel-section-title">Create Voice Clone</div>
            <div class="abrel-note">Record your own voice or import sample audio. Use a clean 10s-60s speech sample for better cloning.</div>
            <div class="abrel-form-grid abrel-form-grid--recording">
              <div>Prepared Script</div>
              <select class="abrel-select" data-prepared-script>${n.map((r,i)=>`<option value="${i}">${r}</option>`).join("")}</select>
              <button type="button" class="abrel-btn">Start Recording</button>
              <button type="button" class="abrel-btn">Stop</button>
              <div>${P(t.voiceClone.recordingTimer)}</div>
            </div>
            <textarea class="abrel-textarea" readonly>This is a voice sample for audiobook narration. I speak with a calm pace, clear diction, and steady volume from start to finish.</textarea>
            <div class="abrel-form-grid abrel-form-grid--meter">
              <div>Mic Level</div>
              <progress max="100" value="0"></progress>
              <div class="abrel-note">${P(t.voiceClone.recordingStatus)}</div>
            </div>
            <div class="abrel-form-grid abrel-form-grid--sample">
              <div>Sample Audio</div>
              <input class="abrel-field" value="${P(t.voiceClone.sampleAudioPath)}" data-clone-sample>
              <button type="button" class="abrel-btn">Browse</button>
              <button type="button" class="abrel-btn">Convert to WAV</button>
            </div>
            <div class="abrel-form-grid abrel-form-grid--clone">
              <div>Clone Name</div>
              <input class="abrel-field" value="${P(t.voiceClone.cloneName)}" data-clone-name>
              <button type="button" class="abrel-btn primary" data-create-clone>Create Clone Voice</button>
              <button type="button" class="abrel-btn">Refresh List</button>
            </div>
            <div class="abrel-form-grid abrel-form-grid--prompt">
              <div>Qwen Style Prompt</div>
              <input class="abrel-field" value="${P(t.voiceClone.qwenPrompt)}" data-qwen-prompt>
              <button type="button" class="abrel-btn">Generate Qwen Prompt Clone</button>
            </div>
          </div>
        </section>
        <section class="abrel-card">
          <div class="abrel-section-title">Available Clone Voices</div>
          <ul class="abrel-list abrel-list--fill">
            ${(t.voiceClone.cloneList||[]).map(r=>`<li class="abrel-list-item"><div></div><div class="abrel-icon-cell">&#xE13D;</div><div class="abrel-list-item-meta"><div class="abrel-list-item-name">${P(r.name)}</div><div class="abrel-list-item-sub">${P(r.createdAt)}</div></div></li>`).join("")||'<li class="abrel-list-item"><div></div><div class="abrel-icon-cell">&#xE13D;</div><div class="abrel-list-item-name abrel-muted">No clone voices yet.</div></li>'}
          </ul>
        </section>
      </div>
    </div>
    <div class="abrel-statusbar"><div>${P(t.statusText)}</div><div>${P(t.runtimeFooter)}</div></div>
  `,e.querySelector("[data-back-main]")?.addEventListener("click",()=>a.setMainTab("create")),e.querySelector("[data-main-tab='create']")?.addEventListener("click",()=>a.setMainTab("create")),e.querySelector("[data-clone-name]")?.addEventListener("input",r=>a.setVoiceCloneField("cloneName",r.currentTarget.value)),e.querySelector("[data-clone-sample]")?.addEventListener("input",r=>a.setVoiceCloneField("sampleAudioPath",r.currentTarget.value)),e.querySelector("[data-qwen-prompt]")?.addEventListener("input",r=>a.setVoiceCloneField("qwenPrompt",r.currentTarget.value)),e.querySelector("[data-create-clone]")?.addEventListener("click",a.createClone)}function Tt(e,t,a){if($e(),e.className="abrel-root abrel-main-root",t.ui.mainTab==="voice-cloning"){va(e,t,a);return}ha(e,t,a)}function xa(){return[{key:"auto",label:"Auto (Recommended)",repo:"Qwen/Qwen3-TTS-12Hz-1.7B-Base"},{key:"qwen_py_17b",label:"Qwen3 1.7B Base (Python Worker)",repo:"Qwen/Qwen3-TTS-12Hz-1.7B-Base"},{key:"qwen_py_17b_customvoice",label:"Qwen3 1.7B CustomVoice (Python Worker)",repo:"Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"},{key:"qwen_py_06b",label:"Qwen3 0.6B Base (Python Worker)",repo:"Qwen/Qwen3-TTS-12Hz-0.6B-Base"},{key:"qwen_py_17b_voicedesign",label:"Qwen3 1.7B VoiceDesign (Python Worker)",repo:"Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign"}]}function Pt(e,t,a){$e(),e.className="abrel-root";let n=t.workingAppConfig,r=a.getSettingsMeta(t),i=t.data.modelPresets,c=n.localModelPreset==="qwen3_tts";e.innerHTML=`
    <div class="abrel-tab-strip">
      <button type="button" class="abrel-tab-btn ${t.ui.settingsTab==="simple"?"is-active":""}" data-settings-tab="simple">Simple</button>
      <button type="button" class="abrel-tab-btn ${t.ui.settingsTab==="advanced"?"is-active":""}" data-settings-tab="advanced">Advanced</button>
    </div>
    <div class="abrel-content">
      ${t.ui.settingsTab==="simple"?`
        <fieldset class="abrel-groupbox">
          <legend>Runtime Settings</legend>
          <div class="abrel-form-grid">
            <label>Default Output Folder</label>
            <input class="abrel-field" value="${P(n.defaultOutputDir||"output")}" data-field="defaultOutputDir">
            <button type="button" class="abrel-btn">Browse</button>

            <label>Model Preset</label>
            <select class="abrel-select" data-model-preset>
              ${i.map(l=>`<option value="${l.key}" ${l.key===n.localModelPreset?"selected":""}>${P(l.label)}</option>`).join("")}
            </select>
            <button type="button" class="abrel-btn" data-open-advanced>Settings</button>
          </div>
          ${c?`<div class="abrel-row" style="margin-top:10px"><div style="width:170px">Qwen Variant</div><select class="abrel-select" data-field="modelRepoId">${xa().map(l=>`<option value="${P(l.repo)}" ${l.repo.toLowerCase()===String(n.modelRepoId||"").toLowerCase()?"selected":""}>${P(l.label)}</option>`).join("")}</select><div></div></div>`:""}
          <div class="abrel-checklist" style="margin-top:12px">
            <label class="abrel-checkbox"><input type="checkbox" data-field="autoDownloadModel" ${n.autoDownloadModel?"checked":""}>Auto-download model if missing</label>
            <label class="abrel-checkbox"><input type="checkbox" data-field="autoRemoveCompletedInputFiles" ${n.autoRemoveCompletedInputFiles?"checked":""}>Auto-remove completed input files after generation</label>
            <label class="abrel-checkbox"><input type="checkbox" data-field="generateSrtSubtitles" ${n.generateSrtSubtitles?"checked":""}>Generate .srt subtitle file for each output audio</label>
            <label class="abrel-checkbox"><input type="checkbox" data-field="generateAssSubtitles" ${n.generateAssSubtitles?"checked":""}>Generate .ass subtitle file for each output audio</label>
          </div>
          <div style="margin-top:16px">
            <div>Recommended</div>
            <div class="abrel-note">${P(r.recommendedTier)}</div>
            <div style="margin-top:10px">Checklist</div>
            <div class="abrel-checklist">
              ${r.checklist.map(l=>`<label class="abrel-checkbox"><input type="checkbox" disabled ${l.checked?"checked":""}>${P(l.label)}</label>`).join("")}
            </div>
          </div>
          <div class="abrel-inline-actions" style="margin-top:18px">
            <button type="button" class="abrel-btn" data-download-model>Download Model Now</button>
            <button type="button" class="abrel-btn" data-refresh-model>Refresh</button>
            <button type="button" class="abrel-btn" data-remove-cache>Remove Cache</button>
          </div>
          <div class="abrel-note" style="margin-top:18px">Idle</div>
          <div class="abrel-note">No active download</div>
        </fieldset>
      `:`
        <div class="abrel-columns">
          <fieldset class="abrel-groupbox">
            <legend>Local Model Settings</legend>
            <div class="abrel-form-grid two">
              <label>Backend Mode</label>
              <select class="abrel-select" data-field="backendMode">
                <option value="local" ${n.backendMode==="local"?"selected":""}>local</option>
                <option value="api_openai" ${n.backendMode==="api_openai"?"selected":""}>api_openai</option>
                <option value="api_alibaba" ${n.backendMode==="api_alibaba"?"selected":""}>api_alibaba</option>
              </select>
              <label>Model Repo</label>
              <input class="abrel-field" value="${P(n.modelRepoId||"")}" data-field="modelRepoId">
              <label>Tokenizer Repo</label>
              <input class="abrel-field" value="${P(n.additionalModelRepoId||"")}" data-field="additionalModelRepoId">
              <label>Model Cache</label>
              <input class="abrel-field" value="${P(n.modelCacheDir||"models")}" data-field="modelCacheDir">
              <label>Device</label>
              <select class="abrel-select" data-field="preferDevice">
                <option value="gpu" ${n.preferDevice==="gpu"?"selected":""}>gpu</option>
                <option value="cpu" ${n.preferDevice==="cpu"?"selected":""}>cpu</option>
                <option value="auto" ${n.preferDevice==="auto"?"selected":""}>auto</option>
              </select>
            </div>
          </fieldset>
          <fieldset class="abrel-groupbox">
            <legend>API Settings</legend>
            <div class="abrel-form-grid two">
              <label>Provider</label>
              <select class="abrel-select" data-field="apiProvider">
                <option value="openai" ${n.apiProvider==="openai"?"selected":""}>openai</option>
                <option value="alibaba" ${n.apiProvider==="alibaba"?"selected":""}>alibaba</option>
              </select>
              <label>API Model ID</label>
              <input class="abrel-field" value="${P(n.apiModelId||"")}" data-field="apiModelId">
              <label>API Voice</label>
              <input class="abrel-field" value="${P(n.apiVoice||"")}" data-field="apiVoice">
            </div>
          </fieldset>
        </div>
        <div class="abrel-columns" style="margin-top:14px">
          <fieldset class="abrel-groupbox">
            <legend>LLM Prep Settings</legend>
            <div class="abrel-form-grid two">
              <label>LLM Provider</label>
              <select class="abrel-select" data-field="llmPrepProvider">
                <option value="local" ${n.llmPrepProvider==="local"?"selected":""}>local</option>
                <option value="openai" ${n.llmPrepProvider==="openai"?"selected":""}>openai</option>
                <option value="alibaba" ${n.llmPrepProvider==="alibaba"?"selected":""}>alibaba</option>
              </select>
              <label>Split Model</label>
              <input class="abrel-field" value="${P(n.llmPrepSplitModel||"gpt-5.2")}" data-field="llmPrepSplitModel">
              <label>Instruction Model</label>
              <input class="abrel-field" value="${P(n.llmPrepInstructionModel||"gpt-5.1")}" data-field="llmPrepInstructionModel">
            </div>
          </fieldset>
          <fieldset class="abrel-groupbox">
            <legend>Advanced Toggles</legend>
            <div class="abrel-checklist">
              <label class="abrel-checkbox"><input type="checkbox" data-field="llmPrepUseSeparateModels" ${n.llmPrepUseSeparateModels?"checked":""}>Use separate split/instruction models</label>
              <label class="abrel-checkbox"><input type="checkbox" data-field="offlineMode" ${n.offlineMode?"checked":""}>Offline mode</label>
            </div>
          </fieldset>
        </div>
      `}
      <div class="abrel-settings-actions">
        <button type="button" class="abrel-btn" data-cancel-settings>Cancel</button>
        <button type="button" class="abrel-btn primary" data-save-settings>Save Settings</button>
      </div>
    </div>
  `,e.querySelectorAll("[data-settings-tab]").forEach(l=>l.addEventListener("click",()=>a.setSettingsTab(l.getAttribute("data-settings-tab")))),e.querySelector("[data-open-advanced]")?.addEventListener("click",()=>a.setSettingsTab("advanced")),e.querySelector("[data-model-preset]")?.addEventListener("change",l=>a.applyModelPreset(l.currentTarget.value)),e.querySelectorAll("[data-field]").forEach(l=>{let h=l.getAttribute("data-field"),m=()=>a.updateAppConfigField(h,l.type==="checkbox"?l.checked:l.value);l.addEventListener(l.type==="checkbox"?"change":"input",m)}),e.querySelector("[data-download-model]")?.addEventListener("click",a.downloadModelNow),e.querySelector("[data-refresh-model]")?.addEventListener("click",a.refreshModelStatus),e.querySelector("[data-remove-cache]")?.addEventListener("click",a.removeCache),e.querySelector("[data-cancel-settings]")?.addEventListener("click",a.cancelSettings),e.querySelector("[data-save-settings]")?.addEventListener("click",()=>a.saveSettings(!0))}function ya(e){return e.data.voices.filter(t=>!t.synthetic)}function wa(e,t,a){let n=a.getPreparedDocument(t.sourcePath);if(n)return JSON.parse(JSON.stringify(n));let r=[{id:"part-0",order:0,speakerTag:"Narrator",voicePath:"",instruction:"",text:t.sourceText,locked:!1,disableAutoSfxDetection:!1,soundEffectPrompt:""}];return{sourcePath:t.sourcePath,sourceSignature:t.sourceSignature,updatedAt:new Date().toISOString(),parts:r}}function ka(e){let t=new Set,a=[];return(e.parts||[]).forEach(n=>{n.voicePath&&!t.has(n.voicePath)&&(t.add(n.voicePath),a.push(n.voicePath))}),a}function xe(e,t,a,n){$e(),e.className="abrel-root";let r=wa(t,a,n),i=Math.min(a.selectedIndex||0,Math.max(0,r.parts.length-1)),c=r.parts[i],l=ya(t),h=ka(r);e.innerHTML=`
    <div class="abrel-content" style="background:#f2f2f2;flex:1">
      <div class="abrel-script-top">
        <div>
          <div style="font-size:15px;font-weight:600">Prepare Script: ${P(oe(a.sourcePath||"test.txt"))}</div>
          <div class="abrel-note">Ready: provider=${P(t.appConfig.llmPrepProvider||"openai")}, split=${P(t.appConfig.llmPrepSplitModel||"gpt-5.2")} (instruction ${t.appConfig.llmPrepUseSeparateModels?`enabled: ${P(t.appConfig.llmPrepInstructionModel||"gpt-5.1")}`:"disabled for this model"}).</div>
        </div>
        <div class="abrel-script-actions">
          <button type="button" class="abrel-btn" data-auto-prepare>Auto Prepare (LLM)</button>
          <button type="button" class="abrel-btn" data-resplit>Re-split</button>
        </div>
      </div>
      <div class="abrel-script-body">
        <section class="abrel-script-left">
          <div class="abrel-part-list">
            ${r.parts.map((u,s)=>`
              <article class="abrel-part-card ${s===i?"is-active":""}" data-select-part="${s}">
                <div class="abrel-part-head">
                  <span class="abrel-pill">${String(s).padStart(2,"0")}</span>
                  <span class="abrel-pill" style="background:#4f8d8d">${P(u.speakerTag||"Narrator")}</span>
                  <button type="button" class="abrel-voice-chip" data-default-voice="${s}">${u.voicePath?P(oe(u.voicePath).replace(/\.wav$/i,"")):"Default Voice"}</button>
                  <button type="button" class="abrel-icon-btn" data-delete-part="${s}">&#xE74D;</button>
                </div>
                <textarea class="abrel-part-text" data-part-text="${s}">${P(u.text||"")}</textarea>
              </article>
            `).join("")}
          </div>
        </section>
        <aside class="abrel-script-right">
          <div class="abrel-section-title">Selected Part</div>
          <div class="abrel-row"><span class="abrel-pill">${String(i).padStart(2,"0")}</span><span class="abrel-pill" style="background:#4f8d8d">${P(c.speakerTag||"Narrator")}</span></div>
          <div style="margin-top:16px">Voice</div>
          <select class="abrel-select" data-inspector-voice>
            <option value="">(Use project default voice)</option>
            ${l.map(u=>`<option value="${P(u.path)}" ${u.path===c.voicePath?"selected":""}>${P(u.display)}</option>`).join("")}
          </select>
          <div style="margin-top:14px" class="abrel-note">Recent Voices</div>
          <div class="abrel-recent-voices">
            ${h.map(u=>`<button type="button" class="abrel-chip-btn" data-recent-voice="${P(u)}">${P(oe(u).replace(/\.wav$/i,""))}</button>`).join("")||'<span class="abrel-note">No recent voices</span>'}
          </div>
          <div class="abrel-inline-actions" style="margin-top:16px">
            <button type="button" class="abrel-btn" data-add-below>+ Add Below</button>
            <button type="button" class="abrel-btn" data-split-here>Split Here</button>
          </div>
        </aside>
      </div>
      <div class="abrel-right-actions">
        <button type="button" class="abrel-btn" data-save-only>Save</button>
        <button type="button" class="abrel-btn primary" data-save-close>Save &amp; Close</button>
      </div>
      <div class="abrel-statusbar" style="margin:8px -14px -12px"> <div>${r.parts.length} part(s). Empty parts are skipped during generation.</div><div></div></div>
    </div>
  `;function m(){let u=JSON.parse(JSON.stringify(r));u.parts=u.parts.map((k,R)=>{let C=e.querySelector(`[data-part-text="${R}"]`);return{...k,order:R,text:C?C.value:k.text}});let s=e.querySelector("[data-inspector-voice]");return u.parts[i].voicePath=s?s.value:u.parts[i].voicePath,u.updatedAt=new Date().toISOString(),u}e.querySelectorAll("[data-select-part]").forEach(u=>u.addEventListener("click",()=>{a.selectedIndex=Number(u.getAttribute("data-select-part")),xe(e,t,a,n)})),e.querySelector("[data-inspector-voice]")?.addEventListener("change",()=>{let u=m();n.updatePreparedDocument(a.sourcePath,u),xe(e,t,a,n)}),e.querySelectorAll("[data-recent-voice]").forEach(u=>u.addEventListener("click",()=>{e.querySelector("[data-inspector-voice]").value=u.getAttribute("data-recent-voice");let s=m();n.updatePreparedDocument(a.sourcePath,s),xe(e,t,a,n)})),e.querySelectorAll("[data-default-voice]").forEach(u=>u.addEventListener("click",s=>s.preventDefault())),e.querySelectorAll("[data-delete-part]").forEach(u=>u.addEventListener("click",s=>{if(s.stopPropagation(),r.parts.length<=1)return;let k=Number(u.getAttribute("data-delete-part"));r.parts.splice(k,1),r.parts.forEach((R,C)=>{R.order=C}),n.updatePreparedDocument(a.sourcePath,r),a.selectedIndex=Math.max(0,k-1),xe(e,t,a,n)})),e.querySelector("[data-add-below]")?.addEventListener("click",()=>{let u=m();u.parts.splice(i+1,0,{id:`part-${Date.now()}`,order:i+1,speakerTag:c.speakerTag||"Narrator",voicePath:c.voicePath||"",instruction:"",text:"",locked:!1,disableAutoSfxDetection:!1,soundEffectPrompt:""}),u.parts.forEach((s,k)=>{s.order=k}),n.updatePreparedDocument(a.sourcePath,u),a.selectedIndex=i+1,xe(e,t,a,n)}),e.querySelector("[data-split-here]")?.addEventListener("click",()=>{let u=m(),s=u.parts[i],k=String(s.text||""),R=Math.max(1,Math.floor(k.length/2));s.text=k.slice(0,R).trim(),u.parts.splice(i+1,0,{...s,id:`part-${Date.now()}`,order:i+1,text:k.slice(R).trim()}),u.parts.forEach((C,L)=>{C.order=L}),n.updatePreparedDocument(a.sourcePath,u),a.selectedIndex=i+1,xe(e,t,a,n)}),e.querySelector("[data-auto-prepare]")?.addEventListener("click",async()=>{await n.autoPrepare(a.sourcePath),xe(e,t,a,n)}),e.querySelector("[data-resplit]")?.addEventListener("click",async()=>{await n.autoPrepare(a.sourcePath),xe(e,t,a,n)}),e.querySelector("[data-save-only]")?.addEventListener("click",()=>{n.updatePreparedDocument(a.sourcePath,m())}),e.querySelector("[data-save-close]")?.addEventListener("click",()=>{n.updatePreparedDocument(a.sourcePath,m());let u=n.context?.getActiveWindowId?.();u&&n.context.closeWindow(u)})}function Sa(e){let a=[".abrel-main-body",".abrel-table-scroll",".abrel-list",".abrel-part-list",".abrel-script-left",".abrel-script-right"].flatMap(n=>[...e.querySelectorAll(n)].map((r,i)=>({selector:n,index:i,top:r.scrollTop,left:r.scrollLeft})));return{windowTop:window.scrollY,windowLeft:window.scrollX,rootTop:e.scrollTop,rootLeft:e.scrollLeft,nodes:a}}function $a(e,t){if(!t)return;let a=()=>{e.scrollTop=t.rootTop||0,e.scrollLeft=t.rootLeft||0,window.scrollTo(t.windowLeft||0,t.windowTop||0),(t.nodes||[]).forEach(n=>{let r=e.querySelectorAll(n.selector)[n.index];r&&(r.scrollTop=n.top,r.scrollLeft=n.left)})};a(),window.requestAnimationFrame(a)}async function Ze(e,t,a,n,r={}){$e(),e.className="abrel-root",e.innerHTML='<div class="abrel-loading">Loading Audiobook Creator release UI...</div>';let i=await ft(t),c=St(a,t,e);c.context=a;async function l(s){if(!s||!s.sourcePath)return s;let R=be()?.appConfig?.localModelPreset||"chatterbox_onnx",C=t?.modelExamples?.[R],L=await fetch(C?.inputText||t.artifacts?.inputText||"assets/demo/audiobook/test.txt",{cache:"no-store"}),o=L.ok?await L.text():"";return{selectedIndex:0,sourceSignature:`sig-${o.length}`,sourceText:o,...s}}let h=await l(r);function m(){let s=Sa(e),k=be();n(e,k,h,c),$a(e,s)}let u=ht(()=>m());return m(),e.addEventListener("DOMNodeRemoved",()=>u(),{once:!0}),e}function At(e,t={},a){let n=document.createElement("div");return Ze(n,e.config.audiobookDemo||{},e,(r,i,c,l)=>{Tt(r,i,l)},t),n}function Et(e,t={},a){let n=document.createElement("div");return Ze(n,e.config.audiobookDemo||{},e,(r,i,c,l)=>{Pt(r,i,l)},t),n}function Ct(e,t={},a){let n=document.createElement("div");return Ze(n,e.config.audiobookDemo||{},e,(r,i,c,l)=>{xe(r,i,c,l)},t),n}var Ta=`
  :host {
    display: block;
    height: 100%;
    color: #000;
    font-family: "Segoe UI", Tahoma, sans-serif;
    font-size: 12px;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  button, input, textarea, select {
    font: inherit;
  }

  .app-shell {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #f0f0f0;
    overflow: hidden;
    user-select: none;
  }

  .section-icon { width: 13px; height: 13px; vertical-align: middle; }
  .tb-icon { width: 12px; height: 12px; }

  .menubar {
    background: #f0f0f0;
    border-bottom: 1px solid #c0c0c0;
    display: flex;
    align-items: center;
    height: 22px;
    padding: 0 4px;
    flex-shrink: 0;
  }

  .menubar-item {
    padding: 2px 8px;
    cursor: pointer;
    border-radius: 2px;
  }

  .menubar-item:hover { background: #d6e4f7; }

  .toolbar {
    background: #f0f0f0;
    border-bottom: 1px solid #c0c0c0;
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 6px;
    gap: 2px;
    flex-shrink: 0;
  }

  .tb-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    background: #e8e8e8;
    border: 1px solid #bbb;
    border-radius: 3px;
    cursor: pointer;
    font-size: 12px;
    color: #000;
    height: 26px;
    transition: background 0.1s;
    white-space: nowrap;
  }

  .tb-btn:hover { background: #d6e4f7; border-color: #7eb4ea; }
  .tb-btn:active { background: #c8d8ec; }
  .tb-btn:disabled { opacity: 0.5; cursor: default; }
  .tb-btn.start { background: #dff0d8; border-color: #3c763d; color: #2d5a1b; font-weight: 600; }
  .tb-btn.stop { background: #f2dede; border-color: #a94442; color: #a94442; font-weight: 600; }
  .tb-sep { width: 1px; background: #bbb; height: 22px; margin: 0 4px; }

  .statusstrip {
    background: #e8e8e8;
    border-bottom: 1px solid #c0c0c0;
    height: 20px;
    display: flex;
    align-items: center;
    padding: 0 10px;
    gap: 4px;
    font-size: 11.5px;
    flex-shrink: 0;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
  }

  .ss-sep { color: #bbb; margin: 0 2px; }
  .ss-label { font-weight: 600; }
  .ss-val { color: #1a3a5c; }
  .ss-ok { color: #2d7a1b; font-weight: 600; }
  .ss-warn { color: #a94442; font-weight: 600; }

  .tabbar {
    background: #f0f0f0;
    border-bottom: 2px solid #c0c0c0;
    display: flex;
    align-items: flex-end;
    padding: 6px 8px 0;
    gap: 2px;
    flex-shrink: 0;
  }

  .tab {
    padding: 5px 16px 5px;
    border: 1px solid #c0c0c0;
    border-bottom: none;
    border-radius: 3px 3px 0 0;
    cursor: pointer;
    background: #ddd;
    font-size: 12px;
    color: #333;
    margin-bottom: -2px;
    position: relative;
    z-index: 1;
  }

  .tab:hover { background: #e8e8e8; }

  .tab.active {
    background: #fff;
    border-color: #c0c0c0;
    border-bottom-color: #fff;
    font-weight: 600;
    color: #000;
    z-index: 2;
  }

  .tab-filter {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    padding-bottom: 4px;
    padding-right: 2px;
  }

  .tab-filter input {
    width: 140px;
    height: 22px;
    border: 1px solid #aaa;
    border-radius: 2px;
    padding: 0 6px;
    outline: none;
    background: #fff;
  }

  .tab-filter input:focus { border-color: #7eb4ea; }

  .btn-smallgray {
    padding: 2px 12px;
    height: 22px;
    background: #e0e0e0;
    border: 1px solid #aaa;
    border-radius: 2px;
    cursor: pointer;
  }

  .btn-smallgray:hover { background: #d6e4f7; border-color: #7eb4ea; }
  .btn-smallgray:disabled { opacity: 0.5; cursor: default; }

  .main-body {
    display: flex;
    flex: 1;
    overflow: hidden;
    background: #f0f0f0;
    min-height: 0;
  }

  .left-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 0;
  }

  .mode-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 10px;
    background: #f8f8f8;
    border-bottom: 1px solid #d4d4d4;
    flex-shrink: 0;
  }

  .mode-label {
    font-weight: 700;
    color: #333;
    font-size: 12px;
    background: #e0e0e0;
    padding: 2px 8px;
    border: 1px solid #bbb;
    border-radius: 2px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .mode-value { font-size: 12px; color: #1a3a5c; font-weight: 600; }

  .table-wrapper {
    flex: 1;
    overflow: auto;
    background: #fff;
    border: 1px solid #c0c0c0;
    margin: 0 6px 6px;
    min-height: 0;
  }

  table { width: 100%; border-collapse: collapse; table-layout: fixed; min-width: 100%; }

  thead th {
    background: #e8e8e8;
    border-bottom: 2px solid #c0c0c0;
    border-right: 1px solid #d4d4d4;
    padding: 5px 8px;
    text-align: left;
    font-weight: 700;
    font-size: 12px;
    position: sticky;
    top: 0;
    z-index: 1;
    white-space: nowrap;
  }

  tbody tr { border-bottom: 1px solid #ebebeb; cursor: pointer; }
  tbody tr:hover { background: #cce5ff !important; }
  tbody tr.selected { background: #1a3a5c !important; color: #fff; }
  tbody tr.selected .btn-action { background: #2a5a8c; border-color: #7eb4ea; color: #fff; }

  tbody td {
    padding: 4px 8px;
    font-size: 12px;
    border-right: 1px solid #ebebeb;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  code {
    font-family: Consolas, "Courier New", monospace;
    font-size: 11px;
  }

  .badge-new { color: #2d7a1b; font-weight: 600; }
  .badge-hi  { color: #a94442; font-weight: 700; }
  .badge-watched { color: #8a6d00; font-weight: 600; }
  .badge-watching { color: #1a3a5c; font-weight: 600; }
  .badge-neutral { color: #4d5f75; font-weight: 600; }

  .btn-action {
    padding: 1px 10px;
    background: #e0e0e0;
    border: 1px solid #aaa;
    border-radius: 2px;
    cursor: pointer;
    font-size: 11px;
  }

  .btn-action:hover { background: #d6e4f7; border-color: #7eb4ea; }

  .right-panel {
    width: 230px;
    flex-shrink: 0;
    border-left: 1px solid #c0c0c0;
    background: #f8f8f8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .rp-header {
    background: #e0e0e0;
    border-bottom: 1px solid #c0c0c0;
    padding: 5px 10px;
    font-weight: 700;
    font-size: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .rp-body {
    padding: 10px;
    flex: 1;
    overflow-y: auto;
  }

  .rp-row { margin-bottom: 7px; font-size: 12px; }
  .rp-key { color: #555; }
  .rp-val { color: #000; font-weight: 600; word-break: break-all; }

  .telemetry-header {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #e8e8e8;
    border-top: 2px solid #bbb;
    border-bottom: 1px solid #c0c0c0;
    padding: 3px 8px;
    font-weight: 700;
    font-size: 12px;
    flex-shrink: 0;
  }

  .telemetry-body {
    background: #fff;
    border-top: 1px solid #d4d4d4;
    flex-shrink: 0;
    height: 130px;
    overflow-y: auto;
    padding: 4px 8px;
    font-family: Consolas, "Courier New", monospace;
    font-size: 11.5px;
  }

  .log-line { padding: 1px 0; border-bottom: 1px solid #f0f0f0; }
  .log-ts { color: #888; margin-right: 6px; }
  .log-tag { font-weight: 700; }
  .log-tag.green { color: #2d7a1b; }
  .log-tag.red { color: #a94442; }
  .log-tag.blue { color: #1a3a5c; }
  .log-tag.yellow { color: #8a6d00; }
  .log-msg { color: #333; }

  .statusbar {
    background: #1a3a5c;
    color: #fff;
    height: 22px;
    display: flex;
    align-items: center;
    padding: 0 10px;
    gap: 0;
    font-size: 11.5px;
    flex-shrink: 0;
  }

  .sb-item {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 12px;
    border-right: 1px solid rgba(255,255,255,0.2);
    height: 100%;
  }

  .sb-item:first-child { padding-left: 0; }
  .sb-item:last-child { border-right: none; }
  .sb-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .sb-dot.green { background: #5cb85c; box-shadow: 0 0 5px #5cb85c; }
  .sb-dot.gray  { background: #aaa; }

  .tab-content {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
    background: #f4f4f4;
  }

  .form-section {
    background: #fff;
    border: 1px solid #d0d0d0;
    border-radius: 3px;
    margin-bottom: 12px;
  }

  .form-section-header {
    background: #e8e8e8;
    border-bottom: 1px solid #d0d0d0;
    padding: 5px 12px;
    font-weight: 700;
    font-size: 12px;
  }

  .form-section-body { padding: 12px; }

  .form-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 10px;
  }

  .form-label {
    width: 190px;
    flex-shrink: 0;
    padding-top: 3px;
    color: #333;
    font-size: 12px;
  }

  .form-input {
    flex: 1;
    padding: 3px 6px;
    border: 1px solid #aaa;
    border-radius: 2px;
    outline: none;
    height: 24px;
    background: #fff;
  }

  .form-input:focus { border-color: #7eb4ea; }

  .form-textarea {
    flex: 1;
    padding: 3px 6px;
    border: 1px solid #aaa;
    border-radius: 2px;
    outline: none;
    height: 52px;
    background: #fff;
    resize: none;
    font-family: Consolas, monospace;
  }

  .form-hint { color: #666; font-size: 11px; margin-top: 2px; padding-left: 200px; }
  .form-checkbox { display: flex; align-items: center; gap: 6px; }

  .btn-save {
    padding: 4px 20px;
    background: #2d7a1b;
    border: 1px solid #1a5c10;
    border-radius: 3px;
    color: #fff;
    font-weight: 700;
    cursor: pointer;
    font-size: 12px;
  }

  .btn-save:hover { background: #3a9a22; }

  .card {
    background: #f8f8f8;
    border: 1px solid #e0e0e0;
    border-radius: 3px;
    padding: 6px 10px;
    margin-bottom: 6px;
  }

  .inline-toggle {
    display: inline-flex;
    border: 1px solid #bdbdbd;
    border-radius: 3px;
    overflow: hidden;
  }

  .inline-toggle button {
    border: none;
    border-right: 1px solid #bdbdbd;
    background: #efefef;
    padding: 2px 12px;
    cursor: pointer;
    height: 22px;
  }

  .inline-toggle button:last-child { border-right: none; }
  .inline-toggle button.active { background: #dbe9f6; font-weight: 700; }

  .warning-box {
    margin-top: 8px;
    padding: 8px 10px;
    background: #fff8e1;
    border: 1px solid #f0c36d;
    color: #8a6d00;
    font-size: 11px;
    border-radius: 3px;
  }

  .danger-box {
    margin-top: 10px;
    padding: 12px;
    background: #fff8e1;
    border: 2px solid #ffc107;
    border-radius: 3px;
  }

  .empty {
    text-align: center;
    padding: 24px;
    color: #888;
  }

  .mono { font-family: Consolas, "Courier New", monospace; }

  ::-webkit-scrollbar { width: 12px; height: 12px; }
  ::-webkit-scrollbar-track { background: #f0f0f0; border: 1px solid #d0d0d0; }
  ::-webkit-scrollbar-thumb { background: #c0c0c0; border: 1px solid #999; }
  ::-webkit-scrollbar-thumb:hover { background: #a0a0a0; }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .pulsing { animation: pulse 1.5s ease-in-out infinite; }
`;function Pa(e){let t=2166136261,a=String(e||"");for(let n=0;n<a.length;n+=1)t^=a.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function S(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ne(e){let t=String(e||"").trim();return t?t.length<16?t:`${t.slice(0,10)}...${t.slice(-4)}`:"-"}function et(e){return new Date(e).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Ue(e){return new Date(e).toLocaleString([],{month:"2-digit",day:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function De(e){let t=Number(e||0);return`${t>=0?"+":""}${t.toFixed(4)} SOL`}function tt(e,t){let a=Number(e||0),n=Number(t||0);return a<240&&n>12?{label:"Scalper",color:"#a94442"}:a<900?{label:"Day Trader",color:"#27ae60"}:a<3600?{label:"Swing Trader",color:"#2980b9"}:{label:"Position Trader",color:"#7f8c8d"}}function Mt(e){let t=Pa(e)||1;return function(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}}function Lt({config:e,createToast:t},a){let n=e.copyTraderDemo||{},r=document.createElement("div");r.className="window-shell-host";let i=r.attachShadow({mode:"open"}),c=typeof t=="function"?t:()=>{},l="assets/demo/copytrader/icons",h="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",m;try{let p=n.sessionSeedKey||n.seedKey||"os.copytrader.seed";m=sessionStorage.getItem(p),m||(m=`${Date.now()}-${Math.random()}`,sessionStorage.setItem(p,m))}catch{m=`${Date.now()}-${Math.random()}`}let u=Mt(m),s=(p,d)=>p+(d-p)*u(),k=p=>p[Math.floor(u()*p.length)],R=(p=44)=>Array.from({length:p},()=>h[Math.floor(u()*h.length)]).join(""),C=n.tokenUniverse||[{symbol:"SOL",mint:"So11111111111111111111111111111111111111112"}],L=(n.botWallets||[{name:"Primary Bot Wallet",address:R()}]).map((p,d)=>({source:d===0?"primary":"managed",solBalance:Number(s(1.5,28).toFixed(6)),...p})),o={activeTab:"monitor",scanning:!1,sandboxEnabled:n.defaults?.sandboxEnabled!==!1,filterText:"",tradeWalletFilter:"",tradeWalletFilterText:"",logsViewMode:"all",logsPage:1,logsPerPage:20,monitorBucket:"new",targetsView:"active",tradeListView:"active",showTradesFallbackTrace:!1,isBackfillingOriginalPnl:!1,backfillOriginalPnlStatus:"",selectedWallet:null,defaultCopyBotWallet:L[0]?.address||"",targetAddInput:"",newBotWalletName:"",newBotWalletPrivateKey:"",walletNotes:{},walletIdByAddress:{},discoveredWallets:[],activeTargets:[],openPositions:[],closedTrades:[],telemetryActions:[],logs:[],generatedWallet:null,rpcLatency:null,browserFallbackInfo:{source:"bundled",detectedPath:"Bundled Chromium runtime",isolatedProfileDir:"profiles/copytrader-demo",queueFile:"runtime/fallback-queue.json"},settings:{BOT_PRIVATE_KEY:"ENCRYPTED_OS_KEYCHAIN_SECURE",TARGET_WALLETS:"",TRADE_SIZE_SOL:"0.10",MAX_CONCURRENT_POSITIONS:3,SIMULATION_MODE:!0,SANDBOX_MIN_TRADES:10,SANDBOX_MIN_PNL:.25,DISCORD_WEBHOOK_URL:"",DISCORD_NOTIFY_DISCOVERY:!0,DISCORD_NOTIFY_SANDBOX_PROMOTION:!0,DISCORD_NOTIFY_COPY_OPEN:!0,DISCORD_NOTIFY_COPY_CLOSE:!0,DISCORD_NOTIFY_COPY_MISS:!0,DISCORD_NOTIFY_SYNDICATE:!0,ENABLE_FALLBACK_RAYDIUM:!0,ENABLE_FALLBACK_ORCA:!1,ENABLE_FALLBACK_BROWSER_PHANTOM:!0,ENABLE_PRICE_IMPACT_CHECK:!1},stats:{totalScanned:0,totalApproved:0,totalRejected:0,winnersCount:0},timer:null};function H(p){let d=String(p||"").trim();if(!d)return"-";if(!o.walletIdByAddress[d]){let v=Object.values(o.walletIdByAddress).reduce((x,F)=>Number(F)>x?Number(F):x,0);o.walletIdByAddress[d]=v+1}return o.walletIdByAddress[d]}function K(p){let d=Math.floor(s(90,7200)),v=Number(s(0,30).toFixed(1)),x=Math.floor(s(5,60)),F=Math.max(1,Math.floor(s(2,x))),G=Number(s(-1.2,12.8).toFixed(4)),J=Math.max(1,Math.floor(s(1,8))),Pe=Math.floor(s(30,92)),Se=Math.floor(s(55,100)),We=Number(s(n.simulationRanges?.scoreMin||52,n.simulationRanges?.scoreMax||97).toFixed(2)),Le={walletAddress:p||R(),source:n.labels?.source||"DexScreener",discoveredAt:Date.now()-Math.floor(s(30,3600))*1e3,isApproved:u()>.22,totalTrades:Math.floor(s(18,140)),profitableTrades:F,bestTradePnl:Number(s(.2,3.1).toFixed(4)),avgTradeSizeSol:Number(s(.1,4.5).toFixed(4)),consistency:{activeTradingDays:J,score:Pe},copyability:{medianHoldTimeSeconds:d,jitoUsagePct:v,score:Se},profitability:{roundTrips:x,winRate:F/Math.max(1,x),netRealizedPnlSol:G},finalScore:We};return H(Le.walletAddress),Le}function E(p){return o.discoveredWallets.find(d=>d.walletAddress===p)||null}function T(p){return o.activeTargets.find(d=>d.address===p)||null}function _(p){let d=T(p?.walletAddress);return d?d.state==="paused"?{label:"Copy Paused",cls:"badge-neutral"}:d.mode==="sandbox"?{label:"Validation Sandbox",cls:"badge-watched"}:{label:"Live Copy",cls:"badge-hi"}:{label:"Watching",cls:"badge-watching"}}function B(p){let d=o.openPositions.filter(le=>le.targetWallet===p),v=o.closedTrades.filter(le=>le.targetWallet===p),x=d.filter(le=>le.isSimulated),F=d.filter(le=>!le.isSimulated),G=v.filter(le=>le.isSimulated),J=v.filter(le=>!le.isSimulated),Pe=G.reduce((le,Ae)=>le+Number(Ae.netProfitSol||0),0),Se=J.reduce((le,Ae)=>le+Number(Ae.netProfitSol||0),0),We=x.reduce((le,Ae)=>le+Number(Ae.buyPriceSol||0),0),Le=F.reduce((le,Ae)=>le+Number(Ae.buyPriceSol||0),0);return{open:d,closed:v,openPaper:x,openReal:F,closedPaper:G,closedReal:J,paperPnl:Pe,realPnl:Se,openPaperSol:We,openRealSol:Le}}function W(p){let d=Math.max(1,Number(p?.consistency?.activeTradingDays||1));return Number(p?.profitability?.netRealizedPnlSol||0)/d*30}function O(p,d){o.logs.push(`[${et(Date.now())}] [${p}] ${d}`);let v=n.defaults?.maxLogRows||80;o.logs=o.logs.slice(-v)}function I(p,d){o.telemetryActions.push({ts:Date.now(),kind:p,msg:d}),o.telemetryActions=o.telemetryActions.slice(-18)}function Y(){let p={exportedAt:new Date().toISOString(),seed:m,settings:o.settings,discoveredWallets:o.discoveredWallets,activeTargets:o.activeTargets,openPositions:o.openPositions,closedTrades:o.closedTrades,logs:o.logs},d=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),v=URL.createObjectURL(d),x=document.createElement("a");x.href=v,x.download="copytrader-demo-export.json",x.click(),URL.revokeObjectURL(v)}function w(){q(),o.discoveredWallets=[],o.activeTargets=[],o.openPositions=[],o.closedTrades=[],o.telemetryActions=[],o.logs=[],o.walletNotes={},o.selectedWallet=null,o.stats.totalScanned=0,o.stats.totalApproved=0,o.stats.totalRejected=0,o.stats.winnersCount=0,seedInitialData()}function M(){o.rpcLatency=Math.floor(s(42,185))}function A(p=!1,d=""){let v=K(d||"");return o.discoveredWallets.unshift(v),o.discoveredWallets=o.discoveredWallets.slice(0,n.defaults?.maxMonitorRows||18),o.stats.totalScanned+=1,v.isApproved?o.stats.totalApproved+=1:o.stats.totalRejected+=1,o.stats.winnersCount=o.discoveredWallets.filter(x=>x.isApproved).length,o.selectedWallet||(o.selectedWallet=v),p||(O(v.isApproved?"APPROVED":"REJECTED",`Wallet ${ne(v.walletAddress)} scored ${Math.round(v.finalScore)}.`),I(v.isApproved?"FOUND":"SEARCH",v.isApproved?`Found wallet ${ne(v.walletAddress)}`:`Rejected wallet ${ne(v.walletAddress)}`)),v}function se(p,d){let v=k(C),x={targetWallet:p,tokenMint:v.mint,timestamp:Date.now(),buyPriceSol:Number(s(n.simulationRanges?.tradeSizeMin||.08,n.simulationRanges?.tradeSizeMax||1.7).toFixed(3)),originalBuySol:Number(s(.02,1.8).toFixed(4)),executionProvider:d==="sandbox"?n.labels?.providerSandbox||"sandbox":n.labels?.providerLive||"jupiter",isSimulated:d==="sandbox"};o.openPositions.unshift(x),o.openPositions=o.openPositions.slice(0,n.defaults?.maxTradeRows||40),O("OPEN",`${ne(p)} opened ${v.symbol}.`),I("OPEN",`Opened ${v.symbol} for ${ne(p)}`)}function ue(){if(!o.openPositions.length)return;let p=Math.floor(u()*o.openPositions.length),d=o.openPositions.splice(p,1)[0],v=u()>.36,x={targetWallet:d.targetWallet,tokenMint:d.tokenMint,timestamp:Date.now(),buySizeSol:d.buyPriceSol,sellSizeSol:Number(s(.02,2.2).toFixed(4)),netProfitSol:Number(s(n.simulationRanges?.pnlMin||-.32,n.simulationRanges?.pnlMax||.51).toFixed(4)),originalNetPnlSol:v?Number(s(-.28,.57).toFixed(4)):void 0,closeExecutionProvider:d.executionProvider,isSimulated:d.isSimulated};o.closedTrades.unshift(x),o.closedTrades=o.closedTrades.slice(0,n.defaults?.maxTradeRows||40),O("CLOSE",`Closed tracked trade for ${ne(d.targetWallet)}.`),I("CLOSE",`Closed trade for ${ne(d.targetWallet)}`)}function fe(p){if(T(p)){o.selectedWallet=E(p);return}let v=o.sandboxEnabled?"sandbox":"live";o.activeTargets.unshift({address:p,mode:v,state:"active",botWallet:o.defaultCopyBotWallet}),O("COPY",`Wallet ${ne(p)} added to ${v} targets.`),I("FOUND",`Copied wallet ${ne(p)}`),se(p,v)}function ye(p){let d=T(p);d&&(d.state="paused",O("PAUSE",`Wallet ${ne(p)} paused.`),I("SEARCH",`Paused target ${ne(p)}`))}function b(p){let d=T(p);d&&(d.state="active",O("RESUME",`Wallet ${ne(p)} resumed.`),I("FOUND",`Resumed target ${ne(p)}`))}function y(p){o.activeTargets=o.activeTargets.filter(d=>d.address!==p),O("REMOVE",`Wallet ${ne(p)} removed from copy targets.`),I("SEARCH",`Removed target ${ne(p)}`)}function D(p,d){let v=T(p);v&&(v.botWallet=d||L[0]?.address||"",O("BOT",`Wallet ${ne(p)} assigned to ${ne(v.botWallet)}.`))}function X(){o.generatedWallet={publicKey:R(),privateKey:R(88)},O("GENERATED","Demo keypair generated."),I("FOUND","Generated demo bot wallet")}function ie(){o.scanning||(o.scanning=!0,O("START","Scanner started."),I("SEARCH","Searching wallet..."),o.timer=setInterval(()=>{if(!r.isConnected){q();return}ce()},n.defaults?.scanIntervalMs||2400))}function q(){o.timer&&(clearInterval(o.timer),o.timer=null),o.scanning&&(o.scanning=!1,O("STOP","Scanner stopped."),I("SEARCH","Engine idle"))}function ce(p=!1){if(!p&&!o.scanning)return;M(),u()>.35&&A();let d=o.activeTargets.filter(v=>v.state==="active");if(d.length&&u()>.48){let v=k(d);se(v.address,v.mode)}o.openPositions.length&&u()<(n.simulationRanges?.closeChancePerTick||.58)&&ue(),V()}function g(){q(),u=Mt(m),o.activeTab="monitor",o.filterText="",o.tradeWalletFilter="",o.tradeWalletFilterText="",o.logsViewMode="all",o.logsPage=1,o.monitorBucket="new",o.targetsView="active",o.tradeListView="active",o.showTradesFallbackTrace=!1,o.selectedWallet=null,o.defaultCopyBotWallet=L[0]?.address||"",o.targetAddInput="",o.walletNotes={},o.discoveredWallets=[],o.activeTargets=[],o.openPositions=[],o.closedTrades=[],o.telemetryActions=[],o.logs=[],o.generatedWallet=null,o.rpcLatency=null,o.stats={totalScanned:0,totalApproved:0,totalRejected:0,winnersCount:0};for(let p=0;p<(n.defaults?.initialDiscoveries||5);p+=1)A(!0);M(),O("INFO",`${n.exeName||"Solana Copy Trader.exe"} loaded from ${n.baseline||"copytrader_simulated_web"}.`),O("INFO",n.labels?.simulationBadge||"Simulation only - no real trading"),I("SEARCH","Engine idle")}function f(){return o.discoveredWallets.filter(p=>{let d=T(p.walletAddress);return o.monitorBucket==="new"&&d||o.monitorBucket==="copied"&&!d?!1:o.filterText?p.walletAddress.toLowerCase().includes(o.filterText.toLowerCase()):!0})}function $(){return o.activeTargets.filter(p=>o.targetsView==="active"?p.state==="active":p.state==="paused")}function N(p){let d=o.tradeWalletFilter.trim(),v=o.tradeWalletFilterText.trim().toLowerCase(),x=String(p||"");return!(d&&x!==d||v&&!x.toLowerCase().includes(v))}function z(){return o.tradeListView==="active"?o.openPositions.filter(p=>N(p.targetWallet)):o.closedTrades.filter(p=>N(p.targetWallet))}function re(){let p=f();return`
      <div class="mode-row">
        <span class="mode-label">Execution:</span>
        <span class="mode-value">${o.sandboxEnabled?"Sandbox / Paper":"Live"}</span>
        <div style="display:flex;align-items:center;gap:5px;margin-left:10px;">
          <input type="checkbox" id="sbmode" ${o.sandboxEnabled?"checked":""} style="width:14px;height:14px;cursor:pointer;">
          <label for="sbmode" style="cursor:pointer;color:#555;">Sandbox Mode</label>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;align-items:center;padding:4px 8px;background:#f8f8f8;border-bottom:1px solid #e0e0e0;gap:8px;">
        <div class="inline-toggle" style="margin-right:auto;">
          <button data-action="monitor-bucket" data-value="new" class="${o.monitorBucket==="new"?"active":""}">Found</button>
          <button data-action="monitor-bucket" data-value="copied" class="${o.monitorBucket==="copied"?"active":""}">Copied</button>
        </div>
        <span style="color:#555;">Copy into:</span>
        <select id="defaultCopyBotWallet" style="min-width:220px;height:22px;border:1px solid #aaa;">
          ${L.map(d=>`
            <option value="${S(d.address)}" ${d.address===o.defaultCopyBotWallet?"selected":""}>
              ${S(d.name||"Bot Wallet")} (${S(ne(d.address))})
            </option>
          `).join("")}
        </select>
        <span style="color:#555;">Search:</span>
        <input id="monitorFilterInput" value="${S(o.filterText)}" style="width:160px;height:22px;border:1px solid #aaa;padding:0 6px;border-radius:2px;">
        <button class="btn-smallgray" data-action="refresh">Refresh</button>
      </div>
      <div class="table-wrapper">
        <table style="width:max-content;min-width:100%;">
          <thead>
            <tr>
              <th style="width:165px;">Date Found</th>
              <th style="width:70px;">Wallet ID</th>
              <th style="width:250px;">Wallet</th>
              <th style="width:140px;">Source</th>
              <th style="width:80px;">Score</th>
              <th style="width:110px;">Trader Type</th>
              <th style="width:130px;">Status</th>
              <th style="width:130px;">Avg Net / Month</th>
              <th style="width:90px;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${p.length?p.map(d=>{let v=_(d),x=o.selectedWallet?.walletAddress===d.walletAddress,F=W(d),G=tt(d.copyability?.medianHoldTimeSeconds,d.copyability?.jitoUsagePct),J=T(d.walletAddress);return`
                <tr data-action="select-wallet" data-address="${S(d.walletAddress)}" class="${x?"selected":""}">
                  <td>${S(Ue(d.discoveredAt))}</td>
                  <td><strong>#${H(d.walletAddress)}</strong></td>
                  <td><code>${S(ne(d.walletAddress))}</code></td>
                  <td>${S(d.source)}</td>
                  <td style="font-weight:700;">${Math.round(d.finalScore)}</td>
                  <td style="color:${G.color};font-weight:700;">${S(G.label)}</td>
                  <td><span class="${v.cls}">${S(v.label)}</span></td>
                  <td style="color:${F>=0?"#2d7a1b":"#a94442"};font-weight:700;">
                    ${F>=0?"+":""}${F.toFixed(3)} SOL
                  </td>
                  <td>
                    ${J?`<button class="btn-action" data-action="${J.state==="paused"?"resume-wallet":"pause-wallet"}" data-address="${S(d.walletAddress)}" style="${J.state==="paused"?"background:#2d7a1b;color:#fff;border-color:#236117;":"background:#8a6d00;color:#fff;border-color:#6f5700;"}">${J.state==="paused"?"Resume":"Pause"}</button>`:`<button class="btn-action" data-action="copy-wallet" data-address="${S(d.walletAddress)}">Copy</button>`}
                  </td>
                </tr>
              `}).join(""):`
              <tr><td colspan="9" class="empty">${o.scanning?"Scanning smart-money leaderboards...":"Start engine to begin discovery."}</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `}function ge(){let p=$();return`
      <div class="mode-row">
        <span class="mode-label">Execution:</span>
        <span class="mode-value">${o.sandboxEnabled?"Sandbox / Paper":"Live"}</span>
        <div style="display:flex;align-items:center;gap:5px;margin-left:10px;">
          <input type="checkbox" id="sbmode-targets" ${o.sandboxEnabled?"checked":""} style="width:14px;height:14px;cursor:pointer;">
          <label for="sbmode-targets" style="cursor:pointer;color:#555;">Sandbox Mode</label>
        </div>
      </div>
      <div style="margin:6px;display:flex;flex-direction:column;gap:8px;min-height:0;height:100%;">
        <div class="form-section" style="margin:0;">
          <div class="form-section-body" style="display:flex;align-items:center;gap:8px;padding:8px 10px;flex-wrap:wrap;">
            <label class="form-label" style="width:140px;margin-bottom:0;">Add Existing Wallet</label>
            <input id="targetAddInput" value="${S(o.targetAddInput)}" placeholder="Wallet address to add to Found" style="flex:1;min-width:260px;">
            <button class="btn-smallgray" data-action="add-found-wallet">Add to Found</button>
            <div class="inline-toggle" style="margin-left:auto;">
              <button data-action="targets-view" data-value="active" class="${o.targetsView==="active"?"active":""}">Active</button>
              <button data-action="targets-view" data-value="inactive" class="${o.targetsView==="inactive"?"active":""}">Inactive</button>
            </div>
          </div>
        </div>
        <div class="table-wrapper" style="margin:0;flex:1;min-height:0;">
          <table style="width:max-content;min-width:100%;">
            <thead>
              <tr>
                <th style="width:260px;">Wallet ID</th>
                <th style="width:120px;">Type</th>
                <th style="width:110px;">Trader Type</th>
                <th style="width:90px;">SB Trades</th>
                <th style="width:100px;">SB PnL</th>
                <th style="width:100px;">Real PnL</th>
                <th style="width:90px;">Action</th>
                <th style="width:220px;">Bot Wallet</th>
              </tr>
            </thead>
            <tbody>
              ${p.length?p.map(d=>{let v=E(d.address)||K(d.address),x=tt(v.copyability?.medianHoldTimeSeconds,v.copyability?.jitoUsagePct),F=B(d.address);return`
                  <tr data-action="select-wallet" data-address="${S(d.address)}" class="${o.selectedWallet?.walletAddress===d.address?"selected":""}">
                    <td title="${S(d.address)}"><code>#${H(d.address)}</code></td>
                    <td><span class="${d.state==="paused"?"badge-neutral":d.mode==="sandbox"?"badge-watched":"badge-hi"}">${S(d.state==="paused"?"Copy Paused":d.mode==="sandbox"?"Sandbox Trial":"Live Copy")}</span></td>
                    <td style="color:${x.color};font-weight:700;">${S(x.label)}</td>
                    <td>${F.openPaper.length+F.closedPaper.length}</td>
                    <td style="color:${F.paperPnl>=0?"#2d7a1b":"#a94442"};font-weight:700;">${F.paperPnl>=0?"+":""}${F.paperPnl.toFixed(4)}</td>
                    <td style="color:${F.closedReal.length===0?"#888":F.realPnl>=0?"#2d7a1b":"#a94442"};font-weight:700;">${F.closedReal.length===0?"-":`${F.realPnl>=0?"+":""}${F.realPnl.toFixed(4)}`}</td>
                    <td>
                      <button class="btn-action" data-action="${d.state==="paused"?"resume-wallet":"pause-wallet"}" data-address="${S(d.address)}" style="${d.state==="paused"?"background:#2d7a1b;color:#fff;border-color:#236117;":"background:#8a6d00;color:#fff;border-color:#6f5700;"}">
                        ${d.state==="paused"?"Resume":"Pause"}
                      </button>
                    </td>
                    <td>
                      <select data-action="assign-target-bot" data-address="${S(d.address)}" style="width:100%;min-width:190px;">
                        <option value="">Default (Primary)</option>
                        ${L.map(G=>`
                          <option value="${S(G.address)}" ${G.address===d.botWallet?"selected":""}>
                            ${S(G.name||"Bot Wallet")} (${S(ne(G.address))})
                          </option>
                        `).join("")}
                      </select>
                    </td>
                  </tr>
                `}).join(""):`
                <tr><td colspan="8" class="empty">${o.targetsView==="active"?"No active copied targets.":"No inactive (paused) targets."}</td></tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `}function te(){let p=z(),d=o.closedTrades.some(x=>typeof x.originalNetPnlSol!="number"),v=[...o.openPositions.filter(x=>N(x.targetWallet)).map(x=>({ts:x.timestamp,kind:"OPEN",side:"BUY",wallet:x.targetWallet,token:x.tokenMint,provider:x.executionProvider,mode:x.isSimulated?"Sandbox":"Live",detail:`Opened ${Number(x.buyPriceSol).toFixed(4)} SOL`})),...o.closedTrades.filter(x=>N(x.targetWallet)).map(x=>({ts:x.timestamp,kind:"CLOSED",side:"SELL",wallet:x.targetWallet,token:x.tokenMint,provider:x.closeExecutionProvider,mode:x.isSimulated?"Sandbox":"Live",detail:`PnL ${De(x.netProfitSol)}`}))].sort((x,F)=>F.ts-x.ts).slice(0,18);return`
      <div style="margin:6px;display:flex;flex-direction:column;gap:8px;min-height:0;height:100%;">
        <div class="form-section" style="margin:0;">
          <div class="form-section-body" style="display:flex;align-items:center;gap:8px;padding:8px 10px;flex-wrap:wrap;">
            <label class="form-label" style="width:120px;margin-bottom:0;">Copied Wallet</label>
            <select id="tradeWalletFilter" style="min-width:320px;max-width:520px;">
              <option value="">All copied wallets</option>
              ${o.activeTargets.map(x=>`
                <option value="${S(x.address)}" ${x.address===o.tradeWalletFilter?"selected":""}>${S(x.address)}</option>
              `).join("")}
            </select>
            <span style="color:#888;font-size:11px;">or partial match:</span>
            <input id="tradeWalletFilterText" type="text" placeholder="Full or partial target wallet address" value="${S(o.tradeWalletFilterText)}" style="flex:1;min-width:220px;">
            ${o.tradeWalletFilter||o.tradeWalletFilterText?'<button type="button" class="btn-smallgray" data-action="clear-trade-filter">Clear</button>':""}
            <div class="inline-toggle">
              <button data-action="toggle-trace" data-value="list" class="${o.showTradesFallbackTrace?"":"active"}">Trades List</button>
              <button data-action="toggle-trace" data-value="trace" class="${o.showTradesFallbackTrace?"active":""}">Fallback Trace</button>
            </div>
            ${o.showTradesFallbackTrace?"":`
              <div class="inline-toggle">
                <button data-action="trade-view" data-value="active" class="${o.tradeListView==="active"?"active":""}">Active Trades</button>
                <button data-action="trade-view" data-value="history" class="${o.tradeListView==="history"?"active":""}">Closed History</button>
              </div>
            `}
          </div>
        </div>
        ${d?`
          <div style="display:flex;align-items:center;gap:8px;">
            <button
              type="button"
              class="btn-smallgray"
              data-action="backfill-original-pnl"
              ${o.isBackfillingOriginalPnl?"disabled":""}
              style="opacity:${o.isBackfillingOriginalPnl?"0.7":"1"};"
            >
              ${o.isBackfillingOriginalPnl?"Fetching Original PnL...":"Fetch Missing Original PnL (Solscan)"}
            </button>
            <span style="font-size:11px;color:#666;">Populate missing original-trader PnL for closed rows by looking up target wallet swaps on Solscan.</span>
            ${o.backfillOriginalPnlStatus?`<span style="font-size:11px;color:${o.backfillOriginalPnlStatus.startsWith("Failed")?"#a94442":"#2d7a1b"};">${S(o.backfillOriginalPnlStatus)}</span>`:""}
          </div>
        `:""}
        ${o.showTradesFallbackTrace?`
          <div class="form-section" style="margin:0;flex:1;min-height:0;display:flex;flex-direction:column;">
            <div class="form-section-header">Fallback Trace</div>
            <div class="form-section-body" style="padding:0;flex:1;min-height:0;">
              <div style="height:100%;min-height:0;overflow:auto;border-top:1px solid #ddd;">
                ${v.length?v.map(x=>`
                  <div style="display:grid;grid-template-columns:62px 90px 78px 92px 1fr;gap:8px;align-items:center;padding:6px 10px;border-bottom:1px solid #eee;font-size:11px;">
                    <div style="color:#666;">${S(et(x.ts))}</div>
                    <div><span style="font-weight:700;color:${x.kind==="OPEN"?"#2d7a1b":"#1a3a5c"};">${x.kind}</span><span style="color:#666;"> ${x.side}</span></div>
                    <div>${S(x.mode)}</div>
                    <div style="font-weight:700;color:#5a4a00;">${S(x.provider)}</div>
                    <div title="${S(`${x.wallet} | ${x.token} | ${x.detail}`)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                      <code>${S(ne(x.wallet))}</code> <span style="color:#888;">-</span> <code>${S(x.token.slice(0,8))}...</code> <span style="color:#777;">- ${S(x.detail)}</span>
                    </div>
                  </div>
                `).join(""):'<div class="empty">No provider events yet.</div>'}
              </div>
            </div>
          </div>
        `:`
          <div class="table-wrapper" style="margin:0;flex:1;min-height:0;">
            <table style="width:max-content;min-width:100%;">
              <thead>
                <tr>
                  <th style="width:170px;">Date</th>
                  <th style="width:80px;">Type</th>
                  <th style="width:240px;">Token</th>
                  <th style="width:180px;">Wallet ID</th>
                  <th style="width:130px;">SOL Size</th>
                  <th style="width:100px;">Our PnL</th>
                  <th style="width:110px;">Original PnL</th>
                  <th style="width:120px;">Provider</th>
                  <th style="width:80px;">Mode</th>
                </tr>
              </thead>
              <tbody>
                ${p.length?p.map(x=>{let G=C.find(J=>J.mint===x.tokenMint)?.symbol||x.tokenMint.slice(0,8);return o.tradeListView==="active"?`
                      <tr>
                        <td>${S(Ue(x.timestamp))}</td>
                        <td><span style="color:#2d7a1b;font-weight:700;">OPEN</span></td>
                        <td>${S(G)}</td>
                        <td><code>#${H(x.targetWallet)}</code></td>
                        <td>${Number(x.buyPriceSol).toFixed(3)} SOL</td>
                        <td style="color:#888;font-weight:700;">Checking...</td>
                        <td style="color:#888;font-size:11px;">In: ${Number(x.originalBuySol||0).toFixed(3)} SOL</td>
                        <td>${S(x.executionProvider)}</td>
                        <td>${x.isSimulated?'<span class="badge-watched">Sandbox</span>':'<span class="badge-hi">Live</span>'}</td>
                      </tr>
                    `:`
                    <tr>
                      <td>${S(Ue(x.timestamp))}</td>
                      <td><span style="color:#a94442;font-weight:700;">CLOSED</span></td>
                      <td>${S(G)}</td>
                      <td><code>#${H(x.targetWallet)}</code></td>
                      <td>${Number(x.buySizeSol).toFixed(3)} -> ${Number(x.sellSizeSol).toFixed(3)} SOL</td>
                      <td style="font-weight:700;color:${x.netProfitSol>=0?"#2d7a1b":"#a94442"};">${S(De(x.netProfitSol))}</td>
                      <td style="font-weight:700;color:${typeof x.originalNetPnlSol=="number"?x.originalNetPnlSol>=0?"#2d7a1b":"#a94442":"#888"};">${typeof x.originalNetPnlSol=="number"?S(De(x.originalNetPnlSol)):"-"}</td>
                      <td>${S(x.closeExecutionProvider)}</td>
                      <td>${x.isSimulated?'<span class="badge-watched">Sandbox</span>':'<span class="badge-hi">Live</span>'}</td>
                    </tr>
                  `}).join(""):`
                  <tr><td colspan="9" class="empty">${o.tradeListView==="active"?"No active trades.":"No closed trade history yet."}</td></tr>
                `}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `}function pe(){let p=o.activeTargets.filter(d=>d.state==="active");return`
      <div class="tab-content">
        <div class="form-section">
          <div class="form-section-header">Current Bot Wallet</div>
          <div class="form-section-body">
            <div class="form-row">
              <label class="form-label">Public Address</label>
              <code style="flex:1;background:#fff;padding:3px 6px;border:1px solid #ddd;border-radius:2px;user-select:all;word-break:break-all;">${S(L[0]?.address||"")}</code>
              <button class="btn-smallgray" data-action="copy-text" data-value="${S(L[0]?.address||"")}" data-label="bot wallet">Copy</button>
            </div>
            <div class="form-row" style="margin-bottom:0;">
              <label class="form-label">SOL Balance</label>
              <div style="padding-top:4px;font-weight:700;color:#1a3a5c;">${Number(L[0]?.solBalance||0).toFixed(6)} SOL</div>
              <button class="btn-smallgray" style="margin-left:10px;" data-action="refresh">Refresh</button>
            </div>
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-header">Managed Bot Wallets</div>
          <div class="form-section-body">
            <div class="form-row">
              <label class="form-label">Wallet Name</label>
              <input class="form-input" id="newBotWalletName" placeholder="Optional name" value="${S(o.newBotWalletName)}">
            </div>
            <div class="form-row">
              <label class="form-label">Private Key (Base58)</label>
              <input class="form-input" id="newBotWalletPrivateKey" value="${S(o.newBotWalletPrivateKey)}" placeholder="Paste private key for additional bot wallet">
              <button class="btn-smallgray" style="margin-left:6px;" data-action="add-bot-wallet">Add Wallet</button>
            </div>
            <div style="overflow-x:auto;margin-top:8px;">
              <table style="width:100%;border-collapse:collapse;font-size:12px;">
                <thead>
                  <tr style="background:#e8e8e8;">
                    <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;">Name</th>
                    <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;">Address</th>
                    <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;width:90px;">Type</th>
                    <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;width:120px;">Assigned Targets</th>
                    <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;width:90px;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${L.map((d,v)=>{let x=o.activeTargets.filter(F=>F.botWallet===d.address).length;return`
                      <tr style="border-bottom:1px solid #eee;">
                        <td style="padding:5px 10px;">${S(d.name||(v===0?"Primary Bot Wallet":"Bot Wallet"))}</td>
                        <td style="padding:5px 10px;font-family:Consolas;font-size:11px;">${S(d.address)}</td>
                        <td style="padding:5px 10px;">${v===0?"Primary":"Managed"}</td>
                        <td style="padding:5px 10px;">${x}</td>
                        <td style="padding:5px 10px;">${v===0?'<span style="color:#888;">Locked</span>':`<button class="btn-smallgray" data-action="copy-text" data-value="${S(d.address)}" data-label="wallet address">Copy</button>`}</td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-header">Create New Bot Wallet</div>
          <div class="form-section-body">
            <p style="color:#555;font-size:12px;margin-bottom:10px;">
              Generates a brand-new Solana keypair. Copy the <strong>Private Key</strong> and save it somewhere safe.
              Then paste it into <strong>Config - Bot Private Key</strong> to use it.
            </p>
            <button class="tb-btn" data-action="generate-wallet"><img class="tb-icon" src="${l}/wallet.svg" alt="">Generate New Keypair</button>
            ${o.generatedWallet?`
              <div class="danger-box">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <div style="font-weight:700;color:#a94442;font-size:12px;">SAVE YOUR PRIVATE KEY - demo data only</div>
                  <button class="btn-smallgray" style="background:#a94442;color:#fff;border:none;padding:2px 8px;" data-action="dismiss-generated-wallet">Dismiss</button>
                </div>
                <div class="form-row" style="margin-bottom:6px;">
                  <label class="form-label" style="font-size:12px;">Public Address</label>
                  <code style="flex:1;background:#fff;padding:3px 6px;border:1px solid #ddd;border-radius:2px;user-select:all;">${S(o.generatedWallet.publicKey)}</code>
                  <button class="btn-smallgray" data-action="copy-text" data-value="${S(o.generatedWallet.publicKey)}" data-label="public key">Copy</button>
                </div>
                <div class="form-row" style="margin-bottom:0;">
                  <label class="form-label" style="font-size:12px;">Private Key (Base58)</label>
                  <code style="flex:1;background:#fff3f3;padding:3px 6px;border:1px solid #f5c6cb;border-radius:2px;user-select:all;word-break:break-all;">${S(o.generatedWallet.privateKey)}</code>
                  <button class="btn-smallgray" data-action="copy-text" data-value="${S(o.generatedWallet.privateKey)}" data-label="private key">Copy</button>
                </div>
                <div style="margin-top:10px;font-size:11px;color:#888;">Paste the Private Key into <strong>Config -&gt; Bot Private Key</strong> then click Save Configuration.</div>
                <button class="btn-smallgray" style="margin-top:8px;" data-action="jump-config">Use This Key in Config</button>
              </div>
            `:""}
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-header">Target Assignment Map</div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead>
                <tr style="background:#e8e8e8;">
                  <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;">Target Wallet</th>
                  <th style="padding:5px 10px;text-align:left;border:1px solid #d0d0d0;width:260px;">Assigned Bot Wallet</th>
                </tr>
              </thead>
              <tbody>
                ${p.length?p.map(d=>`
                  <tr style="border-bottom:1px solid #eee;">
                    <td style="padding:5px 10px;font-family:Consolas;font-size:11px;">${S(d.address)}</td>
                    <td style="padding:5px 10px;">
                      <select data-action="assign-target-bot" data-address="${S(d.address)}" style="width:100%;">
                        ${L.map(v=>`
                          <option value="${S(v.address)}" ${v.address===d.botWallet?"selected":""}>
                            ${S(v.name)} (${S(ne(v.address))})
                          </option>
                        `).join("")}
                      </select>
                    </td>
                  </tr>
                `).join(""):`
                  <tr><td colspan="2" class="empty">No active copy targets yet.</td></tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}function Oe(){let p=o.logsViewMode==="failed"?o.logs.filter(G=>/REJECTED|ERROR|FAIL|MISS|WARN|CLOSE/.test(G)):o.logs,d=Math.max(1,Math.ceil(p.length/o.logsPerPage)),v=Math.min(Math.max(1,o.logsPage),d),x=(v-1)*o.logsPerPage,F=p.slice(x,x+o.logsPerPage);return`
      <div style="flex:1;overflow:hidden;display:flex;flex-direction:column;">
        <div style="padding:4px 8px;background:#f0f0f0;border-bottom:1px solid #d4d4d4;display:flex;gap:8px;align-items:center;">
          <div class="inline-toggle">
            <button data-action="logs-view" data-value="all" class="${o.logsViewMode==="all"?"active":""}">All Logs</button>
            <button data-action="logs-view" data-value="failed" class="${o.logsViewMode==="failed"?"active":""}">Failed Tx Only</button>
          </div>
          <span style="color:#777;font-size:11px;">${p.length} entries (${o.logsViewMode==="failed"?"failed":"all"})</span>
          <button class="btn-smallgray" style="margin-left:auto;" data-action="logs-page" data-value="prev" ${v<=1?"disabled":""}>Prev</button>
          <span style="color:#666;font-size:11px;">Page ${v}/${d}</span>
          <button class="btn-smallgray" data-action="logs-page" data-value="next" ${v>=d?"disabled":""}>Next</button>
        </div>
        <div style="flex:1;overflow-y:auto;padding:4px 8px;font-family:Consolas, monospace;font-size:11.5px;background:#fff;">
          ${F.length?F.map(G=>{let J=G.match(/^\[([^\]]+)\]\s+\[([^\]]+)\]\s+(.*)$/),Pe=J?.[1]||"",Se=J?.[2]||"INFO",We=J?.[3]||G,Le=/APPROVED|START|OPEN|GENERATED|RESUME/.test(Se)?"green":/REJECTED|ERROR|FAIL|CLOSE|REMOVE/.test(Se)?"red":/PAUSE|WARN|MISS|SANDBOX/.test(Se)?"yellow":"blue";return`
              <div class="log-line">
                <span class="log-ts">[${S(Pe)}]</span>
                <span class="log-tag ${Le}">[${S(Se)}]</span>
                <span class="log-msg"> ${S(We)}</span>
              </div>
            `}).join(""):'<div style="color:#aaa;padding:8px;">No log lines for this filter/page yet.</div>'}
        </div>
      </div>
    `}function ze(){let p=o.settings;return`
      <div class="tab-content">
        <form id="copyTraderConfigForm">
          <div class="form-section">
            <div class="form-section-header">Execution Credentials</div>
            <div class="form-section-body">
              <div class="form-row">
                <label class="form-label">Bot Private Key (Base58)</label>
                <input type="password" class="form-input" data-setting="BOT_PRIVATE_KEY" value="${S(p.BOT_PRIVATE_KEY)}" placeholder="Paste Base58 private key">
              </div>
              <div class="form-row">
                <label class="form-label">Manual Target Wallets</label>
                <textarea class="form-textarea" data-setting="TARGET_WALLETS" placeholder="Addr1, Addr2...">${S(p.TARGET_WALLETS)}</textarea>
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-section-header">Risk Management</div>
            <div class="form-section-body">
              <div class="form-row">
                <label class="form-label">Trade Size (SOL per copy)</label>
                <input type="number" step="0.01" class="form-input" data-setting="TRADE_SIZE_SOL" style="max-width:100px;" value="${S(p.TRADE_SIZE_SOL)}">
              </div>
              <div class="form-row">
                <label class="form-label">Max Concurrent Positions</label>
                <input type="number" class="form-input" data-setting="MAX_CONCURRENT_POSITIONS" style="max-width:80px;" value="${S(p.MAX_CONCURRENT_POSITIONS)}">
              </div>
              <div class="form-row">
                <label class="form-label">Simulation Mode (Paper Trading)</label>
                <div class="form-checkbox">
                  <input type="checkbox" id="simMode" data-setting="SIMULATION_MODE" ${p.SIMULATION_MODE?"checked":""} style="width:14px;height:14px;accent-color:#2d7a1b;">
                  <label for="simMode" style="color:#8a6d00;font-weight:600;">Enabled - No real SOL spent</label>
                </div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-section-header">Sandbox Promotion Limits</div>
            <div class="form-section-body">
              <div class="form-row">
                <label class="form-label">Min Trades before Promotion</label>
                <input type="number" class="form-input" data-setting="SANDBOX_MIN_TRADES" style="max-width:80px;" value="${S(p.SANDBOX_MIN_TRADES)}">
              </div>
              <div class="form-row">
                <label class="form-label">Min Simulated PnL (SOL)</label>
                <input type="number" step="0.01" class="form-input" data-setting="SANDBOX_MIN_PNL" style="max-width:100px;" value="${S(p.SANDBOX_MIN_PNL)}">
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-section-header">Discord Alerts</div>
            <div class="form-section-body">
              <div class="form-row">
                <label class="form-label">Webhook URL</label>
                <input type="password" class="form-input" data-setting="DISCORD_WEBHOOK_URL" value="${S(p.DISCORD_WEBHOOK_URL)}" placeholder="https://discord.com/api/webhooks/...">
                <button type="button" class="btn-smallgray" data-action="test-webhook" style="margin-left:6px;">Test</button>
              </div>
              <div class="form-row" style="align-items:flex-start;">
                <label class="form-label" style="padding-top:4px;">Notify me on</label>
                <div style="display:grid;grid-template-columns:repeat(2, minmax(180px, 1fr));gap:8px 20px;width:100%;padding-top:2px;">
                  ${[["DISCORD_NOTIFY_DISCOVERY","Discovery Alerts"],["DISCORD_NOTIFY_SANDBOX_PROMOTION","Sandbox Promotions"],["DISCORD_NOTIFY_COPY_OPEN","Copy BUY / Open"],["DISCORD_NOTIFY_COPY_CLOSE","Copy SELL / Close"],["DISCORD_NOTIFY_COPY_MISS","Missed Trade Alerts"],["DISCORD_NOTIFY_SYNDICATE","Syndicate Alerts"]].map(([d,v])=>`
                    <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
                      <input type="checkbox" data-setting="${d}" ${p[d]?"checked":""}>
                      <span>${v}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-section-header">Execution Fallbacks</div>
            <div class="form-section-body">
              <div class="form-row" style="align-items:flex-start;">
                <label class="form-label" style="padding-top:4px;">Fallback Order</label>
                <div style="display:grid;grid-template-columns:repeat(2, minmax(180px, 1fr));gap:8px 20px;width:100%;padding-top:2px;">
                  <div style="display:flex;align-items:center;gap:8px;font-size:12px;">
                    <span style="color:#2d7a1b;font-weight:700;min-width:16px;">1</span>
                    <span style="color:#1a3a5c;font-weight:600;">Jupiter</span>
                    <span style="color:#56697a;font-size:11px;">Primary, always on</span>
                  </div>
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
                    <input type="checkbox" data-setting="ENABLE_FALLBACK_RAYDIUM" ${p.ENABLE_FALLBACK_RAYDIUM?"checked":""}>
                    <span style="font-weight:600;">2 Raydium</span>
                    <span style="color:#56697a;font-size:11px;">Direct fallback</span>
                  </label>
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
                    <input type="checkbox" data-setting="ENABLE_FALLBACK_ORCA" ${p.ENABLE_FALLBACK_ORCA?"checked":""}>
                    <span style="font-weight:600;">3 Orca</span>
                    <span style="color:#56697a;font-size:11px;">Direct fallback</span>
                  </label>
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
                    <input type="checkbox" data-setting="ENABLE_FALLBACK_BROWSER_PHANTOM" ${p.ENABLE_FALLBACK_BROWSER_PHANTOM?"checked":""}>
                    <span style="font-weight:600;">4 Browser + Phantom</span>
                    <span style="color:#56697a;font-size:11px;">Final fallback</span>
                  </label>
                </div>
              </div>
              <div class="form-hint">Fallbacks only activate when the previous route fails. Raydium and Orca only apply when the copied trade was detected on that DEX.</div>
              <div style="border-top:1px solid #e0e6ed;margin:10px 0 8px;"></div>
              <div class="form-row">
                <label class="form-label">Price Impact Check</label>
                <div style="display:flex;flex-direction:column;gap:4px;width:100%;">
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
                    <input type="checkbox" data-setting="ENABLE_PRICE_IMPACT_CHECK" ${p.ENABLE_PRICE_IMPACT_CHECK?"checked":""}>
                    <span style="font-weight:600;">Adaptive price-impact guard (trader type + BUY/SELL)</span>
                    ${p.ENABLE_PRICE_IMPACT_CHECK?'<span style="color:#a94442;font-size:11px;font-weight:600;">ON - blocks only extreme distorted fills</span>':'<span style="color:#2d7a1b;font-size:11px;font-weight:600;">OFF (recommended)</span>'}
                  </label>
                  <div class="form-hint" style="margin-top:0;">When ON, thresholds are adaptive. Use it to avoid the worst distorted fills, not as a pure slippage replacement.</div>
                </div>
              </div>
              <div style="border-top:1px solid #e0e6ed;margin:10px 0 8px;"></div>
              <div class="form-row" style="align-items:flex-start;">
                <label class="form-label" style="padding-top:4px;">Browser Fallback Runtime</label>
                <div style="width:100%;display:grid;gap:5px;padding-top:2px;">
                  <div style="font-size:12px;"><strong>Source:</strong> <span style="color:#2d7a1b;">Bundled Chromium (app-owned)</span></div>
                  <div style="font-size:11px;color:#555;display:flex;gap:6px;"><strong style="white-space:nowrap;">Browser path:</strong> <span class="mono">${S(o.browserFallbackInfo.detectedPath)}</span></div>
                  <div style="font-size:11px;color:#555;display:flex;gap:6px;"><strong style="white-space:nowrap;">Isolated profile:</strong> <span class="mono">${S(o.browserFallbackInfo.isolatedProfileDir)}</span></div>
                  <div style="font-size:11px;color:#555;display:flex;gap:6px;"><strong style="white-space:nowrap;">Failover queue:</strong> <span class="mono">${S(o.browserFallbackInfo.queueFile)}</span></div>
                </div>
              </div>
              <div class="warning-box">
                Without a Helius key, wallet discovery will hit public RPC rate limits (429s) and most wallet scans will fail.
                This portfolio build keeps that warning for UI fidelity, but all actions here remain simulated.
              </div>
            </div>
          </div>
          <button type="submit" class="btn-save">Save Configuration</button>
        </form>
      </div>
    `}function je(){let p=o.selectedWallet||o.discoveredWallets[0]||null;if(!p)return'<div style="color:#888;font-size:12px;margin-top:20px;text-align:center;">Select a wallet row to view details.</div>';let d=tt(p.copyability?.medianHoldTimeSeconds,p.copyability?.jitoUsagePct),v=_(p),x=B(p.walletAddress),F=p.profitability?.roundTrips?p.profitability.netRealizedPnlSol/p.profitability.roundTrips:null;return`
      <div class="rp-row"><span class="rp-key">Wallet: </span><span class="rp-val mono">${S(p.walletAddress)}</span></div>
      <div class="rp-row"><span class="rp-key">Wallet ID: </span><span class="rp-val">#${H(p.walletAddress)}</span></div>
      <div class="rp-row"><span class="rp-key">Source: </span><span class="rp-val">${S(p.source)}</span></div>

      <div class="card">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;color:#333;">Trade Stats</div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Trades seen</span><span>${p.totalTrades} events</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Profitable trades</span><strong style="color:#2d7a1b;">${p.profitableTrades} / ${p.profitability.roundTrips} won (${Math.round(p.profitability.winRate*100)}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Net PnL (window)</span><span style="color:${p.profitability.netRealizedPnlSol>=0?"#2d7a1b":"#c0392b"};">${S(De(p.profitability.netRealizedPnlSol))}</span>
        </div>
        ${F!==null?`
          <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
            <span>Avg net / trade</span><span style="color:${F>=0?"#2d7a1b":"#c0392b"};">${F>=0?"+":""}${F.toFixed(4)} SOL</span>
          </div>
        `:""}
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Best trade</span><span style="color:#2d7a1b;">+${p.bestTradePnl.toFixed(3)} SOL</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Avg trade size</span><span>${p.avgTradeSizeSol.toFixed(3)} SOL</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <span>Trader type</span><span style="color:${d.color};font-weight:700;">${S(d.label)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;">
          <span>Median hold</span><span>${Math.round(p.copyability.medianHoldTimeSeconds/60)}m</span>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;">
          <strong>Score</strong><strong>${Math.round(p.finalScore)} / 100</strong>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#555;margin-bottom:2px;"><span>- Consistency</span><span>${Math.round(p.consistency.score)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#555;"><span>- Copyability</span><span>${Math.round(p.copyability.score)}</span></div>
      </div>

      <div class="rp-row"><span class="rp-key">Status: </span><span class="rp-val ${v.cls}">${S(v.label)}</span></div>
      <div class="rp-row"><span class="rp-key">Discovered: </span><span class="rp-val">${S(Ue(p.discoveredAt))}</span></div>

      <div class="card">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;color:#333;">Copy Trades (Separated)</div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;"><span>Open trades</span><strong>${x.open.length}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;"><span>- Real</span><span>${x.openReal.length}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>- Sandbox</span><span>${x.openPaper.length}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;"><span>Open size (Real)</span><span>${x.openRealSol.toFixed(4)} SOL</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>Open size (Sandbox)</span><span>${x.openPaperSol.toFixed(4)} SOL</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;"><span>Closed trades</span><strong>${x.closed.length}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;"><span>Real PnL</span><span style="color:${x.realPnl>=0?"#2d7a1b":"#a94442"};">${S(De(x.realPnl))}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;"><span>Sandbox PnL</span><span style="color:${x.paperPnl>=0?"#2d7a1b":"#a94442"};">${S(De(x.paperPnl))}</span></div>
      </div>

      <div style="margin-top:8px;">
        <div style="font-weight:700;margin-bottom:4px;font-size:11px;color:#333;">Notes:</div>
        <textarea data-action="wallet-note" data-address="${S(p.walletAddress)}" style="width:100%;height:55px;resize:vertical;font-family:Segoe UI;font-size:11px;padding:4px;border:1px solid #ccc;border-radius:2px;box-sizing:border-box;" placeholder="Add notes about this wallet...">${S(o.walletNotes[p.walletAddress]||"")}</textarea>
      </div>

      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
        <button class="btn-smallgray" data-action="copy-text" data-value="${S(p.walletAddress)}" data-label="wallet">Copy Wallet</button>
        ${T(p.walletAddress)?`
            <button class="btn-save" style="font-size:11px;padding:4px 10px;background:${T(p.walletAddress)?.state==="paused"?"#2d7a1b":"#8a6d00"};border-color:${T(p.walletAddress)?.state==="paused"?"#236117":"#6f5700"};" data-action="${T(p.walletAddress)?.state==="paused"?"resume-wallet":"pause-wallet"}" data-address="${S(p.walletAddress)}">
              ${T(p.walletAddress)?.state==="paused"?"Resume Copying":"Pause Copying"}
            </button>
            <button class="btn-smallgray" style="background:#a94442;color:#fff;border-color:#8b2f2d;" data-action="remove-wallet" data-address="${S(p.walletAddress)}">Remove Wallet</button>
          `:`<button class="btn-save" style="font-size:11px;padding:4px 10px;" data-action="copy-wallet" data-address="${S(p.walletAddress)}">Copy This Wallet</button>`}
      </div>
    `}function we(){return(o.telemetryActions.length?o.telemetryActions:[{ts:Date.now(),kind:"SEARCH",msg:o.scanning?"Searching wallet...":"Engine idle"}]).map((d,v)=>`
      <div class="log-line" key="${d.ts}-${v}">
        <span class="log-ts">[${S(et(d.ts))}]</span>
        <span class="log-tag ${d.kind==="FOUND"||d.kind==="OPEN"?"green":d.kind==="CLOSE"?"yellow":"blue"}">${S(d.kind)}</span>
        <span class="log-msg"> ${S(d.msg)}</span>
      </div>
    `).join("")}function Ke(){let p=o.activeTargets.filter(v=>v.state==="active").length,d=o.discoveredWallets.filter(v=>v.isApproved).length;return`
      <span class="ss-label">Mode:</span>
      <span class="ss-val">${S(n.labels?.mode||"Smart Money Leaderboard")}</span>
      <span class="ss-sep">-</span>
      <span>${o.scanning?'<span class="ss-ok pulsing">Hunting Active</span>':'<span style="color:#888;">Idle</span>'}</span>
      <span class="ss-sep">-</span>
      <span>Live Targets: <span class="ss-val">${p}</span></span>
      <span class="ss-sep">-</span>
      <span>Sandbox: <span class="${o.sandboxEnabled?"ss-ok":"ss-warn"}">${o.sandboxEnabled?"On":"Off"}</span></span>
      <span class="ss-sep">-</span>
      <span>Stockpile: <span class="ss-val">${o.stats.winnersCount}</span></span>
      <span class="ss-sep">-</span>
      <span>Approved (All-time): <span class="ss-val">${o.stats.totalApproved}</span></span>
      <span class="ss-sep">-</span>
      <span>Scanned: <span class="ss-val">${o.stats.totalScanned.toLocaleString()}</span></span>
      <span class="ss-sep">-</span>
      <span>Approved (Unique): <span class="ss-ok">${d}</span></span>
      <span class="ss-sep">-</span>
      <span>- Rejected: <span class="ss-warn">${o.stats.totalRejected}</span></span>
    `}function _t(){return`
      <div class="sb-item">
        <div class="sb-dot ${o.scanning?"green":"gray"}"></div>
        Engine: <strong>${o.scanning?"Running":"Stopped"}</strong>
      </div>
      <div class="sb-item">
        RPC: <strong style="color:${o.rpcLatency===null?"#888":o.rpcLatency<100?"#5cb85c":o.rpcLatency<300?"#ffd17a":"#ff8a80"};">
          ${o.rpcLatency===null?"N/A":`${o.rpcLatency}ms`}
        </strong>
      </div>
      <div class="sb-item">
        Wallets Scanned: <strong>${o.stats.totalScanned.toLocaleString()}</strong>
      </div>
      <div class="sb-item">
        Mode: ${S(n.labels?.mode||"Smart Money Leaderboard")} | Sandbox ${o.sandboxEnabled?"On":"Off"}
      </div>
      <div class="sb-item" style="margin-left:auto;border-right:none;padding-right:0;color:rgba(255,255,255,0.9);">
        Made by Elvlin (C) 2026
      </div>
    `}function Ht(){switch(o.activeTab){case"monitor":return re();case"targets":return ge();case"trades":return te();case"wallets":return pe();case"logs":return Oe();case"config":return ze();default:return re()}}function V(){i.innerHTML=`
      <style>${Ta}</style>
      <div class="app-shell">
        <div class="menubar">
          <div class="menubar-item" data-action="menu-file">File</div>
          <div class="menubar-item" data-action="menu-view">View</div>
          <div class="menubar-item" data-action="menu-edit">Edit</div>
          <div class="menubar-item" data-action="menu-tools">Tools</div>
          <div class="menubar-item" data-action="menu-help">Help</div>
        </div>

        <div class="toolbar">
          <button class="tb-btn ${o.scanning?"":"start"}" data-action="start" style="opacity:${o.scanning?"0.5":"1"};">
            <img class="tb-icon" src="${l}/start.svg" alt="">Start
          </button>
          <button class="tb-btn ${o.scanning?"stop":""}" data-action="stop" style="opacity:${o.scanning?"1":"0.5"};">
            <img class="tb-icon" src="${l}/stop.svg" alt="">Stop
          </button>
          <div class="tb-sep"></div>
          <button class="tb-btn" data-action="import-db"><img class="tb-icon" src="${l}/import.svg" alt="">Import DB</button>
          <button class="tb-btn" data-action="export-db"><img class="tb-icon" src="${l}/export.svg" alt="">Export DB</button>
        </div>

        <div class="statusstrip">${Ke()}</div>

        <div class="tabbar">
          ${["monitor","targets","trades","wallets","logs","config"].map(p=>`
            <div class="tab ${o.activeTab===p?"active":""}" data-action="switch-tab" data-tab="${p}">${p[0].toUpperCase()+p.slice(1)}</div>
          `).join("")}
          <div class="tab-filter">
            <span style="color:#555;">Filter:</span>
            <input id="globalFilterInput" value="${S(o.filterText)}" placeholder="">
            <button class="btn-smallgray" data-action="refresh">Refresh</button>
          </div>
        </div>

        <div class="main-body">
          <div class="left-panel">${Ht()}</div>
          <div class="right-panel">
            <div class="rp-header"><img class="section-icon" src="${l}/wallet.svg" alt="">Wallet Details</div>
            <div class="rp-body">${je()}</div>
          </div>
        </div>

        <div class="telemetry-header">
          <img class="section-icon" src="${l}/telemetry.svg" alt="">Telemetry
        </div>
        <div class="telemetry-body">${we()}</div>

        <div class="statusbar">${_t()}</div>
      </div>
    `}return i.addEventListener("click",async p=>{let d=p.target instanceof Element?p.target.closest("[data-action]"):null;if(!d)return;let v=d.dataset.action,x=d.dataset.address||"",F=d.dataset.value||"";if(v==="menu-file"){Y(),O("INFO","Export DB completed (simulation)."),c("Exported simulation snapshot.");return}if(v==="menu-view"){o.activeTab="monitor",V();return}if(v==="menu-edit"){o.activeTab="logs",V();return}if(v==="menu-tools"){o.activeTab="config",V();return}if(v==="menu-help"){c(`CopyTrader PRO v1.0
Solana Smart Money Discovery Bot
(C) 2026 Elvlin`);return}if(v==="start"){if(o.scanning)return;ie(),V();return}if(v==="stop"){if(!o.scanning)return;q(),V();return}if(v==="import-db"){w(),O("INFO","Import DB loaded canned simulation data."),c("Imported canned simulation data."),V();return}if(v==="export-db"){Y(),O("INFO","Export DB completed (simulation)."),c("Exported simulation snapshot."),V();return}if(v==="generate-wallet"){X(),V();return}if(v==="dismiss-generated-wallet"){o.generatedWallet=null,V();return}if(v==="jump-config"){o.generatedWallet&&(o.settings.BOT_PRIVATE_KEY=o.generatedWallet.privateKey),o.activeTab="config",V();return}if(v==="switch-tab"){o.activeTab=d.dataset.tab||"monitor",V();return}if(v==="refresh"){O("INFO","Manual refresh executed."),ce(!0);return}if(v==="monitor-bucket"){o.monitorBucket=F,V();return}if(v==="targets-view"){o.targetsView=F,V();return}if(v==="trade-view"){o.tradeListView=F,V();return}if(v==="toggle-trace"){o.showTradesFallbackTrace=F==="trace",V();return}if(v==="backfill-original-pnl"){if(o.isBackfillingOriginalPnl)return;o.isBackfillingOriginalPnl=!0,o.backfillOriginalPnlStatus="Fetching from Solscan...",V(),await new Promise(J=>setTimeout(J,900));let G=0;for(let J of o.closedTrades)typeof J.originalNetPnlSol!="number"&&(J.originalNetPnlSol=Number(s(-.28,.57).toFixed(4)),G+=1);o.isBackfillingOriginalPnl=!1,o.backfillOriginalPnlStatus=`Done: updated ${G}.`,O("INFO",`Original PnL backfill simulated for ${G} trade${G===1?"":"s"}.`),V();return}if(v==="logs-view"){o.logsViewMode=F,o.logsPage=1,V();return}if(v==="logs-page"){let G=o.logsViewMode==="failed"?o.logs.filter(Pe=>/REJECTED|ERROR|FAIL|MISS|WARN|CLOSE/.test(Pe)):o.logs,J=Math.max(1,Math.ceil(G.length/o.logsPerPage));F==="prev"&&(o.logsPage=Math.max(1,o.logsPage-1)),F==="next"&&(o.logsPage=Math.min(J,o.logsPage+1)),V();return}if(v==="select-wallet"){o.selectedWallet=E(x),V();return}if(v==="copy-wallet"){fe(x),V();return}if(v==="pause-wallet"){ye(x),V();return}if(v==="resume-wallet"){b(x),V();return}if(v==="remove-wallet"){y(x),V();return}if(v==="add-found-wallet"){let G=i.getElementById("targetAddInput"),J=String(G?.value||"").trim();if(!J){c("Enter a wallet address first.","error");return}A(!1,J),o.targetAddInput="",V();return}if(v==="add-bot-wallet"){if(!String(o.newBotWalletPrivateKey||"").trim()){c("Paste a private key first.","error");return}L.push({source:"managed",name:String(o.newBotWalletName||"").trim()||`Bot Wallet ${L.length}`,address:R(),solBalance:Number(s(.45,5.25).toFixed(6))}),o.newBotWalletName="",o.newBotWalletPrivateKey="",O("INFO","Managed bot wallet added (simulation)."),V();return}if(v==="copy-text"){try{await navigator.clipboard.writeText(F),c(`${d.dataset.label||"value"} copied.`)}catch{c(`Could not copy ${d.dataset.label||"value"}.`,"error")}return}if(v==="clear-trade-filter"){o.tradeWalletFilter="",o.tradeWalletFilterText="",V();return}v==="test-webhook"&&(O("INFO","Discord webhook test sent (simulation)."),c("Webhook test simulated."),V())}),i.addEventListener("change",p=>{let d=p.target;if(d instanceof HTMLElement){if(d.id==="sbmode"||d.id==="sbmode-targets"){o.sandboxEnabled=d.checked,O("SANDBOX",`Sandbox mode ${o.sandboxEnabled?"enabled":"disabled"}.`),V();return}if(d.id==="defaultCopyBotWallet"){o.defaultCopyBotWallet=d.value;return}if(d.id==="tradeWalletFilter"){o.tradeWalletFilter=d.value,V();return}if(d.dataset.action==="assign-target-bot"){D(d.dataset.address||"",d.value),V();return}d.dataset.setting&&(o.settings[d.dataset.setting]=d.type==="checkbox"?d.checked:d.value)}}),i.addEventListener("input",p=>{let d=p.target;if(d instanceof HTMLElement){if(d.id==="globalFilterInput"||d.id==="monitorFilterInput"){o.filterText=d.value||"",V();return}if(d.id==="tradeWalletFilterText"){o.tradeWalletFilterText=d.value||"",V();return}if(d.id==="targetAddInput"){o.targetAddInput=d.value||"";return}if(d.id==="newBotWalletName"){o.newBotWalletName=d.value||"";return}if(d.id==="newBotWalletPrivateKey"){o.newBotWalletPrivateKey=d.value||"";return}if(d.dataset.action==="wallet-note"){o.walletNotes[d.dataset.address||""]=d.value||"";return}d.dataset.setting&&(o.settings[d.dataset.setting]=d.type==="checkbox"?d.checked:d.value)}}),i.addEventListener("submit",p=>{p.target?.id==="copyTraderConfigForm"&&(p.preventDefault(),O("INFO","Configuration saved to demo session."),c("Configuration saved in demo state."),V())}),g(),V(),r}var Aa="assets/demo/customer-service/source-styles.css",Ea=`
  <div id="mainapp" class="screen">
    <header class="main-header">
      <div class="main-header-left">
        <div class="shell-brand">
          <span class="app-kicker">DeskCS Hub Lite</span>
          <strong>Operator Workspace</strong>
        </div>
        <div class="section-context">
          <span class="app-kicker">Inbox</span>
          <strong>Active customer conversations</strong>
          <p class="muted">Review live messages and manage replies in one focused workspace.</p>
        </div>
      </div>
      <div class="main-header-right">
        <span id="status-badge" class="status-badge paused">Auto Reply Off</span>
        <span class="backend-status-pill ready">Simulation Ready</span>
        <span id="channel-pill" class="channel-pill">Channel: None</span>
      </div>
    </header>
    <div class="main-body">
      <nav class="main-sidebar">
        <div class="sidebar-brand">
          <span class="app-kicker">Navigation</span>
          <strong>Workspace</strong>
        </div>
        <div class="sidebar-nav">
          <a href="#" data-tab="inbox" class="nav-item active">Inbox</a>
          <a href="#" data-tab="knowledge" class="nav-item">Knowledge</a>
          <a href="#" data-tab="reports" class="nav-item">Reports</a>
          <a href="#" data-tab="settings" class="nav-item">Settings</a>
        </div>
      </nav>
      <main class="main-content workspace-mode">
        <div id="tab-inbox" class="tab-pane active">
          <div class="inbox-layout">
            <aside class="inbox-list">
              <div class="list-toolbar">
                <input type="search" id="inbox-search" placeholder="Search conversations">
                <div class="filter-tabs">
                  <button type="button" class="filter-tab active" data-filter="all">All</button>
                  <button type="button" class="filter-tab" data-filter="whatsapp">WhatsApp</button>
                  <button type="button" class="filter-tab" data-filter="telegram">Telegram</button>
                </div>
              </div>
              <ul id="conversation-list" class="conversation-list"></ul>
            </aside>
            <section class="inbox-thread">
              <div class="thread-shell">
                <div class="thread-header">
                  <div class="thread-header-identity">
                    <div id="thread-avatar" class="thread-avatar avatar-fallback unknown" aria-hidden="true"></div>
                    <div class="thread-header-main">
                      <strong id="thread-title">Conversation</strong>
                      <p id="thread-subtitle" class="muted small">Open the app and wait a few seconds for a customer message.</p>
                    </div>
                  </div>
                </div>
                <div id="thread-messages" class="thread-messages"><p class="thread-msg placeholder">Open the app and wait a few seconds for a customer message.</p></div>
                <div class="thread-composer thread-composer-docked">
                  <p id="inbox-action-status" class="inline-status hidden"></p>
                  <div class="composer-input-row">
                    <textarea id="suggested-reply" rows="3" placeholder="Generating auto reply once Auto Reply is enabled..."></textarea>
                    <button type="button" id="inbox-send-now" class="btn btn-primary composer-send">Send</button>
                  </div>
                  <div class="thread-composer-row">
                    <div class="composer-tools">
                      <button type="button" id="inbox-edit-send" class="btn btn-small">Suggest</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <aside class="inbox-side">
              <section class="context-shell">
                <div class="context-tabs">
                  <button type="button" class="context-tab active" data-context-tab="customer">Customer Info</button>
                  <button type="button" class="context-tab" data-context-tab="context">Context</button>
                  <button type="button" class="context-tab" data-context-tab="automation">Automation</button>
                </div>
                <div class="context-shell-scroll">
                  <div class="context-tab-panel active" data-context-panel="customer">
                    <div class="card-header compact-row">
                      <div><span class="app-kicker">Customer</span><h3>Conversation profile</h3></div>
                    </div>
                    <div id="customer-data-summary" class="moderation-summary-grid">
                      <span><strong>Name</strong><em>Select a conversation</em></span>
                      <span><strong>Channel</strong><em>-</em></span>
                      <span><strong>Customer ID</strong><em>-</em></span>
                      <span><strong>Last activity</strong><em>-</em></span>
                    </div>
                  </div>
                  <div class="context-tab-panel" data-context-panel="context">
                    <div class="card-header compact-row">
                      <div><span class="app-kicker">Store</span><h3>Context data</h3></div>
                      <button type="button" id="live-data-refresh" class="btn btn-small btn-secondary">Refresh</button>
                    </div>
                    <div id="live-data-shopee" class="context-data-empty muted">Waiting for incoming conversation</div>
                  </div>
                  <div class="context-tab-panel" data-context-panel="automation">
                    <div class="card-header compact-row">
                      <div><span class="app-kicker">Automation</span><h3>Reply controls</h3></div>
                    </div>
                    <div class="settings-stack">
                      <label class="toggle-label inbox-toggle"><input type="checkbox" id="auto-reply"><span>Auto Reply</span></label>
                      <label class="toggle-label inbox-toggle"><input type="checkbox" id="channel-wa" checked disabled><span>WhatsApp enabled</span></label>
                      <label class="toggle-label inbox-toggle"><input type="checkbox" id="channel-tg" checked disabled><span>Telegram enabled</span></label>
                      <label class="toggle-label inbox-toggle"><input type="checkbox" id="link-only-mode" disabled><span>Link-only fallback</span></label>
                      <p id="auto-reply-hint" class="automation-hint">Waiting for the next simulated customer message.</p>
                      <div class="automation-tools">
                        <button type="button" id="inbox-save-knowledge" class="btn btn-small">Save current reply to Knowledge</button>
                      </div>
                      <div class="template-manager">
                        <div class="template-manager-header">
                          <span class="app-kicker">Templates</span>
                          <strong>Quick replies</strong>
                        </div>
                        <ul id="quick-replies-list" class="quick-replies-list"></ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </div>
        <div id="tab-knowledge" class="tab-pane">
          <div id="first-time-knowledge-card" class="first-time-knowledge-card">
            <h2>Knowledge cards used in this demo</h2>
            <p>This portfolio simulation focuses on product-fit questions, bug troubleshooting, and normal retail buying questions.</p>
            <div class="first-time-knowledge-actions">
              <button type="button" id="knowledge-open-btn" class="btn btn-primary">Open knowledge</button>
            </div>
          </div>
          <div id="knowledge-main" class="hidden">
            <h2>Knowledge</h2>
            <div class="knowledge-status-bar">
              <span>Knowledge items: <strong id="knowledge-items">0</strong></span>
              <span>Document chunks: <strong id="knowledge-chunks">0</strong></span>
              <span>Last indexed: <strong id="knowledge-last-indexed">-</strong></span>
              <span>Embeddings size: <strong id="knowledge-size-mb">0</strong> MB</span>
            </div>
            <h3>File list</h3>
            <ul id="knowledge-file-list" class="knowledge-file-list"></ul>
            <h3>Saved Answers</h3>
            <ul id="knowledge-saved-answers" class="knowledge-saved-list"></ul>
            <h3>Search knowledge</h3>
            <input type="search" id="knowledge-search" placeholder="Search by question or topic..." class="product-search">
            <ul id="knowledge-search-results" class="knowledge-saved-list"></ul>
          </div>
        </div>
        <div id="tab-reports" class="tab-pane">
          <h2>Reports</h2>
          <div class="reports-sections">
            <section class="report-block"><h3>Daily questions</h3><ul id="report-daily-questions" class="report-list"></ul></section>
            <section class="report-block"><h3>Product interest</h3><ul id="report-product-interest" class="report-list"></ul></section>
            <section class="report-block"><h3>Knowledge gap</h3><ul id="report-knowledge-gap" class="report-list"></ul></section>
            <section class="report-block"><h3>Response time</h3><p id="report-response-time" class="muted">-</p></section>
          </div>
          <section class="report-block report-preview-block">
            <h3>Preview</h3>
            <pre id="report-preview-content" class="report-preview-content">Preview updates from the simulated conversations.</pre>
          </section>
        </div>
        <div id="tab-settings" class="tab-pane">
          <div class="settings-subtabs" aria-label="Settings modes">
            <button type="button" class="settings-subtab active" data-settings-tab="basic">Basic</button>
            <button type="button" class="settings-subtab" data-settings-tab="advanced">Advanced</button>
          </div>
          <div class="settings-sections">
            <section class="content-card settings-card settings-card-wide settings-section-basic">
              <h3>Store link</h3>
              <input type="url" id="settings-store-link" placeholder="https://...">
            </section>
            <section class="content-card settings-card settings-card-wide settings-section-basic">
              <h3>Basic</h3>
              <div class="form-group"><label for="settings-fallback">Fallback on reply failure</label><input type="text" id="settings-fallback"></div>
              <div class="form-group"><label for="settings-report-time">Daily report time</label><input type="time" id="settings-report-time" value="08:00"></div>
            </section>
            <section class="content-card settings-card settings-card-wide settings-section-advanced">
              <h3>Advanced (prompts)</h3>
              <label>Reply system prompt</label>
              <textarea id="settings-prompt-reply" rows="4"></textarea>
              <label>Ingestion prompt</label>
              <textarea id="settings-prompt-ingestion" rows="3"></textarea>
              <label>Learning prompt</label>
              <textarea id="settings-prompt-learning" rows="2"></textarea>
            </section>
            <section class="content-card settings-card settings-card-wide settings-section-advanced">
              <h3>Logs</h3>
              <pre id="settings-logs-content" class="settings-logs-pre">Click Refresh to load.</pre>
            </section>
          </div>
        </div>
      </main>
    </div>
  </div>
`,Ca=`Daily Customer Service Summary

Top product demand: NovaSound X5 Headset
Most common product questions: function, comfort, best user fit
Most common support question: lamp flicker and first-step fixes
Most common retail question: stock, shipping, warranty, compatibility`,Ma=`[info] boot: demo mounted
[info] state: waiting for first simulated customer message`,Ge=[{id:"c1",customerName:"Alya Setiawan",channel:"whatsapp",product:"NovaSound X5 Headset",liveData:"Stock: 18 units | Price: Rp 899.000 | Best for: long office calls and casual gaming",incoming:"Hi, does the NovaSound X5 stay comfortable for 4 to 5 hours of calls?",draft:"The NovaSound X5 is designed for long daily use, with soft over-ear cushions and a moderate clamp force.",reply:"Yes. The NovaSound X5 is designed for long call sessions with soft over-ear cushions and moderate clamp pressure. It suits office calls, study, and casual gaming."},{id:"c2",customerName:"Marco Rivera",channel:"telegram",product:"LumaDesk Pro Lamp",liveData:"Warranty: 12 months | Common issue: wrong adapter can cause flicker | Replacement stock: 42 units",incoming:"My desk lamp still flickers after I changed the cable. What should I try next?",draft:"The safest next step is to test the original adapter, reconnect the cable firmly, and reset the touch control before moving to warranty.",reply:"Please test the original adapter, reconnect the cable firmly, and hold the touch control for 10 seconds to reset the light profile. If it still flickers after that, it should move to warranty support."},{id:"c3",customerName:"Dina Hartono",channel:"whatsapp",product:"FlexiCharge Power Bank",liveData:"Stock: 7 units | Price: Rp 559.000 | Shipping: Same-day before 15:00",incoming:"Is the FlexiCharge in stock, can it ship today, and does it work with Samsung phones?",draft:"This is a standard retail question about stock, shipping, and compatibility, and current stock is available.",reply:"Yes, it is in stock, same-day shipping is available before the cutoff time, and it supports standard fast charging for many Samsung phones."}];function de(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function at(e){try{return new Date(e).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return"--:--"}}function La(){if(document.head.querySelector("[data-deskcs-source-css]"))return;let e=document.createElement("link");if(e.rel="stylesheet",e.href=Aa,e.dataset.deskcsSourceCss="1",document.head.appendChild(e),!document.head.querySelector("[data-deskcs-demo-fixes]")){let t=document.createElement("style");t.dataset.deskcsDemoFixes="1",t.textContent=`
      .deskcs-root {
        height: 100%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        background:
          radial-gradient(circle at top right, rgba(36, 89, 166, 0.08), transparent 24%),
          linear-gradient(180deg, #f5f8fb 0%, #eef3f7 100%);
      }
      .deskcs-root .screen,
      .deskcs-root #mainapp,
      .deskcs-root .main-body,
      .deskcs-root .main-content,
      .deskcs-root #tab-inbox.active {
        min-height: 0;
      }
      .deskcs-root .main-content.workspace-mode #tab-inbox.active {
        height: 100%;
      }
      .deskcs-root .main-header {
        flex-wrap: wrap;
        align-items: center;
        row-gap: 8px;
        column-gap: 14px;
        padding: 10px 16px;
      }
      .deskcs-root .status-badge {
        padding: 4px 10px;
        min-width: 64px;
        text-align: center;
      }
      .deskcs-root .toggle-label {
        flex: 0 0 auto;
        min-width: max-content;
        font-size: 12px;
        line-height: 1;
      }
      .deskcs-root .toggle-label input {
        inline-size: 13px;
        block-size: 13px;
      }
      .deskcs-root .inbox-layout { min-width: 0; grid-template-columns: 260px minmax(0, 1fr) 300px; }
      .deskcs-root .inbox-list,
      .deskcs-root .inbox-side,
      .deskcs-root .inbox-thread { min-width: 0; }
      .deskcs-root .list-toolbar input { min-width: 150px; flex: 1 1 160px; }
      .deskcs-root .filter-tabs { display: flex; flex-wrap: wrap; gap: 4px; }
      .deskcs-root .filter-tab {
        flex: 0 0 auto;
        min-height: 28px;
        padding: 4px 9px;
        font-size: 12px;
        line-height: 1.1;
      }
      .deskcs-root .btn,
      .deskcs-root .btn-small {
        padding: 6px 10px;
        font-size: 12px;
        line-height: 1.15;
      }
      .deskcs-root .btn-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .deskcs-root .btn-row .btn {
        flex: 0 1 auto;
        max-width: 100%;
        min-width: 0;
        min-height: 30px;
        white-space: normal;
        text-align: center;
      }
      .deskcs-root #inbox-send-now,
      .deskcs-root #inbox-save-knowledge {
        min-width: 96px;
      }
      .deskcs-root .quick-replies-list {
        display: grid;
        gap: 6px;
      }
      .deskcs-root .quick-replies-list li {
        list-style: none;
        padding: 6px 8px;
        border: 1px solid #d9e4ef;
        border-radius: 6px;
        background: #f8fbff;
      }
      .deskcs-root .thread-msg {
        overflow-wrap: anywhere;
        word-break: break-word;
      }
      .deskcs-root .thread-msg-meta {
        display: flex;
        justify-content: space-between;
        gap: 0.75rem;
        flex-wrap: wrap;
        margin-top: 0.5rem;
        font-size: 0.78rem;
        color: var(--text-muted);
      }
      .deskcs-root .thread-msg-body { white-space: pre-wrap; word-break: break-word; }
      .deskcs-root .thread-msg.placeholder {
        margin: 0;
        padding: 1rem;
        color: var(--text-muted);
        background: transparent;
        border: 1px dashed #d8e3ee;
      }
      .deskcs-root .thread-msg.system {
        margin-inline: 1.5rem;
        background: #edf2f8;
        border: 1px solid #dce6f0;
      }
      .deskcs-root .settings-section-advanced.hidden,
      .deskcs-root .settings-section-basic.hidden {
        display: none !important;
      }
      .deskcs-root .quick-replies-list li { overflow-wrap: anywhere; }
    `,document.head.appendChild(t)}}function Ia(){return{tab:"inbox",contextTab:"customer",settingsTab:"basic",filter:"all",search:"",running:!1,selectedId:null,pendingId:null,stepIndex:0,knowledgeOpen:!1,quickReplies:["I checked the product details for you.","Let me verify the safest fix step first.","I can send the product link if you want to order now."],docs:[{name:"Product Catalog Q1 2026.pdf",status:"Indexed"},{name:"Troubleshooting and Fix Guide.docx",status:"Indexed"},{name:"Retail FAQ Patterns.txt",status:"Indexed"}],savedAnswers:[],knowledgeCards:[{question:"product features",answer:"Answer with the main function first, then explain which user it fits best."},{question:"bug troubleshooting",answer:"Confirm the symptom, give safe fix steps, and mention warranty when needed."},{question:"retail buying questions",answer:"Common questions are stock, shipping, warranty, color, size, and compatibility."}],reports:{daily:["Product function and best user fit: 21 questions","Bug reports and fixing steps: 16 questions","Retail questions about stock, shipping, and warranty: 14 questions"],interest:["NovaSound X5 Headset: 31 interested chats","LumaDesk Pro Lamp: 19 support chats","FlexiCharge Power Bank: 14 pre-purchase chats"],gap:["Airline carry-on rules for power banks by region","Samsung-specific fast-charge wattage confirmation","Lamp flicker escalation rules by adapter model"],response:"Avg: 4.2 s | API: 280 ms"},settings:{store:"https://demo-store.example/catalog",fallback:"Thanks for your question. I can give verified product details, buying info, or basic fix steps.",time:"08:00",prompt:"Explain product function and user fit first. For bugs, explain the symptom and safe fix steps. For retail questions, answer stock, shipping, warranty, compatibility, and return details when grounded."},conversations:Ge.map(e=>({id:e.id,customerName:e.customerName,customerId:`${e.channel==="telegram"?"tg":"wa"}_${e.id}`,channel:e.channel,product:e.product,liveData:"No live data yet",reply:"",unread:!1,updatedAt:0,messages:[]}))}}function It(e,t={},a){La();let n=document.createElement("div");n.className="window-shell-host",n.innerHTML=`<div class="deskcs-root">${Ea}</div>`;let r=typeof e?.createToast=="function"?e.createToast:null,i=Ia(),c=null,l=null,h=null,m=w=>n.querySelector(w),u=w=>Array.from(n.querySelectorAll(w)),s={status:m("#status-badge"),channelPill:m("#channel-pill"),auto:m("#auto-reply"),hint:m("#auto-reply-hint"),nav:u(".nav-item"),panes:u(".tab-pane"),filters:u(".filter-tab"),search:m("#inbox-search"),list:m("#conversation-list"),thread:m("#thread-messages"),threadAvatar:m("#thread-avatar"),threadTitle:m("#thread-title"),threadSubtitle:m("#thread-subtitle"),live:m("#live-data-shopee"),reply:m("#suggested-reply"),inboxStatus:m("#inbox-action-status"),quick:m("#quick-replies-list"),contextTabs:u(".context-tab"),contextPanels:u(".context-tab-panel"),customerSummary:m("#customer-data-summary"),knowledgeOpenBtn:m("#knowledge-open-btn"),knowledgeCard:m("#first-time-knowledge-card"),knowledgeMain:m("#knowledge-main"),ki:m("#knowledge-items"),kc:m("#knowledge-chunks"),kl:m("#knowledge-last-indexed"),km:m("#knowledge-size-mb"),kfiles:m("#knowledge-file-list"),ksaved:m("#knowledge-saved-answers"),ksearch:m("#knowledge-search"),kresults:m("#knowledge-search-results"),rd:m("#report-daily-questions"),ri:m("#report-product-interest"),rg:m("#report-knowledge-gap"),rr:m("#report-response-time"),rp:m("#report-preview-content"),settingsStore:m("#settings-store-link"),settingsFallback:m("#settings-fallback"),settingsTime:m("#settings-report-time"),settingsTabs:u(".settings-subtab"),settingsBasic:u(".settings-section-basic"),settingsAdvanced:u(".settings-section-advanced"),spr:m("#settings-prompt-reply"),spi:m("#settings-prompt-ingestion"),spl:m("#settings-prompt-learning"),logs:m("#settings-logs-content")};function k(){return i.conversations.find(w=>w.id===i.selectedId)||null}function R(w,M,A){if(w){if(!A){w.textContent="",w.className="inline-status hidden";return}w.textContent=A,w.className=`inline-status ${M||"info"}`}}function C(){c&&clearTimeout(c),l&&clearTimeout(l),h&&clearTimeout(h),c=null,l=null,h=null}function L(){let w=k();s.status.textContent=i.running?"Auto Reply On":"Auto Reply Off",s.status.className=`status-badge ${i.running?"running":"paused"}`,s.auto.checked=i.running,s.channelPill.textContent=`Channel: ${w?w.channel:"None"}`,i.pendingId?s.hint.textContent="A new customer message arrived. Turn on Auto Reply to continue the simulation.":s.hint.textContent="Waiting for the next simulated customer message."}function o(){let w=i.search.trim().toLowerCase(),M=i.conversations.filter(A=>{let se=i.filter==="all"||A.channel===i.filter,ue=`${A.customerName} ${A.product}`.toLowerCase().includes(w);return se&&ue});s.list.innerHTML=M.map(A=>{let se=A.id===i.selectedId?"selected":"",ue=A.unread?' <span style="color:#c53030;font-size:12px;">new</span>':"";return`<li class="${se}" data-id="${A.id}">
        <div class="conversation-row">
          <div class="conversation-avatar avatar-fallback ${A.channel==="telegram"?"telegram":"whatsapp"}" aria-hidden="true"></div>
          <div class="conversation-body">
            <div class="conversation-title">${de(A.customerName)}${ue}</div>
            <div class="conversation-meta">${de(A.product)}</div>
            <div class="conversation-meta">${de(A.channel)} \xB7 ${de(A.customerId)}</div>
            <span class="conversation-state">${A.messages.length?de(A.messages[A.messages.length-1].direction==="out"?"Waiting":"Needs reply"):"Idle"}</span>
          </div>
        </div>
      </li>`}).join("")}function H(){let w=k();if(!w||!w.messages.length){s.threadAvatar.className="thread-avatar avatar-fallback unknown",s.threadTitle.textContent="Conversation",s.threadSubtitle.textContent="Open the app and wait a few seconds for a customer message.",s.thread.innerHTML='<p class="thread-msg placeholder">Open the app and wait a few seconds for a customer message.</p>',s.reply.value="",s.live.textContent="Waiting for incoming conversation";return}s.threadAvatar.className=`thread-avatar avatar-fallback ${w.channel==="telegram"?"telegram":"whatsapp"}`,s.threadTitle.textContent=w.customerName,s.threadSubtitle.textContent=`${w.channel} \xB7 ${w.customerId}`,s.thread.innerHTML=w.messages.map(M=>`<div class="thread-msg ${M.direction==="system"?"system":M.direction==="out"?"out":"in"}"><div class="thread-msg-body">${de(M.text)}</div><div class="thread-msg-meta"><span>${M.direction==="in"?"Customer":M.direction==="out"?"DeskCS":"Automation"}</span><span>${at(M.at)}</span></div></div>`).join(""),s.reply.value=w.reply,s.live.textContent=w.liveData,s.thread.scrollTop=s.thread.scrollHeight}function K(){let w=k();s.customerSummary.innerHTML=w?`<span><strong>Name</strong><em>${de(w.customerName)}</em></span><span><strong>Channel</strong><em>${de(w.channel)}</em></span><span><strong>Customer ID</strong><em>${de(w.customerId)}</em></span><span><strong>Last activity</strong><em>${at(w.updatedAt)}</em></span>`:"<span><strong>Name</strong><em>Select a conversation</em></span><span><strong>Channel</strong><em>-</em></span><span><strong>Customer ID</strong><em>-</em></span><span><strong>Last activity</strong><em>-</em></span>",s.contextTabs.forEach(M=>M.classList.toggle("active",M.dataset.contextTab===(i.contextTab||"customer"))),s.contextPanels.forEach(M=>M.classList.toggle("active",M.dataset.contextPanel===(i.contextTab||"customer")))}function E(){s.quick.innerHTML=i.quickReplies.map((w,M)=>`<li data-index="${M}">${de(w)}</li>`).join("")}function T(){if(s.knowledgeCard.classList.toggle("hidden",i.knowledgeOpen),s.knowledgeMain.classList.toggle("hidden",!i.knowledgeOpen),!i.knowledgeOpen)return;s.ki.textContent=String(i.savedAnswers.length+i.knowledgeCards.length),s.kc.textContent="286",s.kl.textContent="March 9, 2026 09:14",s.km.textContent="18.2",s.kfiles.innerHTML=i.docs.map(A=>`<li>${de(A.name)} - ${de(A.status)}</li>`).join(""),s.ksaved.innerHTML=i.savedAnswers.length?i.savedAnswers.map(A=>`<li>${de(A.question)} -> ${de(A.answer)}</li>`).join(""):'<li class="muted">None yet.</li>';let w=(s.ksearch.value||"").trim().toLowerCase(),M=w?i.knowledgeCards.filter(A=>`${A.question} ${A.answer}`.toLowerCase().includes(w)):i.knowledgeCards;s.kresults.innerHTML=M.map(A=>`<li>${de(A.question)} -> ${de(A.answer)}</li>`).join("")}function _(){s.rd.innerHTML=i.reports.daily.map(w=>`<li>${de(w)}</li>`).join(""),s.ri.innerHTML=i.reports.interest.map(w=>`<li>${de(w)}</li>`).join(""),s.rg.innerHTML=i.reports.gap.map(w=>`<li>${de(w)}</li>`).join(""),s.rr.textContent=i.reports.response,s.rp.textContent=Ca}function B(){s.settingsStore.value=i.settings.store,s.settingsFallback.value=i.settings.fallback,s.settingsTime.value=i.settings.time,s.spr.value=i.settings.prompt,s.spi.value="Extract grounded product and support knowledge only.",s.spl.value="Store reusable answers without volatile price or stock values.",s.logs.textContent=Ma,s.settingsTabs.forEach(w=>w.classList.toggle("active",w.dataset.settingsTab===(i.settingsTab||"basic"))),s.settingsBasic.forEach(w=>w.classList.toggle("hidden",(i.settingsTab||"basic")!=="basic")),s.settingsAdvanced.forEach(w=>w.classList.toggle("hidden",(i.settingsTab||"basic")!=="advanced"))}function W(){L(),o(),H(),K(),E(),T(),_(),B()}function O(w=4500){i.pendingId||(c=setTimeout(()=>{let M=Ge[i.stepIndex%Ge.length];i.stepIndex+=1;let A=i.conversations.find(ue=>ue.id===M.id);if(!A)return;let se=Date.now();A.messages=[{direction:"in",text:M.incoming,at:se}],A.reply="",A.liveData=M.liveData,A.updatedAt=se,A.unread=!0,i.selectedId=A.id,i.pendingId=A.id,R(s.inboxStatus,"info",i.running?"New customer message received. Generating auto reply.":"New customer message received. Auto Reply is still paused."),r?.(`${M.channel==="telegram"?"Telegram":"WhatsApp"} \xB7 ${M.customerName}: ${M.incoming}`,"info"),W(),i.running&&I()},w))}function I(){let w=k();if(!w||!i.pendingId)return;let M=Ge.find(A=>A.id===w.id);M&&(l=setTimeout(()=>{w.messages.push({direction:"system",text:"Auto reply generated from product/support knowledge.",at:Date.now()}),w.reply=M.draft,w.updatedAt=Date.now(),R(s.inboxStatus,"info","Auto reply generated. Sending in a moment."),W(),h=setTimeout(()=>{w.messages.push({direction:"out",text:M.reply,at:Date.now()}),w.reply=M.reply,w.updatedAt=Date.now(),w.unread=!1,i.pendingId=null,R(s.inboxStatus,"success","Simulated reply sent to customer."),W(),O(9e3)},3200)},2400))}function Y(w){i.tab=w,s.nav.forEach(M=>M.classList.toggle("active",M.dataset.tab===w)),s.panes.forEach(M=>M.classList.toggle("active",M.id===`tab-${w}`))}return n.addEventListener("click",w=>{let M=w.target.closest(".nav-item");if(M){w.preventDefault(),Y(M.dataset.tab||"inbox");return}let A=w.target.closest(".filter-tab");if(A){i.filter=A.dataset.filter||"all",s.filters.forEach(b=>b.classList.toggle("active",b===A)),o();return}let se=w.target.closest(".context-tab");if(se){i.contextTab=se.dataset.contextTab||"customer",K();return}let ue=w.target.closest(".settings-subtab");if(ue){i.settingsTab=ue.dataset.settingsTab||"basic",B();return}let fe=w.target.closest("#conversation-list li[data-id]");if(fe){i.selectedId=fe.dataset.id,H(),o();return}let ye=w.target.closest("#quick-replies-list li[data-index]");if(ye){let b=i.quickReplies[Number(ye.dataset.index)]||"";s.reply.value=`${s.reply.value}${s.reply.value?" ":""}${b}`;return}if(w.target.closest("#live-data-refresh")){let b=k();b&&b.messages.length&&(b.liveData=`${b.liveData} | Last sync: ${at(Date.now())}`,H());return}if(w.target.closest("#inbox-send-now")){let b=k(),y=s.reply.value.trim();if(!b||!y)return;b.messages.push({direction:"out",text:y,at:Date.now()}),b.reply=y,b.updatedAt=Date.now(),b.unread=!1,i.pendingId=null,R(s.inboxStatus,"success","Reply sent manually."),W(),O(9e3);return}if(w.target.closest("#inbox-save-knowledge")){let b=s.reply.value.trim(),y=k();if(!b||!y)return;i.savedAnswers.unshift({question:y.product,answer:b}),i.knowledgeOpen=!0,T();return}w.target.closest("#knowledge-open-btn")&&(i.knowledgeOpen=!0,T())}),s.search.addEventListener("input",()=>{i.search=s.search.value||"",o()}),s.ksearch.addEventListener("input",T),s.auto.addEventListener("change",()=>{i.running=!!s.auto.checked,L(),i.running?I():(l&&clearTimeout(l),h&&clearTimeout(h),l=null,h=null,R(s.inboxStatus,"info","Auto Reply paused."))}),W(),O(4500),a?.setTitle&&a.setTitle(t.windowTitle||"DeskCS Hub Lite"),n.cleanup=()=>{C()},n}var Te="assets/demo/winamp/skin",Na=`
  :host {
    display: block;
    height: 100%;
    font-family: Tahoma, "MS Sans Serif", sans-serif;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .wa-shell {
    width: 275px;
    height: 116px;
    margin: 0 auto;
    position: relative;
    background: url("${Te}/MAIN.BMP") no-repeat 0 0;
    image-rendering: pixelated;
    image-rendering: crisp-edges;
    overflow: hidden;
    user-select: none;
  }

  .wa-topbar {
    position: absolute;
    inset: 0 0 auto 0;
    height: 14px;
    background:
      linear-gradient(180deg, #2f2b57 0%, #262247 100%);
    border-top: 1px solid #8c86b2;
    border-bottom: 1px solid #120f26;
    pointer-events: none;
    z-index: 1;
  }

  .wa-hit {
    position: absolute;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    z-index: 4;
  }

  .wa-hit:focus {
    outline: none;
  }

  .wa-hit--mini {
    top: 2px;
    width: 11px;
    height: 11px;
  }

  .wa-hit--min { left: 243px; }
  .wa-hit--shade { left: 253px; }
  .wa-hit--close { left: 263px; }

  .wa-hit--visible::before {
    content: "";
    position: absolute;
    inset: 0;
    border: 1px solid #2a2848;
    background: linear-gradient(180deg, #f7f6bd 0%, #ccb56a 100%);
    box-shadow: inset 1px 1px 0 rgba(255,255,255,0.65);
  }

  .wa-hit--visible::after {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-family: Tahoma, "MS Sans Serif", sans-serif;
    font-size: 8px;
    line-height: 1;
    font-weight: 700;
    color: #241f44;
  }

  .wa-hit--min.wa-hit--visible::after {
    content: "_";
    padding-bottom: 4px;
  }

  .wa-hit--shade.wa-hit--visible::after {
    content: "=";
  }

  .wa-hit--close.wa-hit--visible::after {
    content: "x";
    color: #521111;
  }

  .wa-titlebar {
    position: absolute;
    left: 60px;
    top: 0;
    width: 156px;
    height: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #d7d6ef;
    text-shadow: 1px 1px 0 #17132f;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0;
    white-space: nowrap;
    overflow: hidden;
    z-index: 2;
  }

  .wa-titlebar span {
    display: block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .wa-text {
    position: absolute;
    left: 111px;
    top: 24px;
    width: 153px;
    height: 12px;
    overflow: hidden;
    color: #00e000;
    font-size: 8px;
    line-height: 12px;
    letter-spacing: 0.2px;
    text-shadow: 0 0 1px #000;
    white-space: nowrap;
  }

  .wa-text span {
    display: block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .wa-meta {
    position: absolute;
    left: 110px;
    top: 43px;
    width: 94px;
    height: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #cfd4ff;
    font-size: 7px;
    letter-spacing: 0.3px;
    text-transform: lowercase;
  }

  .wa-mode {
    position: absolute;
    left: 212px;
    top: 41px;
    width: 29px;
    height: 12px;
    background: url("${Te}/MONOSTER.BMP") no-repeat 0 0;
    image-rendering: pixelated;
  }

  .wa-mode.is-stereo {
    background-position: 0 0;
  }

  .wa-time {
    position: absolute;
    left: 37px;
    top: 26px;
    width: 81px;
    height: 13px;
    display: flex;
    gap: 0;
  }

  .wa-digit {
    width: 9px;
    height: 13px;
    background-image: url("${Te}/NUMBERS.BMP");
    background-repeat: no-repeat;
    image-rendering: pixelated;
  }

  .wa-digit.is-colon {
    width: 4px;
    background-position: -90px 0;
  }

  .wa-slider {
    position: absolute;
    appearance: none;
    background: transparent;
    margin: 0;
  }

  .wa-slider::-webkit-slider-thumb {
    appearance: none;
    width: 14px;
    height: 11px;
    border: none;
    background: url("${Te}/POSBAR.BMP") no-repeat 248px 0;
    image-rendering: pixelated;
    cursor: pointer;
    margin-top: 0;
  }

  .wa-slider::-moz-range-thumb {
    width: 14px;
    height: 11px;
    border: none;
    background: url("${Te}/POSBAR.BMP") no-repeat 248px 0;
    image-rendering: pixelated;
    cursor: pointer;
  }

  .wa-slider::-webkit-slider-runnable-track {
    height: 10px;
    background: transparent;
  }

  .wa-slider::-moz-range-track {
    height: 10px;
    background: transparent;
    border: none;
  }

  .wa-progress {
    left: 16px;
    top: 72px;
    width: 248px;
    height: 10px;
  }

  .wa-volume {
    left: 107px;
    top: 57px;
    width: 68px;
    height: 13px;
  }

  .wa-balance {
    left: 177px;
    top: 57px;
    width: 38px;
    height: 13px;
  }

  .wa-button {
    position: absolute;
    top: 88px;
    width: 23px;
    height: 18px;
    padding: 0;
    border: none;
    background-image: url("${Te}/CBUTTONS.BMP");
    background-repeat: no-repeat;
    image-rendering: pixelated;
    cursor: pointer;
  }

  .wa-button.is-active,
  .wa-button:active {
    background-position-y: -18px;
  }

  .wa-prev { left: 16px; background-position-x: 0; }
  .wa-play { left: 39px; background-position-x: -23px; }
  .wa-pause { left: 62px; background-position-x: -46px; }
  .wa-stop { left: 85px; background-position-x: -69px; }
  .wa-next { left: 108px; background-position-x: -92px; }
  .wa-eject { left: 136px; width: 22px; background-position-x: -114px; }

  .wa-shufrep {
    position: absolute;
    top: 89px;
    width: 28px;
    height: 15px;
    padding: 0;
    border: none;
    background-image: url("${Te}/SHUFREP.BMP");
    background-repeat: no-repeat;
    image-rendering: pixelated;
    cursor: pointer;
  }

  .wa-shuffle { left: 164px; background-position: 0 0; }
  .wa-repeat { left: 210px; background-position: -46px 0; }
  .wa-shuffle.is-on { background-position: 0 -30px; }
  .wa-repeat.is-on { background-position: -46px -30px; }

  .wa-status {
    position: absolute;
    left: 242px;
    top: 42px;
    width: 20px;
    height: 9px;
    background: url("${Te}/PLAYPAUS.BMP") no-repeat 0 0;
    image-rendering: pixelated;
  }

  .wa-status.is-play {
    background-position: 0 0;
  }

  .wa-status.is-pause {
    background-position: -21px 0;
  }

  .wa-vis {
    position: absolute;
    left: 24px;
    top: 44px;
    width: 74px;
    height: 16px;
    display: flex;
    align-items: flex-end;
    gap: 1px;
    padding: 0 2px 1px;
  }

  .wa-vis span {
    width: 3px;
    background: linear-gradient(180deg, #72ff00, #0f6c00);
    box-shadow: 0 0 1px rgba(0,0,0,0.65);
  }
`;function Ra(e,t,a){return Math.min(a,Math.max(t,e))}function Da(e){return{0:0,1:-9,2:-18,3:-27,4:-36,5:-45,6:-54,7:-63,8:-72,9:-81,"-":-90}[e]??0}function Ba(e){let t=Math.max(0,Math.floor(e)),a=String(Math.floor(t/60)).padStart(2,"0"),n=String(t%60).padStart(2,"0");return`${a}:${n}`}function Nt(e,t={},a){let n=document.createElement("div"),r=n.attachShadow({mode:"open"}),i=new Audio(t.audioSrc||"");i.preload="auto";let c=!1,l={title:t.trackTitle||t.title||"test.wav",subtitle:t.subtitle||"Audiobook Creator Demo",audioSrc:t.audioSrc||"",duration:0,currentTime:0,volume:80,balance:50,playing:!1,paused:!1,shuffle:!1,repeat:!1,kbps:t.kbps||1411,khz:t.khz||44,stereo:!0,bars:[5,10,7,12,6,11,4,9,8,13,7,10,5,9,6,11,8,12]};i.volume=l.volume/100;function h({unload:C=!1}={}){i.pause(),i.currentTime=0,l.currentTime=0,l.playing=!1,l.paused=!1,C&&(i.removeAttribute("src"),i.load()),k()}function m(){c||(c=!0,h({unload:!0}))}function u(){l.bars=l.bars.map((C,L)=>{let o=l.playing?L%4-1+Math.round(Math.random()*3):-2;return Ra(C+o,2,15)})}function s(C){typeof e?.createToast=="function"&&e.createToast(C)}function k(){let C=Ba(l.currentTime).split("");r.innerHTML=`
      <style>${Na}</style>
      <div class="wa-shell">
        <div class="wa-topbar" aria-hidden="true"></div>
        <button class="wa-hit wa-hit--mini wa-hit--min wa-hit--visible" type="button" data-action="minimize" aria-label="Minimize"></button>
        <button class="wa-hit wa-hit--mini wa-hit--shade wa-hit--visible" type="button" data-action="shade" aria-label="Shade"></button>
        <button class="wa-hit wa-hit--mini wa-hit--close wa-hit--visible" type="button" data-action="close" aria-label="Close"></button>

        <div class="wa-titlebar"><span>ElvAmp</span></div>
        <div class="wa-text"><span>${l.title}   ***   ${l.subtitle}</span></div>
        <div class="wa-meta">
          <span>${l.kbps}</span>
          <span>${l.khz}</span>
        </div>
        <div class="wa-mode ${l.stereo?"is-stereo":""}"></div>
        <div class="wa-status ${l.playing?"is-play":l.paused?"is-pause":""}"></div>

        <div class="wa-time">
          ${C.map(L=>L===":"?'<span class="wa-digit is-colon"></span>':`<span class="wa-digit" style="background-position:${Da(L)}px 0;"></span>`).join("")}
        </div>

        <div class="wa-vis">
          ${l.bars.map(L=>`<span style="height:${L}px"></span>`).join("")}
        </div>

        <input class="wa-slider wa-progress" type="range" min="0" max="${Math.max(1,Math.floor(l.duration||1))}" value="${Math.floor(l.currentTime)}" data-action="seek">
        <input class="wa-slider wa-volume" type="range" min="0" max="100" value="${l.volume}" data-action="volume">
        <input class="wa-slider wa-balance" type="range" min="0" max="100" value="${l.balance}" data-action="balance">

        <button class="wa-button wa-prev" type="button" data-action="prev"></button>
        <button class="wa-button wa-play ${l.playing?"is-active":""}" type="button" data-action="play"></button>
        <button class="wa-button wa-pause ${l.paused?"is-active":""}" type="button" data-action="pause"></button>
        <button class="wa-button wa-stop" type="button" data-action="stop"></button>
        <button class="wa-button wa-next" type="button" data-action="next"></button>
        <button class="wa-button wa-eject" type="button" data-action="eject"></button>

        <button class="wa-shufrep wa-shuffle ${l.shuffle?"is-on":""}" type="button" data-action="shuffle"></button>
        <button class="wa-shufrep wa-repeat ${l.repeat?"is-on":""}" type="button" data-action="repeat"></button>
      </div>
    `,r.querySelectorAll("[data-action]").forEach(L=>{L.addEventListener("click",async()=>{let o=L.getAttribute("data-action");if(o==="minimize"&&a?.id&&typeof e?.minimizeWindow=="function"){e.minimizeWindow(a.id);return}if(o==="close"&&a?.id&&typeof e?.closeWindow=="function"){m(),e.closeWindow(a.id);return}if(o==="shade"){a?.id&&typeof e?.toggleMaximize=="function"&&e.toggleMaximize(a.id);return}if(o==="play"){l.audioSrc&&await i.play().catch(()=>{});return}if(o==="pause"){i.pause(),l.paused=!0,k();return}if(o==="stop"){h();return}if(o==="prev"||o==="next"){i.currentTime=0,l.currentTime=0,k();return}if(o==="eject"){s("Playlist is fixed to the audiobook demo track.");return}if(o==="shuffle"){l.shuffle=!l.shuffle,k();return}if(o==="repeat"){l.repeat=!l.repeat,i.loop=l.repeat,k();return}})}),r.querySelector("[data-action='seek']")?.addEventListener("input",L=>{let o=Number(L.currentTarget.value)||0;i.currentTime=o,l.currentTime=o,k()}),r.querySelector("[data-action='volume']")?.addEventListener("input",L=>{l.volume=Number(L.currentTarget.value)||0,i.volume=l.volume/100}),r.querySelector("[data-action='balance']")?.addEventListener("input",L=>{l.balance=Number(L.currentTarget.value)||50})}i.addEventListener("loadedmetadata",()=>{l.duration=Number.isFinite(i.duration)?i.duration:0,k()}),i.addEventListener("timeupdate",()=>{l.currentTime=i.currentTime,u(),k()}),i.addEventListener("play",()=>{l.playing=!0,l.paused=!1,k()}),i.addEventListener("pause",()=>{!i.ended&&l.currentTime>0&&(l.paused=!0),l.playing=!1,k()}),i.addEventListener("ended",()=>{l.playing=!1,l.paused=!1,l.currentTime=0,k()}),k(),l.audioSrc&&i.play().catch(()=>{});let R=new MutationObserver(()=>{n.isConnected||(R.disconnect(),m())});return R.observe(document.body,{childList:!0,subtree:!0}),n}function Oa(e=""){return/^https?:\/\//i.test(e)}function Be(e){e&&window.open(e,"_blank","noopener,noreferrer")}function ke(e,t="app-button"){let a=document.createElement("button");return a.type="button",a.className=t,a.textContent=e,a}function ot(e){return Array.isArray(e.games)?e.games:[]}function Wa(e){let t=e?.audiobookDemo||{};return{appName:t.appName||"Audiobook Creator",releaseId:t.releaseId||"AudiobookCreator_no_audiox",dataRoot:t.dataRoot||"assets/demo/audiobook/release"}}function qa(e){let t=e?.copyTraderDemo||{},a=t.defaults||{},n=t.simulationRanges||{},r=t.labels||{},i=Array.isArray(t.botWallets)&&t.botWallets.length?t.botWallets:[{name:"Primary Bot Wallet",address:"DemoWallet1111111111111111111111111111111111"}],c=Array.isArray(t.tokenUniverse)&&t.tokenUniverse.length?t.tokenUniverse:[{symbol:"SOL",mint:"So11111111111111111111111111111111111111112"},{symbol:"USDC",mint:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},{symbol:"BONK",mint:"DezXAZ8z7PnrnRJjz3wXBoRgixCa6Qf7S28Tg1VYJz8k"}];return{appName:t.appName||"Solana CopyTrader PRO",exeName:t.exeName||"Solana Copy Trader.exe",baseline:t.baseline||"copytrader_simulated_web",seedKey:t.seedKey||"os.copytrader.seed",defaults:{sandboxEnabled:a.sandboxEnabled!==!1,scanIntervalMs:Math.max(1e3,Number(a.scanIntervalMs)||2400),maxMonitorRows:Math.max(8,Number(a.maxMonitorRows)||18),maxTradeRows:Math.max(10,Number(a.maxTradeRows)||32),maxLogRows:Math.max(20,Number(a.maxLogRows)||60),initialDiscoveries:Math.max(2,Number(a.initialDiscoveries)||5)},botWallets:i,tokenUniverse:c,simulationRanges:{scoreMin:Number.isFinite(n.scoreMin)?Number(n.scoreMin):52,scoreMax:Number.isFinite(n.scoreMax)?Number(n.scoreMax):97,avgNetMin:Number.isFinite(n.avgNetMin)?Number(n.avgNetMin):-1.8,avgNetMax:Number.isFinite(n.avgNetMax)?Number(n.avgNetMax):3.4,tradeSizeMin:Number.isFinite(n.tradeSizeMin)?Number(n.tradeSizeMin):.08,tradeSizeMax:Number.isFinite(n.tradeSizeMax)?Number(n.tradeSizeMax):1.7,closeChancePerTick:Number.isFinite(n.closeChancePerTick)?Number(n.closeChancePerTick):.58,pnlMin:Number.isFinite(n.pnlMin)?Number(n.pnlMin):-.32,pnlMax:Number.isFinite(n.pnlMax)?Number(n.pnlMax):.51},labels:{mode:r.mode||"Smart Money Leaderboard",source:r.source||"DexScreener",providerLive:r.providerLive||"jupiter",providerSandbox:r.providerSandbox||"sandbox",simulationBadge:r.simulationBadge||"Simulation only - no real trading"}}}function Rt(e){if(e.githubUser)return e.githubUser;try{let t=new URL(e.links?.githubUrl||""),[a]=t.pathname.split("/").filter(Boolean);return a||""}catch{return""}}function Dt({path:e,sidebarMarkup:t}){let a=document.createElement("div");return a.className="xp-folder-shell",a.innerHTML=`
    <div class="xp-folder-menubar">
      <span>File</span>
      <span>Edit</span>
      <span>View</span>
      <span>Favorites</span>
      <span>Tools</span>
      <span>Help</span>
    </div>
    <div class="xp-folder-commandbar">
      <button type="button" class="xp-folder-cmd" disabled>Back</button>
      <button type="button" class="xp-folder-cmd" disabled>Forward</button>
      <button type="button" class="xp-folder-cmd" disabled>Up</button>
      <button type="button" class="xp-folder-cmd" disabled>Search</button>
      <button type="button" class="xp-folder-cmd" disabled>Folders</button>
    </div>
    <div class="xp-folder-address-row">
      <label>Address</label>
      <input type="text" readonly value="${e}">
      <button type="button" class="xp-folder-go" disabled>Go</button>
    </div>
    <div class="xp-folder-body">
      <aside class="xp-folder-sidebar">${t||""}</aside>
      <section class="xp-folder-view">
        <div class="xp-folder-icons"></div>
      </section>
    </div>
    <div class="xp-folder-statusbar">
      <span class="xp-folder-status-text">Ready</span>
      <span class="xp-folder-status-count">0 objects</span>
    </div>
    <div class="xp-folder-overlay" hidden></div>
  `,{root:a,iconsEl:a.querySelector(".xp-folder-icons"),statusTextEl:a.querySelector(".xp-folder-status-text"),statusCountEl:a.querySelector(".xp-folder-status-count"),sidebarEl:a.querySelector(".xp-folder-sidebar"),overlayEl:a.querySelector(".xp-folder-overlay")}}function Bt({iconsEl:e,statusTextEl:t,statusCountEl:a,shortcuts:n,emptyText:r,onOpen:i}){let c=null;function l(m,u){c&&c.classList.remove("is-selected"),c=m,c?(c.classList.add("is-selected"),t.textContent=u?`${u.label}${u.description?` - ${u.description}`:""}`:"Ready"):t.textContent="Ready"}function h(m){m.closest(".xp-folder-shortcut")||l(null,null)}if(e.innerHTML="",e.onpointerdown=m=>h(m.target),!n.length){e.innerHTML=`<p class="xp-folder-empty">${r||"This folder is empty."}</p>`,a.textContent="0 objects",t.textContent="Ready";return}n.forEach(m=>{let u=document.createElement("button");u.type="button",u.className="xp-folder-shortcut",u.dataset.shortcutId=m.id,u.innerHTML=`
      <img src="${m.icon}" alt="">
      <span>${m.label}</span>
      <small>${m.description||""}</small>
    `,u.addEventListener("click",()=>l(u,m)),u.addEventListener("dblclick",()=>i(m)),u.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i(m))}),e.append(u)}),a.textContent=`${n.length} object${n.length===1?"":"s"}`,t.textContent="Ready"}function Fa(e,{title:t,message:a,iconPath:n}){let r=e.overlayEl;if(!r)return;r.hidden=!1,r.innerHTML=`
    <div class="xp-msgbox" role="alertdialog" aria-modal="true" aria-label="${t}">
      <div class="xp-msgbox-titlebar">
        <span>${t}</span>
        <button type="button" class="xp-msgbox-close" aria-label="Close">x</button>
      </div>
      <div class="xp-msgbox-body">
        <img src="${n}" alt="">
        <p>${a}</p>
      </div>
      <div class="xp-msgbox-actions">
        <button type="button" class="xp-msgbox-ok">OK</button>
      </div>
    </div>
  `;let i=r.querySelector(".xp-msgbox-close"),c=r.querySelector(".xp-msgbox-ok");function l(){r.hidden=!0,r.innerHTML="",document.removeEventListener("keydown",h),r.removeEventListener("pointerdown",m)}function h(u){(u.key==="Escape"||u.key==="Enter")&&(u.preventDefault(),l())}function m(u){u.target===r&&l()}i?.addEventListener("click",l),c?.addEventListener("click",l),r.addEventListener("pointerdown",m),document.addEventListener("keydown",h),c?.focus()}function za(e){let{config:t,openApp:a,icons:n}=e,r=Wa(t),i=qa(t),c=Dt({path:`C:\\Documents and Settings\\${t.userName}\\Portfolio`,sidebarMarkup:`
      <section class="xp-side-group">
        <h4>File and Folder Tasks</h4>
        <ul class="xp-side-list">
          <li>Double-click an icon to open it</li>
          <li>Single-click to select</li>
          <li>Use Enter to launch selected shortcut</li>
        </ul>
      </section>
      <section class="xp-side-group">
        <h4>Details</h4>
        <p class="app-muted">${t.tagline}</p>
      </section>
    `}),l=[{id:"portfolio-audiobook",label:r.appName||"Audiobook Creator",description:"",icon:n.desktop.audiobook||n.desktop.portfolio,open:()=>a("audiobook-main")},{id:"portfolio-copytrader",label:(i.appName||"Solana Copy Trader").replace(/\s+PRO$/i,""),description:"",icon:n.desktop.copyTrader||n.desktop.portfolio,open:()=>a("copytrader-demo")},{id:"portfolio-customer-service",label:"Customer Service",description:"",icon:n.desktop.customerService||n.desktop.contact||n.desktop.portfolio,open:()=>a("customer-service-demo")}];return Bt({iconsEl:c.iconsEl,statusTextEl:c.statusTextEl,statusCountEl:c.statusCountEl,shortcuts:l,emptyText:"No shortcuts in this folder.",onOpen:h=>h.open?.()}),c.root}function ja(e){let{config:t,openApp:a,icons:n}=e,r=ot(t),i=["All",...new Set(r.map(u=>u.category||"Other"))],c="All",l=Dt({path:`C:\\Games\\${t.userName}`,sidebarMarkup:`
      <section class="xp-side-group">
        <h4>Game Categories</h4>
        <div class="xp-filter-list"></div>
      </section>
      <section class="xp-side-group">
        <h4>Folder Tasks</h4>
        <ul class="xp-side-list">
          <li>Double-click any game icon to open details</li>
          <li>Use categories to filter this folder</li>
        </ul>
      </section>
    `}),h=l.sidebarEl.querySelector(".xp-filter-list");function m(){let s=(c==="All"?r:r.filter(k=>(k.category||"Other")===c)).map(k=>({id:`game-item-${k.id}`,label:k.name,description:k.genre||k.category||"Game",icon:k.icon||n.desktop.game,open:()=>{if(k.status==="development"){Fa(l,{title:"Windows Explorer",message:`${k.name} is currently in development.`,iconPath:k.icon||n.desktop.game});return}a("game-detail",{gameId:k.id})}}));Bt({iconsEl:l.iconsEl,statusTextEl:l.statusTextEl,statusCountEl:l.statusCountEl,shortcuts:s,emptyText:"No games in this folder.",onOpen:k=>k.open?.()})}return i.forEach(u=>{let s=ke(u,"xp-filter-btn");u===c&&s.classList.add("is-active"),s.addEventListener("click",()=>{c=u,h.querySelectorAll(".xp-filter-btn").forEach(k=>k.classList.remove("is-active")),s.classList.add("is-active"),m()}),h.append(s)}),m(),l.root}function _a(e,t){return ot(e).find(a=>a.id===t)}function Ha(e,t){let{config:a,openApp:n,createToast:r}=e,i=_a(a,t?.gameId)||ot(a)[0],c=document.createElement("div");if(!i)return c.innerHTML="<p class='app-muted'>Game data unavailable.</p>",c;c.innerHTML=`
    <div class="detail-grid">
      <div class="detail-shot">Game Preview</div>
      <div>
        <h3>${i.name}</h3>
        <p class="app-muted">${i.description}</p>
        <p><strong>Genre:</strong> ${i.genre||i.category||"Game"}</p>
        <div class="project-tags">
          ${(i.tags||[]).map(s=>`<span class="project-tag">${s}</span>`).join("")}
        </div>
      </div>
    </div>
    <section class="app-section">
      <h4>Features / Stack / Challenges / Results</h4>
      <ul class="kv-list">
        <li><strong>Features:</strong> Responsive controls, polished UI feedback, and browser-safe fallback states.</li>
        <li><strong>Stack:</strong> HTML/CSS/JS with desktop-window shell architecture.</li>
        <li><strong>Challenges:</strong> Preserving desktop metaphors while keeping performance smooth in browser.</li>
        <li><strong>Results:</strong> Launch-ready game showcase that can link to demos, repos, and downloads.</li>
      </ul>
    </section>
  `;let l=document.createElement("div");l.className="app-button-row";let h=ke("Play Demo");h.addEventListener("click",()=>{n("viewer",{title:`${i.name} Demo`,url:i.demoUrl,description:"Internal demo route viewer",kind:"demo"})});let m=ke("Repo");m.addEventListener("click",()=>{n("viewer",{title:`${i.name} Repo`,url:i.repoUrl,description:"Repository viewer",kind:"external"})});let u=document.createElement("a");return u.className="app-button",u.href=i.downloadUrl||"#",u.target="_blank",u.rel="noopener noreferrer",u.textContent="Download",i.downloadUrl||u.addEventListener("click",s=>{s.preventDefault(),r("No download URL configured.","error")}),l.append(h,m,u),c.append(l),c}function Va(e,t){let{createToast:a}=e,n=t?.title||"Internal Viewer",r=t?.url||"",i=t?.kind||"external",c=t?.description||"Content preview",l=document.createElement("div"),h=Oa(r),m=i==="demo"&&!h;l.innerHTML=`
    <div class="viewer-hero">
      <strong>${n}</strong>
      <p class="app-muted">${c}</p>
      <p><strong>Target:</strong> ${r||"Unavailable"}</p>
    </div>
    ${m?"<p>This view runs as an internal route panel. No third-party iframe is used.</p>":""}
  `;let u=document.createElement("div");if(u.className="app-button-row",m){let k=ke("Launch Internal Route"),R=document.createElement("div");R.className="viewer-hero",R.innerHTML=`<strong>Route Panel</strong><p class="app-muted">Ready to mount route: ${r}</p>`,k.addEventListener("click",()=>{R.innerHTML=`
        <strong>Internal Route Active</strong>
        <p class="app-muted">Mounted route: ${r}</p>
      `}),u.append(k),l.append(R)}let s=ke("Open in browser");return s.disabled=!h,s.addEventListener("click",()=>{if(!h){a("No external URL available for this item.","error");return}Be(r)}),u.append(s),l.append(u),l}var me={user:"",fetchedAt:0,repos:null},Ot="os.githubRepoCache.v1";function Ua(){try{let e=localStorage.getItem(Ot);if(!e)return null;let t=JSON.parse(e);return!t||typeof t!="object"||!Array.isArray(t.repos)?null:t}catch{return null}}function Ga(e){try{localStorage.setItem(Ot,JSON.stringify(e))}catch{}}async function Ka(e,t={}){let a=Rt(e);if(!a)throw new Error("GitHub user not configured.");let n=!!t.forceNetwork,r=Date.now(),i=Math.max(6e4,Number(e.githubCacheMs)||360*60*1e3);if(!n&&me.user===a&&me.repos&&r-me.fetchedAt<i)return{repos:me.repos,stale:!1,source:"memory"};let c=Ua(),l=!!(c&&c.user===a&&Array.isArray(c.repos)&&c.repos.length);if(!n&&l&&r-Number(c.fetchedAt||0)<i)return me.user=a,me.fetchedAt=Number(c.fetchedAt||r),me.repos=c.repos,{repos:c.repos,stale:!1,source:"local"};let h=`https://api.github.com/users/${encodeURIComponent(a)}/repos?sort=updated&per_page=100`;try{let m=await fetch(h,{headers:{Accept:"application/vnd.github+json"}});if(!m.ok)throw new Error(`GitHub API returned ${m.status}`);let u=await m.json(),s=Array.isArray(u)?u:[];return me.user=a,me.fetchedAt=r,me.repos=s,Ga({user:a,fetchedAt:r,repos:s}),{repos:s,stale:!1,source:"network"}}catch(m){if(l)return me.user=a,me.fetchedAt=Number(c.fetchedAt||r),me.repos=c.repos,{repos:c.repos,stale:!0,source:"local"};throw m}}function Qa(e){let{config:t,openApp:a}=e,n=Rt(t),r=t.links.githubUrl||`https://github.com/${n}?tab=repositories`,i=document.createElement("div");i.className="ie-shell gh-legacy-shell",i.innerHTML=`
    <div class="ie-menubar">
      <span>File</span>
      <span>Edit</span>
      <span>View</span>
      <span>Favorites</span>
      <span>Tools</span>
      <span>Help</span>
    </div>
    <div class="ie-toolbar">
      <div class="ie-toolbar-group">
        <button type="button" class="ie-btn ie-icon-btn" id="ie-back-btn" disabled>
          <span class="ie-glyph ie-glyph-back" aria-hidden="true"></span><span>Back</span>
        </button>
        <button type="button" class="ie-btn ie-icon-btn" id="ie-forward-btn" disabled>
          <span class="ie-glyph ie-glyph-forward" aria-hidden="true"></span><span>Forward</span>
        </button>
        <button type="button" class="ie-btn ie-icon-btn" id="ie-stop-btn" disabled>
          <span class="ie-glyph ie-glyph-stop" aria-hidden="true"></span><span>Stop</span>
        </button>
        <button type="button" class="ie-btn ie-icon-btn" id="ie-home-btn">
          <span class="ie-glyph ie-glyph-home" aria-hidden="true"></span><span>Home</span>
        </button>
      </div>
      <div class="ie-toolbar-group">
        <button type="button" class="ie-btn ie-icon-btn" id="ie-refresh-btn">
          <span class="ie-glyph ie-glyph-refresh" aria-hidden="true"></span><span>Refresh</span>
        </button>
        <button type="button" class="ie-btn ie-icon-btn" id="ie-open-btn">
          <span class="ie-glyph ie-glyph-open" aria-hidden="true"></span><span>Open in browser</span>
        </button>
      </div>
    </div>
    <div class="ie-address-row">
      <label for="ie-address">Address</label>
      <input id="ie-address" type="text" value="${r}" readonly>
      <button type="button" class="ie-btn ie-go-btn" id="ie-go-btn">Go</button>
    </div>
    <div class="ie-page gh-classic-page">
      <section class="gh-classic-wrap">
        <header class="gh-classic-header">
          <strong class="gh-classic-logo">github</strong>
          <div class="gh-classic-links">
            <a href="${r}" target="_blank" rel="noopener noreferrer">Repositories</a>
            <a href="https://github.com/${n}" target="_blank" rel="noopener noreferrer">Profile</a>
          </div>
        </header>
        <div class="gh-classic-titlebar">
          <h4>${n||t.userName} / repositories</h4>
          <p class="app-muted">Public repositories loaded from GitHub API, styled as classic GitHub list.</p>
        </div>
        <div class="gh-classic-columns">
          <span>Name</span>
          <span>Description</span>
          <span>Language</span>
          <span>Updated</span>
          <span>Action</span>
        </div>
        <section class="repo-list gh-classic-list"></section>
      </section>
    </div>
    <div class="ie-statusbar" id="ie-statusbar">Ready</div>
  `;let c=i.querySelector(".repo-list"),l=i.querySelector("#ie-refresh-btn"),h=i.querySelector("#ie-open-btn"),m=i.querySelector("#ie-home-btn"),u=i.querySelector("#ie-go-btn"),s=i.querySelector("#ie-statusbar"),k=`https://github.com/${n}`,R=null;function C(o,H=!1){s.textContent=o,R&&(window.clearTimeout(R),R=null),H&&(R=window.setTimeout(()=>{s.textContent="Done"},900))}async function L({forceNetwork:o=!1}={}){l.disabled=!0,C(o?"Opening page https://api.github.com/...":"Opening page..."),c.innerHTML="<p class='app-muted gh-note'>Loading repositories from GitHub...</p>";try{let H=await Ka(t,{forceNetwork:o}),K=H.repos;if(c.innerHTML="",o&&H.source==="network"){let E=document.createElement("p");E.className="app-muted gh-note",E.textContent="Refreshed from GitHub API.",c.append(E),C(`Completed request. ${K.length} repositories loaded.`,!0)}else if(H.source==="local"&&!H.stale){let E=document.createElement("p");E.className="app-muted gh-note",E.textContent="Loaded from local cache.",c.append(E),C(`Loaded from local cache. ${K.length} repositories shown.`,!0)}if(H.stale){let E=document.createElement("p");E.className="app-muted gh-note",E.textContent="GitHub API unavailable. Showing cached repositories.",c.append(E),C("Server unavailable. Showing cached page.",!0)}if(!K.length){c.innerHTML="<p class='app-muted gh-note'>No public repositories found.</p>",C("Done",!0);return}K.forEach(E=>{let T=document.createElement("article");T.className="repo-item gh-repo-row";let _=E.updated_at?new Date(E.updated_at).toLocaleDateString():"Unknown";T.innerHTML=`
          <div class="ie-repo-name">
            <strong>${E.name}</strong>
          </div>
          <div class="ie-repo-desc app-muted">${E.description||"No description."}</div>
          <div class="ie-repo-metric">${E.language||"N/A"}</div>
          <div class="ie-repo-metric">${_}</div>
        `;let B=document.createElement("div");B.className="ie-repo-action";let W=ke("View Repo","ie-btn");W.addEventListener("click",()=>{a("viewer",{title:`${E.name} Repo`,url:E.html_url,description:"Repository viewer",kind:"external"})}),B.append(W),T.append(B),c.append(T)})}catch{c.innerHTML="<p class='app-muted gh-note'>Could not fetch GitHub API right now. Use Open in browser.</p>",C("Cannot find server or DNS Error",!0)}finally{l.disabled=!1}}return l.addEventListener("click",()=>{L({forceNetwork:!0})}),h.addEventListener("click",()=>{C(`Opening page ${r}...`,!0),Be(r)}),m?.addEventListener("click",()=>{C(`Opening page ${k}...`,!0),Be(k)}),u.addEventListener("click",()=>{C(`Opening page ${r}...`,!0),Be(r)}),L(),i}function Ya(e){let{config:t,icons:a}=e,n={"Audiobook Creator":a.desktop.audiobook,"Customer Service":a.desktop.customerService},r=document.createElement("div");r.innerHTML=`
    <section class="app-section">
      <h3>Store Preview</h3>
      <p class="app-muted">Preview products here first, then jump to the Shoppy store to complete checkout.</p>
    </section>
  `;let i=document.createElement("div");i.className="app-button-row";let c=ke("Go to Store");c.addEventListener("click",()=>Be(t.links.shopUrl)),i.append(c),r.append(i);let l=document.createElement("section");l.className="shop-list",(t.storeItems||[]).forEach(m=>{let u=document.createElement("article");u.className="shop-card";let s=m.image||n[m.title]||a.desktop.shop;u.innerHTML=`
        <div class="shot"><img src="${s}" alt="${m.title} preview"></div>
        <strong>${m.title}</strong>
        <p class="app-muted">${m.pitch}</p>
        <p><strong>${m.price}</strong></p>
      `;let k=document.createElement("div");k.className="app-button-row";let R=ke("Buy");R.addEventListener("click",()=>Be(m.link||t.links.shopUrl)),k.append(R),u.append(k),l.append(u)});let h=document.createElement("p");return h.className="app-muted",h.textContent="Shoppy storefront data is previewed locally in this portfolio view, then opened on the live store for checkout.",r.append(l,h),r}function Ja(e){let{config:t,createToast:a}=e,n=document.createElement("div"),r=document.createElement("section");r.className="contact-list";let i=[{label:"Email",value:t.links.email||""},{label:"Discord",value:t.links.socials?.discord||""},{label:"Telegram",value:t.links.socials?.telegram||""},{label:"X",value:t.links.socials?.x||""}],c=document.createElement("p");return c.className="copy-status",i.forEach(l=>{let h=document.createElement("article");h.className="contact-item";let m=l.value||"Unavailable";h.innerHTML=`<div><strong>${l.label}</strong><p class="app-muted">${m}</p></div>`;let u=ke("Copy");u.addEventListener("click",async()=>{try{if(!l.value)throw new Error("Missing value");await navigator.clipboard.writeText(l.value),c.textContent=`${l.label} copied.`}catch{c.textContent=`Could not copy ${l.label}.`,a("Clipboard write failed.","error")}}),h.append(u),r.append(h)}),n.append(r,c),n}function Xa(e){let{config:t,toggleMuted:a,getMuted:n}=e,r=document.createElement("div");r.innerHTML=`
    <section class="app-section">
      <h3>Settings</h3>
      <p class="app-muted">System controls for wallpaper and UI sound.</p>
    </section>
    <section class="app-section">
      <h4>Desktop</h4>
      <p>Available wallpapers: ${t.assets?.wallpapers?.length||0}</p>
      <div class="app-button-row">
        <button type="button" class="app-button" id="cycle-wallpaper-btn">Cycle Wallpaper</button>
      </div>
    </section>
    <section class="app-section">
      <h4>Sound</h4>
      <p id="mute-status" class="app-muted"></p>
      <div class="app-button-row">
        <button type="button" class="app-button" id="toggle-mute-btn"></button>
      </div>
    </section>
  `;let i=r.querySelector("#mute-status"),c=r.querySelector("#toggle-mute-btn"),l=r.querySelector("#cycle-wallpaper-btn");function h(){let m=!!n?.();i.textContent=m?"Sound is muted.":"Sound is enabled.",c.textContent=m?"Unmute":"Mute"}return l?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("os:cycle-wallpaper"))}),c?.addEventListener("click",()=>{a?.(),h()}),h(),r}function Wt({wm:e,config:t,icons:a}){e.registerApp({appId:"portfolio",title:"Portfolio",icon:a.desktop.portfolio,defaultWidth:760,defaultHeight:540,singleInstance:!0,createContent:n=>za(n)}),e.registerApp({appId:"game",title:"Game Explorer",icon:a.desktop.game,defaultWidth:960,defaultHeight:600,singleInstance:!0,createContent:n=>ja(n)}),e.registerApp({appId:"game-detail",title:"Game Detail",icon:a.desktop.game,defaultWidth:760,defaultHeight:540,singleInstance:!1,createContent:(n,r)=>Ha(n,r)}),e.registerApp({appId:"viewer",title:"Viewer",icon:a.desktop.github,defaultWidth:720,defaultHeight:500,singleInstance:!1,getTitle:n=>n?.title||"Viewer",createContent:(n,r)=>Va(n,r)}),e.registerApp({appId:"audiobook-main",title:"Audiobook Creator",icon:a.desktop.audiobook||a.desktop.portfolio,defaultWidth:1320,defaultHeight:840,singleInstance:!0,startMaximized:!0,createContent:(n,r,i)=>At(n,r,i)}),e.registerApp({appId:"audiobook-settings",title:"Settings",icon:a.desktop.audiobook||a.desktop.portfolio,defaultWidth:720,defaultHeight:760,singleInstance:!1,createContent:(n,r,i)=>Et(n,r,i)}),e.registerApp({appId:"audiobook-script-prep",title:"Prepare Script",icon:a.desktop.audiobook||a.desktop.portfolio,defaultWidth:1180,defaultHeight:760,singleInstance:!1,createContent:(n,r,i)=>Ct(n,r,i)}),e.registerApp({appId:"copytrader-demo",title:"Solana CopyTrader PRO v1.0",icon:a.desktop.copyTrader||a.desktop.portfolio,defaultWidth:1040,defaultHeight:660,singleInstance:!0,startMaximized:!0,createContent:(n,r,i)=>Lt(n,r,i)}),e.registerApp({appId:"customer-service-demo",title:"DeskCS Hub Lite",icon:a.desktop.customerService||a.desktop.contact||a.desktop.portfolio,defaultWidth:1320,defaultHeight:840,singleInstance:!0,startMaximized:!0,createContent:(n,r,i)=>It(n,r,i)}),e.registerApp({appId:"winamp-player",title:"ElvAmp",icon:"assets/demo/audiobook/icons/play.svg",defaultWidth:275,defaultHeight:116,minWidth:275,minHeight:116,singleInstance:!1,canResize:!1,canMaximize:!1,getTitle:n=>n?.windowTitle||"ElvAmp",createContent:(n,r,i)=>Nt(n,r,i)}),e.registerApp({appId:"github",title:"GitHub",icon:a.desktop.github,defaultWidth:900,defaultHeight:580,singleInstance:!0,createContent:n=>Qa(n)}),e.registerApp({appId:"shop",title:"Shop",icon:a.desktop.shop,defaultWidth:860,defaultHeight:560,singleInstance:!0,createContent:n=>Ya(n)}),e.registerApp({appId:"contact",title:"Contact",icon:a.desktop.contact,defaultWidth:620,defaultHeight:420,singleInstance:!0,createContent:n=>Ja(n)}),e.registerApp({appId:"settings",title:"Settings",icon:a.desktop.settings,defaultWidth:560,defaultHeight:420,singleInstance:!0,createContent:n=>Xa(n),canMaximize:!1})}function Za(e=new Date){let t=String(e.getHours()).padStart(2,"0"),a=String(e.getMinutes()).padStart(2,"0");return`${t}:${a}`}function eo(e,t,a){return Math.min(a,Math.max(t,e))}function qt({config:e,icons:t,audio:a,wm:n}){let r=document.getElementById("clock"),i=document.getElementById("tray-volume-btn"),c=document.getElementById("tray-volume-icon"),l=document.getElementById("volume-popover"),h=document.getElementById("volume-slider"),m=document.getElementById("volume-mute-btn"),u=document.getElementById("tray-ping-icon"),s=document.getElementById("ping-status");u.src=t.tray.ping,u.alt="Ping";function k(){let B=a.getMuted(),W=a.getVolume();c.src=B?t.tray.muted:t.tray.volume,c.alt=B?"Muted":"Volume",h.value=String(W),m.textContent=B?"Unmute":"Mute",i.setAttribute("aria-pressed",B?"true":"false")}function R(){l.hidden=!1}function C(){l.hidden=!0}i.addEventListener("click",async()=>{await a.unlockAudio(),a.toggleMuted(),k(),R()}),m.addEventListener("click",()=>{a.toggleMuted(),k()}),h.addEventListener("input",B=>{let W=Number(B.target.value);a.setVolume(W),a.getMuted()&&W>0&&a.setMuted(!1),k(),a.play("notify")}),document.addEventListener("pointerdown",B=>{!l.hidden&&!B.target.closest(".tray-volume-wrap")&&C()});function L(){let B=new Date,W=Za(B);r.textContent=W,r.dateTime=B.toISOString(),r.title=B.toLocaleString()}let o=e.pingEndpoint||"assets/ping.txt",H=eo(Number(e.pingIntervalMs)||2e4,15e3,3e4),K=null;async function E(){if(document.hidden)return;let B=performance.now();try{let W=await fetch(o,{method:"GET",cache:"no-store"});if(!W.ok)throw new Error(`HTTP ${W.status}`);let O=Math.round(performance.now()-B);s.textContent=`${O} ms`,s.parentElement?.setAttribute("title",`Latency ${O} ms`)}catch{s.textContent="Offline",s.parentElement?.setAttribute("title","Offline")}}function T(){document.addEventListener("keydown",B=>{if(B.key==="Escape"){let W=B.target;if(W&&(W.tagName==="INPUT"||W.tagName==="TEXTAREA"||W.isContentEditable))return;n.closeTopWindow()}})}function _(){E(),K=window.setInterval(E,H),document.addEventListener("visibilitychange",()=>{document.hidden||E()})}return L(),window.setInterval(L,1e3),T(),_(),k(),{refreshVolumeUi:k,destroy:()=>{K&&window.clearInterval(K)}}}var Ft=[{id:"portfolio",label:"Portfolio",icon:Q.desktop.portfolio,appId:"portfolio"},{id:"game",label:"Game",icon:Q.desktop.game,appId:"game"},{id:"github",label:"GitHub",icon:Q.desktop.github,appId:"github"},{id:"shop",label:"Shop",icon:Q.desktop.shop,appId:"shop"},{id:"contact",label:"Contact",icon:Q.desktop.contact,appId:"contact"},{id:"settings",label:"Settings",icon:Q.desktop.settings,appId:"settings"}],to=[{id:"portfolio-folder",label:"Portfolio",icon:Q.desktop.portfolio,kind:"folder",title:"Portfolio",items:[{id:"audiobook",label:"Audiobook",icon:Q.desktop.audiobook,kind:"portfolio-app",mobileView:"audiobook",title:"Audiobook Creator",description:"Turn scripts into narrated audiobook audio with subtitle export and model-based voice generation."},{id:"copytrader",label:"CopyTrader",icon:Q.desktop.copyTrader,kind:"portfolio-app",mobileView:"desktop-only",title:"CopyTrader",description:"Solana copy-trading dashboard for tracking wallets, signals, and simulated execution flow."},{id:"customer-service",label:"DeskCS",icon:Q.desktop.customerService,kind:"portfolio-app",mobileView:"desktop-only",title:"DeskCS Hub Lite",description:"Customer support workspace for inbox handling, knowledge lookup, and reply automation simulation."}]},{id:"games-folder",label:"Games",icon:Q.desktop.game,kind:"folder",title:"Games",items:(Z.games||[]).map(e=>({id:e.id,label:e.name,icon:e.icon||Q.desktop.game,kind:"game",game:e}))}],ao=[{id:"portfolio-folder",label:"Portfolio",icon:Q.desktop.portfolio,kind:"folder",title:"Portfolio"},{id:"games-folder",label:"Games",icon:Q.desktop.game,kind:"folder",title:"Games"},{id:"github",label:"GitHub",icon:Q.desktop.github,kind:"github",title:"GitHub"},{id:"shop",label:"Shop",icon:Q.desktop.shop,kind:"shop",title:"Shop"},{id:"contact",label:"Contact",icon:Q.desktop.contact,kind:"contact",title:"Contact"},{id:"settings",label:"Settings",icon:Q.desktop.settings,kind:"settings",title:"Settings"}];function zt(e){let t=document.getElementById("wallpaper-layer");if(!e){t.style.backgroundImage="";return}t.style.backgroundImage=`url("${e}")`}function oo(){let e=Z.assets?.wallpapers||[],t=Ce.getWallpaper("");return t&&e.includes(t)?t.endsWith("default.svg")&&e[0]?e[0]:t:e[0]||""}function no(e){let t=document.getElementById("desktop-icons"),a=null;function n(r){t.querySelectorAll(".desktop-icon").forEach(i=>i.classList.remove("is-selected")),r?(r.classList.add("is-selected"),a=r.dataset.iconId||null):a=null}Ft.forEach(r=>{let i=document.createElement("button");i.className="desktop-icon",i.type="button",i.dataset.iconId=r.id,i.dataset.appId=r.appId,i.innerHTML=`<img src="${r.icon}" alt=""><span>${r.label}</span>`,i.addEventListener("click",()=>n(i)),i.addEventListener("dblclick",()=>e.openApp(r.appId)),i.addEventListener("keydown",c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),e.openApp(r.appId))}),t.append(i)}),document.addEventListener("pointerdown",r=>{r.target.closest(".desktop-icon")||n(null)}),document.addEventListener("keydown",r=>{if(r.key==="Enter"&&a){let i=Ft.find(c=>c.id===a);i&&e.openApp(i.appId)}})}function io(e){let t=document.getElementById("start-button"),a=document.getElementById("start-icon"),n=document.getElementById("start-menu"),r=document.getElementById("start-shortcuts");a.src=Q.brand.start,a.alt="Start",[{label:"Game",icon:Q.desktop.game,appId:"game"},{label:"Portfolio",icon:Q.desktop.portfolio,appId:"portfolio"},{label:"Contact",icon:Q.desktop.contact,appId:"contact"},{label:"Settings",icon:Q.desktop.settings,appId:"settings"}].forEach(c=>{let l=document.createElement("button");l.className="start-shortcut",l.type="button",l.innerHTML=`<img src="${c.icon}" alt=""><span>${c.label}</span>`,l.addEventListener("click",()=>{e.openApp(c.appId),n.hidden=!0,t.setAttribute("aria-expanded","false")}),r.append(l)}),t.addEventListener("click",()=>{let c=!n.hidden;n.hidden=c,t.setAttribute("aria-expanded",c?"false":"true")}),document.addEventListener("pointerdown",c=>{n.hidden||!c.target.closest("#start-menu")&&!c.target.closest("#start-button")&&(n.hidden=!0,t.setAttribute("aria-expanded","false"))})}function jt(e,t){let a=document.createElement("button");return a.type="button",a.className="mobile-project-card",e.kind==="folder"&&a.classList.add("is-folder"),a.innerHTML=`
    <img src="${e.icon}" alt="">
    <strong>${e.label}</strong>
    <p>${e.description||""}</p>
  `,a.addEventListener("click",()=>t(e)),a}function so(){let e=document.getElementById("mobile-projects-list"),t=document.getElementById("mobile-dock"),a=document.getElementById("mobile-app-panel"),n=document.querySelector(".mobile-home"),r=document.getElementById("mobile-app-title"),i=document.getElementById("mobile-app-content"),c=document.getElementById("mobile-back"),l=document.getElementById("mobile-folder-sheet"),h=document.getElementById("mobile-folder-grid"),m=document.getElementById("mobile-folder-title"),u=document.getElementById("mobile-folder-close"),s=l?.querySelector(".mobile-folder-backdrop"),k=document.getElementById("mobile-toast");if(!e||!t||!a||!n||!r||!i||!c||!l||!h||!m||!u||!k)return;let R=null;function C(I){k.textContent=I,k.hidden=!1,R&&window.clearTimeout(R),R=window.setTimeout(()=>{k.hidden=!0},2600)}function L(){a.hidden=!0,n.hidden=!1,l.hidden=!0,t.hidden=!t.children.length}function o(I){let Y=to.find(w=>w.id===I);Y&&(m.textContent=Y.title,h.innerHTML="",Y.items.forEach(w=>{let M=jt(w,A=>{if(A.kind==="game"){O({id:A.id,kind:"game",title:A.game.name,game:A.game}),l.hidden=!0;return}A.kind==="portfolio-app"&&(O(A),l.hidden=!0)});h.append(M)}),l.hidden=!1)}function H(I){return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>${I.name}</h3>
          <p>${I.description||""}</p>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-action-grid">
            <a class="mobile-action-tile" href="${I.repoUrl||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>Repo</strong>
              <span>Open source files</span>
            </a>
            <a class="mobile-action-tile" href="${I.downloadUrl||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>Download</strong>
              <span>Get the latest build</span>
            </a>
          </div>
        </section>
      </div>
    `}function K(){let I=Array.isArray(Z.githubHighlights)&&Z.githubHighlights.length?Z.githubHighlights:[{name:"Elvlin-OS-Portfolio",description:"Interactive portfolio shell."},{name:"AudiobookCreator",description:"Audiobook narration demo."},{name:"CopyTrader",description:"Trading simulation UI."},{name:"DeskCS-Hub-Lite",description:"Customer service simulation."},{name:"Castle-Deck-Defense",description:"Strategy game prototype."},{name:"Portfolio-Mobile-Shell",description:"Mobile launcher layer."}],Y=I.length;return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <div class="mobile-profile-head">
            <div class="mobile-profile-avatar">${(Z.githubUser||"EL").slice(0,2).toUpperCase()}</div>
            <div>
              <h3>${Z.githubUser||"Elvlin"}</h3>
              <p>Repositories, experiments, and product demos.</p>
            </div>
          </div>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-stat-row">
            <div class="mobile-stat"><strong>${Y}</strong><span>Highlighted repos</span></div>
            <div class="mobile-stat"><strong>UI</strong><span>Product-heavy work</span></div>
            <div class="mobile-stat"><strong>JS</strong><span>Main web stack</span></div>
          </div>
        </section>
        <section class="mobile-screen-card">
          <h3>Highlighted Repositories</h3>
          <ul class="mobile-stack-list">
            ${I.map(w=>`
              <li>
                <strong>${w.name}</strong>
                <span>${w.description}</span>
              </li>
            `).join("")}
          </ul>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-action-grid">
            <a class="mobile-action-tile" href="${Z.links?.githubUrl||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>Open GitHub</strong>
              <span>View public repositories</span>
            </a>
            <a class="mobile-action-tile" href="${Z.links?.githubUrl||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>Recent Work</strong>
              <span>Browse latest project pages</span>
            </a>
          </div>
        </section>
      </div>
    `}function E(){return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>Digital products</h3>
          <p>Mobile-first catalog view for the portfolio storefront.</p>
        </section>
        <section class="mobile-screen-card">
          <ul class="mobile-stack-list">
            ${(Z.storeItems||[]).map(I=>`
              <li>
                <strong>${I.title} \xB7 ${I.price}</strong>
                <span>${I.pitch}</span>
              </li>
            `).join("")}
          </ul>
        </section>
        <section class="mobile-screen-card">
          <a class="mobile-link-row" href="${Z.links?.shopUrl||"#"}" target="_blank" rel="noopener noreferrer">
            <strong>Open Shop</strong>
            <span>Continue in browser</span>
          </a>
        </section>
      </div>
    `}function T(){return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>Contact</h3>
          <p>Choose the channel that fits the project or collaboration.</p>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-action-grid">
            <a class="mobile-action-tile" href="mailto:${Z.links?.email||""}">
              <strong>Email</strong>
              <span>${Z.links?.email||"Not set"}</span>
            </a>
            <a class="mobile-action-tile" href="${Z.links?.socials?.telegram||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>Telegram</strong>
              <span>Quick project chat</span>
            </a>
            <a class="mobile-action-tile" href="${Z.links?.socials?.x||"#"}" target="_blank" rel="noopener noreferrer">
              <strong>X</strong>
              <span>Updates and contact</span>
            </a>
            <div class="mobile-action-tile">
              <strong>Discord</strong>
              <span>${Z.links?.socials?.discord||"Not set"}</span>
            </div>
          </div>
        </section>
      </div>
    `}function _(){return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>Mobile OS Settings</h3>
          <p>Quick system info and launcher controls for the mobile portfolio shell.</p>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-stat-row">
            <div class="mobile-stat"><strong>${(Z.assets?.wallpapers||[]).length}</strong><span>Wallpapers</span></div>
            <div class="mobile-stat"><strong>XP</strong><span>Desktop theme</span></div>
            <div class="mobile-stat"><strong>900px</strong><span>Mobile cutoff</span></div>
          </div>
        </section>
        <section class="mobile-screen-card">
          <div class="mobile-action-grid">
            <div class="mobile-action-tile">
              <strong>Desktop apps</strong>
              <span>Audiobook, CopyTrader, and DeskCS require PC layout.</span>
            </div>
            <div class="mobile-action-tile">
              <strong>Launcher</strong>
              <span>Folders mirror the desktop portfolio organization.</span>
            </div>
          </div>
        </section>
      </div>
    `}function B(I){let Y={copytrader:[{title:"CopyTrader workspace 1",src:"SS/Solanay copy trader 1.JPG"},{title:"CopyTrader workspace 2",src:"SS/Solanay copy trader 2.JPG"}],"customer-service":[{title:"DeskCS Hub",src:"SS/DESKCS HUB.JPG"}]}[I.id]||[];return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>${I.title||I.label}</h3>
          <p>This is a desktop-only app in the portfolio. Open it from the PC layout for the full experience.</p>
        </section>
        <section class="mobile-screen-card">
          <h3>What It Does</h3>
          <p>${I.description||"This portfolio app is designed for the desktop layout."}</p>
        </section>
        <section class="mobile-screen-card">
          <h3>Desktop Preview</h3>
          <div class="mobile-preview-grid">
            ${Y.map(w=>`
              <article class="mobile-preview-shot">
                <img src="${w.src}" alt="${w.title}" loading="lazy">
                <div class="mobile-preview-caption">${w.title}</div>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
    `}function W(){let I=Z.audiobookDemo?.modelExamples||{},Y=[{key:"kitten_tts",label:"Kitty"},{key:"qwen3_tts",label:"Qwen3"},{key:"chatterbox_onnx",label:"Chatterbox"}];return`
      <div class="mobile-screen">
        <section class="mobile-screen-card">
          <h3>Audiobook Creator</h3>
          <p>This is a desktop-only app in the portfolio. Open it from the PC layout for the full workflow.</p>
        </section>
        <section class="mobile-screen-card">
          <h3>What It Does</h3>
          <p>Create audiobook narration from text, export subtitle timing, and compare model output voices before shipping a chapter.</p>
        </section>
        <section class="mobile-screen-card">
          <h3>Desktop Preview</h3>
          <div class="mobile-preview-grid">
            ${[{title:"Audiobook Creator 1",src:"SS/Audiobook1.JPG"},{title:"Audiobook Creator 2",src:"SS/Audiobook2.JPG"},{title:"Audiobook Creator 3",src:"SS/Audiobook3.JPG"}].map(M=>`
              <article class="mobile-preview-shot">
                <img src="${M.src}" alt="${M.title}" loading="lazy">
                <div class="mobile-preview-caption">${M.title}</div>
              </article>
            `).join("")}
          </div>
        </section>
        <section class="mobile-screen-card">
          <h3>Voice Examples</h3>
          <p>Tap a model to hear the sample WAV result produced by that narration model.</p>
          <div class="mobile-audio-demo-list">
            ${Y.map(M=>{let A=I[M.key]||{};return`
                <button type="button" class="mobile-audio-demo-btn" data-audio-demo="${M.key}" data-audio-src="${A.outputAudio||""}">
                  <strong>${M.label}</strong>
                  <span>${A.outputAudio?"Play sample WAV":"Sample unavailable"}</span>
                </button>
              `}).join("")}
          </div>
          <audio id="mobile-audiobook-player" class="mobile-audio-player" controls preload="metadata"></audio>
          <p id="mobile-audiobook-status" class="mobile-audio-status">Choose a model above to hear the result.</p>
        </section>
      </div>
    `}function O(I){if(r.textContent=I.title||I.label,n.hidden=!0,a.hidden=!1,I.kind==="game"){i.innerHTML=H(I.game);return}if(I.kind==="github"){i.innerHTML=K();return}if(I.kind==="shop"){i.innerHTML=E();return}if(I.kind==="contact"){i.innerHTML=T();return}if(I.kind==="settings"){i.innerHTML=_();return}if(I.kind==="portfolio-app"&&I.mobileView==="audiobook"){i.innerHTML=W();let Y=i.querySelector("#mobile-audiobook-player"),w=i.querySelector("#mobile-audiobook-status");i.querySelectorAll("[data-audio-demo]").forEach(M=>{M.addEventListener("click",()=>{let A=M.getAttribute("data-audio-src")||"";if(!A||!Y||!w){C("Sample file is not available.");return}let se=M.querySelector("strong")?.textContent||"Sample";Y.src=A,Y.play().catch(()=>{}),w.textContent=`${se} sample loaded.`})});return}I.kind==="portfolio-app"&&I.mobileView==="desktop-only"&&(i.innerHTML=B(I))}e.innerHTML="",t.innerHTML="",ao.forEach(I=>{let Y=jt(I,w=>{if(w.kind==="folder"){o(w.id);return}O(w)});e.append(Y)}),t.hidden=!0,c.onclick=L,u.onclick=()=>{l.hidden=!0},s?.addEventListener("click",()=>{l.hidden=!0}),L()}function ro(){let e=document.getElementById("mobile-clock");if(!e)return;let t=()=>{e.textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})};t(),window.setInterval(t,3e4)}function lo(){let e=Z.assets?.wallpapers||[];if(!e.length)return;let t=oo();(!t||!e.includes(t))&&(t=e[0]),zt(t),Ce.setWallpaper(t),window.addEventListener("os:cycle-wallpaper",()=>{let a=e.indexOf(t),n=a>=0?(a+1)%e.length:0;t=e[n],zt(t),Ce.setWallpaper(t)})}async function co(){let e=document.getElementById("boot-overlay");document.getElementById("boot-brand").src=Q.brand.start;let t=document.getElementById("desktop-shell"),a=document.getElementById("mobile-shell"),n=window.matchMedia("(max-width: 900px)"),r=!1,i=!1;function c(){let h=n.matches;a.hidden=!h||!i,t.hidden=h||!r||!i}c();let l=lt({config:Z,storage:Ce});await ct({overlayEl:e,progressEl:document.getElementById("boot-progress"),statusEl:document.getElementById("boot-status"),audio:l,storage:Ce}),i=!0;try{so()}catch(h){let m=document.querySelector(".mobile-home"),u=document.getElementById("mobile-projects-list");m&&u&&(m.hidden=!1,u.innerHTML=`
        <div class="mobile-fallback-card">
          <h3>Mobile launcher recovery</h3>
          <p>The launcher failed to finish rendering, so a fallback card is shown instead of a blank screen.</p>
        </div>
      `),console.error("Mobile launcher render failed",h)}ro(),n.addEventListener("change",c);try{let h=pt({windowLayer:document.getElementById("window-layer"),taskbarAppsEl:document.getElementById("taskbar-apps"),toastRegion:document.getElementById("toast-region"),icons:Q,config:Z,storage:Ce,audio:l});Wt({wm:h,config:Z,icons:Q}),no(h),io(h),lo(),qt({config:Z,icons:Q,audio:l,wm:h}).refreshVolumeUi()}catch(h){console.error("Desktop initialization failed",h)}r=!0,c()}co();
