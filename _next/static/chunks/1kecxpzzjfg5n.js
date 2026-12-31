;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ed87b681-0f91-5a26-5037-0c1c60306c35")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,62930,a=>{"use strict";var b=a.i(1955),c=a.i(21213),d=a.i(78695);function e(){return(0,b.jsx)("span",{style:{marginLeft:"0.25em",marginRight:"0.25em"},children:" "})}a.s(["f",0,function(){let a=(0,d.e)();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("hr",{}),(0,b.jsx)("footer",{className:"page-footer font-small blue",children:(0,b.jsxs)("div",{className:"footer-copyright text-center py-3",children:["Made with ♥️ by chilli_axe",(0,b.jsx)(e,{}),"•",(0,b.jsx)(e,{}),(0,b.jsx)("a",{href:"https://github.com/chilli-axe/mpc-autofill",target:"_blank",children:"GitHub"}),a.isSuccess&&a.data?.reddit!=null&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(e,{}),"•",(0,b.jsx)(e,{}),(0,b.jsx)("a",{href:a.data.reddit,target:"_blank",children:"Reddit"})]}),a.isSuccess&&a.data?.discord!=null&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(e,{}),"•",(0,b.jsx)(e,{}),(0,b.jsx)("a",{href:a.data.discord,target:"_blank",children:"Discord"})]}),(0,b.jsx)(e,{}),"•",(0,b.jsx)(e,{}),(0,b.jsx)(c.default,{href:"/about",children:"About"})]})})]})}])},94475,a=>{"use strict";var b=a.i(1955),c=a.i(22954),d=a.i(21213),e=a.i(81044),f=a.i(15057),g=a.i(43014),h=a.i(19878),i=a.i(64788),j=a.i(2306),k=a.i(2599),l=a.i(14552),m=a.i(90262),n=a.i(54807),o=a.i(47225),p=a.i(21487),q=a.i(63457),r=a.i(48793),s=a.i(78695),t=a.i(33558);let u=j.f.div`
  position: relative;
  width: 85%;
  left: 7.5%;
  aspect-ratio: 1 / 1;
  background: linear-gradient(#4692f0, #183251);
  border-radius: 50%;
  // would like to do the first one of these with outline, but alas
  // all my homies hate safari
  box-shadow:
    0 0 0 4px black,
    0 1rem 2rem rgba(0, 0, 0, 0.4);
`,v=j.f.p`
  position: absolute;
  font-weight: bold;
  top: 19.3548%;
  left: 50%;
  z-index: 10;
  transform: translate3d(-50%, 0, 0);
  // TODO: find a better implementation of font scaling
  font-size: min(4em, 10vw);
  text-shadow: 0 4px 15px #000000;
  white-space: nowrap;
  user-select: none;
  color: white;
`,w=i.q`
  0% {
    transform: translate3d(-50%, 16%, 0);
    opacity: 0;
  }
  100% {
    transform: translate3d(-50%, 0, 0);
    opacity: 1;
  }
`,x=j.f.div`
  width: 40%;
  height: 40%;
  position: absolute;
  left: 50%;
  transform: translate3d(-50%, -16%, 0);
  opacity: 0;
  ${a=>!0===a.animated&&i.m`
      animation: ${w} 0.75s ease-out 0.01s forwards;
    `}
`,y=j.f.div`
  position: absolute;
  height: 32.358%;
  width: 32.358%;
  left: 33.871%;
  top: 33.871%;
  transition-property: height, width, top, left, z-index;
  transition-duration: 0.15s;
  transition-timing-function: ease-in-out;
  &:hover {
    height: 40%;
    width: 40%;
    top: 20%;
    left: 30%;
    z-index: 20;
  }
`,z=i.q`
  0% {
    transform: translate3d(0, 0, 0);
    rotate: 0;
  }
  100% {
    transform: translate3d(-120%, -27%, 0);
    rotate: -40deg;
  }
`,A=(0,j.f)(y)`
  z-index: 0;
  ${a=>!0===a.animated&&i.m`
      animation: ${z} 1s ease-in-out 0.01s forwards;
    `}
`,B=i.q`
  0% {
    transform: translate3d(0, 0, 0);
    rotate: 0;
  }
  100% {
    transform: translate3d(-60%, 0, 0);
    rotate: -20deg;
  }
`,C=(0,j.f)(y)`
  z-index: 1;
  ${a=>!0===a.animated&&i.m`
      animation: ${B} 1s ease-in-out 0.01s forwards;
    `}
`,D=i.q`
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(0, 6%, 0);
  }
`,E=(0,j.f)(y)`
  z-index: 2;
  ${a=>!0===a.animated&&i.m`
      animation: ${D} 1s ease-in-out 0.01s forwards;
    `}
`,F=i.q`
  0% {
    transform: translate3d(0, 0, 0);
    rotate: 0;
  }
  100% {
    transform: translate3d(60%, 0, 0);
    rotate: 20deg;
  }
`,G=(0,j.f)(y)`
  z-index: 3;
  ${a=>!0===a.animated&&i.m`
      animation: ${F} 1s ease-in-out 0.01s forwards;
    `}
`,H=i.q`
  0% {
    transform: translate3d(0, 0, 0);
    rotate: 0;
  }
  100% {
    transform: translate3d(120%, -27%, 0);
    rotate: 40deg;
  }
`,I=(0,j.f)(y)`
  z-index: 4;
  ${a=>!0===a.animated&&i.m`
      animation: ${H} 1s ease-in-out 0.01s forwards;
    `}
`,J={identifier:"your-design-here",cardType:m.y.Card,name:"Your Design Here",priority:0,source:"",sourceName:"",sourceId:0,sourceVerbose:"",sourceType:void 0,sourceExternalLink:void 0,dpi:300,searchq:"",extension:"png",dateCreated:"1st January, 2000",dateModified:"1st January, 2000",size:1,smallThumbnailUrl:"/logo-blank.png",mediumThumbnailUrl:"",language:"EN",tags:[],downloads:{today:0,thisWeek:0,thisMonth:0,total:0}};function K(){let a=(0,n.t)(),c=(0,t.O)(),d=(0,t.H)(),h=(0,s.r)(),[i,j]=(0,l.useState)(!0);(0,l.useEffect)(()=>{a(s.k.util.invalidateTags([g.z.SampleCards]))},[a]),(0,l.useEffect)(()=>j(!1),[]);let m=[[h.isSuccess?h.data.TOKEN[0]??h.data.CARDBACK[0]:null,A],[h.isSuccess?h.data.CARD[0]:null,C],[h.isSuccess?h.data.CARD[1]:null,E],[h.isSuccess?h.data.CARD[2]:null,G],[h.isSuccess?h.data.CARD[3]:null,I]],r=!c||h.isSuccess;return(0,b.jsx)(b.Fragment,{children:i?(0,b.jsx)(o.E,{size:12}):(0,b.jsx)(f.f,{className:"justify-content-center","data-testid":"dynamic-logo",children:(0,b.jsx)(e.f,{xl:6,lg:7,md:8,sm:12,xs:12,children:(0,b.jsxs)(u,{children:[(0,b.jsx)(v,{className:q.f.className,children:d}),(0,b.jsx)(x,{animated:r,children:(0,b.jsx)(k.default,{src:"/arrow.svg",alt:"logo-arrow",quality:100,fill:!0})}),m.map(([a,d],e)=>(0,b.jsx)(d,{animated:r,children:(0,b.jsx)(p.a,{bordered:!c,small:!0,children:(0,b.jsx)(p.U,{cardDocument:c?a??J:J,hidden:!1,small:!0,showDetailedViewOnClick:c},`$logo-card${e}-image`)},`$logo-card${e}-inner-wrapper`)},`logo-card${e}-outer-wrapper`))]})})})})}var L=a.i(62930);function M(){let a=(0,t.K)();return(0,b.jsx)(f.f,{className:"justify-content-center",children:(0,b.jsx)(e.f,{xl:6,lg:6,md:8,sm:12,xs:12,children:a?(0,b.jsx)("div",{className:"d-grid gap-0",children:(0,b.jsx)(d.default,{href:"/editor",className:"btn btn-primary",children:"Jump into the project editor!"})}):(0,b.jsxs)("p",{style:{textAlign:"center"},children:["Click the ",(0,b.jsx)("b",{children:"Sources"})," button in the top-right to get started!"]})})})}function N(){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(f.f,{children:[(0,b.jsxs)(e.f,{lg:6,md:6,sm:12,xs:12,children:[(0,b.jsx)("h1",{children:"Self-Service Card Printing for Tabletop Gaming"}),(0,b.jsxs)("ul",{children:[(0,b.jsxs)("li",{children:[g.F," is the easiest way to print professional-quality playtest cards for kitchen-table tabletop gaming with MakePlayingCards (MPC)."]}),(0,b.jsx)("li",{children:"It's fully open-source software (licensed under GPL-3) and all of its features will always be free."})]})]}),(0,b.jsx)(e.f,{lg:6,md:6,sm:12,xs:12})]}),(0,b.jsx)("br",{}),(0,b.jsxs)(f.f,{children:[(0,b.jsx)(e.f,{lg:6,md:6,sm:12,xs:12}),(0,b.jsxs)(e.f,{lg:6,md:6,sm:12,xs:12,children:[(0,b.jsx)("h1",{children:"Community-Driven Card Image Databases"}),(0,b.jsxs)("ul",{children:[(0,b.jsx)("li",{children:"Choose your favourite renders and artworks made by your community to bling out your project!"}),(0,b.jsx)("li",{children:"Use our rich project editor to fine-tune exactly how you'd like it to turn out."}),(0,b.jsx)("li",{children:"Browse the cards that creators in your community have added to the site recently."})]})]})]}),(0,b.jsx)("br",{}),(0,b.jsxs)(f.f,{children:[(0,b.jsxs)(e.f,{lg:6,md:6,sm:12,xs:12,children:[(0,b.jsxs)("h1",{children:["Automatic Ordering with ",(0,b.jsx)(h.f,{})]}),(0,b.jsx)("ul",{children:(0,b.jsxs)("li",{children:["Our desktop tool will download all the images required for your order and automatically place your order with"," ",(0,b.jsx)(h.f,{}),", who will mail the cards right to your door!"]})})]}),(0,b.jsx)(e.f,{lg:6,md:6,sm:12,xs:12})]})]})}a.s(["default",0,function(){let a=(0,t.H)();return(0,b.jsxs)(r.O,{children:[(0,b.jsxs)(c.default,{children:[(0,b.jsx)("title",{children:`${a}`}),(0,b.jsx)("meta",{name:"description",content:"The easiest way to print professional-quality playtest cards for kitchen-table tabletop gaming with MakePlayingCards (MPC)."})]}),(0,b.jsx)("br",{}),(0,b.jsx)(K,{}),(0,b.jsx)("br",{}),(0,b.jsx)(M,{}),(0,b.jsx)("hr",{}),(0,b.jsx)(N,{}),(0,b.jsx)(L.f,{})]})}],94475)},15911,(a,b,c)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/",()=>a.r(94475)]),b.hot&&b.hot.dispose(function(){window.__NEXT_P.push(["/"])})},53666,a=>{a.v(b=>Promise.all(["static/chunks/08kcnuq_4o-v1.js"].map(b=>a.l(b))).then(()=>b(72081)))},21900,a=>{a.v(b=>Promise.all(["static/chunks/169ohc8hlmcnz.js"].map(b=>a.l(b))).then(()=>b(74716)))},22954,(a,b,c)=>{b.exports=a.r(21705)}]);

//# debugId=ed87b681-0f91-5a26-5037-0c1c60306c35