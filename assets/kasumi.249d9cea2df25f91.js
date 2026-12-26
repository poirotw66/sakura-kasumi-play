/* The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{var ql=[["KeyW","\u524D\u9032"],["KeyS","\u5F8C\u9000"],["KeyA","\u5F80\u5DE6"],["KeyD","\u5F80\u53F3"],["KeyJ","\u4E94\u9023\u65AC"],["KeyK","\u98DB\u71D5"],["KeyL","\u7A7F\u96F2"],["Space","\u9583\u8EAB"],["KeyH","\u84C4\u529B\u7834\u52E2"],["KeyQ","\u63DB\u6B66\u8FFD\u64CA"],["KeyF","\u9396\u5B9A\u76EE\u6A19"],["KeyR","\u5207\u63DB\u76EE\u6A19"],["KeyU","\u82B1\u5D50"],["KeyI","\u843D\u96F7"],["KeyO","\u5343\u672C\u6AFB"],["KeyX","\u91CD\u7F6E\u7DF4\u7FD2"],["KeyC","\u5207\u63DB\u8996\u89D2"],["KeyV","\u5168\u666F"],["KeyN","\u91CD\u7F6E\u8996\u89D2"],["KeyT","\u6230\u9B25\u63D0\u793A"],["KeyM","\u975C\u97F3"]],nr=ql.map(([i])=>i),Yp={Space:"\u7A7A\u767D\u9375",ArrowUp:"\u2191",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowDown:"\u2193",ShiftLeft:"\u5DE6 Shift",ShiftRight:"\u53F3 Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"=",Backslash:"\\"},Kp=i=>typeof i=="string"&&(/^Key[A-Z]$/.test(i)||Object.hasOwn(Yp,i)),Xl=i=>Yp[i]??i.slice(3);function Yl(i){let e=nr.map(n=>i?.[n]??n),t=e.every(Kp)&&new Set(e).size===e.length;return Object.fromEntries(nr.map((n,s)=>[n,t?e[s]:n]))}function Zp(i,e,t){if(!Kp(t)||!nr.includes(e))return!1;let n=nr.find(s=>i[s]===t);return n&&(i[n]=i[e]),i[e]=t,!0}function Fu(i,e){return nr.find(t=>i[t]===e)??(nr.includes(e)?"":e)}var H1=["A","B","X","Y","LB","RB","LT","RT","View","Start","L3","R3","\u5341\u5B57\u4E0A","\u5341\u5B57\u4E0B","\u5341\u5B57\u5DE6","\u5341\u5B57\u53F3"],Uu=["Space","KeyL","KeyJ","KeyK","KeyQ","KeyH","KeyF","KeyU","Tab","Escape","KeyN","KeyV","KeyI","KeyC","KeyR","KeyO"],Xp=Object.fromEntries(Uu.map((i,e)=>[i,H1[e]])),V1=/\b(?:WASD|Space|Tab|Esc|[A-Z])\b|空白鍵/g;function da(i,e=!1){let t=["KeyW","KeyA","KeyS","KeyD"].map(r=>Xl(i[r])),s={WASD:e?"\u5DE6\u6416\u687F":t.join("")==="WASD"?"WASD":t.join(" "),Tab:e?"View":"Tab",Esc:e?"Start":"Esc"};for(let r of nr){let o=e&&Xp[r]?Xp[r]:Xl(i[r]);s[Xl(r)]=o,r==="Space"&&(s.Space=e?o:i[r]==="Space"?"Space":o)}return r=>r.replace(V1,o=>s[o]??o)}function Jp(i,e,t=""){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u9375\u76E4\u914D\u7F6E</h2><div class="keys">'+ql.map(([s,r])=>'<button data-action="bind-'+s+'" class="'+(s===e?"active":"")+'"><span>'+r+"</span><kbd>"+(s===e?"\u6309\u65B0\u6309\u9375":Xl(i[s]))+"</kbd></button>").join("")+'</div><p class="controlHint">'+(t||(e?"\u6309\u4E00\u500B\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001\u7A7A\u767D\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002Esc \u53D6\u6D88\u3002":"\u9EDE\u9078\u6307\u4EE4\u5F8C\u6309\u65B0\u6309\u9375\u3002\u6307\u5B9A\u5DF2\u4F7F\u7528\u7684\u6309\u9375\u6642\uFF0C\u5169\u9805\u6703\u4E92\u63DB\u3002"))+'</p><small>Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u66AB\u505C\u3000\xB7\u30001 \u81F3 3 \u9078\u5361\u3000\xB7\u3000\u62D6\u66F3\u6ED1\u9F20\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E</small><div class="commands"><button data-action="defaultKeys">\u9084\u539F\u9810\u8A2D</button><button data-action="padGuide">\u624B\u628A\u8AAA\u660E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button></div>'}function jp(){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u6A19\u6E96\u624B\u628A</h2><p>\u63A5\u4E0A\u624B\u628A\u4E26\u6309\u4E00\u4E0B\u6309\u9215\uFF0C\u64CD\u4F5C\u63D0\u793A\u6703\u96A8\u8F38\u5165\u88DD\u7F6E\u5207\u63DB\u3002</p><div class="padHelp">'+[["\u5DE6\u6416\u687F","\u79FB\u52D5"],["\u53F3\u6416\u687F","\u5DE6\u53F3\u8F49\u5411\u3001\u4E0A\u4E0B\u8ABF\u6574\u93E1\u982D"],["X \uFF0F Y \uFF0F B","\u9023\u65AC\u3001\u98DB\u71D5\u3001\u7A7F\u96F2"],["A","\u9583\u8EAB"],["LB \uFF0F RB","\u63DB\u6B66\u3001\u84C4\u529B\u7834\u52E2"],["LT \uFF0F \u5341\u5B57\u5DE6","\u9396\u5B9A\u3001\u5207\u63DB\u76EE\u6A19"],["RT \uFF0F \u5341\u5B57\u4E0A\uFF0F\u53F3","\u82B1\u5D50\u3001\u843D\u96F7\u3001\u5343\u672C\u6AFB"],["\u5341\u5B57\u4E0B \uFF0F R3 \uFF0F L3","\u5207\u63DB\u8996\u89D2\u3001\u5168\u666F\u3001\u91CD\u7F6E"],["View \uFF0F Start","\u6230\u8853\u5716\u3001\u66AB\u505C"],["\u9078\u55AE","\u5341\u5B57\u9375\u9078\u64C7\uFF0CA \u78BA\u5B9A\uFF0CB \u8FD4\u56DE"]].map(([e,t])=>"<div><b>"+e+"</b><span>"+t+"</span></div>").join("")+'</div><p>\u6309\u9375\u540D\u7A31\u4EE5\u6A19\u6E96\u914D\u7F6E\u70BA\u6E96\u3002\u6F14\u6B66\u5834\u7528\u65B9\u5411\u9375\u5207\u63DB\u62DB\u5F0F\u8207\u89D2\u8272\u3002View \u5207\u63DB\u6F14\u6B66\u5834\u8207\u7ACB\u7E6A\u5C0D\u7167\u3002</p><button data-action="keys">\u9375\u76E4\u914D\u7F6E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button>'}function qp(i,e){let t=Math.hypot(i,e);if(!Number.isFinite(t)||t<.19)return[0,0];let n=Math.min(1,(t-.19)/.73)/t;return[i*n,e*n]}function $p(i){let e=[],t=!1,n=!1,s=null,r=null,o=!1;function a(){s?.classList.remove("padFocus"),s=null,r=null}function l(f,d){a(),f&&(s=f,r=d,f.classList.add("padFocus"),f.focus({preventScroll:!0}),f.scrollIntoView({block:"nearest",inline:"nearest"}))}function c({panel:f,mode:d,cancel:p},g){if(d==="atelier"){let y={0:"breath",1:"leave",2:"faceMood",3:"spin",4:"split",5:"match",6:"lens0",7:"lens2",8:"moves",9:"leave",10:"match",11:"wipe",12:"lens0",13:"lens2"};for(let S of g)if(S===14||S===15){let b=Array.from(f.querySelectorAll(".framing button")),w=b.findIndex(_=>_.getAttribute("aria-pressed")==="true");b[(w+(S===14?-1:1)+b.length)%b.length].click()}else if(y[S]&&(f.querySelector("#"+y[S]).click(),[1,8,9].includes(S)))break;return}if(d==="dojo"){if(f.querySelector(".photoPanel")){g.includes(0)&&f.querySelector("#saveShot").click(),(g.includes(1)||g.includes(9))&&p();return}let y={0:"playback",1:"back",2:"pole",3:"series",4:"slow",5:"training",6:"portrait",7:"fullShot",10:"clean",8:"toSitting",9:"back",14:"prev",15:"next"};for(let S of g)if(S===12||S===13){let b=f.querySelector("#subject");b.selectedIndex=(b.selectedIndex+(S===12?-1:1)+b.options.length)%b.options.length,b.dispatchEvent(new Event("change"))}else if(y[S]){let b=f.querySelector("#"+y[S]);b&&!b.hidden&&b.click()}return}if(g.includes(1)||g.includes(9)||d==="chart"&&g.includes(8)){p();return}let m=f.firstElementChild,x=Array.from(f.querySelectorAll("button:not(:disabled),select,input[type=range]")).filter(y=>y.getClientRects().length);if(x.length){(r!==m||!x.includes(s))&&l(x.find(y=>y.classList.contains("primary"))||x[0],m);for(let y of g){if(y===0){s?.tagName==="BUTTON"&&s.click();return}if(![12,13,14,15].includes(y))continue;let S=y===12||y===14?-1:1;y>=14&&s.tagName!=="BUTTON"?(s.tagName==="SELECT"?s.selectedIndex=(s.selectedIndex+S+s.options.length)%s.options.length:s.value=+s.value+.05*S,s.dispatchEvent(new Event("input",{bubbles:!0}))):l(x[(x.indexOf(s)+S+x.length)%x.length],m)}}}function u(f,d){let p={x:0,z:0,held:!1},g;try{g=Array.from(i()||[]).find(v=>v&&v.connected!==!1&&v.mapping==="standard")}catch{return p}if(!g)return t&&(e[5]&&f.release(),n&&f.mode==="play"&&f.pause(),h(!1)),e=[],t=!1,p;t=!0;let m=Uu.map((v,M)=>!!g.buttons[M]?.pressed||g.buttons[M]?.value>.56),x=m.flatMap((v,M)=>v&&!e[M]?[M]:[]),y=e[5];e=m,f.mode!=="play"&&m[2]&&(o=!0),m[2]||(o=!1),y&&!m[5]&&f.mode==="play"&&f.release();let[S,b]=qp(g.axes[0],g.axes[1]),[w,_]=qp(g.axes[2],g.axes[3]);if((x.length||(f.mode==="play"||f.mode==="atelier")&&(S||b||w||_))&&h(!0),!n)return p;if(f.mode!=="play")return f.mode==="atelier"&&(S||b||w||_)&&f.portrait(w,_,S,b,d),c(f,x),p;if(a(),x.includes(9))return f.pause(),p;if(f.bench)return p;if(x.includes(8)&&f.story)return f.action("Tab"),p;for(let v of x)v!==8&&v!==9&&f.action(Uu[v]);return(w||_)&&f.look(w*d*2.61,_*d*.65),{x:S,z:b,held:m[2]&&!o}}function h(f){f||a(),n=f}return{read:u,setActive:h,get active(){return n}}}var Qp=[["\u96F7\u9706\u63DB\u6B66","\u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u63DB\u6B66\u8FFD\u64CA\u547D\u4E2D 5 \u6B21",5],["\u8D64\u6A4B\u5D29\u58C1","\u5F15\u5C0E\u7384\u5CB3\u649E\u65B7\u4E00\u6839\u91D1\u8272\u6A4B\u67F1",1],["\u70FD\u706B\u7121\u8072","\u5165\u57CE\u524D\u7184\u6EC5\u5DE6\u53F3\u5169\u5EA7\u70FD\u706B",2],["\u96D9\u8DEF\u5947\u8972","\u622A\u65B7\u6771\u8DEF\u7BAD\u96E8\uFF0C\u8B77\u9001\u897F\u8DEF\u88DC\u7D66\u5175",2],["\u6BEB\u91D0\u4E4B\u9593","\u5B8C\u6210 3 \u6B21\u5B8C\u7F8E\u9583\u907F",3],["\u7834\u9663\u5148\u92D2","\u4EE5\u84C4\u529B\u7834\u52E2\u547D\u4E2D 5 \u6B21",5]],pa=()=>({cuts:0,links:0,heavy:0,breaks:0,manual:0,assist:0,incoming:0,injuries:0,rests:0});function Rs(i){if(i.kind!==1||!i.siege)return null;let e=i.siege,t=e.order;if(!Number.isInteger(t)||!Qp[t])return null;let[n,s,r]=Qp[t],o=i.ledger,a=Math.min(r,[o.links,e.wrecked.filter(Boolean).length,e.flames.filter(u=>!u).length,+e.east+ +e.west,i.perfectCount,o.heavy][t]),l=a>=r,c=!l&&(i.modal==="win"||t===1&&e.bridgeWin||t===2&&e.region===5||t===3&&(e.failed||e.region>2));return{title:n,description:s,current:a,target:r,complete:l,missed:c,bonus:l?2:0}}function ir(i,e=!1){let t=Rs(i);if(!t)return"";let{title:n,current:s,target:r,complete:o,missed:a,description:l}=t,c=o?"\u9054\u6210":a?"\u672A\u9054\u6210":s+" \uFF0F "+r;return"\u8ECD\u4EE4\u3000"+n+"\u3000\u30FB\u3000"+c+(e?"\u3000\u3000"+l+"\u3000\uFF08\u901A\u95DC +2 \u935B\u7389\uFF09":"")}function Yr(i){return!i.story||i.modal!=="win"?0:i.kind===0?1:3+i.relics.length+(Rs(i)?.bonus??0)}function em(i){if(i.kind!==1||i.siege.notified||i.modal)return;let e=Rs(i);!e||!e.complete||(i.siege.notified=!0,i.sound("pickup",null,1.02,1.04),i.transmit("order",{title:e.title}))}function tm(i){let e=i.ledger,t=i.siege;return e.injuries&&i.wound?.key==="counter"?"\u7DBE\u4E43\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u7B49\u5979\u9732\u51FA\u7834\u7DBB\u5F8C\u518D\u63A5\u7A7F\u96F2\u3002":i.wound?.key==="charge"?"\u8B93\u91D1\u8272\u6A4B\u67F1\u5728\u8EAB\u5F8C\uFF0C\u7384\u5CB3\u649E\u4F86\u6642\u6309\u5074\u65B9\u5411\u52A0\u7A7A\u767D\u9375\u3002":i.kind===1&&t.region>=3&&!t.east?"\u4E0B\u6B21\u5148\u62FF\u4E0B\u6771\u5074\u7BAD\u6A13\uFF0C\u8D64\u6A4B\u6C7A\u9B25\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":i.kind===1&&t.region>=3&&!t.west?"\u4E0B\u6B21\u9032\u897F\u5074\u7CE7\u9053\uFF0C\u8B77\u9001\u88DC\u7D66\u5175\u5230\u6A4B\u982D\u53EF\u4EE5\u591A\u9078\u4E00\u4EF6\u5BF6\u7269\u3002":i.kind===1&&t.region===5&&t.flames.some(Boolean)?"\u5148\u53BB\u5EAD\u9662\u7184\u6EC5\u5169\u8655\u70FD\u706B\uFF0C\u7DBE\u4E43\u5C31\u7121\u6CD5\u53EC\u63F4\u3002":e.links<3?"\u8A66\u8A66\u7A7F\u96F2\u547D\u4E2D\u5F8C\u6309 Q\u3002\u8599\u5200\u6703\u5C07\u6575\u4EBA\u62C9\u56DE\u8EAB\u908A\uFF0C\u518D\u6309 J \u6A6B\u6383\u3002":e.heavy===0?"\u6309\u4F4F H \u81F3\u51FA\u73FE\u91D1\u5149\u518D\u653E\u958B\uFF0C\u4E00\u64CA\u5C31\u80FD\u6253\u7834\u8DB3\u8F15\u7684\u5927\u76FE\u3002":i.perfectCount?i.kind===1&&i.modal==="win"&&i.manual!==2?"\u4E0B\u6B21\u5E36\u6727\u6708\u5200\u8B5C\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u8FFD\u52A0\u6708\u5F27\u3002":"\u642D\u914D\u5929\u96F7\u8207\u75BE\u98A8\uFF0C\u7A7F\u96F2\u547D\u4E2D\u5F8C\u63A5 J \u5F15\u7206\u96F7\u5370\u3002":"\u7D05\u5149\u5373\u5C07\u586B\u6EFF\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u5C45\u5408\u3002"}var Ou=["\u592A\u5200","\u8599\u5200"],Kl=["\u57CE\u5916\u6AFB\u9053","\u6AFB\u9053\u8ECD\u71DF","\u6771\u897F\u5C94\u8DEF","\u8D64\u6A4B","\u57CE\u5167\u5EAD\u9662","\u5929\u5B88\u524D"],Yt=[["\u5200\u8DB3\u8F15",72,3.45,2.5,8,"\u7D05\u7B20\u77ED\u5200\uFF0C\u63EE\u5200\u524D\u80FD\u6436\u5148\u6253\u65B7\u3002"],["\u9577\u69CD\u5175",108,2.86,4.4,13,"\u85CD\u65D7\u9577\u69CD\uFF0C\u62AC\u69CD\u5F8C\u9396\u5B9A\u76F4\u7DDA\uFF0C\u5F80\u5DE6\u53F3\u9583\u3002"],["\u5F13\u5175",54,2.64,18,10,"\u7DA0\u8863\u9577\u5F13\uFF0C\u7559\u610F\u8173\u908A\u843D\u9EDE\uFF0C\u8FD1\u8EAB\u6253\u65B7\u62C9\u5F13\u3002"],["\u76FE\u5175",144,2.18,3.2,15,"\u6B63\u9762\u64CB\u5200\uFF0C\u7E5E\u80CC\u3001\u84C4\u529B\u7834\u52E2\u6216\u7528\u96F7\u64CA\u7A7F\u76FE\u3002"],["\u5FCD\u5175",72,4.15,5.8,11,"\u7D2B\u5DFE\u96D9\u5203\uFF0C\u6703\u7E5E\u80CC\u7A81\u8972\u3002\u7159\u6563\u6642\u9583\u8EAB\u53CD\u64CA\u3002"],["\u8ECD\u65D7\u624B",126,2.62,12,7,"\u6731\u65D7\u9F13\u821E\u5468\u570D\u540C\u4F34\u3002\u5439\u865F\u6642\u51FA\u5200\u53EF\u6253\u65B7\u589E\u63F4\u3002"],["\u9435\u58C1\u30FB\u7384\u5CB3",14300,3.3,6.2,22,"\u8A98\u5C0E\u76FE\u649E\u885D\u5411\u5169\u5074\u91D1\u8272\u6A4B\u67F1\uFF0C\u6216\u4EE5\u84C4\u529B\u7834\u52E2\u3002"],["\u6727\u6708\u30FB\u7DBE\u4E43",29400,4.48,7.2,24,"\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u6708\u8F2A\u65AC\u7559\u6709\u7F3A\u53E3\u3002\u8EB2\u904E\u9023\u64CA\u5F8C\u8FFD\u64CA\u3002"]],Kn=[["J","\u9023\u65AC",.29,4.1,1.61,36,3],["K","\u98DB\u71D5",2.5,5.6,1.78,66,6],["L","\u7A7F\u96F2",3,4.4,1.74,82,11],["U","\u82B1\u5D50",4.8,7.6,Math.PI,95,13],["I","\u843D\u96F7",6,9,Math.PI,133,6],["O","\u5343\u672C\u6AFB",13,13,Math.PI,260,20],["Space","\u9583\u8EAB",1.1,0,0,0,0],["H","\u7834\u52E2",1.55,5,1.37,104,7]],Kt=[["\u2725","\u6708\u8F2A","\u98DB\u5203\u74B0\u8EAB\uFF0C\u8FFD\u64CA\u6D6E\u7A7A\u76EE\u6A19\u3002\u6BCF\u5169\u7D1A\u589E\u52A0\u98DB\u5203\u3002","\u65E5\u6708\u96D9\u8F2A","\u98DB\u5203\u6578\u91CF\u52A0\u500D"],["\u03DF","\u5929\u96F7","\u96FB\u64CA\u9644\u8FD1\u6575\u8ECD\uFF0C\u512A\u5148\u8FFD\u64CA\u7A7F\u96F2\u7559\u4E0B\u7684\u96F7\u5370\u3002","\u842C\u921E\u96F7","\u8FFD\u52A0\u4E09\u500B\u76EE\u6A19"],["\u273F","\u82B1\u706B","\u5F15\u7206\u6575\u7FA4\uFF0C\u84C4\u529B\u64CA\u4E2D\u6642\u9644\u8457\u706B\u7A2E\uFF0C\u7B2C\u4E94\u5200\u5F15\u7206\u3002","\u696D\u706B\u7D05\u84EE","\u7206\u70B8\u534A\u5F91\u52A0\u500D"],["\u2744","\u971C\u74B0","\u9031\u671F\u6027\u51B0\u5C01\u3002\u5B8C\u7F8E\u9583\u907F\u63A5\u5C45\u5408\u8FFD\u52A0\u51CD\u7D50\u3002","\u51B0\u5C01\u5343\u91CC","\u51CD\u7D50\u4E26\u91CD\u5275\u6575\u7FA4"],["\u2694","\u78E8\u5203","\u5168\u62DB\u5F0F\u8207\u81EA\u52D5\u6B66\u5668\u7684\u50B7\u5BB3\u589E\u52A0 25%\u3002"],["\u2727","\u75BE\u98A8","\u7E2E\u77ED\u62DB\u5F0F\u8207\u6B66\u5668\u51B7\u537B\u3001\u52A0\u5FEB\u9023\u65AC\u3002\u6EA2\u51FA\u653B\u901F\u8F49\u70BA\u50B7\u5BB3\u3002"],["\u25C8","\u528D\u6C23","\u624B\u52D5\u653B\u64CA\u7BC4\u570D\u64F4\u5927 12%\u3002\u8D85\u904E\u4E0A\u9650\u8F49\u70BA\u984D\u5916\u50B7\u5BB3\u3002"],["\u2665","\u8D64\u971E","\u56DE\u5FA9 45 \u9EDE\u751F\u547D\uFF0C\u4E0A\u9650\u589E\u52A0 20\uFF0C\u6BCF 10 \u64CA\u7834\u56DE\u8840\u3002"]],Zn=[["\u5D29\u5C71\u9354","\u7834\u7532","\u7B2C\u4E94\u5200\u8FFD\u52A0\u4E09\u500D\u67B6\u52E2\u50B7\u5BB3\uFF0C\u76F4\u63A5\u64CA\u788E\u5C0F\u5175\u7684\u76FE\u3002","\u9354"],["\u96F7\u7D0B\u7D50","\u96F7\u5370","\u7A7F\u96F2\u7559\u4E0B\u5C0E\u96F7\u8ECC\u8DE1\uFF0C\u4E09\u79D2\u5167\u518D\u96FB\u64CA\u6CBF\u9014\u6575\u4EBA\u3002","\u96F7"],["\u8840\u6AFB\u77F3","\u5438\u8840","\u6BCF 6 \u64CA\u7834\u56DE\u5FA9 6 \u9EDE\u751F\u547D\uFF0C\u7834\u52E2\u6642\u56DE\u5FA9 12 \u9EDE\u3002","\u8840"],["\u5E7B\u5F71\u7FBD","\u6B98\u5F71","\u5B8C\u7F8E\u9583\u907F\u7559\u4E0B\u5F71\u5203\uFF0C\u77ED\u66AB\u5EF6\u9072\u5F8C\u5411\u56DB\u5468\u53CD\u64CA\u3002","\u5E7B"],["\u9B3C\u795E\u9762","\u80CC\u6C34","\u751F\u547D\u8D8A\u4F4E\uFF0C\u589E\u50B7\u8D8A\u9AD8\uFF0C\u6700\u591A\u63D0\u5347 75%\u3002","\u9B3C"],["\u6727\u6708\u93E1","\u53CD\u5C04","\u6D3E\u751F\u5C45\u5408\u5F48\u958B\u9644\u8FD1\u7BAD\u77E2\uFF0C\u547D\u4E2D\u53CD\u5C04\u5F8C\u56DE\u5FA9\u5967\u7FA9\u3002","\u93E1"]],ku=[["\u6AFB\u6D41","\u8D77\u59CB\u651C\u5E36\u6708\u8F2A\uFF0C\u9069\u5408\u98DB\u71D5\u6D6E\u7A7A\u9023\u64CA\u3002"],["\u96F7\u5207","\u8D77\u59CB\u651C\u5E36\u5929\u96F7\uFF0C\u7A7F\u96F2\u5F8C\u8FFD\u64CA\u5E36\u5370\u8A18\u7684\u6575\u4EBA\u3002"],["\u6727\u6708\u5200\u8B5C","\u5C45\u5408\u8FFD\u52A0\u7B2C\u4E8C\u9053\u6708\u5F27\uFF0C\u8D77\u59CB\u651C\u5E36\u971C\u74B0\u3002"]],ma=["\u521D\u9663","\u6B66\u8005","\u4FEE\u7F85"],sr=[["\u70FD\u7159\u56DB\u8D77","\u5F13\u5175\u9F4A\u5C04\u8F03\u591A\uFF0C\u653B\u4E0B\u6771\u8DEF\u6642\u5967\u7FA9\u7ACB\u523B\u5C31\u7DD2\u3002"],["\u591C\u8972\u7CE7\u9053","\u897F\u8DEF\u6709\u5FCD\u5175\u57CB\u4F0F\uFF0C\u6551\u63F4\u6210\u529F\u63D0\u9AD8\u751F\u547D\u4E0A\u9650\u3002"],["\u9435\u7532\u5148\u92D2","\u6A4B\u982D\u589E\u6D3E\u76FE\u5175\u3002\u64CA\u7834\u5B88\u5C07\u6642\u56DE\u6EFF\u751F\u547D\u3002"]],rr=["\u6AFB\u9053\u596A\u65D7","\u971E\u57CE\u591C\u8972","\u7121\u76E1\u4E4B\u9663","\u5168\u666F\u81EA\u52D5\u6E2C\u8A66","\u5BE6\u6230\u6F14\u7DF4"],He={camp:[0,-50],watch:[13,-29],east:[23,-87],west:[-23,-87],bridge:[0,-130],first:[-18,-169],second:[18,-176],keep:[0,-220]},Ki=[[-10,-124],[10,-124],[-10,-136],[10,-136]];var or=[["\u6728\u6A01","\u81EA\u7531\u7DF4\u7FD2\u5200\u6CD5\uFF0C\u5C0D\u624B\u4E0D\u6703\u9084\u64CA\u3002",0],["\u69CD\u9663","\u5074\u9583\u7A81\u523A\uFF0C\u7DF4\u7FD2\u5B8C\u7F8E\u9583\u907F\u3002",1],["\u7834\u76FE","H \u84C4\u529B\u7834\u76FE\uFF0C\u6216\u8A66\u8457\u6253\u80CC\u5F8C\u3002",3],["\u7384\u5CB3","\u55AE\u6311\u8D64\u6A4B\u7684\u5DE8\u76FE\u5B88\u5C07\u3002",6],["\u7DBE\u4E43","\u7DF4\u7FD2\u8EB2\u907F\u53CD\u67B6\u8207\u6708\u8F2A\u65AC\u3002",7],["\u9023\u651C\u4FEE\u7DF4","\u516D\u5802\u5BE6\u4F5C\uFF0C\u5F9E\u4E94\u9023\u65AC\u7DF4\u5230\u9583\u8EAB\u5C45\u5408\u3002",0]],Kr={cut:["\u76F4\u5288","Cut",.62,.54,2.84,1.02,1],back:["\u8FD4\u5200","Backhand",.82,.64,3.08,1.73,1.3],thrust:["\u76F4\u523A","Thrust",.78,.69,5.3,.33,1],sweep:["\u6383\u69CD","Backhand",1.03,.77,4.6,1.63,.88],arrow:["\u9EDE\u5C04","Loose",.86,.83,1.47,0,1],rain:["\u9F4A\u5C04","Volley",1.18,1.27,2.9,0,1.25],bash:["\u76FE\u64CA","Bash",.83,.68,3.72,1.06,1],knife:["\u80CC\u523A","Twin",.69,.8,6.57,.44,1.22],cross:["\u96D9\u5203","Crescent",.68,.69,3.1,1.63,1],horn:["\u865F\u4EE4","Raise",1.36,.72,10,Math.PI,0],charge:["\u9435\u5C71\u9760","Charge",1.11,1.61,14,.21,1.19],quake:["\u5730\u88C2\u9707","Quake",1.33,1.36,7.95,Math.PI,1.35],series:["\u9023\u74B0\u69CD","Thrust",.98,1.44,7.8,.68,.91],guard:["\u9435\u58C1\u9663","Raise",1.79,.91,12,Math.PI,0],counter:["\u53CD\u67B6","Guard",1.55,.84,5.48,Math.PI,1.32],iaido:["\u6708\u5F71\u5C45\u5408","Iaido",.78,1.05,14,.14,1.12],fan:["\u6247\u5F62\u528D\u6C23","Crescent",1.09,.95,11.6,.94,1],spin:["\u6708\u8F2A\u65AC","Spin",1.38,1.39,12,2.44,1.43],twins:["\u6B98\u5F71\u4EA4\u53C9\u65AC","Rend",1.36,1.19,13,.18,1.17],storm:["\u6727\u6708\u5343\u5203","Spin",1.86,1.82,16,Math.PI,1.28]},nm=[["charge","series","quake","guard","series","charge","quake"],["iaido","fan","counter","iaido","fan","series"],["twins","spin","iaido","storm","counter","twins","fan","spin"]];var{sin:W1,cos:im,min:Bu,max:ga,hypot:xa,abs:Jn,sign:sm}=Math,va=[-12,-38,-62,-109,-151,-199],X1=[-62,-109,-151,-199],q1=[He.east,He.west,He.watch].map(([i,e])=>[i+4*sm(i),e-2.7]),Zl=i=>i<-110&&i>-150?11.35:i<=-201?21.45:i<=-150?27.5:i<=-65?31.45:20.5,Zt=(i,e)=>xa(i.x-e[0],i.z-e[1]);function ar(i,e,t,n){if(Jn(i.z-t)>=n||Jn(i.x-e)>=n)return;let s=i.x-e,r=i.z-t,o=xa(s,r);o<n&&(i.x=e+(o>1e-4?n*s/o:0),i.z=t+(o>1e-4?n*r/o:n))}function zu(i,e,t,n,s){let r=i.x-e,o=i.z-t;Jn(r)>=n||Jn(o)>=s||(n-Jn(r)<s-Jn(o)?i.x=e+(r<0?-n:n):i.z=t+(o<0?-s:s))}function Zi(i,e){if(!i.story){let s=xa(e.x,e.z),r=i.practice?16:e===i?30.9:32.7;s>r&&(e.x*=r/s,e.z*=r/s);return}let t=i.siege;e.z=ga(t.front,Bu(t.rear,e.z)),Jn(e.x)>11.35&&e.z<-110&&e.z>-150&&Jn(e.x)>12.1&&(e.z=e.z>-130?-107.54:-152.46);for(let s of va){let r=e.z-s;if(!(Jn(r)>4.1))for(let o of[-1,1]){let a=s===-199?1.94:1.28;ar(e,o*a*4.7,s,.48*a+.405),s<-60&&(zu(e,19.8*o,s,12.25,1.45),zu(e,15.88*o,s,4.31,3.51))}}for(let[s,r]of q1)zu(e,s,r,2.52,2.6);if(e.z<-118&&e.z>-142&&e.kind!==6)for(let s=0;s<4;s++)t.wrecked?.[s]||ar(e,...Ki[s],1.19);if(e.z<-163&&e.z>-180)for(let[s,r]of[He.first,He.second])ar(e,s+2.82,r,.89);if((t.phase==="camp"||t.phase==="defend")&&ar(e,5.36,-50,.53),e.z<-212)for(let s of[-1,1])ar(e,13.3*s,-217,1.04),ar(e,12.8*s,-231,1.04);for(let s of t.targets||[])s.hp>0&&ar(e,s.x,s.z,s.type==="gate"?1.31:.76);t.wall&&e===i&&(e.z=ga(-194.83,e.z)),e.z=ga(t.front,Bu(t.rear,e.z));let n=Zl(e.z);e.x=Bu(n,ga(-n,e.x))}function Zr(i,e){if(!e)return null;let[t,n]=e;for(let s of X1){if((i.z-s)*(n-s)>=0)continue;let r=(s-i.z)/(n-i.z),o=i.x+(t-i.x)*r;if(Jn(o)>4.5||Jn(i.z-s)<4.6&&Jn(i.x)>5.1)return[0,s+sm(n-i.z)*2.2]}return e}function Jr(i,e,t,n,s,r){i.targets.push({type:e,x:t,z:n,hp:s,maxHp:s,label:r,flash:0})}function Jl(i,e){let t=null,n=e;for(let s of i.siege?.targets||[]){if(s.hp<=0)continue;let r=xa(s.x-i.x,s.z-i.z);r<n&&(t=s,n=r)}return t}function rm(i,e,t,n,s,r){let o=0;for(let a of i.siege?.targets||[]){if(a.hp<=0)continue;let l=a.x-i.x,c=a.z-i.z,u=xa(l,c);if(u>t+.48||l*W1(e)+c*im(e)<im(n)*u-.34)continue;let h=Math.round((s+r*.17)*i.damageFactor*(r>=90?1.52:1));a.hp=ga(0,a.hp-h),a.flash=.175,o++,i.transmit("burst",{x:a.x,z:a.z,color:a.hp?15238746:16764280,count:a.hp?4:20}),i.transmit("damage",{x:a.x,z:a.z,amount:h,color:16761444}),a.hp||(i.sound(a.type==="drum"?"drum":a.type==="engine"?"timber":"bolt",a),i.shake(.164),i.rewardFx(a.x,a.z),i.note(a.label+"\u3000\u30FB\u3000\u6467\u6BC0",1.07))}return o}var om="sakura-chronicle-1",am=2,lm={fx:.86,ambient:.44,music:.54,quality:1,muted:!1,flash:1,shake:.77,hints:!0,aids:!0,overShoulder:!0,nearCamera:!1,leftShoulder:!1},Y1=(i,e,t)=>Math.min(t,Math.max(e,i)),en=(i,e=1e9)=>Number.isInteger(i)&&i>=0&&i<=e,lr=(i,e,t)=>Array.isArray(i)&&i.length===e&&i.every(t),jl=i=>typeof i=="string"&&i.length<100&&!/[<>]/.test(i),$l=(i,e)=>e.every(t=>Number.isFinite(i?.[t]));function K1(i,e){if(!i||i.kind!==1||i.story!==!0||!en(i.level)||i.level<1||!en(i.hp)||!i.hp||!Array.isArray(i.enemies)||i.enemies.length>300||!jl(i.checkpointName)||!$l(i,["x","z","t","seed","xp","extraLife","face","kills"])||!lr(i.up,8,s=>en(s))||!lr(i.auto,4,Number.isFinite)||!lr(i.cooldowns,8,Number.isFinite)||!en(i.manual,2)||!en(i.difficulty,2)||!en(i.weapon,1)||!["","duel"].includes(i.modal)||!Array.isArray(i.relics)||i.relics.some(s=>!en(s,5))||i.relics.length>2||!["after","ground","fallen","projectiles"].every(s=>Array.isArray(i[s])&&i[s].length<1024))return null;let t=structuredClone(i),n=t.siege;if(!["fork","bridge","gengaku","toYard","yard","ayano"].includes(n?.phase)||!$l(n,["front","rear","arrows","start","wave"])||!en(n.region,5)||!en(n.challenge,2)||!lr(n.flames,2,s=>typeof s=="boolean")||!lr(n.seals,2,Number.isFinite)||!Array.isArray(n.drops)||n.order!==void 0&&!en(n.order,5)||t.ledger&&!Object.keys(pa()).every(s=>en(t.ledger[s],Number.MAX_SAFE_INTEGER))||t.modal==="duel"&&!t.enemies.some(s=>s?.kind>=6&&s.hp>0))return null;t.wound&&!jl(t.wound.name)&&(t.wound=null);for(let s of t.enemies){if(!s||!en(s.kind,7)||!$l(s,["id","hp","maxHp","x","z","y","angle","speed","walk","delay","vx","vy","vz"])||s.action&&(!Object.hasOwn(Kr,s.action.key)||!jl(s.action.name)))return null;e&&(s.exposed=0,s.relocate=0,s.drift=0,s.automatic=0)}if(e&&(Object.assign(n,{targets:[],escort:[-23,-87],escortTime:0,escortStep:0,retaking:!1,patrol:0,held:1,wall:!1,wrecked:[!1,!1,!1,!1]}),n.phase==="fork"&&!n.east))for(let[s,r]of[[18,-81],[21,-95]])Jr(n,"engine",s,r,804,"\u7BAD\u8ECA");return!lr(n.wrecked,4,s=>typeof s=="boolean")||!lr(n.escort,2,Number.isFinite)||!Array.isArray(n.targets)||n.targets.length>2||n.targets.some(s=>!$l(s,["x","z","hp","maxHp"])||!["drum","gate","engine"].includes(s.type)||!jl(s.label))?null:t}function Ql(i){let e={};try{e=JSON.parse(i||"{}")||{}}catch{}let t={version:am,course:0,wins:0,short:0,best:0,ore:0,found:[],medals:[],manual:0,difficulty:1,settings:{...lm},keys:Yl(e.keys),checkpoint:null,forge:0};for(let n of["wins","short","best","ore"])en(e[n])&&(t[n]=e[n]);en(e.course,2)&&(t.course=e.course),en(e.difficulty,2)&&(t.difficulty=e.difficulty),en(e.manual,2)&&(e.manual!==2||t.wins)&&(t.manual=e.manual),en(e.forge,6)&&(t.forge=e.forge);for(let[n,s]of Object.entries(lm)){let r=e.settings?.[n];typeof r==typeof s&&(t.settings[n]=typeof s=="number"?Y1(r,n==="quality"?.55:0,1):r)}for(let n of["found","medals"])Array.isArray(e[n])&&(t[n]=[...new Set(e[n].filter(s=>en(s,n==="found"?5:2)))]);return(e.version===1||e.version===am)&&(t.checkpoint=K1(e.checkpoint,e.version===1)),t}var ec=class{constructor(e){this.storage=e;try{this.data=Ql(e.getItem(om));let t=Number(e.getItem("sakuraBest"));en(t)&&(this.data.best=Math.max(this.data.best,t)),this.available=!0}catch{this.data=Ql(),this.available=!1}}save(){try{this.storage.setItem(om,JSON.stringify(this.data)),this.available=!0}catch{this.available=!1}}checkpoint(e){e.checkpointDue=!1,this.data.checkpoint=e.snapshot(),this.save()}result(e){if(e.settled)return;e.settled=!0;let t=this.data;e.course&&e.modal==="win"&&(t.course=Math.max(t.course,e.course.expert?2:1)),e.kind===2&&(t.best=Math.max(t.best,e.kills)),e.story&&e.modal==="win"&&(e.kind===0?(t.short++,t.ore+=1):(t.wins++,t.ore+=Yr(e),t.checkpoint=null,e.t<540&&!t.medals.includes(0)&&t.medals.push(0),e.perfectCount>=3&&!t.medals.includes(1)&&t.medals.push(1),!e.siege.flames.some(Boolean)&&!t.medals.includes(2)&&t.medals.push(2))),this.save()}};var cm="sakura-kasumi/progress",Hu=4*1024*1024;function Z1(i){return JSON.stringify({kind:cm,format:1,data:i})}var J1=/^[a-zA-Z][a-zA-Z0-9]*$/;function Gu(i,e=0){return e>15?!1:i===null||typeof i=="boolean"?!0:typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<=Number.MAX_SAFE_INTEGER:typeof i=="string"?i.length<200&&!/[<>&]/.test(i):Array.isArray(i)?i.length<=2048&&i.every(t=>Gu(t,e+1)):Object.keys(i).every(t=>J1.test(t)&&!Object.hasOwn(Object.prototype,t)&&!["prototype","constructor"].includes(t)&&Gu(i[t],e+1))}var j1=new Set("kind story bench practice trial manual difficulty seed enemies projectiles ground after fallen nextId x z face t mx mz air walk hp extraLife hurt level xp kills combo best strikes last chain lastMove prior cooldowns up auto weapon shift charge queuedSwap relay perfect perfectCount inv evadeUntil target relics rankAt nextLevel offer notice message caption move buffer attackGap bowGap modal dead stop damage ledger checkpointDue checkpointName siege huntAt hunts claimHunt tutorial foot dodgeStart lastInput lastDamage lastConfirmed guardAt guardId wound blowAngle settled".split(" "));function $1(i){return Object.keys(i).some(e=>!j1.has(e))||i.bench||i.practice||i.dead||i.settled||typeof i.message!="string"||typeof i.caption!="string"||typeof i.siege.route!="string"||!["xp","combo","best","strikes","nextId","last","prior","lastMove","target","shift","damage","walk","perfectCount","air","bowGap","attackGap","notice","inv","nextLevel"].every(e=>Number.isFinite(i[e]))||!["enemies","ground","after","projectiles","fallen"].every(e=>i[e].every(t=>t&&Number.isFinite(t.x)&&Number.isFinite(t.z)))||i.enemies.some(e=>e.action&&(!Number.isFinite(e.action.elapsed)||typeof e.action.clip!="string"))?!1:i.x>=-40&&i.x<=40&&i.z>=-250&&i.z<=20&&i.t>=0}function hm(i){if(typeof i!="string"||i.length>Hu)return null;try{let e=JSON.parse(i);if(e?.kind!==cm||e.format!==1||![1,2].includes(e.data?.version)||!Gu(e.data))return null;let t=e.data;if(!["ore","best","wins","short"].every(s=>Number.isSafeInteger(t[s])&&t[s]>=0&&t[s]<=1e9)||!Array.isArray(t.found)||!Array.isArray(t.medals)||!t.settings)return null;let n=Ql(JSON.stringify(t));return t.checkpoint!=null&&(!n.checkpoint||!$1(n.checkpoint))?null:n}catch{return null}}function um(i,e){let t=i.data.settings;Object.assign(t,e.settings),Object.assign(i.data,structuredClone(e),{settings:t}),i.save()}function Vu(i){return'<div class="statusLine"><span>\u6230\u5F79\u901A\u95DC <b>'+i.wins+"</b></span><span>\u935B\u7389 <b>"+i.ore+"</b></span><span>\u5BF6\u7269 <b>"+i.found.length+" \uFF0F 6</b></span><span>\u6700\u9AD8\u64CA\u7834 <b>"+i.best+"</b></span></div><p>\u6700\u8FD1\u64DA\u9EDE\u3000"+(i.checkpoint?.checkpointName||"\u5C1A\u7121\u9032\u5EA6")+"</p>"}function fm(i){let e=new Blob([Z1(i)],{type:"application/json"}),t=document.createElement("a"),n=URL.createObjectURL(e);t.href=n,t.download="Sakura-Kasumi-"+new Date().toISOString().slice(0,10)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(n),3e3)}var jr=[["\u4E94\u9023\u65AC","\u653E\u958B\u65B9\u5411\u9375\uFF0C\u6309\u4F4F J \u76F4\u5230\u7B2C\u4E94\u5200\u547D\u4E2D\u3002","\u7B2C\u4E94\u5200\u6703\u6253\u98DB\u5468\u570D\u6575\u4EBA\u3002",0],["\u6D6E\u7A7A\u8FFD\u64CA","\u6309 K \u6311\u7A7A\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u589C\u6AFB\u3002","\u642D\u914D\u6708\u8F2A\uFF0C\u53EF\u8FFD\u52A0\u7A7A\u4E2D\u8FFD\u64CA\u3002",0],["\u96F7\u5370\u7A81\u64CA","\u6309 L \u7A7F\u96F2\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u56DE\u5929\u3002","\u5929\u96F7\u6703\u512A\u5148\u653B\u64CA\u88AB\u7A7F\u96F2\u6A19\u8A18\u7684\u76EE\u6A19\u3002",0],["\u63DB\u6B66\u8FFD\u64CA","J \u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u7B2C\u4E8C\u628A\u6B66\u5668\u547D\u4E2D\u3002","\u592A\u5200\u5207\u8599\u5200\u56DE\u62C9\uFF0C\u8599\u5200\u5207\u592A\u5200\u62D4\u65AC\u3002",0],["\u84C4\u529B\u7834\u76FE","\u6309\u4F4F H \u76F4\u5230\u91D1\u5149\u4EAE\u8D77\uFF0C\u518D\u653E\u958B\u547D\u4E2D\u76FE\u5175\u3002","\u6253\u7834\u67B6\u52E2\u5F8C\uFF0C\u6575\u4EBA\u77ED\u6642\u9593\u7121\u6CD5\u9632\u79A6\u3002",3],["\u9583\u8EAB\u5C45\u5408","\u9760\u8FD1\u69CD\u5175\uFF0C\u6309\u7A7A\u767D\u9375\u5F8C\u7ACB\u523B\u6309\u4F4F J \u53CD\u64CA\u3002","\u7D05\u5149\u5C07\u6EFF\u6642\u518D\u9583\u8EAB\uFF0C\u6311\u6230\u5B8C\u7F8E\u53CD\u64CA\u3002",1]];function ya(i,e=0){i.course={index:e,next:0,expert:!1},i.x=0,i.z=.54,i.face=Math.PI,i.mx=i.mz=0,i.air=0,i.inv=.36,i.hurt=0,i.charge=0,i.shift=0,i.relay=0,i.perfect=0,i.evadeUntil=0,i.cooldowns.fill(0),i.move=i.buffer=null,i.queuedSwap=!1,i.chain=0,i.prior=-1,i.lastMove=-4,i.lastConfirmed=-8,i.lastDamage=0,i.enemies.length=0;let[t,,,n]=jr[e],s=i.add(n,0,-3,"dojo");s.angle=0,s.delay=1.25,s.hp=s.maxHp=5e5,i.target=s.id,i.note("\u7B2C "+(e+1)+" \u8AB2\u3000\u30FB\u3000"+t,1.18)}function dm(i,e,t){let n=i.course;!n||n.next||[t,e.follow===1,e.follow===2,e.relay,e.id===7&&e.charge>=.98,e.follow===6][n.index]&&(n.expert=n.index===5&&i.perfect>0,n.next=i.t+1.16,i.note(n.expert?"\u6975\u610F\u3000\u30FB\u3000\u5B8C\u7F8E\u5C45\u5408":jr[n.index][0]+"\u3000\u30FB\u3000\u5B8C\u6210",1.05),i.rewardFx(i.x,i.z),i.sound("pickup",null,.83,1+.04*n.index))}function pm(i){if(!i.course.next||i.t<i.course.next)return;let e=i.course.index+1;e===jr.length?i.victory():ya(i,e)}function mm(i){let e=i.course;if(!e)return null;let[t,n,s]=jr[e.index],r=i.enemies[0],o=r&&Math.hypot(r.x-i.x,r.z-i.z)>4.2;return{title:"\u4FEE\u7DF4 "+(e.index+1)+" \uFF0F "+jr.length+"\u3000"+t,sub:e.next?"\u2713 \u547D\u4E2D\u6210\u529F":o?"\u5148\u7528 WASD \u9760\u8FD1\u5C0D\u624B\u3002":n,tip:s,progress:(e.index+ +!!e.next)/jr.length}}var Wu=i=>Number(i.toFixed(2))+"%",gm=i=>Math.round(i*100)/100;function Ji(i,e=!1){let t=e?3:4;return'<i class="iconArt '+(e?"treasureIcon":"skillIcon")+'" aria-hidden="true" style="--ix:'+i%t*100/(t-1)+"%;--iy:"+Math.floor(i/t)*100+'%"></i>'}function xm(i,e){return[i.weapon?"\u8599\u5200\u56DE\u62C9\u5F8C\u63A5\u7B2C\u4E94\u6BB5\u7834\u7532\u3002":"\u6309\u4F4F J \u9023\u65AC\uFF0C\u7B2C\u4E94\u5200\u76F4\u63A5\u7834\u76FE\u3002",i.up[1]?"\u5DF2\u914D\u5929\u96F7\u3000\xB7\u3000L \u6A19\u8A18\u5F8C\u63A5 J \u653E\u96FB\u3002":"L \u7A81\u9032\u7559\u4E0B\u96F7\u5340\uFF0C\u8FFD\u52A0\u5929\u96F7\u53EF\u8FFD\u64CA\u3002",i.up[7]?"\u8207\u8D64\u971E\u758A\u52A0\uFF0C\u9069\u5408\u5728\u6575\u7FA4\u4E2D\u56DE\u5FA9\u3002":"H \u84C4\u529B\u9707\u788E\u6575\u5C07\u67B6\u52E2\u53EF\u56DE\u5FA9\u751F\u547D\u3002",i.up[3]?"\u8207\u971C\u74B0\u642D\u914D\uFF0C\u9583\u907F\u5F8C\u63A5 J \u51B0\u5C01\u3002":"\u6575\u62DB\u5C07\u4E2D\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u6B98\u5F71\u81EA\u52D5\u9084\u64CA\u3002",i.hp<i.cap*.5?"\u7576\u524D\u9AD4\u529B\u4F4E\u65BC\u4E00\u534A\uFF0C\u7ACB\u5373\u589E\u50B7\u3002":"\u4F4E\u9AD4\u529B\u6642\u4EE5\u5967\u7FA9\u5343\u672C\u6AFB\u9006\u8F49\u6230\u5C40\u3002",i.siege?.east?"\u5C0D\u5F13\u5175\u6709\u6548\uFF0C\u9069\u5408\u57CE\u5167\u5EAD\u9662\u3002":"\u7BAD\u77E2\u843D\u4E0B\u524D\u6309\u7A7A\u767D\u9375\u518D\u63A5 J\u3002"][e]}function Q1(i,e,t){let n=e%4,s=i.up[e]+t,o=i.up[n]+(e===n?t:0)>=2&&i.up[n+4]+(e===n+4?t:0)>=1;switch(e){case 0:return s?Math.min(16,(2+Math.floor(s/2))*(o?2:1))+" \u5203\u3000\xB7\u3000"+(14+10*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 1:return s?Math.min(20,2+s+(o?3:0))+" \u9AD4\u3000\xB7\u3000"+(45+30*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 2:return s?"\u534A\u5F91 "+gm(Math.min(18,3+.55*s)*(o?2:1))+" m":"\u672A\u88DD\u5099";case 3:return s?"\u51B0\u5C01 "+gm(Math.min(4.1,1+s*.25))+" \u79D2\u3000\xB7\u3000"+s*(o?65:15)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 4:return"\u50B7\u5BB3 +"+Wu(25*s);case 5:return"\u51B7\u537B\u7E2E\u77ED "+Wu((1-1/(1+.14*s))*100);case 6:return"\u7BC4\u570D +"+Wu(Math.min(s,12)*12);case 7:return"\u751F\u547D\u4E0A\u9650 "+(i.cap+t*20)}}function vm(i,e){let t=Q1(i,e,1);return e===6&&i.up[6]>=12&&(t="\u6EA2\u51FA\u8F49\u70BA\u50B7\u5BB3 +9%"),e===2&&i.up[e]>=28&&(t="\u7206\u70B8\u5A01\u529B "+(75+25*i.up[e])),t}function ym(i,e){let t=e%4,n=i.up[t]+ +(e===t),s=i.up[t+4]+ +(e===t+4),r=i.evolved(t),o=n>=2&&s>=1,a=r?"\u5DF2\u9032\u5316":o?"\u672C\u6B21\u9032\u5316":Kt[t][1]+" "+Math.min(2,n)+"/2\u3000\uFF0B\u3000"+Kt[t+4][1]+" "+Math.min(s,1)+"/1";return'<b class="'+(o?"soon":"")+'">'+a+"</b><br>\u2726 "+Kt[t][3]+" \u30FB "+Kt[t][4]}var Xu=i=>Math.floor(i).toLocaleString("en-US");function _m(i,e){let t=i.ledger,n=Math.round(100*t.manual/Math.max(1,t.manual+t.assist)),s=[["\u4E94\u9023\u65AC\u6536\u5C3E",t.cuts],["\u63DB\u6B66\u8FFD\u64CA",t.links],["\u6EFF\u84C4\u529B\u547D\u4E2D",t.heavy],["\u64CA\u788E\u67B6\u52E2",t.breaks],["\u53D7\u64CA\u6B21\u6578",t.injuries],["\u627F\u53D7\u50B7\u5BB3",t.incoming]],r=i.up.map((c,u)=>{let h=u<4&&i.evolved(u);return c?'<span class="'+(h?"evolved":"")+'">'+Ji(u)+(h?Kt[u][3]:Kt[u][1])+"\u3000"+c+"</span>":""}).join("")+i.relics.map(c=>'<span class="evolved">'+Ji(c,!0)+Zn[c][0]+"</span>").join(""),o=ir(i,!0),a=i.modal==="loss"?"\u6230\u6557":"\u52DD\u5229",l=Yr(i);return"<small>"+rr[i.kind]+"\u3000\uFF0F\u3000"+ma[i.difficulty]+(i.kind===1?"\u3000\uFF0F\u3000"+sr[i.siege.challenge][0]:"")+'</small><h2>\u6230\u9B25\u7D00\u9304</h2><div class="reportGrid"><div><h3>\u5200\u6CD5</h3><dl>'+s.map(([c,u])=>"<dt>"+c+"</dt><dd>"+Xu(u)+"</dd>").join("")+'</dl><div class="damageBar"><i style="width:'+n+'%"></i></div><p>\u624B\u52D5\u5200\u6280\u3000'+Xu(t.manual)+"<br>\u81EA\u52D5\u6B66\u5668\u8207\u8FFD\u64CA\u3000"+Xu(t.assist)+"</p></div><div><h3>"+a+"\u6642\u7684\u914D\u88DD\u3000<span>Lv. "+i.level+'</span></h3><div class="loadout">'+(r||"\u5C1A\u672A\u5F37\u5316")+"</div>"+(i.wound?"<p>\u6700\u8FD1\u53D7\u64CA\u3000"+i.wound.name+"\u3000\u2212"+i.wound.amount+"</p>":"")+"<small>\u4E0B\u6B21\u51FA\u9663</small><p>"+tm(i)+"</p></div></div>"+(o?'<div class="commission">'+o+"</div>":"")+'<div class="reportActions">'+(l?"<em>\u935B\u7389\u5408\u8A08\u3000+"+l+"</em>":"")+e("closeReport","\u8FD4\u56DE\u7D50\u7B97\u3000Esc",!0)+"</div>"}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var p0=0,Lf=1,m0=2;var Cr=1,g0=2,Oo=3,Oi=0,rn=1,yt=2,Ir=0,zs=1,Nn=2,Nf=3,Df=4,x0=5;var Pr=100,v0=101,y0=102,_0=103,b0=104,M0=200,S0=201,w0=202,T0=203,Uf=204,Ff=205,A0=206,E0=207,R0=208,C0=209,I0=210,P0=211,L0=212,N0=213,D0=214,Fc=0,Oc=1,kc=2,vo=3,Bc=4,zc=5,Gc=6,Hc=7,Of=0,U0=1,F0=2,ki=0,kf=1,Bf=2,zf=3,Gf=4,Hf=5,Vf=6,Wf=7,Sf="attached",O0="detached",Xf=300,ds=301,Gs=302,ol=303,al=304,Li=1e3,$n=1001,yo=1002,Pt=1003,ko=1004;var ll=1005;var nn=1006,lh=1007;var Bi=1008;var Fn=1009,qf=1010,Yf=1011,Bo=1012,ch=1013,pi=1014,pn=1015,mi=1016,hh=1017,uh=1018,Lr=1020,Kf=35902,Zf=35899,Jf=1021,jf=1022,On=1023,Ni=1026,zi=1027,fh=1028,dh=1029,Hs=1030,ph=1031;var mh=1033,cl=33776,hl=33777,ul=33778,fl=33779,gh=35840,xh=35841,vh=35842,yh=35843,_h=36196,bh=37492,Mh=37496,Sh=37488,wh=37489,dl=37490,Th=37491,Ah=37808,Eh=37809,Rh=37810,Ch=37811,Ih=37812,Ph=37813,Lh=37814,Nh=37815,Dh=37816,Uh=37817,Fh=37818,Oh=37819,kh=37820,Bh=37821,zh=36492,Gh=36494,Hh=36495,Vh=36283,Wh=36284,pl=36285,Xh=36286,qh=2200,k0=2201,B0=2202,gr=2300,xr=2301,Dc=2302,wf=2303,pr=2400,mr=2401,Ua=2402,Yh=2500,z0=2501,$f=0,ml=1,zo=2,G0=3200;var gl=0,H0=1,ps="",Wt="srgb",In="srgb-linear",Fa="linear",Mt="srgb";var Uc=7680;var V0=519,W0=512,X0=513,q0=514,Qf=515,Y0=516,K0=517,ed=518,td=519,nd=35044,Nr=35048;var id="300 es",Qn=2e3,_o=2001;function ev(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tv.Float16Array=Float16Array);function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z0(){let i=bo("canvas");return i.style.display="block",i}var bm={},Mo=null;function Oa(...i){let e="THREE."+i.shift();Mo?Mo("log",e,...i):console.log(e,...i)}function J0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=J0(i);let e="THREE."+i.shift();if(Mo)Mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=J0(i);let e="THREE."+i.shift();if(Mo)Mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in bm||(bm[e]=!0,Ne(...i))}function j0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $0={[Fc]:Fc,[kc]:Gc,[Bc]:Bc,[vo]:zc,[Oc]:Oc,[Gc]:kc,[Hc]:Hc,[zc]:vo},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mm=1234567,Na=Math.PI/180,vr=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function iv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sv(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function rv(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function ov(i,e=1){return e-Math.abs(sd(i,e*2)-e)}function av(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hv(i,e){return i+Math.random()*(e-i)}function uv(i){return i*(.5-Math.random())}function fv(i){i!==void 0&&(Mm=i);let e=Mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dv(i){return i*Na}function pv(i){return i*vr}function mv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $t={DEG2RAD:Na,RAD2DEG:vr,generateUUID:Gi,clamp:nt,euclideanModulo:sd,mapLinear:iv,inverseLerp:sv,lerp:Da,damp:rv,pingpong:ov,smoothstep:av,smootherstep:lv,randInt:cv,randFloat:hv,randFloatSpread:uv,seededRandom:fv,degToRad:dv,radToDeg:pv,isPowerOfTwo:mv,ceilPowerOfTwo:gv,floorPowerOfTwo:xl,setQuaternionFromProperEuler:xv,normalize:od,denormalize:rd},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(h!==g||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+g*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+g*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qu=new F,Sm=new St,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],g=s[0],m=s[3],x=s[6],y=s[1],S=s[4],b=s[7],w=s[2],_=s[5],v=s[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*S+l*_,r[6]=o*x+a*b+l*v,r[1]=c*g+u*y+h*w,r[4]=c*m+u*S+h*_,r[7]=c*x+u*b+h*v,r[2]=f*g+d*y+p*w,r[5]=f*m+d*S+p*_,r[8]=f*x+d*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*c-u*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new Ze,wm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vv(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var st=vv();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=bo("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yv=0,So=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ku(s[o].image)):r.push(Ku(s[o]))}else r=Ku(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ku(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var _v=0,Zu=new F,sn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=nn,o=Bi,a=On,l=Fn,c=i.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Gi(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Xf;sn.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(d+1)/2,w=(x+1)/2,_=(u+f)/4,v=(h+g)/4,M=(p+m)/4;return S>b&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=v/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new So(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ka=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,g,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),o=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,g=c*h;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,g=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bv,e,Mv)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Cs.crossVectors(n,Bn),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Cs.crossVectors(n,Bn)),Cs.normalize(),tc.crossVectors(Bn,Cs),s[0]=Cs.x,s[4]=tc.x,s[8]=Bn.x,s[1]=Cs.y,s[5]=tc.y,s[9]=Bn.y,s[2]=Cs.z,s[6]=tc.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],y=n[3],S=n[7],b=n[11],w=n[15],_=s[0],v=s[4],M=s[8],R=s[12],C=s[1],E=s[5],T=s[9],P=s[13],N=s[2],D=s[6],k=s[10],U=s[14],V=s[3],W=s[7],K=s[11],te=s[15];return r[0]=o*_+a*C+l*N+c*V,r[4]=o*v+a*E+l*D+c*W,r[8]=o*M+a*T+l*k+c*K,r[12]=o*R+a*P+l*U+c*te,r[1]=u*_+h*C+f*N+d*V,r[5]=u*v+h*E+f*D+d*W,r[9]=u*M+h*T+f*k+d*K,r[13]=u*R+h*P+f*U+d*te,r[2]=p*_+g*C+m*N+x*V,r[6]=p*v+g*E+m*D+x*W,r[10]=p*M+g*T+m*k+x*K,r[14]=p*R+g*P+m*U+x*te,r[3]=y*_+S*C+b*N+w*V,r[7]=y*v+S*E+b*D+w*W,r[11]=y*M+S*T+b*k+w*K,r[15]=y*R+S*P+b*U+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15],y=l*d-c*f,S=a*d-c*h,b=a*f-l*h,w=o*d-c*u,_=o*f-l*u,v=o*h-a*u;return t*(g*y-m*S+x*b)-n*(p*y-m*w+x*_)+s*(p*S-g*w+x*v)-r*(p*b-g*_+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],y=t*a-n*o,S=t*l-s*o,b=t*c-r*o,w=n*l-s*a,_=n*c-r*a,v=s*c-r*l,M=u*g-h*p,R=u*m-f*p,C=u*x-d*p,E=h*m-f*g,T=h*x-d*g,P=f*x-d*m,N=y*P-S*T+b*E+w*C-_*R+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return e[0]=(a*P-l*T+c*E)*D,e[1]=(s*T-n*P-r*E)*D,e[2]=(g*v-m*_+x*w)*D,e[3]=(f*_-h*v-d*w)*D,e[4]=(l*C-o*P-c*R)*D,e[5]=(t*P-s*C+r*R)*D,e[6]=(m*b-p*v-x*S)*D,e[7]=(u*v-f*b+d*S)*D,e[8]=(o*T-a*C+c*M)*D,e[9]=(n*C-t*T-r*M)*D,e[10]=(p*_-g*b+x*y)*D,e[11]=(h*b-u*_-d*y)*D,e[12]=(a*R-o*E-l*M)*D,e[13]=(t*E-n*R+s*M)*D,e[14]=(g*S-p*w-m*y)*D,e[15]=(u*w-h*S+f*y)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,g=o*u,m=o*h,x=a*h,y=l*c,S=l*u,b=l*h,w=n.x,_=n.y,v=n.z;return s[0]=(1-(g+x))*w,s[1]=(d+b)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-b)*_,s[5]=(1-(f+x))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+S)*v,s[9]=(m-y)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,u=1/a,h=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Qn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_o)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Qn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===_o)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qr=new F,li=new Xe,bv=new F(0,0,0),Mv=new F(1,1,1),Cs=new F,tc=new F,Bn=new F,Am=new Xe,Em=new St,ss=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Am,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Em.setFromEuler(this),this.setFromQuaternion(Em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sv=0,Rm=new F,eo=new St,ji=new Xe,nc=new F,_a=new F,wv=new F,Tv=new St,Cm=new F(1,0,0),Im=new F(0,1,0),Pm=new F(0,0,1),Lm={type:"added"},Av={type:"removed"},to={type:"childadded",child:null},Ju={type:"childremoved",child:null},ju=!0,$u=!0,pt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ss,n=new St,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=ju,this.matrixWorldAutoUpdate=$u,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Cm,e)}rotateY(e){return this.rotateOnAxis(Im,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,t){return Rm.copy(e).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cm,e)}translateY(e){return this.translateOnAxis(Im,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(_a,nc,this.up):ji.lookAt(nc,_a,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(ji),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lm),to.child=e,this.dispatchEvent(to),to.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Av),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lm),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u=e}};pt.DEFAULT_UP=new F(0,1,0);var Mn=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ev={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=sd(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qu(o,r,e+1/3),this.g=Qu(o,r,e),this.b=Qu(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return st.workingToColorSpace(bn.copy(this),e),Math.round(nt(bn.r*255,0,255))*65536+Math.round(nt(bn.g*255,0,255))*256+Math.round(nt(bn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Wt){st.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(cr),ci.s===0&&(ci.h=cr.h),cr.s===0&&(cr.h=ci.h);let n=Da(ci.h,cr.h,t),s=Da(ci.s,cr.s,t),r=Da(ci.l,cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Te;Te.NAMES=Q0;var za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yr=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new F,$i=new F,ef=new F,Qi=new F,no=new F,io=new F,Nm=new F,tf=new F,nf=new F,sf=new F,rf=new dt,of=new dt,af=new dt,To=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),$i.subVectors(n,t),ef.subVectors(e,t);let o=hi.dot(hi),a=hi.dot($i),l=hi.dot(ef),c=$i.dot($i),u=$i.dot(ef),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return rf.setScalar(0),of.setScalar(0),af.setScalar(0),rf.fromBufferAttribute(e,t),of.fromBufferAttribute(e,n),af.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rf,r.x),o.addScaledVector(of,r.y),o.addScaledVector(af,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),$i.subVectors(e,t),hi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),hi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,n),io.subVectors(r,n),tf.subVectors(e,n);let l=no.dot(tf),c=io.dot(tf);if(l<=0&&c<=0)return t.copy(n);nf.subVectors(e,s);let u=no.dot(nf),h=io.dot(nf);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(no,o);sf.subVectors(e,r);let d=no.dot(sf),p=io.dot(sf);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(io,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Nm.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Nm,a);let x=1/(m+g+f);return o=g*x,a=f*x,t.copy(n).addScaledVector(no,o).addScaledVector(io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),sc.subVectors(this.max,ba),so.subVectors(e.a,ba),ro.subVectors(e.b,ba),oo.subVectors(e.c,ba),!lf(Rv,so,ro,oo,sc)))return!1;Is.subVectors(ro,so),Ps.subVectors(oo,ro),hr.subVectors(so,oo);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-hr.z,hr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,hr.z,0,-hr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-hr.y,hr.x,0];return lf(t,so,ro,oo,sc)?(rc.crossVectors(Is,Ps),t=[rc.x,rc.y,rc.z],lf(t,so,ro,oo,sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new F,new F,new F,new F,new F,new F,new F,new F],ui=new F,ic=new Vn,so=new F,ro=new F,oo=new F,Is=new F,Ps=new F,hr=new F,ba=new F,sc=new F,rc=new F,ur=new F,Rv=[1,0,0,0,1,0,0,0,1];function lf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),u=n.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jt=new F,oc=new De,Cv=0,Nt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var Ao=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Eo=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Iv=new Vn,Ma=new F,cf=new F,Sn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Iv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(cf)),this.expandByPoint(Ma.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pv=0,jn=new Xe,hf=new pt,ao=new F,zn=new Vn,Sa=new Vn,Ci=new F,ac=new F,lc=new F,wt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ev(e)?Eo:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,zn.min),lc.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(zn.min,Sa.min),lc.addVectors(zn.max,Sa.max),zn.expandByPoint(ac),zn.expandByPoint(lc)):(zn.expandByPoint(Sa.min),zn.expandByPoint(Sa.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ci.fromBufferAttribute(a,c),l&&(ao.fromBufferAttribute(e,c),Ci.add(ao)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let u=new F,h=new F,f=new F,d=new De,p=new De,g=new De,m=new F,x=new F;function y(R,C,E){c[R]=c[C]=c[E]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,E),h.sub(u),f.sub(u),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(T),x.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[R].add(m),a[C].add(m),a[E].add(m),l[R].add(x),l[C].add(x),l[E].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,C=S.length;R<C;++R){let E=S[R],T=E.start,P=E.count;for(let N=T,D=Math.min(e.count,T+P);N<D;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new F,w=new F,_=new F,v=new F;function M(R){_.fromBufferAttribute(s,R),v.copy(_);let C=a[R];b.copy(C),b.sub(_.multiplyScalar(_.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,C);let T=w.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,T)}for(let R=0,C=n.count;R<C;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let x=0;x<u;x++)f[p++]=c[d++]}return new Nt(f,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new F,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.data.array)}},uf=new F,Lv=new F,Nv=new Ze,Gn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uf.subVectors(n,t).cross(Lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nv.getNormalMatrix(e),s=this.coplanarPoint(uf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dv=0,wn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=Ff,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ro=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lo,wa=new F,co=new F,ho=new F,uo=new De,Ta=new De,eg=new Xe,cc=new F,Aa=new F,hc=new F,Um=new De,ff=new De,Fm=new De,Us=class extends pt{constructor(e=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new Ds(n,3,0,!1)),lo.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=lo,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-ho.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;uc(cc.set(-.5,-.5,0),ho,o,co,s,r),uc(Aa.set(.5,-.5,0),ho,o,co,s,r),uc(hc.set(.5,.5,0),ho,o,co,s,r),Um.set(0,0),ff.set(1,0),Fm.set(1,1);let a=e.ray.intersectTriangle(cc,Aa,hc,!1,wa);if(a===null&&(uc(Aa.set(-.5,.5,0),ho,o,co,s,r),ff.set(0,1),a=e.ray.intersectTriangle(cc,hc,Aa,!1,wa),a===null))return;let l=e.ray.origin.distanceTo(wa);l<e.near||l>e.far||t.push({distance:l,point:wa.clone(),uv:To.getInterpolation(wa,cc,Aa,hc,Um,ff,Fm,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uc(i,e,t,n,s,r){uo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*uo.x-s*uo.y,Ta.y=s*uo.x+r*uo.y):Ta.copy(uo),i.copy(e),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(eg)}var ts=new F,df=new F,fc=new F,dc=new F,br=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){df.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(df);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=dc.dot(this.direction),l=-dc.dot(fc),c=dc.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(df).addScaledVector(fc,f),d}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,b=Math.abs(l),w=Math.abs(c),_=Math.abs(u),v,M,R,C,E,T,P,N,D,k,U,V;if(b>=w&&b>=_?(R=l,T=h,D=p,V=x,l>=0?(v=c,M=u,C=f,E=d,P=g,N=m,k=y,U=S):(v=u,M=c,C=d,E=f,P=m,N=g,k=S,U=y)):w>=_?(R=c,T=f,D=g,V=y,c>=0?(v=u,M=l,C=d,E=h,P=m,N=p,k=S,U=x):(v=l,M=u,C=h,E=d,P=p,N=m,k=x,U=S)):(R=u,T=d,D=m,V=S,u>=0?(v=l,M=c,C=h,E=f,P=p,N=g,k=x,U=y):(v=c,M=l,C=f,E=h,P=g,N=p,k=y,U=x)),R===0)return null;let W=v/R,K=M/R,te=1/R,pe=C-W*T,oe=E-K*T,Y=P-W*D,ae=N-K*D,G=k-W*V,ne=U-K*V,J=G*ae-ne*Y,de=pe*ne-oe*G,Ue=Y*oe-ae*pe;if(s){if(J<0||de<0||Ue<0)return null}else if((J<0||de<0||Ue<0)&&(J>0||de>0||Ue>0))return null;let _e=J+de+Ue;if(_e===0)return null;let Ve=te*(J*T+de*D+Ue*V);return(_e>0?Ve<0:Ve>0)?null:this.at(Ve/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Om=new Xe,fr=new br,pc=new Sn,km=new F,mc=new F,gc=new F,xc=new F,Bm=new F,zm=new F,Gm=new F,vc=new De,yc=new De,_c=new De,pf=new dt,bc=new dt,Hm=new F,Mc=new F,xt=class extends pt{constructor(e=new wt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){bc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(pf.fromBufferAttribute(o[c],t),a?bc.addScaledVector(pf,h):bc.addScaledVector(pf.sub(n),h))}n.add(bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(pc.containsPoint(fr.origin)===!1&&(fr.intersectSphere(pc,km)===null||fr.origin.distanceToSquared(km)>(e.far-e.near)**2))&&(Om.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Om),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=S;b<w;b+=3){let _=a.getX(b),v=a.getX(b+1),M=a.getX(b+2);s=Sc(this,x,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Sc(this,o,e,n,c,u,h,y,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=S;b<w;b+=3){let _=b,v=b+1,M=b+2;s=Sc(this,x,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=m,S=m+1,b=m+2;s=Sc(this,o,e,n,c,u,h,y,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Uv(i,e,t,n,s,r,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mc);return c<t.near||c>t.far?null:{distance:c,point:Mc.clone(),object:i}}function Sc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,mc),i.getVertexAttribute("position",l,gc),i.getVertexAttribute("position",c,xc);let u=Uv(i,e,t,n,mc,gc,xc,Hm);if(u){let h=new F;To.getBarycoord(Hm,mc,gc,xc,h),s&&(i.getVertexAttribute("uv",a,vc),i.getVertexAttribute("uv",l,yc),i.getVertexAttribute("uv",c,_c),u.uv=new De().addScaledVector(vc,h.x).addScaledVector(yc,h.y).addScaledVector(_c,h.z)),r&&(i.getVertexAttribute("uv1",a,vc),i.getVertexAttribute("uv1",l,yc),i.getVertexAttribute("uv1",c,_c),u.uv1=new De().addScaledVector(vc,h.x).addScaledVector(yc,h.y).addScaledVector(_c,h.z)),o&&(i.getVertexAttribute("normal",a,Bm),i.getVertexAttribute("normal",l,zm),i.getVertexAttribute("normal",c,Gm),u.normal=new F().addScaledVector(Bm,h.x).addScaledVector(zm,h.y).addScaledVector(Gm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};To.getNormal(mc,gc,xc,f.normal),u.face=f,u.barycoord=h}return u}var Ea=new dt,Vm=new dt,Wm=new dt,Xm=new dt,Ra=new dt,wc=new F,mf=new Sn,qm=new Xe,gf=new br,Ga=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sf,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mf.copy(this.boundingSphere),mf.applyMatrix4(s),e.ray.intersectsSphere(mf)!==!1&&(qm.copy(s).invert(),gf.copy(e.ray).applyMatrix4(qm),!(this.boundingBox!==null&&gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ra.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ra),n.x=Ra.x,n.y=Ra.y,n.z=Ra.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===O0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vm.fromBufferAttribute(s.attributes.skinIndex,e),Wm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ea.copy(t),t.set(0,0,0,0)):(Ea.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ea.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wm.getComponent(r);if(o!==0){let a=Vm.getComponent(r);Xm.copy(Ea).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Xm,o)}}return t.isVector4&&(t.w=Ea.w),t.applyMatrix4(this.bindMatrixInverse)}},Co=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Pt,u=Pt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ym=new Xe,Fv=new Xe,Ha=class i{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fv;Ym.multiplyMatrices(a,t[r]),Ym.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fs(t,e,e,On,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ne("Skeleton: No bone found with UUID:",r),o=new Co),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Wn=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new Xe,Km=new Xe,Tc=[],Zm=new Vn,Ov=new Xe,Ca=new xt,Ia=new Sn,Pn=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ov)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),Zm.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(Zm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),Ia.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),Km.multiplyMatrices(n,fo),Ca.matrixWorld=Km,Ca.raycast(e,Tc);for(let o=0,a=Tc.length;o<a;o++){let l=Tc[o];l.instanceId=r,l.object=this,t.push(l)}Tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,fh,pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new Sn,kv=new De(.5,.5),Ac=new F,ti=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],y=r[12],S=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,x-p,w-y).normalize(),s[1].setComponents(c+o,d+u,x+p,w+y).normalize(),s[2].setComponents(c+a,d+h,x+g,w+S).normalize(),s[3].setComponents(c-a,d-h,x-g,w-S).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,x-m,w-b).normalize();else if(s[4].setComponents(c-l,d-f,x-m,w-b).normalize(),t===Qn)s[5].setComponents(c+l,d+f,x+m,w+b).normalize();else if(t===_o)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=kv.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ac.x=s.normal.x>0?e.max.x:e.min.x,Ac.y=s.normal.y>0?e.max.y:e.min.y,Ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jm=new Xe,qc=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ti),n[s].setFromProjectionMatrix(Jm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Io=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yc=new F,Kc=new F,jm=new Xe,Pa=new br,Ec=new Sn,xf=new F,$m=new F,Mr=class extends pt{constructor(e=new wt,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yc.fromBufferAttribute(t,s-1),Kc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yc.distanceTo(Kc);e.setAttribute("lineDistance",new lt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(s),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;jm.copy(s).invert(),Pa.copy(e.ray).applyMatrix4(jm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=u.getX(g),y=u.getX(g+1),S=Rc(this,e,Pa,l,x,y,g);S&&t.push(S)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(d),x=Rc(this,e,Pa,l,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=Rc(this,e,Pa,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Rc(this,e,Pa,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Yc.fromBufferAttribute(a,s),Kc.fromBufferAttribute(a,r),t.distanceSqToSegment(Yc,Kc,xf,$m)>n)return;xf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xf);if(!(c<e.near||c>e.far))return{distance:c,point:$m.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qm=new F,e0=new F,Va=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qm.fromBufferAttribute(t,s),e0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qm.distanceTo(e0);e.setAttribute("lineDistance",new lt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Po=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},t0=new Xe,Tf=new br,Cc=new Sn,Ic=new F,Xa=class extends pt{constructor(e=new wt,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;t0.copy(s).invert(),Tf.copy(e.ray).applyMatrix4(t0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let m=c.getX(p);Ic.fromBufferAttribute(h,m),n0(Ic,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,g=d;p<g;p++)Ic.fromBufferAttribute(h,p),n0(Ic,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function n0(i,e,t,n,s,r,o){let a=Tf.distanceSqToPoint(i);if(a<t){let l=new F;Tf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qa=class extends sn{constructor(e=[],t=ds,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends sn{constructor(e,t,n=pi,s,r,o,a=Pt,l=Pt,c,u=Ni,h=1){if(u!==Ni&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ka=class extends rs{constructor(e,t=pi,n=ds,s,r,o=Pt,a=Pt,l,c=Ni){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Os=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function p(g,m,x,y,S,b,w,_,v,M,R){let C=b/v,E=w/M,T=b/2,P=w/2,N=_/2,D=v+1,k=M+1,U=0,V=0,W=new F;for(let K=0;K<k;K++){let te=K*E-P;for(let pe=0;pe<D;pe++){let oe=pe*C-T;W[g]=oe*y,W[m]=te*S,W[x]=N,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[x]=_>0?1:-1,u.push(W.x,W.y,W.z),h.push(pe/v),h.push(1-K/M),U+=1}}for(let K=0;K<M;K++)for(let te=0;te<v;te++){let pe=f+te+D*K,oe=f+te+D*(K+1),Y=f+(te+1)+D*(K+1),ae=f+(te+1)+D*K;l.push(pe,oe,ae),l.push(oe,Y,ae),V+=6}a.addGroup(d,V,R),d+=V,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Di=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,g=[],m=n/2,x=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function y(){let b=new F,w=new F,_=0,v=(t-e)/n;for(let M=0;M<=r;M++){let R=[],C=M/r,E=C*(t-e)+e;for(let T=0;T<=s;T++){let P=T/s,N=P*l+a,D=Math.sin(N),k=Math.cos(N);w.x=E*D,w.y=-C*n+m,w.z=E*k,h.push(w.x,w.y,w.z),b.set(D,v,k).normalize(),f.push(b.x,b.y,b.z),d.push(P,1-C),R.push(p++)}g.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let C=g[R][M],E=g[R+1][M],T=g[R+1][M+1],P=g[R][M+1];(e>0||R!==0)&&(u.push(C,E,P),_+=3),(t>0||R!==r-1)&&(u.push(E,T,P),_+=3)}c.addGroup(x,_,0),x+=_}function S(b){let w=p,_=new De,v=new F,M=0,R=b===!0?e:t,C=b===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let E=p;for(let T=0;T<=s;T++){let N=T/s*l+a,D=Math.cos(N),k=Math.sin(N);v.x=R*k,v.y=m*C,v.z=R*D,h.push(v.x,v.y,v.z),f.push(0,C,0),_.x=D*.5+.5,_.y=k*.5*C+.5,d.push(_.x,_.y),p++}for(let T=0;T<s;T++){let P=w+T,N=E+T;b===!0?u.push(N,N+1,P):u.push(N+1,N,P),M+=3}c.addGroup(x,M,b===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends Di{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ja=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new F,b=new F,w=new F;for(let _=0;_<t.length;_+=3)d(t[_+0],S),d(t[_+1],b),d(t[_+2],w),l(S,b,w,y)}function l(y,S,b,w){let _=w+1,v=[];for(let M=0;M<=_;M++){v[M]=[];let R=y.clone().lerp(b,M/_),C=S.clone().lerp(b,M/_),E=_-M;for(let T=0;T<=E;T++)T===0&&M===_?v[M][T]=R:v[M][T]=R.clone().lerp(C,T/E)}for(let M=0;M<_;M++)for(let R=0;R<2*(_-M)-1;R++){let C=Math.floor(R/2);R%2===0?(f(v[M][C+1]),f(v[M+1][C]),f(v[M][C])):(f(v[M][C+1]),f(v[M+1][C+1]),f(v[M+1][C]))}}function c(y){let S=new F;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(y),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function u(){let y=new F;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let b=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(b,1-w)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],b=o[y+2],w=o[y+4],_=Math.max(S,b,w),v=Math.min(S,b,w);_>.9&&v<.1&&(S<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let b=y*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function p(){let y=new F,S=new F,b=new F,w=new F,_=new De,v=new De,M=new De;for(let R=0,C=0;R<r.length;R+=9,C+=6){y.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),_.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(y).add(S).add(b).divideScalar(3);let E=m(w);g(_,C+0,y,E),g(v,C+2,S,E),g(M,C+4,b,E)}}function g(y,S,b,w){w<0&&y.x===1&&(o[S]=y.x-1),b.x===0&&b.z===0&&(o[S]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Zc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Xe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ad(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var i0=new F,s0=new F,vf=new ad,yf=new ad,_f=new ad,$a=class extends Zc{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(s0.subVectors(s[0],s[1]).add(s[0]),c=s0);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(i0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=i0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),vf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,g,m),yf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,g,m),_f.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),yf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),_f.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(vf.calc(l),yf.calc(l),_f.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Lo=class i extends ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ks=class i extends ja{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zt=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],g=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let S=0;S<c;S++){let b=S*h-r;p.push(b,-y,0),g.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let S=y+c*x,b=y+c*(x+1),w=y+1+c*(x+1),_=y+1+c*x;d.push(S,b,_),d.push(b,w,_)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sr=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new F,p=new De;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=h*Math.cos(x),d.y=h*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let g=0;g<s;g++){let m=g*(n+1);for(let x=0;x<n;x++){let y=x+m,S=y,b=y+n+1,w=y+n+2,_=y+1;a.push(S,b,_),a.push(b,w,_)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var No=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,b=o+S*a,w=e*Math.cos(b),_=Math.sqrt(e*e-w*w),v=0;x===0&&o===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,C=s+R*r;h.x=-_*Math.cos(C),h.y=w,h.z=_*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(R+v,1-S),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let S=u[x][y+1],b=u[x][y],w=u[x+1][y],_=u[x+1][y+1];(x!==0||o>0)&&d.push(S,b,_),(x!==n-1||l<Math.PI)&&d.push(b,w,_)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(r0(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(r0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let s in n)e[s]=n[s]}return e}function r0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var tg={clone:Dr,merge:Tn},zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zv,this.fragmentShader=Gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wr=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends wr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tr=class extends wn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jc=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function o0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Vv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pr,endingEnd:pr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mr:r=e,a=2*t-n;break;case Ua:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mr:o=e,l=2*n-t;break;case Ua:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*g+.5*p,b=d*m-d*g;for(let w=0;w!==a;++w)r[w]=x*o[u+w]+y*o[c+w]+S*o[l+w]+b*o[h+w];return r}},Qa=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},eh=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=d*f+p*2,y=h[x],S=h[x+1],b=e*f+p*2,w=u[b],_=u[b+1],v=Xv(n,t,y,w,s);r[p]=ng(v,g,S,_,m)}return r}};function ng(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ng(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),La(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break;case wf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return Dc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;La(this.settings)&&(a0(this.settings.inTangents,e),a0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;La(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&nv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[f+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function a0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function l0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=xr;var os=class extends Un{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=gr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var as=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};as.prototype.ValueTypeName="number";var nh=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)St.slerpFlat(r,0,o,c-a,o,c,l);return r}},ls=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Un{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=gr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Bs.prototype.ValueTypeName="vector";var hs=class{constructor(e="",t=-1,n=[],s=Yh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Yv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Hv(l);l=o0(l,1,u),c=o0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new as(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function qv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return el;case"quaternion":return ls;case"bool":case"boolean":return os;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qv(i.type);if(i.times===void 0){let n=[],s=[];Vv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),La(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(c0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!c0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function c0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ih=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new ih,Fi=class{constructor(e){this.manager=e!==void 0?e:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},Af=class extends Error{constructor(e,t){super(e),this.response=t}},Do=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ns[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,m=new ReadableStream({start(x){y();function y(){h.read().then(({done:S,value:b})=>{if(S)x.close();else{g+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let _=0,v=u.length;_<v;_++){let M=u[_];M.onProgress&&M.onProgress(w)}x.enqueue(b),y()}},S=>{x.error(S)})}}});return new Response(m)}else throw new Af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Pi.add(`file:${e}`,c);let u=ns[e];delete ns[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var po=new WeakMap,sh=class extends Fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=po.get(o);h===void 0&&(h=[],po.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=bo("img");function l(){u(),t&&t(this);let h=po.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}po.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Pi.remove(`image:${e}`);let f=po.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}po.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ar=class extends Fi{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new sh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rr=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bf=new Xe,h0=new F,u0=new F,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h0.setFromMatrixPosition(e.matrixWorld),t.position.copy(h0),u0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_o||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=new F,Lc=new St,Ii=new F,tl=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Lc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Lc,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pc,Lc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Lc,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new F,f0=new De,d0=new De,tn=class extends tl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,f0,d0),t.subVectors(d0,f0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ef=class extends Uo{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nl=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rf=class extends Uo{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends tl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends Uo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},di=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Mf=new WeakMap,sl=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Mf.has(o)===!0?(s&&s(Mf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Mf.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mo=-90,go=1,Fo=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new tn(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new tn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new tn(mo,go,e,t);a.layers=this.layers,this.add(a);let l=new tn(mo,go,e,t);l.layers=this.layers,this.add(l);let c=new tn(mo,go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){St.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;St.multiplyQuaternionsFlat(e,o,e,t,e,n),St.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},cd="\\[\\]\\.:\\/",Kv=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",Zv="[^"+cd.replace("\\.","")+"]",Jv=/((?:WC+[\/:])*)/.source.replace("WC",hd),jv=/(WCOD+)?/.source.replace("WCOD",Zv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),Qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),ey=new RegExp("^"+Jv+jv+$v+Qv+"$"),ty=["material","materials","bones","map"],Nc=["__proto__","constructor","prototype"],If=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kv,"")}static parseTrackName(e){let t=ey.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ty.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nc.includes(n)||Nc.includes(t.objectIndex)||Nc.includes(s)||Nc.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=If;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:pr,endingEnd:pr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=k0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case z0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Yh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===B0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===qh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=mr,s.endingEnd=mr):(e?s.endingStart=this.zeroSlopeAtStart?mr:pr:s.endingStart=Ua,t?s.endingEnd=this.zeroSlopeAtEnd?mr:pr:s.endingEnd=Ua),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},ny=new Float32Array(1),rl=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u.get(d);if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;p=new oh(At.create(n,d,g),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;h.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Qa(new Float32Array(2),new Float32Array(2),1,ny),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?hs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Yh),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new ah(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?hs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Pf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ud(i,e,t,n){let s=iy(n);switch(t){case Jf:return i*e;case fh:return i*e/s.components*s.byteLength;case dh:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case jf:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:case yh:return Math.max(i,16)*Math.max(e,8)/4;case gh:case vh:return Math.max(i,8)*Math.max(e,8)/2;case _h:case bh:case Sh:case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mh:case dl:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zh:case Gh:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pl:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iy(i){switch(i){case Fn:case qf:return{byteLength:1,components:1};case Bo:case Yf:case mi:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case pi:case ch:case pn:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ry(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let g=f[d],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ay=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,py=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,my=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_y=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Iy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ky=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,By=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,i_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );

		irradiance *= sheenEnergyComp;

	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,s_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,m_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif

				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,W_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,db=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_b=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ab=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Eb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ib=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN

		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;

	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Db=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ub=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ob=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:oy,alphahash_pars_fragment:ay,alphamap_fragment:ly,alphamap_pars_fragment:cy,alphatest_fragment:hy,alphatest_pars_fragment:uy,aomap_fragment:fy,aomap_pars_fragment:dy,batching_pars_vertex:py,batching_vertex:my,begin_vertex:gy,beginnormal_vertex:xy,bsdfs:vy,iridescence_fragment:yy,bumpmap_pars_fragment:_y,clipping_planes_fragment:by,clipping_planes_pars_fragment:My,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:wy,color_fragment:Ty,color_pars_fragment:Ay,color_pars_vertex:Ey,color_vertex:Ry,common:Cy,defaultnormal_vertex:Iy,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Ny,emissivemap_pars_fragment:Dy,colorspace_fragment:Uy,colorspace_pars_fragment:Fy,envmap_fragment:Oy,envmap_common_pars_fragment:ky,envmap_pars_fragment:By,envmap_pars_vertex:zy,envmap_physical_pars_fragment:jy,envmap_vertex:Gy,fog_vertex:Hy,fog_pars_vertex:Vy,fog_fragment:Wy,fog_pars_fragment:Xy,gradientmap_pars_fragment:qy,lightmap_pars_fragment:Yy,lights_lambert_fragment:Ky,lights_lambert_pars_fragment:Zy,lights_pars_begin:Jy,lights_toon_fragment:$y,lights_toon_pars_fragment:Qy,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:f_,map_pars_fragment:d_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:v_,morphcolor_vertex:y_,morphnormal_vertex:__,morphtarget_pars_vertex:b_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:E_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:N_,packing:D_,premultiplied_alpha_fragment:U_,project_vertex:F_,dithering_fragment:O_,dithering_pars_fragment:k_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:H_,shadowmap_vertex:V_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:K_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:j_,tonemapping_pars_fragment:$_,transmission_fragment:Q_,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:sb,background_vert:rb,background_frag:ob,backgroundCube_vert:ab,backgroundCube_frag:lb,cube_vert:cb,cube_frag:hb,depth_vert:ub,depth_frag:fb,distance_vert:db,distance_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:xb,linedashed_frag:vb,meshbasic_vert:yb,meshbasic_frag:_b,meshlambert_vert:bb,meshlambert_frag:Mb,meshmatcap_vert:Sb,meshmatcap_frag:wb,meshnormal_vert:Tb,meshnormal_frag:Ab,meshphong_vert:Eb,meshphong_frag:Rb,meshphysical_vert:Cb,meshphysical_frag:Ib,meshtoon_vert:Pb,meshtoon_frag:Lb,points_vert:Nb,points_frag:Db,shadow_vert:Ub,shadow_frag:Fb,sprite_vert:Ob,sprite_frag:kb},_l=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Os(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ir});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=nn),new Fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},jh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new xt(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ds||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $h(i,e,t){return new _l(i,{minFilter:Bi,generateMipmaps:e,type:mi,colorSpace:In,depthBuffer:t})}function Ho(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:rn,blending:Ir,depthTest:!1,depthWrite:!1})}function sg(i){return Ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rg(i){return Ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bb=256,og=256,zb=512,pd=class{constructor(e){this._cubeMapGenerator=new jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xl(6/r),16),Bb),a=Math.min(2*o,og),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$h(o,!1,!1),n.texture.minFilter=nn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gb());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ds||e.mapping===Gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(s),og),zb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$h(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gb(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Se={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vi={basic:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Tn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Tn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Te(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Tn([Se.points,Se.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Tn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Tn([Se.common,Se.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Tn([Se.sprite,Se.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Tn([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Tn([Se.lights,Se.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vi.physical={uniforms:Tn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Zh={r:0,b:0,g:0},Hb=new Xe,Ag=new Ze;Ag.set(-1,0,0,0,1,0,0,0,1);function Vb(i,e,t,n,s,r){let o=new Te(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function g(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let v=_.mapping;(v===ds||v===Gs||v===ol||v===al)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(w):_=e.get(_)}return _}function m(w){let _=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let M=w.backgroundBlurriness;if(v.texture!==_||v.version!==_.pmremVersion||v.blurriness!==M){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new pd(i)),v.renderTarget=p.fromTexture(_,M,v.renderTarget),v.texture!==_&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),_.addEventListener("dispose",v.onTextureDispose),v.texture=_),v.version=_.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function x(w){let _=!1,v=g(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,_){let v=g(_);v&&v.isCubeTexture?(c===void 0&&(c=new xt(new Os(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Dr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=st.getTransfer(v.colorSpace)!==Mt,(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new zt(2,2),new Xt({name:"BackgroundMaterial",uniforms:Dr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,_){w.getRGB(Zh,ld(i)),t.buffers.color.setClear(Zh.r,Zh.g,Zh.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),a=_,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:y,dispose:b}}function Wb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,T,P,N,D){let k=!1,U=h(E,N,P,T);r!==U&&(r=U,c(r.object)),k=d(E,N,P,D),k&&p(E,N,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(E,T,P,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,T,P,N){let D=N.wireframe===!0,k=n[T.id];k===void 0&&(k={},n[T.id]=k);let U=E.isInstancedMesh===!0?E.id:0,V=k[U];V===void 0&&(V={},k[U]=V);let W=V[P.id];W===void 0&&(W={},V[P.id]=W);let K=W[D];return K===void 0&&(K=f(l()),W[D]=K),K}function f(E){let T=[],P=[],N=[];for(let D=0;D<t;D++)T[D]=0,P[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:N,object:E,attributes:{},index:null}}function d(E,T,P,N){let D=r.attributes,k=T.attributes,U=0,V=P.getAttributes();for(let W in V)if(V[W].location>=0){let te=D[W],pe=k[W];if(pe===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),te===void 0||te.attribute!==pe||pe&&te.data!==pe.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function p(E,T,P,N){let D={},k=T.attributes,U=0,V=P.getAttributes();for(let W in V)if(V[W].location>=0){let te=k[W];te===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(te=E.instanceColor));let pe={};pe.attribute=te,te&&te.data&&(pe.data=te.data),D[W]=pe,U++}r.attributes=D,r.attributesNum=U,r.index=N}function g(){let E=r.newAttributes;for(let T=0,P=E.length;T<P;T++)E[T]=0}function m(E){x(E,0)}function x(E,T){let P=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;P[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),D[E]!==T&&(i.vertexAttribDivisor(E,T),D[E]=T)}function y(){let E=r.newAttributes,T=r.enabledAttributes;for(let P=0,N=T.length;P<N;P++)T[P]!==E[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function S(E,T,P,N,D,k,U){U===!0?i.vertexAttribIPointer(E,T,P,D,k):i.vertexAttribPointer(E,T,P,N,D,k)}function b(E,T,P,N){g();let D=N.attributes,k=P.getAttributes(),U=T.defaultAttributeValues;for(let V in k){let W=k[V];if(W.location>=0){let K=D[V];if(K===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){let te=K.normalized,pe=K.itemSize,oe=e.get(K);if(oe===void 0)continue;let Y=oe.buffer,ae=oe.type,G=oe.bytesPerElement,ne=ae===i.INT||ae===i.UNSIGNED_INT||K.gpuType===ch;if(K.isInterleavedBufferAttribute){let J=K.data,de=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ue=K.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)x(W.location+_e,J.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<W.locationSize;_e++)m(W.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _e=0;_e<W.locationSize;_e++)S(W.location+_e,pe/W.locationSize,ae,te,de*G,(Ue+pe/W.locationSize*_e)*G,ne)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)x(W.location+J,K.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<W.locationSize;J++)S(W.location+J,pe/W.locationSize,ae,te,pe*G,pe/W.locationSize*J*G,ne)}}else if(U!==void 0){let te=U[V];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}y()}function w(){R();for(let E in n){let T=n[E];for(let P in T){let N=T[P];for(let D in N){let k=N[D];for(let U in k)u(k[U].object),delete k[U];delete N[D]}}delete n[E]}}function _(E){if(n[E.id]===void 0)return;let T=n[E.id];for(let P in T){let N=T[P];for(let D in N){let k=N[D];for(let U in k)u(k[U].object),delete k[U];delete N[D]}}delete n[E.id]}function v(E){for(let T in n){let P=n[T];for(let N in P){let D=P[N];if(D[E.id]===void 0)continue;let k=D[E.id];for(let U in k)u(k[U].object),delete k[U];delete D[E.id]}}}function M(E){for(let T in n){let P=n[T],N=E.isInstancedMesh===!0?E.id:0,D=P[N];if(D!==void 0){for(let k in D){let U=D[k];for(let V in U)u(U[V].object),delete U[V];delete D[k]}delete P[N],Object.keys(P).length===0&&delete n[T]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Xb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Fn&&v!==pn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:_}}function Yb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,S=y*4,b=x.clippingState||null;l.value=b,b=u(p,f,S,d);for(let w=0;w!==S;++w)b[w]=t[w];x.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,b=d;S!==g;++S,b+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var ag=256,Kb=3,Zb=20,Eg=256,Rg=16,Jb=3,jb=new F,$b=new Te,Qh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor($b));let m=new Fo(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,xl(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Gs?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$h(e,!1,!1),n=Math.log2(e)-Kb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$h(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qb(),this._integrationMaterial=eM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Eg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qb(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eM(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tM(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ol||d===al)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new _l(p.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ol||d===al,g=d===ds||d===Gs;if(p||g){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Qh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Qh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===ol?f.mapping=ds:d===al&&(f.mapping=Gs),f}function l(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function iM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function sM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,S=m.count>=65535?Eo:Ao,b=new S(Math.ceil(y/3)*6,1),w=b.array;if(g!==null){let v=g.array;x=g.version;for(let M=0,R=0;M<y;M+=3){let C=v[M+0],E=v[M+1],T=v[M+2];w[R++]=C,w[R++]=E,w[R++]=E,w[R++]=T,w[R++]=T,w[R++]=C}}else{x=m.version;for(let v=0,M=0;v<y;v+=3){let R=v+0,C=v+1,E=v+2;w[M++]=R,w[M++]=C,w[M++]=C,w[M++]=E,w[M++]=E,w[M++]=R}}b.version=x;let _=r.get(p);_&&e.remove(_),r.set(p,b)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function rM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function oM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function aM(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let b=a.attributes.position.count*S,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*w*4*h),v=new ka(_,b,w,h);v.type=pn,v.needsUpdate=!0;let M=S*4;for(let C=0;C<h;C++){let E=m[C],T=x[C],P=y[C],N=b*w*4*C;for(let D=0;D<E.count;D++){let k=D*M;d===!0&&(s.fromBufferAttribute(E,D),_[N+k+0]=s.x,_[N+k+1]=s.y,_[N+k+2]=s.z,_[N+k+3]=0),p===!0&&(s.fromBufferAttribute(T,D),_[N+k+4]=s.x,_[N+k+5]=s.y,_[N+k+6]=s.z,_[N+k+7]=0),g===!0&&(s.fromBufferAttribute(P,D),_[N+k+8]=s.x,_[N+k+9]=s.y,_[N+k+10]=s.z,_[N+k+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new De(b,w)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var cM={[kf]:"LINEAR_TONE_MAPPING",[Bf]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[Gf]:"ACES_FILMIC_TONE_MAPPING",[Vf]:"AGX_TONE_MAPPING",[Wf]:"NEUTRAL_TONE_MAPPING",[Hf]:"CUSTOM_TONE_MAPPING"};function hM(i,e,t,n,s,r){let o=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new wt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let h=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xt(u,h),d=new us(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,S=[],b=!1,w=performance.now();this.setSize=function(_,v){o.setSize(_,v),a!==null&&a.setSize(_,v),l!==null&&l.setSize(_,v);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(_,v)}},this.setEffects=function(_){S=_,b=S.length>0&&S[0].isRenderPass===!0;let v=o.width,M=o.height;S.length>0&&a===null&&(a=new Hn(v,M,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(v,M,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new rs(v,M),r===!0&&(c.format=zi,c.type=Lr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<S.length;C++){let E=S[C];E.setSize&&E.setSize(v,M),R&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,v){if(m||_.toneMapping===ki&&S.length===0)return!1;if(y=v,v!==null){let M=v.width,R=v.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return b===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=ki,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=x,m=!0;let v=performance.now(),M=(v-w)/1e3;w=v;let R=o,C=a;for(let E=0;E<S.length;E++){let T=S[E];T.enabled!==!1&&(T.render(_,C,R,M),T.needsSwap!==!1&&(R=C,C=C===a?l:a))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,h.defines={},st.getTransfer(p)===Mt&&(h.defines.SRGB_TRANSFER="");let E=cM[g];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(y),_.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Cg=new sn,Ig=new rs(1,1),Pg=new Ka(1),Lg=new ka,Ng=new Xc,Dg=new qa,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);function Vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lg[s];if(r===void 0&&(r=new Float32Array(s),lg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tu(i,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;fg.set(n),i.uniformMatrix2fv(this.addr,!1,fg),an(t,n)}}function gM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ug.set(n),i.uniformMatrix3fv(this.addr,!1,ug),an(t,n)}}function xM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;hg.set(n),i.uniformMatrix4fv(this.addr,!1,hg),an(t,n)}}function vM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function MM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function nu(i){return i.version===0&&(i.compareFunction=td,i.needsUpdate=!0),i}function AM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nu(Ig):r=Cg,t.setTexture2D(e||r,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ng,s)}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nu(Pg):r=Dg,t.setTextureCube(e||r,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lg,s)}function IM(i){switch(i){case 5126:return uM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return xM;case 5124:case 35670:return vM;case 35667:case 35671:return yM;case 35668:case 35672:return _M;case 35669:case 35673:return bM;case 5125:return MM;case 36294:return SM;case 36295:return wM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}function PM(i,e){i.uniform1fv(this.addr,e)}function LM(i,e){let t=Vo(e,this.size,2);i.uniform2fv(this.addr,t)}function NM(i,e){let t=Vo(e,this.size,3);i.uniform3fv(this.addr,t)}function DM(i,e){let t=Vo(e,this.size,4);i.uniform4fv(this.addr,t)}function UM(i,e){let t=Vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function FM(i,e){let t=Vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function OM(i,e){let t=Vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kM(i,e){i.uniform1iv(this.addr,e)}function BM(i,e){i.uniform2iv(this.addr,e)}function zM(i,e){i.uniform3iv(this.addr,e)}function GM(i,e){i.uniform4iv(this.addr,e)}function HM(i,e){i.uniform1uiv(this.addr,e)}function VM(i,e){i.uniform2uiv(this.addr,e)}function WM(i,e){i.uniform3uiv(this.addr,e)}function XM(i,e){i.uniform4uiv(this.addr,e)}function qM(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nu(Ig):o=Cg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function YM(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ng,r[o])}function KM(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nu(Pg):o=Dg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ZM(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lg,r[o])}function JM(i){switch(i){case 5126:return PM;case 35664:return LM;case 35665:return NM;case 35666:return DM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return kM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return GM;case 5125:return HM;case 36294:return VM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return ZM}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=IM(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JM(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function dg(i,e){i.seq.push(e),i.map[e.id]=e}function jM(i,e,t){let n=i.name,s=n.length;for(fd.lastIndex=0;;){let r=fd.exec(n),o=fd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dg(t,c===void 0?new md(a,i,e):new gd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new xd(a),dg(t,h)),t=h}}}var Go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);jM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $M=37297,QM=0;function eS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mg=new Ze;function tS(i){st._getMatrix(mg,st.workingColorSpace,i);let e=`mat3( ${mg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eS(i.getShaderSource(e),a)}else return r}function nS(i,e){let t=tS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iS={[kf]:"Linear",[Bf]:"Reinhard",[zf]:"Cineon",[Gf]:"ACESFilmic",[Vf]:"AgX",[Wf]:"Neutral",[Hf]:"Custom"};function sS(i,e){let t=iS[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jh=new F;function rS(){st.getLuminanceCoefficients(Jh);let i=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function aS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function yl(i){return i!==""}function xg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(cS,hS)}function hS(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var uS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(i){return i.replace(uS,fS)}function fS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _g(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var dS={[Cr]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function pS(i){return dS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mS={[Gs]:"ENVMAP_MODE_REFRACTION"};function gS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xS={[Of]:"ENVMAP_BLENDING_MULTIPLY",[U0]:"ENVMAP_BLENDING_MIX",[F0]:"ENVMAP_BLENDING_ADD"};function vS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xS[i.combine]||"ENVMAP_BLENDING_NONE"}function yS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=pS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gS(t),h=vS(t),f=oS(t),d=aS(r),p=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yl).join(`
`),m.length>0&&(m+=`
`)):(g=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),m=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?it.tonemapping_pars_fragment:"",t.toneMapping!==ki?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,nS("linearToOutputTexel",t.outputColorSpace),rS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),o=vd(o),o=xg(o,t),o=vg(o,t),a=vd(a),a=xg(a,t),a=vg(a,t),o=yg(o),a=yg(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,S=x+m+a,b=pg(s,s.VERTEX_SHADER,y),w=pg(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",T=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(w)||"",N=E.trim(),D=T.trim(),k=P.trim(),U=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{let W=gg(s,b,"vertex"),K=gg(s,w,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+W+`
`+K)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(D===""||k==="")&&(V=!1);V&&(C.diagnostics={runnable:U,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(b),s.deleteShader(w),v=new Go(s,p),M=lS(s,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,$M)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var _S=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _d(e),t.set(e,n)),n}},_d=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function bS(i){return i===Hs||i===dl||i===pl}function MS(i,e,t,n,s,r){let o=new Ba,a=new yd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,R,C,E,T){let P=C.fog,N=E.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||D,k),V=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=K!==void 0?K.length:0,pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let oe,Y,ae,G;if(V){let Me=Vi[V];oe=Me.vertexShader,Y=Me.fragmentShader}else{oe=v.vertexShader,Y=v.fragmentShader;let Me=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,Me,tt),ae=Me.id,G=tt.id}let ne=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),de=E.isInstancedMesh===!0,Ue=E.isBatchedMesh===!0,_e=!!v.map,Ve=!!v.matcap,$e=!!U,Fe=$e&&U.isPMREMTexture===!0,ut=!!v.aoMap,ct=!!v.lightMap,Ft=!!v.bumpMap&&v.wireframe===!1,ot=!!v.normalMap,qt=!!v.displacementMap,Et=!!v.emissiveMap,Rt=!!v.metalnessMap,ue=!!v.roughnessMap,je=v.anisotropy>0,z=v.clearcoat>0,bt=v.diffuseRoughness>0,ft=v.dispersion>0,Qe=v.retroreflectivity>0,he=v.iridescence>0,Tt=v.sheen>0,ze=v.transmission>0,Ae=je&&!!v.anisotropyMap,L=z&&!!v.clearcoatMap,A=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,ie=bt&&!!v.diffuseRoughnessMap,ee=he&&!!v.iridescenceMap,le=he&&!!v.iridescenceThicknessMap,ge=Tt&&!!v.sheenColorMap,$=Tt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,me=!!v.specularColorMap,Ee=!!v.specularIntensityMap,O=ze&&!!v.transmissionMap,j=ze&&!!v.thicknessMap,se=!!v.gradientMap,ce=!!v.alphaMap,ye=v.alphaTest>0,be=!!v.alphaHash,qe=!!v.extensions,re=ki;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(re=i.toneMapping);let et=Fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Le={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:oe,fragmentShader:Y,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Ue,batchingColor:Ue&&E._colorsTexture!==null,instancing:de,instancingColor:de&&E.instanceColor!==null,instancingMorph:de&&E.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_e,matcap:Ve,envMap:$e,envMapMode:$e&&U.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?et.length-1:null,envMapSize:Fe?et[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Ft,normalMap:ot,displacementMap:qt,emissiveMap:Et,normalMapObjectSpace:ot&&v.normalMapType===H0,normalMapTangentSpace:ot&&v.normalMapType===gl,packedNormalMap:ot&&v.normalMapType===gl&&bS(v.normalMap.format),metalnessMap:Rt,roughnessMap:ue,anisotropy:je,anisotropyMap:Ae,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:H,diffuseRoughness:bt,diffuseRoughnessMap:ie,dispersion:ft,retroreflection:Qe,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Tt,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:Q,specularColorMap:me,specularIntensityMap:Ee,transmission:ze,transmissionMap:O,thicknessMap:j,gradientMap:se,opaque:v.transparent===!1&&v.blending===zs&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:be,combine:v.combine,mapUv:_e&&d(v.map.channel),aoMapUv:ut&&d(v.aoMap.channel),lightMapUv:ct&&d(v.lightMap.channel),bumpMapUv:Ft&&d(v.bumpMap.channel),normalMapUv:ot&&d(v.normalMap.channel),displacementMapUv:qt&&d(v.displacementMap.channel),emissiveMapUv:Et&&d(v.emissiveMap.channel),metalnessMapUv:Rt&&d(v.metalnessMap.channel),roughnessMapUv:ue&&d(v.roughnessMap.channel),anisotropyMapUv:Ae&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:me&&d(v.specularColorMap.channel),specularIntensityMapUv:Ee&&d(v.specularIntensityMap.channel),transmissionMapUv:O&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:ce&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ot||je),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(_e||ce),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:pe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:_e&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yt,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(M,v),x(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=f[v.type],R;if(M){let C=Vi[M];R=tg.clone(C.uniforms)}else R=v.uniforms;return R}function S(v,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new yS(i,M,v,s),c.push(R),u.set(M,R)),R}function b(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:_}}function SS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,m,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function l(f,d,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,p,g,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,d,p,g,m,x){let y=a(f,d,p,g,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||wS),n.length>1&&n.sort(d||bg),s.length>1&&s.sort(d||bg)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function TS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mg,i.set(n,[o])):s>=r.length?(o=new Mg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Te};break;case"SpotLight":t={position:new F,direction:new F,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ES(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RS=0;function CS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function IS(i){let e=new AS,t=ES(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Xe,o=new Xe;function a(c){let u=0,h=0,f=0,d=0,p=0,g=0,m=0,x=0,y=0,S=0,b=0,w=0,_=0,v=0,M=0,R=0;c.sort(CS);for(let E=0,T=c.length;E<T;E++){let P=c[E],N=P.color,D=P.intensity,k=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hs?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*D,h+=N.g*D,f+=N.b*D;else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=U;let te=W.getViewportCount();for(let pe=0;pe<te;pe++)n.sunShadowMatrix[g+pe]=W.getMatrix(pe),n.sunShadowCascade[g+pe]=W._cascadeData[pe];g+=te,p++}n.sun[d]=V,d++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(D),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[y]=V;let W=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[y]=W.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=U,v++}y++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(N).multiplyScalar(D),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=V,S++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=P.shadow.matrix,_++}n.point[x]=V,x++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(D),V.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[b]=V,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,C.sunLength=d,C.directionalLength=m,C.pointLength=x,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=M,n.version=RS++)}function l(c,u){let h=0,f=0,d=0,p=0,g=0,m=0,x=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let b=c[y];if(b.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),h++}else if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Sg(i){let e=new IS(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sg(i),e.set(s,[a])):r>=o.length?(a=new Sg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var LS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],US=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],wg=new Xe,vl=new F,dd=new F;function FS(i,e,t){let n=new ti,s=new De,r=new De,o=new dt,a=new jc,l=new $c,c={},u=t.maxTextureSize,h={[Oi]:rn,[rn]:Oi,[yt]:yt},f=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:LS,fragmentShader:NS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let x=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===g0&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Ir),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let P=x!==this.type;P&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=_.length;N<D;N++){let k=_[N],U=k.shadow;if(U===void 0){Ne("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Oo){if(k.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hn(s.x,s.y,{format:Hs,type:mi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new rs(s.x,s.y,pn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=Ni,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pt,U.map.depthTexture.magFilter=Pt}else k.isPointLight?(U.map=new _l(s.x),U.map.depthTexture=new Ka(s.x,pi)):(U.map=new Hn(s.x,s.y),U.map.depthTexture=new rs(s.x,s.y,pi)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=Ni,this.type===Cr?(U.map.depthTexture.compareFunction=W?ed:Qf,U.map.depthTexture.minFilter=nn,U.map.depthTexture.magFilter=nn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pt,U.map.depthTexture.magFilter=Pt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,M);let te=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let pe=0;pe<K;pe++){let oe=U.getCamera(pe);if(k.isPointLight){let Y=U.camera,ae=U.matrix,G=k.distance||Y.far;G!==Y.far&&(Y.far=G,Y.updateProjectionMatrix()),vl.setFromMatrixPosition(k.matrixWorld),Y.position.copy(vl),dd.copy(Y.position),dd.add(DS[pe]),Y.up.copy(US[pe]),Y.lookAt(dd),Y.updateMatrixWorld(),ae.makeTranslation(-vl.x,-vl.y,-vl.z),wg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(wg,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(pe);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),T.viewport(o)}n=U.getFrustum(pe),b(v,M,oe,k,te,this.type)}U.isPointLightShadow!==!0&&this.type===Oo&&y(U,M),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,E)};function y(_,v){let M=e.update(g);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Hn(s.x,s.y,{format:Hs,type:mi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,M,f,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,M,d,g,null)}function S(_,v,M,R){let C=null,E=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)C=E;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let T=C.uuid,P=v.uuid,N=c[T];N===void 0&&(N={},c[T]=N);let D=N[P];D===void 0&&(D=C.clone(),N[P]=D,v.addEventListener("dispose",w)),C=D}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Oo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let T=i.properties.get(C);T.light=M}return C}function b(_,v,M,R,C,E){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Oo)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let N=e.update(_),D=_.material;if(Array.isArray(D)){let k=N.groups;for(let U=0,V=k.length;U<V;U++){let W=k[U],K=D[W.materialIndex];if(K&&K.visible){let te=S(_,K,R,E);_.onBeforeShadow(i,_,v,M,N,te,W),i.renderBufferDirect(M,null,N,te,_,W),_.onAfterShadow(i,_,v,M,N,te,W)}}}else if(D.visible){let k=S(_,D,R,E);_.onBeforeShadow(i,_,v,M,N,k,null),i.renderBufferDirect(M,null,N,k,_,null),_.onAfterShadow(i,_,v,M,N,k,null)}}let P=_.children;for(let N=0,D=P.length;N<D;N++)b(P[N],v,M,R,C,E)}function w(_){_.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],C=_.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function OS(i,e){function t(){let O=!1,j=new dt,se=null,ce=new dt(0,0,0,0);return{setMask:function(ye){se!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){O=ye},setClear:function(ye,be,qe,re,et){et===!0&&(ye*=re,be*=re,qe*=re),j.set(ye,be,qe,re),ce.equals(j)===!1&&(i.clearColor(ye,be,qe,re),ce.copy(j))},reset:function(){O=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let O=!1,j=!1,se=null,ce=null,ye=null;return{setReversed:function(be){if(j!==be){let qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),j=be;let re=ye;ye=null,this.setClear(re)}},getReversed:function(){return j},setTest:function(be){be?J(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(be){se!==be&&!O&&(i.depthMask(be),se=be)},setFunc:function(be){if(j&&(be=$0[be]),ce!==be){switch(be){case Fc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=be}},setLocked:function(be){O=be},setClear:function(be){ye!==be&&(ye=be,j&&(be=1-be),i.clearDepth(be))},reset:function(){O=!1,se=null,ce=null,ye=null,j=!1}}}function s(){let O=!1,j=null,se=null,ce=null,ye=null,be=null,qe=null,re=null,et=null;return{setTest:function(Le){O||(Le?J(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Le){j!==Le&&!O&&(i.stencilMask(Le),j=Le)},setFunc:function(Le,Me,tt){(se!==Le||ce!==Me||ye!==tt)&&(i.stencilFunc(Le,Me,tt),se=Le,ce=Me,ye=tt)},setOp:function(Le,Me,tt){(be!==Le||qe!==Me||re!==tt)&&(i.stencilOp(Le,Me,tt),be=Le,qe=Me,re=tt)},setLocked:function(Le){O=Le},setClear:function(Le){et!==Le&&(i.clearStencil(Le),et=Le)},reset:function(){O=!1,j=null,se=null,ce=null,ye=null,be=null,qe=null,re=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,S=null,b=null,w=null,_=null,v=null,M=new Te(0,0,0),R=0,C=!1,E=null,T=null,P=null,N=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=V>=2);let K=null,te={},pe=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Y=new dt().fromArray(pe),ae=new dt().fromArray(oe);function G(O,j,se,ce){let ye=new Uint8Array(4),be=i.createTexture();i.bindTexture(O,be),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(j+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return be}let ne={};ne[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(vo),ot(!1),qt(Lf),J(i.CULL_FACE),ct(Ir);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function de(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ue(O,j){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[O]===j?!1:(i.bindFramebuffer(O,j),f[O]=j,!0)}function _e(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function Ve(O,j){let se=p,ce=!1;if(O){se=d.get(j),se===void 0&&(se=[],d.set(j,se));let ye=O.textures;if(se.length!==ye.length||se[0]!==i.COLOR_ATTACHMENT0){for(let be=0,qe=ye.length;be<qe;be++)se[be]=i.COLOR_ATTACHMENT0+be;se.length=ye.length,ce=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ce=!0);ce&&i.drawBuffers(se)}function $e(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Fe={[Pr]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[y0]:i.FUNC_REVERSE_SUBTRACT};Fe[_0]=i.MIN,Fe[b0]=i.MAX;let ut={[M0]:i.ZERO,[S0]:i.ONE,[w0]:i.SRC_COLOR,[Uf]:i.SRC_ALPHA,[I0]:i.SRC_ALPHA_SATURATE,[R0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[Ff]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[P0]:i.CONSTANT_COLOR,[L0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[D0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(O,j,se,ce,ye,be,qe,re,et,Le){if(O===Ir){m===!0&&(de(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==x0){if(O!==x||Le!==C){if((y!==Pr||w!==Pr)&&(i.blendEquation(i.FUNC_ADD),y=Pr,w=Pr),Le)switch(O){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case Nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Df:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",O);break}else switch(O){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nf:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",O);break}S=null,b=null,_=null,v=null,M.set(0,0,0),R=0,x=O,C=Le}return}ye=ye||j,be=be||se,qe=qe||ce,(j!==y||ye!==w)&&(i.blendEquationSeparate(Fe[j],Fe[ye]),y=j,w=ye),(se!==S||ce!==b||be!==_||qe!==v)&&(i.blendFuncSeparate(ut[se],ut[ce],ut[be],ut[qe]),S=se,b=ce,_=be,v=qe),(re.equals(M)===!1||et!==R)&&(i.blendColor(re.r,re.g,re.b,et),M.copy(re),R=et),x=O,C=!1}function Ft(O,j){O.side===yt?de(i.CULL_FACE):J(i.CULL_FACE);let se=O.side===rn;j&&(se=!se),ot(se),O.blending===zs&&O.transparent===!1?ct(Ir):ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ce=O.stencilWrite;a.setTest(ce),ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function qt(O){O!==p0?(J(i.CULL_FACE),O!==T&&(O===Lf?i.cullFace(i.BACK):O===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),T=O}function Et(O){O!==P&&(U&&i.lineWidth(O),P=O)}function Rt(O,j,se){O?(J(i.POLYGON_OFFSET_FILL),(N!==j||D!==se)&&(N=j,D=se,o.getReversed()&&(j=-j,se=-se),i.polygonOffset(j,se))):de(i.POLYGON_OFFSET_FILL)}function ue(O){O?J(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function je(O){O===void 0&&(O=i.TEXTURE0+k-1),K!==O&&(i.activeTexture(O),K=O)}function z(O,j,se){se===void 0&&(K===null?se=i.TEXTURE0+k-1:se=K);let ce=te[se];ce===void 0&&(ce={type:void 0,texture:void 0},te[se]=ce),(ce.type!==O||ce.texture!==j)&&(K!==se&&(i.activeTexture(se),K=se),i.bindTexture(O,j||ne[O]),ce.type=O,ce.texture=j)}function bt(){let O=te[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function he(){try{i.texSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){We("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){We("WebGLState:",O)}}function H(){try{i.texImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function ie(){try{i.texImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function ee(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function le(O,j){h[O]!==j&&(i.pixelStorei(O,j),h[O]=j)}function ge(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function $(O){ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function Q(O,j){let se=c.get(j);se===void 0&&(se=new WeakMap,c.set(j,se));let ce=se.get(O);ce===void 0&&(ce=i.getUniformBlockIndex(j,O.name),i.uniformBlockBinding(j,ce,ce),se.set(O,ce))}function me(O,j,se){let ye=c.get(j).get(O);l[ye]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,se),l[ye]=se)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,te={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,S=null,b=null,w=null,_=null,v=null,M=new Te(0,0,0),R=0,C=!1,E=null,T=null,P=null,N=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:de,bindFramebuffer:Ue,getBoundFramebuffer:_e,drawBuffers:Ve,useProgram:$e,setBlending:ct,setMaterial:Ft,setFlipSided:ot,setCullFace:qt,setLineWidth:Et,setPolygonOffset:Rt,setScissorTest:ue,activeTexture:je,bindTexture:z,unbindTexture:bt,compressedTexImage2D:ft,compressedTexImage3D:Qe,texImage2D:H,texImage3D:ie,pixelStorei:le,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:L,texStorage3D:A,texSubImage2D:he,texSubImage3D:Tt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ae,scissor:ge,viewport:$,reset:Ee}}function kS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):bo("canvas")}function y(L,A,H){let ie=1,ee=Ae(L);if((ee.width>H||ee.height>H)&&(ie=H/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(ie*ee.width),ge=Math.floor(ie*ee.height);f===void 0&&(f=x(le,ge));let $=A?x(le,ge):f;return $.width=le,$.height=ge,$.getContext("2d").drawImage(L,0,0,le,ge),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+ge+")."),$}else return"data"in L&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function S(L){return L.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,A,H,ie,ee,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=A;if(A===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),H===i.SHORT&&ge&&($=ge.R16_SNORM_EXT)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),A===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),H===i.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),H===i.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),A===i.RGBA){let Q=le?Fa:st.getTransfer(ee);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Q===Mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),H===i.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(L,A){let H;return L?A===null||A===pi||A===Lr?H=i.DEPTH24_STENCIL8:A===pn?H=i.DEPTH32F_STENCIL8:A===Bo&&(H=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===Lr?H=i.DEPTH_COMPONENT24:A===pn?H=i.DEPTH_COMPONENT32F:A===Bo&&(H=i.DEPTH_COMPONENT16),H}function M(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pt&&L.minFilter!==nn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),g.register(L,A,A)}function C(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function E(L){P(L.target)}function T(L){N(L.target)}function P(L){L.removeEventListener("dispose",E),C(L),k(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",T),C(L),V(L)}function D(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):P(A))}p.clear(),h.clear()}function k(L){let A=n.get(L);if(A.__webglInit===void 0)return;let H=L.source,ie=d.get(H);if(ie){let ee=ie[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(L),Object.keys(ie).length===0&&d.delete(H)}n.remove(L)}function U(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let H=L.source,ie=d.get(H);delete ie[A.__cacheKey],o.memory.textures--}function V(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&P(H),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let le=0;le<A.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(A.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ie=L.textures;for(let ee=0,le=ie.length;ee<le;ee++){let ge=n.get(ie[ee]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(ie[ee])}n.remove(L)}let W=0;function K(){W=0}function te(){return W}function pe(L){W=L}function oe(){let L=W;return L>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function Y(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ae(L,A){let H=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let ie=L.image;if(ie===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,L,A);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function G(L,A){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ct(H,L,A);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function ne(L,A){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ct(H,L,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function J(L,A){let H=n.get(L);if(L.version>0&&H.__version!==L.version){Ft(H,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let de={[Li]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Ue={[Pt]:i.NEAREST,[ko]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},_e={[W0]:i.NEVER,[td]:i.ALWAYS,[X0]:i.LESS,[Qf]:i.LEQUAL,[q0]:i.EQUAL,[ed]:i.GEQUAL,[Y0]:i.GREATER,[K0]:i.NOTEQUAL};function Ve(L,A){let H=A.magFilter,ie=A.minFilter;if(A.type===pn&&A.format!==Ni&&A.format!==zi&&e.has("OES_texture_float_linear")===!1&&((H!==Pt||ie!==Pt&&ie!==ko)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Pt,ie=ie!==Pt&&ie!==nn&&A.mipmaps.length>0?ko:Pt),i.texParameteri(L,i.TEXTURE_WRAP_S,de[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,de[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,de[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ue[H]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ue[ie]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==ll&&A.minFilter!==Bi||A.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $e(L,A){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",E),R(A));let ie=A.source,ee=d.get(ie);ee===void 0&&(ee={},d.set(ie,ee));let le=Y(A);if(le!==L.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[le].usedTimes++;let ge=ee[L.__cacheKey];ge!==void 0&&(ee[L.__cacheKey].usedTimes--,ge.usedTimes===0&&U(A)),L.__cacheKey=le,L.__webglTexture=ee[le].texture}return H}function Fe(L,A,H){return Math.floor(Math.floor(L/H)/A)}function ut(L,A,H,ie){let le=L.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,ie,A.data);else{le.sort((Ee,O)=>Ee.start-O.start);let ge=0;for(let Ee=1;Ee<le.length;Ee++){let O=le[ge],j=le[Ee],se=O.start+O.count,ce=Fe(j.start,A.width,4),ye=Fe(O.start,A.width,4);j.start<=se+1&&ce===ye&&Fe(j.start+j.count-1,A.width,4)===ce?O.count=Math.max(O.count,j.start+j.count-O.start):(++ge,le[ge]=j)}le.length=ge+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ee=0,O=le.length;Ee<O;Ee++){let j=le[Ee],se=Math.floor(j.start/4),ce=Math.ceil(j.count/4),ye=se%A.width,be=Math.floor(se/A.width),qe=ce,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,ye,be,qe,re,H,ie,A.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ct(L,A,H){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);let ee=$e(L,A),le=A.source;t.bindTexture(ie,L.__webglTexture,i.TEXTURE0+H);let ge=n.get(le);if(le.version!==ge.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let re=st.getPrimaries(st.workingColorSpace),et=A.colorSpace===ps?null:st.getPrimaries(A.colorSpace),Le=A.colorSpace===ps||re===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=y(A.image,!1,s.maxTextureSize);Q=ze(A,Q);let me=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),O=_(A.internalFormat,me,Ee,A.normalized,A.colorSpace,A.isVideoTexture);Ve(ie,A);let j,se=A.mipmaps,ce=A.isVideoTexture!==!0,ye=ge.__version===void 0||ee===!0,be=le.dataReady,qe=M(A,Q);if(A.isDepthTexture)O=v(A.format===zi,A.type),ye&&(ce?t.texStorage2D(i.TEXTURE_2D,1,O,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,me,Ee,null));else if(A.isDataTexture)if(se.length>0){ce&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,O,se[0].width,se[0].height);for(let re=0,et=se.length;re<et;re++)j=se[re],ce?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,me,Ee,j.data):t.texImage2D(i.TEXTURE_2D,re,O,j.width,j.height,0,me,Ee,j.data);A.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(i.TEXTURE_2D,qe,O,Q.width,Q.height),be&&ut(A,Q,me,Ee)):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,me,Ee,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,O,se[0].width,se[0].height,Q.depth);for(let re=0,et=se.length;re<et;re++)if(j=se[re],A.format!==On)if(me!==null)if(ce){if(be)if(A.layerUpdates.size>0){let Le=ud(j.width,j.height,A.format,A.type);for(let Me of A.layerUpdates){let tt=j.data.subarray(Me*Le/j.data.BYTES_PER_ELEMENT,(Me+1)*Le/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Me,j.width,j.height,1,me,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,Q.depth,me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,O,j.width,j.height,Q.depth,0,j.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,Q.depth,me,Ee,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,O,j.width,j.height,Q.depth,0,me,Ee,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ce&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,O,se[0].width,se[0].height);for(let re=0,et=se.length;re<et;re++)j=se[re],A.format!==On?me!==null?ce?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,re,O,j.width,j.height,0,j.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,me,Ee,j.data):t.texImage2D(i.TEXTURE_2D,re,O,j.width,j.height,0,me,Ee,j.data)}else if(A.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,O,Q.width,Q.height,Q.depth),be)if(A.layerUpdates.size>0){let re=ud(Q.width,Q.height,A.format,A.type);for(let et of A.layerUpdates){let Le=Q.data.subarray(et*re/Q.data.BYTES_PER_ELEMENT,(et+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,Q.width,Q.height,1,me,Ee,Le)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Ee,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,me,Ee,Q.data);else if(A.isData3DTexture)ce?(ye&&t.texStorage3D(i.TEXTURE_3D,qe,O,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Ee,Q.data)):t.texImage3D(i.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,me,Ee,Q.data);else if(A.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(i.TEXTURE_2D,qe,O,Q.width,Q.height);else{let re=Q.width,et=Q.height;for(let Le=0;Le<qe;Le++)t.texImage2D(i.TEXTURE_2D,Le,O,re,et,0,me,Ee,null),re>>=1,et>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),h.add(A),re.onpaint=tt=>{let Jt=tt.changedElements;for(let oi of h)Jt.includes(oi.image)&&(oi.needsUpdate=!0)},re.requestPaint();return}let et;try{et=re.getElementImageDefaultSize(Q)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;re.requestPaint();return}let Le=Math.ceil(et.width),Me=Math.ceil(et.height);if(Le===0||Me===0)return;(ye||L.__width!==Le||L.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Le,L.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Le,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&ye){let re=Ae(se[0]);t.texStorage2D(i.TEXTURE_2D,qe,O,re.width,re.height)}for(let re=0,et=se.length;re<et;re++)j=se[re],ce?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me,Ee,j):t.texImage2D(i.TEXTURE_2D,re,O,me,Ee,j);A.generateMipmaps=!1}else if(ce){if(ye){let re=Ae(Q);t.texStorage2D(i.TEXTURE_2D,qe,O,re.width,re.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ee,Q)}else t.texImage2D(i.TEXTURE_2D,0,O,me,Ee,Q);S(A)&&A.mipmapsAutoUpdate===!0&&b(ie),ge.__version=le.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ft(L,A,H){if(A.image.length!==6)return;let ie=$e(L,A),ee=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let le=n.get(ee);if(ee.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);let ge=st.getPrimaries(st.workingColorSpace),$=A.colorSpace===ps?null:st.getPrimaries(A.colorSpace),Q=A.colorSpace===ps||ge===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,Ee=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Me=0;Me<6;Me++)!me&&!Ee?O[Me]=y(A.image[Me],!0,s.maxCubemapSize):O[Me]=Ee?A.image[Me].image:A.image[Me],O[Me]=ze(A,O[Me]);let j=O[0],se=r.convert(A.format,A.colorSpace),ce=r.convert(A.type),ye=_(A.internalFormat,se,ce,A.normalized,A.colorSpace),be=A.isVideoTexture!==!0,qe=le.__version===void 0||ie===!0,re=ee.dataReady,et=M(A,j);Ve(i.TEXTURE_CUBE_MAP,A);let Le;if(A.isDepthTexture){if(ye=v(A.format===zi,A.type),qe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,j.width,j.height,0,se,ce,null)}else if(me){be&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ye,j.width,j.height);for(let Me=0;Me<6;Me++){Le=O[Me].mipmaps;for(let tt=0;tt<Le.length;tt++){let Jt=Le[tt];A.format!==On?se!==null?be?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,Jt.width,Jt.height,se,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,ye,Jt.width,Jt.height,0,Jt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,Jt.width,Jt.height,se,ce,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,ye,Jt.width,Jt.height,0,se,ce,Jt.data)}}}else{if(Le=A.mipmaps,be&&qe){Le.length>0&&et++;let Me=Ae(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ye,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ee){be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,O[Me].width,O[Me].height,se,ce,O[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,O[Me].width,O[Me].height,0,se,ce,O[Me].data);for(let tt=0;tt<Le.length;tt++){let oi=Le[tt].image[Me].image;be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,oi.width,oi.height,se,ce,oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,ye,oi.width,oi.height,0,se,ce,oi.data)}}else{be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se,ce,O[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,se,ce,O[Me]);for(let tt=0;tt<Le.length;tt++){let Jt=Le[tt];be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,se,ce,Jt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,ye,se,ce,Jt.image[Me])}}}S(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=ee.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,H,ie,ee,le){let ge=r.convert(H.format,H.colorSpace),$=r.convert(H.type),Q=_(H.internalFormat,ge,$,H.normalized,H.colorSpace),me=n.get(A),Ee=n.get(H);if(Ee.__renderTarget=A,!me.__hasExternalTextures){let O=Math.max(1,A.width>>le),j=Math.max(1,A.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Q,O,j,A.depth,0,ge,$,null):t.texImage2D(ee,le,Q,O,j,0,ge,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,Ee.__webglTexture,0,Qe(A)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,Ee.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ie=A.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,le=v(A.stencilBuffer,ee),ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),le,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,L)}else{let ie=A.textures;for(let ee=0;ee<ie.length;ee++){let le=ie[ee],ge=r.convert(le.format,le.colorSpace),$=r.convert(le.type),Q=_(le.internalFormat,ge,$,le.normalized,le.colorSpace);he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),Q,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(L,A,H){let ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(A.depthTexture);ee.__renderTarget=A;let le=ie?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||le.width!==A.width||le.height!==A.height)&&(le.width=A.width,le.height=A.height,A.depthTexture.needsUpdate=!0),ie?J(A.depthTexture,0):ae(A.depthTexture,0);let ge=ee.__webglTexture,$=Qe(A),Q=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,me=A.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ni)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ge,0);else if(A.depthTexture.format===zi)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(L){let A=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ie=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=ie}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Et(A.__webglFramebuffer[ie],L,ie);else L.texture.mipmaps.length>0?Et(A.__webglFramebuffer[0],L,0):Et(A.__webglFramebuffer,L,0);else if(H){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),qt(A.__webglDepthbuffer[ie],L,!1);else{let ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qt(A.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,A,H){let ie=n.get(L);A!==void 0&&ot(ie.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Rt(L)}function je(L){let A=L.texture,H=n.get(L),ie=n.get(A);L.addEventListener("dispose",T),R(L);let ee=L.textures,le=L.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,o.memory.textures++),le){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(A.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let Q=0;Q<A.mipmaps.length;Q++)H.__webglFramebuffer[$][Q]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(A.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<A.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ge)for(let $=0,Q=ee.length;$<Q;$++){let me=n.get(ee[$]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&he(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let Q=ee[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let me=r.convert(Q.format,Q.colorSpace),Ee=r.convert(Q.type),O=_(Q.internalFormat,me,Ee,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),j=Qe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,A);for(let $=0;$<6;$++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)ot(H.__webglFramebuffer[$][Q],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else ot(H.__webglFramebuffer[$],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,Q=ee.length;$<Q;$++){let me=ee[$],Ee=n.get(me),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ee.__webglTexture),Ve(O,me),ot(H.__webglFramebuffer,L,me,i.COLOR_ATTACHMENT0+$,O,0),S(me)&&b(O)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ie.__webglTexture),Ve($,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)ot(H.__webglFramebuffer[Q],L,A,i.COLOR_ATTACHMENT0,$,Q);else ot(H.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,$,0);S(A)?b($):A.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Rt(L)}function z(L){let A=L.textures;for(let H=0,ie=A.length;H<ie;H++){let ee=A[H];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let le=w(L),ge=n.get(ee).__webglTexture;t.bindTexture(le,ge),b(le),t.unbindTexture()}}}let bt=[];function ft(L){if(L.samples>0){if(he(L)===!1){let A=L.textures,H=L.width,ie=L.height,ee=i.COLOR_BUFFER_BIT,le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(L),$=A.length>1;if($)for(let me=0;me<A.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<A.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ee=n.get(A[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,H,ie,0,0,H,ie,ee,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let me=0;me<A.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ee=n.get(A[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qe(L){return Math.min(s.maxSamples,L.samples)}function he(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Tt(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function ze(L,A){let H=L.colorSpace,ie=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==In&&H!==ps&&(st.getTransfer(H)===Mt?(ie!==On||ee!==Fn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),A}function Ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=pe,this.setTexture2D=ae,this.setTexture2DArray=G,this.setTexture3D=ne,this.setTextureCube=J,this.rebindTextures=ue,this.setupRenderTarget=je,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=he,this.dispose=D}function BS(i,e){function t(n,s=ps){let r,o=st.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qf)return i.BYTE;if(n===Yf)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===jf)return i.RGB;if(n===On)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===fl)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===vh||n===yh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===bh||n===Mh||n===Sh||n===wh||n===dl||n===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_h||n===bh)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sh)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dl)return r.COMPRESSED_RG11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ah||n===Eh||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Nh||n===Dh||n===Uh||n===Fh||n===Oh||n===kh||n===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zh||n===Gh||n===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zh)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Wh||n===pl||n===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:zS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new bd,x={},y=t.getContextAttributes(),S=null,b=null,w=[],_=[],v=new De,M=null,R=null,C=new tn;C.viewport=new dt;let E=new tn;E.viewport=new dt;let T=[C,E],P=new rh,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=w[Y];return ae===void 0&&(ae=new wo,w[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=w[Y];return ae===void 0&&(ae=new wo,w[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=w[Y];return ae===void 0&&(ae=new wo,w[Y]=ae),ae.getHandSpace()};function k(Y){let ae=_.indexOf(Y.inputSource);if(ae===-1)return;let G=w[ae];G!==void 0&&(G.update(Y.inputSource,Y.frame,c||o),G.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<w.length;Y++){let ae=_[Y];ae!==null&&(_[Y]=null,w[Y].disconnect(ae))}N=null,D=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,ne=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=y.stencil?zi:Ni,ne=y.stencil?Lr:pi);let de={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Hn(f.textureWidth,f.textureHeight,{format:On,type:Fn,depthTexture:new rs(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Hn(d.framebufferWidth,d.framebufferHeight,{format:On,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let ae=0;ae<Y.removed.length;ae++){let G=Y.removed[ae],ne=_.indexOf(G);ne>=0&&(_[ne]=null,w[ne].disconnect(G))}for(let ae=0;ae<Y.added.length;ae++){let G=Y.added[ae],ne=_.indexOf(G);if(ne===-1){for(let de=0;de<w.length;de++)if(de>=_.length){_.push(G),ne=de;break}else if(_[de]===null){_[de]=G,ne=de;break}if(ne===-1)break}let J=w[ne];J&&J.connect(G)}}function W(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,G=Y.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(G=m.depthFar)),P.near=E.near=C.near=ae,P.far=E.far=C.far=G,(N!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,D=P.far),P.layers.mask=Y.layers.mask|6,C.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let ne=Y.parent,J=P.cameras;W(P,ne);for(let de=0;de<J.length;de++)W(J[de],ne);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,P,ne)};function K(Y,ae,G){G===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(G.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return x[Y]};let te=null;function pe(Y,ae){if(u=ae.getViewerPose(c||o),p=ae,u!==null){let G=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ne=!1;G.length!==P.cameras.length&&(P.cameras.length=0,ne=!0);for(let _e=0;_e<G.length;_e++){let Ve=G[_e],$e=null;if(d!==null)$e=d.getViewport(Ve);else{let ut=h.getViewSubImage(f,Ve);$e=ut.viewport,_e===0&&(e.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(b))}let Fe=T[_e];Fe===void 0&&(Fe=new tn,Fe.layers.enable(_e),Fe.viewport=new dt,T[_e]=Fe),Fe.matrix.fromArray(Ve.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ve.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set($e.x,$e.y,$e.width,$e.height),_e===0&&(P.matrix.copy(Fe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ne===!0&&P.cameras.push(Fe)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let _e=h.getDepthInformation(G[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(J&&J.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let _e=0;_e<G.length;_e++){let Ve=G[_e].camera;if(Ve){let $e=x[Ve];$e||($e=new Za,x[Ve]=$e);let Fe=h.getCameraImage(Ve);$e.sourceTexture=Fe}}}}for(let G=0;G<w.length;G++){let ne=_[G],J=w[G];ne!==null&&J!==void 0&&J.update(ne,ae,c||o)}te&&te(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let oe=new Tg;oe.setAnimationLoop(pe),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},HS=new Xe,Ug=new Ze;Ug.set(-1,0,0,0,1,0,0,0,1);function VS(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ld(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===rn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===rn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ug),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WS(i,e,t,n){let s={},r={};function o(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,S){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(y,w);let _=e.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let S=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,v=b.length;_<v;_++){let M=b[_];if(Array.isArray(M))for(let R=0,C=M.length;R<C;R++)u(M[R],_,R,w);else u(M,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,b,w){if(f(y,S,b,w)===!0){let _=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let C=v[R],E=g(C,!0);h(C,y.__data,M),M+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function h(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function f(y,S,b,w){let _=y.value,v=S+"_"+b;if(Array.isArray(_)){w[v]===void 0&&(w[v]=[]);let M=w[v],R=!1;for(let C=0;C<_.length;C++)d(_[C],M,C)===!0&&(R=!0);return R}return d(_,w,v)}function d(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let w=S[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,b=0,w=16;for(let v=0,M=S.length;v<M;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,E=R.length;C<E;C++){let T=R[C],P=Array.isArray(T.value)?T.value:[T.value],N=Array.isArray(S[v])||Array.isArray(T.value),D=b;for(let U=0,V=P.length;U<V;U++){let W=P[U],K=g(W,N),te=b%w,pe=te%K.boundary,oe=te+pe;b+=pe,oe!==0&&w-oe<K.storage&&(b+=w-oe),U===0&&(D=b),b+=K.storage}let k=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new k((b-D)/Float32Array.BYTES_PER_ELEMENT),T.__offset=D}}let _=b%w;return _>0&&(b+=w-_),y.__size=b,y.__cache={},this}function g(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var XS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function qS(){return Hi===null&&(Hi=new Fs(XS,16,16,Hs,mi),Hi.name="DFG_LUT",Hi.minFilter=nn,Hi.magFilter=nn,Hi.wrapS=$n,Hi.wrapT=$n,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var eu=class{constructor(e={}){let{canvas:t=Z0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=d,m=new Set([mh,ph,dh]),x=new Set([Fn,pi,Bo,Lr,hh,uh]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,T=null,P=null,N=null,D=null;this._outputColorSpace=Wt;let k=0,U=0,V=null,W=-1,K=null,te=new dt,pe=new dt,oe=null,Y=new Te(0),ae=0,G=t.width,ne=t.height,J=1,de=null,Ue=null,_e=new dt(0,0,G,ne),Ve=new dt(0,0,G,ne),$e=!1,Fe=new ti,ut=new qc,ct=!1,Ft=!1,ot=new Xe,qt=new F,Et=new dt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function je(){return V===null?J:1}let z=n;function bt(I,B){return t.getContext(I,B)}let ft,Qe,he,Tt,ze,Ae,L,A,H,ie,ee,le,ge,$,Q,me,Ee,O,j,se,ce,ye,be;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let B="webgl2";if(z=bt(B,I),z===null)throw bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(I){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),We("WebGLRenderer: "+I.message),I}function qe(){ft=new iM(z),ft.init(),ce=new BS(z,ft),Qe=new qb(z,ft,e,ce),he=new OS(z,ft),Qe.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),D=z.createFramebuffer(),Tt=new oM(z),ze=new SS,Ae=new kS(z,ft,he,ze,Qe,ce,Tt),L=new nM(C),A=new ry(z),ye=new Wb(z,A),H=new sM(z,A,Tt,ye),ie=new lM(z,H,A,ye,Tt),O=new aM(z,Qe,Ae),Q=new Yb(ze),ee=new MS(C,L,ft,Qe,ye,Q),le=new VS(C,ze),ge=new TS,$=new PS(ft),Ee=new Vb(C,L,he,ie,p,l),me=new FS(C,ie,Qe),be=new WS(z,Tt,Qe,he),j=new Xb(z,ft,Tt),se=new rM(z,ft,Tt),Tt.programs=ee.programs,C.capabilities=Qe,C.extensions=ft,C.properties=ze,C.renderLists=ge,C.shadowMap=me,C.state=he,C.info=Tt}g!==Fn&&(R=new hM(g,t.width,t.height,a,s,r));let re=new Md(C,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I===void 0||I===J||(J=I,this.setSize(G,ne,!1))},this.getSize=function(I){return I.set(G,ne)},this.setSize=function(I,B,Z=!0){if(re.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,ne=B,t.width=Math.floor(I*J),t.height=Math.floor(B*J),Z===!0&&(t.style.width=I+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,I,B)},this.getDrawingBufferSize=function(I){return I.set(G*J,ne*J).floor()},this.setDrawingBufferSize=function(I,B,Z){G=I,ne=B,J=Z,t.width=Math.floor(I*Z),t.height=Math.floor(B*Z),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,I,B)},this.setEffects=function(I){if(g===Fn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let B=0;B<I.length;B++)if(I[B].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(te)},this.getViewport=function(I){return I.copy(_e)},this.setViewport=function(I,B,Z,X){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,B,Z,X),he.viewport(te.copy(_e).multiplyScalar(je()).round())},this.getScissor=function(I){return I.copy(Ve)},this.setScissor=function(I,B,Z,X){I.isVector4?Ve.set(I.x,I.y,I.z,I.w):Ve.set(I,B,Z,X),he.scissor(pe.copy(Ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(I){he.setScissorTest($e=I)},this.setOpaqueSort=function(I){de=I},this.setTransparentSort=function(I){Ue=I},this.getClearColor=function(I){return I.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(I=!0,B=!0,Z=!0){let X=0;if(I){let q=!1;if(V!==null){let xe=V.texture.format;q=m.has(xe)}if(q){let xe=V.texture.type,Re=x.has(xe),ve=Ee.getClearColor(),we=Ee.getClearAlpha(),Ge=ve.r,Ke=ve.g,ht=ve.b;Re?(y[0]=Ge,y[1]=Ke,y[2]=ht,y[3]=we,z.clearBufferuiv(z.COLOR,0,y)):(S[0]=Ge,S[1]=Ke,S[2]=ht,S[3]=we,z.clearBufferiv(z.COLOR,0,S))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),T=I},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R!==null&&R.dispose(),Ee.dispose(),ge.dispose(),$.dispose(),Ae.dispose(),ze.dispose(),L.dispose(),ie.dispose(),H.dispose(),ye.dispose(),be.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Up),re.removeEventListener("sessionend",Fp),Qs.stop()};function et(I){I.preventDefault(),Oa("WebGLRenderer: Context Lost."),E=!0}function Le(){Oa("WebGLRenderer: Context Restored."),E=!1;let I=Tt.autoReset,B=me.enabled,Z=me.autoUpdate,X=me.needsUpdate,q=me.type;qe(),Tt.autoReset=I,me.enabled=B,me.autoUpdate=Z,me.needsUpdate=X,me.type=q}function Me(I){We("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function tt(I){let B=I.target;B.removeEventListener("dispose",tt),Jt(B)}function Jt(I){oi(I),ze.remove(I)}function oi(I){let B=ze.get(I).programs;B!==void 0&&(B.forEach(function(Z){ee.releaseProgram(Z)}),(I.isShaderMaterial||I.isNodeMaterial)&&ee.releaseShaderCache(I))}this.renderBufferDirect=function(I,B,Z,X,q,xe){B===null&&(B=Rt);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,ve=B1(I,B,Z,X,q);he.setMaterial(X,Re);let we=Z.index,Ge=1;if(X.wireframe===!0){if(we=H.getWireframeAttribute(Z),we===void 0)return;Ge=2}let Ke=Z.drawRange,ht=Z.attributes.position,Pe=Ke.start*Ge,at=(Ke.start+Ke.count)*Ge;xe!==null&&(Pe=Math.max(Pe,xe.start*Ge),at=Math.min(at,(xe.start+xe.count)*Ge)),we!==null?(Pe=Math.max(Pe,0),at=Math.min(at,we.count)):ht!=null&&(Pe=Math.max(Pe,0),at=Math.min(at,ht.count));let Vt=at-Pe;if(Vt<0||Vt===1/0)return;ye.setup(q,X,ve,Z,we);let It,Ct=j;if(we!==null&&(It=A.get(we),Ct=se,Ct.setIndex(It)),q.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*je()),Ct.setMode(z.LINES)):Ct.setMode(z.TRIANGLES);else if(q.isLine){let vn=X.linewidth;vn===void 0&&(vn=1),he.setLineWidth(vn*je()),q.isLineSegments?Ct.setMode(z.LINES):q.isLineLoop?Ct.setMode(z.LINE_LOOP):Ct.setMode(z.LINE_STRIP)}else q.isPoints?Ct.setMode(z.POINTS):q.isSprite&&Ct.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Ce=q._multiDrawCounts,Rn=q._multiDrawCount,vt=we?A.get(we).bytesPerElement:1,er=ze.get(X).currentProgram.getUniforms();for(let yn=0;yn<Rn;yn++)er.setValue(z,"_gl_DrawID",yn),Ct.render(vn[yn]/vt,Ce[yn])}else if(q.isInstancedMesh)Ct.renderInstances(Pe,Vt,q.count);else if(Z.isInstancedBufferGeometry){let vn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,vn);Ct.renderInstances(Pe,Vt,Ce)}else Ct.render(Pe,Vt)};function Dp(I,B,Z,X){T!==null&&I.isNodeMaterial&&T.setObject(X,I),ct===!0&&Q.setState(I,Z,!1),I.transparent===!0&&I.side===yt&&I.forceSinglePass===!1?(I.side=rn,I.needsUpdate=!0,fa(I,B,X),I.side=Oi,I.needsUpdate=!0,fa(I,B,X),I.side=yt):fa(I,B,X)}this.compile=function(I,B,Z=null){Z===null&&(Z=I),T!==null&&T.renderStart(I,B,Z),_=$.get(Z),_.init(B),M.push(_),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),I!==Z&&I.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),T!==null&&T.updateLights(_.state.lightsArray),Ft=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Ft),ct===!0&&Q.setGlobalState(this.clippingPlanes,B),T!==null&&me.render(_.state.shadowsArray,Z,B);let X=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xe=q.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ve=xe[Re];Dp(ve,Z,B,q),X.add(ve)}else Dp(xe,Z,B,q),X.add(xe)}),_=M.pop(),T!==null&&T.renderEnd(),X},this.compileAsync=function(I,B,Z=null){let X=this.compile(I,B,Z);return new Promise(q=>{function xe(){if(X.forEach(function(Re){let we=ze.get(Re).currentProgram;(we===void 0||we.isReady())&&X.delete(Re)}),X.size===0){q(I);return}setTimeout(xe,10)}ft.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Nu=null;function O1(I){Nu&&Nu(I)}function Up(){Qs.stop()}function Fp(){Qs.start()}let Qs=new Tg;Qs.setAnimationLoop(O1),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(I){Nu=I,re.setAnimationLoop(I),I===null?Qs.stop():Qs.start()},re.addEventListener("sessionstart",Up),re.addEventListener("sessionend",Fp),this.render=function(I,B){if(B!==void 0&&B.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;T!==null&&T.renderStart(I,B);let Z=re.enabled===!0&&re.isPresenting===!0,X=R!==null&&(V===null||Z)&&R.begin(C,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,B,V),_=$.get(I,M.length),_.init(B),_.state.textureUnits=Ae.getTextureUnits(),M.push(_),ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ut.setFromArrayCamera(B):Fe.setFromProjectionMatrix(ot,Qn,B.reversedDepth),Ft=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Ft),w=ge.get(I,v.length),w.init(),v.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&Du(Re,B,-1/0,C.sortObjects)}Du(I,B,0,C.sortObjects),w.finish(),T!==null&&T.updateLights(_.state.lightsArray),C.sortObjects===!0&&w.sort(de,Ue),ue=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ue&&Ee.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Q.beginShadows();let q=_.state.shadowsArray;if(me.render(q,I,B),ct===!0&&Q.endShadows(),(X&&R.hasRenderPass())===!1){let Re=w.opaque,ve=w.transmissive;if(_.setupLights(),B.isArrayCamera){let we=B.cameras;if(ve.length>0)for(let Ge=0,Ke=we.length;Ge<Ke;Ge++){let ht=we[Ge];kp(Re,ve,I,ht)}ue&&Ee.render(I);for(let Ge=0,Ke=we.length;Ge<Ke;Ge++){let ht=we[Ge];Op(w,I,ht,ht.viewport)}}else ve.length>0&&kp(Re,ve,I,B),ue&&Ee.render(I),Op(w,I,B)}V!==null&&U===0&&(Ae.updateMultisampleRenderTarget(V),Ae.updateRenderTargetMipmap(V)),X&&R.end(C),I.isScene===!0&&I.onAfterRender(C,I,B),ye.resetDefaultState(),W=-1,K=null,M.pop(),M.length>0?(_=M[M.length-1],Ae.setTextureUnits(_.state.textureUnits),ct===!0&&Q.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,T!==null&&T.renderEnd()};function Du(I,B,Z,X){if(I.visible===!1)return;if(I.layers.test(B.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(B);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let Re=B.isArrayCamera?ut:Fe;if(!I.frustumCulled||I.intersectsFrustum(Re)){X&&Et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ot);let ve=ie.update(I),we=I.material;we.visible&&w.push(I,ve,we,Z,Et.z,null,B)}}else if(I.isMesh||I.isLine||I.isPoints){let Re=B.isArrayCamera?ut:Fe;if(!I.frustumCulled||I.intersectsFrustum(Re)){let ve=ie.update(I),we=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Et.copy(I.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Et.copy(ve.boundingSphere.center)),Et.applyMatrix4(I.matrixWorld).applyMatrix4(ot)),Array.isArray(we)){let Ge=ve.groups;for(let Ke=0,ht=Ge.length;Ke<ht;Ke++){let Pe=Ge[Ke],at=we[Pe.materialIndex];at&&at.visible&&w.push(I,ve,at,Z,Et.z,Pe,B)}}else we.visible&&w.push(I,ve,we,Z,Et.z,null,B)}}}let xe=I.children;for(let Re=0,ve=xe.length;Re<ve;Re++)Du(xe[Re],B,Z,X)}function Op(I,B,Z,X){let{opaque:q,transmissive:xe,transparent:Re}=I;_.setupLightsView(Z),ct===!0&&Q.setGlobalState(C.clippingPlanes,Z),X&&he.viewport(te.copy(X)),q.length>0&&Vl(q,B,Z),xe.length>0&&Vl(xe,B,Z),Re.length>0&&Vl(Re,B,Z),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function kp(I,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){let Pe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new Hn(1,1,{generateMipmaps:!0,type:Pe?mi:Fn,minFilter:Bi,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let xe=_.state.transmissionRenderTarget[X.id],Re=X.viewport||te;xe.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),we=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(Y),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),ue&&Ee.render(Z);let Ke=C.toneMapping;C.toneMapping=ki;let ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),_.setupLightsView(X),ct===!0&&Q.setGlobalState(C.clippingPlanes,X),Vl(I,Z,X),Ae.updateMultisampleRenderTarget(xe),Ae.updateRenderTargetMipmap(xe),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let at=0,Vt=B.length;at<Vt;at++){let It=B[at],{object:Ct,geometry:vn,material:Ce,group:Rn}=It;if(Ce.side===yt&&Ct.layers.test(X.layers)){let vt=Ce.side;Ce.side=rn,Ce.needsUpdate=!0,Bp(Ct,Z,X,vn,Ce,Rn),Ce.side=vt,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ae.updateMultisampleRenderTarget(xe),Ae.updateRenderTargetMipmap(xe))}C.setRenderTarget(ve,we,Ge),C.setClearColor(Y,ae),ht!==void 0&&(X.viewport=ht),C.toneMapping=Ke}function Vl(I,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,xe=I.length;q<xe;q++){let Re=I[q],{object:ve,geometry:we,group:Ge}=Re,Ke=Re.material;Ke.allowOverride===!0&&X!==null&&(Ke=X),ve.layers.test(Z.layers)&&Bp(ve,B,Z,we,Ke,Ge)}}function Bp(I,B,Z,X,q,xe){T!==null&&q.isNodeMaterial&&T.setObject(I,q),I.onBeforeRender(C,B,Z,X,q,xe),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(C,B,Z,X,I,xe),q.transparent===!0&&q.side===yt&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,C.renderBufferDirect(Z,B,X,q,I,xe),q.side=Oi,q.needsUpdate=!0,C.renderBufferDirect(Z,B,X,q,I,xe),q.side=yt):C.renderBufferDirect(Z,B,X,q,I,xe),I.onAfterRender(C,B,Z,X,q,xe)}function zp(I){let B=0;for(let Z of I)Z.texture!==null&&B++;return B}function fa(I,B,Z){B.isScene!==!0&&(B=Rt);let X=ze.get(I),q=_.state.lights,xe=_.state.shadowsArray,Re=q.state.version,ve=ee.getParameters(I,q.state,xe,B,Z,_.state.lightProbeGridArray),we=ee.getProgramCacheKey(ve),Ge=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ke=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=L.get(I.envMap||X.environment,Ke),X.envMapRotation=X.environment!==null&&I.envMap===null?B.environmentRotation:I.envMapRotation,Ge===void 0&&(I.addEventListener("dispose",tt),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let ht=Ge.get(we);if(ht!==void 0){if(X.currentProgram===ht&&X.lightsStateVersion===Re)return Hp(I,ve),ht}else ve.uniforms=ee.getUniforms(I),T!==null&&I.isNodeMaterial&&T.build(I,Z,ve),I.onBeforeCompile(ve,C),ht=ee.acquireProgram(ve,we),Ge.set(we,ht),X.uniforms=ve.uniforms;let Pe=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pe.clippingPlanes=Q.uniform),Hp(I,ve),X.needsLights=G1(I),X.lightsStateVersion=Re,X.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=zp(_.state.lightProbeGridArray),X.currentProgram=ht,X.uniformsList=null,ht}function k1(I,B,Z,X,q){let xe=ze.get(I),Re=xe.currentProgram.id+","+X+","+q,ve=xe.programVariants.get(Re);return ve===void 0?(ve=fa(I,B,Z),xe.programVariants.set(Re,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=q),ve}function Gp(I){if(I.uniformsList===null){let B=I.currentProgram.getUniforms();I.uniformsList=Go.seqWithValue(B.seq,I.uniforms)}return I.uniformsList}function Hp(I,B){let Z=ze.get(I);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function B1(I,B,Z,X,q){B.isScene!==!0&&(B=Rt),Ae.resetTextureUnits();let xe=B.fog,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,ve=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:st.workingColorSpace,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=L.get(X.envMap||Re,we),Ke=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,Vt=!!Z.morphAttributes.color,It=ki;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(It=C.toneMapping);let Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vn=Ct!==void 0?Ct.length:0,Ce=ze.get(X),Rn=_.state.lights;if(ct===!0&&(Ft===!0||I!==K)){let Lt=I===K&&X.id===W;Q.setState(X,I,Lt)}let vt=!1,er=!1;X.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Rn.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Ge||X.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==Ke||Ce.vertexTangents!==ht||Ce.morphTargets!==Pe||Ce.morphNormals!==at||Ce.morphColors!==Vt||Ce.morphTargetsCount!==vn||Ce.numLightProbeGrids!==zp(_.state.lightProbeGridArray)?vt=!0:(Ce.outputColorSpace!==ve||Ce.toneMapping!==It)&&(er=!0):(vt=!0,Ce.__version=X.version);let yn=Ce.currentProgram;(vt===!0||er===!0)&&(yn=er===!0?k1(X,B,q,ve,It):fa(X,B,q),T&&X.isNodeMaterial&&T.onUpdateProgram(X,yn,Ce));let Wl=!1,Es=!1,tr=!1,gt=yn.getUniforms(),cn=Ce.uniforms;if(he.useProgram(yn.program)&&(Wl=!0,Es=!0,tr=!0),X.id!==W&&(W=X.id,Es=!0),Wl||K!==I){he.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),gt.setValue(z,"projectionMatrix",I.projectionMatrix),gt.setValue(z,"viewMatrix",I.matrixWorldInverse);let Qt=gt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,qt.setFromMatrixPosition(I.matrixWorld)),Qe.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),K!==I&&(K=I,Es=!0,tr=!0)}if(Ce.needsLights&&(Rn.state.sunShadowMap.length>0&&gt.setValue(z,"sunShadowMap",Rn.state.sunShadowMap,Ae),Rn.state.directionalShadowMap.length>0&&gt.setValue(z,"directionalShadowMap",Rn.state.directionalShadowMap,Ae),Rn.state.spotShadowMap.length>0&&gt.setValue(z,"spotShadowMap",Rn.state.spotShadowMap,Ae),Rn.state.pointShadowMap.length>0&&gt.setValue(z,"pointShadowMap",Rn.state.pointShadowMap,Ae)),q.isSkinnedMesh){gt.setOptional(z,q,"bindMatrix"),gt.setOptional(z,q,"bindMatrixInverse");let Lt=q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),gt.setValue(z,"boneTexture",Lt.boneTexture,Ae))}q.isBatchedMesh&&(gt.setOptional(z,q,"batchingTexture"),gt.setValue(z,"batchingTexture",q._matricesTexture,Ae),gt.setOptional(z,q,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",q._indirectTexture,Ae),gt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",q._colorsTexture,Ae));let ai=Z.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&O.update(q,Z,yn),(Es||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,gt.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=qS()),Es){if(gt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&z1(cn,tr),xe&&X.fog===!0&&le.refreshFogUniforms(cn,xe),le.refreshMaterialUniforms(cn,X,J,ne,_.state.transmissionRenderTarget[I.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Lt=b,Qt=0;for(let Ri of _.state.lightProbeGridArray)Ri.texture!==null&&(Lt.textures[Qt]=Ri.texture,Lt.min[Qt]=Ri.boundingBox.min,Lt.max[Qt]=Ri.boundingBox.max,Lt.resolution[Qt]=Ri.resolution,Lt.intensity[Qt]=Ri.intensity,Qt++);for(let Ri in Lt)Lt[Ri].length=Qt;cn.probesSH.value=Lt.textures,cn.probesMin.value=Lt.min,cn.probesMax.value=Lt.max,cn.probesResolution.value=Lt.resolution,cn.probesIntensity.value=Lt.intensity}Go.upload(z,Gp(Ce),cn,Ae)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Go.upload(z,Gp(Ce),cn,Ae),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(z,"center",q.center),gt.setValue(z,"modelViewMatrix",q.modelViewMatrix),gt.setValue(z,"normalMatrix",q.normalMatrix),gt.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Lt=X.uniformsGroups;for(let Qt=0,Ri=Lt.length;Qt<Ri;Qt++){let Wp=Lt[Qt];be.update(Wp,yn),be.bind(Wp,yn)}}return yn}function z1(I,B){I.ambientLightColor.needsUpdate=B,I.sunLights.needsUpdate=B,I.sunLightShadows.needsUpdate=B,I.directionalLights.needsUpdate=B,I.directionalLightShadows.needsUpdate=B,I.pointLights.needsUpdate=B,I.pointLightShadows.needsUpdate=B,I.spotLights.needsUpdate=B,I.spotLightShadows.needsUpdate=B,I.rectAreaLights.needsUpdate=B,I.hemisphereLights.needsUpdate=B}function G1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,B,Z){let X=ze.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ze.get(I.texture).__webglTexture=B,ze.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,B){let Z=ze.get(I);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(I,B=0,Z=0){V=I,k=B,U=Z;let X=null,q=!1,xe=!1;if(I){let ve=ze.get(I);if(ve.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),te.copy(I.viewport),pe.copy(I.scissor),oe=I.scissorTest,he.viewport(te),he.scissor(pe),he.setScissorTest(oe),W=-1;return}else if(ve.__webglFramebuffer===void 0)Ae.setupRenderTarget(I);else if(ve.__hasExternalTextures)Ae.rebindTextures(I,ze.get(I.texture).__webglTexture,ze.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(ve.__boundDepthTexture!==Ke){if(Ke!==null&&ze.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(I)}}let we=I.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let Ge=ze.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?X=Ge[B][Z]:X=Ge[B],q=!0):I.samples>0&&Ae.useMultisampledRTT(I)===!1?X=ze.get(I).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[Z]:X=Ge,te.copy(I.viewport),pe.copy(I.scissor),oe=I.scissorTest}else te.copy(_e).multiplyScalar(J).round(),pe.copy(Ve).multiplyScalar(J).round(),oe=$e;if(Z!==0&&(X=P),he.bindFramebuffer(z.FRAMEBUFFER,X)&&he.drawBuffers(I,X),he.viewport(te),he.scissor(pe),he.setScissorTest(oe),q){let ve=ze.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,Z)}else if(xe){let ve=B;for(let we=0;we<I.textures.length;we++){let Ge=ze.get(I.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Ge.__webglTexture,Z,ve)}}else if(I!==null&&Z!==0){let ve=ze.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,Z)}W=-1};function Vp(I){let B=ze.get(I);return(B.__readFormat!==I.format||B.__readType!==I.type)&&(B.__readFormat=I.format,B.__readType=I.type,B.__formatReadable=Qe.textureFormatReadable(I.format),B.__typeReadable=Qe.textureTypeReadable(I.type)),B}this.readRenderTargetPixels=function(I,B,Z,X,q,xe,Re,ve=0){if(!(I&&I.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we){let Ge=he.getBoundFramebuffer(z.READ_FRAMEBUFFER);he.bindFramebuffer(z.READ_FRAMEBUFFER,we);try{let Ke=I.textures[ve],ht=Ke.format,Pe=Ke.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let at=Vp(Ke);if(at.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=I.width-X&&Z>=0&&Z<=I.height-q&&z.readPixels(B,Z,X,q,ce.convert(ht),ce.convert(Pe),xe)}finally{he.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(I,B,Z,X,q,xe,Re,ve=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we)if(B>=0&&B<=I.width-X&&Z>=0&&Z<=I.height-q){let Ge=he.getBoundFramebuffer(z.READ_FRAMEBUFFER);he.bindFramebuffer(z.READ_FRAMEBUFFER,we);let Ke=I.textures[ve],ht=Ke.format,Pe=Ke.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let at=Vp(Ke);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,xe.byteLength,z.STREAM_READ),z.readPixels(B,Z,X,q,ce.convert(ht),ce.convert(Pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let It=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await j0(z,It,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Vt),z.deleteSync(It),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,B=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(I.image.width*X),xe=Math.floor(I.image.height*X),Re=B!==null?B.x:0,ve=B!==null?B.y:0;Ae.setTexture2D(I,0),he.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Re,ve,q,xe),he.unbindTexture()},this.copyTextureToTexture=function(I,B,Z=null,X=null,q=0,xe=0){let Re,ve,we,Ge,Ke,ht,Pe,at,Vt,It=I.isCompressedTexture?I.mipmaps[xe]:I.image;if(Z!==null)Re=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,Ke=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let gt=Math.pow(2,-q);Re=Math.floor(I.width*gt),ve=Math.floor(I.height*gt),I.isDataArrayTexture?we=It.depth:I.isData3DTexture?we=Math.floor(It.depth*gt):we=1,Ge=0,Ke=0,ht=0}X!==null?(Pe=X.x,at=X.y,Vt=X.z):(Pe=0,at=0,Vt=0);let Ct=ce.convert(B.format),vn=ce.convert(B.type),Ce;B.isData3DTexture?(Ae.setTexture3D(B,0),Ce=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ae.setTexture2DArray(B,0),Ce=z.TEXTURE_2D_ARRAY):(Ae.setTexture2D(B,0),Ce=z.TEXTURE_2D),he.activeTexture(z.TEXTURE0),he.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),he.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),he.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=he.getParameter(z.UNPACK_ROW_LENGTH),vt=he.getParameter(z.UNPACK_IMAGE_HEIGHT),er=he.getParameter(z.UNPACK_SKIP_PIXELS),yn=he.getParameter(z.UNPACK_SKIP_ROWS),Wl=he.getParameter(z.UNPACK_SKIP_IMAGES);he.pixelStorei(z.UNPACK_ROW_LENGTH,It.width),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It.height),he.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),he.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),he.pixelStorei(z.UNPACK_SKIP_IMAGES,ht);let Es=I.isDataArrayTexture||I.isData3DTexture,tr=B.isDataArrayTexture||B.isData3DTexture;if(I.isDepthTexture){let gt=ze.get(I),cn=ze.get(B),ai=ze.get(gt.__renderTarget),Lt=ze.get(cn.__renderTarget);he.bindFramebuffer(z.READ_FRAMEBUFFER,ai.__webglFramebuffer),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<we;Qt++)Es&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,q,ht+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,xe,Vt+Qt)),z.blitFramebuffer(Ge,Ke,Ge+Re,Ke+ve,Pe,at,Pe+Re,at+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||ze.has(I)){let gt=ze.get(I),cn=ze.get(B);he.bindFramebuffer(z.READ_FRAMEBUFFER,N),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let ai=0;ai<we;ai++)Es?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,q,ht+ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,q),tr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,xe,Vt+ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,xe),q!==0?z.blitFramebuffer(Ge,Ke,Ge+Re,Ke+ve,Pe,at,Pe+Re,at+ve,z.COLOR_BUFFER_BIT,z.NEAREST):tr?z.copyTexSubImage3D(Ce,xe,Pe,at,Vt+ai,Ge,Ke,Re,ve):z.copyTexSubImage2D(Ce,xe,Pe,at,Ge,Ke,Re,ve);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else tr?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Ce,xe,Pe,at,Vt,Re,ve,we,Ct,vn,It.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ce,xe,Pe,at,Vt,It.width,It.height,we,Ct,It.data):z.texSubImage3D(Ce,xe,Pe,at,Vt,Re,ve,we,Ct,vn,It):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xe,Pe,at,Re,ve,Ct,vn,It.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xe,Pe,at,It.width,It.height,Ct,It.data):z.texSubImage2D(z.TEXTURE_2D,xe,Pe,at,Re,ve,Ct,vn,It);he.pixelStorei(z.UNPACK_ROW_LENGTH,Rn),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt),he.pixelStorei(z.UNPACK_SKIP_PIXELS,er),he.pixelStorei(z.UNPACK_SKIP_ROWS,yn),he.pixelStorei(z.UNPACK_SKIP_IMAGES,Wl),xe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ce),he.unbindTexture()},this.initRenderTarget=function(I){ze.get(I).__webglFramebuffer===void 0&&Ae.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ae.setTextureCube(I,0):I.isData3DTexture?Ae.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ae.setTexture2DArray(I,0):Ae.setTexture2D(I,0),he.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,he.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var gs=(i,e,t)=>$t.smoothstep(i,e,t),iu=3.78,YS=[[.05,"unsheathe",.86,1],[.42,"dash",.65,1.05],[.536,"shatter",.95,.92],[.612,"thump",.79,.73],[1.21,"sheathe",.54,1.2],[2.24,"treasure",.85,1.04]];function Fg(i,e,t){for(let[n,s,r,o]of YS)t<n&&e>=n&&i.play(s,r,o)}function Og(i){let e=gs(i,.3,.61),t=gs(i,1.23,1.92),n=gs(i,.538,.98),s=gs(i,.72,1.6),r=i>1.89,o=-2.94+1.75*e,a=-220,l=r?gs(i,1.89,iu):0,c=i<=.53?.34*(.39*i/.53+.61*(i/.53)**2):.34+.66*gs(i,.5,1.47),u=i>1.5,h={t:i,x:o,z:a,face:Math.PI*.494-1.79*t,air:0,index:u?0:15,u:u?(i-1.5)/2.8:c,direct:!u,win:r,proud:t,expression:r?3:1},f={t:i,x:1.12+n*1.24,z:a-.127,face:-1.52-.29*n,air:0,index:0,u:i*.31%1,hurt:i<.538?0:Math.max(0,.89-1.71*(i-.538)),stagger:n*.43,bow:s,direct:!0};return{pose:h,rival:f,after:r,camera:r?[o+.68-.84*l,2.24+.45*l,a+3.35-.91*l]:[1.14-1.29*gs(i,0,1.89),1.42+.55*t,a+6.67-.82*e+.34*t],focus:r?[o+.46,2.17+.22*l,a]:[-.66+.82*e,1.56,a],progress:gs(i,1.88,2.49),fall:gs(i,3.45,iu)}}function Sd(i,e,t=!1){return 4.48/(1+.687*Math.abs(i)+.322*Math.max(0,-e)+(t?.903:0))}function wd(i,e=!1){return .12-.012*Math.abs(i)+(e?.05:0)}function Bg(i,e,t,n,s=!1){let r=Math.abs(i),o=Sd(i,e,s),a=(t+(n===1?.5:0)+.5)%1-.5,l=wd(r,s),c=s?0:Math.max(0,e)**2,u,h,f=0;if(Math.abs(a)<=l)u=-a*o,h=0;else{let d=((a+1)%1-l)/(1-2*l);u=o*(l*(2*d*d*(3-2*d)-1)-(1-2*l)*d*(1-d)*(1-2*d));let p=Math.max(0,Math.sin(d*Math.PI)),g=Math.cos(d*Math.PI);u+=c*(o*4.8*(d*(1-d))**2*(1-2*d)**3-.078*p*p),h=p**1.84*(1+.59*g*c),f=h*(.594+.695*g)}return{x:n*(.156-.03*c+.144*r+(.025+.002*c)*h)+u*i,y:.133+h*(s?.181:.39-.113*r+.061*c),z:u*e-n*r*(.159+.089*h),yaw:(.122-.037*c)*n+i*.245,pitch:f*c+(1-c)*h*(s?.29:.617-.169*r)}}var kg=i=>i*(.57+.43*i*(3-2*i));function zg(i,e,t,n,s=0,r=0){if(t<=0)return i;let o=Math.atan2(Math.sin(e-i),Math.cos(e-i)),a=1-Math.exp(-t*(n?37:19)),l=n?32:16,c=Math.min(.113,r);if(c>0&&s-t<c){let h=kg(Math.max(0,s-t)/c),f=kg(Math.min(1,s/c));a=Math.min(1,Math.max(0,(f-h)/Math.max(1e-8,1-h))),l=Math.min(66,Math.max(32,Math.PI*1.16/c))}let u=l*t;return i+Math.max(-u,Math.min(u,o*a))}function Td(i){let e=Math.max(0,Math.min(.585,i)),t=.45/.416,n=.116;return e<n?t*e*e/(2*n):e<=.363?t*(e-n*.5):.45-t*(.585-e)**2/(2*.222)}var{sin:Wo,cos:Ur,max:Ad,min:xs,hypot:Xn,PI:Gg,atan2:Ed,abs:Vg}=Math,Rd=i=>Ed(Wo(i),Ur(i));function KS(i,e,t,n){let[s,r,o,a,l,c,u]=Kr[t],h=o*(i.difficulty===2?.87:i.difficulty===0?1.13:1),f={key:t,name:s,clip:r,wind:h,recover:a*(e.rage?.81:1),radius:l,cone:c,power:u,elapsed:0,warning:!0,pose:0,stage:0,x:e.x,z:e.z,tx:i.x,tz:i.z,angle:n,damaged:!1};if(t==="spin"&&(f.angle=n+(e.cycle%2?1:-1)*1.26),t==="storm"&&(f.angle=n+.55),t==="arrow"||t==="rain"){let d=t==="rain"?.96:.53;f.tx+=i.mx*d,f.tz+=i.mz*d,i.sound("drawBow",e,.69)}else e.kind>=6?(i.sound(t==="counter"?"sheathe":t==="iaido"?"unsheathe":"danger",e),i.transmit("call",{label:s,phase:e.rage?2:1})):t==="knife"?i.sound("vanish",e,.78):t==="horn"?i.sound("order",e,.5):t==="thrust"&&i.sound("spear",e,.36);e.action=f,e.angle=n,e.walking=!1}function ZS(i,e,t){let n=e.kind;if(n>=6){let s=nm[n===6?0:e.rage?2:1],r=s[e.cycle%s.length];return t>(["charge","iaido","twins","storm","fan","spin"].includes(r)?13.5:r==="counter"?4.9:6.8)?null:r}if(t>Yt[n][3])return null;switch(n){case 0:return e.cycle%3?"cut":"back";case 1:return t<3.56&&e.cycle%2?"sweep":"thrust";case 2:return e.cycle%3?"arrow":"rain";case 3:return e.cycle%3?"bash":"thrust";case 4:return t>3.1?"knife":"cross";case 5:return e.calls<2?"horn":t<3?"cut":null}}function ou(i,e,t,n,s){let r=Xn(i,e);return r<=n+.17&&i*Wo(t)+e*Ur(t)>=Ur(s)*r-.29}function su(i,e,t,n,s){let r=i*Wo(t)+e*Ur(t);return r>=-.55&&r<=n+.6&&Vg(i*Ur(t)-e*Wo(t))<=s+.22}function au(i,e,t){let n=i.x-t.x,s=i.z-t.z,r=t.angle,o=t.key,a=Xn(n,s);return o==="twins"?su(n,s,r+Gg/4,13,1.03)||su(n,s,r-Gg/4,13,1.03)||su(n,s,r,13,1.05):o==="iaido"||o==="knife"||o==="thrust"?su(n,s,r,t.radius,o==="iaido"?1.29:.92):o==="storm"?a<4.2||a>6.9&&a<10.3||a>13.1&&a<t.radius:o==="quake"?a<=t.radius:o==="spin"&&a<2.15||ou(n,s,r,t.radius,t.cone)}function JS(i,e,t){let n=e.action,s=n.key;n.elapsed+=t;let r=n.elapsed-n.wind,o=i.x-e.x,a=i.z-e.z;if(r<0){n.pose=.43*xs(1,n.elapsed/n.wind*1.56),s==="counter"&&Xn(o,a)<5.46&&(n.pose=.21);return}let l=Yt[e.kind][4]*n.power*(e.buff>0?1.21:1)*(e.rage?1.12:1);if(n.stage===0){if(n.warning=!1,n.stage=1,e.kind>=6&&(e.exposed=s==="charge"||s==="series"||s==="guard"?0:Ad(.38,n.recover*.84),s==="counter"&&(e.exposed=1.17)),s==="arrow"||s==="rain"){i.sound("loose",e,.87);let c=s==="arrow"?1:3;for(let u=0;u<c;u++)i.project(e.x,e.z,n.tx+(u?u===1?2.2:-2.2:0),n.tz+(u?1.35:0),u===0?n.radius:1.56,l,(s==="rain"?.91:.38)+u*.059,s==="rain")}else if(s==="guard"||s==="horn"){e.calls++,e.kind===6&&(e.poise=xs(e.maxPoise,e.poise+28));for(let c of i.enemies)Xn(c.x-e.x,c.z-e.z)<12&&(c.buff=6);if(i.pulse(e.x,e.z,10,16744497),i.sound("order",e),i.story&&(e.kind===6?e.calls<=3:!i.siege.gate||["fork","bridge","yard"].includes(i.siege.phase)))for(let c of[-1,1]){let u=i.add(e.kind===6?3:0,e.x+3.4*c,e.z-2.1,e.kind===6?"squire":e.squad);u&&(u.awake=!0)}}else if(s!=="charge"&&s!=="counter"){if(s==="quake"||s==="storm"){if(i.pulse(e.x,e.z,s==="storm"?4.2:n.radius,16740405),s==="storm")for(let c of[7,10,13,16])i.pulse(e.x,e.z,c,12550911);i.sound("crush",e),i.shake(.24)}else i.sound(e.kind>=6?"rival":s==="thrust"?"spear":"swish",e,e.kind>=6?.94:.46),i.transmit("slash",{x:e.x,z:e.z,a:n.angle,w:n.cone,r:n.radius,color:e.kind===7?13404927:16737083,enemy:!0});au(i,e,n)&&i.injure(l,e,s),s==="twins"&&i.transmit("phantoms",{x:e.x,z:e.z,a:n.angle})}}if(s==="charge"&&r<.62){n.pose=.47+r*.31;let c=xs(14,r*25);e.x=n.x+Wo(n.angle)*c,e.z=n.z+Ur(n.angle)*c;let u=i.story?Ki.findIndex((h,f)=>!i.siege.wrecked[f]&&Zt(e,h)<2.36):-1;if(u>=0||i.practice&&Xn(e.x,e.z)>14.2||i.kind===2&&Xn(e.x,e.z)>=30.5){if(u>=0){i.siege.wrecked[u]=!0;let[h,f]=Ki[u];i.transmit("burst",{x:h,z:f,count:27,color:16747070})}i.breakGuard(e,3.6),i.sound("pillar",e),i.shake(.36),i.note("\u76FE\u649E\u5931\u8861\u3000\u30FB\u3000\u7834\u52E2\u8FFD\u64CA",1.65),Zi(i,e);return}!n.damaged&&Xn(i.x-e.x,i.z-e.z)<2.5&&(i.injure(l,e,s),n.damaged=!0)}else if(n.pose=xs(1,.43+.23*xs(1,r/.13)+.34*r/n.recover),(s==="knife"||s==="iaido"||s==="twins")&&r<.137){let c=xs(1,r/.112)*xs(n.radius,Xn(n.tx-n.x,n.tz-n.z)+1.2);e.x=n.x+Wo(n.angle)*c,e.z=n.z+Ur(n.angle)*c}s==="series"&&n.stage<3&&r>.32*n.stage&&(n.stage++,i.sound("spear",e),au(i,e,n)&&i.injure(l*.78,e,s),i.transmit("slash",{x:e.x,z:e.z,a:n.angle,w:n.cone,r:n.radius,color:16761930,enemy:!0})),r>=n.recover&&(e.action=null,e.kind===7&&(e.cycle%3===0||i.difficulty===2&&e.cycle%2===0)&&(e.relocate=.326,e.drift=e.cycle%2?1:-1),e.delay=e.kind>=6?e.rage?.18:.36:e.kind===2?1.82+i.rand():e.kind===5?3.6:.31+i.rand()*.49)}var bl=82,jS=292,ru=new Int16Array(bl*jS),Hg=new Int16Array(340);function Wg(i,e){ru.fill(-1);let t=0,n=0,s=i.enemies;for(let o=0;o<s.length;o++){let a=s[o];a.hp<=0||(a.cell=Math.floor(a.x)+41+(Math.floor(a.z)+249)*bl,Hg[o]=ru[a.cell],ru[a.cell]=o,a.action?.warning&&(a.kind===2?n++:a.kind<6&&t++))}i.attackGap-=e,i.bowGap-=e;let r=i.boss;for(let o=0;o<s.length;o++){let a=s[o];if(a.hp<=0)continue;let l=a.kind;a.stun-=e,a.flash-=e,a.frost-=e,a.mark-=e,a.fire-=e,a.buff-=e,a.delay-=e,a.broken>0&&(a.broken-=e)<=0&&(a.poise=a.maxPoise,a.delay=.39),a.inv-=e,a.exposed=Ad(0,a.exposed-e),a.automatic-=e,a.x+=a.vx*e,a.z+=a.vz*e,a.vx*=Math.exp(-6.6*e),a.vz*=Math.exp(-6.6*e),a.y=Ad(0,a.y+a.vy*e),a.vy=a.y===0?0:a.vy-21*e;let c=i.x-a.x,u=i.z-a.z,h=Xn(c,u)||.001,f=Ed(c,u);if(a.walking=!1,(h<(l===2?19:16)||!i.story)&&(a.awake=!0),!a.awake)continue;if(a.stun<=0&&a.broken<=0&&a.y===0&&a.frost<=0&&!(i.practice&&(i.trial===0||i.course?.index<5||i.course?.next)))if(a.action)JS(i,a,e);else if(a.relocate>0){a.relocate-=e;let p=(i.story,0),g=i.story?-220:0,m=Xn(a.x-p,a.z-g)>12?1.4:0,x=a.drift*u/h-.44*c/h+m*(p-a.x)/13,y=-a.drift*c/h-.44*u/h+m*(g-a.z)/13,S=Math.max(1,Xn(x,y));a.x+=x/S*e*18,a.z+=y/S*e*18,a.angle=f,a.walking=!0,a.walk+=e*2.14,i.transmit("dash",{x:a.x,z:a.z,a:f})}else{a.angle+=Rd(f-a.angle)*xs(1,e*13);let g=(l>=6||(l===2?n<(r?1:3)&&i.bowGap<=0:t<(r?2:i.difficulty===2?6:4)&&i.attackGap<=0))&&a.delay<=0?ZS(i,a,h):null;if(g)KS(i,a,g,f),a.cycle++,l===2?(n++,i.bowGap=r?1.29:.57):l<6&&(t++,i.attackGap=i.difficulty===0?.33:.22);else{let m=l===2?11.6:l===5&&a.calls<2?6.1:l===1?3.21:l>=6?2.96:1.79,x=h>m?1:l===2&&h<7.55&&h>2.04?-.68:0,y=0;if(l===4&&h>4?y=(o%2?1:-1)*.94:h<m+1.54&&l<6&&l!==2&&l!==1&&(y=(a.id%2?1:-1)*.27),l===2&&x===0&&h<10&&(y=.17),i.story){let b=null;if(a.squad==="defend"&&l!==2&&a.id%3!==0&&h>3.5)b=[0,-50];else if(i.siege.phase==="fork"&&Vg(u)>1.8){let w=[i.x,i.z],_=Zr(a,w);w!==_&&(b=_)}if(b){let w=b[0]-a.x,_=b[1]-a.z,v=Xn(w,_);v>1.61&&(a.x+=w/v*a.speed*e,a.z+=_/v*a.speed*e,a.angle=Ed(w,_),a.walking=!0,a.walk+=a.speed*e*.31),x=0,y=0}a.squad==="watch"&&l===2&&h>16&&(x=0,y=0)}let S=a.speed*(a.buff>0?1.25:1)*(l>=6&&h>7?1.79:1)*(i.kind===2?xs(1.54,1+i.t/400):1);if(x||y){let b=S*e/h;a.x+=(c*x+u*y)*b,a.z+=(u*x-c*y)*b,a.walk+=S*e*.34,a.walking=!0}}}let d=l>=6?1.66:1.15;if(h<d&&a.y<.5&&i.move?.id!==6&&i.move?.id!==2&&a.action?.key!=="charge"){let p=(d-h)*.58/h;a.x-=c*p,a.z-=u*p}for(let p=-bl;p<=bl;p+=bl)for(let g=a.cell+p-1;g<=a.cell+p+1;g++)for(let m=ru[g];m>=0;m=Hg[m]){if(m>=o)continue;let x=s[m],y=a.x-x.x,S=a.z-x.z,b=y*y+S*S,w=l>=6||x.kind>=6?1.28:.878;if(b<w*w&&b>1e-6){let _=(w/Math.sqrt(b)-1)*.32;!a.action&&l<6&&(a.x+=y*_,a.z+=S*_),!x.action&&x.kind<6&&(x.x-=y*_,x.z-=S*_)}}Zi(i,a)}for(let o of i.projectiles)o.time+=e,!o.done&&o.time>=o.duration&&(i.transmit("arrowImpact",{x:o.x,z:o.z,r:o.r}),Xn(i.x-o.x,i.z-o.z)<o.r+.2&&i.injure(o.power,o,"arrow"),o.done=!0);i.projectiles.length&&(i.projectiles=i.projectiles.filter(o=>!o.done))}var{abs:Xg,atan2:qg,cos:Yo,sin:Fr,exp:Cd,hypot:Id,min:Ml,max:Sl,PI:Pd}=Math,Or=(i,e,t)=>Sl(e,Ml(t,i)),qo=i=>qg(Fr(i),Yo(i)),Xo=(i,e,t)=>i+(e-i)*t,Vs=(i,e)=>1-Cd(-i*e);function lu(i="shoulder",e=!1){return{shoulder:i==="shoulder",close:i==="close",wide:e,yaw:0,pitch:0,target:1,zoom:1,manual:0,side:1}}function cu(i,e,t=0){i.yaw=qo(i.yaw-e),i.shoulder&&(i.pitch=Or(i.pitch+t,-.24,.47)),i.manual=.62}function Yg(i,e,t){if(i.manual=Sl(0,i.manual-t),i.wide||!i.shoulder||i.manual)return;if(e.target<0){if(e.move?.turnToTarget&&!e.mx&&!e.mz){let a=qo(e.move.a+Pd-i.yaw);i.yaw=qo(i.yaw+Or(a*Vs(8,t),-t*5.9,t*5.9))}return}let n=e.enemies.find(a=>a.id===e.target&&a.hp>0);if(!n)return;let s=e.x-n.x,r=e.z-n.z;if(s*s+r*r<.28)return;let o=qo(qg(s,r)-i.yaw);i.yaw=qo(i.yaw+Or(o*Vs(9,t),-t*4.8,t*4.8))}function Kg(i,e,t){let n=e*Yo(i)-t*Fr(i),s=-e*Fr(i)-t*Yo(i);return qo(i+Pd-n*(.25+Or(s,0,1)*.31))}function Zg(){let i=!1,e=0,t=0,n=0,s=0,r=0,o=1,a=0,l=0,c=0,u=0;function h(){i=!1}function f(d,p,g,m,x,y){let S=g.target>=0,b=Ml(1,Id(g.mx||0,g.mz||0)),w=g.move||g.charge>0||g.air>0?1:S?.72:0,_=g.air>0?Fr(Pd*g.air/.69):0,{yaw:v,zoom:M}=p,R=Fr(v),C=Yo(v);(!i||Id(g.x-c,g.z-u)>5)&&(n=m,s=_,o=p.side,e=w,t=b,a=l=r=0,c=g.x,u=g.z,i=!0);let E=g.x-c,T=g.z-u;c=g.x,u=g.z,a=Or((a+E*C-T*R)*Cd(-17*x),-.25,.25),l=Or((l-E*R-T*C)*Cd(-15*x),-.24,.38),t=Xo(t,b,Vs(7,x)),n=Xo(n,m,Vs(14,x)),e=Xo(e,w,Vs(w>e?12:3.5,x)),s=Xo(s,_,Vs(18,x)),o=Xo(o,p.side,Vs(12,x)),r=Xo(r,Ml(.22,y),Vs(27,x));let P=Or(d.aspect,.48,2.1),N=Sl(0,1.32-P),D=(3.37+1.15*e+.27*t+N*1.43)*M,k=.155+.065*e+.026*t+p.pitch,U=n+2.125-.32*e-.088*t+s*.94,V=Sl(2.02,D*Yo(k)+l-r*.23),W=o*Ml(2.34,D*P*(.369-.068*e))-a,K=o*Ml(.085,P*.055),te=Sl(m+1,U+D*Fr(k)+r*.115);d.position.set(g.x+R*V+C*W,te,g.z+C*V-R*W);let pe=4+.55*e;return d.lookAt(g.x-R*pe+C*K,U-pe*Math.tan(k),g.z-C*pe-R*K),V}return{reset:h,place:f}}function Jg(i,e){let t=Fr(e),n=Yo(e),s=null,r=.78;for(let o of i.enemies){let a=o.action;if(!a?.warning||a.damaged||o.hp<=0||a.key==="horn"||a.key==="counter")continue;let l=a.wind-a.elapsed;if(l<0||l>r)continue;let c=o.x-i.x,u=o.z-i.z,h=c*n-u*t,f=u*n+c*t;if(!(f<-Xg(h)*.47)){if(a.key==="arrow"||a.key==="rain"){if(Id(i.x-a.tx,i.z-a.tz)>2.3)continue}else if(!au(i,o,a))continue;r=l,s={side:Xg(h)<f*.48?0:Math.sign(h),imminent:l<.28}}}return s}var ln=[["Guard","\u6301\u5200\u5F85\u6A5F",2.8,0],["Run","\u75BE\u884C",.52,0],["Draw","\u4E00\u5F0F\u30FB\u62D4\u5200",.35,.34],["Return","\u4E8C\u5F0F\u30FB\u8FD4\u5203",.32,.35],["Diagonal","\u4E09\u5F0F\u30FB\u659C\u65AC",.37,.39],["Thrust","\u56DB\u5F0F\u30FB\u7A81\u523A",.34,.37],["Wheel","\u4E94\u5F0F\u30FB\u8F2A\u821E",.51,.42],["Rising","\u98DB\u71D5",.48,.37],["Pierce","\u7A7F\u96F2",.46,.34],["Whirl","\u82B1\u5D50",.6,.42],["Thunder","\u843D\u96F7",.63,.47],["Bloom","\u5343\u672C\u6AFB",.94,.44],["Dash","\u9583\u8EAB",.26,.23],["Falling","\u589C\u6AFB",.43,.39],["Reversal","\u56DE\u5929",.48,.41],["Iaido","\u5C45\u5408",.38,.34]];function jg(i,e,t){return i===0?t===1?13:t===2?14:t===6?15:1+e:6+i}function kr(i,e,t=e?.(i.x,i.z)??0){let n=i.move,s=!!(i.mx||i.mz),r=i.charge>0?10:n?n.clip:s?1:0,o=i.walk%1,a=i.charge>0?.07+.277*Math.min(1,i.charge/.81):n?Math.min(1,1-n.remain/n.duration):s?o:i.t%2.8/2.8;return{t:i.t,x:i.x,z:i.z,face:i.face,air:i.air,index:r,u:a,hurt:i.hurt,impact:(i.blowAngle??i.face)-i.face,weapon:i.weapon,charge:i.charge,cycle:o,dx:i.mx,dz:i.mz,floor:e,ground:t,win:i.modal==="win",duration:n?.duration??0}}var{min:Nd,max:hu,abs:$g,hypot:nx,cos:$S,sin:QS,PI:ix}=Math;function kt(i,e,t,n,s,r=1.83,o=6){let a=s.length;for(let l=0;l<a;l++){let c=Nd(a-Qg(l,o)*o,o),u=(l%o-(c-1)/2)*r;i.add(s[l],t+u+(i.rand()-.5)*.46,n-Qg(l,o)*1.47,e)}}function Qg(i,e){return Math.floor(i/e)}function sx(i){let e=i.kind===0;i.siege={phase:"vanguard",region:0,front:-22,rear:9,challenge:Math.floor(i.rand()*3),start:0,wave:0,reinforce:12,gate:!1,watch:!1,east:!1,west:!1,saved:!1,failed:!1,medic:100,medicTimer:34,attackers:0,flames:[!0,!0],seals:[0,0],progress:0,route:"",first:0,arrows:0,warning:0,clock:0,delayed:0,defend:0,defendWaves:0,drops:[],elapsed:0,bridgeWin:!1,targets:[],wrecked:[!1,!1,!1,!1],retaking:!1,held:0,pressure:!1,packing:0,patrol:0,rescued:0,escort:[-23,-87],escortStep:0,escortTime:0,wall:!1,suppressed:!1,firstGate:!1,subWave:0,stage:0,signal:0,rank:0,band:0},i.cooldowns[5]=e?24:16,i.cooldowns[4]=e?7:3,i.cooldowns[3]=1.84,wl(i,0),i.note("\u57CE\u5916\u6AFB\u9053\u3000\u30FB\u3000\u7834\u9663",2.1),i.transmit("intro",{tip:"\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u5F8C\u518D\u63A5 J"})}function wl(i,e){let t=i.kind===0,n=i.siege;if(n.wave=e,n.start=i.t,e===0&&kt(i,"vanguard",0,-7,[0,0,0,0,0,0,0,0,0,0,0,0],2,6),e===1&&(kt(i,"vanguard",-4,-13,[0,0,0,0,0,0,0,0,0,0],1.6,5),kt(i,"vanguard",6,-16,[0,0,0,0,0,0,0,0],1.6,4),i.note("\u82B1\u5D50 U\u3000\u30FB\u3000\u6383\u958B\u5305\u570D")),e===2&&(n.phase="spear",n.front=-36,kt(i,"spears",0,-20,[1,1,1,1,1,1,1,1,1,1,1,1],1.9),kt(i,"spears",-7,-24,[0,0,0,1,1,1,0],1.72,4),kt(i,"watch",13,-29,[2,2,2,2,2,2],1.63,3),i.note("\u9577\u69CD\u9663\u3000\u30FB\u3000\u6A6B\u79FB\u8EB2\u958B\u7A81\u523A",2.15),i.sound("order")),e===3&&(kt(i,"spears",3,-26,[0,1,0,1,1,0,0,0,1,0,0,1],1.85),kt(i,"spears",-10,-22,[0,0,1,0,0,0],1.85,3),i.note("\u7A7F\u96F2 L\u3000\u30FB\u3000\u7A81\u7834\u5F8C\u63A5 J \u56DE\u5929")),e===4){if(n.phase="camp",n.region=1,n.front=-59,n.reinforce=i.t+(t?11:14),n.wavesLeft=t?5:3,t)for(let s of[-1,1])Jr(n,"drum",s*12.5,-52,410,"\u8ECD\u9F13");kt(i,"camp",0,-43,[1,1,0,0,1,1,0,1,0,0,1,0,0,0,0,0,0,0],2);for(let s of[-1,1])kt(i,"camp",s*8,-49,[2,1,2,0,0,0,0,1,1,0,0,0],1.73,4);t||kt(i,"camp",0,-52,[5,3,5],2),i.note("\u8ECD\u65D7\u73FE\u8EAB\u3000\u30FB\u3000\u9760\u8FD1\u91D1\u8272\u6230\u5708",2),i.sound("order")}}function Ot(i,e){let t=0;for(let n of i.enemies)n.squad===e&&n.hp>0&&t++;return t}function uu(i,e){i.checkpointName=e,i.checkpointDue=!0,i.transmit("checkpoint",{label:e})}function ew(i){let e=i.siege;e.phase="fork",e.region=2,e.rear=-41,e.front=-109,e.progress=0,e.targets=[];for(let[t,n]of[[18,-81],[21,-95]])Jr(e,"engine",t,n,804,"\u7BAD\u8ECA");i.enemies.length=0,i.clearDanger(),i.heal(55),kt(i,"east",22,-84,[1,1,3,1,0,1,1,0,0,0,0,1,2,2,2,2,2,2,5],1.75,5),kt(i,"west",-22,-85,[4,0,0,1,0,4,0,4,1,1,3,4,0,0,4,0,4,1,5],1.73,5),kt(i,"path",0,-73,[0,1,0,1,1,0,0,0,4,0,4,0],2.15),e.challenge===0&&kt(i,"east",23,-94,[2,2,2,2]),e.challenge===1&&kt(i,"west",-24,-94,[4,4,4,4]),kt(i,"path",0,-101,[3,3,3,3,3,3,1,1,1,1,1,1],2.09),i.note("\u6771\u8DEF\u65B7\u7BAD\u3000\u30FB\u3000\u897F\u8DEF\u6551\u63F4\u3000\u30FB\u3000\u4E2D\u8DEF\u76F4\u653B",3.1),uu(i,"\u6AFB\u9053\u8ECD\u71DF")}function tw(i){let e=i.siege;e.phase="bridge",e.region=3,e.rear=-99,e.front=-149,e.arrows=i.t+7,e.wave=0,e.saved=e.saved||e.west,e.targets=[],e.patrol=0,e.west||(e.failed=!0),i.enemies.length=0,i.clearDanger(),e.saved&&i.heal(90),kt(i,"guard",0,-119,[3,3,3,3,3,1,1,1,1,1,0,1,0,1,0,4,4,4,4,4],2.23,5),kt(i,"guard",0,-133,[2,2,5,2,2,3,1,3,1,3],2.18,5),e.challenge===2&&kt(i,"guard",0,-128,[3,3,3,3]),i.note(e.east?"\u7BAD\u6A13\u6C89\u9ED8\u3000\u30FB\u3000\u7A81\u7834\u6A4B\u9632":"\u6771\u6A13\u4ECD\u5728\u3000\u30FB\u3000\u7576\u5FC3\u9F4A\u5C04",2.68),i.sound("order"),uu(i,"\u8D64\u6A4B\u5357\u7AEF")}function ex(i,e){let t=i.siege;t.phase=e===6?"gengaku":"ayano",i.clearDanger(),i.enemies.length=0,i.add(e,0,e===6?-135:-227,"lord");let n=i.boss;n.awake=!0,n.delay=1.4,e===6?(t.rear=-114,t.front=-148,i.z=-121):(t.region=5,t.rear=-204,t.front=-239,i.z=-210,t.arrows=i.t+18,t.wave=0),i.x=0,i.face=ix,i.target=n.id,i.move=null,i.buffer=null,i.inv=1.4,i.notice=0,i.charge=0,i.sound("challenge"),i.modal="duel",i.heal(e===6?45:68),i.cooldowns.fill(0),uu(i,e===6?"\u9435\u58C1\u30FB\u7384\u5CB3":"\u6727\u6708\u30FB\u7DBE\u4E43")}function nw(i){let e=i.siege;e.rear=-137,e.front=-201,e.phase="yard",e.region=4,e.start=i.t,e.wave=0,e.progress=0,e.targets=[],i.z=-146,i.x=0,i.heal(66);for(let[t,n]of[He.first,He.second].entries())kt(i,"beacon"+t,n[0],n[1]+4,[1,3,1,3,0,4,4,0,1,3,2,2,5,2,2],1.89,5);kt(i,"gate",0,-163,[0,1,3,3,1,0,0,1,0,1,0,0,4,4,0,0,4,4],2.07),kt(i,"gate",0,-184,[3,3,1,1,3,3,2,2,5,5,2,2,0,0,0,0,0,0],1.96),uu(i,"\u57CE\u5167\u5EAD\u9662"),i.note("\u7184\u6EC5\u70FD\u706B\u3000\u30FB\u3000\u963B\u6B62\u5929\u5B88\u63F4\u8ECD",2.27)}function tx(i,e,t,n,s,r=2.7){let o=Zt(i,e),a=i.enemies.some(l=>l.hp>0&&Zt(l,e)<r);return o<t&&!a?Nd(1,n+s/3.35):hu(0,n-(o>=t?s*.082:0))}function An(i,e,t,n,s,r=2){kt(i,e,t,n,s,r);for(let o of i.enemies)o.squad===e&&(o.awake=!0)}function Ld(i){let e=i.siege;e.arrows=i.t+(e.challenge===0?5.4:8.7),i.sound("drawBow");for(let t=0;t<5;t++){let n=t*Math.PI*.5;i.project(e.phase==="defend"?13:23,e.phase==="defend"?-29:-87,i.x+(t?$S(n)*3.3:0),i.z+(t?QS(n)*3.3:0),1.6,10,1.25+.08*t,!0)}}function iw(i,e){let t=i.siege,[n,s]=t.escort;if(Ot(i,"ambush")||Zt(i,t.escort)>10.5)return!1;let[r,o]=[[-14,-94],[-5,-101]][t.escortStep],a=nx(r-n,o-s);return a>.15?(t.escort[0]+=(r-n)/a*e*3.24,t.escort[1]+=(o-s)/a*e*3.24,t.escortTime+=e,!1):t.escortStep?(t.west=!0,t.saved=!0,t.route+="\u897F",t.challenge===1&&(i.extraLife+=25,i.heal(25)),i.rewardFx(...t.escort),i.spoils("\u88DC\u7D66\u5175\u7684\u8B1D\u79AE"),!0):(t.escortStep++,An(i,"ambush",-6,-98,[3,3,1,1,4,4,1,4,4,0,1,4,1,2,2,1,4,0],1.64),i.note("\u4F0F\u5175\u3000\u30FB\u3000\u5B88\u4F4F\u7CE7\u9053"),i.sound("step"),!1)}function rx(i,e){let t=i.siege;t.elapsed+=e;for(let s of t.targets)s.flash=hu(0,s.flash-e);let n=i.kind===0;switch(!t.watch&&t.wave>=2&&["camp","spear","defend"].includes(t.phase)&&!Ot(i,"watch")&&(t.watch=!0,i.note("\u5F13\u9663\u5DF2\u7834\u3000\u30FB\u3000\u53CD\u653B\u4E0D\u518D\u6709\u7BAD\u96E8",2.5),i.heal(18),i.sound("flag")),t.phase){case"vanguard":if(!Ot(i,"vanguard"))if(!t.wave)wl(i,1);else if(n&&t.subWave<2){t.subWave++;for(let s of[-1,1])An(i,"vanguard",s*(t.subWave===1?14:11),t.subWave===1?-11:-18,[0,0,0,0,0,0,0,0,0,0,0,0],1.92);i.note(t.subWave===1?"\u5DE6\u53F3\u593E\u64CA\u3000\u30FB\u3000\u6309 U \u65CB\u98A8\u6383\u8569":"\u5408\u6D41\u65B7\u5F8C\u3000\u30FB\u3000\u8A66\u8A66 L \u7A81\u9032")}else t.subWave=0,wl(i,2);break;case"spear":if(!Ot(i,"spears"))if(t.wave===2)wl(i,3);else if(n&&t.subWave<2){t.subWave++;for(let s of[-1,1])An(i,"spears",s*12,-30,[1,0,1,0,1,0,0,1,1,1,0,0],1.65);i.note(t.subWave===1?"\u9577\u69CD\u5408\u64CA\u3000\u30FB\u3000\u7A7A\u767D\u9375\u9583\u8EAB\u518D\u63A5 J":"\u524D\u92D2\u672B\u9663\u3000\u30FB\u3000O \u65BD\u653E\u5343\u672C\u6AFB")}else wl(i,4);break;case"camp":{if(i.t>=t.reinforce&&t.wavesLeft>0&&(t.wavesLeft--,t.reinforce=i.t+(n?12:17),An(i,"camp",t.wavesLeft%2?-8:8,-56,[0,1,0,0,1,0,0,1,0,0],1.72),i.note("\u6575\u71DF\u589E\u63F4\u3000\u30FB\u3000\u5347\u65D7\u53EF\u622A\u65B7\u63F4\u8ECD"),i.sound("order")),t.targets.some(s=>s.hp>0))break;if(t.progress=tx(i,He.camp,4.5,t.progress,e,5.3),t.progress>=1){t.gate=!0,t.phase="defend",t.defend=i.t,t.defendWaves=0,t.reinforce=i.t+.55,t.arrows=i.t+3,t.held=1,t.targets=[],t.rear=-25,i.note("\u596A\u65D7\u6210\u529F\u3000\u30FB\u3000\u963B\u64CB\u6700\u5F8C\u53CD\u653B",2),i.sound("flag"),i.heal(48),i.rewardFx(...He.camp);for(let s of i.enemies)s.squad!=="watch"&&(s.awake=!0)}break}case"defend":{!t.watch&&i.t>t.arrows&&Ld(i);let s=n?6:3,r=i.enemies.some(a=>a.squad==="defend"&&a.hp>0&&Zt(a,He.camp)<4),o=Zt(i,He.camp)<4.5;if(!o&&r?(t.pressure||(i.note("\u8ECD\u65D7\u544A\u6025\u3000\u30FB\u3000\u8FD4\u56DE\u91D1\u5708",2),i.sound("order")),t.pressure=!0,t.held=hu(0,t.held-e*.153),t.held<=0&&!t.retaking&&(t.retaking=!0,i.note("\u6575\u8ECD\u596A\u65D7\u3000\u30FB\u3000\u56DE\u5230\u5708\u5167\u91CD\u65B0\u5360\u9818",2.2),i.sound("loss"))):(t.pressure=!1,o&&!r&&(t.held=Nd(1,t.held+e*.23)),t.retaking&&t.held>=1&&(t.retaking=!1,i.note("\u8ECD\u65D7\u596A\u56DE"),i.sound("flag"))),t.progress=t.held,!t.retaking&&t.defendWaves<s&&i.t>=t.reinforce){if(t.defendWaves===s-1){for(let a of[-1,1])An(i,"defend",14*a,-44,[1,1,1,0,0,0,1,1,0,0,1,0,2,1,0,0,2,1],1.46);n||An(i,"defend",0,-55,[3,3,3,3,3,5])}else t.defendWaves%2===0?(An(i,"defend",-10,-54,[1,0,1,0,1,0,0,1,0,1,0,0],1.6),An(i,"defend",11,-53,[1,0,1,0,1,0,2,2,2,0],1.65)):(An(i,"defend",0,-56,[1,0,1,1,0,1,0,0,0,0,0,0,2,1,0,0,1,2],2.24),An(i,"defend",0,-39,[0,0,1,0,1,0,1,1,1,1,0,0],1.8));t.defendWaves++,t.reinforce=i.t+(n?12:9),i.note("\u53CD\u653B\u3000"+t.defendWaves+" \uFF0F "+s),i.sound("order")}!t.retaking&&t.defendWaves>=s&&!Ot(i,"defend")&&!Ot(i,"camp")&&(n?i.victory():ew(i));break}case"fork":{if(!t.east&&t.targets.some(s=>s.hp>0)&&i.x>9&&i.t>t.arrows){i.sound("drawBow"),t.arrows=i.t+5.5;for(let s of t.targets)if(s.hp>0)for(let r=-1;r<=1;r++)i.project(s.x,s.z,i.x+r*2.5,i.z+r*.65,1.46,11,1.61,!0)}if(!t.east&&!Ot(i,"east")&&!t.targets.some(s=>s.hp>0)&&(t.east=!0,t.route+="\u6771",i.note("\u6771\u6A13\u653B\u9677\u3000\u30FB\u3000\u8D64\u6A4B\u9F4A\u5C04\u505C\u6B62"),i.sound("flag"),i.rewardFx(...He.east),t.challenge===0&&(i.cooldowns[5]=0),i.heal(32)),!t.west&&!t.failed&&((Zt(i,He.west)<16||t.attackers)&&(t.attackers=1),t.attackers)){if(Ot(i,"west")>0)t.medicTimer=hu(0,t.medicTimer-e),t.medic=100*t.medicTimer/34,t.medicTimer||(t.failed=!0,i.note("\u6551\u63F4\u903E\u6642\u3000\u30FB\u3000\u88DC\u7D66\u5175\u64A4\u96E2"),i.sound("loss"));else if(t.rescued||(t.rescued=1,i.rewardFx(...He.west),i.heal(35),i.note("\u8B77\u9001\u88DC\u7D66\u5175\u3000\u30FB\u3000\u8DDF\u96A8\u9752\u8272\u6230\u65D7",2.35),i.sound("ally"),An(i,"ambush",-14,-96,[4,4,1,0,1,4,4,4,0,1,0,0],1.51)),iw(i,e))return}i.z<-106&&$g(i.x)<11.45&&tw(i);break}case"bridge":if(!t.east&&i.t>t.arrows&&Ld(i),!Ot(i,"guard")&&i.z<-112)if(t.patrol<2){t.patrol++,An(i,"guard",0,t.patrol===1?-139:-122,[3,1,1,3,1,3,1,1,3,3,1,3,0,0,4,4,1,1,2,2,5,2,2,5],1.85);for(let s of[-1,1])An(i,"guard",s*6,t.patrol===1?-115:-142,[4,4,0,1,1,4,1,4,1],1.48);i.note(t.patrol===1?"\u593E\u64CA\u3000\u30FB\u3000\u512A\u5148\u6253\u65B7\u865F\u4EE4":"\u6A4B\u982D\u89AA\u885B\u3000\u30FB\u3000\u84C4\u529B\u64CA\u7834\u76FE\u9663",2.03),i.sound("order")}else ex(i,6);break;case"gengaku":i.boss?!t.east&&i.t>t.arrows&&Ld(i):(t.bridgeWin=!0,t.phase="chest",i.clearDanger(),i.enemies.length=0,i.target=-1,i.move=null,i.inv=1,i.x=0,i.z=-129,i.face=ix,i.rewardFx(0,-134),t.challenge===2&&i.heal(999),i.note("\u7384\u5CB3\u6557\u9000\u3000\u30FB\u3000\u4E0A\u524D\u53D6\u5BF6",2.5),i.sound("treasure"));break;case"chest":Zt(i,[0,-134])<3.2&&(t.phase="toYard",i.spoils("\u8D64\u6A4B\u6230\u5229\u54C1"));break;case"toYard":nw(i);break;case"yard":{for(let[s,r]of[He.first,He.second].entries())t.flames[s]&&(t.seals[s]=tx(i,r,4.12,t.seals[s],e,4),t.seals[s]>=1&&(t.flames[s]=!1,i.rewardFx(...r),i.heal(24),i.sound("flag"),i.note((s?"\u6771":"\u897F")+"\u70FD\u706B\u5DF2\u7184\u3000\u30FB\u3000\u63F4\u8ECD\u6E1B\u4E00\u6CE2")));if(!Ot(i,"gate"))if(t.wave===0)t.wave=1,An(i,"gate",0,-193,[4,1,1,4,3,3,1,2,5,2,1,4,0,3,1,3,0,0],2.08),i.note("\u5929\u5B88\u89AA\u885B\u968A\u3000\u30FB\u3000\u51FA\u64CA");else if(t.wave===1){t.wave=2,t.wall=!0;for(let s of[-1,1])Jr(t,"gate",s*4.8,-196,1280,"\u9580\u9582");i.note("\u64CA\u7834\u5169\u5074\u9580\u9582\u3000\u30FB\u3000H \u84C4\u529B",2.5),i.sound("order")}else if(t.targets.some(s=>s.hp>0)){if(t.wave===2&&t.targets.some(s=>s.hp<=0)){t.wave=3;for(let s of[-1,1])An(i,"gate",s*10,-188,[4,4,4,1,0,0,1,1,3,3,0,4]);i.note("\u5167\u9580\u4F0F\u5175\u3000\u30FB\u3000\u5F8C\u65B9\u4F86\u8972",1.64)}}else t.wall?(t.wall=!1,i.note("\u57CE\u9580\u5DF2\u7834\u3000\u30FB\u3000\u9032\u5165\u5929\u5B88"),i.sound("doors"),i.rewardFx(0,-197)):i.z<-196&&$g(i.x)<9&&ex(i,7);break}case"ayano":if(!i.boss){i.victory();return}i.t>t.arrows&&t.wave<t.flames.filter(Boolean).length&&(An(i,"final",0,-234,[3,1,4,4,1,3,2,2,1,1,2,2]),t.arrows=i.t+26,t.wave++,i.note("\u70FD\u706B\u5F15\u4F86\u63F4\u8ECD"),i.sound("order"))}}function gi(i,e){let t=null,n=1e10;for(let s of i.enemies){if(s.hp<=0||e&&s.squad!==e)continue;let r=nx(s.x-i.x,s.z-i.z);r<n&&(t=s,n=r)}return t?[t.x,t.z]:null}function vs(i){let e=i.siege;if(!e)return null;let t=e.watch?"\u2713 \u9AD8\u53F0\u5F13\u9663\u5DF2\u7834":"\u652F\u7DDA\u3000\u64CA\u7834\u6771\u5074\u5F13\u968A\u3000\u5269 "+Ot(i,"watch")+" \u4EBA",n=c=>e.east?"\u2713 \u6771\u6A13\u5DF2\u5236\u58D3":c,s,r,o,a,l=Jl(i,300);switch(e.phase){case"vanguard":s="\u64CA\u6F70\u5148\u92D2\u3000"+Ot(i,"vanguard")+" \u4EBA",r="\u6309\u4F4F J \u4E94\u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u63A5 J",o=gi(i,"vanguard");break;case"spear":s="\u7A81\u7834\u69CD\u9663\u3000"+Ot(i,"spears")+" \u4EBA",r=t,o=gi(i,"spears");break;case"camp":if(l){s="\u6467\u6BC0\u589E\u63F4\u8ECD\u9F13\u3000"+e.targets.filter(c=>c.hp<=0).length+" \uFF0F 2",r="\u9760\u8FD1\u8ECD\u9F13\u3000\xB7\u3000\u9023\u65AC\u6216\u84C4\u529B\u7834\u58DE",o=[l.x,l.z],a=1-l.hp/l.maxHp;break}s="\u596A\u53D6\u8ECD\u65D7\u3000"+Math.floor(e.progress*100)+"%",r=Zt(i,He.camp)>4.5?t:i.enemies.some(c=>Zt(c,He.camp)<5.3)?"\u6E05\u9664\u5708\u5167\u5B88\u8ECD\uFF0C\u963B\u6B62\u6575\u65B9\u589E\u63F4":"\u7559\u5728\u91D1\u8272\u6230\u5708\u5167\u5347\u65D7",o=He.camp,a=e.progress;break;case"defend":s=e.retaking?"\u596A\u56DE\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":e.pressure?"\u56DE\u9632\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":"\u5B88\u4F4F\u8ECD\u65D7\u3000"+e.defendWaves+" \uFF0F "+(i.kind===0?6:3),a=e.held,r="\u53CD\u653B\u90E8\u968A\u3000"+(Ot(i,"defend")+Ot(i,"camp"))+" \u4EBA\u3000\xB7\u3000"+(e.watch?"\u7BAD\u96E8\u5DF2\u505C":"\u7576\u5FC3\u7BAD\u96E8"),o=e.pressure||e.retaking?He.camp:gi(i,"defend")||gi(i,"camp")||He.camp;break;case"fork":s="\u5317\u4E0A\u8D64\u6A4B\u3000\u6216\u5148\u652F\u63F4\u5169\u7FFC",r=(e.west?"\u2713 \u897F\u8DEF\u6551\u63F4":e.failed?"\u897F\u8DEF\u64A4\u9000":e.attackers?"\u6551\u63F4 "+Math.ceil(e.medicTimer)+" \u79D2\u3000\u5269 "+Ot(i,"west")+" \u4EBA":"\u897F\u8DEF\u6551\u63F4\u53D6\u5BF6")+"\u3000\uFF0F\u3000"+(e.east?"\u2713 \u6771\u6A13":"\u6771\u6A13\u65B7\u7BAD "+Ot(i,"east")),o=[0,-108],!e.west&&!e.failed&&e.rescued&&i.x<3?(s="\u8B77\u9001\u88DC\u7D66\u5175\u3000"+e.escortStep+" \uFF0F 2",r=Ot(i,"ambush")?"\u64CA\u9000\u4F0F\u5175\u3000\u5269 "+Ot(i,"ambush")+" \u4EBA":"\u9760\u8FD1\u9752\u8272\u8ECD\u65D7\u3000\xB7\u3000\u8DDF\u96A8\u88DC\u7D66\u5175",o=gi(i,"ambush")||e.escort):!e.west&&!e.failed&&i.x<-11?o=gi(i,"west")||e.escort:!e.east&&i.x>11&&(s=l?"\u7834\u58DE\u7BAD\u8ECA\u3000"+e.targets.filter(c=>!c.hp).length+" \uFF0F 2":"\u8085\u6E05\u7BAD\u6A13\u3000"+Ot(i,"east")+" \u4EBA",r=l?"\u9760\u8FD1\u7BAD\u8ECA\u4EE5 J \u9023\u65AC\u3000\xB7\u3000H \u84C4\u529B":"\u6B64\u8DEF\u653B\u9677\u5F8C\uFF0C\u8D64\u6A4B\u4E0D\u518D\u843D\u7BAD",o=l?[l.x,l.z]:gi(i,"east"),l&&(a=1-l.hp/l.maxHp));break;case"bridge":s="\u64CA\u7834\u6A4B\u9632\u3000"+Ot(i,"guard")+" \u4EBA",r=n("\u6771\u6A13\u9F4A\u5C04\u3000\xB7\u3000\u79FB\u51FA\u7D05\u5708"),o=gi(i,"guard")||He.bridge;break;case"gengaku":s="\u64CA\u6557\u7384\u5CB3",r="\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\u3000\xB7\u3000\u84C4\u529B H \u7834\u52E2",o=gi(i,"lord");break;case"chest":case"toYard":s="\u9818\u53D6\u8D64\u6A4B\u6230\u5229\u54C1",r="\u63A5\u8FD1\u5BF6\u7BB1\uFF0C\u9078\u64C7\u4E00\u4EF6\u5BF6\u7269",o=[0,-134];break;case"yard":{let c=e.flames.findIndex((u,h)=>u&&Zt(i,h?He.second:He.first)<4.5);s=Ot(i,"gate")?"\u64CA\u7834\u5B88\u9580\u90E8\u968A\u3000"+Ot(i,"gate")+" \u4EBA":"\u7A7F\u904E\u5317\u9580\uFF0C\u9032\u5165\u5929\u5B88",r=c>=0?"\u6E05\u9664\u706B\u53F0\u65C1\u6575\u5175\uFF0C\u7559\u5728\u5708\u5167\u7184\u706B":"\u652F\u7DDA\u3000\u7184\u6EC5\u70FD\u706B\u3000"+e.flames.filter(u=>!u).length+" \uFF0F 2",c>=0&&(a=e.seals[c]),o=gi(i,"gate")||[0,-199],!Ot(i,"gate")&&l&&(s="\u64CA\u7834\u9580\u9582\u3000"+e.targets.filter(u=>!u.hp).length+" \uFF0F 2",r="\u627E\u91D1\u8272\u9580\u9582\u3000\xB7\u3000\u653E\u958B\u65B9\u5411\u9375\u6309 J \u6216\u84C4\u529B H",o=[l.x,l.z],a=1-l.hp/l.maxHp);break}case"ayano":s="\u64CA\u6557\u7DBE\u4E43",r="\u53CD\u67B6\u6642\u505C\u624B\u3000\xB7\u3000\u6708\u8F2A\u65AC\u8EB2\u5165\u7F3A\u53E3",o=gi(i,"lord");break}return{title:s,sub:r,pos:Zr(i,o),progress:a}}var{max:Dt,min:xi,hypot:Dn,abs:ox,sin:vi,cos:yi,atan2:Wi,PI:Xi,floor:ni}=Math,ax=300,sw=()=>{},lx=1/60,fu=class{#e=.5;constructor(e={},t=sw){if(this.output=t,this.kind=e.kind??1,this.story=this.kind<2,this.bench=this.kind===3,this.practice=this.kind===4,this.trial=e.trial??0,this.manual=e.manual??0,this.difficulty=this.bench?1:e.difficulty??1,this.seed=e.seed??(this.bench?405:Math.floor(Math.random()*2**32)),this.enemies=[],this.projectiles=[],this.ground=[],this.after=[],this.fallen=[],this.nextId=0,this.x=0,this.z=0,this.face=Xi,this.t=0,this.mx=0,this.mz=0,this.air=0,this.walk=0,this.hp=120,this.extraLife=0,this.hurt=0,this.level=1,this.xp=0,this.kills=0,this.combo=0,this.best=0,this.strikes=0,this.last=-4,this.chain=0,this.lastMove=-4,this.prior=-1,this.cooldowns=Kn.map(()=>0),this.up=Kt.map(()=>0),this.story&&(this.up[[0,1,3][this.manual]]=1),this.bench&&(this.up=[2,2,2,2,1,1,1,0]),this.auto=[0,0,0,0],this.weapon=0,this.shift=0,this.charge=0,this.queuedSwap=!1,this.relay=0,this.perfect=0,this.perfectCount=0,this.inv=0,this.evadeUntil=0,this.target=-1,this.relics=[],this.rankAt=0,this.nextLevel=0,this.offer=[],this.notice=0,this.message="",this.caption="",this.move=null,this.buffer=null,this.attackGap=.55,this.bowGap=.5,this.modal="",this.dead=!1,this.stop=0,this.damage=0,this.ledger=pa(),this.checkpointDue=!1,this.checkpointName="",this.siege=null,this.huntAt=100,this.hunts=0,this.claimHunt=!1,this.tutorial=0,this.foot=0,this.dodgeStart=null,e.load){this.restore(e.load);return}if(this.story)sx(this),this.kind===1&&(this.siege.order=this.seed%6);else if(this.practice){if(this.trial===5){ya(this);return}this.z=this.trial===0?.54:4;let n=this.add(or[this.trial][2],0,-3,"trial");if(this.trial||(n.hp=n.maxHp=5e5),this.trial===1)for(let s of[-3,3])this.add(1,s,-3,"trial");this.trial>=3&&(this.target=n.id),this.note(or[this.trial][1],3.2)}else{if(e.carry){for(let n of["up","relics","level","hp","weapon","manual","extraLife"])this[n]=structuredClone(e.carry[n]);this.hp=this.cap}for(let n=0;n<ax;n++)this.spawn(!0);this.bench||this.note("\u7B2C\u4E00\u9663\u3000\u30FB\u3000\u6AFB\u4E4B\u5EAD")}}rand(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}get cap(){return 120+20*this.up[7]+this.extraLife}get threshold(){return this.story?9+this.level*3:18+this.level*9+ni(.34*Dt(0,this.level-34)**2)}get boss(){return this.enemies.find(e=>e.kind>=6&&e.hp>0)}get damageFactor(){return(1+.25*this.up[4]+.05*Dt(0,this.up[5]-10)+.09*Dt(0,this.up[6]-12))*(this.has(4)?1+.75*(1-this.hp/this.cap):1)}evolved(e){return this.up[e]>=2&&this.up[e+4]>=1}has(e){return this.relics.includes(e)}snapshot(){let{output:e,...t}=this;return JSON.parse(JSON.stringify(t))}restore(e){let{output:t}=this;Object.assign(this,structuredClone(e)),this.output=t,this.foot=Number.isFinite(this.foot)&&this.foot>=0&&this.foot<=.285?this.foot:0,this.ledger={...pa(),...this.ledger},this.checkpointDue=!1,this.move=null,this.buffer=null,this.charge=0,this.mx=this.mz=0,this.stop=0,this.inv=1.4}transmit(e,t={}){this.output({type:e,...t})}sound(e,t=null,n=1,s=1){this.bench||this.transmit("sound",{name:e,volume:n,rate:s,offset:t?t.x-this.x:0,depth:t?t.z-this.z:0,distance:t?Dn(t.x-this.x,t.z-this.z):0})}shake(e){this.bench||this.transmit("shake",{strength:e})}pulse(e,t,n,s){this.transmit("ring",{x:e,z:t,r:n,color:s})}rewardFx(e,t){this.pulse(e,t,5.4,16767847),this.transmit("burst",{x:e,z:t,color:16762414,count:14})}heal(e){this.hp=xi(this.cap,this.hp+e)}note(e,t=1.19){this.message=e,this.notice=t}clearDanger(){this.projectiles.length=this.after.length=this.ground.length=0,this.target=-1}add(e,t,n,s="army"){if(this.enemies.length>=ax&&!this.enemies.some(h=>h.hp<=0))return null;let r=Yt[e],o=r[1],a=e>=6,l=Math.round((o+(this.kind===2||this.bench?25*ni(this.t/30):0))*(a?[.72,1,1.39][this.difficulty]:[.86,1,1.22][this.difficulty])),c=e===3?48:e===6?252:e===7?228:0,u={id:this.nextId++,kind:e,x:t,z:n,squad:s,y:0,angle:Wi(this.x-t,this.z-n),vx:0,vy:0,vz:0,hp:l,maxHp:l,speed:r[2]*(.86+this.rand()*.24),walk:this.rand(),walking:!1,stun:0,flash:0,action:null,frost:0,broken:0,mark:0,fire:0,buff:0,inv:0,automatic:0,exposed:0,relocate:0,drift:0,calls:0,delay:.36+this.rand()*.85,cycle:a?0:ni(this.rand()*6),awake:!1,rage:!1,maxPoise:c,poise:c};return Zi(this,u),this.enemies.push(u),u}spawn(e){let t=this.rand()*Xi*2,n=e?5.7+Math.sqrt(this.rand())*25:18+this.rand()*12,s=(e?0:this.x)+vi(t)*n,r=(e?0:this.z)+yi(t)*n;Dn(s,r)>32&&(s=vi(t)*31,r=yi(t)*31,Dn(this.x-s,this.z-r)<10&&(s*=-1,r*=-1));let o=[0,0,1,0,2,0,1,0,3,0,0,4,1,0,0,5,1,0,0,0];if(this.kind===2&&this.t>=this.huntAt&&!this.boss){let l=6+this.hunts%2,c=this.add(l,s,r,"hunt");c.maxHp=c.hp=Math.round(Yt[l][1]*(.97+this.t/186)*1.18),c.awake=!0,c.delay=1.13,this.huntAt=this.t+129,this.note("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000"+Yt[l][0],2.1),this.sound("challenge");return}let a=this.add(o[this.nextId%o.length],s,r);this.kind===2&&!e&&this.t>112&&this.nextId%14===2&&(a.elite=!0,a.hp=a.maxHp=ni(a.hp*(1.88+this.t/360)),a.speed*=1.21)}project(e,t,n,s,r,o,a,l){this.projectiles.push({fromX:e,fromZ:t,x:n,z:s,r,power:o,duration:a,time:0,loft:l,done:!1})}breakGuard(e,t=2.7){e.broken>0||(e.action=null,e.broken=t,e.poise=0,e.stun=0,this.ledger.breaks++,this.sound("shatter",e,.86),this.shake(.25),this.pulse(e.x,e.z,2.56,16759890),this.transmit("burst",{x:e.x,z:e.z,color:16768880,count:11}),e.kind>=6&&(this.note("\u7834\u52E2\u3000\u30FB\u3000\u50B7\u5BB3\u63D0\u5347",1.63),this.heal(6)),this.has(2)&&this.heal(12))}injure(e,t,n){if(!(this.hp<=0||this.bench)){if(this.evadeUntil>this.t&&!this.perfect){this.perfect=.93,this.perfectCount++,this.cooldowns[6]=.12,this.sound("parry"),this.note("\u5B8C\u7F8E\u9583\u907F\u3000\u30FB\u3000J \u5C45\u5408",1.17),this.pulse(this.x,this.z,4.7,8256255),this.stop=.065,this.has(3)&&this.after.push({x:this.x,z:this.z,at:this.t+.37,power:145,r:7,color:9434367});return}if(!(this.inv>0||this.air>.29)){if(e=Math.round((e+(this.kind===2?ni(this.t/60)*2:0))*[.65,1,1.34][this.difficulty]),this.hp=this.practice?Dt(1,this.hp-e):Dt(0,this.hp-e),this.ledger.incoming+=e,this.ledger.injuries++,this.wound={amount:e,until:this.t+2.5,name:(t?.kind!=null?Yt[t.kind][0]+"\u30FB":"")+(Kr[n]?.[0]||"\u7BAD\u96E8"),key:n},this.hurt=.89,this.inv=.73,this.shake(.26),this.blowAngle=Number.isFinite(t?.x)&&Number.isFinite(t?.z)?Wi(t.x-this.x,t.z-this.z):this.face,this.sound(n==="arrow"?"arrowHit":"thump",null,1,.76),n==="charge"||n==="quake"||n==="counter"){this.move=null,this.charge=0,this.buffer=null;let s=Wi(this.x-t.x,this.z-t.z);this.x+=vi(s)*2.3,this.z+=yi(s)*2.3,Zi(this,this)}this.transmit("damage",{x:this.x,z:this.z,amount:-e,color:16748966})}}}hit(e,t,n=0,s=0,r={}){if(!e||e.hp<=0||e.inv>0)return 0;let o=e.x-this.x,a=e.z-this.z,l=Dn(o,a)||.001,{manual:c=!1,breakPower:u=0,element:h=!1,freeze:f=!1,punish:d=!1}=r,p=e.kind>=6,g=e.kind===3||e.kind===6,m=-(o*vi(e.angle)+a*yi(e.angle))>.24*l;if(p&&!c){if(e.automatic>0)return 0;e.automatic=.195}if(e.action?.key==="counter"&&e.action.warning&&c&&l<5.5)return e.action=null,e.delay=.69,e.inv=.4,this.pulse(e.x,e.z,5.4,13537535),this.note("\u6575\u5C07\u53CD\u67B6\u3000\u30FB\u3000\u6536\u5200\u7B49\u5019"),this.injure(26,e,"counter"),this.sound("parry",e),0;let x=g&&m&&e.broken<=0&&!h&&e.maxPoise>0,y=t*this.damageFactor;if(e.maxPoise>0&&e.broken<=0&&(e.poise-=c?u*(p&&!d?e.action?.warning?.58:.91:1):p?.81:2.1,e.poise<=0&&(this.breakGuard(e,p?2.48:3.2),x=!1)),x&&(y*=e.kind===3?.12:.4,c&&(this.sound("shield",e,.76),this.guardAt=this.t,this.guardId=e.id)),p?(c||(y*=.36),e.broken>0?y*=1.5:d||e.exposed>0?y*=1.14:e.action?.warning?y*=.4:y*=.72):e.broken>0&&(y*=1.68),p&&e.action?.key==="guard"&&(y*=.62),y=Dt(1,Math.round(y)),e.hp=this.course?Dt(1,e.hp-y):e.hp-y,e.flash=.088,e.awake=!0,this.damage+=y,c?this.ledger.manual+=y:this.ledger.assist+=y,c&&(this.lastDamage=(this.lastDamage||0)+y),e.kind===7&&e.hp<=e.maxHp*.5&&e.hp>0&&!e.rage){e.rage=!0,e.cycle=0,e.action=null,e.delay=.86,e.broken=0,e.poise=e.maxPoise,e.inv=.81,e.relocate=.57,e.drift=1,this.note("\u6727\u6708\u958B\u773C\u3000\u30FB\u3000\u6B98\u5F71\u4EA4\u53C9\u65AC",2.31);let S=this.target===e.id;this.clearDanger(),S&&(this.target=e.id),this.pulse(e.x,e.z,11,13081855),this.sound("challenge"),this.transmit("phase",{kind:e.kind})}return!p&&!x&&(e.stun=c?.385:.245,e.action=null,e.vx=o/l*n,e.vz=a/l*n,e.vy=Dt(e.vy,s),f&&(e.frost=f),this.practice&&(this.trial===0||this.course)&&(e.vx*=.14,e.vz*=.14)),this.last=this.t,this.combo++,this.best=Dt(this.best,this.combo),this.transmit("impact",{x:e.x,y:e.y+1.15,z:e.z,color:x?8899327:16756050,amount:y,manual:c,boss:p}),e.hp<=0&&(e.squad==="hunt"&&(this.hunts++,this.claimHunt=!0,this.heal(46),this.huntAt=Dt(this.t+47,this.huntAt)),this.fallen.push({kind:e.kind,x:e.x,y:e.y,z:e.z,a:e.angle,vx:o/l*(4+n*.36),vz:a/l*(4+n*.36),vy:4.13+s*.35,age:0}),this.fallen.length>125&&this.fallen.shift(),this.kills++,this.xp+=e.kind===5?3:p?5:1,this.kills%10===0&&this.heal(xi(16,this.up[7]*2)),this.has(2)&&this.kills%6===0&&this.heal(6),e.id===this.target&&(this.target=-1),this.story&&e.kind===5&&(this.heal(9),this.sound("pickup",e))),y}nearest(e=10,t=!1,n=!1){let s=null,r=e;for(let o of this.enemies){if(o.hp<=0)continue;let a=Dn(o.x-this.x,o.z-this.z);if(t&&o.kind>=6&&a<e)return o;let l=a;if(n&&Number.isFinite(this.cameraYaw)){let c=-(o.x-this.x)*vi(this.cameraYaw)-(o.z-this.z)*yi(this.cameraYaw);if(c<-.48)continue;l+=(1-c/Dt(.001,a))*2.2}l<r&&(r=l,s=o)}return s}toggleLock(){let e=this.target>=0?null:this.nearest(32,!0);this.target=e?.id??-1,this.note(e?"\u9396\u5B9A\u3000\u30FB\u3000"+Yt[e.kind][0]:"\u81EA\u7531\u7784\u6E96"),this.sound("select",null,.52)}cycleLock(){let e=this.enemies.filter(s=>s.hp>0&&Dn(s.x-this.x,s.z-this.z)<26).sort((s,r)=>Wi(s.x-this.x,s.z-this.z)-Wi(r.x-this.x,r.z-this.z));if(!e.length)return;let t=e.findIndex(s=>s.id===this.target),n=e[(t+1)%e.length];this.target=n.id,this.note("\u9396\u5B9A\u3000\u30FB\u3000"+Yt[n.kind][0],.88),this.sound("select",null,.42)}swap(){if(this.shift>0)return;if(this.move&&!this.move.fired){this.queuedSwap=!0;return}this.weapon=1-this.weapon,this.shift=.39,this.charge=0,this.sound("sheathe",null,.79,this.weapon?.82:1.24);let e=this.t-this.lastMove<1.4&&this.prior!==6&&this.lastConfirmed===this.lastMove;e&&(this.relay=.81,this.move=null,this.cooldowns[0]=0,this.buffer={id:0,until:this.t+.41}),this.note(this.weapon?e?"\u8599\u5200\u3000\u30FB\u3000\u56DE\u62C9":"\u63DB\u6B66\u3000\u30FB\u3000\u8599\u5200":e?"\u592A\u5200\u3000\u30FB\u3000\u62D4\u65AC":"\u63DB\u6B66\u3000\u30FB\u3000\u592A\u5200")}press(e){if(!(this.modal||this.bench||e<0||e>7)){if(e===7){this.cooldowns[7]<=.04&&(!this.move||this.move.fired)&&(this.charge=.001,this.move=null,this.sound("charge"));return}e===0&&this.buffer&&[1,2,6].includes(this.buffer.id)?this.buffer.queueStrike=!0:this.cooldowns[e]<.34&&(this.buffer={id:e,until:this.t+(e===0?.58:.34)})}}release(e){e===7&&this.charge>0&&(this.buffer={id:7,until:this.t+.36,charge:xi(1,this.charge/.81)},this.charge=0)}attack(e){let t=this.enemies.find(f=>f.id===this.target&&f.hp>0),n=this.face,s=!1;if((this.mx||this.mz)&&(e===6||!t))n=Wi(this.mx,this.mz);else if(e!==6){let f=this.nearest(10,!1,!0),d=Jl(this,f?Dn(f.x-this.x,f.z-this.z)+.35:10),p=t||d||f||Number.isFinite(this.cameraYaw)&&this.nearest(6);p&&(n=Wi(p.x-this.x,p.z-this.z),s=Number.isFinite(this.cameraYaw)&&!t&&ox(Rd(n-this.cameraYaw-Xi))>.95)}this.face=n;let r=e===0&&this.relay>0,o=e===0&&!r&&this.t-this.lastMove<.92&&[1,2,6].includes(this.prior)?this.prior:-1;e===0&&(this.chain=this.t-this.lastMove>1||o>=0?1:this.chain%5+1),this.lastMove=this.t,this.prior=e,this.lastInput=e,this.lastDamage=0;let a=r?this.weapon?14:15:e===7?10:jg(e,this.chain,o),l=ln[a][2]*(this.weapon&&e===0?1.19:1)/(e===0?xi(2.25,1+.12*this.up[5]):1),c=this.buffer?.charge||0,u=e===7?.07+.277*c:0;this.move={id:e,a:n,follow:o,clip:a,duration:l,remain:l*(1-u),fired:!1,turnToTarget:s,relay:r,charge:c},this.cooldowns[e]=e===0?l:Kn[e][2]/(1+.14*this.up[5]),r&&(this.relay=0),(e===6||e===2||e===5)&&(this.inv=Dt(this.inv,e===2?.234:e===6?.322:l+.1)),e===1&&(this.air=0,this.inv=Dt(this.inv,.29)),e===6&&(this.evadeUntil=this.t+.181,this.perfect=0,this.charge=0),e===5&&(this.note("\u5967\u7FA9\u3000\u30FB\u3000\u5343\u672C\u6AFB"),this.transmit("cutin"));let h=e===6?"step":e===2?"dash":e===5?"draw":e===7?"rival":o===6?"unsheathe":this.weapon?"heavyAir":"cutAir";this.sound(h,null,e===0?.59:.68,e===0?(this.weapon?.75:1.04)+this.chain*.063:e===5?.77:1.16)}strike(e){let{id:t,a:n,follow:s,relay:r,charge:o}=e,[,,,a,l,c,u]=Kn[t],h=t===0&&this.chain===5&&s<0&&!r,f=[16748209,16766589,7597823,14060031,5694975,16742319,8519612,16766811][t];this.weapon&&(a*=1.27,l=xi(Xi,l*1.34),c*=.95),a*=1+.12*xi(12,this.up[6]),s===1&&(c*=2.5,a*=1.5,l=Xi,u=12,this.air=.15,this.note("\u98DB\u71D5\u6D3E\u751F \u30FB \u589C\u6AFB")),s===2&&(c*=2,a*=1.75,l=Xi,u=9,this.note("\u7A7F\u96F2\u6D3E\u751F \u30FB \u56DE\u5929")),s===6&&(c*=this.perfect>0?5:3,a*=1.65,u=14,this.note(this.perfect>0?"\u6975\u610F \u30FB \u8FD4\u6AFB\u5C45\u5408":"\u9583\u8EAB\u6D3E\u751F \u30FB \u5C45\u5408"),this.has(5)&&this.projectiles.some(m=>Dn(m.x-this.x,m.z-this.z)<=a)&&(this.projectiles=this.projectiles.filter(m=>Dn(m.x-this.x,m.z-this.z)>a),this.cooldowns[5]=0,this.sound("parry"),this.pulse(this.x,this.z,a,10738431),this.after.push({x:this.x,z:this.z,at:this.t+.17,power:180,r:19,color:12881151})),this.manual===2&&this.after.push({x:this.x,z:this.z,at:this.t+.21,power:97,r:a,color:14124031})),h&&(l=Xi,c*=2,u=10,a*=1.35),r&&(l=Xi,c*=this.weapon?2:3.67,a*=1.53,u=this.weapon?-21:11),t===7&&(c*=.76+o*2.15,a*=.84+o*.46,u=8+o*7);let d=s===6?7012351:r?9039816:s>=0?16759640:f;this.transmit("slash",{x:this.x,z:this.z,a:n,r:a,w:l,color:d,id:t,chain:this.chain}),(t>=3||h||r||s===1)&&this.pulse(this.x,this.z,a,d),(t===4||t===5)&&this.sound("storm",null,.78),t===5&&(this.sound("blast",null,.9,.91),this.transmit("petalStorm",{x:this.x,z:this.z,r:a})),t===3&&this.sound("dash",null,.53,.76),t===2&&this.has(1)&&this.ground.push({x:this.x,z:this.z,a:n,until:this.t+3,next:this.t});let p=rm(this,n,a,l,c,t===7?90+o*51:h?57:0),g=0;for(let m of this.enemies){if(m.hp<=0||!ou(m.x-this.x,m.z-this.z,n,a,l))continue;(t===4||t===5)&&p<15&&this.transmit("lightning",{x:m.x,z:m.z,color:f});let x=c;t===2&&(m.mark=2.35),t===7&&this.up[2]&&(m.fire=5.4),h&&m.fire>0&&(m.fire=0,this.after.push({x:m.x,z:m.z,at:this.t+.08,power:85+22*this.up[2],r:4,color:16742964})),s===2&&m.mark>0&&this.up[1]&&(x+=61+21*this.up[1],this.transmit("lightning",{x:m.x,z:m.z,color:8186623}),m.mark=0),s===1&&m.y>0&&this.up[0]&&(x+=47+12*this.up[0],m.vy=-16);let y=h?this.has(0)?126:42:t===7?24+o*94:t===5?84:t===0?s>=0?27:8:25,S=this.hit(m,x,u,t===1?10.4:h||t===3?5:0,{manual:!0,breakPower:y,punish:r||s===6&&this.perfect>0||t===7&&o>=.88,element:t===4||t===5,freeze:s===6&&this.perfect>0&&this.up[3]?1.76:0});S>0&&(p++,g=Dt(g,S))}p&&(r&&this.ledger.links++,t===7&&o>=.88&&this.ledger.heavy++,h&&this.ledger.cuts++,this.course&&dm(this,e,h),this.lastConfirmed=this.lastMove,this.strikes++,this.shake(t===5?.39:t===0&&!h?.127:.26),this.stop=this.bench?0:this.guardAt===this.t?.046:t===0?h||s>=0?.057:.024:t===5?.099:.057,this.sound("clash",null,this.guardAt===this.t?.25:.63,.87+this.rand()*.3),this.weapon&&(r||h)&&this.sound("surge",null,.6,.95),this.sound("thump",null,h||s>=0?.73:.47,h?.84:1.14),p>2&&g>0&&this.transmit("damage",{x:this.x,z:this.z-1.5,amount:g,n:p,color:d}))}burst(e,t,n,s,r,o=0){this.pulse(e,t,n,r);for(let a of this.enemies)a.hp>0&&Dn(a.x-e,a.z-t)<n&&this.hit(a,s,4,0,{freeze:o,element:!0})}get blades(){return this.up[0]?xi(16,(2+ni(this.up[0]/2))*(this.evolved(0)?2:1)):0}passives(e){for(let t of this.after)this.t>=t.at&&(this.burst(t.x,t.z,t.r,t.power,t.color),this.sound("parry",null,.29));this.after.length&&(this.after=this.after.filter(t=>this.t<t.at));for(let t of this.ground)if(this.t>=t.next){t.next=this.t+.51;for(let n=0;n<4;n++)this.burst(t.x-vi(t.a)*n*1.7,t.z-yi(t.a)*n*1.7,1.76,23,6799103)}this.ground.length&&(this.ground=this.ground.filter(t=>this.t<t.until));for(let t=0;t<4;t++){let n=this.up[t];if(!(!n||(this.auto[t]-=e)>0))if(this.auto[t]=Dt(.106,[.17,2.2,3.4,4][t]/(1+.14*this.up[5])),t===0){let s=this.blades;for(let r=0;r<s;r++){let o=this.t*3.2+Xi*2*r/s,a=this.x+vi(o)*3.65,l=this.z+yi(o)*3.65;for(let c of this.enemies)c.hp>0&&Dn(c.x-a,c.z-l)<1.4&&this.hit(c,14+n*10,1)}}else if(t===1||t===2){let s=o=>Dn(o.x-this.x,o.z-this.z),r=this.enemies.filter(o=>o.hp>0&&s(o)<16).sort((o,a)=>(t===1?+(a.mark>0)-+(o.mark>0):0)||s(o)-s(a));if(!r.length){this.auto[t]=.26;continue}if(this.sound(t===1?"spark":"flare",null,t===1?.34:.23,t===1?1.47:1.27),t===1)for(let o of r.slice(0,xi(20,2+n+(this.evolved(1)?3:0))))this.transmit("lightning",{x:o.x,z:o.z,color:7727871}),this.hit(o,45+30*n+(o.mark>0?80:0),2,0,{element:!0});else{let{x:o,z:a}=r[0],l=xi(18,3+.55*n)*(this.evolved(2)?2:1);this.burst(o,a,l,50+25*n,16737314),this.transmit("burst",{x:o,z:a,color:16744241,count:12})}}else this.sound("crystal",null,.38,.91),this.burst(this.x,this.z,xi(27,4+n),(this.evolved(3)?65:15)*n,6998783,xi(4.1,1+n*.25))}}offerCards(e,t=e.length){this.offer=[];for(let n=0;n<3;n++)this.offer.push(e.splice(ni(this.rand()*(n?e.length:t)),1)[0])}upgrade(){this.rankAt=0,this.nextLevel=this.t+4.5,this.xp-=this.threshold,this.level++,this.offerCards(Kt.map((e,t)=>t),4),this.modal="upgrade",this.sound("bell",null,.52)}spoils(e){this.offerCards(Zn.map((t,n)=>n).filter(t=>!this.has(t))),this.modal="spoils",this.caption=e,this.sound("treasure")}pick(e){if(!["upgrade","spoils"].includes(this.modal)||!Number.isInteger(e)||e<0||e>=this.offer.length)return;let t=this.offer[e];if(this.modal==="upgrade"){let n=this.evolved(t%4);this.up[t]++,t===7&&this.heal(45),t<4&&(this.auto[t]=0);let s=!n&&this.evolved(t%4);this.sound(s?"evolve":"bell",null,s?.72:.38,s?1:1.58),this.note(s?"\u9032\u5316\u3000\u30FB\u3000"+Kt[t%4][3]:Kt[t][1]+"\u3000\u30FB\u3000"+this.up[t]+" \u968E")}else this.relics.push(t),this.note("\u7372\u5F97\u3000\u30FB\u3000"+Zn[t][0]),this.sound("pickup"),this.siege&&this.siege.drops.push(t),this.transmit("acquire",{k:t}),this.siege&&(this.checkpointDue=!0,this.checkpointName=this.siege.phase==="fork"?"\u897F\u8DEF\u88DC\u7D66\u7AD9":"\u8D64\u6A4B\u6230\u5229\u54C1");this.inv=Dt(this.inv,.77),this.offer=[],this.modal="",this.buffer=null,this.charge=0}victory(){this.modal!=="win"&&(this.modal="win",this.clearDanger(),this.sound("flag"),this.transmit("win"))}step(e,t={}){if(this.modal)return;this.t+=e,this.inv-=e,this.air=Dt(0,this.air-e),this.hurt=Dt(0,this.hurt-e*2.7),this.notice-=e,this.shift=Dt(0,this.shift-e),this.relay=Dt(0,this.relay-e),this.perfect=Dt(0,this.perfect-e),this.t-this.last>1.85&&(this.combo=0);for(let p=0;p<this.cooldowns.length;p++)this.cooldowns[p]=Dt(0,this.cooldowns[p]-e);let n=t.x||0,s=t.z||0;this.bench&&(n=yi(this.t*.95),s=-vi(this.t*.95));let r=Dt(1,Dn(n,s));this.mx=n/r,this.mz=s/r,this.cameraYaw=t.cameraYaw,this.move&&this.move.remain<=0&&(this.move=null),this.move?.id===0&&this.move.fired&&this.move.remain<.012&&t.slash&&!this.buffer&&!this.bench&&(this.move=null,this.cooldowns[0]=0),this.queuedSwap&&(!this.move||this.move.fired)&&(this.queuedSwap=!1,this.swap()),this.buffer?.until<this.t&&(this.buffer=null);let o=this.buffer?.id??(t.slash?0:-1);this.charge>0&&(this.charge+=e,this.charge>=.81&&this.charge-e<.81&&(this.sound("parry",null,.4),this.pulse(this.x,this.z,2.4,16770969)),o!==6&&(o=-1)),this.bench&&(o=[5,4,3,2,1,0].find(p=>this.cooldowns[p]<=0&&(p!==5||this.t>4))??-1),o>=0&&this.cooldowns[o]<=0&&(!this.move||!this.bench&&this.move.fired&&(o===6||this.move.id===0&&o>0))&&(this.attack(o),this.buffer=this.buffer?.queueStrike?{id:0,until:this.t+.56}:null);let a=this.mx||this.mz;if(this.target>=0){let p=this.enemies.find(g=>g.id===this.target);!p||p.hp<=0||Dn(p.x-this.x,p.z-this.z)>37?this.target=-1:this.move||(this.face=Wi(p.x-this.x,p.z-this.z))}this.target<0&&!this.move&&(Number.isFinite(t.cameraYaw)?this.face=Kg(t.cameraYaw,this.mx,this.mz):a&&(this.face=Wi(this.mx,this.mz)));let l=this.move?1-this.move.remain/this.move.duration:0,c=this.move?.id===0?.72+1.82*Math.cos(Xi*l)**2:3.15,u=Wi(this.mx,this.mz)-this.face,h=Number.isFinite(t.cameraYaw)?7.95/(1+.48*ox(vi(u))+.235*Dt(0,-yi(u))):7.95,f=this.charge>0?3.1:this.move?c:h;if(this.x+=f*this.mx*e,this.z+=f*this.mz*e,a&&!this.move){let p=Sd(vi(u),yi(u),this.charge>0);this.foot-=e,this.foot<=0&&(this.foot=.285,this.#e=this.rand());let g=this.walk;if(this.walk+=e*f*Dn(this.mx,this.mz)/p,g===0||ni(2*(g+.104))!==ni(2*(this.walk+.104))){let m=this.story&&this.z<-110&&this.z>-150;this.sound(m?"walkWood":"walkStone",null,m?.185:.152,(m?.73:.98)+this.#e*.24)}}if(this.move){let p=this.move;p.remain-=e;let g=1-p.remain/p.duration,m=p.id===6?26:p.id===2&&g<.61?24:p.id===0?(Td(g)-Td(g-e/p.duration))*p.duration*3/e:0;this.x+=vi(p.a)*m*e,this.z+=yi(p.a)*m*e,Zi(this,this),!p.fired&&g>=ln[p.clip][3]&&(p.fired=!0,p.id===1&&(this.air=.69),p.id!==6?this.strike(p):this.pulse(this.x,this.z,1.57,16777215)),(p.id===6||p.id===2)&&g<.76&&this.transmit("dash",{x:this.x,z:this.z,a:p.a})}Zi(this,this),this.passives(e),Wg(this,e);let d=0;for(let p=this.enemies.length-1;p>=0;p--)this.enemies[p].hp<=0&&(this.enemies.splice(p,1),d++);if(!this.story&&!this.practice)for(let p=0;p<d;p++)this.spawn(!1);this.course?pm(this):this.practice&&!this.enemies.length&&this.victory();for(let p=this.fallen.length-1;p>=0;p--){let g=this.fallen[p];g.age+=e,g.x+=g.vx*e,g.z+=g.vz*e,g.y+=g.vy*e,g.vy-=17*e,g.age>.68&&this.fallen.splice(p,1)}if(this.hp<=0){this.dead=!0,this.modal="loss",this.sound("loss");return}this.story&&(rx(this,e),em(this)),this.claimHunt&&!this.modal&&(this.claimHunt=!1,this.relics.length<=3?this.spoils("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000\u6230\u5229\u54C1"):(this.xp+=this.threshold,this.note("\u8FFD\u7375\u6210\u529F\u3000\u30FB\u3000\u984D\u5916\u5F37\u5316"))),this.kind===2&&ni((this.t-e)/30)<ni(this.t/30)&&this.note("\u7B2C "+(1+ni(this.t/30))+" \u9663\u3000\u30FB\u3000\u6575\u8ECD\u589E\u63F4"),!this.modal&&!this.bench&&!this.practice&&this.xp>=this.threshold&&(this.rankAt||(this.rankAt=Dt(this.t+.72,this.nextLevel)),this.t>=this.rankAt&&this.upgrade())}};var Tl=(i,e,t)=>i+(e-i)*t,cx=(i,e,t)=>(i+(e-i+1)%1*t)%1;function rw(i,e,t){if(!i||t>=1||e.win)return e;let n=i.index===e.index&&i.weapon===e.weapon,s=cx(i.cycle,e.cycle,t),r=e.index===1?s:e.index===0?n?cx(i.u,e.u,t):e.u:n&&i.u<=e.u?Tl(i.u,e.u,t):e.u;return{...e,t:Tl(i.t,e.t,t),x:Tl(i.x,e.x,t),z:Tl(i.z,e.z,t),air:Math.abs(e.air-i.air)<.1?Tl(i.air,e.air,t):e.air,cycle:s,u:r}}function hx(i){let e=0,t=null,n=null;function s(){e=0,t=n=null}function r(o,a,l,c){for(e+=a;!o.modal;){if(o.stop>0){let h=Math.min(o.stop,e);if(o.stop-=h,e-=h,o.stop>0)break}if(e+1e-10<i)break;e=Math.max(0,e-i),t=n??kr(o),n=null;let u=o.move?.fired;o.step(i,l),o.checkpointDue&&c(o),o.stop>0&&(n=kr(o),!u&&o.move?.fired&&n.index===o.move.clip&&(n.u=ln[n.index][3]))}return o.modal?(s(),kr(o)):n||rw(t,kr(o),e/i)}return{advance:r,reset:s}}var Ws=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Br(i,e){if(e<-19&&e>-37&&i>6&&i<21)return 1.27*Ws(6,12,i)*(1-Ws(18,21,i))*Ws(19,24,-e)*(1-Ws(32,37,-e));if(e<-154&&e>-193){let t=Math.abs(i);return 1.38*Ws(8,15,t)*(1-Ws(23,27,t))*Ws(154,162,-e)*(1-Ws(184,193,-e))}return 0}var ux=`
float riseAt(vec2 p) {
 float x=p.x;
 float d=-p.y;
 if(d>19.&&d<37.&&x>6.&&x<21.)return 1.27*smoothstep(6.,12.,x)*(1.-smoothstep(18.,21.,x))*smoothstep(19.,24.,d)*(1.-smoothstep(32.,37.,d));
 if(d>154.&&d<193.)return 1.38*smoothstep(8.,15.,abs(x))*(1.-smoothstep(23.,27.,abs(x)))*smoothstep(154.,162.,d)*(1.-smoothstep(184.,193.,d));
 return 0.;
}
`;function du(i,e,t){let n=i.attributes.position;for(let s=0;s<n.count;s++)n.setZ(s,Br(n.getX(s)+e,t-n.getY(s)));return i.computeVertexNormals(),i}var{sin:ow,cos:aw,PI:lw,abs:cw,pow:fx}=Math,Al=1775664,dx=3684691,Zo=14261077,Xs=5317941,Dd=6382982,Ud=new Map;function Ko(i,e,t,n,s,r,o=1){Ud.has(r)||Ud.set(r,new Te(r));let a=Ud.get(r);for(let l of[e,t,n,e,n,s])i.p.push(...l),i.c.push(a.r*o,a.g*o,a.b*o)}function px(i,e,t,n,s,r,o,a){let l=o?24:10;for(let c=0;c<4;c++){let u=c*lw*.5,h=ow(u),f=aw(u),d=c%2?.696:.868,p=c%2?.868:.696,g=(y,S,b=0,w=1)=>{let _=(1-(a?.81:.476)*S)*w,v=y*d*s*_,M=p*s*_,R=(.027+.048*fx(cw(y),4.4))*(1-S)+(.17+(a?.128:0))*fx(S,1.6);return[e+v*f+M*h,t+r*(R+b),n+M*f-v*h]},m=[1.19,.83,.71,1.01][c];for(let y=0;y<l;y++){let S=-1+y*2/l,b=S+2/l,w=o?4:2;for(let _=0;_<w;_++){let v=_/w,M=(_+1)/w;Ko(i,g(S,v),g(b,v),g(b,M),g(S,M),dx,m*(.85+.085*_+y%2*.083))}if(Ko(i,g(S,0,-.035),g(b,0,-.035),g(b,0),g(S,0),Al,m),o){Ko(i,g(S,0,.001,1.001),g(b,0,.001,1.001),g(b,0,.007,1.001),g(S,0,.007,1.001),Dd,m);let _=S+.007;if(Ko(i,g(S,0,.005),g(_,0,.005),g(_,.56,.014),g(S,.56,.014),Dd,.75*m),Ko(i,g(S,.56,.014),g(_,.56,.014),g(_,1,.006),g(S,1,.006),Dd,.67*m),y%2===0){let v=g(S,0,-.017,1.001);i.box(y%6===0?Zo:7426394,...v,.014*r,.013*r,.007*r,0,u)}}Ko(i,g(S,0,-.04,.68),g(b,0,-.04,.68),g(b,0,-.035),g(S,0,-.035),3612467,m)}let x=g(1,0,.018);i.box(Zo,...x,.018*r,.066*r,.02*r,0,u,.18),(a||o)&&i.solid("rock",Zo,x[0],x[1]+.043*r,x[2],.022*r,.042*r,.022*r,.24,u,.29)}if(a){i.box(dx,e,t+.296*r,n,s*.385,.049*r,s*.29);for(let c of[-1,1])i.box(Al,e+s*c*.19,t+.33*r,n,s*.22,.046*r,s*.157,0,0,.21*c),i.solid("rock",Zo,e+s*c*.267,t+.399*r,n,.024*r,.083*r,.039*r,0,0,-.29*c)}}function El(i,e,t,n,s,r){let o=r>=6.05;for(let a=0;a<s;a++){let l=r*(1-.088*a),c=t+a*r*.392;i.box(14073516,e,c+.156*r,n,l*1.24,.332*r,l*.98),i.box(3745085,e,c+.211*r,n,l*1.269,.159*r,l*1.024),i.box(Xs,e,c+.116*r,n,l*1.304,.027*r,l*1.052),i.box(Al,e,c+.29*r,n,l*1.39,.028*r,l*1.093);for(let u of[-1,1]){for(let h=-4;h<=4;h++){let f=(h+a*3)%5!==0;i.glow(f?16759149:13857101,e+l*h*.129,c+.215*r,n+u*l*.517,l*.09,.089*r,.048),i.glow(f?16756316:12543049,e+u*l*.638,c+.215*r,n+l*h*.104,.048,.084*r,l*.069),o&&(i.box(Xs,e+l*h*.129,c+.215*r,n+u*(l*.517+.038),l*.0057,.091*r,.037),i.box(Xs,e+u*(l*.638+.038),c+.215*r,n+l*h*.104,.037,.086*r,l*.0057))}if(o){for(let h of[-1,1])i.box(Xs,e,c+(.215+h*.018)*r,n+u*(l*.517+.041),l*1.207,.0041*r,.025),i.box(Xs,e+u*(l*.638+.041),c+(.215+h*.018)*r,n,.025,.0041*r,l*.958);i.box(Xs,e,c+.071*r,n+u*l*.501,l*1.25,.009*r,.03*r),i.box(10310962,e,c+.146*r,n+u*l*.522,l*1.3,.015*r,.05*r);for(let h=-4;h<=4;h++)i.box(Xs,e+l*h*.145,c+.077*r,n+u*l*.499,.018*r,.134*r,.039*r);for(let h of[-1,1])i.box(Al,e+h*.619*l,c+.16*r,n+u*.491*l,.062*r,.329*r,.063*r),i.box(Zo,e+h*.619*l,c+.127*r,n+u*.491*l,.066*r,.007*r,.066*r)}}px(i,e,c+.266*r,n,l,r,o,a===s-1)}if(r>=9){let a=n+r*.57;i.box(Al,e,t+r*.125,a,r*.284,r*.253,r*.092);for(let l=-6;l<=6;l++)i.box(l%2?9318969:7348279,e+r*.018*l,t+r*.11,a+r*.057,r*.016,r*.217,r*.047);for(let l of[-1,1])i.cyl(Xs,e+r*.151*l,t+r*.113,a+.107*r,.016*r,.231*r,.016*r),i.box(Zo,e+r*.033*l,t+r*.11,a+.084*r,.024*r,.024*r,.009*r,0,0,.785);px(i,e,t+r*.218,a,r*.268,r*.286,!1,!1)}}var hw=new zt(2.5,3.5),uw=new zt(3.8,6.1),gx=`
varying vec2 v;
uniform float time;
float hash(vec2 p){return fract(sin(dot(p,vec2(64.12,39.61)))*23169.397);}
float noise(vec2 p){
   vec2 g=floor(p),c=fract(p);c=c*c*(3.-2.*c);
   return mix(mix(hash(g),hash(g+vec2(1.,0.)),c.x),mix(hash(g+vec2(0.,1.)),hash(g+vec2(1.)),c.x),c.y);
}
float field(vec2 p){
   return noise(p)*.58+noise(2.1*p)*.28+noise(4.1*p)*.14;
}
`,fw=gx+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);
 p.x+=.033*sin(p.y*11.+time*6.)+.075*sin(time*5.11)*p.y*p.y;
 float c=field(p*vec2(6.,4.)+vec2(.27*time,-time*3.89));
 float a=1.-abs(p.x)*2.9-p.y*1.5+1.6*(c-.41)*(.47+p.y);
 float mask=smoothstep(.01,.143,a)*smoothstep(.02,.099,p.y)*(1.-smoothstep(.82,.99,p.y));
 vec3 col=mix(vec3(1.,.059,.024),vec3(1.,.442,.018),smoothstep(.13,.37,a));
 col=mix(col,vec3(1.,.989,.535),smoothstep(.42,.81,a));
 gl_FragColor=vec4(col,mask);
}`,dw=gx+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);p.x+=.1*sin(p.y*7.+time)*p.y;
 float c=field(p*3.+vec2(1.89,time*-.68));
 float a=(1.-smoothstep(.13,.47,abs(p.x)))*(1.-smoothstep(.27,1.,p.y))*smoothstep(0.,.24,p.y);
 gl_FragColor=vec4(.43,.35,.44,a*smoothstep(.24,.84,c)*.54);
}`;function mx(i,e,t,n){return new xt(i,new Xt({uniforms:{time:t},side:yt,transparent:!0,depthWrite:!1,blending:n?Nn:zs,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e}))}function xx(i,e,t,n){let s=[He.first,He.second,[13.3,-217],[-13.3,-217],[12.8,-231],[-12.8,-231]],r={value:0},o=s.map(([c,u],h)=>{let f=c+(h<2?2.82:0),d=Br(f,u),p=new Mn,g=mx(hw,fw,r,!1),m=mx(uw,dw,r,!1),x=new Us(t);x.position.y=1,x.scale.set(5.48,6.48,1),g.position.y=1.49,m.position.y=3.99,m.renderOrder=-2;let y=new xt(new zt(6,6),new mt({transparent:!0,depthWrite:!1,map:n,blending:Nn,opacity:.41}));y.position.y=-2.354,y.rotation.x=-Math.PI*.5,p.position.set(f,d+2.39,u),p.add(g,m,x,y),p.scale.set(1,1,1),i.add(p),e.cyl(3154487,f,d+.24,u,.685,.476,.685),e.cyl(10958128,f,d+.61,u,.348,.818,.348),e.cyl(3283749,f,d+1.45,u,.288,1.84,.288);for(let S of[.94,1.21,2.056])e.cyl(16302200,f,d+S,u,.36,.138,.36);e.cyl(2300464,f,d+2.19,u,.565,.437,.565),e.cyl(15639376,f,d+2.36,u,.73,.112,.73);for(let S=0;S<9;S++){let b=Math.PI*2*S/9;e.box(7815756,f+Math.sin(b)*.579,d+2.44,u+Math.cos(b)*.579,.081,.37,.092,0,b)}return p}),a=new Pn(new ks(1),new mt({color:16762198}),180);a.frustumCulled=!1,i.add(a);let l=new pt;return function(c,u,h){r.value=h,a.count=0;for(let f=0;f<o.length;f++){let d=o[f],{x:p,y:g,z:m}=d.position;if(d.visible=!!(f>1||c.flames[f])&&Math.abs(u.position.z-m)<72,!!d.visible){d.rotation.y=Math.atan2(u.position.x-p,u.position.z-m),d.children[0].scale.y=.983+.098*Math.sin(h*11+f),d.children[2].material.opacity=.557+.072*Math.sin(h*14);for(let x=0;x<19;x++){let y=(h*.78+x*.37+f)%1,S=f+3.1*x+y*2;l.position.set(p+.57*Math.sin(S),g+y*4.21,m+.434*Math.cos(S)),l.scale.set(.019,.049*(1-y),.022),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix)}}}a.instanceMatrix.needsUpdate=!0}}var{abs:eE,min:pw,max:tE,sin:_s,cos:ys,PI:yx,sqrt:vx}=Math,_i=yx*2;function _x(i,e){let t=e(47006);function n(s,r,o,a,l,c,u){let h=u?14:23,f=i(Math.ceil(a*h),Math.ceil(l*h),(g,m,x)=>{g.translate(m/2,x/2),g.scale(m/a,x/l),g.translate(-r,-o);let y=o-l/2,S=o+l/2;function b(R,C,E,T,P,N=.04){g.beginPath(),g.moveTo(R,C),g.lineTo(E,T),g.strokeStyle=P,g.lineWidth=N,g.stroke()}function w(R,C,E,T,P=.04){g.strokeStyle=T,g.lineWidth=P,g.beginPath(),g.arc(R,C,E,0,_i),g.stroke()}function _(R,C,E,T,P=1){g.save(),g.translate(R,C),g.scale(1,P);let N=g.createRadialGradient(0,0,0,0,0,E);N.addColorStop(0,T),N.addColorStop(1,T.slice(0,7)+"00"),g.fillStyle=N,g.fillRect(-E,-E,E*2,E*2),g.restore()}function v(R,C,E,T){g.save(),g.translate(R,C),w(0,0,E,T,.13),w(0,0,E*.935,T,.045);for(let P=0;P<5;P++){g.rotate(_i/5),g.beginPath(),g.moveTo(0,0),g.bezierCurveTo(-E*.38,-E*.32,-E*.47,-E*.77,-E*.127,-E*.84),g.lineTo(0,-E*.716),g.lineTo(E*.127,-E*.84),g.bezierCurveTo(E*.47,-E*.77,E*.38,-E*.32,0,0),g.lineWidth=.087,g.strokeStyle=T,g.stroke(),g.beginPath(),g.arc(0,-E*.37,E*.046,0,_i),g.fillStyle=T,g.fill();for(let N=0;N<3;N++){let D=(N-1)*.161;b(0,0,E*_s(D)*.54,-E*ys(D)*.54,T,.042)}}g.restore()}function M(R,C,E,T,P,N="#dbb47252"){let D=Math.hypot(E-R,T-C);g.save(),g.translate(R,C),g.rotate(Math.atan2(E-R,C-T));for(let k of[-1,1]){b(P*k,0,P*k,-D,"#25132788",.71);for(let U of[-.35,.35])b(k*(P+U),0,k*(P+U),-D,N,.049);for(let U=.46;U<D;U+=2.9){let V=k*P;b(V-.18,-U,V,-U-.22,N,.052),b(V,-U-.22,V+.18,-U,N,.052),b(V+.18,-U,V,-U+.22,N,.052),b(V,-U+.22,V-.18,-U,N,.052)}}g.restore()}if(u)v(0,0,4.9,"#f6cc9976");else{if((o>-65||o<-150&&o>-201)&&M(0,S,0,y,5.99),o<-201&&v(0,-220,8.5,"#e4b97b51"),o>-110&&o<-65){M(0,-64,0,-110,5);for(let R of[-1,1])M(R*4,-67,R*23,-86,2.68,R===1?"#ffc26699":"#86ffdd91"),M(R*23,-88,R*5,-106,2.68,R===1?"#ffc26699":"#86ffdd91"),v(R*22,-87,3.39,R===1?"#ffc26670":"#86ffdd70")}c&&(M(0,-109,0,-151,8.32),v(0,-130,6.23,"#ffcc756d")),o>-65&&(v(0,-50,4.35,"#ffdb8368"),v(0,1,3.52,"#eb986057"),M(6,-23,13,-29,2.08));for(let R of va){if(R>S+2||R<y-12)continue;let C=R===-199?1.94:1.28;g.save(),g.transform(1,.023,.69,1,0,R);for(let E of[-1,1])b(E*4.7*C,0,E*4.59*C,5.86*C,"#1109216e",.72*C),_(E*4.7*C,0,1.94,"#1a0c22c7",.64);b(-8*C,5.85*C,8*C,5.85*C,"#10091e70",.81*C),b(-6.52*C,4.64*C,6.52*C,4.64*C,"#10091e55",.39*C),g.restore()}}for(let R of[-1,1]){let C=u?30:a*.5,E=g.createLinearGradient(R*(C-8),0,R*C,0);E.addColorStop(0,"#120b2700"),E.addColorStop(1,"#120c268f"),g.fillStyle=E,g.fillRect(R*(C-8),y,8*R,l);for(let T=0;T<l*.41;T++){let P=R*(C-1-t()*5),N=y+l*t();if(_(P,N,4+t()*6,"#130c3057",.79),!c)for(let D=0;D<17;D++){let k=t()*_i,U=t()*6;_(P+_s(k)*U,N+ys(k)*U,1.4+2*t(),"#0b0c2245",.62)}}}if(!u&&!c)for(let R=0;R<a*l*.37;R++){let C=R%2===0?-1:1,E=C*a*.51,T=y+l*t(),P=t()**2*pw(15,a*.38),N=E-P*C,D=T+_s(R)*P,k=["#fd939fa6","#fcb2c1a8","#ffc2d580","#f1588366"];g.fillStyle=k[R%4],g.beginPath(),g.ellipse(N,D,.042+t()*.066,.044,t()*_i,0,_i),g.fill()}for(let R=0;R<a*l*.062;R++)_((t()-.5)*a,y+l*t(),2.3+4.6*t(),R%2?"#13213a31":"#ffbf9721",.62)}),d=!u&&(o===-25||o===-175.5)?du(new zt(a,l,a*2,l*2),r,o):new zt(a,l),p=new xt(d,new mt({map:f,depthWrite:!1,transparent:!0}));p.position.set(r,.008,o),p.rotation.x=-yx*.5,p.renderOrder=-3,s.add(p)}return n}function Fd(i,e,t,n){if(!e.length)return;let s=()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296),r=35046,o=t(512,512,c=>{let u=["#7a2d55","#9f385e","#c84e75","#e1738e","#ef8daa","#ffb9c5","#ffe6d5"];function h(f,d,p,g,m){c.fillStyle=u[Math.min(6,Math.max(0,g))],c.beginPath();for(let x=0;x<5;x++){let y=m+x*1.25664;c.moveTo(f,d),c.ellipse(f+p*.43*ys(y),d+p*.43*_s(y),p*.567,p*.327,y,0,_i)}c.fill()}c.lineCap="round";for(let f=0;f<64;f++){let d=s()*_i;c.beginPath(),c.moveTo(255,302),c.quadraticCurveTo(256+156*_s(d+.15),304+142*ys(d),256+206*_s(d),249+172*ys(d)),c.strokeStyle=f%2?"#6f3447":"#9d4155",c.lineWidth=1.1+s()*3,c.stroke()}for(let f=0;f<125;f++){let d=s()*_i,p=vx(s())*190,g=256+_s(d)*p,m=256+ys(d)*p,x=Math.round(3.15+(256-m)/77+s()*1.2);for(let y=0;y<27;y++){let S=s()*_i,b=8+vx(s())*55,w=g+_s(S)*b,_=m+.68*ys(S)*b,v=7.3+s()*13.3;h(w,_,v,x-Math.floor(s()*2.67),S),y%3===1&&h(w,_-v*.42,v*.57,x+1,S+.1)}}for(let f=0;f<230;f++){let d=s()*_i,p=182+s()*65;h(256+_s(d)*p,256+ys(d)*p*.925,2.7+s()*7.5,Math.round(4.6-1.7*ys(d)+s()),d)}}),a=new Pn(new zt(1,1),new mt({map:o,side:yt,alphaTest:.424,clippingPlanes:[n]}),e.length*2),l=new pt;for(let c=0;c<e.length;c++){let[u,h,f,d,p,g]=e[c];for(let m=0;m<2;m++){l.position.set(u,h,f),l.scale.set(d*(m?2.47:2.74),d*(m?1.58:1.66),d),l.rotation.set((m?-1.07:-.26)-s()*.25,g+m*1.58+(s()-.5)*.68,(s()-.5)*.58,"YXZ"),l.updateMatrix(),a.setMatrixAt(c*2+m,l.matrix);let x=(p===-1?.6:p===0?.78:.97)*(.82+s()*.3);a.setColorAt(c*2+m,new Te(x,x*(p===-1?.65:.95),x*(p===-1?.73:1.04)))}}a.frustumCulled=!1,i.add(a),e.length=0}var{PI:hn,sin:bx,cos:mw}=Math,bs=2299946,zr=11873079,qn=16301676,Jo=6435386,Mx=16309676;function gw(i){for(let e of[-1,1])i.box(bs,e*.55,.74,0,.143,1.88,.189,0,0,e*.14),i.box(Jo,e*.6,.13,0,.286,.271,1.24);i.cyl(zr,0,1.516,0,.819,.865,.819,hn/2,0,0);for(let e of[-1,1]){i.cyl(qn,0,1.516,.421*e,.853,.112,.853,hn/2,0,0),i.cyl(bs,0,1.516,.495*e,.784,.079,.784,hn/2,0,0),i.cyl(Mx,0,1.516,.548*e,.732,.064,.732,hn/2,0,0),i.cyl(zr,0,1.516,.599*e,.443,.041,.443,hn/2),i.box(qn,0,1.516,.642*e,.338,.338,.05,0,0,hn/4);for(let t=0;t<12;t++){let n=t*hn/6;i.solid("rock",bs,.644*bx(n),1.516+.644*mw(n),.62*e,.05,.05,.045)}}}function xw(i){i.box(Jo,0,.812,0,1.73,.245,2.08);for(let e of[-1,1]){for(let t of[-1,1])i.cyl(bs,e*.97,.478,t*.62,.481,.182,.481,0,0,hn/2),i.cyl(qn,e*1.07,.478,t*.62,.256,.083,.256,0,0,hn/2);i.box(Jo,.74*e,1.304,0,.161,1.04,.18,.16,0,0),i.box(zr,1.027*e,1.794,.57,2.217,.178,.177,0,e*.292,.05*e),i.box(qn,2.09*e,1.826,.249,.127,.239,.21),i.box(Mx,1.05*e,1.794,-.161,2.29,.032,.043,0,-e*.37)}i.box(Jo,0,1.687,0,.97,.408,2.43,.122);for(let e of[-.311,0,.311])i.cyl(bs,e,1.96,.35,.051,2.89,.049,hn/2+.096),i.solid("rock",qn,e,1.833,1.85,.132,.124,.34);i.box(zr,0,1.65,1.19,.53,.53,.1,0,0,hn/4),i.box(qn,0,1.65,1.26,.37,.37,.092,0,0,hn/4)}function vw(i){for(let e of[-.77,.77]){i.box(bs,e,1.51,0,.337,3.02,.432);for(let t of[.29,1.22,2.54])i.box(qn,e,t,0,.368,.144,.448)}for(let e=0;e<4;e++)i.box(zr,(e-1.5)*.459,1.28,.272,.444,2.44,.203);for(let e of[.184,2.39])i.box(Jo,0,e,.39,2.21,.26,.18);i.box(qn,0,1.48,.57,2.323,.458,.3),i.box(bs,0,1.47,.79,.756,.756,.151,0,0,hn/4),i.box(qn,0,1.47,.9,.51,.51,.152,0,0,hn/4),i.box(zr,0,1.47,.98,.32,.32,.059,0,0,hn/4)}function Sx(i,e,t){let n=a=>{let l=new e;return a(l),l.mesh(i,t)},s=n(a=>{for(let l=-13;l<=13;l++){a.box(l%2?8401209:9189184,l*.567,3.2,0,.561,6.4,.435);for(let c of[1.16,4.92])a.solid("rock",qn,l*.567,c,.413,.065,.075,.094)}for(let l of[.41,1.16,4.92,5.83])a.box(bs,0,l,.237,15.31,.214,.217);for(let l of[-1,1])a.box(bs,l*.178,3.21,.226,.323,6.38,.208),a.box(qn,l*2.9,3.091,.301,2.29,2.29,.093,0,0,hn/4),a.box(zr,l*2.9,3.091,.355,1.93,1.93,.087,0,0,hn/4),a.box(qn,l*2.9,3.091,.419,1.15,1.15,.104,0,0,hn/4)});s.position.set(0,0,-198.9);let r={};for(let[a,l]of Object.entries({gate:vw,engine:xw,drum:gw}))r[a]=[n(l),n(l)];let o=n(a=>{for(let l of[-1,1])a.cyl(Jo,l,1.44,0,.066,2.82,.066),a.box(1474688,l*.86,2.58,0,2.26,.092,2.41,0,0,-l*.386);for(let l of[-.59,.59]){a.box(7815728,l,.384,0,.882,.786,.837);for(let c of[-1,1])a.box(qn,l+c*.264,.386,0,.088,.81,.891)}});return o.position.set(-9.13,0,-115.43),function(l,c){s.visible=l.phase==="yard"&&l.wall,o.visible=l.saved&&["bridge","gengaku"].includes(l.phase);for(let u of Object.values(r))for(let h of u)h.visible=!1;for(let[u,h]of l.targets.entries()){let f=r[h.type][u];f.visible=h.hp>0,f.position.set(h.x,0,h.z),f.rotation.z=h.flash*.35*bx(c*70),f.rotation.y=h.type==="engine"?-.61:0,f.material.color.setScalar(h.flash>.1?2.8:1)}}}var $o=[],{sin:Mi,cos:bi,max:yw,min:_w,PI:ii}=Math,vu=ii*2,Ms=11347250,ea=7608871,mn=1578798,un=16035412,xu=4465467,bw=2563382;function Ax(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var _t=Ax(247);function Gr(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ya(n);return s.colorSpace=Wt,s.anisotropy=4,s}var Mw=`
 varying vec3 dir;
 uniform float dusk;
 float hash(vec2 p){
    return fract(52.9823*fract(dot(p,vec2(.06711056,.00583715))));
 }
 float ridgeline(float a,float s){
    float coarse=sin(a*5.+s)*.013+cos(a*11.+s*.2)*.012;
    return coarse+.008*sin(a*24.+s)+.004*sin(59.*a+s*.5)+.0022*sin(a*118.+s)+.001*sin(a*321.);
 }
 void main(){
   vec3 n=normalize(dir);
   float h=n.y;
   vec3 deep=mix(vec3(.064,.044,.214),vec3(.017,.029,.125),dusk);
   vec3 hi=mix(vec3(.99,.48,.52),vec3(.24,.24,.57),dusk);
   vec3 band=mix(vec3(1.,.736,.51),vec3(.52,.46,.71),dusk);
   vec3 col=mix(band,hi,smoothstep(-.02,.185,h));
   col=mix(col,deep,smoothstep(.13,.58,h));
   float r=distance(n,normalize(vec3(.42,.175,-1.)));
   col+=mix(vec3(.4,.19,.1),vec3(.14,.2,.43),dusk)*exp(-r*8.);
   col=mix(col,mix(vec3(1.,.95,.72),vec3(.96,1.,1.),dusk),1.-smoothstep(.072,.073,r));
   float wisps=sin(n.x*23.+h*26.+sin(n.x*64.+h*30.))*sin(h*206.+sin(n.x*9.)*1.4);
   col+=smoothstep(.44,.96,wisps)*smoothstep(.06,.26,h)*(1.-smoothstep(.29,.42,h))*.062;
   float az=atan(n.x,n.z);
   float outer=ridgeline(az,1.86)+.065;
   float inner=ridgeline(az,.31)*.89+.034;
   vec3 farColor=mix(vec3(.514,.264,.378),vec3(.20,.20,.394),dusk);
   vec3 closeColor=mix(vec3(.302,.154,.285),vec3(.117,.114,.264),dusk);
   col=mix(col,farColor,(1.-smoothstep(outer-.002,outer+.001,h))*.71);
   col=mix(col,closeColor,(1.-smoothstep(inner-.001,inner+.001,h))*.84);
   vec2 field=vec2(az*134.,h*142.);
   vec2 starUv=fract(field);
   float strength=hash(floor(field));
   float spark=1.-smoothstep(.02,.147,length(starUv-.5));
   col+=step(.95,strength)*spark*dusk*smoothstep(.098,.39,h)*.46;
   gl_FragColor=vec4(col,1.);
 }`,Bd={branch:new Di(.61,1,1,6),box:new Os,cyl:new Di(1,1,1,9),bulb:new No(1,9,6),rock:new Lo(1,0),roof:new Di(.51,1,1,4),cluster:new Lo(1,1)};for(let[i,e]of Object.entries(Bd))e.index&&(Bd[i]=e.toNonIndexed());var Od=new Map,jo=new pt,pu=new F,mu=new F,wx=new Ze,Qo=class{constructor(){this.p=[],this.c=[]}solid(e,t,n,s,r,o,a,l,c=0,u=0,h=0,f=!0){let{position:d,normal:p}=Bd[e].attributes;Od.has(t)||Od.set(t,new Te(t));let g=Od.get(t);jo.position.set(n,s,r),jo.rotation.set(c,u,h),jo.scale.set(o,a,l),jo.updateMatrix(),wx.getNormalMatrix(jo.matrix);for(let m=0;m<d.count;m++){pu.fromBufferAttribute(d,m).applyMatrix4(jo.matrix),mu.fromBufferAttribute(p,m).applyMatrix3(wx).normalize();let x=f?.68+.29*mu.y-.26*mu.x+.09*mu.z:1;this.p.push(pu.x,pu.y,pu.z),this.c.push(g.r*x,g.g*(f?x*.91:1),g.b*(f?x*.85+.32:1))}}box(...e){this.solid("box",...e)}cyl(...e){this.solid("cyl",...e)}glow(e,t,n,s,r,o,a){this.solid("box",e,t,n,s,r,o,a,0,0,0,!1)}mesh(e,t){let n=new wt;n.setAttribute("position",new lt(this.p,3)),n.setAttribute("color",new lt(this.c,3));let s=new xt(n,new mt({vertexColors:!0,clippingPlanes:t?[t]:[]}));return e.add(s),this.p.length=this.c.length=0,s}};function gu(i,e,t,n){for(let s of[-1,1]){let r=e+s*4.7*n;i.cyl(Ms,r,3.85*n,t,.35*n,7.7*n,.35*n,0,0,s*.044),i.cyl(mn,r,.69*n,t,.441*n,1.38*n,.441*n),i.cyl(un,r,1.42*n,t,.449*n,.092*n,.449*n),i.cyl(ea,r,7.24*n,t,.532*n,.237*n,.532*n),i.box(mn,e+s*6.9*n,8.23*n,t,2.24*n,.44*n,1.03*n,0,0,.16*s),i.box(Ms,e+s*6.9*n,7.89*n,t,2.24*n,.33*n,.79*n,0,0,.16*s)}i.box(Ms,e,6.14*n,t,12.2*n,.397*n,.39*n),i.box(Ms,e,7.68*n,t,12.56*n,.61*n,.74*n),i.box(mn,e,8.07*n,t,12.24*n,.45*n,1.04*n),i.box(un,e,6.765*n,t+.174*n,1.28*n,1.85*n,.09),i.box(mn,e,6.765*n,t+.24*n,1.125*n,1.69*n,.087),i.box(un,e,6.765*n,t+.32*n,.57*n,.57*n,.074,0,0,ii/4),i.box(ea,e,6.765*n,t+.38*n,.35*n,.35*n,.074,0,0,ii/4)}function kd(i,e,t,n,s=!0){let r=_t()*2-1,o=(u,h,f,d=xu)=>{let p=h[0]-u[0],g=h[1]-u[1],m=h[2]-u[2];i.solid("branch",d,u[0]+p*.5,u[1]+g*.5,u[2]+m*.5,f,Math.hypot(p,g,m),f,0,Math.atan2(-m,p),-Math.atan2(Math.hypot(p,m),g))},a=[e-.49*r,n*.47,t+.31*r],l=[e+.61*r,n*.69,t-.29];o([e,-.13,t],a,.449),o(a,l,.288);for(let u=0;u<5;u++){let h=r+.2*u+u*1.2566;o([e,n*.11,t],[e+Mi(h),-.04,t+.83*bi(h)],.269)}let c=s?[7483727,11089759,14310268,15437742,16758470]:[2041154,2633810,3489892,5130615,5064816];for(let u=0;u<5;u++){let h=u*2.398+r,f=Mi(h),d=bi(h),p=[e+f*(u%2?1.45:1.86),n*(.612+.039*u),t+d*1.72];o(u%2?l:a,p,.176);let g=[e+f*3.09,n*.819+.4,t+d*3.34];o(p,g,.116);let m=[e+f*4.64+d*.41,n*.818+.66,t+d*4.54-f*.42];if(o(g,m,.073),o(p,[g[0]+1.31*d,n*.809+.15,g[2]-f*1.25],.069),s)for(let x=0;x<4;x++){let y=3.1+.57*x,S=(x%2-.5)*1.62,b=e+f*y+S*d,w=t+d*y-S*f,_=n*.844+(x===3?.02:.64)+.38*Mi(6.1*x+2.35*u);$o.push([b,_,w,1.91-.256*x,0,h]),x!==3&&$o.push([b,_-.68,w,1.28-.14*x,-1,h-.5])}for(let x=0;x<3;x++){let y=1.9+_t(),S=n*.82+x*.58+_t()*.51;i.solid(s&&x!==1?"cluster":"rock",c[x+1],e+f*y*.86,S,t+d*y*.91,y*.8,y*.36,y*.79,0,h),s&&$o.push([e+f*y*.9,S+.18,t+d*y*.93,y*1.29,x-1,h])}}for(let u=0;u<21;u++){let h=_t()*vu,f=2+2.6*_t(),d=.46+_t()*.56,p=n*.86+.83+_t()*1.89,g=c[1+Math.floor(_t()*4)];s||i.solid("rock",g,e+Mi(h)*f,p,t+bi(h)*f,d*.833,d*.62,d*.82),s&&$o.push([e+Mi(h)*f,p,t+bi(h)*f,d*1.64,1,h])}}function Sw(i,e,t,n){for(let s of[.394,.97])i.box(Ms,e,s,(t+n)*.5,.214,.16,n-t);for(let s=t;s<=n;s+=3.85)i.box(ea,e,.579,s,.275,1.19,.275),i.box(mn,e,1.18,s,.307,.281,.307),i.solid("rock",un,e,1.4,s,.186,.25,.186)}function Rl(i,e,t,n,s=1){i.cyl(mn,e,2.44*s,t,.041,4.88*s,.041),i.box(un,e+.65*s,4.68*s,t,1.75*s,.069,.085),i.box(n,e+.71*s,3.13*s,t,1.28*s,3.01*s,.065);for(let r of[1.79,1.9,4.46])i.box(un,e+.71*s,r*s,t+.04,1.26*s,.047,.016);i.box(un,e+.71*s,3.51*s,t+.04,.653*s,.653*s,.024,0,0,ii/4),i.box(n,e+.71*s,3.51*s,t+.067,.382*s,.382*s,.019,0,0,ii/4)}function Tx(i,e,t,n=1.62){i.box(mn,e,n*.5,t,.169,n,.169),i.box(mn,e,n,t,.73,.153,.73),i.glow(16760167,e,n+.418,t,.55,.779,.55);for(let s of[-1,1])for(let r of[-1,1])i.box(ea,e+.28*s,n+.42,t+.28*r,.063,.83,.064);i.solid("roof",mn,e,n+.893,t,.703,.268,.703,0,ii/4),i.solid("rock",un,e,n+1.09,t,.1,.164,.1)}function ww(i=!1){return Gr(1024,1024,(e,t,n)=>{e.fillStyle=i?"#372037":"#38324a",e.fillRect(0,0,t,n);let s=i?32:64;for(let r=0;r<n;r+=s)for(let o=r/s%2?-64:0;o<t;o+=i?512:128){let a=Math.floor(_t()*14),l=i?512:128;e.fillStyle=i?"rgb("+(102+a)+","+(47+a)+","+(53+a)+")":"rgb("+(65+a)+","+(59+a)+","+(80+a)+")",e.fillRect(o+1,r+1,l-1,s-1),e.fillStyle="#ffdfcc14",e.fillRect(o+2,r+1,l-5,1);for(let c=0;c<14;c++)e.fillStyle=_t()>.54?"#2619310d":"#fff7d709",e.fillRect(o+1+_t()*l,r+1+_t()*s,_t()*l*.42,1+_t()*6)}for(let r=0;r<195;r++){let o=_t()*vu,a=Math.sqrt(_t())*126;e.fillStyle=["#ffa6b29f","#f78e9f80","#ffcfde85"][r%3],e.beginPath(),e.ellipse((Math.floor(_t()*5)*206+a*Mi(o)+1024)%1024,(_t()*1024+a*bi(o)+1024)%1024,1.1+_t()*2.4,1+_t(),o,0,vu),e.fill()}})}async function Ex(i){let e=new xt(new No(139,48,28),new Xt({uniforms:{dusk:{value:0}},side:rn,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Mw,depthWrite:!1}));e.renderOrder=-5,i.add(e);let t=new Gn(new F(0,-.82,-1).normalize(),100),n=new Mn,s=new Mn;i.add(n,s);let r=await new Ar().loadAsync("./assets/stones.8825568751047517.jpg"),o=ww(!0);r.colorSpace=Wt,r.anisotropy=8;let a=_x(Gr,Ax);r.wrapS=r.wrapT=o.wrapS=o.wrapT=Li;let l=Gr(128,128,T=>{let P=T.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"#ffe8bf"),P.addColorStop(.2,"#ff994580"),P.addColorStop(1,"#e2431700"),T.fillStyle=P,T.fillRect(0,0,128,128)}),c=new Ro({map:l,transparent:!0,opacity:.64,blending:Nn,depthWrite:!1});function u(T,P,N,D=1.6,k=1){let U=new Us(c);U.position.set(P,D+.42,N+.17),U.scale.setScalar(3.92*k),T.add(U);let V=new xt(new zt(9*k,11*k),new mt({map:l,transparent:!0,opacity:.38,depthWrite:!1,blending:Nn}));V.rotation.x=-ii*.5,V.position.set(P,.017,N),T.add(V)}function h(T,P,N,D,k,U=!1,V=0){let W=(U?o:r).clone();W.repeat.set(D/(U?27:17),k/(U?21:17)),W.needsUpdate=!0;let K=N===-25||N===-175.5?du(new zt(D,k,D*2,k*2),P,N):new zt(D,k),te=new xt(K,new mt({map:W,color:U?16773087:14870271}));te.rotation.x=-ii*.5,te.position.set(P,V,N),T.add(te),k>12&&a(T,P,N,D,k,U,T===n)}function f(T,P,N,D,k=16107656){let U=new xt(new Sr(D-.071,D,80),new mt({color:k,transparent:!0,opacity:.55,depthWrite:!1}));U.position.set(P,.015,N),U.rotation.x=-ii*.5,T.add(U)}let d=new Qo;h(n,0,0,135,135);for(let T of[5,5.41,14,14.38,29,29.61,32.6,32.95])f(n,0,0,T);for(let T=0;T<48;T++){let P=vu*T/48,N=Mi(P)*33.5,D=bi(P)*33.5;if(T!==24)for(let k of[.44,.92])d.box(Ms,N,k,D,4.5,.138,.16,0,P);d.box(mn,N,.62,D,.265,1.35,.265),d.box(un,N,1.34,D,.308,.15,.308),T%2===1&&kd(d,N*1.14,D*1.14,5+_t()*4),T%4===0&&T!==24&&Rl(d,N,D,Ms),T%6===1&&Tx(d,N,D)}for(let T of[-1,1]){El(d,T*25,.01,-47,5,10);for(let P=0;P<17;P++)d.solid("rock",3681620,T*(30+_t()*56),-4,-30-_t()*50,16,8+19*_t(),16)}gu(d,0,-34,1.43),gu(d,0,-42,1.24),gu(d,0,-49,1.17),d.mesh(n,t),Fd(n,$o,Gr,t),h(s,0,-25,43,80),h(s,0,-87.5,65,45),h(s,0,-130,23.98,40,!0),h(s,0,-175.5,57,51),h(s,0,-222,46,42),h(s,0,-248,92,10);let p=new xt(new zt(245,345),new Xt({uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float time;
     void main(){
     float k=sin(9.2*p.z+sin(p.x*1.91+time*2.)+.53*sin(p.x*3.+p.z*21.));
     float r=sin(p.x*.55+p.z*1.1+time+sin(p.z*5.8));
     float lamp=smoothstep(.68,1.,r)*max(0.,1.-abs(abs(p.x)-13.)*.17);
     vec3 v=mix(vec3(.071,.089,.21),vec3(.242,.225,.412),.27+.17*r+.16*k);
     gl_FragColor=vec4(v+lamp*vec3(1.,.55,.26)*step(.41,k),1.);
   }`}));p.rotation.x=-ii*.5,p.position.set(0,-1.4,-121),s.add(p);let g=[];function m(T){let P=d.mesh(s,t);if(T===-29||T===-173){let N=P.geometry.attributes.position;for(let D=0;D<N.count;D++)N.setY(D,N.getY(D)+Br(N.getX(D),N.getZ(D)))}g.push({mesh:P,z:T})}for(let T=0;T<7;T++){let P=7-T*39;for(let N of[-1,1])for(let D=0;D<6;D++){let k=19+_t()*23;d.solid("rock",3553630,N*(52+_t()*32),k*.15-9,P+21-D*8,17,k,16)}m(P)}for(let[T,P,N]of[[13,-64,21],[-65,-109,32],[-110,-150,11.6],[-150,-200,28],[-201,-240,22]]){for(let D of[-1,1]){let k=D*N;Sw(d,k,P,T);for(let U=T-2;U>=P;U-=7.95)Tx(d,k,U),u(s,k,U),N>13&&(kd(d,k+4*D,U+1,5+_t()*5,U<-106||_t()>.19),U%2&&Rl(d,k-D*.94,U-3.3,U<-160?5321845:12199478),d.solid("rock",4471119,k+D*2,.2,U-1,2.1,1.77,4.75));if(N!==11.6)for(let U=P;U<T;U+=21)El(d,k+D*(12+_t()*5),-1.4,U,2+Math.floor(3*_t()),5.35)}m((P+T)*.5)}for(let T of va){gu(d,0,T,T===-199?1.94:1.28);let P=T===-199?1.94:1.28;for(let N of[-1,1]){let D=4.7*P*N;d.cyl(mn,D,.164,T,.797,.316,.797),d.cyl(un,D,.327,T,.759,.047,.759);for(let V=0;V<5;V++)d.cyl(V===2?un:bw,D,2.86+V*.06,T,.497,.053,.497);let k=4.68*N;d.box(mn,k,5.31*P,T,.066,1.56*P,.07),d.solid("bulb",16746838,k,4.92*P,T,.367,.626,.367,0,0,0,!1);for(let V of[-1,1])d.cyl(mn,k,4.92*P+V*.554,T,.223,.104,.223);d.cyl(un,k,4.92*P-.756,T,.046,.33,.046);let U=new Us(c);U.scale.setScalar(2.98),U.position.set(k,4.92*P,T+.31),s.add(U)}for(let N=-7;N<=7;N++){let D=(5.8-.62*bi(N*.209))*P;d.box(13014124,N*.748,D,T,.8,.059,.067,0,0,.207*Mi(N*.209)),N%2===0&&d.box(16771022,N*.748,D-.258,T,.124,.534,.043,0,0,N%4?.22:-.31)}if(T!==-12&&T!==-38)for(let N of[-1,1]){let D=15.88*N;El(d,D,.01,T,2,6.1),d.box(4731974,N*18,1.46,T,20,3.06,1.63),d.box(mn,N*18,3.06,T,20.43,.39,2.21);for(let k=0;k<6;k++)d.box(10389374,N*(9.1+k*3),3.56,T,2.08,.76,1.44)}m(T)}let x=Sx(s,Qo,t),y=[];for(let T=0;T<4;T++){let[P,N]=Ki[T];d.cyl(Ms,P,1.229,N,.629,2.46,.629),d.cyl(un,P,2.5,N,.756,.295,.756),d.cyl(un,P,.217,N,.756,.387,.756),d.cyl(mn,P,1.29,N,.646,.787,.646);for(let k of[-1,1])d.box(un,P+.651*k,1.26,N,.082,.537,.537,ii/4);let D=d.mesh(s,t);d.cyl(Ms,P,.239,N,.613,.469,.611),d.cyl(un,P,.193,N,.705,.285,.705);for(let k=0;k<7;k++){let U=k*2.398;d.box(k%2?ea:xu,P+.77*Mi(U),.223,N+.71*bi(U),.18,.24,1.046,0,U,.46*k)}y.push({whole:D,damaged:d.mesh(s,t)})}for(let T=-150;T<-110;T+=2.02)for(let P of[-1,1])d.box(15313750,10.89*P,.013,T,.044,.016,1.89),d.box(7025986,11.59*P,-.39,T,1.8,.73,2.09);m(-130);for(let[T,P]of[He.watch,He.east,He.west]){let N=Math.sign(T);d.box(xu,T+N*4,.74,P-2.7,4.3,1.42,4.32);for(let D of[-1,1])for(let k of[-1,1])d.cyl(xu,T+N*4+D*1.91,3.42,P-2.7+k*1.85,.17,6.84,.17);d.box(ea,T+N*4,4.48,P-2.7,4.65,.39,4.65),d.solid("roof",mn,T+N*4,7.384,P-2.7,4.1,1.56,4.1,0,ii/4);for(let D of[-1,1])Rl(d,T+4*N+D*1.69,P-.51,T<0?1472630:3166581,1.46);m(P)}let S=xx(s,d,c.clone(),l);m(-202);for(let T of[-37,37,0])El(d,T,0,-255,T===0?6:4,T===0?16:10);for(let T=0;T<13;T++){let P=-51+T*8.5;Math.abs(P)>11&&kd(d,P,-245,9+_t()*5)}m(-244),Fd(s,$o,Gr,t);for(let T of[9.9,10.32,18,18.5])f(s,0,-220,T);let b=new Qo,w=new Qo;Rl(b,5.36,-50,11151159,1.49),Rl(w,5.36,-50,1472886,1.49);let _=b.mesh(s,t),v=w.mesh(s,t);d.box(mn,0,.48,-134,1.78,.893,1.102),d.box(un,0,.739,-134,1.816,.096,1.149),d.box(11945773,0,1,-134,1.77,.399,1.104);for(let T of[-.687,0,.687])d.box(un,T,.707,-134,.129,1.076,1.15);let M=d.mesh(s,t),R=new Te(15772595),C=new Te(8484516);function E(T,P,N,D=!1,k=0,U=!1){let V=T?.story&&!D;n.visible=!V,s.visible=!!V,n.rotation.y=D?.32:0;let W=T?.z??0,K=T?.t??0;p.material.uniforms.time.value=K;let te=V?_w(1,yw(0,(-W-24)/154)):0;e.material.uniforms.dusk.value=te,i.fog.color.copy(R).lerp(C,te),i.fog.density=N?.0042:.015,e.position.copy(P.position);let pe=U?.135:.82;if(t.normal.set(-Mi(k),-pe,-bi(k)).normalize(),t.constant=N||D?300:((T.x||0)*Mi(k)+W*bi(k)+(U?1.06:4.26))/Math.sqrt(1+pe**2),V){let oe=T.siege;x(oe,K);for(let Y=0;Y<4;Y++)y[Y].whole.visible=!oe.wrecked[Y],y[Y].damaged.visible=oe.wrecked[Y];for(let Y of g)Y.mesh.visible=Y.z>W-(N?120:92)&&Y.z<W+(N?55:bi(k)<.3?84:42);S(oe,P,K),M.visible=oe.phase==="chest",_.visible=!oe.gate||oe.retaking,v.visible=oe.gate&&!oe.retaking}}return{update:E,road:s,yard:n}}var{min:Cx,max:Tw,floor:pE,sin:Aw}=Math,Rx=i=>Cx(1,Tw(0,i)),Ew=[1.18,1.22,1.12,1.3,1.14,1.18,1.82,1.47,1.21];async function Ix(i){let e=globalThis.kasumiData("ARMY"),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),n=new DataView(t),s=n.getUint32(0,!0),{models:r,clips:o,joints:a,height:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),c=s+4,u=new Fs(null,a.length*3,l,On,pn),h=new Xt({uniforms:{atlas:{value:u},fogTint:{value:new Te(9598611)},fogScale:{value:.018},shoulderDepth:{value:0}},vertexShader:`
    uniform sampler2D atlas;
    attribute float joint;
    attribute vec3 dye;
    attribute vec4 animation;
    varying vec3 albedo, N;
    varying vec3 toEye;
    varying float depth;
    vec4 row(int x,int y,float f) {
      return mix(texelFetch(atlas,ivec2(x,y),0),texelFetch(atlas,ivec2(x,y+1),0),f);
    }
    void main(){
      int x=int(joint)*3;
      int y=int(animation.x);
      float f=fract(animation.x);
      vec4 a=row(x,y,f),b=row(x+1,y,f),c=row(x+2,y,f);
      vec4 p=vec4(position,1.);
      vec4 v=modelViewMatrix*instanceMatrix*vec4(dot(a,p),dot(b,p),dot(c,p),1.);
      vec3 n=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
      N=normalize(mat3(instanceMatrix)*n);
      toEye=cameraPosition-(modelMatrix*instanceMatrix*vec4(dot(a,p),dot(b,p),dot(c,p),1.)).xyz;
      albedo=dye*animation.yzw;
      depth=-v.z;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying vec3 albedo,N;
    varying vec3 toEye;
    varying float depth;
    uniform vec3 fogTint;
    uniform float fogScale, shoulderDepth;
    void main(){
      // A soldier passing between the player and the boom must not fill
      // the screen. Dither only the foreground, leaving depth writes intact.
      if(shoulderDepth>0. && depth<shoulderDepth){
        float cover=smoothstep(0.12,1.0,shoulderDepth-depth);
        float grain=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(grain<cover) discard;
      }
      vec3 n=normalize(N);
      float key=dot(n,vec3(-.45,.76,.47));
      float edge=pow(max(0.,dot(n,vec3(.57,.69,-.42))),5.);
      vec3 light=mix(vec3(.63,.55,.75),vec3(1.23,1.13,1.06),smoothstep(.04,.19,key))+.13*key;
      vec3 warm=light*albedo + vec3(.315,.148,.103)*edge;
      if(depth<20.){
        vec3 eye=normalize(toEye);
        float distanceFade=1.-smoothstep(8.,20.,depth);
        float rim=1.-abs(dot(n,eye));
        float gilded=smoothstep(.074,.37,albedo.r-albedo.b)*smoothstep(.068,.3,albedo.g);
        float gloss=max(dot(n,normalize(eye+vec3(-.41,.83,.43))),0.);
        float highlight=.35*smoothstep(.86,.935,gloss)+.65*smoothstep(.955,.976,gloss);
        float halo=smoothstep(.66,.88,rim)*smoothstep(.35,.98,n.y*.5+.5);
        warm+=distanceFade*(vec3(1.,.76,.42)*(.3*gilded)*highlight+vec3(.73,.42,.39)*.29*halo);
        warm+=distanceFade*vec3(.026,.022,.031)*highlight*(1.-gilded);
        warm*=1.-.39*distanceFade*smoothstep(.89,.99,rim);
      }
      warm=mix(warm,fogTint,1.-exp(-pow(max(0.,depth*fogScale),2.)));
      gl_FragColor=vec4(warm,1.);
      #include <colorspace_fragment>
    }`,side:yt}),f=r.map((M,R)=>M.map(([C,E],T)=>{let P=new wt,N=new Float32Array(C*3),D=new Float32Array(C*3),k=new Uint8Array(C);for(let K=0;K<C;K++,c+=10){for(let te=0;te<3;te++)N[3*K+te]=n.getInt16(c+2*te,!0)/5500,D[3*K+te]=(n.getUint8(c+6+te)/255)**2.2;k[K]=n.getUint8(c+9)}P.setIndex(new Nt(new Uint16Array(t.slice(c,c+E*2)),1)),c+=E*2,P.setAttribute("position",new Nt(N,3)),P.setAttribute("dye",new Nt(D,3)),P.setAttribute("joint",new Nt(k,1)),P.computeVertexNormals();let U=R>=6?8:528,V=new Wn(new Float32Array(U*4),4);V.setUsage(Nr),P.setAttribute("animation",V);let W=new Pn(P,h,U);return W.instanceMatrix.setUsage(Nr),W.frustumCulled=!1,W.count=0,i.add(W),W}));if(u.image.data=new Float32Array(t.slice(c)),u.image.data.length!==a.length*12*l)throw Error("Army animation atlas size mismatch");u.needsUpdate=!0;let d=f.flat(),p=new pt,g=new F,m=new ti,x=new Xe,y=new Sn(new F,3);function S(M,R,C=0){h.uniforms.shoulderDepth.value=C>0?C-.18:0;for(let E of d)E.count=0;g.copy(M.position),m.setFromProjectionMatrix(x.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),h.uniforms.fogScale.value=R.density,h.uniforms.fogTint.value.copy(R.color)}function b(M,R,C,E,T,P,N,D=0,k=1,U=0,V=0,W=!1){if(y.center.set(R,C+1.2,E),!W&&!m.intersectsSphere(y))return;let K=g.distanceToSquared(y.center),te=f[M][W||M>=6||K<260?0:K<770?1:2],pe=te.count++;p.rotation.set(U,T,V,"YXZ"),p.position.set(R,C,E),p.scale.setScalar(Ew[M]*k),p.updateMatrix(),te.setMatrixAt(pe,p.matrix);let[oe,Y]=o[P],ae=v[D];te.geometry.attributes.animation.setXYZW(pe,oe+Cx(Y-1e-4,Y*Rx(N)),...ae)}function w(){for(let M of d)M.visible=M.count>0,M.count&&(M.geometry.attributes.animation.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0)}function _(M,R,C=0){let E=M.kind,T=E===3||E===6?"Guard":"Stand",P=(R*.75+M.id*.17)%1;M.walking&&(T="March",P=M.walk%1),M.action&&(T=M.action.clip,P=M.action.pose),M.stun>0&&(T="Stagger",P=Rx(1-M.stun/.4)),M.y>.02&&(T="Airborne",P=.54),M.broken>0&&(T="Broken",P=.5+.08*Aw(R*7)),b(E,M.x,M.y+C,M.z,M.angle,T,P,M.flash>0?1:M.frost>0?2:M.action?.warning?3:M.mark>0?4:M.elite?5:0,M.elite?1.18:1)}let v=[[1,1,1],[6,4.4,3],[.45,2.1,4.2],[2.25,1.04,.94],[1.25,1.53,2.4],[2.14,1.54,.72]];return{begin:S,add:b,draw:_,end:w,clips:o}}function yu(i,e){let t=new di(16770496,.001);t.castShadow=!0,Object.assign(t.shadow.camera,{left:-2.15,right:2.15,top:2.15,bottom:-2.15,near:.22,far:13.5}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(1024,1024),t.shadow.normalBias=.004,t.shadow.bias=-29e-5,t.shadow.radius=1.54,e.shadowMap.enabled=!0,e.shadowMap.type=Cr,i.add(t,t.target);let n=new F;return function(r,o,a=!1){n.set(.68,.89,.75).normalize().multiplyScalar(5.5).applyQuaternion(r.quaternion),t.target.position.copy(o.position),t.target.position.y+=1.8,t.position.copy(t.target.position).add(n),t.shadow.autoUpdate=!a,t.shadow.intensity=a?0:1}}var Rw=`
vec2 uv=vMapUv;
float lateral=abs(uv.x-.50);
vec2 drift=vec2(.0045*sin(faceState.z*1.61)+.002*cos(faceState.z*.67)+gaze.x,.0018*cos(faceState.z*2.1)+gaze.y);
float socket=smoothstep(.106,.151,lateral)*(1.-smoothstep(.302,.344,lateral));
float eyeTop=.435+.040*pow(max(0.,(.255-lateral)/.132),2.);
float eyeBottom=.493-.038*pow(max(0.,(lateral-.255)/.074),2.);
float openEye=smoothstep(eyeTop-.001,eyeTop+.007,uv.y)*(1.-smoothstep(eyeBottom-.005,eyeBottom+.001,uv.y));
// The lashes rise toward the temples. Keep the lip corners anchored
// at the ends of the painted mouth when the jaw opens.
float mouthSide=smoothstep(.017,.092,lateral)*(1.-smoothstep(.098,.156,lateral));
float room=1.-smoothstep(.021,.081,abs(uv.y-.753));
float smile=1.-smoothstep(.0,.4,faceState.y);
float lipArc=(.0025-.005*smile)*mouthSide*room;
vec2 dyeUV=uv-vec2(0.,lipArc);
vec2 field=dyeUV+drift*socket*(1.-faceState.w);
vec4 paint=texture2D(map,dyeUV);
float oldIris=1.-smoothstep(.965,1.05,length(vec2(lateral-.226,uv.y-.442)/vec2(.067,.067)));
float newIris=1.-smoothstep(.954,1.034,length(vec2(abs(field.x-.5)-.226,field.y-.442)/vec2(.062,.061)));
float height=smoothstep(eyeTop,eyeTop+.031,uv.y);
vec4 white=vec4(mix(vec3(.241,.073,.099),vec3(.858,.677,.705),height),1.);
vec4 eyeball=mix(mix(paint,white,oldIris),texture2D(map,field),newIris);
diffuseColor *= mix(paint,eyeball,openEye*socket*(1.-faceState.w));

`,Cw=`
vec3 dye=diffuseColor.rgb;
vec3 V=normalize(vViewPosition);
vec3 N=normal;
float ndv=abs(dot(N,V));
float lit=getShadowMask();
vec2 p=vec2(abs(field.x-.5),field.y);
float y=p.y;
float fade=1.-faceState.w;
float lid=smoothstep(.09,.14,p.x)*(1.-smoothstep(.39,.445,p.x))*smoothstep(.387,.424,y)*(1.-smoothstep(.5,.533,y));
vec2 iris=(p-vec2(.226,.46))/vec2(.061,.044);
float distanceEye=length(iris);
float irisMask=(1.-smoothstep(.88,1.12,distanceEye))*fade*openEye;
float glimmer=1.-smoothstep(.002,.009,length((p-vec2(.218+.003*sin(.7*faceState.z),.449))*vec2(1.,1.12)));
vec2 reflection=(p-vec2(.258,.476))/vec2(.015,.008);
float flush=exp(-dot((p-vec2(.326,.56))/vec2(.115,.056),(p-vec2(.326,.56))/vec2(.115,.056)));
float lips=smoothstep(.707,.749,y)*(1.-smoothstep(.79,.822,y))*(1.-smoothstep(.066,.115,p.x));
float mask=clamp(1.-(.8*irisMask+.63*lid+.6*lips),0.,1.);
float glabella=.27-.031*cos(uv.x*28.)+.064*sin(uv.x*15.2);
float shadow=clamp(.53*(1.-smoothstep(glabella-.05,glabella+.12,y))+.61*(1.-lit)+.20*smoothstep(.302,.46,p.x)+.33*smoothstep(.878,.988,y),0.,1.);
vec3 warm=vec3(.857,.575,.589);
vec3 cool=vec3(.451,.151,.19);
vec3 rgb=dye*mix(vec3(.955,.85,.826),mix(warm,cool,shadow),mask);
rgb*=1.-vec3(.032,.187,.142)*flush;
rgb*=mix(1.,.63,clamp((1.-smoothstep(.085,.41,ndv))*mask,0.,1.));
float chinLight=smoothstep(.326,.693,N.x+.51*N.y)*(1.-smoothstep(.23,.481,ndv));
rgb+=vec3(1.98,1.19,.771)*chinLight*smoothstep(.165,.298,lateral)*smoothstep(.474,.567,y);
float angle=dot(N,normalize(vec3(.85,.32,.38)));
float sculpt=smoothstep(.69,.749,angle)*(1.-smoothstep(.73,.8,y))*smoothstep(.543,.62,y);
rgb+=vec3(.031,.024,.023)*sculpt*mask;
float sideNose=smoothstep(.548,.573,y)*(1.-smoothstep(.66,.686,y))*(1.-smoothstep(.005,.051,p.x));
rgb*=1.-vec3(.20,.42,.32)*smoothstep(.16,.31,-N.x)*sideNose;
float nosePlane=y<.624?.023*(.624-y)/.052:.046*(y-.624)/.045;
float litEdge=1.-smoothstep(.0032,.009,abs(uv.x-.523+nosePlane));
rgb+=vec3(2.04,1.51,.893)*litEdge*sideNose*smoothstep(.172,.573,angle);
rgb+=vec3(.273,.147,.098)*max(0.,1.-length((field-vec2(.504,.610))/vec2(.005,.011)));
float lipShade=exp(-pow(abs((y-.766)*44.),2.)-pow(p.x*10.,2.));
rgb*=1.-vec3(.205,.681,.596)*lipShade;
rgb*=1.-vec3(.3,.43,.48)*max(0.,1.-length((p-vec2(.081,.753))/vec2(.015,.006)));
rgb+=vec3(.781,.431,.34)*exp(-pow(abs((y-.779)*160.),2.)-pow(abs((field.x-.473)*64.),2.));
// An arched upper lip and a jaw-driven lower edge keep the painted corners.
float cry=faceState.y;
float mx=(field.x-.5)/(.087+.033*cry);
float mx2=mx*mx;
float openLip=max(0.,1.-mx2);
float upper=.753-(.017*cry+.003)*openLip+.003*cos(6.*mx);
float bottom=.759+.058*cry*pow(openLip,.73)-.009*mx2;
float innerLip=smoothstep(upper-.003,upper+.002,y)*(1.-smoothstep(bottom-.002,bottom+.003,y));
float yy=(y-upper)/max(.002,bottom-upper);
float speaking=smoothstep(.095,.38,cry);
float line=mix(.78,1.,speaking)*(1.-smoothstep(.91,1.026,abs(mx)));
vec3 cavern=mix(vec3(.049,.003,.016),vec3(.193,.016,.026),smoothstep(.31,.78,yy));
float tooth=smoothstep(.11,.2,yy)*(1.-smoothstep(.294-.084*mx2,.354-.078*mx2,yy))*(1.-smoothstep(.47,.78,abs(mx)));
float tongue=smoothstep(.621+.132*mx2,.813+.17*mx2,yy)*(1.-smoothstep(.853,1.,yy));
cavern=mix(cavern,vec3(.74,.429,.349),tooth*speaking);
cavern=mix(cavern,vec3(.495,.069,.078),tongue);
rgb=mix(rgb,cavern,line*innerLip);
float wing=abs(field.x-.5);
 float wingLine=abs(y-.75-.003*cos(6.*mx));
 float accent=smoothstep(.061,.083,wing)*(1.-smoothstep(.092,.113,wing))*(1.-smoothstep(.002,.008,wingLine));
 rgb=mix(rgb,vec3(.059,.002,.011),.77*accent*(1.-speaking));
 rgb+=vec3(.29,.116,.076)*speaking*line*exp(-pow(abs(y-bottom-.011)*217.,2.)-mx2*7.);

rgb*=1.-vec3(.31,.36,.308)*lid*(1.-smoothstep(.215,.59,dye.g));
rgb*=1.-vec3(.013,.18,.09)*irisMask;
rgb+=vec3(.342,.012,.016)*smoothstep(.452,.493,y)*irisMask;
 rgb*=1.-vec3(.024,.087,.112)*mask;
 rgb+=vec3(.118,.01,.013)*lips*(1.-speaking)*max(0.,1.-abs(y-.769)*50.);
rgb+=vec3(1.,.80,.69)*glimmer*irisMask;
rgb+=vec3(1.,.36,.19)*max(0.,1.-length(reflection))*irisMask;
rgb=mix(rgb,vec3(.036,.002,.009),.94*smoothstep(.6,.95,faceState.w)*lid);
outgoingLight=rgb;
`,Iw=`
vec3 pigment=diffuseColor.rgb;
vec3 N=normal;
vec3 V=normalize(vViewPosition);
float along=clamp(abs(dot(N,V)),0.,1.);
float sun=dot(N,normalize(vec3(.63,.61,.51)));
float shade=1.-getShadowMask();
float edge=1.-smoothstep(.012,.133,along);
float lit=smoothstep(-.087,.016,sun-.45*shade);
float bounce=.38+.49*clamp(-N.y,0.,1.);
vec3 tint=mix(vec3(.59,.407,.593),vec3(1.022,.91,.92),lit);
float fade=clamp((.93+.098*sun-.09*shade),.23,1.2);
vec3 rgb=pigment*tint*fade;
vec3 warmLight=vec3(1.,.61,.315);
float reflected=dot(N,normalize(vec3(.095,.43,.89)));
float gold=smoothstep(.106,.318,pigment.g)*smoothstep(.32,.59,pigment.r)*(1.-smoothstep(.44,.93,pigment.b/max(.001,pigment.g)));
float rim=(1.-smoothstep(.048,.31,along))*smoothstep(.014,.68,N.x+.57*N.y);
float strand=0.;
#ifdef CONTOUR_HAIR
    // The sheen follows the lock in its bind space and rolls with the camera.
    vec3 q=modelPt-vec3(0.,2.863,-.022);
    float fringe=smoothstep(2.55,2.876,modelPt.y);
    float tonal=mix(.72,1.,fringe);
    float sheenY=q.y+.42*abs(q.x)-.054+.035*sin(q.x*19.3+2.*q.z);
    float part=sin(82.*q.x-33.*q.y+55.*q.z);
    float ink=1.-smoothstep(.011,.12,along);
    float soft=(1.-smoothstep(.0,.038,abs(sheenY-.072)))*(.55+.36*part);
    float facet=smoothstep(.267,.42,N.y+.22*N.z);
    float band=(1.-smoothstep(.004,.013,abs(sheenY-.064-part*.005)))*facet;
    float neck=1.-smoothstep(2.44,2.9,modelPt.y);
    float shaded=smoothstep(.25,.64,sun-.394*shade)*.55+smoothstep(-.21,-.11,sun-.47*shade)*.45;
    rgb=pigment*mix(vec3(.584,.35,.413),vec3(1.084,.95,.965),shaded)*tonal;
    rgb+=vec3(.184,.018,.012)*neck*max(.15,shaded)*pigment.r;
    float luster=smoothstep(.08,.497,N.y+.48*N.x+.116*N.z);
    float fine = 1.-smoothstep(.097,.17,along);
    float glaze=smoothstep(.677,.85,N.y+.356*N.x+.423*N.z);
    rgb+=vec3(.917,.413,.291)*neck*(luster*fine*.78+glaze*.266)*(.51+.47*shaded);
    rgb*=1.-.15*shade*neck;
    rgb+=vec3(.83,.37,.34)*fringe*(.27*band+.25*soft)*smoothstep(.03,.65,along)*(1.-shade*.66);
    rgb+=vec3(.89,.47,.364)*.134*smoothstep(.915,.991,reflected);
    rgb=rgb*mix(1.,.42,ink)+.095*warmLight*(1.-smoothstep(.062,.14,along))*sun*sun;
    float hairs=sin(129.*q.x+63.*q.z+sin(q.y*19.)*3.1);
    float lightTip=smoothstep(2.935,3.074,modelPt.y)*smoothstep(.049,.939,N.y-N.z*.24);
    rgb+=vec3(1.,.627,.43)*lightTip*max(0.,hairs)*.675;
    rgb+=rim*vec3(2.16,1.19,.628)+.28*smoothstep(.85,.99,sun)*pigment;
    rgb+=warmLight*.45*(1.-smoothstep(.077,.134,along))*smoothstep(.061,.357,N.y)*(.67+.33*hairs);
    float silkRim = smoothstep(.613,.892,N.x+.515*N.y)*(1.-smoothstep(.17,.553,along));
    float highlightBand=smoothstep(.31,.49,N.x-.11*N.z)*smoothstep(.115,.182,q.x);
    rgb+=vec3(1.41,.763,.405)*silkRim*(.64+.26*fringe);
    rgb+=vec3(1.18,.65,.347)*highlightBand*(1.-smoothstep(.208,.606,along))*fringe*.7;

    // The longitudinal sheen is tied to the spline of each lock. Unlike a
    // world-space comb, these lines cannot slide when the head rotates.
    float lane=floor(loom.x+.5);
    float across=(loom.x-lane)*2.;
    float lengthwise=loom.y;
    float strandPhase=1.731*lane+2.67*lengthwise;
    float section=across+.069*sin(strandPhase+across*3.4)
                   +.034*sin(7.2*lengthwise+.93*lane);
    float fiberAA=1.-smoothstep(.046,.166,fwidth(section));
    float pigmentBand=.5+.5*cos(27.34*section+.774*lane);
    float etched=pow(pigmentBand,8.)*fiberAA;
    float rootShade=1.-smoothstep(.02,.3,lengthwise);
    float tips=smoothstep(.53,.98,lengthwise);
    float film=.50+.5*sin(63.45*section+3.5*sin(11.2*section+strandPhase));
    float gleam=abs(lengthwise-(.259+.046*sin(1.53*lane)+.054*across*across
                      +.029*across+.045*N.y+.011*film));
    float softLight=1.-smoothstep(.016,.115,gleam);
    float lockReflection=1.-smoothstep(.001,.025,gleam);
    float edgeLight=(1.-smoothstep(.01,.24,abs(across-.774+.05*sin(strandPhase))))*fiberAA;
    vec3 under=rgb*vec3(1.06,.89,.86);
    under*=1.-.29*rootShade-.33*etched-.089*(1.-film)*fiberAA;
    under=mix(under,under*vec3(.694,.649,.911),.71*tips);
    under+=vec3(.34,.108,.078)*(softLight*.23+lockReflection*.59)*(.42+film*.58)
           *(.13+.87*shaded)*(1.-.78*shade);
    under+=vec3(.21,.056,.024)*(edgeLight*.41+pow(film,7.)*fiberAA*.134)
            *(.6+.4*shaded)*(1.-.6*shade);
    rgb=mix(rgb,under,step(1.32,loom.x));
#elif defined(CONTOUR_ARMOR)
    float lacquer=(1.-gold);
    float sparkle=smoothstep(.942,.994,reflected);
    float facet=dot(N,normalize(vec3(-.23,.57,.82)));
    float strip=abs(sun-.52+.196*N.x);
    float reflection=(1.-smoothstep(.0,.072,strip))*smoothstep(.33,.75,N.z);
    float goldBand=smoothstep(.52,.63,sun)+.48*smoothstep(.91,.97,facet);
    rgb=pigment*mix(vec3(.48,.323,.55),vec3(.987,.90,.993),lit)*(.978-.16*shade);
    rgb+=vec3(.101,.048,.115)*lacquer*(.175*reflection+.55*sparkle+.195*step(.899,facet));
    vec3 foil=pigment*mix(vec3(.68,.313,.237),vec3(1.125,1.03,.924),goldBand);
    foil+=vec3(.69,.49,.258)*(.33*reflection+.51*sparkle+step(.978,sun));
    rgb=mix(rgb,foil,gold);
    rgb*=1.-.52*edge;
    rgb+=rim*(.27+.64*gold)*warmLight;
#elif defined(CONTOUR_FINGERS)
    rgb=pigment*mix(vec3(.571,.267,.331),vec3(1.064,.746,.792),smoothstep(-.10,.026,sun-.45*shade));
    rgb=mix(vec3(.065,.004,.011),rgb,.39+smoothstep(.052,.665,along)*.61);
    rgb*=vec3(1.008,.971,.99)+.104*smoothstep(.403,.63,sun)*smoothstep(.331,.624,along);
    rgb*=1.-vec3(.15,.29,.28)*shade;
    rgb+=warmLight*(rim*.483+.112*smoothstep(.75,.88,reflected));
#elif defined(CONTOUR_BLADE)
    float ribbon=.5+.5*cos(14.*N.x+5.*N.y+2.2*modelPt.y);
    float steel=smoothstep(.135,.44,pigment.b);
    vec3 glint=pigment*mix(vec3(.581,.373,.491),vec3(1.17,.976,1.0),smoothstep(.26,.46,ribbon));
    glint+=vec3(.66,.49,.53)*smoothstep(.877,.981,ribbon);
    rgb=mix(rgb,glint,steel);
    rgb+=gold*vec3(.687,.405,.116)*(.095+.51*smoothstep(.741,.901,reflected));
    rgb+=warmLight*(rim*.56+.44*smoothstep(.967,.998,reflected));
#else
    float pale=smoothstep(.32,.78,pigment.g);
    float silkFold=.37*(1.-smoothstep(.044,.414,sun-.47*shade))+.21*smoothstep(.12,.75,shade);
    rgb*=mix(vec3(1.),mix(vec3(.944,.806,.84),vec3(.568,.322,.465),silkFold),pale);
    float weave=smoothstep(.78,.858,reflected)*smoothstep(.63,.9,N.z);
    rgb*=1.-.29*edge;
    rgb+=weave*.12*pigment+step(.968,reflected)*.09*pigment;
    rgb+=rim*warmLight*.67;

    // Overlapping fan motifs are laid out in the original cloth panels,
    // leaving the raised hems, ropes and stitched blossoms free of pattern.
    float longSilk=step(1.92,loom.x)*(1.-step(3.08,loom.x));
    float violet=step(3.92,loom.x)*(1.-step(5.08,loom.x));
    float sleeve=step(5.92,loom.x)*(1.-step(7.08,loom.x));
    vec2 panelUV=vec2(loom.x-2.*longSilk-4.*violet-6.*sleeve,loom.y);
    vec2 repeatCount=vec2(5.,12.)*longSilk+vec2(13.,8.)*violet+vec2(12.,7.)*sleeve;
    vec2 thread=panelUV*repeatCount;
    float woven=0.;
    for(int i=0;i<2;i++){
      vec2 k=thread+vec2(.5,.5)*float(i);
      float u=fract(k.x)-.5,v=fract(k.y);
      float d=length(vec2(u,v*.79));
      float lines=abs(fract(d*7.15)-.5);
      float widthAA=clamp(fwidth(d)*6.,.012,.39);
      float curls=(1.-smoothstep(.018,.059+widthAA,lines))*(1.-smoothstep(.455,.481,d));
      woven=max(woven,curls);
    }
    float farFade=1.-smoothstep(.136,.319,length(fwidth(thread)));
    float stitch=woven*farFade;
    rgb+=stitch*(.61+.39*lit)*(1.-.71*shade)*(
      vec3(.135,.036,.013)*longSilk+vec3(.039,.019,.036)*violet*smoothstep(.31,.79,loom.y)
      +vec3(.083,.038,.012)*sleeve);
    rgb*=1.-(.071*sleeve+.067*longSilk+.086*violet)*stitch;
    float brocade=smoothstep(.107,.162,panelUV.x)*(1.-smoothstep(.81,.91,panelUV.x));
    float sheen=pow(max(0.,dot(N,normalize(vec3(-.45,.65,.83)))),8.);
    rgb+=longSilk*vec3(.128,.009,.015)*(.48+.52*brocade)*sheen;
#endif
outgoingLight=rgb;
`,Pw=new Set(["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","Sode","Obidome","Hanabira","Greaves","Tsuba","GlovePlates","Saya"]),Lw=new Set(["SakuraBlade","Naginata","Moonsteel","WaningMoon"]);function Px(i,e,t){let n=i.name==="Portrait"||i.name==="Cornea",s=Pw.has(i.name),r=n?"SKIN":i.name==="Hands"?"FINGERS":i.name==="SakuraSilk"?"HAIR":Lw.has(i.name)?"BLADE":s?"ARMOR":"ROBE",o=new Tr({side:yt,vertexColors:!n,map:n?i.material.map:null});i.castShadow=i.name!=="Cornea",i.receiveShadow=!0,o.customProgramCacheKey=()=>"rose:"+r,o.onBeforeCompile=a=>{a.uniforms.faceState=e,a.uniforms.gaze=t,a.vertexShader=`varying vec3 modelPt; varying vec2 loom;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 modelPt = position; loom = uv;`),a.fragmentShader="#define CONTOUR_"+r+`
varying vec3 modelPt; varying vec2 loom;
uniform vec4 faceState;uniform vec2 gaze;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`),n&&(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",Rw)),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",(n?Cw:Iw)+`
#include <opaque_fragment>`)},i.material=o}function Lx(i,e,t){let n=i.clone(!1);n.name=i.name+"_Ink",n.position.set(0,0,0),n.quaternion.identity(),n.scale.setScalar(1),n.castShadow=!1,n.receiveShadow=!1,n.morphTargetInfluences=i.morphTargetInfluences;let s=new mt({side:rn,color:t,depthWrite:!1});return s.customProgramCacheKey=()=>"pen",s.onBeforeCompile=r=>{r.uniforms.nib={value:e},r.vertexShader=`uniform float nib;
`+r.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1").replace("#include <project_vertex>",`
    #include <project_vertex>
    vec3 outward=-normalize(transformedNormal);
    float ink=nib*clamp(1.+.097*(abs(mvPosition.z)-1.25),1.,1.72);
    mvPosition.xy+=outward.xy*ink;
    mvPosition.z-=ink*1.63;
    gl_Position=projectionMatrix*mvPosition;
    `)},n.material=s,i.add(n),n}function Nx(i,e){let t=["R","L"].map(S=>{let b=i.getObjectByName("Arm_"+S),w=i.getObjectByName("Forearm_"+S),_=i.getObjectByName("Wrist_"+S);return{upper:b,fore:w,wrist:_,a:w.position.length(),b:_.position.length(),goal:new F,anchor:new F,elbow:new F,end:new F,roll:new St,first:new St,second:new St}}),n=new F,s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F,f=new F,d=49*Math.PI/180,p=Math.hypot(.028,.1),g=new St,m=new St,x=new F;function y(S){let{anchor:b,elbow:w,end:_,goal:v,upper:M,fore:R,wrist:C,roll:E,a:T,b:P}=S,N=a.copy(v).sub(b).length();if(N<.001||(a.multiplyScalar(1/N),o.copy(w).sub(b),o.addScaledVector(a,-o.dot(a)),o.lengthSq()<1e-8))return;o.normalize();let D=Math.max(Math.abs(T-P)+.001,Math.min(T+P-6e-4,N)),k=(D*D+T*T-P*P)/(2*D);if(l.copy(a).multiplyScalar(k).addScaledVector(o,Math.sqrt(Math.max(0,T*T-k*k))),c.copy(a).multiplyScalar(D).sub(l),u.set(0,.028,.1).applyQuaternion(E).normalize(),S===t[1]&&c.dot(u)<P*Math.cos(d)){h.copy(v).sub(b).addScaledVector(u,p);let U=h.length(),V=Math.sqrt(P*P+p*p+2*P*p*Math.cos(d));if(U>Math.abs(T-V)+.001&&U<T+V-.001){a.copy(h).divideScalar(U),o.copy(l).addScaledVector(a,-l.dot(a)).normalize();let W=(U*U+T*T-V*V)/(2*U);l.copy(a).multiplyScalar(W).addScaledVector(o,Math.sqrt(Math.max(0,T*T-W*W))),a.copy(h).sub(l).normalize(),f.copy(u).addScaledVector(a,-u.dot(a)).normalize();let K=Math.asin(p*Math.sin(d)/V);c.copy(a).multiplyScalar(Math.cos(K)).addScaledVector(f,-Math.sin(K)),x.copy(a).multiplyScalar(Math.cos(d-K)).addScaledVector(f,Math.sin(d-K)),E.premultiply(g.setFromUnitVectors(u,x))}}g.setFromUnitVectors(x.copy(w).sub(b).normalize(),l.normalize()),m.setFromUnitVectors(x.copy(_).sub(w).normalize(),c.normalize()),S.first.premultiply(g),S.second.premultiply(m),M.quaternion.copy(M.parent.getWorldQuaternion(g).invert()).multiply(S.first),R.quaternion.copy(S.first).invert().multiply(S.second),C.quaternion.copy(S.second).invert().multiply(E)}return function(b,w=1){if(!b||w<.001)return;e.updateWorldMatrix(!0,!1),n.set(0,-b,0).applyMatrix4(e.matrixWorld);let _=t[1];if(_.wrist.updateWorldMatrix(!0,!1),s.set(0,.028,.1).applyMatrix4(_.wrist.matrixWorld),r.copy(n).sub(s).multiplyScalar(w),!(r.lengthSq()<25e-10)){for(let v of t)v.upper.getWorldPosition(v.anchor),v.fore.getWorldPosition(v.elbow),v.wrist.getWorldPosition(v.end),v.upper.getWorldQuaternion(v.first),v.fore.getWorldQuaternion(v.second),v.wrist.getWorldQuaternion(v.roll),v.goal.copy(v.end);_.goal.add(r);for(let v=0;v<4;v++)for(let M of t){let R=x.copy(M.goal).sub(M.anchor).length(),C=.165,E=M.a+M.b-.007;if(!(R>=C&&R<=E)){x.multiplyScalar((Math.max(C,Math.min(E,R))-R)/Math.max(R,1e-6));for(let T of t)T.goal.add(x)}}for(let v of t)y(v)}}}var{smoothstep:Dx,clamp:zd}=$t,Nw=new F(0,1,0),Dw=new F(1,0,0),Uw=new Xe,Cl=new St,Gd=new St,Hd=new F,Ux=new F,gn=new F,Si=new F,ta=new F,Il=new F,Fx=new F,kn=new F,Hr=new F,Pl=new St,Ox=new St,qs=new F,Vd=new F,kx=new F,Ll=new St,Wd=new St;function Bx(i,e,t){qs.copy(e).normalize().negate(),Vd.crossVectors(qs,t).normalize(),kx.crossVectors(Vd,qs),i.setFromRotationMatrix(Uw.makeBasis(Vd,qs,kx))}function zx(i){let e=i.getObjectByName("Hips"),t=[-1,1].map(a=>{let l=a===1?"_L":"_R",c=i.getObjectByName("Thigh"+l),u=i.getObjectByName("Shin"+l),h=i.getObjectByName("Foot"+l);return{sign:a,thigh:c,shin:u,foot:h,top:u.position.length(),bottom:h.position.length(),target:new F,sole:new St,anchor:new F,weight:0,release:!1}}),n=0,s=0;function r(){n=0,s=0,t.forEach(a=>{a.weight=0,a.release=!1})}function o({index:a,cycle:l,dx:c,dz:u,charge:h,air:f,dt:d,floor:p,ground:g}){if(f>0||[8,12].includes(a)){r();return}let m=a===1,y=Math.hypot(c,u)>.001&&(m||h>0),S=Math.atan2(c,u)-i.rotation.y;if(y){let R=Math.atan2(Math.sin(S-s),Math.cos(S-s));s+=R*(n<.01?1:1-Math.exp(-d*24))}let b=Math.sin(s),w=Math.cos(s),_=y?h>0?1:1-Dx(w,.86,.999):0;n+=(_-n)*(1-Math.exp(-d*33)),n<.001&&(n=0);let v=y?n:0,M=0;for(let R of t){let{sign:C,thigh:E,shin:T,foot:P,top:N,bottom:D}=R,k=e.quaternion;if(Il.copy(E.position).applyQuaternion(k).add(e.position),Cl.copy(k).multiply(E.quaternion),Gd.copy(Cl).multiply(T.quaternion),Fx.copy(T.position).applyQuaternion(Cl).add(Il),kn.copy(P.position).applyQuaternion(Gd).add(Fx),Pl.copy(Gd).multiply(P.quaternion),v>0){let te=Bg(b,w,l,C,h>0);kn.lerp(Hr.set(te.x,te.y,te.z),v),Ox.setFromAxisAngle(Nw,te.yaw).multiply(Ll.setFromAxisAngle(Dw,te.pitch)),Pl.slerp(Ox,v)}Hr.copy(kn).applyQuaternion(i.quaternion).add(i.position);let U=0,V=(l+(C===1?.5:0)+.5)%1-.5;if(y&&Math.abs(V)>wd(b,h>0)||kn.y>.206||[6,9,11,14].includes(a))R.weight=0,R.release=!1;else if(kn.y<.158&&!R.weight&&!R.release&&(R.anchor.copy(Hr),R.weight=1),R.weight){ta.copy(R.anchor).sub(Hr),ta.y=0;let te=ta.length(),pe=1-Dx(kn.y,.147,.211);(te>.185||R.release)&&(R.release=!0,R.weight=Math.max(0,R.weight-d*11)),ta.applyQuaternion(Ll.copy(i.quaternion).invert()),te>.198&&ta.setLength(.198),kn.addScaledVector(ta,R.weight*pe),R.release&&(kn.y+=.052*Math.sin(R.weight*Math.PI)),U=te*R.weight*pe,R.weight===0&&(R.release=!1)}Hr.copy(kn).applyQuaternion(i.quaternion).add(i.position);let K=p?zd(p(Hr.x,Hr.z)-g,-.43,.43):0;if(kn.y+=K,R.target.copy(kn),R.sole.copy(Pl),R.active=v>0||Math.abs(K)>1e-5||U>=4e-5,R.active){gn.copy(kn).sub(Il);let te=Math.sqrt(Math.max(.01,(N+D-.009)**2-gn.x*gn.x-gn.z*gn.z));M=Math.max(M,-gn.y-te)}}M=zd(M,0,.342),e.position.y-=M;for(let R of t){if(!R.active&&!M)continue;let{sign:C,thigh:E,shin:T,foot:P,top:N,bottom:D}=R,k=e.quaternion;Il.copy(E.position).applyQuaternion(k).add(e.position),Cl.copy(k).multiply(E.quaternion),kn.copy(R.target),Pl.copy(R.sole),gn.copy(kn).sub(Il);let U=zd(gn.length(),Math.abs(N-D)+.004,N+D-.0015);gn.normalize();let V=(U*U+N*N-D*D)/(2*U);Si.set(0,0,1).applyQuaternion(Cl),Si.addScaledVector(gn,-Si.dot(gn)).normalize(),v>0&&(qs.set(C*.232+b*.38,0,1),qs.addScaledVector(gn,-qs.dot(gn)).normalize(),Si.lerp(qs,v)),Si.lengthSq()<1e-7&&Si.set(C*.2,0,1),Si.addScaledVector(gn,-Si.dot(gn)).normalize(),Hd.copy(gn).multiplyScalar(V).addScaledVector(Si,Math.sqrt(Math.max(0,N*N-V*V))),Ux.copy(gn).multiplyScalar(U).sub(Hd),Bx(Ll,Hd,Si),Bx(Wd,Ux,Si),E.quaternion.copy(k).invert().multiply(Ll),T.quaternion.copy(Ll).invert().multiply(Wd),P.quaternion.copy(Wd).invert().multiply(Pl)}}return{plant:o,reset:r}}var Ys=i=>Math.max(-1,Math.min(1,i)),Gx=i=>Math.atan2(Math.sin(i),Math.cos(i));function Hx(i){let e=i.filter(a=>/^(Hair_[LR]|Scarf)\d+$/.test(a.name)).map(a=>{let l=Number(a.name.slice(-1)),c=a.name.startsWith("Scarf"),u=c?0:a.name.includes("_L")?1:-1;return{bone:a,speed:(c?20:24)-l*2.5+u*.54,weight:(c?1.29:1)*(.014+.0056*l),x:0,z:0,vx:0,vz:0}}),t=null,n=0,s=0;function r(){t=null,n=s=0;for(let a of e)a.x=a.z=a.vx=a.vz=0}function o(a,l,c,u,h){if(!t||Math.hypot(l-t.x,c-t.z)>2.5){r(),t={x:l,z:c,yaw:u,twist:h};return}if(a>0){let f=Math.cos(u),d=Math.sin(u),p=(l-t.x)/a,g=(c-t.z)/a,m=Ys(((p-n)*f-(g-s)*d)/6),x=Ys(((p-n)*d+(g-s)*f)/7),y=Ys((Gx(u-t.yaw)+.46*Gx(h-t.twist))/(a*8)),S=Ys((p*d+g*f)/9),b=Ys(.46*S+x*.81+.18*Math.abs(y)),w=Ys(y*.95-m*.76),_=1-Math.exp(-a*10);n+=(p-n)*_,s+=(g-s)*_,t={x:l,z:c,yaw:u,twist:h};let v=Math.ceil(a*160),M=a/v;for(let R of e){let C=R.speed;for(let E=0;E<v;E++)R.vx+=M*C*(C*(b-R.x)-1.29*R.vx),R.vz+=M*C*(C*(w-R.z)-1.29*R.vz),R.x+=R.vx*M,R.z+=R.vz*M}}for(let f of e)f.bone.rotateX(f.weight*Ys(f.x)),f.bone.rotateZ(f.weight*Ys(f.z))}return{reset:r,apply:o}}function Vx(i){let e={};for(let t of["Hips","Spine","Chest","Head","Neck","Thigh_R","Shin_R","Thigh_L","Shin_L","Clavicle_R","Clavicle_L"])e[t]=i.getObjectByName(t);return function({hurt:n=0,impact:s=0,stagger:r=0,proud:o=0,bow:a=0}){if(n>0||r>0||a>0){let l=$t.clamp(1-n/.89,0,1),u=.24*(Math.sin(Math.pow(l,.63)*Math.PI)*Math.pow(1-l,.55)),h=Math.sin(s),f=Math.cos(s),d=r*.12+a*.54+u*.22;e.Hips.position.y-=d,e.Spine.rotateX(-u*.68*f+.31*r+.37*a),e.Chest.rotateZ(u*h*.58+.12*r),e.Chest.rotateY(u*h*.32-.15*a),e.Chest.rotateX(-u*.46*f+.15*r+.13*a),e.Neck.rotateX(-.55*u*f+.32*a),e.Head.rotateZ(.37*u*h-.095*r),e.Head.rotateX(.21*r+.21*a);for(let p of["R","L"]){let g=p==="R"?1:.68;e["Thigh_"+p].rotateX(-d*1.39*g),e["Shin_"+p].rotateX(d*2.96*g)}}o>0&&(e.Spine.rotateX(-.036*o),e.Chest.rotateY(-.14*o),e.Head.rotateY(.19*o),e.Head.rotateX(-.046*o))}}var Fw=new Float64Array(1),AE=new Int32Array(Fw.buffer);function Xd(i,e){if(e===$f)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zo||e===ml){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wx(i){let e=new Map,t=new Map,n=i.clone();return Xx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xx(i.children[n],e.children[n],t)}var _u=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new bu(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);o=fs.resolveURL(c,this.path)}else o=fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Do(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jx){try{o[rt.KHR_BINARY_GLTF]=new dp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _p(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new Jd;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new pp(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new mp;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new gp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ow(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],In);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new di(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new il(u),c.distance=h;break;case"spot":c=new nl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Jd=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],In),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},tp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},np=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},sp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},op=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(s)}},ap=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},up=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},bu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},fp=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let g=new Xe,m=new F,x=new St,y=new F(1,1,1),S=new Pn(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,g.compose(m,x,y));let b=null;for(let w in l)if(w==="_COLOR_0"){let _=l[w];S.instanceColor=new Wn(_.array,_.itemSize,_.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){let v=S.geometry;b=new wt,b.name=v.name;for(let M in v.attributes)b.setAttribute(M,v.attributes[M]);for(let M in v.morphAttributes)b.morphAttributes[M]=v.morphAttributes[M];v.index!==null&&b.setIndex(v.index),b.morphTargetsRelative=v.morphTargetsRelative;for(let M of v.groups)b.addGroup(M.start,M.count,M.materialIndex);v.boundingBox!==null&&(b.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(b.boundingSphere=v.boundingSphere.clone()),b.drawRange.start=v.drawRange.start,b.drawRange.count=v.drawRange.count,b.userData=Object.assign({},v.userData),S.geometry=b}let _=l[w];b.setAttribute(w,new Wn(_.array,_.itemSize,_.normalized))}pt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Jx="glTF",Nl=12,qx={JSON:1313821514,BIN:5130562},dp=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nl,r=new DataView(e,Nl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===qx.JSON){let c=new Uint8Array(e,Nl+o,a);this.content=n.decode(c)}else if(l===qx.BIN){let c=Nl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=vp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=vp[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=na[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let g=d.attributes[p],m=l[p];m!==void 0&&(g.normalized=m)}h(d)},a,c,In,f)})})}},mp=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gp=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Mu=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,g=p-c,m=-2*d+3*f,x=d-f,y=1-m,S=x-f+h;for(let b=0;b!==a;b++){let w=o[g+b+a],_=o[g+b+l]*u,v=o[p+b+a],M=o[p+b]*u;r[b]=y*w+S*_+m*v+x*M}return r}},kw=new St,xp=class extends Mu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return kw.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yx={9728:Pt,9729:nn,9984:ko,9985:lh,9986:ll,9987:Bi},Kx={33071:$n,33648:yo,10497:Li},qd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bw={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},Yd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),i.DefaultMaterial}function Vr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Hw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vw(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kd(t.attributes):e=i.indices+":"+Kd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kd(i.targets[n]);return e}function Kd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ww(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xw=new Xe,_p=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ow,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ar(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Do(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Vr(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(fs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=qd[s.type],a=na[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=qd[s.type],c=na[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,g,m;if(d&&d!==h){let x=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,S=t.cache.get(y);S||(g=new c(a,x*d,s.count*d/u),S=new _r(g,d/u),t.cache.add(y,S)),m=new Ds(S,l,f%d/u,p)}else a===null?g=new c(s.count*l):g=new c(a,f,s.count*l),m=new Nt(g,l,p);if(s.sparse!==void 0){let x=qd.SCALAR,y=na[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,w=new y(o[1],S,s.sparse.count*x),_=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,M=w.length;v<M;v++){let R=w[v];if(m.setX(R,_[v*l]),l>=2&&m.setY(R,_[v*l+1]),l>=3&&m.setZ(R,_[v*l+2]),l>=4&&m.setW(R,_[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Yx[f.magFilter]||nn,u.minFilter=Yx[f.minFilter]||Bi,u.wrapS=Kx[f.wrapS]||Li,u.wrapT=Kx[f.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==nn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(m){let x=new sn(m);x.needsUpdate=!0,d(x)}),t.load(fs.resolveURL(f,r.path),g,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),qi(f,o),f.userData.mimeType=o.mimeType||Ww(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Po,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Io,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],In),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let u=r.alphaMode||Yd.OPAQUE;if(u===Yd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Yd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mt){let h=r.emissiveFactor;a.emissive=new Te().setRGB(h[0],h[1],h[2],In)}return r.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Vr(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Vw(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Zx(new wt,c,t),c.mode===si.TRIANGLE_STRIP?f=f.then(d=>Xd(d,ml)):c.mode===si.TRIANGLE_FAN&&(f=f.then(d=>Xd(d,zo))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?zw(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let g=u[d],m=o[d],x,y=c[d];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,b=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=S&&b?new Ga(g,y):new xt(g,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===si.LINES)x=new Va(g,y);else if(m.mode===si.LINE_STRIP)x=new Mr(g,y);else if(m.mode===si.LINE_LOOP)x=new Wa(g,y);else if(m.mode===si.POINTS)x=new Xa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&Hw(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),qi(x,r),m.extensions&&Vr(s,x,m),t.assignFinalMaterial(x),h.push(x)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Vr(s,h[0],r),h[0];let f=new Mn;r.extensions&&Vr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn($t.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Xe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ha(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],g=d.target,m=g.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],g=h[3],m=h[4],x=[];for(let S=0,b=f.length;S<b;S++){let w=f[S],_=d[S],v=p[S],M=g[S],R=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,_,v,M,R);if(C)for(let E=0;E<C.length;E++)x.push(C[E])}let y=new hs(r,void 0,x);return qi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Xw)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new F().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Co:c.length>1?u=new Mn:c.length===1?u=c[0]:u=new pt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&Vr(n,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Mn;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&Vr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Wx(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof wn||f instanceof sn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ks[r.path]===Ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ks[r.path]){case Ks.weights:u=as;break;case Ks.rotation:u=ls;break;case Ks.translation:case Ks.scale:u=Bs;break;default:n.itemSize===1?u=as:u=Bs;break}let h=s.interpolation!==void 0?Bw[s.interpolation]:xr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new u(l[d]+"."+Ks[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ls?xp:Mu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qw(i,e,t){let n=e.attributes,s=new Vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let u=yp(na[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let g=yp(na[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Zx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=vp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),qi(i,e),qw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Gw(i,e.targets,t):i})}async function bp(i,e=!1){let t=globalThis.kasumiData(e?"AYANO":"MODEL"),{scene:n,animations:s}=await new _u().parseAsync(t.buffer,"");i.add(n);let r=Vx(n),o=e?null:zx(n),a=n.getObjectByName("Hizakura_Skin"),l=n.getObjectByName("Katana"),c=e?null:Nx(n,l),u=a.skeleton.bones,h=n.getObjectByName("Portrait"),f=n.getObjectByName("Cornea"),d=n.getObjectByName("SakuraBlade"),p=n.getObjectByName("Naginata"),g={value:new dt},m={value:new De},x=a.skeleton.bones.filter(oe=>oe.name.startsWith("Scarf")||oe.name.startsWith("Hair_")||oe.name.startsWith("Skirt")),y=e?null:Hx(x),S=e?ln:[...ln,...ln.map(([oe])=>["Nagi_"+oe]),["Banner"]];if(e&&n.scale.setScalar(1.09),n.traverse(oe=>{if(!oe.isMesh)return;if(oe.frustumCulled=!1,!e){Px(oe,g,m);return}if(oe===h||oe===f){oe.material=new mt({map:oe.material.map,side:yt}),oe.material.customProgramCacheKey=()=>e?"moon":"sakura",oe.material.onBeforeCompile=ne=>{ne.uniforms.faceState=g,ne.fragmentShader=`uniform vec4 faceState;
`+ne.fragmentShader,ne.fragmentShader=ne.fragmentShader.replace("#include <map_fragment>",`
          vec2 uvEye = vMapUv;
          vec2 irisPos = vec2((abs(uvEye.x-.5)-.225)/.069,(uvEye.y-.459)/.048);
          float pupilArea = 1.-smoothstep(.63,1.22,length(irisPos));
          float turn = .006*sin(faceState.z*1.89) + .0025*sin(4.13*faceState.z);
          uvEye.x += turn * pupilArea;
          uvEye.y += .0025 * sin(faceState.z*2.35) * pupilArea;
          diffuseColor *= texture2D(map, uvEye);
        `),ne.fragmentShader=ne.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 uvFace=vMapUv;
 vec2 p=vec2(abs(uvFace.x-.5),uvFace.y);
 float eyeZone=smoothstep(.07,.173,p.x)*(1.-smoothstep(.39,.49,p.x))*smoothstep(.357,.412,p.y)*(1.-smoothstep(.50,.555,p.y));
 vec3 eyeTint=vec3(outgoingLight.r*.70,outgoingLight.g*.84+outgoingLight.b*.19,outgoingLight.r*1.34+outgoingLight.b*.33);
 outgoingLight=mix(outgoingLight,eyeTint,eyeZone*faceState.x*(1.-smoothstep(.22,.69,outgoingLight.g)));
 float refocus = length(vec2((p.x - .227) / .063, (uvFace.y - .452) / .052));
 float iris = (1. - smoothstep(.77,1.1,refocus)) * (1.-faceState.w);
 float inner = (1.-smoothstep(.24,.49,refocus));
 outgoingLight.rgb *= 1.-inner*.21;
 outgoingLight.rgb += mix(vec3(.14,.021,.021),vec3(.065,.065,.177),faceState.x)*iris*smoothstep(.45,.50,uvFace.y);
 vec2 spec = vec2((p.x-.201+.004*sin(faceState.z*2.))/.0082,(uvFace.y-.449)/.008);
 outgoingLight.rgb += vec3(.77,.65,.58)*(1.-smoothstep(.0,1.42,length(spec)))*iris;
 vec2 caustic=vec2((p.x-.262)/.013,(uvFace.y-.479)/.005);
 outgoingLight.rgb+=vec3(.71,.39,.21)*(1.-smoothstep(.0,1.,length(caustic)))*iris;
 float opening=faceState.y;
 float mouth=length(vec2((uvFace.x-.5)/.076,(uvFace.y-.776)/(.00012+opening*.028)));
 outgoingLight=mix(outgoingLight,vec3(.116,.013,.037),smoothstep(.11,.48,opening)*(1.-smoothstep(.91,1.,mouth)));
 vec2 blush=vec2((p.x-.34)/.14,(p.y-.57)/.062);
 outgoingLight*=1.-vec3(.01,.122,.127)*exp(-dot(blush,blush));
 float line=.294-.053*cos(uvFace.x*6.28+.42)+.074*sin(uvFace.x*10.3)+.014*sin(uvFace.x*30.);
 float brow=1.-smoothstep(line-.017,line+.058,uvFace.y);
 float cheekLight = smoothstep(.04,.49,uvFace.x) * (1.-smoothstep(.57,.91,uvFace.x));
 vec3 warm=vec3(1.005,.898,.873);
 vec3 cool=vec3(.81,.633,.752);
 outgoingLight *= mix(cool,warm,.32+.68*cheekLight);
 float lip = length(vec2((uvFace.x-.492)/.029,(uvFace.y-.785)/.007));
 outgoingLight += vec3(.23,.14,.092)*exp(-lip*lip);
 float cheek=abs(uvFace.x-.5);
 float shade=smoothstep(.29,.51,cheek)*.59+brow*.44+smoothstep(.859,1.,uvFace.y)*.43;
 outgoingLight*=mix(vec3(1.,.96,.94),vec3(.68,.36,.44),min(1.,shade));
 float highlight=exp(-pow(abs((uvFace.y-.618)*49.),2.)-pow(abs((uvFace.x-.497)*78.),2.));
 outgoingLight+=vec3(.22,.19,.13)*highlight;
 #include <opaque_fragment>
 `)};return}let Y=new Tr({vertexColors:!0,side:yt}),ae=oe.name==="SakuraSilk",G=["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","SakuraBlade","Moonsteel","Gekkou","WaningMoon","Naginata"].includes(oe.name);Y.customProgramCacheKey=()=>ae?"hair":G?"lacquer":"cloth",Y.onBeforeCompile=ne=>{ne.vertexShader=`varying vec3 modelPt;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
modelPt=position;`),ne.fragmentShader=`varying vec3 modelPt;
`+(ae?`#define HAIR_LOCK
`:G?`#define LACQUER
`:"")+ne.fragmentShader,ne.fragmentShader=ne.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 N=normal;
 float key=dot(N,normalize(vec3(-.5,.68,.57)));
 float faceTerm=max(0.,dot(normalize(vViewPosition),N));
 float rim=pow(1.-min(faceTerm,1.),3.);
 float lightBand=smoothstep(.04,.116,key);
 vec3 baseTint=mix(vec3(.61,.42,.61),vec3(1.03,.961,.95),lightBand);
 vec3 rgb=diffuseColor.rgb*baseTint*(.92+.11*key);
 float glint=dot(N,normalize(vec3(-.29,.44,.86)));
 float sunset=clamp(N.x*.53+N.y*.79,.0,1.);
 #ifdef HAIR_LOCK
   float top=dot(modelPt.xz,modelPt.xz);
   float arc=modelPt.y+.72*top+.024*sin(modelPt.x*19.);
   float highlight=(1.-smoothstep(.005,.024,abs(arc-3.035)))*smoothstep(.09,.44,faceTerm);
   float highlight2=(1.-smoothstep(.004,.012,abs(arc-3.011)))*smoothstep(.22,.45,faceTerm);
   float scatter=.58+.42*clamp(sin(modelPt.x*147.+modelPt.z*73.)+.46,0.,1.);
   rgb=mix(rgb,rgb*vec3(.77,.58,.72),1.-smoothstep(1.95,2.85,modelPt.y));
   rgb+=(.39*highlight+.18*highlight2)*scatter*vec3(1.,.69,.47);
   rgb+=smoothstep(.976,.996,glint)*diffuseColor.rgb*.31;
   rgb+=rim*sunset*vec3(.97,.48,.265);
   rgb*=.64+.36*smoothstep(.032,.154,faceTerm);
 #elif defined(LACQUER)
   float metal=smoothstep(.145,.62,diffuseColor.g)*smoothstep(.35,.66,diffuseColor.r);
   float spec=step(.973,glint)*.22+smoothstep(.967,.999,glint)*.36;
   float sheen=step(.75,N.y)*step(.11,N.z)*.12;
   rgb+=(spec+sheen)*mix(vec3(.114,.071,.146),vec3(1.,.889,.586),metal);
   rgb+=rim*(.053+sunset)*vec3(.53,.248,.135);
   rgb*=.81+.19*smoothstep(.0,.144,faceTerm);
 #else
   rgb+=smoothstep(.948,1.,glint)*diffuseColor.rgb*.114;
   rgb+=rim*max(0.,-N.x*.55+N.y*.78)*vec3(.46,.24,.211);
 #endif
 outgoingLight=rgb;
 #include <opaque_fragment>
 `)},oe.material=Y}),!e)for(let[oe,Y,ae]of[["Portrait",.00221,5182240],["SakuraSilk",94e-5,6689836],["Kanzashi",.0013,4856094],["Hands",.00194,6625066],["Kosode",.00174,4789546],["Scarlet",.00152,3803931],["Hizakura_Skin",.0038,2493985]]){let G=n.getObjectByName(oe);G&&Lx(G,Y,ae)}let b=new rl(n),w=S.map(([oe])=>{let Y=b.clipAction(hs.findByName(s,oe));return Y.setLoop(qh,1),Y.clampWhenFinished=!0,Y}),_=-1,v=0,M=0,R=0,C=0,E=!1,T=u.map(oe=>/^(Hips$|Thigh_|Shin_|Foot_)/.test(oe.name)),P=u.map(oe=>oe.quaternion.clone()),N=n.getObjectByName("Hips"),D=N.position.clone(),k=u.map(oe=>oe.quaternion.clone()),U=u.map(oe=>oe.quaternion.clone()),V=N.position.clone(),W=!1;function K(){W&&(u.forEach((oe,Y)=>oe.quaternion.copy(U[Y])),N.position.copy(V),W=!1)}function te(){o?.reset(),y?.reset(),K(),b.stopAllAction(),_=-1,R=0,C=0,E=!1,v=0}function pe({t:oe,x:Y,z:ae,face:G,air:ne,index:J,u:de,direct:Ue=!1,hurt:_e=0,weapon:Ve=0,expression:$e=-1,charge:Fe=0,win:ut=!1,ground:ct=0,impact:Ft=0,stagger:ot=0,proud:qt=0,bow:Et=0,illustration:Rt=!1,duration:ue=0,cycle:je=0,dx:z=0,dz:bt=0,floor:ft=null}){p&&(p.visible=!!Ve,d.visible=!Ve);let Qe=Rt&&!e?32:J+(Ve&&!e?16:0),he=_<0,Tt=Math.min(.09,Math.max(0,oe-R));if(R=oe,Qe!==_||!Ue&&J>1&&de<C-.36){v=0,E=_>=0&&Math.floor(_/16)!==Math.floor(Qe/16);let Ae=_%16>=2&&_%16<6&&Qe===_+1,L=ue*(ln[J]?.[3]??0),H=J===12&&[6,9,11,14].includes(_%16)?.116:Ve||E||_%16===12?.078:L>0?$t.clamp(.83*L,.082,.105):.086;M=_<0||Ue?0:Ae?Math.min(.042,H):J===0?_%16>1?.235:.175:J===1?.163:H,_%16===1&&!Ue&&u.forEach((ee,le)=>{T[le]&&ee!==N&&P[le].copy(ee.quaternion)}),K(),_>=0&&w[_].stop(),u.forEach((ee,le)=>ee.quaternion.copy(k[le])),_=Qe;let ie=w[Qe];ie.reset().play(),ie.paused=!0}K(),C=de;let ze=v;if(v+=Tt,w[Qe].time=de*w[Qe].getClip().duration,b.update(0),W=!0,u.forEach((Ae,L)=>U[L].copy(Ae.quaternion)),V.copy(N.position),v<M){let Ae=H=>Math.min(1,(1-$t.smoothstep(v,0,H))/Math.max(1e-8,1-$t.smoothstep(ze,0,H))),L=Ae(M),A=Ae(M*(J===1?.68:J===0?.76:.97));u.forEach((H,ie)=>H.quaternion.slerp(P[ie],T[ie]?A:L)),N.position.lerp(D,A)}u.forEach((Ae,L)=>P[L].copy(Ae.quaternion)),D.copy(N.position);for(let Ae of x){let L=+Ae.name.slice(-1)||0,A=Ae.name.startsWith("Skirt")||Rt?.012:.019;if(Ae.name.startsWith("Hair_")&&(Et>0||ot>0)){let H=[.51,.32,.14,.05,0][L]||0;Ae.rotateX(-(Et*.94+ot*.48)*H)}Ae.rotateZ(Math.sin(oe*3.84-.8*L)*A),Ae.rotateX(Math.cos(oe*3.38-.68*L)*A*.41)}if(r({hurt:_e,impact:Ft,stagger:ot,proud:qt,bow:Et}),Fe>0&&n.getObjectByName("Spine").rotateZ(.008*Math.min(1,Fe*1.3)*Math.sin(oe*32)),n.position.set(Y,.01+ct+Math.max(0,Math.sin(Math.PI*ne/.69))*1.64,ae),n.rotation.x=0,n.rotation.y=Ue||he?G:e?n.rotation.y+Math.atan2(Math.sin(G-n.rotation.y),Math.cos(G-n.rotation.y))*(1-Math.exp(-Tt*(J>1?41:19))):zg(n.rotation.y,G,Tt,J>1,de*ue,ue*(ln[J]?.[3]??0)),!Ue&&!Rt?y?.apply(Tt,Y,ae,n.rotation.y,N.rotation.y):y?.reset(),!Ue&&o&&o.plant({index:J,cycle:je,dx:z,dz:bt,charge:Fe,air:ne,dt:Tt,floor:ft,ground:ct}),c&&!Rt){let L=Ve?1:J===4||J===5||J===10?$t.smoothstep(de,.249,.302)*(1-$t.smoothstep(de,.713,.769)):0,A=E&&M>0?$t.smoothstep(v/M,.2,1):1;c(Ve?.492:.226,L*A)}if(m.value.set(Rt?.031:0,Rt?-.002:0),h.morphTargetInfluences){let Ae=(oe+1.12)%3.58,L=h.morphTargetInfluences,A=J>1?Math.sin(de*Math.PI):0;L[0]=!Ue||J===0?Math.exp(-(((Ae-1.86)/.048)**2)):0,L[1]=$e===1?1:Rt&&$e<0?.32:Math.min(1,A*1.18+Fe),L[2]=$e===2?1:A*(J===11?.91:J===10?.56:J===6?.59:.07),L[3]=$e===3||ut?1:Rt&&$e<0?.24:0,L[4]=$e===4?1:Math.min(1,_e*1.15+Et+ot*.78);for(let H=1;H<=4;H++)L[H]*=1-L[0]*.94;if(f)for(let H=0;H<5;H++)f.morphTargetInfluences[H]=L[H];g.value.set(e?1:0,L[2],oe,L[0])}return n.updateMatrixWorld(!0),l}return{hero:n,pose:pe,reset:te}}var Wr=[{name:"\u81C9\u90E8",crop:[1091,311,622],span:1.14,x:-.033,y:2.5125,lean:-.292},{name:"\u534A\u8EAB",crop:[1087,470.5,941],span:1.747,x:-.041,y:2.197,lean:-.28},{name:"\u5168\u8EAB",span:3.458,x:.012,y:1.547,lean:-.019}],ri=(i,e,t)=>Math.min(t,Math.max(e,i));function jx(i,e,t){let n=new yr,s=new us(-1,1,1,-1,.05,45),r=yu(n,i);n.add(new Rr(16774651,9998528,1.7),new di(16771801,2.31));let o=new xt(new zt(2,2),new Xt({uniforms:{aspect:{value:1},view:{value:0}},vertexShader:`varying vec2 st;
        void main() {st=uv;gl_Position=vec4(position.xy,.9999,1.);}`,fragmentShader:`varying vec2 st;
        uniform float aspect,view;
        void main() {
          vec2 uv=vec2((st.x-.5)*aspect+.5,st.y);
          vec2 p=uv-vec2(.78,.684);
          float cloud=sin(uv.x*6.7+uv.y*3.)*.4+cos(uv.x*5.-uv.y*7.6)*.22;
          float band=smoothstep(.03,.73,uv.y+.035*cloud)*(1.-smoothstep(.68,1.12,uv.y));
          vec3 color=mix(vec3(.018,.007,.023),vec3(.156,.037,.070),band);
          color+=vec3(.334,.106,.038)*exp(-3.3*dot(p,p));
          color+=vec3(.747,.47,.216)*(.065+.935*(1.-smoothstep(.002,.0038,abs(length(p)-.351))))*(1.-smoothstep(.35,.355,length(p)));
          color+=vec3(.28,.118,.053)*(1.-smoothstep(.0006,.0016,abs(length(p)-.362)));
          float paper=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          color*=.984+.044*paper;
          color*=1.-.426*smoothstep(.22,.77,length(st-.5));
          float underfoot=length((uv-vec2(.504,.059))/vec2(.2,.021));
          color*=1.-view*.71*exp(-underfoot*underfoot);
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`,depthWrite:!1,depthTest:!1}));return o.frustumCulled=!1,o.renderOrder=-200,n.add(o),function(l,c,u=!1){let{left:h,top:f,width:d,height:p}=l;if(d<1||p<1)return;let g=Wr[c.lens],m=g.lean+c.tilt,x=c.coverSpan*c.zoom,y=g.x+c.offsetX+c.panX,S=g.y+c.offsetY+c.panY,b=x*.5,w=b*d/p;s.left=-w,s.right=w,s.top=b,s.bottom=-b,s.position.set(y,S+Math.sin(m)*9,Math.cos(m)*9),s.lookAt(y,S,0),s.updateProjectionMatrix(),o.material.uniforms.aspect.value=d/p,o.material.uniforms.view.value=c.lens===2?1:0,t.hero.visible=!0,t.pose({t:c.time,x:0,z:0,face:c.angle,air:0,index:0,u:c.time/3.4%1,direct:!0,illustration:!0,expression:c.expression}),r(s,t.hero),n.add(t.hero),i.setViewport(h,innerHeight-f-p,d,p),i.setScissor(h,innerHeight-f-p,d,p),i.setScissorTest(!0);try{if(i.render(n,s),u){let _=i.getPixelRatio(),v=document.createElement("canvas");v.width=Math.floor(d*_),v.height=Math.floor(p*_),v.getContext("2d").drawImage(i.domElement,Math.round(h*_),Math.round(f*_),v.width,v.height,0,0,v.width,v.height);let M=document.createElement("a");M.href=v.toDataURL("image/png"),M.download="Kasumi-Hizakura-"+["Face","Portrait","Figure"][c.lens]+".png",M.click()}}finally{e.add(t.hero),i.setScissorTest(!1),i.setViewport(0,0,innerWidth,innerHeight)}}}function $x(i,e,t,n,s){let r={lens:0,angle:0,zoom:1,tilt:0,coverSpan:Wr[0].span,offsetX:0,offsetY:0,panY:0,panX:0,time:0,showSource:!0,overlay:!1,cut:null,magnification:1,rotate:!1,play:!0,expression:-1},o=E=>e.querySelector("#"+E),a=E=>'<svg class="studioIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+E+'"/></svg>',l='<svg class="mon" aria-hidden="true"><use href="#mon"/></svg>';e.innerHTML=`<section class="unscaled">
   <header>
    <div class="sitter">${l}<h2>\u7DCB\u6AFB</h2><span>\u7ACB\u7E6A\u5C0D\u7167</span></div>
    <div class="framing" role="group" aria-label="\u93E1\u4F4D">${Wr.map((E,T)=>'<button id="lens'+T+'">'+E.name+"</button>").join("")}</div>
    <div class="exitPair"><button id="moves">\u6F14\u6B66\u5834</button><button id="leave">\u8FD4\u56DE\u6A19\u984C <kbd>Esc</kbd></button></div>
   </header>
   <div class="portraitPlates">
    <div id="sourceArt" role="img" aria-label="\u7DCB\u6AFB\u6A19\u984C\u756B\u9762\u539F\u59CB\u7ACB\u7E6A"><span><i>\u58F9</i> \u539F\u59CB\u7ACB\u7E6A</span></div>
    <div id="liveFigure" role="group" aria-label="\u53EF\u65CB\u8F49\u7684\u7DCB\u6AFB\u4E09\u7DAD\u6A21\u578B" tabindex="0">
      <span><i>\u8CB3</i> \u5373\u6642\u6A21\u578B</span>
      <small id="cameraHelp">\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E</small>
    </div>
    <b id="wipeLine" aria-hidden="true"><i>\u2039\u3000\u203A</i></b>
    <small id="wipeHelp">\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u4E0A\u4E0B\u9375\u7E2E\u653E</small>
   </div>
   <footer>
    <div><button id="split">${a("M3 4H21V20H3ZM12 4V20")}<span></span></button>
    <button id="wipe" aria-keyshortcuts="B" title="\u540C\u6846\u6BD4\u5C0D B">${a("M12 2V22M9 6H3V18H9M15 6H21V18H15M6 10L4 12L6 14M18 10L20 12L18 14")}<span></span></button>
    <button id="spin">${a("M3 10C3 4 21 4 21 10S3 16 3 10M7 12L3 10L4 15M12 3V21")}\u81EA\u52D5\u65CB\u8F49</button>
    <button id="match">${a("M5 8V3M5 8H10M5 8A8 8 0 1 1 4 15")}\u56DE\u5230\u539F\u4F4D</button></div>
    <div><button id="faceMood">\u8868\u60C5\u3000\u81EA\u7136</button><button id="breath">\u66AB\u505C</button>
    <button id="saveFigure">${a("M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 0 8 13A4 4 0 1 0 16 13")}\u64F7\u53D6\u6A21\u578B</button></div>
   </footer></section>`;let c=o("sourceArt"),u=o("liveFigure"),h=null,f=!1,d=!0,p="",g=c.parentElement,m=!0;function x(E){r.cut=ri(E,0,1);let T=Math.round(r.cut*100);g.style.setProperty("--cut",r.cut*100+"%"),u.setAttribute("aria-valuenow",String(T)),u.setAttribute("aria-valuetext","\u7ACB\u7E6A "+T+"%\uFF0C\u6A21\u578B "+(100-T)+"%")}function y(E){r.overlay!==E&&(E?(m=r.play,r.play=!1):(r.play=m,u.removeAttribute("aria-valuenow"),u.removeAttribute("aria-valuetext")),r.overlay=E,r.showSource=!0,u.setAttribute("role",E?"slider":"group"),u.setAttribute("aria-label",E?"\u539F\u59CB\u7ACB\u7E6A\u8207\u5373\u6642\u6A21\u578B\u5206\u754C":"\u53EF\u65CB\u8F49\u7684\u7DCB\u6AFB\u4E09\u7DAD\u6A21\u578B"),g.classList.toggle("wiping",E))}function S(){d=!0;let E=r.showSource&&r.lens!==2;c.hidden=!E,o("split").querySelector("span").textContent=E?"\u53EA\u770B\u6A21\u578B":"\u7ACB\u7E6A\u5C0D\u7167",o("split").setAttribute("aria-pressed",String(E)),o("wipe").setAttribute("aria-pressed",String(r.overlay)),o("wipe").querySelector("span").textContent=r.overlay?"\u56DE\u5230\u4E26\u6392":"\u540C\u6846\u6BD4\u5C0D",o("spin").setAttribute("aria-pressed",String(r.rotate)),o("breath").textContent=r.play?"\u66AB\u505C":"\u64AD\u653E",u.querySelector("i").hidden=!E,Wr.forEach((T,P)=>o("lens"+P).setAttribute("aria-pressed",String(r.lens===P))),o("faceMood").textContent="\u8868\u60C5\u3000"+["\u81EA\u7136","\u51DD\u8996","\u6230\u543C","\u5FAE\u7B11","\u53D7\u50B7"][Math.max(0,r.expression)],p=""}function b(E){E===2&&y(!1),Object.assign(r,{cut:null,magnification:1,lens:E,angle:0,tilt:0,zoom:1,panX:0,panY:0,rotate:!1,time:0,expression:-1}),S()}function w(E,T){o(E).onclick=()=>{t.play("select",.48),T()}}Wr.forEach((E,T)=>w("lens"+T,()=>b(T))),w("match",()=>b(r.lens)),w("wipe",()=>{y(!r.overlay),b(Math.min(1,r.lens))}),w("split",()=>{r.overlay&&(y(!1),b(r.lens)),r.lens===2?(r.showSource=!0,b(1)):(r.showSource=!r.showSource,S())}),w("spin",()=>{r.overlay&&(y(!1),r.showSource=!1,b(r.lens)),r.rotate=!r.rotate,S()}),w("breath",()=>{r.play=!r.play,S()}),w("faceMood",()=>{r.expression=r.expression===4?-1:Math.max(0,r.expression)+1,S()}),w("leave",n),w("moves",s),w("saveFigure",()=>{f=!0,t.play("seal",.6,1.28)});let _=new Map;function v(E,T=.5,P=.5){if(r.overlay){r.magnification=ri(r.magnification/E,1,3.6),d=!0,p="";return}let N=r.zoom;r.zoom=ri(N*E,.24,2.16);let D=(N-r.zoom)*r.coverSpan;r.panX=ri(r.panX+D*(T-.5)*u.clientWidth/u.clientHeight,-1.75,1.75),r.panY=ri(r.panY+D*(.5-P),-2.98,1.65),d=!0}function M(){let[E,T]=Array.from(_.values());return E?T?{x:(E.x+T.x)/2,y:(E.y+T.y)/2,length:Math.max(1,Math.hypot(E.x-T.x,E.y-T.y)),alt:!0}:{...E}:null}u.onpointerdown=E=>{if(!(E.button!==0||_.size===2)){if(_.set(E.pointerId,{x:E.clientX,y:E.clientY,alt:E.shiftKey}),h=M(),u.setPointerCapture(E.pointerId),r.overlay&&_.size===1){let T=u.getBoundingClientRect();x((E.clientX-T.left)/T.width)}r.rotate=!1,S()}},u.onpointermove=E=>{if(!h||!_.has(E.pointerId))return;let T=_.get(E.pointerId);T.x=E.clientX,T.y=E.clientY;let P=M();if(r.overlay){if(P.length&&h.length)v(h.length/P.length);else if(!P.length){let U=u.getBoundingClientRect();x((P.x-U.left)/U.width)}h=P;return}let N=P.x-h.x,D=P.y-h.y,k=r.coverSpan*r.zoom/Math.max(1,u.clientHeight);if(h.alt?r.panX=ri(r.panX-N*k,-1.75,1.75):r.angle+=.009*N,r.panY=ri(r.panY+D*k,-2.98,1.65),P.length&&h.length){let U=u.getBoundingClientRect();v(h.length/P.length,(P.x-U.left)/U.width,(P.y-U.top)/U.height)}h=P,d=!0};function R(E){_.delete(E.pointerId),h=M()}u.onpointerup=u.onpointercancel=u.onlostpointercapture=R,u.ondblclick=()=>b(r.lens),u.onwheel=E=>{E.preventDefault();let T=u.getBoundingClientRect();v(Math.exp(E.deltaY*(E.deltaMode===1?.027:.0015)),(E.clientX-T.left)/T.width,(E.clientY-T.top)/T.height)};function C(E,T,P,N,D){if(T&&v(Math.exp(T*D*1.43)),r.overlay){(E||P)&&x((r.cut??.5)+(E+P)*D*.62),N&&v(Math.exp(-N*D*1.4));return}if(E&&(r.rotate&&(r.rotate=!1,S()),r.angle+=E*D*2.48),P||N){let k=.883*D*r.zoom*r.coverSpan;r.panX=ri(r.panX-k*P,-1.75,1.75),r.panY=ri(r.panY+k*N,-2.98,1.65)}d=!0}return S(),{stick:C,hints(E){o("cameraHelp").textContent=E?"\u53F3\u6416\u687F\u65CB\u8F49\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u540C\u6846\u6BD4\u5C0D":navigator.maxTouchPoints>0?"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E",o("wipeHelp").textContent=E?"\u53F3\u6416\u687F\u79FB\u52D5\u5206\u754C\u8207\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u56DE\u5230\u4E26\u6392":navigator.maxTouchPoints>0?"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u4E0A\u4E0B\u9375\u7E2E\u653E"},frame(E){let T=u.getBoundingClientRect(),P=[T.left,T.top,T.width,T.height,devicePixelRatio].join("/");if(p!==P){if(d=!0,r.coverSpan=Wr[r.lens].span,r.offsetX=r.offsetY=0,!c.hidden){let[N,D,k]=Wr[r.lens].crop,U=Math.max(T.height/k,c.clientWidth/1672)*r.magnification,V=r.overlay?1151:N,W=r.overlay?Math.max(214,D/r.magnification):D,K=ri(c.clientWidth*.5-V*U,c.clientWidth-1672*U,0),te=ri(T.height*.5-W*U,T.height-941*U,0);r.coverSpan*=T.height/(k*U),r.offsetX=-(K+N*U-c.clientWidth*.5)*r.coverSpan/T.height,r.offsetY=(te+D*U-T.height*.5)*r.coverSpan/T.height,r.overlay&&r.cut===null&&x((K+V*U)/c.clientWidth),c.style.backgroundSize=1672*U+"px "+941*U+"px",c.style.backgroundPosition=K+"px "+te+"px"}p=P}!d&&!r.play&&!r.rotate&&!f||(r.play&&(r.time+=E*.68),r.rotate&&(r.angle+=.426*E),i.sitting(T,r,f),f=!1,d=!1)},key(E){let T={Escape:"leave",Space:"breath",Digit1:"lens0",Digit2:"lens1",Digit3:"lens2",KeyP:"saveFigure",KeyR:"match",KeyV:"split",KeyB:"wipe",KeyT:"spin"};if(T[E]){o(T[E]).click();return}if((E==="Equal"||E==="NumpadAdd")&&v(.88),(E==="Minus"||E==="NumpadSubtract")&&v(1/.88),r.overlay){(E==="ArrowLeft"||E==="ArrowRight")&&x((r.cut??.5)+(E==="ArrowLeft"?-.027:.027)),(E==="ArrowUp"||E==="ArrowDown")&&v(E==="ArrowUp"?.9:1/.9),(E==="Home"||E==="End")&&x(E==="Home"?0:1);return}(E==="ArrowLeft"||E==="ArrowRight")&&(r.rotate=!1,r.angle+=E==="ArrowLeft"?-.12:.12,S()),(E==="ArrowUp"||E==="ArrowDown")&&(r.tilt=ri(r.tilt+(E==="ArrowUp"?.05:-.05),-.47,.97),d=!0)}}}var{sin:Mp,cos:Qx,PI:Yw}=Math;function e1(){let i=[],e=[],t=[],n=new Te(16775898),s=new Te(16487744),r=new Te(12136003);for(let a=0;a<=26;a++){let l=a/26,c=(l-.5)*1.57,u=Math.pow(Mp(l*Yw),.73),h=.313*Qx(c*2),f=Mp(c)*1.04;for(let[d,p,g]of[[0,-.21,s],[.059,-.083,r],[.07,.011,s],[.039,.079,n],[0,.167,n],[-.039,.08,n],[-.058,-.07,s]])i.push(f,d*u,h+p*u),e.push(g.r,g.g,g.b);if(a>0)for(let d=0;d<7;d++){let p=(a-1)*7+d,g=(a-1)*7+(d+1)%7;t.push(p,g,p+7,g,g+7,p+7)}}let o=new wt;return o.setAttribute("position",new lt(i,3)),o.setAttribute("color",new lt(e,3)),o.setIndex(t),[o,new mt({vertexColors:!0,side:yt})]}function t1(){let i=[],e=[],t=[];for(let s=0;s<=30;s++){let r=.747*s/30,o=(1-s/30)**2;for(let a of[3.62,3.828,3.96]){let l=a===3.828?1:.05;i.push(-Mp(r)*a,0,Qx(r)*a-3.65),e.push(o*l,o*l*.42,o*l*.077)}if(s)for(let a=0;a<2;a++){let l=(s-1)*3+a;t.push(l,l+1,l+3,l+1,l+4,l+3)}}let n=new wt;return n.setAttribute("position",new lt(i,3)),n.setAttribute("color",new lt(e,3)),n.setIndex(t),[n,new mt({vertexColors:!0,side:yt,transparent:!0,depthWrite:!1,blending:Nn,opacity:.75})]}var{sin:wi,cos:Ss,abs:sR,min:xn,max:Yi,hypot:Sp,PI:Ti,random:ws}=Math,Kw=2*Ti;function Zw(i){let e=new zt(2,2,34,34).rotateX(-Ti/2),t=new Wn(new Float32Array(720),4);e.setAttribute("params",t);let n=new Xt({uniforms:{graded:{value:0}},vertexShader:`${ux}
    uniform float graded;attribute vec4 params;varying vec4 d;varying vec2 v;varying vec3 tint;
    void main(){v=position.xz;d=params;tint=instanceColor;
      vec4 world=instanceMatrix*vec4(position,1.);
      if(graded>.5)world.y+=riseAt(world.xz);
      gl_Position=projectionMatrix*modelViewMatrix*world;
    }`,fragmentShader:`varying vec4 d;varying vec2 v;varying vec3 tint;
    void main(){
      float t=d.x,mode=d.y,alpha=d.z,cone=d.w;
      float a=abs(atan(v.x,v.y));
      float r=length(v);
      float mask=0.;
      if(mode<.5){
        if(r>1.||r<cone||a>3.14)discard;
        mask=.16+.26*step(r,t)+.46*smoothstep(.935,.992,r)+.41*(1.-smoothstep(.006,.025,abs(t-r)));
      }else if(mode<1.5){
        if(r>1.||a>cone) discard;
        mask=.19+.28*step(r,t)+.5*max(step(.951,r),step(cone-.052,a))+.35*(1.-smoothstep(.005,.026,abs(t-r)));
      }else if(mode<2.5){
        mask=.19+.34*step(v.y*.5+.5,t)+.48*max(step(.913,abs(v.x)),step(.97,abs(v.y)));
        mask+=.21*step(.89,sin(22.*(v.y-abs(v.x)*.11)-t*12.));
      }else if(mode<3.5){
        if(r>1.)discard;
        mask=.058+.65*step(.969,r)+.29*step(.91,r)*step(a,3.142*t);
        mask+=.53*step(.858,r)*step(.85,sin(12.*a+cone));
      }else {
        if(r>1.)discard;
        mask=.55*step(.919,r)+.31*step(.85,r)*step(.7,cos(16.*a+cone));
      }
      gl_FragColor=vec4(tint,min(1.,mask*alpha));
      #include <colorspace_fragment>
    }`,side:yt,depthWrite:!1,transparent:!0}),s=new Pn(e,n,180),r=new pt,o=new Te;s.setColorAt(0,o),s.frustumCulled=!1,s.count=0,s.renderOrder=2,i.add(s);function a(h,f,d,p,g,m,x,y,S,b){if(s.count>=180)return;let w=s.count++;r.position.set(h,.049+w*2e-4,f),r.rotation.y=d,r.scale.set(p,1,g),r.updateMatrix(),s.setMatrixAt(w,r.matrix),s.setColorAt(w,o.setHex(b)),t.setXYZW(w,m,x,y,S)}function l(h,f,d,p=0,g=0,m=16523573){a(h,f,0,d,d,p,0,.9,g,m)}function c(h,f,d,p,g,m){a(h+wi(d)*p/2,f+Ss(d)*p/2,d,g,p/2,m,2,.85,0,16725042)}function u(h){n.uniforms.graded.value=h.story?1:0,s.count=0;for(let p of h.enemies){let g=p.action;if(!g?.warning)continue;let{x:m,z:x,angle:y,key:S,cone:b,radius:w}=g,_=xn(1,g.elapsed/g.wind);if(S==="arrow"||S==="rain")l(g.tx,g.tz,w,_*.55);else if(S==="thrust"||S==="knife"||S==="iaido"||S==="charge")c(m,x,y,w,S==="charge"?2.39:S==="iaido"?1.29:.92,_);else if(S==="twins")for(let v of[-Ti/4,0,Ti/4])c(m,x,y+v,w,1.03,_);else if(S==="storm")for(let[v,M]of[[0,4.2],[6.9,10.3],[13.1,16]])l(m,x,M,_,v/M,15413922);else S==="counter"||S==="guard"||S==="horn"?a(m,x,y,w,w,_,3,.85,h.t*2,S==="counter"?14122751:16749118):S==="quake"?l(m,x,w,_):(a(m,x,y,w,w,_,1,.9,b,16725047),S==="spin"&&l(m,x,2.15,_))}for(let p of h.projectiles)l(p.x,p.z,p.r,.55+.45*p.time/p.duration);let f=h.siege;if(f){(f.phase==="camp"||f.phase==="defend")&&a(...He.camp,0,4.5,4.5,f.progress,3,1,h.t*2,f.gate?7012323:16768105);for(let p of f.targets)p.hp>0&&a(p.x,p.z,0,2.02,2.02,p.hp/p.maxHp,3,.9,h.t*1.36,16759636);if(f.phase==="fork"&&!f.failed&&a(...f.escort,0,1.95,1.95,1,3,1,h.t*2,7012316),f.phase==="yard")for(let[p,g]of[He.first,He.second].entries())f.flames[p]&&a(...g,0,4.12,4.12,f.seals[p],3,1,h.t*2,16760670);if(f.phase==="fork")for(let[p,g]of[[He.east,f.east],[He.west,f.west||f.failed||f.rescued]])g||a(...p,0,4,4,1,3,.9,h.t*2,5757951);f.phase==="chest"&&a(0,-134,0,3.2,3.2,1,3,1,h.t*3,16763719)}h.charge&&a(h.x,h.z,0,1.64,1.64,xn(1,h.charge/.81),3,1,h.t*6,16764506);let d=h.enemies.find(p=>p.id===h.target);d&&a(d.x,d.z,0,1.54,1.54,1,4,1,h.t*4,16770952),s.count>0&&(s.instanceColor.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,t.needsUpdate=!0)}return{render:u,clear(){s.count=0}}}function Jw(i,e){let t=[],n=new Sr(.943,1,54),s=new ks(1),r=new Di(.049,.096,1,6),o=new Map,a=[],l=new Te;for(let p of[n,s,r]){let g=new Pn(p,new mt({transparent:!0,vertexColors:!1,blending:Nn,depthWrite:!1,side:yt}),320);g.frustumCulled=!1,g.setColorAt(0,l),g.count=0,g.instanceMatrix.setUsage(Nr),g.instanceColor.setUsage(Nr),o.set(p,g),i.add(g)}let c=new Xt({transparent:!0,depthWrite:!1,side:yt,blending:Nn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 col;uniform float opacity;
   void main(){
     float edge=1.-smoothstep(.013,.07,abs(v.y-.894));
     float shape=pow(sin(v.x*3.14159),.38)*pow(v.y,1.38);
     float flash=smoothstep(.65,1.,v.y)*(1.-smoothstep(.9,1.,v.y));
     gl_FragColor=vec4(mix(col,vec3(1.,.89,.72),edge*.78),opacity*(.74*shape+.48*edge+flash*.43));
     #include <colorspace_fragment>
   }`,uniforms:{col:{value:new Te},opacity:{value:1}}});function u(p,g,m,x,y,S,b,w){let _=o.get(p),v=_?a.pop()||new pt:new xt(p,c.clone());return _||(v.material.uniforms.col.value.setHex(g),i.add(v)),v.rotation.set(0,0,0,"XYZ"),v.position.set(m,x+e(m,y),y),v.scale.setScalar(b),t.push({o:v,type:w,r:b,time:S,batch:_,c:g,remain:S}),v}function h(p){let g=[],m=[],x=[];for(let b=0;b<=40;b++){let w=b/40,_=p.w*(w*2-1);for(let v=0;v<=1;v++){let M=v?1:.64+.31*(2*w-1)**2;g.push(M*wi(_),.032*wi(_*2),M*Ss(_)),m.push(w,v)}if(b){let v=b*2;x.push(v-2,v-1,v,v-1,v+1,v)}}let y=new wt;y.setAttribute("position",new lt(g,3)),y.setAttribute("uv",new lt(m,2)),y.setIndex(x);let S=u(y,p.color,p.x,p.enemy?.47:1.07,p.z,p.enemy?.22:.26,p.r,"slash");S.rotation.order="YXZ",S.rotation.y=p.a,S.rotation.z=p.id===1?.91:p.enemy?.054:p.chain%2?.135:-.139,S.userData.spin=p.chain%2?1:-1}function f(p){if(p.type==="slash"){h(p);return}if(p.type==="ring"){let g=u(n,p.color,p.x,.135,p.z,.39,p.r,"pulse");g.rotation.x=-Ti/2}if(p.type==="arrowImpact"&&t.length<119){let g=u(n,16746564,p.x,.145,p.z,.23,p.r,"pulse");g.rotation.x=-Ti/2}if(p.type==="impact"||p.type==="burst"){let g=p.count||(p.manual?4:2);for(let m=0;m<g&&t.length<156;m++){let x=new F(ws()*10-5,ws()*6-.66,ws()*10-5),y=u(s,m%3?p.color:16774332,p.x,p.y??1,p.z,.16+ws()*.19,1,"ember");y.scale.set(.042,.042,.18+ws()*.48),y.lookAt(x.clone().add(y.position)),y.userData.v=x}}if(p.type==="dash"){let g=u(s,16744110,p.x,.95,p.z,.19,1,"trace");g.rotation.y=p.a,g.scale.set(.16,.8,.5)}if(p.type==="lightning"&&t.length<158){for(let g=0;g<3;g++){let m=u(r,p.color,p.x+(g===1?.41:0),2.1+g*4,p.z,.23+g*.032,1,"thunder");m.rotation.z=g===1?.21:-.2,m.scale.set(1,4.33,1)}u(n,p.color,p.x,.18,p.z,.26,1.31,"pulse").rotation.x=-Ti/2}if(p.type==="petalStorm")for(let g=0;g<6;g++){let m=u(n,g%2?16267665:16763732,p.x,1.23,p.z,.51+.038*g,p.r*(1-g*.1),"pulse");m.rotation.order="YXZ",m.rotation.y=g*1.06,m.rotation.x=1.23}if(p.type==="phantoms")for(let g of[-.785,.785])h({x:p.x,z:p.z,a:p.a+g,r:13,w:.11,color:15711743,enemy:!0})}function d(p){for(let g of o.values())g.count=0;for(let g=t.length-1;g>=0;g--){let m=t[g],{o:x,r:y,type:S}=m;if(m.remain-=p,m.remain<=0){m.batch?a.push(x):(i.remove(x),x.material.dispose(),x.geometry.dispose()),t.splice(g,1);continue}let b=m.remain/m.time;if(S==="slash"&&(x.rotation.y+=p*x.userData.spin*2.03,x.scale.setScalar(y*(1.05-.29*b)),x.material.uniforms.opacity.value=b*.87),S==="ember"&&(x.position.addScaledVector(x.userData.v,p),x.userData.v.y-=19*p,x.scale.z*=1-p*3),S==="pulse"&&x.scale.setScalar(y*(1-.92*b*b)),S==="trace"&&(x.position.y+=p*2.1),m.batch&&m.batch.count<320){let w=m.batch;x.updateMatrix(),w.setMatrixAt(w.count,x.matrix),w.setColorAt(w.count++,l.setHex(m.c).multiplyScalar(b*b*.96))}}for(let g of o.values())g.visible=g.count>0,g.count>0&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0)}return{emit:f,update:d}}function jw(i){let e=[],t=new wt,n=new Float32Array(288),s=new Float32Array(n.length),r=[];for(let l=0;l<32;l++){let c=Math.max(0,1-l/28)**1.35;if(s.set([.12*c,0,.04*c,c,.105*c,.35*c,c,c,c],9*l),l)for(let u=0;u<2;u++){let h=(l-1)*3+u;r.push(h,h+1,h+3,h+3,h+1,h+4)}}t.setIndex(r),t.setAttribute("position",new Nt(n,3)),t.setAttribute("color",new Nt(s,3));let o=new xt(t,new mt({vertexColors:!0,side:yt,transparent:!0,depthWrite:!1,blending:Nn}));i.add(o),o.frustumCulled=!1;function a(l,c,u,h,f){if(u<0||u===6||c<.12||c>.82){e.length=0,o.visible=!1;return}let d=e[0];if(d&&(f<d.time||c<d.u||d.weapon!==h||d.id!==u)&&(e.length=0),f!==e[0]?.time){let g=(h?[1.39,2.774,2.913]:[.66,2.24,2.39]).map(m=>l.localToWorld(new F((h?.293:.169)*(m/(h?2.913:2.39))**2,m,0)));for(e.unshift({pos:g,time:f,u:c,id:u,weapon:h});e.length>2&&e.at(-2).time<=f-7/60;)e.pop()}let p=xn(28,Math.round(240*(f-e.at(-1).time)));if(p>0)for(let g=0;g<3;g++){let m=new $a(e.map(y=>y.pos[g])),x=0;for(let y=0;y<=p;y++){let S=f-y/240;for(;x+2<e.length&&e[x+1].time>S;)x++;let b=e[x].time,w=xn(1,(b-S)/(b-e[x+1].time));m.getPoint((x+w)/(e.length-1)).toArray(n,y*9+g*3)}}t.attributes.position.needsUpdate=!0,t.setDrawRange(0,Yi(0,p)*12),o.material.opacity=xn(1,(1-c)*2.4),o.visible=!0}return{trail:a,clear(){e.length=0,o.visible=!1}}}var $w={iaido:15,fan:9,counter:0,spin:6,twins:14,storm:11,series:5};async function n1(){let i=new eu({antialias:!0,powerPreference:"high-performance",alpha:!1});i.localClippingEnabled=!0;let e=new yr,t=new tn(49,1,.1,170),n=i.domElement;n.id="battle",document.body.prepend(n);let s={quality:1,shake:1,flash:1},r=Zg();function o(){t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix(),i.setPixelRatio(xn(1.5,devicePixelRatio,1920/innerWidth)*s.quality),i.setSize(innerWidth,innerHeight)}addEventListener("resize",o),o(),e.fog=new za(16758431,.018),e.add(new Rr(16774651,9998528,1.7));let a=new di(16769479,2.31);a.position.set(-6,10,5),e.add(a);let l=!1,c=(G,ne)=>l?Br(G,ne):0,u=await Ex(e),h=Jw(e,c),f=Zw(e),d=jw(e),[p,g,m]=await Promise.all([bp(e),bp(e,!0),Ix(e)]),x=yu(e,i),y=(G,ne,J)=>G+(ne-G)*J;g.hero.visible=!1;let S=new F,b=new ti,w=new Xe,_=Gr(96,96,G=>{let ne=G.createRadialGradient(48,48,9,48,48,47);ne.addColorStop(0,"#160f25b7"),ne.addColorStop(.55,"#1b122876"),ne.addColorStop(1,"#1b102400"),G.fillStyle=ne,G.fillRect(0,0,96,96)}),v=new pt;function M(G,ne,J){let de=new Pn(G,ne,J);return de.frustumCulled=!1,de.count=0,e.add(de),de}let R=M(new zt(2.32,1.73).rotateX(-Ti/2),new mt({map:_,transparent:!0,depthWrite:!1}),318),C=M(new Ja(.077,1.34,5),new mt({color:16763752}),92),E=M(...e1(),16),T=M(...t1(),16),P=M(new ks(1),new mt({color:16757188}),468),N=Array.from({length:468},()=>[ws()*72-36,ws()*16,ws()*69-37]);function D(G,ne,J,de,Ue,_e,Ve,$e=0,Fe=0,ut=0){v.position.set(ne,J,de),v.rotation.set($e,Fe,ut,"YXZ"),v.scale.set(Ue,_e,Ve),v.updateMatrix(),G.setMatrixAt(G.count++,v.matrix)}function k(G,ne,J=1){let de=c(G,ne),Ue=de?Math.atan(c(G,ne-.5)-c(G,ne+.5)):0,_e=de?Math.atan(c(G+.5,ne)-c(G-.5,ne)):0;D(R,G,de+.046,ne,J,1,J,Ue,0,_e)}function U(){for(let G of[R,C,E,T,P])G.instanceMatrix.needsUpdate=!0}function V(){r.reset(),d.clear(),f.clear(),h.update(99),p.reset(),g.reset(),g.hero.visible=!1,p.hero.visible=!0;for(let G of[R,C,E,T,P])G.count=0;m.begin(t,e.fog),m.end(),K=0}function W(G,ne,J){return S.set(G,ne+c(G,J),J).project(t),{x:(S.x+1)*.5*innerWidth,y:(1-S.y)*.5*innerHeight,behind:S.z>1||S.z<-1}}let K=0;function te(G){G.type==="shake"?K=Yi(K,G.strength*s.shake):h.emit(G)}function pe(G,ne){let J=G.action,de=G.broken>0?0:J?$w[J.key]??0:G.walking?1:0,Ue=ln[de][3],_e=J?J.warning?Ue*.89*J.elapsed/J.wind:Ue+(1-Ue)*xn(1,(J.elapsed-J.wind)/J.recover):0;de<2&&(_e=de===1?G.walk%1:ne%2.8/2.8),g.hero.visible=!0,g.pose({t:ne,x:G.x,z:G.z,index:de,u:_e,face:G.angle,air:0,hurt:G.flash>0?.59:0,stagger:xn(1,G.broken*3),ground:c(G.x,G.z)})}function oe(G,ne,J,de){let{wide:Ue,close:_e,yaw:Ve=0,zoom:$e=1}=J;l=G.story;let Fe=c(G.x,G.z),ut=G.t,ct=de?{...de,floor:c,ground:c(de.x,de.z)}:kr(G,c,Fe),Ft=p.pose(ct);d.trail(Ft,ct.u,G.move?.id??-1,ct.weapon,ct.t);let ot=G.boss,qt=!!J.shoulder&&!Ue;s.shoulder=qt,s.lensName=Ue?"\u5168\u666F":qt?"\u8D8A\u80A9":_e?"\u8FD1\u666F":"\u6230\u8853";let Et=0;if(qt||r.reset(),qt)Et=r.place(t,J,G,Fe,ne,K);else if(Ue){let ue=(G.story?47:72)/xn(1,t.aspect);t.position.set(G.story?Yi(-4,xn(4,G.x)):0,ue,(G.story?G.z:0)+ue*.5),t.lookAt(G.story?Yi(-4,xn(4,G.x)):0,0,G.story?G.z-3:3)}else{let ue=(ws()-.5)*K,je=(_e?.584:1)*$e,z=(_e?3.54:6.24)*$e,bt=ot&&G.target===ot.id&&!_e,ft=bt?Yi(-3.6,xn(3.6,(ot.x-G.x)*.36)):0,Qe=bt?Yi(-3,xn(4.5,(ot.z-G.z)*.43)):0,he=bt?xn(5,Sp(ot.x-G.x,ot.z-G.z)*.24):0,Tt=10.04*je+he-K*.7,ze=_e?.42:1.38,Ae=bt?1.485:0;t.position.set(G.x+ft+ue+wi(Ve)*Tt+Ae*Ss(Ve),Fe+z+he*.63+ue,G.z+Ss(Ve)*Tt+Qe-Ae*wi(Ve)),t.lookAt(G.x+ft-wi(Ve)*ze,Fe+(_e?1.39:1.21),G.z+Qe-Ss(Ve)*ze)}!Ue&&de&&(t.position.x+=ct.x-G.x,t.position.z+=ct.z-G.z,t.position.y+=ct.ground-Fe),u.update(G,t,Ue,!1,Ve,qt),t.updateMatrixWorld(),b.setFromProjectionMatrix(w.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),m.begin(t,e.fog,Et);let Rt=0;R.count=C.count=E.count=T.count=P.count=0,k(G.x,G.z,1.31),g.hero.visible=!1;for(let ue of G.enemies)b.containsPoint(S.set(ue.x,ue.y+c(ue.x,ue.z)+1.02,ue.z))&&Rt++,ue.kind===7?pe(ue,ut):m.draw(ue,ut,c(ue.x,ue.z)),k(ue.x,ue.z,ue.kind>=6?1.64:1.06);if(G.siege?.phase==="fork"&&!G.siege.failed){let[ue,je]=G.siege.escort,z=G.siege.escortTime>0&&!G.siege.saved&&!G.enemies.some(bt=>bt.squad==="ambush")&&Sp(G.x-ue,G.z-je)<10.5;m.add(8,ue,0,je,z?2.24:Math.atan2(G.x-ue,G.z-je),z?"March":"Stand",(z?G.siege.escortTime*1.24:ut*.73)%1),k(ue,je,1.16)}for(let ue of G.fallen)if(ue.kind!==7){let je=xn(1,ue.age/.68);m.add(ue.kind,ue.x,c(ue.x,ue.z)+Yi(0,ue.y)+.13,ue.z,ue.a,"Fall",je,0,xn(1,(1-je)*2.44),-je*.39,je*.29)}m.end(),f.render(G);for(let ue of G.projectiles){if(C.count>=90)break;let je=xn(1,ue.time/ue.duration),z=y(ue.fromX,ue.x,je),bt=y(ue.fromZ,ue.z,je),ft=ue.loft?8:1.1,Qe=y(c(ue.fromX,ue.fromZ)+1.87,c(ue.x,ue.z),je)+wi(Ti*je)*ft,he=Sp(ue.x-ue.fromX,ue.z-ue.fromZ);D(C,z,Qe,bt,1,1.49,1,Math.atan2(he,-1.87+Ti*Ss(Ti*je)*ft),Math.atan2(ue.x-ue.fromX,ue.z-ue.fromZ))}for(let ue=0;ue<G.blades;ue++){let je=ut*3.2+Kw*ue/G.blades,z=G.x+wi(je)*3.65,bt=G.z+Ss(je)*3.65,ft=Fe+1.04+.16*wi(4*je),Qe=G.blades>9?.711:1;D(E,z,ft,bt,Qe,Qe,Qe,.43,je,.19*Ss(je*4)),D(T,z,ft,bt,1,1,1,0,je,.11*Ss(je*4))}for(let ue=0;ue<N.length;ue++){let[je,z,bt]=N[ue];G.story&&(bt+=Math.floor((G.z-bt+34)/69)*69),D(P,je+wi(ut+ue)*.85,(z+16-ut*1.13%16)%16,bt,.043+.01*(ue%4),.014,.088,ut+ue,ut*.69+ue,ue)}return U(),K*=Math.exp(-14*ne),h.update(G.stop<=0?ne:ne*.16),x(t,p.hero.visible?p.hero:g.hero,s.quality<.75||t.position.y>24),i.render(e,t),Rt}function Y(G,ne,J){let{pose:de,rival:Ue,after:_e,camera:Ve,focus:$e,progress:Fe,fall:ut}=Og(ne);l=!0,p.hero.visible=!0,g.hero.visible=!_e;let ct=p.pose({...de,weapon:G.weapon});_e?d.clear():(g.pose(Ue),de.index===15?d.trail(ct,de.u,0,G.weapon,ne):d.clear()),t.position.set(...Ve),t.lookAt(...$e),u.update(G,t,!1,!1,0),t.updateMatrixWorld(),m.begin(t,e.fog),m.end(),R.count=C.count=E.count=T.count=P.count=0,k(de.x,de.z,1.31),_e||k(Ue.x,Ue.z,1.43),ne>=.538&&ne-J<.538&&(h.emit({type:"burst",x:Ue.x,z:Ue.z,y:1.74,count:53,color:16746683}),h.emit({type:"slash",x:de.x,z:de.z,w:1.65,r:3.28,a:de.face,id:1,chain:5,color:16746941}),h.emit({type:"ring",x:Ue.x,z:Ue.z,color:16238715,r:3.94})),h.update(ne>.5&&ne<1.4?J*.39:J);for(let Ft=0;Ft<198;Ft++){let[ot,qt,Et]=N[Ft],Rt=de.x+(ot*.197+wi(Ft)*.445+ne*.82+21)%14-7,ue=(qt+14-ne*.91)%7,je=-220+Et*.146-2.15;D(P,Rt,ue,je,.041,.017,.09,ne+Ft,ne*.63+Ft,Ft)}return U(),x(t,p.hero.visible?p.hero:g.hero,s.quality<.75||t.position.y>24),i.render(e,t),{progress:Fe,fall:ut}}function ae(G,ne){l=!1;let J=G.subject,de=J===-1?p:g;p.hero.visible=J===-1,g.hero.visible=J===7;let Ue=p.hero.visible||g.hero.visible,_e=G.radius,Ve=[2.12,2.18,2.01,2.31,2.04,2.11,3.27][J],$e=Ue?0:$t.smoothstep(4.7-_e,0,J===6?1.77:2.4),Fe=1.5+Yi(0,4.7-_e)*.356+Yi(0,_e-5)*.301+(J===7?.229*$t.smoothstep(4.75-_e,0,2.5):0),ut=2.18+.055*_e+Yi(0,3.9-_e)*.195;if(t.position.set(0,Ue?ut:y(ut,Ve+.175,$e),_e),t.lookAt(0,Ue?Fe:y(Fe,Ve+(J===6?.078:-.041),$e),0),u.update(null,t,!1,!0),t.updateMatrixWorld(),m.begin(t,e.fog),R.count=0,k(0,0,1.26),Ue){let ct=de.pose({t:ne,x:0,z:0,index:G.index,u:G.u,face:G.angle,air:0,direct:!0,weapon:G.weapon,expression:G.expression});G.playing&&G.index>=2&&G.index!==12?d.trail(ct,G.u,0,G.weapon,ne):d.clear()}else d.clear(),m.add(J,0,0,0,G.angle,G.clip,G.u,0,1,0,0,!0);m.end(),U(),x(t,p.hero.visible?p.hero:g.hero,s.quality<.75||t.position.y>24),i.render(e,t)}return{draw:oe,exhibition:ae,sitting:jx(i,e,p),finale:Y,reset:V,event:te,onscreen:W,settings:s,resize:o,canvas:n,info:i.info,clearTrail:d.clear}}var i1={stoneA:[9,0,.283,1.08],stoneB:[9,1.48,.21,.84],stoneC:[9,2.98,.21,.91],boardA:[9,4.48,.27,1.19],boardB:[9,5.98,.27,1.29],boardC:[9,7.48,.29,1.4],coat:[9,8.98,.628,1.38],body:[9,10.48,.653,1.55],buckler:[9,11.98,.64,1.28],vanish:[9,13.394,.41,.82],crystal:[9,15.003,.652,1.01],spark:[9,16.498,.743,.95],flare:[9,19.477,.66,.76],seal:[9,20.981,.356,.77],evolve:[9,21.983,1.3,.97],slice:[8,.091,.396,1.14],silver:[8,1.47,.29,1.16],swing:[8,2.811,.471,1.17],flick:[8,4.262,.335,1.21],wooden:[8,7.069,.57,1.28],lock:[8,9.835,.54,.88],mail:[8,12.59,.34,.89],crack:[8,13.995,.672,1.11],surge:[8,16.899,.979,.96],edge:[8,19.56,.47,.83],map:[6,.332,1.03,.64],pin:[6,1.773,.165,.71],drum:[6,3.578,.95,.96],timber:[6,5.38,1.27,.72],bolt:[6,7.17,.613,.85],doors:[6,9.018,1.88,1],pillar:[6,12.61,1.81,.83],unsheathe:[6,16.245,.83,1.42],ally:[6,19.696,.97,.66],swish:[0,.976,.47,.78],clash:[0,.329,.31,.81],dash:[0,4.156,.46,.64],draw:[0,.01,.63,.77],storm:[0,6.007,1.42,1],blast:[0,7.5,1.44,.94],bell:[0,9.03,1.28,.82],thump:[0,10.489,.69,.9],drawBow:[1,.09,1.26,1.26],loose:[1,1.45,.24,.61],arrowHit:[1,5.961,.27,.63],shield:[1,8.98,.67,.83],shatter:[1,10.475,.77,.81],stepSoft:[1,12.46,.39,1.08],step:[1,13.53,.72,1.21],crush:[1,17.89,1.18,1.33],parry:[1,19.47,1.03,.76],treasure:[1,20.96,2.6,.91],arrow:[2,.286,.69,.9],spear:[2,2.36,.98,.78],danger:[2,3.986,.68,1.35],charge:[2,6.29,1.58,1.38],loss:[2,7.98,.89,1.4],select:[2,9.982,.158,.52],pickup:[2,12.016,.433,1.77],gate:[2,13.45,1.11,.67],order:[2,14.63,1.55,.74],flag:[2,16.14,2.71,.9],rival:[2,2.366,1.25,1],sheathe:[1,19.48,.86,.71],challenge:[2,14.64,1.51,.93]},Qw=new Set(["order","danger","drawBow","challenge","parry","flag","loss","treasure","bell","pickup","select","shatter","drum","unsheathe","doors","ally","pin","seal","evolve","vanish"]),s1={clash:["clash","mail","silver","lock"],shield:["shield","wooden","lock"],cutAir:["slice","swish","flick"],heavyAir:["swing","dash","swish"],thump:["thump","coat","body","buckler"],walkStone:["stoneA","stoneB","stoneC"],walkWood:["boardA","boardB","boardC"],swish:["swish","slice","swing"]},e2=["swish","clash","spear","stepSoft","thump","shield","rival","arrowHit","cutAir","heavyAir"],r1=(i,e,t)=>Math.max(e,Math.min(t,i));function o1(i){let e,t,n,s,r,o,a="",l=0,c=[],u=0,h=0,f=[],d=new Map,p=new Map;function g(_,v,M=.018){_&&_.gain.setTargetAtTime(v,e.currentTime,M)}function m(){e&&(g(n,i.fx*.9),g(o,i.fx),g(s,i.music*.51),g(r,i.ambient*.71),g(t,i.muted?0:a==="pause"?.3:.83))}function x(){if(!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext({latencyHint:"interactive"});let _=e.createDynamicsCompressor();_.threshold.value=-14,_.knee.value=15,_.ratio.value=5,_.attack.value=.003,t=e.createGain(),t.connect(_).connect(e.destination);function v(){let M=e.createGain();return M.connect(t),M}n=v(),o=v(),s=v(),r=v(),t.gain.value=i.muted?0:.8,m();for(let M of["SFX","WAR","SIGNALS","WIND","ASSAULT","DUEL","SIEGE","RIVER","STEEL","STEPS"]){let R=globalThis.kasumiData(M);f.push(e.decodeAudioData(R.buffer).catch(C=>(console.error("Audio decode",C),null)))}e.resume()}async function y(_,v=1,M=1,R=0,C=0){if(!e||i.muted||!i1[_]&&!s1[_]||a==="test")return;let E=Qw.has(_);if(!E&&u>13)return;let T=e.currentTime;if(T-(d.get(_)??-1)<(_==="order"?1:_==="danger"?.35:_==="stepSoft"?.19:E?.09:.073))return;d.set(_,T);let P=s1[_],N=_;if(P){let G=p.get(_)??0;N=P[G%P.length],p.set(_,G+1)}let[D,k,U,V]=i1[N],W=await f[D];if(!W||i.muted||a==="test")return;let K=e.createBufferSource(),te=e.createGain(),pe=e.createStereoPanner(),oe=e.currentTime,Y=M*(e2.includes(_)?[.936,1.038,.993,1.099][h++%4]:1),ae=V*v*r1(1-C*.031,E?.6:.16,1);K.buffer=W,K.playbackRate.value=Y,pe.pan.value=r1(R/11,-.88,.88),te.gain.setValueAtTime(0,oe),te.gain.linearRampToValueAtTime(ae,oe+.003),te.gain.setValueAtTime(ae,oe+U*.71/Y),te.gain.linearRampToValueAtTime(0,oe+U/Y),K.connect(te).connect(pe).connect(E?o:n),K.onended=()=>u--,u++,K.start(oe,k,U),_==="loose"&&y("arrow",v*.69,1.44,R,C),_==="shatter"&&(y("gate",.49,1.24,R,C),y("crack",.74,1.08,R,C)),_==="parry"&&y("edge",.61,1.16,R,C),_==="crush"&&(y("surge",.77,.93,R,C),y("flare",.62,.74,R,C)),_==="evolve"&&y("bell",.45,1.29,R,C),_==="vanish"&&y("step",.63,1.25,R,C),_==="walkStone"&&y("stepSoft",.072,1.13,R,C),_==="pillar"&&y("crush",.89,.91,R,C),_==="drum"&&y("timber",.6,1.3,R,C)}async function S(_,v,M){let R=await f[_];if(!R||M!==l)return;let C=e.createBufferSource(),E=e.createGain();C.buffer=R,C.loop=!0,E.gain.value=0,C.connect(E).connect(v),C.start(),g(E,1,.26),c.push({src:C,v:E})}let b="";function w(_){if(a=_,!e||(m(),_==="pause"))return;let v=["battle","duel","dojo","brief","bridge","bridgeDuel"].includes(_)?_:"";if(v!==b){b=v;for(let{src:M,v:R}of c)g(R,0,.16),M.stop(e.currentTime+.91);c=[],l++,v&&(S(v.startsWith("bridge")?7:3,r,l),["brief","dojo"].includes(v)||S(v==="duel"||v==="bridgeDuel"?5:4,s,l))}}return{init:x,scene:w,play:y,update:m}}function Su(i){let e=i.siege,t=e.phase,n=[["goal","\u4E3B\u7DDA",vs(i).pos]];return["spear","camp"].includes(t)&&!e.watch&&n.push(["watch","\u6771\u5074\u5F13\u968A",He.watch]),t==="fork"&&(!e.west&&!e.failed&&n.push(["west",e.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u897F\u5074\u7CE7\u9053",e.escort]),e.east||n.push(["east","\u6771\u5074\u7BAD\u6A13",He.east]),n.push(["bridge","\u76F4\u653B\u8D64\u6A4B",[0,-107]])),t==="yard"&&(e.flames[0]&&n.push(["first","\u897F\u70FD\u706B",He.first]),e.flames[1]&&n.push(["second","\u6771\u70FD\u706B",He.second])),n}function wu(i,e){let t=i.siege;if(!t?.pin||t.pin==="goal")return e;let n=Su(i).find(s=>s[0]===t.pin);return!n||!n[2]||Zt(i,n[2])<4.38?e:{...e,title:"\u5F15\u8DEF\u3000\u30FB\u3000"+n[1],pos:Zr(i,n[2]),sub:e.title+"\u3000\xB7\u3000Tab \u6230\u8853\u5716"}}function t2(i){let e=i.siege,t=(u,h)=>[207+u*4.07,512+h*1.98],n=(u,h,f,d)=>{let[p,g]=t(u,h);return'<circle cx="'+p+'" cy="'+g+'" r="'+f+'" fill="'+d+'"/>'},s=(u,h,f,d,p,g)=>'<path d="M'+t(u,h).join(" ")+" L"+t(f,d).join(" ")+'" fill="none" stroke="'+p+'" stroke-width="'+g+'" />',r=[[0,-4,"\u6AFB\u9053",1,e.gate],[13,-29,"\u5F13\u9663",1,e.watch],[0,-50,"\u8ECD\u71DF",-1,e.gate]];i.kind===1&&r.push([-23,-87,"\u7CE7\u9053",-1,e.west],[23,-87,"\u7BAD\u6A13",1,e.east],[0,-129,"\u8D64\u6A4B",1,e.bridgeWin],[-18,-169,"\u897F\u70FD\u706B",-1,!e.flames[0]],[18,-176,"\u6771\u70FD\u706B",1,!e.flames[1]],[0,-195,"\u57CE\u9580",-1,e.region===5],[0,-227,"\u5929\u5B88",1,!1]);let o='<svg viewBox="0 0 414 550" role="img" aria-label="\u971E\u57CE\u8DEF\u7DDA\u8207\u73FE\u5728\u4F4D\u7F6E"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M2 0V6" stroke="#c5a790" stroke-width="1.1" opacity=".28"/></pattern></defs>';o+='<rect x="2" y="2" width="410" height="546" rx="9" fill="#161527a8" stroke="#eec09455"/>',o+='<g opacity="'+(i.kind===1?1:.25)+'"><path d="M44 265 Q95 244 163 262T365 254" stroke-width="63" stroke="#254a61" opacity=".45" fill="none"/>';for(let u=0;u<11;u++)o+='<path d="M42 '+(240+u*5)+' q29 -9 57 0 t62 0 t65 0 t67 0 t78 0" stroke="#a5ddee" opacity=".19" fill="none"/>';for(let[u,h,f]of[[22,-240,-200],[28,-200,-150],[11.5,-150,-110],[32,-110,-65],[21,-65,10]]){let[d,p]=t(-u,h);o+='<rect x="'+d+'" y="'+p+'" width="'+u*8.14+'" height="'+(f-h)*1.98+'" fill="'+(u<20?"#904639":"#3d3545")+'" stroke="#e8bc883b"/>',o+='<rect x="'+d+'" y="'+p+'" width="'+u*8.14+'" height="'+(f-h)*1.98+'" fill="url(#hatch)"/>'}for(let u of[-1,1]){for(let h of[-62,-109,-151,-199])o+=s(7*u,h,26*u,h,"#d7aa7999",4);o+=s(0,-62,23*u,-87,"#f3ca8a86",2.3)+s(23*u,-87,0,-109,"#f3ca8a86",2.3)}o+="</g>"+s(0,2,0,i.kind===1?-226:-50,"#f3ca8aac",2.2);for(let[u,h,f,d,p]of r){let[g,m]=t(u,h),x=u!==0?d*37:d*64,y=p?"#85eac7":"#ffcf91";o+='<path d="M'+g+" "+m+"h"+x+'" stroke="'+y+'" opacity=".78"/>',o+='<rect x="'+(g-6)+'" y="'+(m-6)+'" width="12" height="12" transform="rotate(45 '+g+" "+m+')" fill="'+y+'" stroke="#352135"/>',o+='<text x="'+(g+x+d*5)+'" y="'+(m+5)+'" text-anchor="'+(d<0?"end":"start")+'" fill="'+y+'" font-weight="700" font-size="15">'+f+"</text>"}for(let u of i.enemies)o+=n(u.x,u.z,u.kind>=6?6:2.31,u.kind>=6?"#ff77d5":"#fa6865");for(let u of e.targets)u.hp>0&&(o+=n(u.x,u.z,4.5,"#ffe67f"));let[a,l]=t(i.x,i.z),c=wu(i,vs(i)).pos;return c&&(o+='<path d="M'+a+" "+l+" L"+t(...c).join(" ")+'" stroke="#97fadb" stroke-width="2.6" stroke-dasharray="5 3"/>'),o+=n(i.x,i.z,13,"#65ffd96b")+n(i.x,i.z,6,"#ebfff6"),o+='<text x="35" y="41" font-size="15" fill="#e6be8e" text-anchor="middle">\u5317</text><path d="M35 51l-7 22 7-5 7 5z" fill="#ffe8b2"/>',i.kind||(o+='<text x="207" y="237" fill="#fbdda0" text-anchor="middle" font-size="18" letter-spacing="4">\u524D\u54E8\u6230\u3000\uFF0F\u3000\u57CE\u5916\u6AFB\u9053</text>'),o+"</svg>"}function a1(i,e){let t=i.siege,n=vs(i),s=[["\u6AFB\u9053\u8ECD\u65D7",t.gate?"\u6211\u8ECD\u5DF2\u5207\u65B7\u64DA\u9EDE\u589E\u63F4\u3002":i.kind===0?"\u7834\u58DE\u5169\u5EA7\u8ECD\u9F13\uFF0C\u6E05\u9664\u8ECD\u65D7\u4E0B\u7684\u5B88\u8ECD\u3002":"\u5728\u91D1\u8272\u5708\u5167\u5347\u65D7\uFF0C\u53CD\u653B\u6642\u7559\u610F\u65D7\u9EDE\u3002",t.gate],["\u9AD8\u53F0\u5F13\u5175",t.watch?"\u5B88\u65D7\u6642\u4E0D\u518D\u843D\u7BAD\u3002":t.region>=2?"\u672A\u6E05\u9664\u5F13\u968A\u3002":"\u5F80\u6771\u7A81\u64CA\uFF0C\u963B\u6B62\u5B88\u65D7\u6642\u7684\u7BAD\u96E8\u3002",t.watch]];i.kind===1&&s.push(["\u6771\u8DEF\u7BAD\u6A13",t.east?"\u8D64\u6A4B\u7684\u7BAD\u96E8\u5DF2\u505C\u6B62\u3002":t.region>2?"\u7BAD\u6A13\u4ECD\u5728\uFF0C\u8D64\u6A4B\u6703\u6709\u7BAD\u96E8\u3002":"\u64CA\u7834\u5169\u8F1B\u7BAD\u8ECA\u548C\u5F13\u968A\u53EF\u505C\u6B62\u9F4A\u5C04\u3002",t.east],["\u897F\u5074\u7CE7\u9053",t.west?"\u53D6\u5F97\u5BF6\u7269\uFF0C\u6A4B\u982D\u6709\u88DC\u7D66\u3002":t.failed?"\u88DC\u7D66\u5175\u5DF2\u64A4\u96E2\u3002":t.rescued?"\u8DDF\u8457\u9752\u65D7\u64CA\u9000\u4F0F\u5175\u3002":"\u6551\u63F4\u88DC\u7D66\u5175\uFF0C\u518D\u8B77\u9001\u4ED6\u5230\u6A4B\u982D\u3002",t.west],["\u8D64\u6A4B\u5B88\u5C07",t.bridgeWin?"\u5DF2\u64CA\u7834\u7384\u5CB3\u3002":"\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\uFF0C\u7834\u52E2\u6642\u8FFD\u64CA\u3002",t.bridgeWin],["\u5EAD\u9662\u70FD\u706B","\u5C1A\u6709 "+t.flames.filter(Boolean).length+" \u8655\uFF0C\u6BCF\u8655\u6703\u70BA\u7DBE\u4E43\u62DB\u4F86\u4E00\u6CE2\u63F4\u8ECD\u3002",!t.flames.some(Boolean)]);let r=Rs(i);r&&s.unshift(["\u8ECD\u4EE4 "+r.current+"/"+r.target,r.description+(r.missed?"\u3000\u30FB\u3000\u672A\u5B8C\u6210":"\u3000\u30FB\u3000\u901A\u95DC\u518D\u5F97 2 \u7389"),r.complete]),i.wound&&s.push(["\u4E0A\u6B21\u8CA0\u50B7",i.wound.name+"\u3000\u2212"+i.wound.amount,!1]);let o=i.kind===1?sr[t.challenge][0]:"\u6AFB\u9053\u596A\u65D7",a=i.relics.map(l=>Zn[l][0]).concat(i.up.flatMap((l,c)=>l?[(c<4&&i.evolved(c)?Kt[c][3]:Kt[c][1])+" "+l]:[]));return'<div class="mapCard">'+t2(i)+'</div><div class="tactics"><small>\u971E\u57CE\u3000\uFF0F\u3000'+o+"\u3000\uFF0F\u3000"+Kl[t.region]+"</small><h2>\u6230\u8853\u5716</h2><h3>"+n.title+"</h3><p>"+n.sub+'</p><div class="pins">'+Su(i).map(([l,c])=>e("pin-"+l,c,(t.pin||"goal")===l)).join("")+"</div><dl>"+s.map(([l,c,u])=>'<dt class="'+(u?"done":"")+'">'+(u?"\u2713 ":"\u25C7 ")+l+"</dt><dd>"+c+"</dd>").join("")+"</dl><small>\u7576\u524D\u914D\u88DD</small><p>"+a.join("\u3000\xB7\u3000")+"</p>"+e("resume","\u8FD4\u56DE\u6230\u9B25\u3000Tab",!0)+e("pause","\u62DB\u5F0F\u8868")+"</div>"}var l1={charge:"\u7AD9\u5230\u91D1\u8272\u6A4B\u67F1\u524D\uFF0C\u76FE\u649E\u903C\u8FD1\u6642\u5F80\u5074\u9762\u9583\u8EAB",series:"\u9023\u523A\u4E09\u6B21\uFF0C\u7E5E\u5230\u80CC\u5F8C\u518D\u9084\u64CA",quake:"\u96E2\u958B\u7D05\u5708\uFF0C\u6216\u5728\u9707\u5730\u77AC\u9593\u9583\u8EAB",guard:"\u8B77\u885B\u5373\u5C07\u62B5\u9054\uFF0C\u84C4\u529B\u7834\u52E2\u53EF\u6253\u65B7\u865F\u4EE4",counter:"\u53CD\u67B6\u671F\u9593\u5148\u505C\u5200\uFF0C\u7B49\u5979\u6536\u5200\u518D\u8FFD\u64CA",iaido:"\u5200\u9798\u767C\u4EAE\u5F8C\uFF0C\u5411\u7D05\u7DDA\u5169\u5074\u9583\u8EAB",fan:"\u96E2\u958B\u6247\u5F62\u7BC4\u570D\uFF0C\u9760\u8FD1\u6642\u53EF\u7E5E\u5230\u80CC\u5F8C",spin:"\u9000\u96E2\u4E2D\u5FC3\uFF0C\u5F80\u6247\u5F62\u7F3A\u53E3\u79FB\u52D5",twins:"\u8D70\u51FA\u4EA4\u53C9\u7D05\u7DDA\uFF0C\u7559\u610F\u6B63\u4E2D\u7684\u7B2C\u4E09\u5200",storm:"\u7AD9\u9032\u5169\u5708\u7D05\u5149\u4E4B\u9593\u7684\u7A7A\u9699"};function c1(i,e){if(i.bench||i.practice||i.charge>0)return"";if(e?.action?.warning&&l1[e.action.key])return l1[e.action.key];if(i.perfect>0&&i.prior===6)return"\u73FE\u5728\u6309 J\u3000\u30FB\u3000\u5B8C\u7F8E\u53CD\u64CA";if(i.t-i.lastMove<.89){if(i.prior===1)return"J\u3000\u589C\u6AFB\u8FFD\u64CA";if(i.prior===2)return"J\u3000\u56DE\u5929\u5F15\u96F7";if(i.prior===6)return"J\u3000\u5C45\u5408\u53CD\u65AC"}if(i.guardAt!=null&&i.t-i.guardAt<1.64)return"\u76FE\u724C\u64CB\u4E0B\u653B\u64CA\u3000\u30FB\u3000\u9577\u6309 H \u7834\u52E2\uFF0C\u6216\u7E5E\u80CC\u653B\u64CA";if(e)return e.broken>0?"\u67B6\u52E2\u5D29\u89E3\u3000\u30FB\u3000\u9023\u65AC\u547D\u4E2D\u5F8C\u6309 Q \u8FFD\u64CA":e.exposed>0?"\u6575\u5C07\u9732\u51FA\u7834\u7DBB\u3000\u30FB\u3000\u6293\u7DCA\u6642\u9593\u9084\u64CA":"";if(!i.story)return i.t<5?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u547D\u4E2D\u5F8C\u6309 Q \u63A5\u63DB\u6B66\u653B\u64CA":"";let t=i.siege;return i.t<4.6?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u653E\u958B\u65B9\u5411\u9375\uFF0C\u81EA\u52D5\u7784\u6E96":i.t<8.5?"K \u6311\u7A7A\u63A5 J \u589C\u6AFB\u3000\u30FB\u3000L \u7A81\u9032\u63A5 J \u56DE\u5929":i.t<13&&Rs(i)?"\u8ECD\u4EE4\u3000\u30FB\u3000"+Rs(i).description+"\u3000\uFF0B2 \u935B\u7389":t.phase==="spear"&&i.t<26?"\u69CD\u5175\u9396\u5B9A\u7D05\u7DDA\u5F8C\uFF0C\u671D\u5074\u9762\u6309\u7A7A\u767D\u9375\u9583\u8EAB":t.phase==="camp"&&i.kind===0&&t.targets.some(n=>n.hp>0)?"\u6467\u6BC0\u8ECD\u9F13\u5F8C\u56DE\u5230\u91D1\u5708\uFF0C\u6E05\u9664\u5B88\u8ECD\u4F86\u5347\u65D7":t.phase==="fork"&&!t.rescued&&!t.east&&!t.failed&&i.z>-74?"\u6309 Tab \u6307\u5B9A\u8DEF\u7DDA\u3000\u30FB\u3000\u53EF\u5148\u6551\u63F4\u518D\u53BB\u65B7\u7BAD":t.phase==="yard"&&t.wall?"\u64CA\u7834\u57CE\u9580\u5169\u5074\u7684\u9580\u9582\uFF0C\u7576\u5FC3\u80CC\u5F8C\u4F0F\u5175":""}var Oe=i=>document.getElementById(i),{min:Xr,max:Ts,floor:sa,ceil:bR,hypot:wp,abs:Tu,sin:h1,cos:u1,PI:ia}=Math,n2=["M6 36L12 30M11 27L16 32M13 29Q32 18 37 5Q23 18 12 31 M18 30L31 23","M10 35Q4 19 28 9L24 5L38 7L34 19L30 13Q11 20 10 35M15 37Q18 26 30 20","M4 34L36 7L29 20ZM8 24L18 13M22 30L33 20","M22 9C4 4 1 31 22 29C40 28 38 10 28 7M36 19C43 39 5 43 5 25M17 20L25 14L26 23Z","M26 4L9 24L19 23L15 38L34 15L23 17Z","M21 5L26 15L37 10L33 21L40 26L28 29L26 39L20 31L10 37L11 26L3 22L14 17ZM21 18L25 22L21 26L17 22Z","M4 22L18 10L16 20L30 10L25 23L38 15M6 33L24 25L22 33L37 25","M6 33L18 21L14 13L34 5L27 27L21 23L10 37ZM26 31L34 36M31 24L39 25M8 15L4 8"],i2=["#ff9fad","#ffdb77","#76e4fb","#e5aff9","#a5e9ff","#ffc06a","#b9f4df","#ffcc82"],Dl=i=>[sa(i/60),sa(i%60)].map(e=>String(e).padStart(2,"0")).join(":");function s2(i,e,t=0){let n=Oe("map").getContext("2d"),s=150;n.clearRect(0,0,330,330),n.save(),n.translate(165,165);function r(c,u,h,f,d=!0){n.beginPath(),n.arc(c,u,h,0,Math.PI*2),n[d?"fillStyle":"strokeStyle"]=f,n.lineWidth=2,d?n.fill():n.stroke()}r(0,0,s+5,"#efd597bf",!1),r(0,0,s+1,"#130e20e6"),n.beginPath(),n.arc(0,0,s-2,0,ia*2),n.clip();let o=i.story?4.04:3.91,a=i.story?-i.x*o:0,l=i.story?-i.z*o:0;if(i.story){n.beginPath();for(let h of[1,-1])for(let f=0;f<254;f++){let d=h===1?10-f:f-243;n.lineTo(a+h*Zl(d)*o,l+d*o)}n.closePath(),n.fillStyle="#413a51",n.fill(),n.strokeStyle="#b7827d",n.lineWidth=3,n.stroke(),n.fillStyle="#ba6f6288",n.fillRect(a-11.5*o,l-150*o,23*o,40*o),n.lineWidth=2,n.strokeStyle="#ffde9c36",n.setLineDash([6,6]),n.beginPath(),n.moveTo(a,l),n.lineTo(a,l-231*o),n.stroke(),n.setLineDash([]);let c=i.siege;n.beginPath();for(let h of[-1,1])n.moveTo(a,l-65*o),n.lineTo(a+h*23*o,l-87*o),n.lineTo(a,l-108*o);n.strokeStyle="#d8a88599",n.lineWidth=4,n.stroke(),n.fillStyle="#251f35";for(let h of[-62,-109,-151,-199])for(let f of[-1,1])n.fillRect(a+7.4*o*f,l+(h-1)*o,f*22*o,2*o);for(let[h,[f,d]]of Ki.entries())c.wrecked[h]||r(a+f*o,l+d*o,5,"#ffcb76");for(let h of c.targets)h.hp>0&&(n.fillStyle="#ffbc5b",n.fillRect(a+h.x*o-7,l+h.z*o-7,14,14));let u=[[He.camp,c.gate,"\u65D7"],[He.watch,c.watch,"\u5F13"],[He.east,c.east,"\u6771"],[c.escort,c.west,c.failed?"\u9000":c.rescued?"\u63F4":"\u897F"],[He.first,!c.flames[0],"\u706B"],[He.second,!c.flames[1],"\u706B"],[He.keep,!1,"\u57CE"]];for(let[[h,f],d,p]of u)h=h*o+a,f=f*o+l,!(Tu(f)>s)&&(r(h,f,15,d?"#267c6b":"#a95137"),n.textAlign="center",n.fillStyle="#fff5d7",n.font="900 20px system-ui",n.fillText(p,h,f+7))}else r(0,0,i.practice?68:130,"#383549");for(let c=0;c<12;c++){let u=c*ia/6;n.strokeStyle="#ffe8a999",n.lineWidth=2,n.beginPath(),n.moveTo(139*h1(u),139*u1(u)),n.lineTo(147*h1(u),147*u1(u)),n.stroke()}for(let c of i.enemies){let u=a+c.x*o,h=l+c.z*o;u*u+h*h<21600&&r(u,h,c.kind>=6?10:i.story?4:2.9,c.kind>=6?"#ff83de":c.kind===2?"#ffad6a":"#ff6369")}if(e?.pos){let[c,u]=e.pos;c=c*o+a,u=u*o+l;let h=Ts(1,wp(c,u)/127);n.save(),n.translate(c/h,u/h),n.rotate(ia/4),n.strokeStyle="#ffdb74",n.lineWidth=4,n.strokeRect(-10,-10,20,20),n.restore()}n.translate(i.x*o+a,i.z*o+l),n.save(),n.rotate(-t),n.fillStyle="#b1ffdf24",n.beginPath(),n.moveTo(0,0),n.arc(0,0,90,-ia*.72,-ia*.28),n.closePath(),n.fill(),n.restore(),n.rotate(-i.face+ia),n.beginPath(),n.moveTo(0,-17),n.lineTo(11,11),n.lineTo(0,6),n.lineTo(-11,11),n.closePath(),n.strokeStyle="#08222c",n.lineWidth=6,n.stroke(),n.fillStyle="#86ffe3",n.fill(),n.restore()}function f1(i,e=n=>n,t=()=>!1){let n=[0,1,2,7,3,4,5,6];Oe("skills").innerHTML=n.map(h=>'<div class="slot"><b>'+Kn[h][0]+'</b><svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="color:'+i2[h]+'"><path d="'+n2[h]+'"/></svg><span>'+Kn[h][1]+"</span><i></i><em></em></div>").join("");let s=Array.from(Oe("skills").children),r=Array.from({length:13},()=>{let h=document.createElement("div");return h.innerHTML="<span></span><i><em></em></i>",Oe("tags").append(h),h.hidden=!0,h});function o(h,f){let d=0,p=Oe("hud"),g=p.clientWidth,m=p.clientHeight,x=[];function y(b,w,_,v,M,R=""){if(d>=r.length)return;let C=i.onscreen(b,w,_);if(C.behind||C.x<0||C.x>innerWidth||C.y<innerHeight*.12||C.y>innerHeight*.85||x.some(T=>Tu(T.x-C.x)<(v?95:42)&&Tu(T.y-C.y)<(v?34:15)))return;x.push(C);let E=r[d++];E.hidden=!1,E.style.transform="translate("+Math.round(C.x*g/innerWidth)+"px,"+Math.round(C.y*m/innerHeight)+"px) translate(-50%,-100%)",E.className=R,E.firstChild.textContent=v,E.lastChild.hidden=M==null,M!=null&&(E.lastChild.firstChild.style.transform="scaleX("+Xr(1,Ts(0,M))+")")}let S=h.siege;if(S){for(let b of S.targets)b.hp>0&&wp(b.x-h.x,b.z-h.z)<29&&y(b.x,3.43,b.z,b.label,b.hp/b.maxHp,"objective");if(S.phase==="fork"&&!S.failed&&Zt(h,S.escort)<27&&y(S.escort[0],3.95,S.escort[1],S.saved?"\u88DC\u7D66\u5B8C\u6210":S.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u88DC\u7D66\u5175",S.rescued?null:S.medic/100,"ally"),S.phase==="fork"&&h.z>-78&&Tu(h.x)<12&&(S.east||y(13,3,-76,"\u6771\u3000\u65B7\u7BAD",null,"objective"),!S.west&&!S.failed&&y(-13,3,-76,"\u897F\u3000\u6551\u63F4",null,"ally")),S.phase==="yard")for(let[b,[w,_]]of[He.first,He.second].entries())S.flames[b]&&y(w+2.82,4.83,_,"\u70FD\u706B",S.seals[b]||null,"objective")}if(!h.bench)for(let b of h.enemies){if(b.kind>=6||b.hp<=0||wp(b.x-h.x,b.z-h.z)>14)continue;let w=h.target===b.id,_=b.action?.key==="horn";if(!_&&!w&&b.hp===b.maxHp&&b.mark<=0)continue;let v=w?Yt[b.kind][0]:_?"\u865F\u4EE4":b.broken>0?"\u7834\u52E2":b.mark>0?"\u96F7\u5370":b.fire>0?"\u706B\u7A2E":"";y(b.x,b.y+(b.kind===5?3.85:2.77),b.z,v,b.hp/b.maxHp,w?"locked":b.mark>0?"lightning":"")}for(;d<r.length;)r[d++].hidden=!0}function a(h){let f=h.practice&&i.settings.aids;if(Oe("train").hidden=!f,!f)return;let d=Oe("train"),p=h.move,g=p?1-p.remain/p.duration:h.charge?Xr(1,h.charge/.81):0,m=p?ln[p.clip][3]:1,x=p?.id===7?"\u84C4\u529B\u7834\u52E2":p?p.relay?h.weapon?"\u8599\u5200\u56DE\u62C9":"\u592A\u5200\u62D4\u65AC":ln[p.clip][1]:"",y=p?.id===1?"J \u589C\u6AFB":p?.id===2?"J \u56DE\u5929":p?.id===6?"J \u5C45\u5408":p?.id===0?"Q \u63DB\u6B66\u3000\xB7\u3000\u7A7A\u767D\u9375\u53D6\u6D88":"";Oe("trainMove").textContent=p?Kn[p.id][0]+"\u3000"+x:h.charge?"H\u3000\u84C4\u529B":"\u7DF4\u7FD2\u4E2D\u3000\uFF0F\u3000"+Ou[h.weapon],Oe("trainHit").textContent=(h.lastDamage||0)+"\u3000\u50B7\u5BB3",Oe("trainPhase").textContent=p?p.fired?p.id===6?"\u9583\u8EAB\u4E2D":h.lastDamage?"\u547D\u4E2D\u3000\xB7\u3000\u53EF\u53D6\u6D88":"\u6536\u62DB\u3000\xB7\u3000\u53EF\u9583\u8EAB":"\u6E96\u5099\u3000\xB7\u3000"+Math.ceil(Ts(0,m-g)*p.duration*60)+" \u5E40":h.charge?g>=1?"\u84C4\u529B\u5B8C\u6210":"\u84C4\u529B\u4E2D":"\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE",Oe("trainFollow").textContent=p?y:h.charge?"\u653E\u958B H \u51FA\u62DB":"X \u91CD\u7F6E\u3000\xB7\u3000T \u96B1\u85CF",d.style.setProperty("--hit",100*m+"%"),d.style.setProperty("--progress",100*g+"%")}function l(h,f,d,p,g){let m=mm(h)??wu(h,vs(h)),x=h.boss;Oe("mission").hidden=!m,m&&(Oe("task").textContent=m.title,Oe("side").textContent=m.sub,Oe("order").textContent=i.settings.aids?m.tip||ir(h):"",Oe("capture").hidden=m.progress==null,Oe("capture").firstElementChild.style.width=100*(m.progress||0)+"%"),Oe("advice").textContent=i.settings.aids?c1(h,x):"",Oe("timer").hidden=!!x,Oe("time").textContent=Dl(h.bench?Ts(0,23-p):h.t),Oe("wave").textContent=h.course?"\u9023\u651C\u4FEE\u7DF4":m?Kl[h.siege.region]:h.practice?"\u5BE6\u6230\u6F14\u7DF4":h.bench?p<3?"\u6E2C\u8A66\u6696\u6A5F":"\u5168\u666F\u81EA\u52D5\u6E2C\u8A66":"\u7B2C "+(1+sa(h.t/30))+" \u9663",Oe("hp").textContent=h.hp+" / "+h.cap,Oe("weapon").textContent=Ou[h.weapon],Oe("life").style.width=Ts(0,h.hp/h.cap*100)+"%",Oe("lv").textContent=h.practice?"\u7D2F\u7A4D\u50B7\u5BB3\u3000"+h.damage:h.bench?"\u56FA\u5B9A\u914D\u88DD":"LV. "+h.level,Oe("next").textContent=h.bench?"\u81EA\u52D5\u51FA\u62DB":h.practice?"\u547D\u4E2D "+h.strikes:h.rankAt?"\u5F37\u5316\u6E96\u5099\u4E2D":"\u7D93\u9A57 "+h.xp+" / "+h.threshold,Oe("exp").style.width=(h.practice||h.bench?0:Xr(100,h.xp/h.threshold*100))+"%",Oe("stats").innerHTML="\u5728\u5834 "+h.enemies.length+" \u4EBA\u3000\uFF0F\u3000"+sa(1e3/d+.5)+" FPS"+(h.bench?"<br>\u8996\u91CE\u5167 "+f+" \u4EBA\u3000\xB7\u3000"+d.toFixed(1)+" ms":""),Oe("kills").innerHTML="<b>"+h.kills+"</b>\u64CA\u7834",Oe("combo").innerHTML=h.combo>1?"<b>"+h.combo+"</b>\u9023\u64CA":"",Oe("banner").textContent=h.message,Oe("banner").style.opacity=Xr(1,Ts(0,h.notice*3)),Oe("hurt").style.opacity=h.hurt*i.settings.flash,Oe("shortcut").textContent=h.bench?"":h.practice?"X \u91CD\u7F6E\u3000 T \u63D0\u793A\u3000 Esc \u66AB\u505C":h.story?"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 Tab \u6230\u8853\u5716":"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 M \u8072\u97F3",Oe("buffs").innerHTML=h.up.map((w,_)=>w?"<div>"+Ji(_)+(_<4&&h.evolved(_)?Kt[_][3]:Kt[_][1])+"<b>"+w+"</b></div>":"").join("")+h.relics.map(w=>"<small>"+Ji(w,!0)+Zn[w][0]+"</small>").join(""),Oe("charge").textContent=h.charge>0?h.charge>=.81?"\u7834\u52E2\u3000\u30FB\u3000\u653E\u958B H":"\u84C4\u529B\u3000"+sa(100*h.charge/.81)+"%":"",Oe("bossHud").hidden=!x,x&&(Oe("bossName").innerHTML=Yt[x.kind][0]+"<small>"+Math.ceil(x.hp/x.maxHp*100)+"%</small>",Oe("bossHealth").style.width=100*x.hp/x.maxHp+"%",Oe("stance").style.width=Ts(0,100*x.poise/x.maxPoise)+"%",Oe("bossAction").textContent=x.broken>0?"\u7834\u52E2\u3000"+x.broken.toFixed(1)+" \u79D2":x.action?.warning?"\u2726\u3000"+x.action.name+"\u3000\u2726":x.exposed>0?"\u7834\u7DBB\u3000\u30FB\u3000\u8FFD\u64CA":x.rage?"\u5F26\u6708\u4E8C\u5F0F":"");for(let w=0;w<s.length;w++){let _=n[w],v=s[w],M=h.cooldowns[_],R=v.lastChild,C=e(Kn[_][0]);v.firstElementChild.textContent!==C&&(v.firstElementChild.textContent=C),R.hidden=M<=.1||_===0,R.textContent=M.toFixed(1),R.previousSibling.style.height=Xr(100,100*M/Kn[_][2])+"%",v.classList.toggle("ready",_===5&&M<=.1||_===0&&h.perfect>0),_===0&&(v.querySelector("span").textContent=h.perfect?"\u5C45\u5408":h.weapon?"\u6A6B\u6383":"\u9023\u65AC")}let y=i.settings.shoulder&&i.settings.aids&&!h.bench?Jg(h,i.settings.facing):null,S=Oe("rear");S.hidden=!y,y&&(S.dataset.bearing=y.side,S.classList.toggle("urgent",y.imminent),S.textContent=y.side<0?"\u25C0\u3000\u5DE6\u5074\u4F86\u8972":y.side>0?"\u53F3\u5074\u4F86\u8972\u3000\u25B6":"\u25BC\u3000\u80CC\u5F8C\u4F86\u8972\u3000\u25BC"),s2(h,m,i.settings.facing),a(h);let b=i.settings.shoulder&&!t()?"\u3000B \u63DB\u80A9":"";Oe("corner").textContent=h.bench?"":e((i.settings.lensName||"\u6230\u8853")+"\u3000C \u8B8A\u66F4"+b+"\u3000V \u5168\u666F\u3000Esc \u66AB\u505C");for(let w of["banner","charge","advice","shortcut",...m?["task","side","order"]:[],...h.practice&&i.settings.aids?["trainMove","trainFollow"]:[]]){let _=Oe(w),v=_.textContent,M=e(v);v!==M&&(_.textContent=M)}t()&&h.practice&&(Oe("shortcut").textContent="Start \u66AB\u505C\u3000\u30FB\u3000B \u8FD4\u56DE"),Oe("tags").hidden=!i.settings.aids,i.settings.aids&&o(h,p),Oe("lastWound").textContent=h.wound&&h.t<h.wound.until?h.wound.name+"\u3000\u2212"+h.wound.amount:""}function c(h){let f=wu(h,vs(h)),d=Oe("waypoint");if(d.hidden=!i.settings.aids||!f?.pos||!!h.boss||Zt(h,f.pos)<5.5||h.notice>.22&&Zt(h,f.pos)<14,d.hidden)return;let[p,g]=f.pos,m=sa(Zt(h,f.pos)),x=i.onscreen(p,2.7,g),y=Oe("hud").clientWidth,S=Oe("hud").clientHeight,b=x.behind?y*.5:x.x*y/innerWidth,w=x.behind?S*.78:x.y*S/innerHeight,_=b<40?"\u25C0":b>y-40?"\u25B6":w>S*.74?"\u25BC":w<S*.15?"\u25B2":"\u25C6";d.style.left=Xr(y-68,Ts(18,b-24))+"px",d.style.top=Xr(S*.746,Ts(S*.122,w-28))+"px",d.innerHTML=m+" m<i>"+_+"</i>"}function u(h){if(h.type==="damage"||h.type==="impact"&&h.boss&&h.manual){let f=i.onscreen(h.x,h.type==="impact"?3.51:2.83,h.z);if(f.behind||Oe("floats").childElementCount>10)return;let d=document.createElement("div");d.className="damage",d.style.color="#"+h.color.toString(16).padStart(6,"0"),d.textContent=h.amount+(h.n?" \xD7 "+h.n:""),d.style.left=f.x/innerWidth*100+2.7+"%",d.style.top=f.y/innerHeight*100+"%",Oe("floats").append(d),d.addEventListener("animationend",()=>d.remove())}if(h.type==="order"&&i.settings.aids&&Oe("order").animate([{color:"#fff",transform:"translateX(0)"},{color:"#fff0b5",transform:"translateX(6px)",offset:.3},{color:"#8fffd2",transform:"translateX(0)"}],{duration:1600}),h.type==="cutin"&&i.settings.flash){for(let f of Oe("cutin").getAnimations())f.cancel();Oe("cutin").animate([{opacity:0,transform:"translateX(25%)"},{opacity:1,transform:"translateX(0)",offset:.21},{opacity:1,offset:.62},{opacity:0,transform:"translateX(-12%)"}],{duration:540})}}return{combat:l,marker:c,event:u}}var Je=i=>document.getElementById(i),Tp=[["Stand","\u5F85\u6A5F"],["March","\u884C\u8ECD"],["Stagger","\u53D7\u64CA"],["Airborne","\u64CA\u98DB"],["Broken","\u7834\u52E2"],["Fall","\u5012\u5730"],["Cut","\u76F4\u5288"],["Backhand","\u6383\u64CA"],["Thrust","\u7A81\u523A"],["Loose","\u9EDE\u5C04"],["Volley","\u9F4A\u5C04"],["Guard","\u683C\u64CB"],["Bash","\u76FE\u64CA"],["Twin","\u80CC\u523A"],["Raise","\u865F\u4EE4"],["Charge","\u9435\u5C71\u9760"],["Quake","\u5730\u88C2\u9707"]],d1=[[6,7],[8,7],[9,10],[11,12,8],[13,6],[14,6],[15,16,8,11,14]],p1=i=>i.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function m1(i,e,t,n){let s={index:0,subject:-1,angle:-.29,playing:!0,series:!1,weapon:0,u:0,time:0,t:0,radius:4.92,speed:.45,expression:-1},r=ln,o="",a=0,l={Draw:"draw",Wheel:"dash",Bloom:"blast",Thunder:"storm",Pierce:"dash",Dash:"step",Iaido:"unsheathe",Quake:"crush",Charge:"charge",Bash:"shield",Loose:"loose",Volley:"loose",Thrust:"spear",Raise:"order",Guard:"shield"},c=Je("modal");c.className="dojo",c.hidden=!1,c.innerHTML=`<section>
 <div id="stage">
 <div class="stageTitle"><small id="owner"></small><h2 id="tech"></h2><span id="count"></span></div>
 <div class="look">
 <button id="back">\u8FD4\u56DE\u6A19\u984C\u3000Esc</button><br>
 <select id="subject" aria-label="\u9078\u64C7\u89D2\u8272">${p1([[-1,"\u7DCB\u6AFB"],...Yt.map(([w],_)=>[_,w])])}</select><br>
 <select id="expression" aria-label="\u8868\u60C5">${p1([[-1,"\u81EA\u52D5\u8868\u60C5"],[1,"\u51DD\u8996"],[2,"\u6230\u543C"],[3,"\u5FAE\u7B11"],[4,"\u53D7\u50B7"]])}</select><br>
 <button id="pole">\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200</button><br>
 <button id="toSitting" data-action="atelier">\u7ACB\u7E6A\u5C0D\u7167</button><br><button id="training">\u5BE6\u6230\u7DF4\u7FD2</button><div class="exhibit"><button id="portrait">\u4EBA\u50CF</button><button id="fullShot">\u5168\u8EAB</button><br><button id="photo">\u64F7\u53D6\u756B\u9762\u3000P</button><br><button id="clean">\u96B1\u85CF\u4ECB\u9762\u3000Z</button></div><p id="bio"></p></div>
 <div class="rail"></div>
 <div class="deck"><div><button id="prev" aria-label="\u4E0A\u4E00\u62DB">\u2039</button><button id="playback">\u66AB\u505C</button><button id="next" aria-label="\u4E0B\u4E00\u62DB">\u203A</button><button id="series">\u4E94\u9023\u65AC</button><button id="slow">0.45 \xD7</button><span id="progress"></span></div>
 <div class="scrub"><i id="contact"></i><input aria-label="\u52D5\u756B\u9032\u5EA6" type="range" min="0" max="1000" id="frame"></div>
 <small>\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000\u7A7A\u767D\u9375\u66AB\u505C\u3000\xB7\u3000\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE</small></div></div></section>`,Je("back").onclick=e,Je("training").onclick=t;let u=document.querySelector(".rail");function h(w){s.series=!1,s.index=(w+r.length)%r.length,s.time=0,o="",a=0,i.clearTrail(),s.radius=s.index<2?4.99:s.subject===6?8:s.index===10||s.index===7||s.index===13||s.index===11?7.45:6.64,Je("series").classList.remove("primary"),u.children[s.index].scrollIntoView({block:"nearest"})}function f(){s.subject=+Je("subject").value,s.weapon=0,Je("pole").textContent="\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200";let w=s.subject,_=w===-1||w===7;r=_?ln:[...Tp.slice(0,2),...d1[w].map(v=>Tp[v]),...Tp.slice(2,6)].map(([v,M],R)=>[v,M,R===0?1.4:1,R>=2&&R<d1[w].length+2?.5:0]),Je("series").hidden=!_,Je("pole").hidden=w!==-1,Je("toSitting").hidden=w!==-1,Je("expression").hidden=!_,Je("owner").textContent=(w===-1?"\u7DCB\u6AFB":Yt[w][0])+"\u3000\uFF0F\u3000\u6F14\u6B66\u5834",Je("bio").textContent=_&&w<0?"":Yt[w][5],u.innerHTML=r.map((v,M)=>'<button data-id="'+M+'">'+v[1]+"</button>").join(""),Array.from(u.children).forEach((v,M)=>v.onclick=()=>h(M)),h(0),w===6&&(s.radius=6.73)}Je("subject").onchange=f,Je("pole").onclick=()=>{s.weapon=1-s.weapon,n.play("sheathe",.62,s.weapon?.84:1.13),s.radius=s.weapon?7.24:5.7,i.clearTrail(),Je("pole").textContent=s.weapon?"\u8599\u5200\u3000\xB7\u3000\u5207\u63DB":"\u592A\u5200\u3000\xB7\u3000\u5207\u63DB"},Je("expression").onchange=()=>{s.expression=+Je("expression").value},Je("playback").onclick=()=>{s.playing=!s.playing,Je("playback").textContent=s.playing?"\u66AB\u505C":"\u64AD\u653E"},Je("prev").onclick=()=>h(s.index-1),Je("next").onclick=()=>h(s.index+1),Je("series").onclick=()=>{if(s.series){h(s.index);return}h(2),s.series=!0,s.radius=7.74,Je("series").classList.add("primary"),s.playing||Je("playback").click()},Je("slow").onclick=()=>{s.speed=s.speed===.45?1:s.speed===1?.25:.45,Je("slow").textContent=s.speed+" \xD7"},Je("frame").oninput=w=>{s.playing&&Je("playback").click(),s.time=w.target.value/1e3,i.clearTrail()};let d=Je("stage"),p=!1,g=null;function m(){d.classList.remove("clean")}Je("clean").onclick=()=>{d.classList.toggle("clean"),document.activeElement?.blur()},d.ondblclick=w=>{w.target===d&&m()},Je("portrait").onclick=()=>{h(0),s.radius=s.subject===6?2.92:s.subject===7||s.subject>=0&&s.subject<=5?1.78:1.54,s.angle=-.24,i.clearTrail()},Je("fullShot").onclick=()=>{s.radius=s.subject===6?8.76:s.subject===1||s.subject===3?6.4:s.weapon?7.85:5.5,s.angle=-.29,i.clearTrail()},Je("photo").onclick=()=>{p=!0};function x(){p=!1;let w=["Hizakura","Swordsman","Yari","Archer","Bulwark","Shinobi","Herald","Gengaku","Ayano"][s.subject+1],_=i.canvas.toDataURL("image/png"),v="Kasumi-"+w+"-"+String(s.index+1).padStart(2,"0")+".png",M=document.createElement("div");M.className="photoPanel",M.setAttribute("role","dialog"),M.setAttribute("aria-modal","true");let R=s.subject===-1?"\u7DCB\u6AFB":Yt[s.subject][0];M.innerHTML='<div><img id="shotPreview" alt="\u6F14\u6B66\u5834\u64F7\u53D6\u756B\u9762"><footer><span>'+R+"\u3000\uFF0F\u3000"+r[s.index][1]+"</span><small>"+i.canvas.width+" \xD7 "+i.canvas.height+'</small><a id="saveShot">\u5132\u5B58 PNG</a><button id="closeShot">\u8FD4\u56DE\u3000Esc</button></footer></div>',d.parentElement.appendChild(M),g=M,d.inert=!0,Je("saveShot").href=Je("shotPreview").src=_,Je("saveShot").download=v,Je("closeShot").onclick=y,Je("closeShot").focus(),n.play("seal",.71,1.33)}function y(){g?.remove(),g=null,d.inert=!1}let S=null;d.onpointerdown=w=>{w.target===d&&(S=w.clientX,d.setPointerCapture(w.pointerId))},d.onpointermove=w=>{S!==null&&(s.angle+=(w.clientX-S)*.012,S=w.clientX)},d.onlostpointercapture=()=>{S=null},d.onwheel=w=>{w.target.closest(".rail")||(w.preventDefault(),s.radius=Math.min(11,Math.max(1.18,s.radius+w.deltaY*.006)))},f();function b(w){if(g)return;let _=s.series?1.89:r[s.index][2];s.playing&&(s.time=(s.time+w*s.speed/_)%1,s.t+=w*s.speed);let v=0,M=s.index;if(s.series)for(M=2;M<6&&s.time*_>=v+r[M][2];)v+=r[M][2],M++;M!==s.index&&(i.clearTrail(),s.index=M);let[R,C,E,T]=r[M];s.u=Math.min(1,(s.time*_-v)/E),s.clip=R;let P=s.subject+"-"+R,N=o===P&&s.u>=a?a:0,D=Math.max(.04,T-.102*s.speed/E);if(s.playing&&(R==="Loose"||R==="Volley")&&N<.019&&s.u>=.019&&n.play("drawBow",.47,.92),s.playing&&T&&N<D&&s.u>=D){let k=(s.weapon?.83:1.06)*(.77+.23*s.speed);n.play(l[R]||(s.weapon?"heavyAir":"cutAir"),.59,k)}o=P,a=s.u,Je("tech").textContent=C,Je("count").textContent=s.series?"\u9023\u65AC\u3000"+(M-1)+" / 5":String(M+1).padStart(2,"0")+" \uFF0F "+r.length,Je("contact").hidden=!T,Je("contact").style.left=100*(v+E*T)/_+"%",Array.from(u.children).forEach((k,U)=>k.classList.toggle("primary",M===U)),Je("frame").value=Math.round(s.time*1e3),Je("progress").textContent=(s.time*_).toFixed(2)+" / "+_.toFixed(2)+" s",i.exhibition(s,s.t),p&&x()}return{frame:b,key(w){if(g){(w==="Escape"||w==="KeyP")&&y();return}w==="Escape"&&(d.classList.contains("clean")?m():e()),w==="KeyZ"&&Je("clean").click(),w==="KeyP"&&(p=!0),w==="Space"&&Je("playback").click(),w==="ArrowRight"&&h(s.index+1),w==="ArrowLeft"&&h(s.index-1)}}}var Hl=i=>document.getElementById(i),En=Hl("modal"),dn=new ec({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),Be=dn.data,Bt=Be.settings,fn=o1(Bt),As=$p(()=>navigator.getGamepads?.()),Ai="",b1=da(Be.keys),M1=da(Be.keys,!0),S1=i=>(As.active?M1:b1)(i),Rp=!1,Ap=new WeakMap;function Pp(){if(Rp=As.active,Ie==="atelier"&&$s?.hints?.(Rp),["keys","padGuide","settings","dojo","atelier","home","backup"].includes(Ie))return;let i=document.createTreeWalker(En,NodeFilter.SHOW_TEXT);for(let e=i.nextNode();e;e=i.nextNode()){Ap.has(e)||Ap.set(e,e.nodeValue);let t=Ap.get(e),n=S1(t);As.active&&(n=n.replace("\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247","\u5341\u5B57\u9375\u9078\u64C7\u3000\u30FB\u3000A \u78BA\u8A8D").replace("1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316","\u5341\u5B57\u9375\u8207 A \u9078\u64C7\u5F37\u5316").replace("RT \u5341\u5B57\u4E0A \u5341\u5B57\u53F3 \u65BD\u6280","RT \u8207\u5341\u5B57\u9375\u65BD\u6280").replace("\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E","\u53F3\u6416\u687F\u8F49\u5411\u8207\u8ABF\u6574\u93E1\u982D").replace("\u3000\xB7\u3000B \u63DB\u80A9","").replace("\u21B5","A")),e.nodeValue!==n&&(e.nodeValue=n)}}function aa(i=""){Ht("keys",Jp(Be.keys,Ai,i))}function Lp(){b1=da(Be.keys),M1=da(Be.keys,!0),dn.save()}function w1(){As.active&&(As.setActive(!1),Pp())}var Cp='<svg class="mon"><use href="#mon"/></svg>',Ye=(i,e,t=!1,n=!1)=>'<button data-action="'+i+'" class="'+(t?"primary":"")+'" '+(n?"disabled":"")+">"+e+"</button>",Ul=(i,e,t,n=!1)=>Ye(i,"<span>"+e+"</span><small>"+t+"</small>",n),Np=i=>'<div class="kicker">'+Cp+" "+i+"</div>",g1=(i,e,t)=>e.map((n,s)=>'<button data-action="'+i+s+'" class="'+(s===t?"active":"")+'">'+n+"</button>").join(""),Yn=new Set,fe,ca,Ut,Ie="loading",$s,la=0,Ip=0,Fl=0,Ol=16.667,Ru=0,Lu=[],kl=0,Bl=300,x1="",Au,T1=0,Cu="home",Iu=1,ke=lu(),A1=hx(lx);function r2(){return Bt.overShoulder?"shoulder":Bt.nearCamera?"close":"tactical"}function o2(){let i=ke.wide?"shoulder":ke.shoulder?"tactical":ke.close?"shoulder":"close";ke.wide=!1,Bt.overShoulder=ke.shoulder=i==="shoulder",Bt.nearCamera=ke.close=i==="close",ke.target=ke.zoom=1,ke.pitch=0,dn.save(),fe.note(ke.shoulder?"\u8D8A\u80A9\u8996\u89D2":ke.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.92)}var Zs=null,a2=Kn.map(([i])=>i==="Space"?i:"Key"+i);function E1(i){return i.siege?.region===3?i.boss?"bridgeDuel":"bridge":i.boss?"duel":"battle"}function Pu(i){x1!==i&&(fn.scene(i),x1=i)}function Ht(i,e="",t=""){let n=Ie;Ie=i,!["upgrade","spoils"].includes(i)&&!(i==="play"&&["upgrade","spoils"].includes(n))&&Yn.clear(),Hl("hud").hidden=!["play","pause","upgrade","spoils","loss","duel"].includes(Ie),En.hidden=i==="play",En.className=i+" "+t,En.innerHTML=e?"<section>"+e+"</section>":"",En.scrollTop=0,Pp(),fe&&(fe.buffer=null,fe.charge=0),i==="play"||i==="duel"?Pu(fe.bench?"test":fe.practice?"dojo":E1(fe)):["pause","settings","upgrade","spoils","chart"].includes(i)?Pu("pause"):Pu(i==="atelier"?"dojo":i)}function ha(){Ut.reset(),fe=null,$s=null;let i=Be.checkpoint;Ht("home",`<div class="title">
 <div class="kicker">${Cp} SAKURA</div>
 <h1>\u6AFB\u5203<span>\u591C\u8972</span></h1><div class="subtitle">\u5343\u8ECD\u591C\u884C</div></div>
 <nav class="mainMenu">
 ${i?Ul("continue","\u7E7C\u7E8C\u6230\u5F79",Be.checkpoint.checkpointName,!0):""}
 ${Ul("campaign","\u971E\u57CE\u591C\u8972","\u6230\u5F79\u3000"+(i?"":"\u21B5"),!i)}
 ${Ul("skirmish","\u6AFB\u9053\u596A\u65D7","\u77ED\u95DC")}
 ${Ul("start","\u7121\u76E1\u4E4B\u9663","\u4E09\u767E\u4EBA")}
 ${Ul("dojo","\u6F14\u6B66\u5834","\u62DB\u5F0F\u9451\u8CDE")}
 </nav><nav class="utility">${Ye("codex","\u5BF6\u7269\u5716\u9451")}${Ye("practice","\u5BE6\u6230\u7DF4\u7FD2")}${Ye("settings","\u8A2D\u5B9A")}${Ye("test","300 \u4EBA\u6548\u80FD\u6E2C\u8A66")}</nav>
 <button class="homePortrait" data-action="atelier">${Cp}\u7ACB\u7E6A\u5C0D\u7167 <i>\u203A</i></button>
 <div class="footer"><span>${dn.available?"\u6700\u9AD8\u64CA\u7834\u3000"+Be.best+"\u3000\u3000\u6230\u5F79\u901A\u95DC\u3000"+Be.wins:"\u700F\u89BD\u5668\u672A\u958B\u653E\u672C\u6A5F\u5132\u5B58\uFF0C\u672C\u6B21\u9032\u5EA6\u50C5\u4FDD\u7559\u5230\u95DC\u9589\u3002"}</span><b>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u8D8A\u80A9\u8996\u89D2</b></div>`)}function Eu(i){Iu=i;let e=i===0;Ht("brief",`<div class="copy">
 ${Np(e?"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u524D\u54E8\u6230":"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0")}
 <h2>${rr[i]}</h2>
 <div class="meta">${e?"\u7A81\u7834\u69CD\u9663\u3000\u25C6\u3000\u596A\u65D7\u3000\u25C6\u3000\u5B88\u4F4F\u53CD\u653B":"\u653B\u71DF\u3000\u25C6\u3000\u5206\u8DEF\u3000\u25C6\u3000\u8D64\u6A4B\u3000\u25C6\u3000\u5929\u5B88\u6C7A\u6230"}</div>
 <p>${e?"\u7A81\u7834\u5169\u6392\u69CD\u5175\uFF0C\u9032\u5165\u91D1\u8272\u6230\u5708\u5347\u8D77\u8ECD\u65D7\u3002<br>\u5148\u53D6\u6771\u5074\u9AD8\u53F0\uFF0C\u5B88\u65D7\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":"\u7A7F\u904E\u6AFB\u9053\uFF0C\u5C07\u8ECD\u65D7\u63D2\u4E0A\u6575\u71DF\u3002<br>\u6771\u8DEF\u53EF\u622A\u65B7\u7BAD\u96E8\uFF0C\u897F\u8DEF\u80FD\u6551\u51FA\u88DC\u7D66\u5175\u3002\u653B\u4E0B\u8D64\u6A4B\uFF0C\u76F4\u53D6\u5929\u5B88\u3002"}</p>
 <fieldset><legend>\u96E3\u5EA6</legend>${g1("difficulty",ma,Be.difficulty)}</fieldset>
 <fieldset><legend>\u51FA\u9663\u5200\u8B5C</legend>${g1("manual",ku.map((t,n)=>n===2&&!Be.wins?"\u6727\u6708\u3000\u672A\u89E3\u9396":t[0]),Be.manual)}</fieldset>
 <div class="guide">${ku[Be.manual][1]} ${Be.forge?"\u9AD4\u529B +"+Be.forge*5+"\u3002":""}</div>
 <p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000\u7A7A\u767D\u9375\u9583\u8EAB<br>K \u6311\u7A7A\u3000\xB7\u3000L \u7A81\u9032\u3000\xB7\u3000U I O \u65BD\u6280\u3000\xB7\u3000Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u62DB\u5F0F\u8868</p>
 ${!e&&Be.checkpoint?"<small>\u62B5\u9054\u65B0\u64DA\u9EDE\u5F8C\uFF0C\u5C07\u66F4\u65B0\u4E0A\u6B21\u6230\u5F79\u7684\u9032\u5EA6\u3002</small>":""}
 <div class="commands">${Ye("march","\u51FA\u9663\u3000\u21B5",!0)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>
 </div><div class="storynote">${e?"\u57CE\u5916\u6AFB\u9053":"\u6708\u4E0B\u971E\u57CE"}<small>\u7DCB\u6AFB\u3000\u30FB\u3000\u592A\u5200\u8207\u8599\u5200</small></div>`)}function v1(){Ht("codex",`<div>${Np("\u7DCB\u6AFB\u3000\uFF0F\u3000\u5BF6\u7269\u5716\u9451")}<h2>\u6230\u5229\u54C1</h2>
 <div class="meta">\u5DF2\u6536\u85CF\u3000${Be.found.length} \uFF0F 6\u3000\u3000\u3000\u935B\u7389\u3000${Be.ore}\u3000\u3000\u3000\u935B\u934A\u3000${Be.forge} \uFF0F 6</div></div>
 <div class="panelGrid">${Zn.map(([i,e,t],n)=>"<div>"+Ji(n,!0)+"<h3>"+i+"</h3><strong>"+e+"\u3000\uFF0F\u3000"+(Be.found.includes(n)?"\u5DF2\u6536\u85CF":"\u5C1A\u672A\u53D6\u5F97")+"</strong><p>"+t+"</p></div>").join("")}</div>
 <small>\u5BF6\u7269\u6548\u679C\u9650\u7576\u5C40\u3002\u6BCF 3 \u935B\u7389\u53EF\u63D0\u5347\u4E0B\u6B21\u6230\u5F79\u521D\u59CB\u9AD4\u529B 5 \u9EDE\u3002\u596A\u65D7\u53EF\u5F97 1 \u7389\uFF0C\u6230\u5F79\u53EF\u5F97 3 \u7389\u53CA\u5BF6\u7269\u52A0\u6210\u3002</small>
 <p>${["\u4E5D\u5206\u9418\u5167\u7834\u57CE","\u4E09\u6B21\u5B8C\u7F8E\u9583\u907F","\u7184\u6EC5\u5169\u5EA7\u70FD\u706B"].map((i,e)=>(Be.medals.includes(e)?"\u2726 ":"\u25C7 ")+i).join("\u3000\u3000 ")}</p>
 <div>${Ye("forge","\u935B\u934A\u9AD4\u529B\u3000\u22123 \u7389",!0,Be.ore<3||Be.forge>=6)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>`)}function R1(){Ht("practice",'<small>\u7DCB\u6AFB\u3000\uFF0F\u3000\u6F14\u6B66\u5834</small><h2>\u5BE6\u6230\u7DF4\u7FD2</h2><p>\u9AD4\u529B\u6700\u4F4E\u4FDD\u7559 1 \u9EDE\u3002\u9078\u64C7\u5C0D\u624B\uFF0C\u96A8\u6642\u6309 Esc \u91CD\u65B0\u6311\u6230\u3002</p><div class="trials">'+[5,0,1,2,3,4].map(i=>Ye("trial"+i,"<span>"+or[i][0]+(i===5&&Be.course?Be.course===2?"\u3000\u2726 \u6975\u610F":"\u3000\u2713 \u5B8C\u6210":"")+"</span><small>"+or[i][1]+"</small>",i===5)).join("")+"</div><br>"+Ye("dojo","\u62DB\u5F0F\u9451\u8CDE")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function C1(){fe=null,Ut.reset(),Ht("atelier"),$s=$x(Ut,En,fn,ha,I1),$s.hints(As.active)}function I1(){fe=null,Ut.reset(),Ht("dojo"),$s=m1(Ut,ha,R1,fn)}var Ei=null,qr=null;function zl(i=""){Ht("backup","<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u9032\u5EA6</small><h2>\u672C\u6A5F\u5B58\u6A94</h2>"+Vu(Be)+"<p>\u9019\u4EFD\u5099\u4EFD\u5305\u542B\u6230\u5F79\u64DA\u9EDE\u3001\u6536\u85CF\u3001\u935B\u934A\u8207\u64CD\u4F5C\u8A2D\u5B9A\u3002<br>\u79FB\u52D5\u904A\u6232\u6A94\u3001\u6E05\u9664\u700F\u89BD\u5668\u8CC7\u6599\u6216\u66F4\u63DB\u96FB\u8166\u524D\uFF0C\u8ACB\u5148\u532F\u51FA\u3002</p>"+(i?'<p class="controlHint">'+i+"</p>":"")+(Ei?'<div class="pending"><small>\u6E96\u5099\u532F\u5165</small>'+Vu(Ei)+"<p>\u5957\u7528\u6642\u6703\u53D6\u4EE3\u9019\u500B\u700F\u89BD\u5668\u88E1\u7684\u904A\u6232\u9032\u5EA6\u8207\u8A2D\u5B9A\u3002</p>"+Ye("cancelRestore","\u53D6\u6D88",!0)+Ye("applyRestore","\u5957\u7528\u5099\u4EFD")+"</div>":Ye("exportSave","\u532F\u51FA\u5099\u4EFD",!0)+Ye("chooseSave","\u532F\u5165\u5099\u4EFD")+(qr?Ye("undoRestore","\u5FA9\u539F\u4E0A\u6B21\u532F\u5165"):"")+Ye("settingsBack","\u8FD4\u56DE\u8A2D\u5B9A")+'<input hidden id="saveFile" type="file" accept=".json,application/json">'));let e=Hl("saveFile");e&&(e.onchange=async()=>{let t=e.files?.[0];if(t)try{let n=t.size<=Hu?hm(await t.text()):null;if(!e.isConnected||Ie!=="backup")return;Ei=n,zl(Ei?"":"\u7121\u6CD5\u8FA8\u8B58\u9019\u4EFD\u5099\u4EFD\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}catch{e.isConnected&&zl("\u8B80\u53D6\u5931\u6557\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}})}function y1(i){um(dn,i),Ei=null,Lp(),fn.update(),Object.assign(Ut.settings,Bt),Ut.resize(),zl(dn.available?"\u5DF2\u8F09\u5165\u9032\u5EA6\u3002\u8FD4\u56DE\u6A19\u984C\u5373\u53EF\u7E7C\u7E8C\u3002":"\u700F\u89BD\u5668\u672A\u80FD\u5132\u5B58\u9032\u5EA6\uFF0C\u9019\u6B21\u532F\u5165\u53EA\u5728\u672C\u6B21\u958B\u555F\u671F\u9593\u6709\u6548\u3002")}function Ep(){let i=(e,t)=>'<label class="setting">'+t+'<input data-pref="'+e+'" type="range" min="0" max="1" step=".01" value="'+Bt[e]+'"></label>';Ht("settings",'<small>\u6AFB\u5203\u3000\uFF0F\u3000\u7CFB\u7D71</small><h2>\u904A\u6232\u8A2D\u5B9A</h2><div class="config"><div><h3>\u8072\u97F3</h3>'+i("fx","\u62DB\u5F0F\u8207\u63D0\u793A")+i("music","\u80CC\u666F\u97F3\u6A02")+i("ambient","\u74B0\u5883\u8072")+Ye("mute",Bt.muted?"\u958B\u555F\u8072\u97F3":"\u5168\u90E8\u975C\u97F3")+"</div><div><h3>\u756B\u9762</h3>"+i("shake","\u93E1\u982D\u9707\u52D5")+i("flash","\u53D7\u50B7\u9583\u5149\u8207\u7279\u5BEB")+'<label class="setting">\u7E6A\u88FD\u89E3\u6790\u5EA6<select data-pref="quality">'+[[1,"\u6A19\u6E96"],[.8,"\u5E73\u8861"],[.6,"\u6D41\u66A2"]].map(([e,t])=>'<option value="'+e+'" '+(Bt.quality===e?"selected":"")+">"+t+"</option>").join("")+"</select></label><small>\u6A19\u6E96\u6A21\u5F0F\u6700\u9AD8\u7E6A\u88FD\u5BEC\u5EA6 1920 \u50CF\u7D20\u3002</small></div></div>"+Ye("keys","\u9375\u76E4\u914D\u7F6E")+Ye("padGuide","\u624B\u628A\u8AAA\u660E")+(Cu==="home"?Ye("backup","\u672C\u6A5F\u5B58\u6A94"):"")+Ye("return","\u5B8C\u6210",!0))}En.oninput=i=>{let e=i.target.dataset.pref;e&&(Bt[e]=Number(i.target.value),Object.assign(Ut.settings,Bt),e==="quality"&&Ut.resize(),fn.update(),dn.save())};function l2(i){if(i.type==="sound"){let e=ke.wide?0:ke.yaw,t=(i.offset||0)*Math.cos(e)-(i.depth||0)*Math.sin(e);fn.play(i.name,i.volume,i.rate,t,i.distance);return}i.type==="acquire"&&(Be.found.includes(i.k)||Be.found.push(i.k),fe.siege||dn.save()),Ut.event(i),ca.event(i)}function P1(i){fn.init(),Ut.reset(),Object.assign(ke,lu(r2(),i.kind===3)),ke.side=Bt.leftShoulder?-1:1,Zs=null,fe=new fu(i,l2),fe.story&&!i.load&&Be.forge&&(fe.extraLife+=Be.forge*5,fe.hp=fe.cap),fe.kind===1&&!i.load&&fe.note(sr[fe.siege.challenge][0]+"\u3000\u30FB\u3000\u57CE\u5916\u6AFB\u9053",2.42),Lu=[],Bl=300,Ru=0,Fl=0,Ol=16.667,A1.reset(),Ip=0,la=0,Hl("floats").replaceChildren(),fe.modal==="duel"?L1():Ht("play"),fe.bench||fn.play("draw",.72,.97),Ut.settings.facing=0,kl=Ut.draw(fe,0,ke),ca.combat(fe,kl,Ol,0),ca.marker(fe)}function js(i,e={}){P1({kind:i,difficulty:i===2?1:Be.difficulty,manual:i===1||i===0?Be.manual:0,...e})}function oa(){fe&&(fe.modal="",Ht("play"),la=0)}function L1(){let i=fe.boss,e=i.kind===7,t=Yt[i.kind][0].split("\u30FB");Ht("duel",'<div class="enemyArt"></div><div class="dialog"><div class="kicker">'+t[0]+"</div><h2>"+t[1]+"</h2><small>"+(e?"\u5929\u5B88\u524D\u3000\uFF0F\u3000\u6C7A\u6230":"\u8D64\u6A4B\u3000\uFF0F\u3000\u5B88\u95DC\u5927\u5C07")+"</small><p>"+Yt[i.kind][5]+"</p>"+Ye("resume","\u8FCE\u6230\u3000\u21B5",!0)+"</div>",e?"moon":"")}function Gl(){if(Ie!=="play")return;let i=vs(fe);Ht("pause","<small>"+rr[fe.kind]+"\u3000\uFF0F\u3000"+ma[fe.difficulty]+"</small><h2>\u66AB\u505C</h2>"+(i?"<em>"+i.title+"\u3000\xB7\u3000"+i.sub+"</em>":"")+'<div class="panelGrid"><div><h3>\u5200\u6CD5</h3><p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u4E94\u9023\u65AC<br>K \u2192 J \u98DB\u71D5\u63A5\u589C\u6AFB\u3000\xB7\u3000L \u2192 J \u7A7F\u96F2\u63A5\u56DE\u5929<br>\u7A7A\u767D\u9375 \u2192 J \u9583\u907F\u63A5\u5C45\u5408\u3000\xB7\u3000\u6309\u4F4F H \u84C4\u529B\u7834\u52E2<br>U \u82B1\u5D50\u3000\xB7\u3000I \u843D\u96F7\u3000\xB7\u3000O \u5343\u672C\u6AFB</p><strong>\u5373\u5C07\u53D7\u64CA\u6642\u9583\u8EAB\uFF0C\u53EF\u89F8\u767C\u5B8C\u7F8E\u9583\u907F\u3002</strong></div><div><h3>\u6230\u8853</h3><p>Q \u63DB\u6B66\u3000\xB7\u3000\u653B\u64CA\u547D\u4E2D\u5F8C\u5207\u63DB\u53EF\u76F4\u63A5\u63A5\u62DB<br>F \u9396\u5B9A\u6216\u89E3\u9664\u3000\xB7\u3000R \u5207\u63DB\u76EE\u6A19\u3000\xB7\u3000\u9B06\u958B\u65B9\u5411\u9375\u81EA\u52D5\u7784\u6E96<br>C \u8D8A\u80A9\uFF0F\u6230\u8853\uFF0F\u8FD1\u666F\u3000\xB7\u3000V \u5168\u666F\u3000\xB7\u3000B \u63DB\u80A9<br>M \u975C\u97F3\u3000\xB7\u3000T \u6230\u9B25\u63D0\u793A<br>\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000N \u671D\u5317<br>1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316</p><strong>'+(fe.kind===1?sr[fe.siege.challenge].join("\u3000\xB7\u3000")+"<br>"+ir(fe,!0):fe.practice?or[fe.trial][1]:fe.kind===2?"\u6BCF 30 \u79D2\u6575\u8ECD\u589E\u5F37\uFF0C\u6230\u6557\u5F8C\u91CD\u7F6E\u914D\u88DD\u3002":"\u9760\u8FD1\u8ECD\u65D7\uFF0C\u6E05\u9664\u5708\u5167\u7684\u5B88\u8ECD\u5373\u53EF\u5347\u65D7\u3002")+"</strong></div></div>"+(fe.kind===1?"<small>\u6700\u8FD1\u64DA\u9EDE\u3000"+(Be.checkpoint?.checkpointName??"\u5C1A\u672A\u62B5\u9054")+"\u3000\uFF0F\u3000"+(dn.available?"\u64DA\u9EDE\u81EA\u52D5\u5132\u5B58":"\u672C\u6B21\u9032\u5EA6\u50C5\u5B58\u65BC\u8A18\u61B6\u9AD4")+"</small><br>":"")+Ye("resume","\u7E7C\u7E8C\u6230\u9B25",!0)+(fe.story?Ye("chart","\u6230\u8853\u5716\u3000Tab"):"")+(fe.practice?Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("retry","\u91CD\u8A66"):"")+Ye("settings","\u8A2D\u5B9A")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function c2(){let i=fe,e=i.modal==="spoils";T1=performance.now()+155;let t=i.offer.map((n,s)=>{let[,r,o]=Kt[n],a=i.up[n],[l,c,u]=Zn[n]||[],h=e?Be.found.includes(n)?"\u5DF2\u6536\u85CF\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":"\u65B0\u5716\u9451\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":vm(i,n);return'<button class="card '+(e?"relic":"")+'" data-action="card'+s+'"><small>0'+(s+1)+"\u3000"+(e?c:a?"Lv. "+a+" \u2192 "+(a+1):"\u65B0\u80FD\u529B")+"</small>"+Ji(n,e)+"<strong>"+(e?l:r)+"</strong><em>"+h+"</em><p>"+(e?u:o)+"</p><footer>"+(e?xm(i,n):ym(i,n))+"</footer></button>"}).join("");Ht(i.modal,"<small>\u7DCB\u6AFB\u3000\uFF0F\u3000LV. "+i.level+"</small><h2>"+(e?i.caption:"\u9078\u64C7\u5F37\u5316")+"</h2><small>"+(e?"\u53D6\u5F97\u4E00\u4EF6\u3000\u30FB\u3000\u767B\u9304\u5BF6\u7269\u5716\u9451":"\u672C\u5C40\u751F\u6548\u3000\u30FB\u3000\u53EF\u91CD\u8907\u758A\u52A0")+'</small><div class="cards">'+t+"</div><small>\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247</small>")}function N1(i){dn.checkpoint(i),fn.play("seal",.49,.93)}function D1(i){performance.now()<T1||(fe.pick(i),fe.checkpointDue&&N1(fe),Ht("play"),la=0)}var ra=0;function ua(){let i=fe;if(dn.result(i),i.kind===1&&i.modal==="win"&&Ie!=="finale"&&Ie!=="debrief"&&Bt.flash>.05){ra=0,Ut.reset(),En.style.setProperty("--shade",0),Ht("finale",'<div class="seal"><small>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0</small><h2>\u971E\u57CE\u9677\u843D</h2><p>\u7372\u5F97\u3000\u6727\u6708\u5200\u8B5C</p></div>'+Ye("skip","\u7565\u904E\u3000\u21B5"));let t=En.querySelector(".seal");Be.wins>1&&(t.querySelector("p").textContent="\u6230\u529F\u3000\u30FB\u3000\u64CA\u7834 "+i.kills+" \u4EBA"),t.style.opacity=0,Ut.finale(fe,0,0);return}let e='<div class="resultGrid">'+[["\u6230\u9B25\u6642\u9593",Dl(i.t)],["\u64CA\u7834",i.kills],["\u6700\u9AD8\u9023\u64CA",i.best],["\u5B8C\u7F8E\u9583\u907F",i.perfectCount]].map(([t,n])=>"<div><small>"+t+"</small><b>"+n+"</b></div>").join("")+"</div>";if(i.modal==="loss"){let t=i.kind===1&&i.checkpointName&&Be.checkpoint;Ht("loss","<small>\u7DCB\u6AFB\u3000\uFF0F\u3000"+rr[i.kind]+"</small><h2>\u6230\u81F3\u6700\u5F8C\u4E00\u523B</h2><p>\u751F\u5B58 "+Dl(i.t)+"\u3000\xB7\u3000\u64CA\u7834 "+i.kills+" \u4EBA\u3000\xB7\u3000\u6700\u9AD8 "+i.best+" \u9023\u64CA</p>"+(i.wound?"<p>\u6700\u5F8C\u4E00\u64CA\u3000"+i.wound.name+"\u3000\u2212"+i.wound.amount+"</p>":"")+(t?Ye("continue","\u5F9E\u300C"+Be.checkpoint.checkpointName+"\u300D\u91CD\u8A66",!0):"")+Ye("retry","\u518D\u6B21\u51FA\u9663",!t)+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}else if(i.practice)Ht("practice","<h2>"+(i.course?i.course.expert?"\u6975\u610F\u7686\u50B3":"\u516D\u8AB2\u7686\u50B3":"\u6F14\u7DF4\u5B8C\u6210")+"</h2>"+(i.course?"<p>\u4E94\u9023\u65AC\u3000\xB7\u3000\u589C\u6AFB\u3000\xB7\u3000\u56DE\u5929\u3000\xB7\u3000\u63DB\u6B66\u3000\xB7\u3000\u7834\u76FE\u3000\xB7\u3000\u5C45\u5408</p>"+Ye("campaign","\u524D\u5F80\u971E\u57CE",!0):"")+"<p>\u7D2F\u7A4D\u50B7\u5BB3 "+i.damage+"\u3000\uFF0F\u3000\u547D\u4E2D "+i.strikes+" \u6B21\u3000\uFF0F\u3000\u8017\u6642 "+Dl(i.t)+"</p>"+Ye("retry","\u518D\u6230",!0)+Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("home","\u8FD4\u56DE\u6A19\u984C"));else{let t=i.siege,n=i.kind===1;Ht("victory",'<div class="copy">'+Np("\u6230\u529F\u7D50\u7B97\u3000\uFF0F\u3000"+rr[i.kind])+"<h2>"+(n?"\u971E\u57CE\u653B\u9677":"\u8ECD\u65D7\u5DF2\u7ACB")+"</h2>"+e+"<p>"+(n?"\u8D64\u6A4B\u5927\u5C07\u8207\u5929\u5B88\u5B88\u5C07\u7686\u5DF2\u64CA\u7834\u3002<br>"+(t.east?"\u6771\u6A13\u5236\u58D3":"\u76F4\u9762\u7BAD\u96E8")+"\u3000\xB7\u3000"+(t.west?"\u6551\u63F4\u6210\u529F":"\u88DC\u7D66\u5175\u64A4\u9000")+"\u3000\xB7\u3000\u7184\u6EC5\u70FD\u706B "+t.flames.filter(s=>!s).length+" \u8655":"\u5DF2\u5207\u65B7\u64DA\u9EDE\u63F4\u8ECD\uFF0C\u6210\u529F\u5B88\u4F4F\u516D\u6CE2\u53CD\u653B\u3002<br>"+(t.watch?"\u6771\u5074\u9AD8\u53F0\u5DF2\u8085\u6E05\u3002":"\u5B88\u8ECD\u5728\u7BAD\u96E8\u4E0B\u5B88\u4F4F\u4E86\u8ECD\u65D7\u3002"))+"</p><em>"+(n?(Be.wins===1?"\u89E3\u9396\u300C\u6727\u6708\u5200\u8B5C\u300D\u3000\u30FB\u3000":"")+"\u935B\u7389 +"+Yr(i):"\u935B\u7389 +1")+"</em>"+(n?"<br><small>"+ir(i)+"</small>":"")+'<p>\u53EF\u651C\u5E36\u672C\u5C40\u914D\u88DD\uFF0C\u7E7C\u7E8C\u6311\u6230\u4E09\u767E\u4EBA\u7121\u76E1\u4E4B\u9663\u3002</p><div class="commands">'+(n?Ye("carry","\u8F49\u5165\u7121\u76E1",!0):Ye("campaign","\u9032\u653B\u971E\u57CE",!0)+Ye("carry","\u8F49\u5165\u7121\u76E1"))+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C")+"</div></div>")}}function h2(){let i=Lu.slice().sort((o,a)=>o-a),e=i.reduce((o,a)=>o+a,0),t=i.slice(-Math.ceil(i.length*.01)),n=1e3*i.length/e,s=1e3*t.length/t.reduce((o,a)=>o+a,0),r=i[Math.floor(.95*i.length)];Au={width:Ut.canvas.width,height:Ut.canvas.height,frames:i.length,duration:e/1e3,visible:Bl,active:fe.enemies.length,fps:n,low:s,p95:r,kills:fe.kills,long:i.filter(o=>o>33.33).length},Ht("result","<small>300 \u4EBA\u540C\u5834\u3000\uFF0F\u3000\u5168\u666F\u81EA\u52D5\u6230\u9B25</small><h2>\u6548\u80FD\u6E2C\u8A66\u7D50\u679C</h2><p>"+Au.width+" \xD7 "+Au.height+"\u3000\xB7\u3000"+i.length+" \u5E40\u3000\xB7\u3000"+(e/1e3).toFixed(1)+" \u79D2<br>\u8996\u91CE\u5167\u6575\u5175\u6700\u5C11 "+Bl+" \u4EBA\u3000\uFF0F\u3000\u540C\u5834 "+fe.enemies.length+" \u4EBA</p><h2>"+n.toFixed(1)+" FPS</h2><p>\u6700\u6162 1% \u5E73\u5747\u3000"+s.toFixed(1)+" FPS\u3000\uFF0F\u3000P95 \u5E40\u6642\u9593\u3000"+r.toFixed(1)+" ms<br>\u8D85\u904E 33.3 ms\u3000"+Au.long+" \u5E40\u3000\xB7\u3000\u64CA\u7834 "+fe.kills+" \u4EBA</p>"+Ye("campaign","\u6230\u5F79\u51FA\u9663",!0)+Ye("test","\u91CD\u65B0\u6E2C\u8A66")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function Js(i){if(i)if(i!=="test"&&i!=="mute"&&i!=="resume"&&(fn.init(),fn.play("select",.56)),i==="report"&&(Ie==="victory"||Ie==="loss"))Ht("debrief",_m(fe,Ye));else if(i==="closeReport"&&Ie==="debrief")ua();else if(i==="skip"&&Ie==="finale")ua();else if(i==="home")ha();else if(i==="campaign")Eu(1);else if(i==="skirmish")Eu(0);else if(i==="march")js(Iu);else if(i==="start")js(2);else if(i==="retry")js(fe.kind,{trial:fe.trial});else if(i==="continue"&&Be.checkpoint)P1({load:Be.checkpoint,kind:1});else if(i==="test")js(3);else if(i==="carry")js(2,{carry:fe.snapshot()});else if(i==="resume")oa();else if(i==="chart"&&fe?.story)Ht("chart",a1(fe,Ye)),fn.play("map",1.45);else if(i==="pause"&&fe)Ie="play",Gl();else if(i.startsWith("pin-")&&fe?.story){let e=i.slice(4),t=Su(fe).find(([n])=>n===e);t&&(fe.siege.pin=e,oa(),fn.play("pin"),fe.note("\u5F15\u8DEF\u3000\u30FB\u3000"+t[1]))}else if(i==="dojo")I1();else if(i==="atelier")C1();else if(i==="practice")R1();else if(i==="codex")v1();else if(i==="forge"&&Be.ore>=3&&Be.forge<6)Be.forge++,Be.ore-=3,dn.save(),fn.play("shatter"),v1();else if(i==="settings")Cu=Ie,Ep();else if(i==="keys")Ai="",aa();else if(i==="padGuide")Ai="",Ht("padGuide",jp());else if(i==="settingsBack")Ai="",Ei=qr=null,Ep();else if(i==="backup"&&Cu==="home")Ei=qr=null,zl();else if(i==="exportSave"&&Ie==="backup")fm(Be);else if(i==="chooseSave"&&Ie==="backup")Hl("saveFile")?.click();else if(i==="cancelRestore")Ei=null,zl();else if(i==="applyRestore"&&Ie==="backup"&&Ei)qr=structuredClone(Be),y1(Ei);else if(i==="undoRestore"&&Ie==="backup"&&qr){let e=qr;qr=null,y1(e)}else if(i==="defaultKeys")Ai="",Be.keys=Yl(),Lp(),aa("\u5DF2\u9084\u539F\u9810\u8A2D\u6309\u9375\u3002");else if(i.startsWith("bind-"))Ai=i.slice(5),aa();else if(i==="mute")Bt.muted=!Bt.muted,fn.update(),dn.save(),Ep();else if(i==="return")Cu==="pause"?(Ie="play",Gl()):ha();else if(i.startsWith("difficulty"))Be.difficulty=+i.at(-1),dn.save(),Eu(Iu);else if(i.startsWith("manual")){if(i==="manual2"&&!Be.wins){En.querySelector(".guide").textContent="\u9996\u6B21\u653B\u9677\u971E\u57CE\u5F8C\uFF0C\u5373\u53EF\u89E3\u9396\u6727\u6708\u5200\u8B5C\u3002";return}Be.manual=+i.at(-1),dn.save(),Eu(Iu)}else i.startsWith("card")?D1(+i.at(-1)):i.startsWith("trial")&&js(4,{trial:+i.at(-1)})}En.onclick=i=>Js(i.target.closest("button")?.dataset.action);function U1(i){if(i.metaKey||i.ctrlKey||i.altKey||Ie==="loading")return;if(i.fromPad||w1(),Ie==="keys"&&Ai){if(i.preventDefault(),i.repeat)return;if(i.code==="Escape"){Ai="",aa();return}if(!Zp(Be.keys,Ai,i.code)){aa("\u6B64\u9375\u4FDD\u7559\u7D66\u7CFB\u7D71\u6216\u9078\u55AE\u3002\u8ACB\u6539\u7528\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002");return}let n=ql.find(([s])=>s===Ai)[1];Ai="",Lp(),aa("\u5DF2\u66F4\u65B0\u300C"+n+"\u300D\u6309\u9375\u3002");return}let e=Ie==="play"&&!i.fromPad?Fu(Be.keys,i.code):i.code;if(Ie==="play"&&/^(?:Arrow|Space|Shift)/.test(i.code)&&i.preventDefault(),Ie==="dojo"||Ie==="atelier"){if(i.target.tagName==="SELECT"&&!["Escape","KeyP","KeyZ"].includes(e)||((["Space","ArrowRight","ArrowLeft"].includes(e)||Ie==="atelier"&&e.startsWith("Arrow"))&&i.preventDefault(),Ie==="atelier"&&(i.ctrlKey||i.metaKey))||Ie==="atelier"&&e==="Enter"&&i.target.tagName==="BUTTON")return;(!i.repeat||Ie==="atelier"&&e.startsWith("Arrow"))&&$s.key(e);return}if(i.repeat)return;if(Ie==="finale"){["Escape","Enter","Space"].includes(e)&&(i.preventDefault(),ua());return}if(e==="Tab"&&fe?.story&&["play","pause","chart"].includes(Ie)){i.preventDefault(),Ie==="chart"?oa():Js("chart");return}if(e==="Escape"){Ie==="backup"&&Ei?Js("cancelRestore"):["keys","padGuide","backup"].includes(Ie)?Js("settingsBack"):Ie==="debrief"?ua():Ie==="pause"||Ie==="chart"?oa():Ie==="play"?Gl():Ie==="settings"?Js("return"):Ie==="duel"?oa():["upgrade","spoils","home"].includes(Ie)||ha();return}if(e==="Enter"&&i.target.tagName!=="BUTTON"){i.preventDefault(),Ie==="home"?Js(Be.checkpoint?"continue":"campaign"):Ie==="brief"?Js("march"):Ie==="duel"||Ie==="pause"?oa():Ie==="loss"&&Js(fe.kind===1&&fe.checkpointName?"continue":"retry");return}if((Ie==="upgrade"||Ie==="spoils")&&/^Digit[123]$/.test(e)){D1(+e.at(-1)-1);return}if(Ie!=="play"||fe.bench)return;if(e==="Space"&&i.preventDefault(),!i.fromPad&&e&&Yn.add(e),e==="KeyM"&&(Bt.muted=!Bt.muted,fn.update(),dn.save(),fe.note(Bt.muted?"\u8072\u97F3\u95DC\u9589":"\u8072\u97F3\u958B\u555F")),e==="KeyV"&&(ke.wide=!ke.wide,fe.note(ke.wide?"\u6230\u5834\u5168\u666F":ke.shoulder?"\u8D8A\u80A9\u8996\u89D2":ke.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.86)),e==="KeyB"&&ke.shoulder&&!ke.wide&&(ke.side*=-1,Bt.leftShoulder=ke.side<0,dn.save(),fe.note(ke.side<0?"\u5DE6\u80A9\u8996\u89D2":"\u53F3\u80A9\u8996\u89D2",.79)),e==="KeyN"&&(ke.zoom=ke.target=1,ke.yaw=0,ke.wide=!1,ke.pitch=0,ke.manual=.8,fe.note("\u8996\u89D2\u91CD\u7F6E\u3000\u30FB\u3000\u671D\u5317")),e==="KeyT"&&(Bt.aids=!Bt.aids,Ut.settings.aids=Bt.aids,dn.save(),fe.note(Bt.aids?"\u6230\u9B25\u63D0\u793A\u958B\u555F":"\u6230\u9B25\u63D0\u793A\u95DC\u9589")),e==="KeyX"&&fe.practice){let n=fe.course?.index;js(4,{trial:fe.trial}),n&&ya(fe,n);return}e==="KeyC"&&o2(),e==="KeyF"&&fe.toggleLock(),e==="KeyR"&&fe.cycleLock(),e==="KeyQ"&&fe.swap();let t=a2.indexOf(e);t>=0&&fe.press(t)}addEventListener("keydown",U1);addEventListener("pointerdown",w1,{capture:!0});addEventListener("keyup",i=>{let e=Fu(Be.keys,i.code);Yn.delete(e),Ie==="play"&&e==="KeyH"&&fe.release(7)});function _1(i){U1({code:i,fromPad:!0,target:En,preventDefault(){}})}function u2(i){let e=As.read({panel:En,mode:Ie,bench:fe?.bench,story:fe?.story,action:_1,cancel:()=>_1("Escape"),pause:Gl,release:()=>fe?.release(7),portrait:(...t)=>$s?.stick?.(...t),look:(t,n)=>{ke.wide||(cu(ke,t,n*1.52),ke.shoulder||(ke.target=Math.max(.724,Math.min(1.475,ke.target+n))))}},i);return Rp!==As.active&&Pp(),e}addEventListener("blur",()=>{Yn.clear(),Ie==="play"&&Gl()});function F1(i){requestAnimationFrame(F1);let e=la?Math.max(.01,i-la):16.67,t=Math.min(.08,e*.001);la=i;let n=u2(t);if(Ie==="dojo"||Ie==="atelier"){$s.frame(t);return}if(Ie==="finale"){ra+=t,Fg(fn,ra,ra-t);let{progress:u,fall:h}=Ut.finale(fe,ra,t),f=En.querySelector(".seal");f.style.opacity=u,f.style.transform="translateY("+Math.round(21*(1-u))+"px)",En.style.setProperty("--shade",h*.83),ra>=iu&&ua();return}if(Ie!=="play")return;let s=fe;if(Ol+=.075*(e-Ol),s.bench&&(Fl+=e*.001,Fl>=3&&(Ru?Lu.push(e):Ru=i,Bl=Math.min(Bl,kl)),Fl>=23&&Lu.length)){h2(),Ru=0;return}if(!ke.wide){let u=Number(Yn.has("ArrowRight"))-Number(Yn.has("ArrowLeft")),h=Number(Yn.has("ArrowDown"))-Number(Yn.has("ArrowUp"));(u||h)&&cu(ke,u*t*2.73,h*t*.95)}Yg(ke,s,t),ke.zoom+=(ke.target-ke.zoom)*(1-Math.exp(-t*13));let r=Number(Yn.has("KeyD"))-Number(Yn.has("KeyA"))+n.x,o=Number(Yn.has("KeyS"))-Number(Yn.has("KeyW"))+n.z,a=ke.wide?0:ke.yaw;Ut.settings.facing=a;let l={x:r*Math.cos(a)+o*Math.sin(a),z:o*Math.cos(a)-r*Math.sin(a),slash:Yn.has("KeyJ")||n.held,cameraYaw:ke.shoulder&&!ke.wide?a:void 0},c=A1.advance(s,t,l,N1);!s.modal&&!s.bench&&!s.practice&&Pu(E1(s)),kl=Ut.draw(s,t,ke,c),s.siege&&ca.marker(s),(i-Ip>66||s.modal)&&(ca.combat(s,kl,Ol,Fl,Ie),Ip=i),s.modal==="upgrade"||s.modal==="spoils"?c2():s.modal==="duel"?L1():(s.modal==="loss"||s.modal==="win")&&ua()}n1().then(i=>{Ut=i,Object.assign(i.settings,Bt),Ut.resize(),ca=f1(Ut,S1,()=>As.active);let e=Ut.canvas;if(e.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("pointerdown",t=>{Ie!=="play"||fe.bench||ke.wide||(Zs={id:t.pointerId,x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{Ie==="play"&&Zs?.id===t.pointerId&&(cu(ke,(t.clientX-Zs.x)*(ke.shoulder?.0048:.007),(t.clientY-Zs.y)*.0031),Zs.x=t.clientX,Zs.y=t.clientY)}),e.addEventListener("lostpointercapture",()=>{Zs=null}),e.addEventListener("wheel",t=>{Ie!=="play"||fe.bench||(t.preventDefault(),ke.wide=!1,ke.target=Math.max(.724,Math.min(1.475,ke.target+t.deltaY*97e-5)))},{passive:!1}),location.hash==="#atelier")C1();else if(location.hash==="#shoulder"){js(4,{trial:0});let t=()=>{fn.init(),removeEventListener("keydown",t),removeEventListener("pointerdown",t)};addEventListener("keydown",t),addEventListener("pointerdown",t),Object.assign(ke,lu()),fe.note("\u8D8A\u80A9\u8A66\u5200\u3000\u30FB\u3000WASD \u79FB\u52D5\u3000 J \u9023\u65AC\u3000 C \u5207\u63DB\u8996\u89D2",3.2)}else ha();requestAnimationFrame(F1)}).catch(i=>{console.error(i),En.textContent="\u8F09\u5165\u5931\u6557\u3002\u8ACB\u5728\u5DF2\u555F\u7528 WebGL 2 \u7684\u684C\u9762 Chrome \u91CD\u65B0\u958B\u555F\u3002"});})();
