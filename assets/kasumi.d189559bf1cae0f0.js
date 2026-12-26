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
(()=>{var tn=[["Guard","\u6301\u5200\u5F85\u6A5F",2.8,0],["Run","\u75BE\u884C",.52,0],["Draw","\u4E00\u5F0F\u30FB\u62D4\u5200",.35,.34],["Return","\u4E8C\u5F0F\u30FB\u8FD4\u5203",.32,.35],["Diagonal","\u4E09\u5F0F\u30FB\u659C\u65AC",.37,.39],["Thrust","\u56DB\u5F0F\u30FB\u7A81\u523A",.34,.37],["Wheel","\u4E94\u5F0F\u30FB\u8F2A\u821E",.51,.42],["Rising","\u98DB\u71D5",.48,.37],["Pierce","\u7A7F\u96F2",.46,.34],["Whirl","\u82B1\u5D50",.6,.42],["Thunder","\u843D\u96F7",.63,.47],["Bloom","\u5343\u672C\u6AFB",.94,.44],["Dash","\u9583\u8EAB",.26,.23],["Falling","\u589C\u6AFB",.43,.39],["Reversal","\u56DE\u5929",.48,.41],["Iaido","\u5C45\u5408",.38,.34]];function cm(i,e,t){return i===0?t===1?13:t===2?14:t===6?15:1+e:6+i}function Vi(i,e,t=e?.(i.x,i.z)??0){let n=i.move,s=!!(i.mx||i.mz),r=i.charge>0?10:n?n.clip:s?1:0,o=i.walk%1,a=i.charge>0?.07+.277*Math.min(1,i.charge/.81):n?Math.min(1,1-n.remain/n.duration):s?o:i.t%2.8/2.8;return{t:i.t,x:i.x,z:i.z,face:i.face,air:i.air,index:r,u:a,hurt:i.hurt,impact:(i.blowAngle??i.face)-i.face,weapon:i.weapon,charge:i.charge,cycle:o,dx:i.mx,dz:i.mz,floor:e,ground:t,win:i.modal==="win",duration:n?.duration??0}}var{min:dv,max:io}=Math,pv={draw:{lead:.068,hold:.435,back:.58,pace:.25},bloom:{lead:0,hold:.704,back:.69,pace:.357},victory:{lead:0,hold:.89,back:.755,pace:.59}};function so(i,e,t){let n=dv(1,io(0,(t-i)/(e-i)));return n*n*(3-2*n)}function hm(){let i=null,e=null,t=0;function n(){i=null,e=null}function s(c,h,u){let f=pv[c],d=c==="draw"?io(.12,f.pace*(h.move?.duration??.38)/.38):f.pace;i={kind:c,serial:++t,age:-f.lead,hold:f.hold,back:f.back,pace:d,hurt:h.hurt,victim:u,mix:1}}function r(c,h,u,f){return!f||!u.shoulder||u.wide||h.bench||h.dead?!1:c.type==="win"&&i&&!e?(e={age:0,used:!0,pose:Vi(h)},!0):c.type==="commanderDown"?(e={age:0,victim:c.kind,pose:Vi(h)},!0):c.type==="cutin"||c.type==="perfectDraw"?(e||s(c.type==="cutin"?"bloom":"draw",h),!0):!1}function o(){if(!(!i||i.fast)){if(i.age<0){i=null;return}i.fast=!0}}function a(c,h,u,f){if(!f||!u.shoulder||u.wide||u.portrait||h.bench||h.dead||h.modal&&!e||e?.done)return n(),1;if(i){let p=i;!h.modal&&(u.manual>0||h.move?.id===6||h.hurt>(p.hurt??0)+.03)&&o(),i&&(p.hurt=h.hurt,p.age+=c,p.fast&&(p.age+=c*io(0,(p.hold+p.back-p.age)/.088)),p.mix=1-so(p.hold,p.hold+p.back,p.age),p.age>=p.hold+p.back&&(i=null))}if(e){e.age+=c;let p=e.pose.index===11?.56:.205;!i&&e.age>=p&&(e.used?e.done=!0:(s("victory",h,e.victim),e.used=!0))}if(!i||i.fast||i.age<0)return 1;let d=so(i.hold-.06,i.hold+i.back*.69,i.age);return i.pace+(1-i.pace)*d}function l(c,h){if(!e||!c.modal)return h;let{pose:u,age:f}=e,d=io(0,f-.063)*.76,p=u.u+d/io(.01,u.duration),x=u.index>1&&p<1;return{...u,t:u.t+d,index:x?u.index:0,u:x?p:(d+1.2)%2.8/2.8,duration:x?u.duration:0,air:io(0,u.air-d),dx:0,dz:0,win:!x,proud:x?0:so(.19,.64,f)*.33}}return{clear:n,trigger:r,step:a,release:o,pose:l,get shot(){return i&&i.age>=0?i:null},get settling(){return!!e&&!e.done},get afterTime(){return e?.age??0}}}var nc=[["KeyW","\u524D\u9032"],["KeyS","\u5F8C\u9000"],["KeyA","\u5F80\u5DE6"],["KeyD","\u5F80\u53F3"],["KeyJ","\u4E94\u9023\u65AC"],["KeyK","\u98DB\u71D5"],["KeyL","\u7A7F\u96F2"],["Space","\u9583\u8EAB"],["KeyH","\u84C4\u529B\u7834\u52E2"],["KeyQ","\u63DB\u6B66\u8FFD\u64CA"],["KeyF","\u9396\u5B9A\u76EE\u6A19"],["KeyR","\u5207\u63DB\u76EE\u6A19"],["KeyU","\u82B1\u5D50"],["KeyI","\u843D\u96F7"],["KeyO","\u5343\u672C\u6AFB"],["KeyX","\u91CD\u7F6E\u7DF4\u7FD2"],["KeyC","\u5207\u63DB\u8996\u89D2"],["KeyV","\u5168\u666F"],["KeyN","\u91CD\u7F6E\u8996\u89D2"],["KeyG","\u8D8A\u80A9\u56DE\u7738"],["KeyT","\u6230\u9B25\u63D0\u793A"],["KeyM","\u975C\u97F3"]],ls=nc.map(([i])=>i),dm={Space:"\u7A7A\u767D\u9375",ArrowUp:"\u2191",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowDown:"\u2193",ShiftLeft:"\u5DE6 Shift",ShiftRight:"\u53F3 Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"=",Backslash:"\\"},pm=i=>typeof i=="string"&&(/^Key[A-Z]$/.test(i)||Object.hasOwn(dm,i)),tc=i=>dm[i]??i.slice(3);function ic(i){let e=ls.map(n=>i?.[n]??n);if(i&&i.KeyG==null&&e.filter(n=>n==="KeyG").length>1){let n=ls.find(s=>!e.includes(s));n&&(e[ls.indexOf("KeyG")]=n)}let t=e.every(pm)&&new Set(e).size===e.length;return Object.fromEntries(ls.map((n,s)=>[n,t?e[s]:n]))}function mm(i,e,t){if(!pm(t)||!ls.includes(e))return!1;let n=ls.find(s=>i[s]===t);return n&&(i[n]=i[e]),i[e]=t,!0}function Yu(i,e){return ls.find(t=>i[t]===e)??(ls.includes(e)?"":e)}var mv=["A","B","X","Y","LB","RB","LT","RT","View","Start","L3","R3","\u5341\u5B57\u4E0A","\u5341\u5B57\u4E0B","\u5341\u5B57\u5DE6","\u5341\u5B57\u53F3"],qu=["Space","KeyL","KeyJ","KeyK","KeyQ","KeyH","KeyF","KeyU","Tab","Escape","KeyN","KeyV","KeyI","KeyC","KeyR","KeyO"],um=Object.fromEntries(qu.map((i,e)=>[i,mv[e]])),gv=/\b(?:WASD|Space|Tab|Esc|[A-Z])\b|空白鍵/g;function Sa(i,e=!1){let t=["KeyW","KeyA","KeyS","KeyD"].map(r=>tc(i[r])),s={WASD:e?"\u5DE6\u6416\u687F":t.join("")==="WASD"?"WASD":t.join(" "),Tab:e?"View":"Tab",Esc:e?"Start":"Esc"};for(let r of ls){let o=e&&um[r]?um[r]:tc(i[r]);s[tc(r)]=o,r==="Space"&&(s.Space=e?o:i[r]==="Space"?"Space":o)}return r=>r.replace(gv,o=>s[o]??o)}function gm(i,e,t=""){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u9375\u76E4\u914D\u7F6E</h2><div class="keys">'+nc.map(([s,r])=>'<button data-action="bind-'+s+'" class="'+(s===e?"active":"")+'"><span>'+r+"</span><kbd>"+(s===e?"\u6309\u65B0\u6309\u9375":tc(i[s]))+"</kbd></button>").join("")+'</div><p class="controlHint">'+(t||(e?"\u6309\u4E00\u500B\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001\u7A7A\u767D\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002Esc \u53D6\u6D88\u3002":"\u9EDE\u9078\u6307\u4EE4\u5F8C\u6309\u65B0\u6309\u9375\u3002\u6307\u5B9A\u5DF2\u4F7F\u7528\u7684\u6309\u9375\u6642\uFF0C\u5169\u9805\u6703\u4E92\u63DB\u3002"))+'</p><small>Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u66AB\u505C\u3000\xB7\u30001 \u81F3 3 \u9078\u5361\u3000\xB7\u3000\u62D6\u66F3\u6ED1\u9F20\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E</small><div class="commands"><button data-action="defaultKeys">\u9084\u539F\u9810\u8A2D</button><button data-action="padGuide">\u624B\u628A\u8AAA\u660E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button></div>'}function xm(){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u6A19\u6E96\u624B\u628A</h2><p>\u63A5\u4E0A\u624B\u628A\u4E26\u6309\u4E00\u4E0B\u6309\u9215\uFF0C\u64CD\u4F5C\u63D0\u793A\u6703\u96A8\u8F38\u5165\u88DD\u7F6E\u5207\u63DB\u3002</p><div class="padHelp">'+[["\u5DE6\u6416\u687F","\u79FB\u52D5"],["\u53F3\u6416\u687F","\u5DE6\u53F3\u8F49\u5411\u3001\u4E0A\u4E0B\u8ABF\u6574\u93E1\u982D"],["X \uFF0F Y \uFF0F B","\u9023\u65AC\u3001\u98DB\u71D5\u3001\u7A7F\u96F2"],["A","\u9583\u8EAB"],["LB \uFF0F RB","\u63DB\u6B66\u3001\u84C4\u529B\u7834\u52E2"],["LT \uFF0F \u5341\u5B57\u5DE6","\u9396\u5B9A\u3001\u5207\u63DB\u76EE\u6A19"],["RT \uFF0F \u5341\u5B57\u4E0A\uFF0F\u53F3","\u82B1\u5D50\u3001\u843D\u96F7\u3001\u5343\u672C\u6AFB"],["\u5341\u5B57\u4E0B \uFF0F R3 \uFF0F L3","\u5207\u63DB\u8996\u89D2\u3001\u5168\u666F\u3001\u91CD\u7F6E"],["View \uFF0F Start","\u6230\u8853\u5716\u3001\u66AB\u505C"],["\u9078\u55AE","\u5341\u5B57\u9375\u9078\u64C7\uFF0CA \u78BA\u5B9A\uFF0CB \u8FD4\u56DE"]].map(([e,t])=>"<div><b>"+e+"</b><span>"+t+"</span></div>").join("")+'</div><p>\u6309\u9375\u540D\u7A31\u4EE5\u6A19\u6E96\u914D\u7F6E\u70BA\u6E96\u3002\u6F14\u6B66\u5834\u7528\u65B9\u5411\u9375\u5207\u63DB\u62DB\u5F0F\u8207\u89D2\u8272\u3002View \u5207\u63DB\u6F14\u6B66\u5834\u8207\u7ACB\u7E6A\u5C0D\u7167\u3002</p><button data-action="keys">\u9375\u76E4\u914D\u7F6E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button>'}function fm(i,e){let t=Math.hypot(i,e);if(!Number.isFinite(t)||t<.19)return[0,0];let n=Math.min(1,(t-.19)/.73)/t;return[i*n,e*n]}function vm(i){let e=[],t=!1,n=!1,s=null,r=null,o=!1;function a(){s?.classList.remove("padFocus"),s=null,r=null}function l(f,d){a(),f&&(s=f,r=d,f.classList.add("padFocus"),f.focus({preventScroll:!0}),f.scrollIntoView({block:"nearest",inline:"nearest"}))}function c({panel:f,mode:d,cancel:p},x){if(d==="atelier"){let _={0:"breath",1:"leave",2:"faceMood",3:"spin",4:"split",5:"match",6:"lens0",7:"lens2",8:"moves",9:"leave",10:"match",11:"wipe",12:"lens0",13:"lens2"};for(let w of x)if(w===14||w===15){let S=Array.from(f.querySelectorAll(".framing button")),y=S.findIndex(b=>b.getAttribute("aria-pressed")==="true");S[(y+(w===14?-1:1)+S.length)%S.length].click()}else if(_[w]&&(f.querySelector("#"+_[w]).click(),[1,8,9].includes(w)))break;return}if(d==="dojo"){if(f.querySelector(".photoPanel")){x.includes(0)&&f.querySelector("#saveShot").click(),(x.includes(1)||x.includes(9))&&p();return}let _={0:"playback",1:"back",2:"pole",3:"series",4:"slow",5:"training",6:"portrait",7:"fullShot",10:"clean",8:"toSitting",9:"back",14:"prev",15:"next"};for(let w of x)if(w===12||w===13){let S=f.querySelector("#subject");S.selectedIndex=(S.selectedIndex+(w===12?-1:1)+S.options.length)%S.options.length,S.dispatchEvent(new Event("change"))}else if(_[w]){let S=f.querySelector("#"+_[w]);S&&!S.hidden&&S.click()}return}if(x.includes(1)||x.includes(9)||d==="chart"&&x.includes(8)){p();return}let g=f.firstElementChild,v=Array.from(f.querySelectorAll("button:not(:disabled),select,input[type=range]")).filter(_=>_.getClientRects().length);if(v.length){(r!==g||!v.includes(s))&&l(v.find(_=>_.classList.contains("primary"))||v[0],g);for(let _ of x){if(_===0){s?.tagName==="BUTTON"&&s.click();return}if(![12,13,14,15].includes(_))continue;let w=_===12||_===14?-1:1;_>=14&&s.tagName!=="BUTTON"?(s.tagName==="SELECT"?s.selectedIndex=(s.selectedIndex+w+s.options.length)%s.options.length:s.value=+s.value+.05*w,s.dispatchEvent(new Event("input",{bubbles:!0}))):l(v[(v.indexOf(s)+w+v.length)%v.length],g)}}}function h(f,d){let p={x:0,z:0,held:!1},x;try{x=Array.from(i()||[]).find(m=>m&&m.connected!==!1&&m.mapping==="standard")}catch{return p}if(!x)return t&&(e[5]&&f.release(),n&&f.mode==="play"&&f.pause(),u(!1)),e=[],t=!1,p;t=!0;let g=qu.map((m,M)=>!!x.buttons[M]?.pressed||x.buttons[M]?.value>.56),v=g.flatMap((m,M)=>m&&!e[M]?[M]:[]),_=e[5];e=g,f.mode!=="play"&&g[2]&&(o=!0),g[2]||(o=!1),_&&!g[5]&&f.mode==="play"&&f.release();let[w,S]=fm(x.axes[0],x.axes[1]),[y,b]=fm(x.axes[2],x.axes[3]);if((v.length||(f.mode==="play"||f.mode==="atelier")&&(w||S||y||b))&&u(!0),!n)return p;if(f.mode!=="play")return f.mode==="atelier"&&(w||S||y||b)&&f.portrait(y,b,w,S,d),c(f,v),p;if(a(),v.includes(9))return f.pause(),p;if(f.bench)return p;if(v.includes(8)&&f.story)return f.action("Tab"),p;for(let m of v)m!==8&&m!==9&&f.action(qu[m]);return(y||b)&&f.look(y*d*2.61,b*d*.65),{x:w,z:S,held:g[2]&&!o}}function u(f){f||a(),n=f}return{read:h,setActive:u,get active(){return n}}}var ym=[["\u96F7\u9706\u63DB\u6B66","\u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u63DB\u6B66\u8FFD\u64CA\u547D\u4E2D 5 \u6B21",5],["\u8D64\u6A4B\u5D29\u58C1","\u5F15\u5C0E\u7384\u5CB3\u649E\u65B7\u4E00\u6839\u91D1\u8272\u6A4B\u67F1",1],["\u70FD\u706B\u7121\u8072","\u5165\u57CE\u524D\u7184\u6EC5\u5DE6\u53F3\u5169\u5EA7\u70FD\u706B",2],["\u96D9\u8DEF\u5947\u8972","\u622A\u65B7\u6771\u8DEF\u7BAD\u96E8\uFF0C\u8B77\u9001\u897F\u8DEF\u88DC\u7D66\u5175",2],["\u6BEB\u91D0\u4E4B\u9593","\u5B8C\u6210 3 \u6B21\u5B8C\u7F8E\u9583\u907F",3],["\u7834\u9663\u5148\u92D2","\u4EE5\u84C4\u529B\u7834\u52E2\u547D\u4E2D 5 \u6B21",5]],wa=()=>({cuts:0,links:0,heavy:0,breaks:0,manual:0,assist:0,incoming:0,injuries:0,rests:0});function Hs(i){if(i.kind!==1||!i.siege)return null;let e=i.siege,t=e.order;if(!Number.isInteger(t)||!ym[t])return null;let[n,s,r]=ym[t],o=i.ledger,a=Math.min(r,[o.links,e.wrecked.filter(Boolean).length,e.flames.filter(h=>!h).length,+e.east+ +e.west,i.perfectCount,o.heavy][t]),l=a>=r,c=!l&&(i.modal==="win"||t===1&&e.bridgeWin||t===2&&e.region===5||t===3&&(e.failed||e.region>2));return{title:n,description:s,current:a,target:r,complete:l,missed:c,bonus:l?2:0}}function xr(i,e=!1){let t=Hs(i);if(!t)return"";let{title:n,current:s,target:r,complete:o,missed:a,description:l}=t,c=o?"\u9054\u6210":a?"\u672A\u9054\u6210":s+" \uFF0F "+r;return"\u8ECD\u4EE4\u3000"+n+"\u3000\u30FB\u3000"+c+(e?"\u3000\u3000"+l+"\u3000\uFF08\u901A\u95DC +2 \u935B\u7389\uFF09":"")}function ro(i){return!i.story||i.modal!=="win"?0:i.kind===0?1:3+i.relics.length+(Hs(i)?.bonus??0)}function _m(i){if(i.kind!==1||i.siege.notified||i.modal)return;let e=Hs(i);!e||!e.complete||(i.siege.notified=!0,i.sound("pickup",null,1.02,1.04),i.transmit("order",{title:e.title}))}function bm(i){let e=i.ledger,t=i.siege;return e.injuries&&i.wound?.key==="counter"?"\u7DBE\u4E43\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u7B49\u5979\u9732\u51FA\u7834\u7DBB\u5F8C\u518D\u63A5\u7A7F\u96F2\u3002":i.wound?.key==="charge"?"\u8B93\u91D1\u8272\u6A4B\u67F1\u5728\u8EAB\u5F8C\uFF0C\u7384\u5CB3\u649E\u4F86\u6642\u6309\u5074\u65B9\u5411\u52A0\u7A7A\u767D\u9375\u3002":i.kind===1&&t.region>=3&&!t.east?"\u4E0B\u6B21\u5148\u62FF\u4E0B\u6771\u5074\u7BAD\u6A13\uFF0C\u8D64\u6A4B\u6C7A\u9B25\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":i.kind===1&&t.region>=3&&!t.west?"\u4E0B\u6B21\u9032\u897F\u5074\u7CE7\u9053\uFF0C\u8B77\u9001\u88DC\u7D66\u5175\u5230\u6A4B\u982D\u53EF\u4EE5\u591A\u9078\u4E00\u4EF6\u5BF6\u7269\u3002":i.kind===1&&t.region===5&&t.flames.some(Boolean)?"\u5148\u53BB\u5EAD\u9662\u7184\u6EC5\u5169\u8655\u70FD\u706B\uFF0C\u7DBE\u4E43\u5C31\u7121\u6CD5\u53EC\u63F4\u3002":e.links<3?"\u8A66\u8A66\u7A7F\u96F2\u547D\u4E2D\u5F8C\u6309 Q\u3002\u8599\u5200\u6703\u5C07\u6575\u4EBA\u62C9\u56DE\u8EAB\u908A\uFF0C\u518D\u6309 J \u6A6B\u6383\u3002":e.heavy===0?"\u6309\u4F4F H \u81F3\u51FA\u73FE\u91D1\u5149\u518D\u653E\u958B\uFF0C\u4E00\u64CA\u5C31\u80FD\u6253\u7834\u8DB3\u8F15\u7684\u5927\u76FE\u3002":i.perfectCount?i.kind===1&&i.modal==="win"&&i.manual!==2?"\u4E0B\u6B21\u5E36\u6727\u6708\u5200\u8B5C\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u8FFD\u52A0\u6708\u5F27\u3002":"\u642D\u914D\u5929\u96F7\u8207\u75BE\u98A8\uFF0C\u7A7F\u96F2\u547D\u4E2D\u5F8C\u63A5 J \u5F15\u7206\u96F7\u5370\u3002":"\u7D05\u5149\u5373\u5C07\u586B\u6EFF\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u5C45\u5408\u3002"}var Ku=["\u592A\u5200","\u8599\u5200"],sc=["\u57CE\u5916\u6AFB\u9053","\u6AFB\u9053\u8ECD\u71DF","\u6771\u897F\u5C94\u8DEF","\u8D64\u6A4B","\u57CE\u5167\u5EAD\u9662","\u5929\u5B88\u524D"],Yt=[["\u5200\u8DB3\u8F15",72,3.45,2.5,8,"\u7D05\u7B20\u77ED\u5200\uFF0C\u63EE\u5200\u524D\u80FD\u6436\u5148\u6253\u65B7\u3002"],["\u9577\u69CD\u5175",108,2.86,4.4,13,"\u85CD\u65D7\u9577\u69CD\uFF0C\u62AC\u69CD\u5F8C\u9396\u5B9A\u76F4\u7DDA\uFF0C\u5F80\u5DE6\u53F3\u9583\u3002"],["\u5F13\u5175",54,2.64,18,10,"\u7DA0\u8863\u9577\u5F13\uFF0C\u7559\u610F\u8173\u908A\u843D\u9EDE\uFF0C\u8FD1\u8EAB\u6253\u65B7\u62C9\u5F13\u3002"],["\u76FE\u5175",144,2.18,3.2,15,"\u6B63\u9762\u64CB\u5200\uFF0C\u7E5E\u80CC\u3001\u84C4\u529B\u7834\u52E2\u6216\u7528\u96F7\u64CA\u7A7F\u76FE\u3002"],["\u5FCD\u5175",72,4.15,5.8,11,"\u7D2B\u5DFE\u96D9\u5203\uFF0C\u6703\u7E5E\u80CC\u7A81\u8972\u3002\u7159\u6563\u6642\u9583\u8EAB\u53CD\u64CA\u3002"],["\u8ECD\u65D7\u624B",126,2.62,12,7,"\u6731\u65D7\u9F13\u821E\u5468\u570D\u540C\u4F34\u3002\u5439\u865F\u6642\u51FA\u5200\u53EF\u6253\u65B7\u589E\u63F4\u3002"],["\u9435\u58C1\u30FB\u7384\u5CB3",14300,3.3,6.2,22,"\u8A98\u5C0E\u76FE\u649E\u885D\u5411\u5169\u5074\u91D1\u8272\u6A4B\u67F1\uFF0C\u6216\u4EE5\u84C4\u529B\u7834\u52E2\u3002"],["\u6727\u6708\u30FB\u7DBE\u4E43",29400,4.48,7.2,24,"\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u6708\u8F2A\u65AC\u7559\u6709\u7F3A\u53E3\u3002\u8EB2\u904E\u9023\u64CA\u5F8C\u8FFD\u64CA\u3002"]],ti=[["J","\u9023\u65AC",.29,4.1,1.61,36,3],["K","\u98DB\u71D5",2.5,5.6,1.78,66,6],["L","\u7A7F\u96F2",3,4.4,1.74,82,11],["U","\u82B1\u5D50",4.8,7.6,Math.PI,95,13],["I","\u843D\u96F7",6,9,Math.PI,133,6],["O","\u5343\u672C\u6AFB",13,13,Math.PI,260,20],["Space","\u9583\u8EAB",1.1,0,0,0,0],["H","\u7834\u52E2",1.55,5,1.37,104,7]],Jt=[["\u2725","\u6708\u8F2A","\u98DB\u5203\u74B0\u8EAB\uFF0C\u8FFD\u64CA\u6D6E\u7A7A\u76EE\u6A19\u3002\u6BCF\u5169\u7D1A\u589E\u52A0\u98DB\u5203\u3002","\u65E5\u6708\u96D9\u8F2A","\u98DB\u5203\u6578\u91CF\u52A0\u500D"],["\u03DF","\u5929\u96F7","\u96FB\u64CA\u9644\u8FD1\u6575\u8ECD\uFF0C\u512A\u5148\u8FFD\u64CA\u7A7F\u96F2\u7559\u4E0B\u7684\u96F7\u5370\u3002","\u842C\u921E\u96F7","\u8FFD\u52A0\u4E09\u500B\u76EE\u6A19"],["\u273F","\u82B1\u706B","\u5F15\u7206\u6575\u7FA4\uFF0C\u84C4\u529B\u64CA\u4E2D\u6642\u9644\u8457\u706B\u7A2E\uFF0C\u7B2C\u4E94\u5200\u5F15\u7206\u3002","\u696D\u706B\u7D05\u84EE","\u7206\u70B8\u534A\u5F91\u52A0\u500D"],["\u2744","\u971C\u74B0","\u9031\u671F\u6027\u51B0\u5C01\u3002\u5B8C\u7F8E\u9583\u907F\u63A5\u5C45\u5408\u8FFD\u52A0\u51CD\u7D50\u3002","\u51B0\u5C01\u5343\u91CC","\u51CD\u7D50\u4E26\u91CD\u5275\u6575\u7FA4"],["\u2694","\u78E8\u5203","\u5168\u62DB\u5F0F\u8207\u81EA\u52D5\u6B66\u5668\u7684\u50B7\u5BB3\u589E\u52A0 25%\u3002"],["\u2727","\u75BE\u98A8","\u7E2E\u77ED\u62DB\u5F0F\u8207\u6B66\u5668\u51B7\u537B\u3001\u52A0\u5FEB\u9023\u65AC\u3002\u6EA2\u51FA\u653B\u901F\u8F49\u70BA\u50B7\u5BB3\u3002"],["\u25C8","\u528D\u6C23","\u624B\u52D5\u653B\u64CA\u7BC4\u570D\u64F4\u5927 12%\u3002\u8D85\u904E\u4E0A\u9650\u8F49\u70BA\u984D\u5916\u50B7\u5BB3\u3002"],["\u2665","\u8D64\u971E","\u56DE\u5FA9 45 \u9EDE\u751F\u547D\uFF0C\u4E0A\u9650\u589E\u52A0 20\uFF0C\u6BCF 10 \u64CA\u7834\u56DE\u8840\u3002"]],ni=[["\u5D29\u5C71\u9354","\u7834\u7532","\u7B2C\u4E94\u5200\u8FFD\u52A0\u4E09\u500D\u67B6\u52E2\u50B7\u5BB3\uFF0C\u76F4\u63A5\u64CA\u788E\u5C0F\u5175\u7684\u76FE\u3002","\u9354"],["\u96F7\u7D0B\u7D50","\u96F7\u5370","\u7A7F\u96F2\u7559\u4E0B\u5C0E\u96F7\u8ECC\u8DE1\uFF0C\u4E09\u79D2\u5167\u518D\u96FB\u64CA\u6CBF\u9014\u6575\u4EBA\u3002","\u96F7"],["\u8840\u6AFB\u77F3","\u5438\u8840","\u6BCF 6 \u64CA\u7834\u56DE\u5FA9 6 \u9EDE\u751F\u547D\uFF0C\u7834\u52E2\u6642\u56DE\u5FA9 12 \u9EDE\u3002","\u8840"],["\u5E7B\u5F71\u7FBD","\u6B98\u5F71","\u5B8C\u7F8E\u9583\u907F\u7559\u4E0B\u5F71\u5203\uFF0C\u77ED\u66AB\u5EF6\u9072\u5F8C\u5411\u56DB\u5468\u53CD\u64CA\u3002","\u5E7B"],["\u9B3C\u795E\u9762","\u80CC\u6C34","\u751F\u547D\u8D8A\u4F4E\uFF0C\u589E\u50B7\u8D8A\u9AD8\uFF0C\u6700\u591A\u63D0\u5347 75%\u3002","\u9B3C"],["\u6727\u6708\u93E1","\u53CD\u5C04","\u6D3E\u751F\u5C45\u5408\u5F48\u958B\u9644\u8FD1\u7BAD\u77E2\uFF0C\u547D\u4E2D\u53CD\u5C04\u5F8C\u56DE\u5FA9\u5967\u7FA9\u3002","\u93E1"]],Zu=[["\u6AFB\u6D41","\u8D77\u59CB\u651C\u5E36\u6708\u8F2A\uFF0C\u9069\u5408\u98DB\u71D5\u6D6E\u7A7A\u9023\u64CA\u3002"],["\u96F7\u5207","\u8D77\u59CB\u651C\u5E36\u5929\u96F7\uFF0C\u7A7F\u96F2\u5F8C\u8FFD\u64CA\u5E36\u5370\u8A18\u7684\u6575\u4EBA\u3002"],["\u6727\u6708\u5200\u8B5C","\u5C45\u5408\u8FFD\u52A0\u7B2C\u4E8C\u9053\u6708\u5F27\uFF0C\u8D77\u59CB\u651C\u5E36\u971C\u74B0\u3002"]],Ta=["\u521D\u9663","\u6B66\u8005","\u4FEE\u7F85"],vr=[["\u70FD\u7159\u56DB\u8D77","\u5F13\u5175\u9F4A\u5C04\u8F03\u591A\uFF0C\u653B\u4E0B\u6771\u8DEF\u6642\u5967\u7FA9\u7ACB\u523B\u5C31\u7DD2\u3002"],["\u591C\u8972\u7CE7\u9053","\u897F\u8DEF\u6709\u5FCD\u5175\u57CB\u4F0F\uFF0C\u6551\u63F4\u6210\u529F\u63D0\u9AD8\u751F\u547D\u4E0A\u9650\u3002"],["\u9435\u7532\u5148\u92D2","\u6A4B\u982D\u589E\u6D3E\u76FE\u5175\u3002\u64CA\u7834\u5B88\u5C07\u6642\u56DE\u6EFF\u751F\u547D\u3002"]],yr=["\u6AFB\u9053\u596A\u65D7","\u971E\u57CE\u591C\u8972","\u7121\u76E1\u4E4B\u9663","\u5168\u666F\u81EA\u52D5\u6E2C\u8A66","\u5BE6\u6230\u6F14\u7DF4"],We={camp:[0,-50],watch:[13,-29],east:[23,-87],west:[-23,-87],bridge:[0,-130],first:[-18,-169],second:[18,-176],keep:[0,-220]},cs=[[-10,-124],[10,-124],[-10,-136],[10,-136]];var _r=[["\u6728\u6A01","\u81EA\u7531\u7DF4\u7FD2\u5200\u6CD5\uFF0C\u5C0D\u624B\u4E0D\u6703\u9084\u64CA\u3002",0],["\u69CD\u9663","\u5074\u9583\u7A81\u523A\uFF0C\u7DF4\u7FD2\u5B8C\u7F8E\u9583\u907F\u3002",1],["\u7834\u76FE","H \u84C4\u529B\u7834\u76FE\uFF0C\u6216\u8A66\u8457\u6253\u80CC\u5F8C\u3002",3],["\u7384\u5CB3","\u55AE\u6311\u8D64\u6A4B\u7684\u5DE8\u76FE\u5B88\u5C07\u3002",6],["\u7DBE\u4E43","\u7DF4\u7FD2\u8EB2\u907F\u53CD\u67B6\u8207\u6708\u8F2A\u65AC\u3002",7],["\u9023\u651C\u4FEE\u7DF4","\u516D\u5802\u5BE6\u4F5C\uFF0C\u5F9E\u4E94\u9023\u65AC\u7DF4\u5230\u9583\u8EAB\u5C45\u5408\u3002",0]],oo={cut:["\u76F4\u5288","Cut",.62,.54,2.84,1.02,1],back:["\u8FD4\u5200","Backhand",.82,.64,3.08,1.73,1.3],thrust:["\u76F4\u523A","Thrust",.78,.69,5.3,.33,1],sweep:["\u6383\u69CD","Backhand",1.03,.77,4.6,1.63,.88],arrow:["\u9EDE\u5C04","Loose",.86,.83,1.47,0,1],rain:["\u9F4A\u5C04","Volley",1.18,1.27,2.9,0,1.25],bash:["\u76FE\u64CA","Bash",.83,.68,3.72,1.06,1],knife:["\u80CC\u523A","Twin",.69,.8,6.57,.44,1.22],cross:["\u96D9\u5203","Crescent",.68,.69,3.1,1.63,1],horn:["\u865F\u4EE4","Raise",1.36,.72,10,Math.PI,0],charge:["\u9435\u5C71\u9760","Charge",1.11,1.61,14,.21,1.19],quake:["\u5730\u88C2\u9707","Quake",1.33,1.36,7.95,Math.PI,1.35],series:["\u9023\u74B0\u69CD","Thrust",.98,1.44,7.8,.68,.91],guard:["\u9435\u58C1\u9663","Raise",1.79,.91,12,Math.PI,0],counter:["\u53CD\u67B6","Guard",1.55,.84,5.48,Math.PI,1.32],iaido:["\u6708\u5F71\u5C45\u5408","Iaido",.78,1.05,14,.14,1.12],fan:["\u6247\u5F62\u528D\u6C23","Crescent",1.09,.95,11.6,.94,1],spin:["\u6708\u8F2A\u65AC","Spin",1.38,1.39,12,2.44,1.43],twins:["\u6B98\u5F71\u4EA4\u53C9\u65AC","Rend",1.36,1.19,13,.18,1.17],storm:["\u6727\u6708\u5343\u5203","Spin",1.86,1.82,16,Math.PI,1.28]},Mm=[["charge","series","quake","guard","series","charge","quake"],["iaido","fan","counter","iaido","fan","series"],["twins","spin","iaido","storm","counter","twins","fan","spin"]];var{sin:xv,cos:Sm,min:Ju,max:Aa,hypot:Ea,abs:ii,sign:wm}=Math,Ra=[-12,-38,-62,-109,-151,-199],vv=[-62,-109,-151,-199],yv=[We.east,We.west,We.watch].map(([i,e])=>[i+4*wm(i),e-2.7]),rc=i=>i<-110&&i>-150?11.35:i<=-201?21.45:i<=-150?27.5:i<=-65?31.45:20.5,jt=(i,e)=>Ea(i.x-e[0],i.z-e[1]);function br(i,e,t,n){if(ii(i.z-t)>=n||ii(i.x-e)>=n)return;let s=i.x-e,r=i.z-t,o=Ea(s,r);o<n&&(i.x=e+(o>1e-4?n*s/o:0),i.z=t+(o>1e-4?n*r/o:n))}function ju(i,e,t,n,s){let r=i.x-e,o=i.z-t;ii(r)>=n||ii(o)>=s||(n-ii(r)<s-ii(o)?i.x=e+(r<0?-n:n):i.z=t+(o<0?-s:s))}function hs(i,e){if(!i.story){let s=Ea(e.x,e.z),r=i.practice?16:e===i?30.9:32.7;s>r&&(e.x*=r/s,e.z*=r/s);return}let t=i.siege;e.z=Aa(t.front,Ju(t.rear,e.z)),ii(e.x)>11.35&&e.z<-110&&e.z>-150&&ii(e.x)>12.1&&(e.z=e.z>-130?-107.54:-152.46);for(let s of Ra){let r=e.z-s;if(!(ii(r)>4.1))for(let o of[-1,1]){let a=s===-199?1.94:1.28;br(e,o*a*4.7,s,.48*a+.405),s<-60&&(ju(e,19.8*o,s,12.25,1.45),ju(e,15.88*o,s,4.31,3.51))}}for(let[s,r]of yv)ju(e,s,r,2.52,2.6);if(e.z<-118&&e.z>-142&&e.kind!==6)for(let s=0;s<4;s++)t.wrecked?.[s]||br(e,...cs[s],1.19);if(e.z<-163&&e.z>-180)for(let[s,r]of[We.first,We.second])br(e,s+2.82,r,.89);if((t.phase==="camp"||t.phase==="defend")&&br(e,5.36,-50,.53),e.z<-212)for(let s of[-1,1])br(e,13.3*s,-217,1.04),br(e,12.8*s,-231,1.04);for(let s of t.targets||[])s.hp>0&&br(e,s.x,s.z,s.type==="gate"?1.31:.76);t.wall&&e===i&&(e.z=Aa(-194.83,e.z)),e.z=Aa(t.front,Ju(t.rear,e.z));let n=rc(e.z);e.x=Ju(n,Aa(-n,e.x))}function ao(i,e){if(!e)return null;let[t,n]=e;for(let s of vv){if((i.z-s)*(n-s)>=0)continue;let r=(s-i.z)/(n-i.z),o=i.x+(t-i.x)*r;if(ii(o)>4.5||ii(i.z-s)<4.6&&ii(i.x)>5.1)return[0,s+wm(n-i.z)*2.2]}return e}function lo(i,e,t,n,s,r){i.targets.push({type:e,x:t,z:n,hp:s,maxHp:s,label:r,flash:0})}function oc(i,e){let t=null,n=e;for(let s of i.siege?.targets||[]){if(s.hp<=0)continue;let r=Ea(s.x-i.x,s.z-i.z);r<n&&(t=s,n=r)}return t}function Tm(i,e,t,n,s,r){let o=0;for(let a of i.siege?.targets||[]){if(a.hp<=0)continue;let l=a.x-i.x,c=a.z-i.z,h=Ea(l,c);if(h>t+.48||l*xv(e)+c*Sm(e)<Sm(n)*h-.34)continue;let u=Math.round((s+r*.17)*i.damageFactor*(r>=90?1.52:1));a.hp=Aa(0,a.hp-u),a.flash=.175,o++,i.transmit("burst",{x:a.x,z:a.z,color:a.hp?15238746:16764280,count:a.hp?4:20}),i.transmit("damage",{x:a.x,z:a.z,amount:u,color:16761444}),a.hp||(i.sound(a.type==="drum"?"drum":a.type==="engine"?"timber":"bolt",a),i.shake(.164),i.rewardFx(a.x,a.z),i.note(a.label+"\u3000\u30FB\u3000\u6467\u6BC0",1.07))}return o}var Am="sakura-chronicle-1",Em=2,Rm={fx:.86,ambient:.44,music:.54,quality:1,muted:!1,flash:1,cinema:1,shake:.77,hints:!0,aids:!0,overShoulder:!0,nearCamera:!1,leftShoulder:!1},_v=(i,e,t)=>Math.min(t,Math.max(e,i)),nn=(i,e=1e9)=>Number.isInteger(i)&&i>=0&&i<=e,Mr=(i,e,t)=>Array.isArray(i)&&i.length===e&&i.every(t),ac=i=>typeof i=="string"&&i.length<100&&!/[<>]/.test(i),lc=(i,e)=>e.every(t=>Number.isFinite(i?.[t]));function bv(i,e){if(!i||i.kind!==1||i.story!==!0||!nn(i.level)||i.level<1||!nn(i.hp)||!i.hp||!Array.isArray(i.enemies)||i.enemies.length>300||!ac(i.checkpointName)||!lc(i,["x","z","t","seed","xp","extraLife","face","kills"])||!Mr(i.up,8,s=>nn(s))||!Mr(i.auto,4,Number.isFinite)||!Mr(i.cooldowns,8,Number.isFinite)||!nn(i.manual,2)||!nn(i.difficulty,2)||!nn(i.weapon,1)||!["","duel"].includes(i.modal)||!Array.isArray(i.relics)||i.relics.some(s=>!nn(s,5))||i.relics.length>2||!["after","ground","fallen","projectiles"].every(s=>Array.isArray(i[s])&&i[s].length<1024))return null;let t=structuredClone(i),n=t.siege;if(!["fork","bridge","gengaku","toYard","yard","ayano"].includes(n?.phase)||!lc(n,["front","rear","arrows","start","wave"])||!nn(n.region,5)||!nn(n.challenge,2)||!Mr(n.flames,2,s=>typeof s=="boolean")||!Mr(n.seals,2,Number.isFinite)||!Array.isArray(n.drops)||n.order!==void 0&&!nn(n.order,5)||t.ledger&&!Object.keys(wa()).every(s=>nn(t.ledger[s],Number.MAX_SAFE_INTEGER))||t.modal==="duel"&&!t.enemies.some(s=>s?.kind>=6&&s.hp>0))return null;t.wound&&!ac(t.wound.name)&&(t.wound=null);for(let s of t.enemies){if(!s||!nn(s.kind,7)||!lc(s,["id","hp","maxHp","x","z","y","angle","speed","walk","delay","vx","vy","vz"])||s.action&&(!Object.hasOwn(oo,s.action.key)||!ac(s.action.name)))return null;e&&(s.exposed=0,s.relocate=0,s.drift=0,s.automatic=0)}if(e&&(Object.assign(n,{targets:[],escort:[-23,-87],escortTime:0,escortStep:0,retaking:!1,patrol:0,held:1,wall:!1,wrecked:[!1,!1,!1,!1]}),n.phase==="fork"&&!n.east))for(let[s,r]of[[18,-81],[21,-95]])lo(n,"engine",s,r,804,"\u7BAD\u8ECA");return!Mr(n.wrecked,4,s=>typeof s=="boolean")||!Mr(n.escort,2,Number.isFinite)||!Array.isArray(n.targets)||n.targets.length>2||n.targets.some(s=>!lc(s,["x","z","hp","maxHp"])||!["drum","gate","engine"].includes(s.type)||!ac(s.label))?null:t}function cc(i){let e={};try{e=JSON.parse(i||"{}")||{}}catch{}let t={version:Em,course:0,wins:0,short:0,best:0,ore:0,found:[],medals:[],manual:0,difficulty:1,settings:{...Rm},keys:ic(e.keys),checkpoint:null,forge:0};for(let n of["wins","short","best","ore"])nn(e[n])&&(t[n]=e[n]);nn(e.course,2)&&(t.course=e.course),nn(e.difficulty,2)&&(t.difficulty=e.difficulty),nn(e.manual,2)&&(e.manual!==2||t.wins)&&(t.manual=e.manual),nn(e.forge,6)&&(t.forge=e.forge);for(let[n,s]of Object.entries(Rm)){let r=e.settings?.[n];typeof r==typeof s&&(t.settings[n]=typeof s=="number"?_v(r,n==="quality"?.55:0,1):r)}for(let n of["found","medals"])Array.isArray(e[n])&&(t[n]=[...new Set(e[n].filter(s=>nn(s,n==="found"?5:2)))]);return(e.version===1||e.version===Em)&&(t.checkpoint=bv(e.checkpoint,e.version===1)),t}var hc=class{constructor(e){this.storage=e;try{this.data=cc(e.getItem(Am));let t=Number(e.getItem("sakuraBest"));nn(t)&&(this.data.best=Math.max(this.data.best,t)),this.available=!0}catch{this.data=cc(),this.available=!1}}save(){try{this.storage.setItem(Am,JSON.stringify(this.data)),this.available=!0}catch{this.available=!1}}checkpoint(e){e.checkpointDue=!1,this.data.checkpoint=e.snapshot(),this.save()}result(e){if(e.settled)return;e.settled=!0;let t=this.data;e.course&&e.modal==="win"&&(t.course=Math.max(t.course,e.course.expert?2:1)),e.kind===2&&(t.best=Math.max(t.best,e.kills)),e.story&&e.modal==="win"&&(e.kind===0?(t.short++,t.ore+=1):(t.wins++,t.ore+=ro(e),t.checkpoint=null,e.t<540&&!t.medals.includes(0)&&t.medals.push(0),e.perfectCount>=3&&!t.medals.includes(1)&&t.medals.push(1),!e.siege.flames.some(Boolean)&&!t.medals.includes(2)&&t.medals.push(2))),this.save()}};var Cm="sakura-kasumi/progress",Qu=4*1024*1024;function Mv(i){return JSON.stringify({kind:Cm,format:1,data:i})}var Sv=/^[a-zA-Z][a-zA-Z0-9]*$/;function $u(i,e=0){return e>15?!1:i===null||typeof i=="boolean"?!0:typeof i=="number"?Number.isFinite(i)&&Math.abs(i)<=Number.MAX_SAFE_INTEGER:typeof i=="string"?i.length<200&&!/[<>&]/.test(i):Array.isArray(i)?i.length<=2048&&i.every(t=>$u(t,e+1)):Object.keys(i).every(t=>Sv.test(t)&&!Object.hasOwn(Object.prototype,t)&&!["prototype","constructor"].includes(t)&&$u(i[t],e+1))}var wv=new Set("kind story bench practice trial manual difficulty seed enemies projectiles ground after fallen nextId x z face t mx mz air walk hp extraLife hurt level xp kills combo best strikes last chain lastMove prior cooldowns up auto weapon shift charge queuedSwap relay perfect perfectCount inv evadeUntil target relics rankAt nextLevel offer notice message caption move buffer attackGap bowGap modal dead stop damage ledger checkpointDue checkpointName siege huntAt hunts claimHunt tutorial foot dodgeStart lastInput lastDamage lastConfirmed guardAt guardId wound blowAngle settled".split(" "));function Tv(i){return Object.keys(i).some(e=>!wv.has(e))||i.bench||i.practice||i.dead||i.settled||typeof i.message!="string"||typeof i.caption!="string"||typeof i.siege.route!="string"||!["xp","combo","best","strikes","nextId","last","prior","lastMove","target","shift","damage","walk","perfectCount","air","bowGap","attackGap","notice","inv","nextLevel"].every(e=>Number.isFinite(i[e]))||!["enemies","ground","after","projectiles","fallen"].every(e=>i[e].every(t=>t&&Number.isFinite(t.x)&&Number.isFinite(t.z)))||i.enemies.some(e=>e.action&&(!Number.isFinite(e.action.elapsed)||typeof e.action.clip!="string"))?!1:i.x>=-40&&i.x<=40&&i.z>=-250&&i.z<=20&&i.t>=0}function Im(i){if(typeof i!="string"||i.length>Qu)return null;try{let e=JSON.parse(i);if(e?.kind!==Cm||e.format!==1||![1,2].includes(e.data?.version)||!$u(e.data))return null;let t=e.data;if(!["ore","best","wins","short"].every(s=>Number.isSafeInteger(t[s])&&t[s]>=0&&t[s]<=1e9)||!Array.isArray(t.found)||!Array.isArray(t.medals)||!t.settings)return null;let n=cc(JSON.stringify(t));return t.checkpoint!=null&&(!n.checkpoint||!Tv(n.checkpoint))?null:n}catch{return null}}function Pm(i,e){let t=i.data.settings;Object.assign(t,e.settings),Object.assign(i.data,structuredClone(e),{settings:t}),i.save()}function ef(i){return'<div class="statusLine"><span>\u6230\u5F79\u901A\u95DC <b>'+i.wins+"</b></span><span>\u935B\u7389 <b>"+i.ore+"</b></span><span>\u5BF6\u7269 <b>"+i.found.length+" \uFF0F 6</b></span><span>\u6700\u9AD8\u64CA\u7834 <b>"+i.best+"</b></span></div><p>\u6700\u8FD1\u64DA\u9EDE\u3000"+(i.checkpoint?.checkpointName||"\u5C1A\u7121\u9032\u5EA6")+"</p>"}function Lm(i){let e=new Blob([Mv(i)],{type:"application/json"}),t=document.createElement("a"),n=URL.createObjectURL(e);t.href=n,t.download="Sakura-Kasumi-"+new Date().toISOString().slice(0,10)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(n),3e3)}var co=[["\u4E94\u9023\u65AC","\u653E\u958B\u65B9\u5411\u9375\uFF0C\u6309\u4F4F J \u76F4\u5230\u7B2C\u4E94\u5200\u547D\u4E2D\u3002","\u7B2C\u4E94\u5200\u6703\u6253\u98DB\u5468\u570D\u6575\u4EBA\u3002",0],["\u6D6E\u7A7A\u8FFD\u64CA","\u6309 K \u6311\u7A7A\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u589C\u6AFB\u3002","\u642D\u914D\u6708\u8F2A\uFF0C\u53EF\u8FFD\u52A0\u7A7A\u4E2D\u8FFD\u64CA\u3002",0],["\u96F7\u5370\u7A81\u64CA","\u6309 L \u7A7F\u96F2\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u56DE\u5929\u3002","\u5929\u96F7\u6703\u512A\u5148\u653B\u64CA\u88AB\u7A7F\u96F2\u6A19\u8A18\u7684\u76EE\u6A19\u3002",0],["\u63DB\u6B66\u8FFD\u64CA","J \u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u7B2C\u4E8C\u628A\u6B66\u5668\u547D\u4E2D\u3002","\u592A\u5200\u5207\u8599\u5200\u56DE\u62C9\uFF0C\u8599\u5200\u5207\u592A\u5200\u62D4\u65AC\u3002",0],["\u84C4\u529B\u7834\u76FE","\u6309\u4F4F H \u76F4\u5230\u91D1\u5149\u4EAE\u8D77\uFF0C\u518D\u653E\u958B\u547D\u4E2D\u76FE\u5175\u3002","\u6253\u7834\u67B6\u52E2\u5F8C\uFF0C\u6575\u4EBA\u77ED\u6642\u9593\u7121\u6CD5\u9632\u79A6\u3002",3],["\u9583\u8EAB\u5C45\u5408","\u9760\u8FD1\u69CD\u5175\uFF0C\u6309\u7A7A\u767D\u9375\u5F8C\u7ACB\u523B\u6309\u4F4F J \u53CD\u64CA\u3002","\u7D05\u5149\u5C07\u6EFF\u6642\u518D\u9583\u8EAB\uFF0C\u6311\u6230\u5B8C\u7F8E\u53CD\u64CA\u3002",1]];function Ca(i,e=0){i.course={index:e,next:0,expert:!1},i.x=0,i.z=.54,i.face=Math.PI,i.mx=i.mz=0,i.air=0,i.inv=.36,i.hurt=0,i.charge=0,i.shift=0,i.relay=0,i.perfect=0,i.evadeUntil=0,i.cooldowns.fill(0),i.move=i.buffer=null,i.queuedSwap=!1,i.chain=0,i.prior=-1,i.lastMove=-4,i.lastConfirmed=-8,i.lastDamage=0,i.enemies.length=0;let[t,,,n]=co[e],s=i.add(n,0,-3,"dojo");s.angle=0,s.delay=1.25,s.hp=s.maxHp=5e5,i.target=s.id,i.note("\u7B2C "+(e+1)+" \u8AB2\u3000\u30FB\u3000"+t,1.18)}function Nm(i,e,t){let n=i.course;!n||n.next||[t,e.follow===1,e.follow===2,e.relay,e.id===7&&e.charge>=.98,e.follow===6][n.index]&&(n.expert=n.index===5&&i.perfect>0,n.next=i.t+1.16,i.note(n.expert?"\u6975\u610F\u3000\u30FB\u3000\u5B8C\u7F8E\u5C45\u5408":co[n.index][0]+"\u3000\u30FB\u3000\u5B8C\u6210",1.05),i.rewardFx(i.x,i.z),i.sound("pickup",null,.83,1+.04*n.index))}function Dm(i){if(!i.course.next||i.t<i.course.next)return;let e=i.course.index+1;e===co.length?i.victory():Ca(i,e)}function Um(i){let e=i.course;if(!e)return null;let[t,n,s]=co[e.index],r=i.enemies[0],o=r&&Math.hypot(r.x-i.x,r.z-i.z)>4.2;return{title:"\u4FEE\u7DF4 "+(e.index+1)+" \uFF0F "+co.length+"\u3000"+t,sub:e.next?"\u2713 \u547D\u4E2D\u6210\u529F":o?"\u5148\u7528 WASD \u9760\u8FD1\u5C0D\u624B\u3002":n,tip:s,progress:(e.index+ +!!e.next)/co.length}}var tf=i=>Number(i.toFixed(2))+"%",Fm=i=>Math.round(i*100)/100;function us(i,e=!1){let t=e?3:4;return'<i class="iconArt '+(e?"treasureIcon":"skillIcon")+'" aria-hidden="true" style="--ix:'+i%t*100/(t-1)+"%;--iy:"+Math.floor(i/t)*100+'%"></i>'}function Om(i,e){return[i.weapon?"\u8599\u5200\u56DE\u62C9\u5F8C\u63A5\u7B2C\u4E94\u6BB5\u7834\u7532\u3002":"\u6309\u4F4F J \u9023\u65AC\uFF0C\u7B2C\u4E94\u5200\u76F4\u63A5\u7834\u76FE\u3002",i.up[1]?"\u5DF2\u914D\u5929\u96F7\u3000\xB7\u3000L \u6A19\u8A18\u5F8C\u63A5 J \u653E\u96FB\u3002":"L \u7A81\u9032\u7559\u4E0B\u96F7\u5340\uFF0C\u8FFD\u52A0\u5929\u96F7\u53EF\u8FFD\u64CA\u3002",i.up[7]?"\u8207\u8D64\u971E\u758A\u52A0\uFF0C\u9069\u5408\u5728\u6575\u7FA4\u4E2D\u56DE\u5FA9\u3002":"H \u84C4\u529B\u9707\u788E\u6575\u5C07\u67B6\u52E2\u53EF\u56DE\u5FA9\u751F\u547D\u3002",i.up[3]?"\u8207\u971C\u74B0\u642D\u914D\uFF0C\u9583\u907F\u5F8C\u63A5 J \u51B0\u5C01\u3002":"\u6575\u62DB\u5C07\u4E2D\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u6B98\u5F71\u81EA\u52D5\u9084\u64CA\u3002",i.hp<i.cap*.5?"\u7576\u524D\u9AD4\u529B\u4F4E\u65BC\u4E00\u534A\uFF0C\u7ACB\u5373\u589E\u50B7\u3002":"\u4F4E\u9AD4\u529B\u6642\u4EE5\u5967\u7FA9\u5343\u672C\u6AFB\u9006\u8F49\u6230\u5C40\u3002",i.siege?.east?"\u5C0D\u5F13\u5175\u6709\u6548\uFF0C\u9069\u5408\u57CE\u5167\u5EAD\u9662\u3002":"\u7BAD\u77E2\u843D\u4E0B\u524D\u6309\u7A7A\u767D\u9375\u518D\u63A5 J\u3002"][e]}function Av(i,e,t){let n=e%4,s=i.up[e]+t,o=i.up[n]+(e===n?t:0)>=2&&i.up[n+4]+(e===n+4?t:0)>=1;switch(e){case 0:return s?Math.min(16,(2+Math.floor(s/2))*(o?2:1))+" \u5203\u3000\xB7\u3000"+(14+10*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 1:return s?Math.min(20,2+s+(o?3:0))+" \u9AD4\u3000\xB7\u3000"+(45+30*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 2:return s?"\u534A\u5F91 "+Fm(Math.min(18,3+.55*s)*(o?2:1))+" m":"\u672A\u88DD\u5099";case 3:return s?"\u51B0\u5C01 "+Fm(Math.min(4.1,1+s*.25))+" \u79D2\u3000\xB7\u3000"+s*(o?65:15)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 4:return"\u50B7\u5BB3 +"+tf(25*s);case 5:return"\u51B7\u537B\u7E2E\u77ED "+tf((1-1/(1+.14*s))*100);case 6:return"\u7BC4\u570D +"+tf(Math.min(s,12)*12);case 7:return"\u751F\u547D\u4E0A\u9650 "+(i.cap+t*20)}}function km(i,e){let t=Av(i,e,1);return e===6&&i.up[6]>=12&&(t="\u6EA2\u51FA\u8F49\u70BA\u50B7\u5BB3 +9%"),e===2&&i.up[e]>=28&&(t="\u7206\u70B8\u5A01\u529B "+(75+25*i.up[e])),t}function Bm(i,e){let t=e%4,n=i.up[t]+ +(e===t),s=i.up[t+4]+ +(e===t+4),r=i.evolved(t),o=n>=2&&s>=1,a=r?"\u5DF2\u9032\u5316":o?"\u672C\u6B21\u9032\u5316":Jt[t][1]+" "+Math.min(2,n)+"/2\u3000\uFF0B\u3000"+Jt[t+4][1]+" "+Math.min(s,1)+"/1";return'<b class="'+(o?"soon":"")+'">'+a+"</b><br>\u2726 "+Jt[t][3]+" \u30FB "+Jt[t][4]}var nf=i=>Math.floor(i).toLocaleString("en-US");function zm(i,e){let t=i.ledger,n=Math.round(100*t.manual/Math.max(1,t.manual+t.assist)),s=[["\u4E94\u9023\u65AC\u6536\u5C3E",t.cuts],["\u63DB\u6B66\u8FFD\u64CA",t.links],["\u6EFF\u84C4\u529B\u547D\u4E2D",t.heavy],["\u64CA\u788E\u67B6\u52E2",t.breaks],["\u53D7\u64CA\u6B21\u6578",t.injuries],["\u627F\u53D7\u50B7\u5BB3",t.incoming]],r=i.up.map((c,h)=>{let u=h<4&&i.evolved(h);return c?'<span class="'+(u?"evolved":"")+'">'+us(h)+(u?Jt[h][3]:Jt[h][1])+"\u3000"+c+"</span>":""}).join("")+i.relics.map(c=>'<span class="evolved">'+us(c,!0)+ni[c][0]+"</span>").join(""),o=xr(i,!0),a=i.modal==="loss"?"\u6230\u6557":"\u52DD\u5229",l=ro(i);return"<small>"+yr[i.kind]+"\u3000\uFF0F\u3000"+Ta[i.difficulty]+(i.kind===1?"\u3000\uFF0F\u3000"+vr[i.siege.challenge][0]:"")+'</small><h2>\u6230\u9B25\u7D00\u9304</h2><div class="reportGrid"><div><h3>\u5200\u6CD5</h3><dl>'+s.map(([c,h])=>"<dt>"+c+"</dt><dd>"+nf(h)+"</dd>").join("")+'</dl><div class="damageBar"><i style="width:'+n+'%"></i></div><p>\u624B\u52D5\u5200\u6280\u3000'+nf(t.manual)+"<br>\u81EA\u52D5\u6B66\u5668\u8207\u8FFD\u64CA\u3000"+nf(t.assist)+"</p></div><div><h3>"+a+"\u6642\u7684\u914D\u88DD\u3000<span>Lv. "+i.level+'</span></h3><div class="loadout">'+(r||"\u5C1A\u672A\u5F37\u5316")+"</div>"+(i.wound?"<p>\u6700\u8FD1\u53D7\u64CA\u3000"+i.wound.name+"\u3000\u2212"+i.wound.amount+"</p>":"")+"<small>\u4E0B\u6B21\u51FA\u9663</small><p>"+bm(i)+"</p></div></div>"+(o?'<div class="commission">'+o+"</div>":"")+'<div class="reportActions">'+(l?"<em>\u935B\u7389\u5408\u8A08\u3000+"+l+"</em>":"")+e("closeReport","\u8FD4\u56DE\u7D50\u7B97\u3000Esc",!0)+"</div>"}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var D0=0,Vf=1,U0=2;var Gr=1,F0=2,Zo=3,$i=0,an=1,St=2,Hr=0,er=1,Fn=2,Wf=3,Xf=4,O0=5;var Vr=100,k0=101,B0=102,z0=103,G0=104,H0=200,V0=201,W0=202,X0=203,qf=204,Yf=205,q0=206,Y0=207,K0=208,Z0=209,J0=210,j0=211,$0=212,Q0=213,eg=214,qc=0,Yc=1,Kc=2,Io=3,Zc=4,Jc=5,jc=6,$c=7,Kf=0,tg=1,ng=2,Qi=0,Zf=1,Jf=2,jf=3,$f=4,Qf=5,ed=6,td=7,Df="attached",ig="detached",nd=300,Es=301,tr=302,xl=303,vl=304,Yi=1e3,ri=1001,Po=1002,Nt=1003,Jo=1004;var yl=1005;var rn=1006,vh=1007;var es=1008;var Bn=1009,id=1010,sd=1011,jo=1012,yh=1013,Zn=1014,gn=1015,Ri=1016,_h=1017,bh=1018,Wr=1020,rd=35902,od=35899,ad=1021,ld=1022,zn=1023,Ki=1026,ts=1027,Mh=1028,Sh=1029,nr=1030,wh=1031;var Th=1033,_l=33776,bl=33777,Ml=33778,Sl=33779,Ah=35840,Eh=35841,Rh=35842,Ch=35843,Ih=36196,Ph=37492,Lh=37496,Nh=37488,Dh=37489,wl=37490,Uh=37491,Fh=37808,Oh=37809,kh=37810,Bh=37811,zh=37812,Gh=37813,Hh=37814,Vh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,Kh=37820,Zh=37821,Jh=36492,jh=36494,$h=36495,Qh=36283,eu=36284,Tl=36285,tu=36286,nu=2200,sg=2201,rg=2202,Ir=2300,Pr=2301,Wc=2302,Uf=2303,Rr=2400,Cr=2401,Xa=2402,iu=2500,og=2501,cd=0,Al=1,$o=2,ag=3200;var El=0,lg=1,Rs="",Kt="srgb",Nn="srgb-linear",qa="linear",Et="srgb";var Xc=7680;var cg=519,hg=512,ug=513,fg=514,hd=515,dg=516,pg=517,ud=518,fd=519,dd=35044,Xr=35048;var pd="300 es",oi=2e3,Lo=2001;function Ev(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Rv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rv.Float16Array=Float16Array);function Cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mg(){let i=No("canvas");return i.style.display="block",i}var Gm={},Do=null;function Ya(...i){let e="THREE."+i.shift();Do?Do("log",e,...i):console.log(e,...i)}function gg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=gg(i);let e="THREE."+i.shift();if(Do)Do("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=gg(i);let e="THREE."+i.shift();if(Do)Do("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in Gm||(Gm[e]=!0,ze(...i))}function xg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vg={[qc]:qc,[Kc]:jc,[Zc]:Zc,[Io]:Jc,[Yc]:Yc,[jc]:Kc,[$c]:$c,[Jc]:Io},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hm=1234567,Va=Math.PI/180,Lr=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function md(i,e){return(i%e+e)%e}function Iv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pv(i,e,t){return i!==e?(t-i)/(e-i):0}function Wa(i,e,t){return(1-t)*i+t*e}function Lv(i,e,t,n){return Wa(i,e,1-Math.exp(-t*n))}function Nv(i,e=1){return e-Math.abs(md(i,e*2)-e)}function Dv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ov(i,e){return i+Math.random()*(e-i)}function kv(i){return i*(.5-Math.random())}function Bv(i){i!==void 0&&(Hm=i);let e=Hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zv(i){return i*Va}function Gv(i){return i*Lr}function Hv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zt={DEG2RAD:Va,RAD2DEG:Lr,generateUUID:ns,clamp:it,euclideanModulo:md,mapLinear:Iv,inverseLerp:Pv,lerp:Wa,damp:Lv,pingpong:Nv,smoothstep:Dv,smootherstep:Uv,randInt:Fv,randFloat:Ov,randFloatSpread:kv,seededRandom:Bv,degToRad:zv,radToDeg:Gv,isPowerOfTwo:Hv,ceilPowerOfTwo:Vv,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:Wv,normalize:xd,denormalize:gd},Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let v=1-a;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);v=Math.sin(v*_)/w,a=Math.sin(a*_)/w,l=l*v+f*a,c=c*v+d*a,h=h*v+p*a,u=u*v+x*a}else{l=l*v+f*a,c=c*v+d*a,h=h*v+p*a,u=u*v+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new O,Vm=new _t,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],v=s[6],_=s[1],w=s[4],S=s[7],y=s[2],b=s[5],m=s[8];return r[0]=o*x+a*_+l*y,r[3]=o*g+a*w+l*b,r[6]=o*v+a*S+l*m,r[1]=c*x+h*_+u*y,r[4]=c*g+h*w+u*b,r[7]=c*v+h*S+u*m,r[2]=f*x+d*_+p*y,r[5]=f*g+d*w+p*b,r[8]=f*v+d*S+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rf=new Je,Wm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xv(){let i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var rt=Xv();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ho,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ho===void 0&&(ho=No("canvas")),ho.width=e.width,ho.height=e.height;let s=ho.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ho}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qv=0,Uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(of(s[o].image)):r.push(of(s[o]))}else r=of(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function of(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Yv=0,af=new O,on=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=rn,o=es,a=zn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=ns(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=nd;on.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],v=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(d+1)/2,y=(v+1)/2,b=(h+f)/4,m=(u+x)/4,M=(p+g)/4;return w>S&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=m/n):S>y?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=m/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends eh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ka=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=f,v[3]=d,v[7]=p,v[11]=x,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/uo.setFromMatrixColumn(e,0).length(),r=1/uo.setFromMatrixColumn(e,1).length(),o=1/uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kv,e,Zv)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Vs.crossVectors(n,Vn),Vs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Vs.crossVectors(n,Vn)),Vs.normalize(),uc.crossVectors(Vn,Vs),s[0]=Vs.x,s[4]=uc.x,s[8]=Vn.x,s[1]=Vs.y,s[5]=uc.y,s[9]=Vn.y,s[2]=Vs.z,s[6]=uc.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],v=n[14],_=n[3],w=n[7],S=n[11],y=n[15],b=s[0],m=s[4],M=s[8],I=s[12],C=s[1],A=s[5],E=s[9],R=s[13],L=s[2],D=s[6],F=s[10],U=s[14],G=s[3],V=s[7],X=s[11],Q=s[15];return r[0]=o*b+a*C+l*L+c*G,r[4]=o*m+a*A+l*D+c*V,r[8]=o*M+a*E+l*F+c*X,r[12]=o*I+a*R+l*U+c*Q,r[1]=h*b+u*C+f*L+d*G,r[5]=h*m+u*A+f*D+d*V,r[9]=h*M+u*E+f*F+d*X,r[13]=h*I+u*R+f*U+d*Q,r[2]=p*b+x*C+g*L+v*G,r[6]=p*m+x*A+g*D+v*V,r[10]=p*M+x*E+g*F+v*X,r[14]=p*I+x*R+g*U+v*Q,r[3]=_*b+w*C+S*L+y*G,r[7]=_*m+w*A+S*D+y*V,r[11]=_*M+w*E+S*F+y*X,r[15]=_*I+w*R+S*U+y*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],v=e[15],_=l*d-c*f,w=a*d-c*u,S=a*f-l*u,y=o*d-c*h,b=o*f-l*h,m=o*u-a*h;return t*(x*_-g*w+v*S)-n*(p*_-g*y+v*b)+s*(p*w-x*y+v*m)-r*(p*S-x*b+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],v=e[15],_=t*a-n*o,w=t*l-s*o,S=t*c-r*o,y=n*l-s*a,b=n*c-r*a,m=s*c-r*l,M=h*x-u*p,I=h*g-f*p,C=h*v-d*p,A=u*g-f*x,E=u*v-d*x,R=f*v-d*g,L=_*R-w*E+S*A+y*C-b*I+m*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(a*R-l*E+c*A)*D,e[1]=(s*E-n*R-r*A)*D,e[2]=(x*m-g*b+v*y)*D,e[3]=(f*b-u*m-d*y)*D,e[4]=(l*C-o*R-c*I)*D,e[5]=(t*R-s*C+r*I)*D,e[6]=(g*S-p*m-v*w)*D,e[7]=(h*m-f*S+d*w)*D,e[8]=(o*E-a*C+c*M)*D,e[9]=(n*C-t*E-r*M)*D,e[10]=(p*b-x*S+v*_)*D,e[11]=(u*S-h*b-d*_)*D,e[12]=(a*I-o*A-l*M)*D,e[13]=(t*A-n*I+s*M)*D,e[14]=(x*w-p*y-g*_)*D,e[15]=(h*y-u*w+f*_)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,v=a*u,_=l*c,w=l*h,S=l*u,y=n.x,b=n.y,m=n.z;return s[0]=(1-(x+v))*y,s[1]=(d+S)*y,s[2]=(p-w)*y,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(f+v))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+w)*m,s[9]=(g-_)*m,s[10]=(1-(f+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=uo.set(s[0],s[1],s[2]).length(),a=uo.set(s[4],s[5],s[6]).length(),l=uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,h=1/a,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uo=new O,bi=new qe,Kv=new O(0,0,0),Zv=new O(1,1,1),Vs=new O,uc=new O,Vn=new O,qm=new qe,Ym=new _t,ys=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ym.setFromEuler(this),this.setFromQuaternion(Ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jv=0,Km=new O,fo=new _t,fs=new qe,fc=new O,Ia=new O,jv=new O,$v=new _t,Zm=new O(1,0,0),Jm=new O(0,1,0),jm=new O(0,0,1),$m={type:"added"},Qv={type:"removed"},po={type:"childadded",child:null},lf={type:"childremoved",child:null},cf=!0,hf=!0,pt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ys,n=new _t,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=cf,this.matrixWorldAutoUpdate=hf,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(Zm,e)}rotateY(e){return this.rotateOnAxis(Jm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zm,e)}translateY(e){return this.translateOnAxis(Jm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fc.copy(e):fc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Ia,fc,this.up):fs.lookAt(fc,Ia,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(fs),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($m),po.child=e,this.dispatchEvent(po),po.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qv),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($m),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,$v,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf=e}};pt.DEFAULT_UP=new O(0,1,0);var wn=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ey={type:"move"},Fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),v=this._getHandJoint(c,x);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function uf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=md(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uf(o,r,e+1/3),this.g=uf(o,r,e),this.b=uf(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=yg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return rt.workingToColorSpace(Sn.copy(this),e),Math.round(it(Sn.r*255,0,255))*65536+Math.round(it(Sn.g*255,0,255))*256+Math.round(it(Sn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Kt){rt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Sr),Mi.s===0&&(Mi.h=Sr.h),Sr.s===0&&(Sr.h=Mi.h);let n=Wa(Mi.h,Sr.h,t),s=Wa(Mi.s,Sr.s,t),r=Wa(Mi.l,Sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ae;Ae.NAMES=yg;var Ja=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ai=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new O,ds=new O,ff=new O,ps=new O,mo=new O,go=new O,Qm=new O,df=new O,pf=new O,mf=new O,gf=new ht,xf=new ht,vf=new ht,Oo=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ds.subVectors(n,t),ff.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ds),l=Si.dot(ff),c=ds.dot(ds),h=ds.dot(ff),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return gf.setScalar(0),xf.setScalar(0),vf.setScalar(0),gf.fromBufferAttribute(e,t),xf.fromBufferAttribute(e,n),vf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gf,r.x),o.addScaledVector(xf,r.y),o.addScaledVector(vf,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ds.subVectors(e,t),Si.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Si.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,n),go.subVectors(r,n),df.subVectors(e,n);let l=mo.dot(df),c=go.dot(df);if(l<=0&&c<=0)return t.copy(n);pf.subVectors(e,s);let h=mo.dot(pf),u=go.dot(pf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(mo,o);mf.subVectors(e,r);let d=mo.dot(mf),p=go.dot(mf);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(go,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Qm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Qm,a);let v=1/(g+x+f);return o=x*v,a=f*v,t.copy(n).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pa),pc.subVectors(this.max,Pa),xo.subVectors(e.a,Pa),vo.subVectors(e.b,Pa),yo.subVectors(e.c,Pa),!yf(ty,xo,vo,yo,pc)))return!1;Ws.subVectors(vo,xo),Xs.subVectors(yo,vo),wr.subVectors(xo,yo);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-wr.z,wr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,wr.z,0,-wr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-wr.y,wr.x,0];return yf(t,xo,vo,yo,pc)?(mc.crossVectors(Ws,Xs),t=[mc.x,mc.y,mc.z],yf(t,xo,vo,yo,pc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new O,new O,new O,new O,new O,new O,new O,new O],wi=new O,dc=new qn,xo=new O,vo=new O,yo=new O,Ws=new O,Xs=new O,wr=new O,Pa=new O,pc=new O,mc=new O,Tr=new O,ty=[1,0,0,0,1,0,0,0,1];function yf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Tr.fromArray(i,r);let a=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new O,gc=new Fe,ny=0,Ft=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ny++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}};var ko=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},iy=new qn,La=new O,_f=new O,Tn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):iy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(_f)),this.expandByPoint(La.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sy=0,si=new qe,bf=new pt,_o=new O,Wn=new qn,Na=new qn,Wi=new O,xc=new O,vc=new O,Rt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ev(e)?Bo:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,Wn.min),vc.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(xc.addVectors(Wn.min,Na.min),vc.addVectors(Wn.max,Na.max),Wn.expandByPoint(xc),Wn.expandByPoint(vc)):(Wn.expandByPoint(Na.min),Wn.expandByPoint(Na.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wi.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(e,c),Wi.add(_o)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new O,l[I]=new O;let h=new O,u=new O,f=new O,d=new Fe,p=new Fe,x=new Fe,g=new O,v=new O;function _(I,C,A){c[I]=c[C]=c[A]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(E),v.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(E),a[I].add(g),a[C].add(g),a[A].add(g),l[I].add(v),l[C].add(v),l[A].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,C=w.length;I<C;++I){let A=w[I],E=A.start,R=A.count;for(let L=E,D=Math.min(e.count,E+R);L<D;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new O,y=new O,b=new O,m=new O;function M(I){b.fromBufferAttribute(s,I),m.copy(b);let C=a[I];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),y.crossVectors(m,C);let E=y.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,E)}for(let I=0,C=n.count;I<C;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let v=0;v<h;v++)f[p++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function e0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new O,Ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?su(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.data.array)}},Mf=new O,ry=new O,oy=new Je,Xn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mf.subVectors(n,t).cross(ry.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oy.getNormalMatrix(e),s=this.coplanarPoint(Mf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ay=0,An=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=er,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Yf,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zo=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bo,Da=new O,Mo=new O,So=new O,wo=new Fe,Ua=new Fe,_g=new qe,yc=new O,Fa=new O,_c=new O,t0=new Fe,Sf=new Fe,n0=new Fe,Zs=class extends pt{constructor(e=new zo){if(super(),this.isSprite=!0,this.type="Sprite",bo===void 0){bo=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(t,5);bo.setIndex([0,1,2,0,2,3]),bo.setAttribute("position",new Ks(n,3,0,!1)),bo.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=bo,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),_g.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),So.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-So.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bc(yc.set(-.5,-.5,0),So,o,Mo,s,r),bc(Fa.set(.5,-.5,0),So,o,Mo,s,r),bc(_c.set(.5,.5,0),So,o,Mo,s,r),t0.set(0,0),Sf.set(1,0),n0.set(1,1);let a=e.ray.intersectTriangle(yc,Fa,_c,!1,Da);if(a===null&&(bc(Fa.set(-.5,.5,0),So,o,Mo,s,r),Sf.set(0,1),a=e.ray.intersectTriangle(yc,_c,Fa,!1,Da),a===null))return;let l=e.ray.origin.distanceTo(Da);l<e.near||l>e.far||t.push({distance:l,point:Da.clone(),uv:Oo.getInterpolation(Da,yc,Fa,_c,t0,Sf,n0,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function bc(i,e,t,n,s,r){wo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*wo.x-s*wo.y,Ua.y=s*wo.x+r*wo.y):Ua.copy(wo),i.copy(e),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(_g)}var gs=new O,wf=new O,Mc=new O,Sc=new O,Dr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wf.copy(e).add(t).multiplyScalar(.5),Mc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(wf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mc),a=Sc.dot(this.direction),l=-Sc.dot(Mc),c=Sc.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wf).addScaledVector(Mc,f),d}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,v=n.x-o.x,_=n.y-o.y,w=n.z-o.z,S=Math.abs(l),y=Math.abs(c),b=Math.abs(h),m,M,I,C,A,E,R,L,D,F,U,G;if(S>=y&&S>=b?(I=l,E=u,D=p,G=v,l>=0?(m=c,M=h,C=f,A=d,R=x,L=g,F=_,U=w):(m=h,M=c,C=d,A=f,R=g,L=x,F=w,U=_)):y>=b?(I=c,E=f,D=x,G=_,c>=0?(m=h,M=l,C=d,A=u,R=g,L=p,F=w,U=v):(m=l,M=h,C=u,A=d,R=p,L=g,F=v,U=w)):(I=h,E=d,D=g,G=w,h>=0?(m=l,M=c,C=u,A=f,R=p,L=x,F=v,U=_):(m=c,M=l,C=f,A=u,R=x,L=p,F=_,U=v)),I===0)return null;let V=m/I,X=M/I,Q=1/I,ce=C-V*E,se=A-X*E,K=R-V*D,ue=L-X*D,ge=F-V*G,Ee=U-X*G,re=ge*ue-Ee*K,H=ce*Ee-se*ge,ye=K*se-ue*ce;if(s){if(re<0||H<0||ye<0)return null}else if((re<0||H<0||ye<0)&&(re>0||H>0||ye>0))return null;let le=re+H+ye;if(le===0)return null;let Re=Q*(re*E+H*D+ye*G);return(le>0?Re<0:Re>0)?null:this.at(Re/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},i0=new qe,Ar=new Dr,wc=new Tn,s0=new O,Tc=new O,Ac=new O,Ec=new O,r0=new O,o0=new O,a0=new O,Rc=new Fe,Cc=new Fe,Ic=new Fe,Tf=new ht,Pc=new ht,l0=new O,Lc=new O,dt=class extends pt{constructor(e=new Rt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Pc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Tf.fromBufferAttribute(o[c],t),a?Pc.addScaledVector(Tf,u):Pc.addScaledVector(Tf.sub(n),u))}n.add(Pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Ar.copy(e.ray).recast(e.near),!(wc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(wc,s0)===null||Ar.origin.distanceToSquared(s0)>(e.far-e.near)**2))&&(i0.copy(r).invert(),Ar.copy(e.ray).applyMatrix4(i0),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],v=o[g.materialIndex],_=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,y=w;S<y;S+=3){let b=a.getX(S),m=a.getX(S+1),M=a.getX(S+2);s=Nc(this,v,e,n,c,h,u,b,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,v=x;g<v;g+=3){let _=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=Nc(this,o,e,n,c,h,u,_,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],v=o[g.materialIndex],_=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,y=w;S<y;S+=3){let b=S,m=S+1,M=S+2;s=Nc(this,v,e,n,c,h,u,b,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,v=x;g<v;g+=3){let _=g,w=g+1,S=g+2;s=Nc(this,o,e,n,c,h,u,_,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ly(i,e,t,n,s,r,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===$i,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lc);return c<t.near||c>t.far?null:{distance:c,point:Lc.clone(),object:i}}function Nc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tc),i.getVertexAttribute("position",l,Ac),i.getVertexAttribute("position",c,Ec);let h=ly(i,e,t,n,Tc,Ac,Ec,l0);if(h){let u=new O;Oo.getBarycoord(l0,Tc,Ac,Ec,u),s&&(i.getVertexAttribute("uv",a,Rc),i.getVertexAttribute("uv",l,Cc),i.getVertexAttribute("uv",c,Ic),h.uv=new Fe().addScaledVector(Rc,u.x).addScaledVector(Cc,u.y).addScaledVector(Ic,u.z)),r&&(i.getVertexAttribute("uv1",a,Rc),i.getVertexAttribute("uv1",l,Cc),i.getVertexAttribute("uv1",c,Ic),h.uv1=new Fe().addScaledVector(Rc,u.x).addScaledVector(Cc,u.y).addScaledVector(Ic,u.z)),o&&(i.getVertexAttribute("normal",a,r0),i.getVertexAttribute("normal",l,o0),i.getVertexAttribute("normal",c,a0),h.normal=new O().addScaledVector(r0,u.x).addScaledVector(o0,u.y).addScaledVector(a0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Oo.getNormal(Tc,Ac,Ec,f.normal),h.face=f,h.barycoord=u}return h}var Oa=new ht,c0=new ht,h0=new ht,u0=new ht,ka=new ht,Dc=new O,Af=new Tn,f0=new qe,Ef=new Dr,ja=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Df,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Af.copy(this.boundingSphere),Af.applyMatrix4(s),e.ray.intersectsSphere(Af)!==!1&&(f0.copy(s).invert(),Ef.copy(e.ray).applyMatrix4(f0),!(this.boundingBox!==null&&Ef.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ef)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ka.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ka),n.x=ka.x,n.y=ka.y,n.z=ka.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;c0.fromBufferAttribute(s.attributes.skinIndex,e),h0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Oa.copy(t),t.set(0,0,0,0)):(Oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=h0.getComponent(r);if(o!==0){let a=c0.getComponent(r);u0.copy(Oa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(u0,o)}}return t.isVector4&&(t.w=Oa.w),t.applyMatrix4(this.bindMatrixInverse)}},Go=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Nt,h=Nt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d0=new qe,cy=new qe,$a=class i{constructor(e=[],t=[]){this.uuid=ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:cy;d0.multiplyMatrices(a,t[r]),d0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,zn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Yn=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new qe,p0=new qe,Uc=[],m0=new qn,hy=new qe,Ba=new dt,za=new Tn,Dn=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),m0.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(m0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),za.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),p0.multiplyMatrices(n,To),Ba.matrixWorld=p0,Ba.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=r,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Mh,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Er=new Tn,uy=new Fe(.5,.5),Fc=new O,li=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],v=r[11],_=r[12],w=r[13],S=r[14],y=r[15];if(s[0].setComponents(c-o,d-h,v-p,y-_).normalize(),s[1].setComponents(c+o,d+h,v+p,y+_).normalize(),s[2].setComponents(c+a,d+u,v+x,y+w).normalize(),s[3].setComponents(c-a,d-u,v-x,y-w).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,v-g,y-S).normalize();else if(s[4].setComponents(c-l,d-f,v-g,y-S).normalize(),t===oi)s[5].setComponents(c+l,d+f,v+g,y+S).normalize();else if(t===Lo)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let t=uy.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},g0=new qe,nh=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];g0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(g0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ho=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ih=new O,sh=new O,x0=new qe,Ga=new Dr,Oc=new Tn,Rf=new O,v0=new O,Ur=class extends pt{constructor(e=new Rt,t=new Ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ih.fromBufferAttribute(t,s-1),sh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ih.distanceTo(sh);e.setAttribute("lineDistance",new tt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;x0.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(x0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let v=h.getX(x),_=h.getX(x+1),w=kc(this,e,Ga,l,v,_,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),v=kc(this,e,Ga,l,x,g,p-1);v&&t.push(v)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let v=kc(this,e,Ga,l,x,x+1,x);v&&t.push(v)}if(this.isLineLoop){let x=kc(this,e,Ga,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ih.fromBufferAttribute(a,s),sh.fromBufferAttribute(a,r),t.distanceSqToSegment(ih,sh,Rf,v0)>n)return;Rf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rf);if(!(c<e.near||c>e.far))return{distance:c,point:v0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var y0=new O,_0=new O,Qa=class extends Ur{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)y0.fromBufferAttribute(t,s),_0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+y0.distanceTo(_0);e.setAttribute("lineDistance",new tt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},el=class extends Ur{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vo=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},b0=new qe,Ff=new Dr,Bc=new Tn,zc=new O,tl=class extends pt{constructor(e=new Rt,t=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;b0.copy(s).invert(),Ff.copy(e.ray).applyMatrix4(b0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);zc.fromBufferAttribute(u,g),M0(zc,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)zc.fromBufferAttribute(u,p),M0(zc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function M0(i,e,t,n,s,r,o){let a=Ff.distanceSqToPoint(i);if(a<t){let l=new O;Ff.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nl=class extends on{constructor(e=[],t=Es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends on{constructor(e,t,n=Zn,s,r,o,a=Nt,l=Nt,c,h=Ki,u=1){if(h!==Ki&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends Ei{constructor(e,t=Zn,n=Es,s,r,o=Nt,a=Nt,l,c=Ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rl=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(x,g,v,_,w,S,y,b,m,M,I){let C=S/m,A=y/M,E=S/2,R=y/2,L=b/2,D=m+1,F=M+1,U=0,G=0,V=new O;for(let X=0;X<F;X++){let Q=X*A-R;for(let ce=0;ce<D;ce++){let se=ce*C-E;V[x]=se*_,V[g]=Q*w,V[v]=L,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[v]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(ce/m),u.push(1-X/M),U+=1}}for(let X=0;X<M;X++)for(let Q=0;Q<m;Q++){let ce=f+Q+D*X,se=f+Q+D*(X+1),K=f+(Q+1)+D*(X+1),ue=f+(Q+1)+D*X;l.push(ce,se,ue),l.push(se,K,ue),G+=6}a.addGroup(d,G,I),d+=G,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ol=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zi=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,v=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function _(){let S=new O,y=new O,b=0,m=(t-e)/n;for(let M=0;M<=r;M++){let I=[],C=M/r,A=C*(t-e)+e;for(let E=0;E<=s;E++){let R=E/s,L=R*l+a,D=Math.sin(L),F=Math.cos(L);y.x=A*D,y.y=-C*n+g,y.z=A*F,u.push(y.x,y.y,y.z),S.set(D,m,F).normalize(),f.push(S.x,S.y,S.z),d.push(R,1-C),I.push(p++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let C=x[I][M],A=x[I+1][M],E=x[I+1][M+1],R=x[I][M+1];(e>0||I!==0)&&(h.push(C,A,R),b+=3),(t>0||I!==r-1)&&(h.push(A,E,R),b+=3)}c.addGroup(v,b,0),v+=b}function w(S){let y=p,b=new Fe,m=new O,M=0,I=S===!0?e:t,C=S===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let A=p;for(let E=0;E<=s;E++){let L=E/s*l+a,D=Math.cos(L),F=Math.sin(L);m.x=I*F,m.y=g*C,m.z=I*D,u.push(m.x,m.y,m.z),f.push(0,C,0),b.x=D*.5+.5,b.y=F*.5*C+.5,d.push(b.x,b.y),p++}for(let E=0;E<s;E++){let R=y+E,L=A+E;S===!0?h.push(L,L+1,R):h.push(L+1,L,R),M+=3}c.addGroup(v,M,S===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},al=class i extends Zi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new O,S=new O,y=new O;for(let b=0;b<t.length;b+=3)d(t[b+0],w),d(t[b+1],S),d(t[b+2],y),l(w,S,y,_)}function l(_,w,S,y){let b=y+1,m=[];for(let M=0;M<=b;M++){m[M]=[];let I=_.clone().lerp(S,M/b),C=w.clone().lerp(S,M/b),A=b-M;for(let E=0;E<=A;E++)E===0&&M===b?m[M][E]=I:m[M][E]=I.clone().lerp(C,E/A)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){let C=Math.floor(I/2);I%2===0?(f(m[M][C+1]),f(m[M+1][C]),f(m[M][C])):(f(m[M][C+1]),f(m[M+1][C+1]),f(m[M+1][C]))}}function c(_){let w=new O;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(_),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let _=new O;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let S=g(_)/2/Math.PI+.5,y=v(_)/Math.PI+.5;o.push(S,1-y)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],S=o[_+2],y=o[_+4],b=Math.max(w,S,y),m=Math.min(w,S,y);b>.9&&m<.1&&(w<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){let S=_*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function p(){let _=new O,w=new O,S=new O,y=new O,b=new Fe,m=new Fe,M=new Fe;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),b.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),y.copy(_).add(w).add(S).divideScalar(3);let A=g(y);x(b,C+0,_,A),x(m,C+2,w,A),x(M,C+4,S,A)}}function x(_,w,S,y){y<0&&_.x===1&&(o[w]=_.x-1),S.x===0&&S.z===0&&(o[w]=y/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var rh=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function vd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var S0=new O,w0=new O,Cf=new vd,If=new vd,Pf=new vd,cl=class extends rh{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(w0.subVectors(s[0],s[1]).add(s[0]),c=w0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(S0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=S0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Cf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),If.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Pf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),If.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Pf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cf.calc(l),If.calc(l),Pf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Wo=class i extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $s=class i extends ll{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let v=0;v<h;v++){let _=v*f-o;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-_,0),x.push(0,0,1),g.push(w/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<a;_++){let w=_+c*v,S=_+c*(v+1),y=_+1+c*(v+1),b=_+1+c*v;d.push(w,S,b),d.push(S,y,b)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fr=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new O,p=new Fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let v=r+g/n*o;d.x=u*Math.cos(v),d.y=u*Math.sin(v),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let v=0;v<n;v++){let _=v+g,w=_,S=_+n+1,y=_+n+2,b=_+1;a.push(w,S,b),a.push(S,y,b)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xo=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],x=[],g=[];for(let v=0;v<=n;v++){let _=[],w=v/n,S=o+w*a,y=e*Math.cos(S),b=Math.sqrt(e*e-y*y),m=0;v===0&&o===0?m=.5/t:v===n&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let I=M/t,C=s+I*r;u.x=-b*Math.cos(C),u.y=y,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(I+m,1-w),_.push(c++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let w=h[v][_+1],S=h[v][_],y=h[v+1][_],b=h[v+1][_+1];(v!==0||o>0)&&d.push(w,S,b),(v!==n-1||l<Math.PI)&&d.push(S,y,b)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(T0(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(T0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function T0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var bg={clone:qr,merge:En},dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=fy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oh=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends Or{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kr=class extends An{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ah=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function my(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function A0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gy(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ch=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rr,endingEnd:Rr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cr:r=e,a=2*t-n;break;case Xa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cr:o=e,l=2*n-t;break;case Xa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,v=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,w=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let y=0;y!==a;++y)r[y]=v*o[h+y]+_*o[c+y]+w*o[l+y]+S*o[u+y];return r}},hl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},hh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},uh=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],v=d*f+p*2,_=u[v],w=u[v+1],S=e*f+p*2,y=h[S],b=h[S+1],m=vy(n,t,_,y,s);r[p]=Mg(m,x,w,b,g)}return r}};function Mg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vy(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Mg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xy(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break;case Uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return Wc;case this.InterpolantFactoryMethodBezier:return Uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(E0(this.settings.inTangents,e),E0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(R0(this.settings.inTangents,e),R0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function E0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function R0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Pr;var _s=class extends On{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ir;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="color";var bs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="number";var fh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)_t.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ms=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends On{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ir;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Qs.prototype.ValueTypeName="vector";var ws=class{constructor(e="",t=-1,n=[],s=iu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ns(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_y(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=my(l);l=A0(l,1,h),c=A0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new bs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return ul;case"quaternion":return Ms;case"bool":case"boolean":return _s;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _y(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=yy(i.type);if(i.times===void 0){let n=[],s=[];gy(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ha(i.settings)&&(t.settings={inTangents:Ys(i.settings.inTangents,Float32Array),outTangents:Ys(i.settings.outTangents,Float32Array)}),t}var qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(C0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!C0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function C0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new dh,ji=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},Of=class extends Error{constructor(e,t){super(e),this.response=t}},qo=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xs[e]!==void 0){xs[e].push({onLoad:t,onProgress:n,onError:s});return}xs[e]=[],xs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(v){_();function _(){u.read().then(({done:w,value:S})=>{if(w)v.close();else{x+=S.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,m=h.length;b<m;b++){let M=h[b];M.onProgress&&M.onProgress(y)}v.enqueue(S),_()}},w=>{v.error(w)})}}});return new Response(g)}else throw new Of(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{qi.add(`file:${e}`,c);let h=xs[e];delete xs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=xs[e];if(h===void 0)throw this.manager.itemError(e),c;delete xs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ao=new WeakMap,ph=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ao.get(o);u===void 0&&(u=[],Ao.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=No("img");function l(){h(),t&&t(this);let u=Ao.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ao.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),qi.remove(`image:${e}`);let f=Ao.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ao.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Br=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new ph(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zr=class extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lf=new qe,I0=new O,P0=new O,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;I0.setFromMatrixPosition(e.matrixWorld),t.position.copy(I0),P0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(P0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Lo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gc=new O,Hc=new _t,Xi=new O,fl=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gc,Hc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Hc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Gc,Hc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Hc,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new O,L0=new Fe,N0=new Fe,sn=class extends fl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,L0,N0),t.subVectors(N0,L0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kf=class extends Yo{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},dl=class extends zr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bf=class extends Yo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},pl=class extends zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kn=class extends fl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zf=class extends Yo{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new zf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var As=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nf=new WeakMap,ml=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Nf.has(o)===!0?(s&&s(Nf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Nf.set(l,c),qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Eo=-90,Ro=1,Ko=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Eo,Ro,e,t);s.layers=this.layers,this.add(s);let r=new sn(Eo,Ro,e,t);r.layers=this.layers,this.add(r);let o=new sn(Eo,Ro,e,t);o.layers=this.layers,this.add(o);let a=new sn(Eo,Ro,e,t);a.layers=this.layers,this.add(a);let l=new sn(Eo,Ro,e,t);l.layers=this.layers,this.add(l);let c=new sn(Eo,Ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mh=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){_t.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;_t.multiplyQuaternionsFlat(e,o,e,t,e,n),_t.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},_d="\\[\\]\\.:\\/",by=new RegExp("["+_d+"]","g"),bd="[^"+_d+"]",My="[^"+_d.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",bd),wy=/(WCOD+)?/.source.replace("WCOD",My),Ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),Ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),Ey=new RegExp("^"+Sy+wy+Ty+Ay+"$"),Ry=["material","materials","bones","map"],Vc=["__proto__","constructor","prototype"],Gf=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(by,"")}static parseTrackName(e){let t=Ey.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vc.includes(n)||Vc.includes(t.objectIndex)||Vc.includes(s)||Vc.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Gf;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Rr,endingEnd:Rr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=sg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case og:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case iu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===rg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===nu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Cr,s.endingEnd=Cr):(e?s.endingStart=this.zeroSlopeAtStart?Cr:Rr:s.endingStart=Xa,t?s.endingEnd=this.zeroSlopeAtEnd?Cr:Rr:s.endingEnd=Xa),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Cy=new Float32Array(1),gl=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new gh(It.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new hl(new Float32Array(2),new Float32Array(2),1,Cy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?ws.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=iu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new xh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ws.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Hf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Md(i,e,t,n){let s=Iy(n);switch(t){case ad:return i*e;case Mh:return i*e/s.components*s.byteLength;case Sh:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case wh:return i*e*2/s.components*s.byteLength;case ld:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Th:return i*e*4/s.components*s.byteLength;case _l:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Ch:return Math.max(i,16)*Math.max(e,8)/4;case Ah:case Rh:return Math.max(i,8)*Math.max(e,8)/2;case Ih:case Ph:case Nh:case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lh:case wl:case Uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jh:case jh:case $h:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qh:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tl:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iy(i){switch(i){case Bn:case id:return{byteLength:1,components:1};case jo:case sd:case Ri:return{byteLength:2,components:1};case _h:case bh:return{byteLength:2,components:4};case Zn:case yh:case gn:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ly(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dy=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,By=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qy=`#ifdef USE_IRIDESCENCE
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
#endif`,Yy=`#ifdef USE_BUMPMAP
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
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n_=`#define PI 3.141592653589793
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
} // validated`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,__=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w_=`#ifdef USE_ANISOTROPY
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C_=`PhysicalMaterial material;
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
#endif`,I_=`uniform sampler2D dfgLUT;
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
}`,P_=`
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,V_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tb=`#ifdef USE_NORMALMAP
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
#endif`,nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,db=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xb=`float getShadowMask() {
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
}`,vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yb=`#ifdef USE_SKINNING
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
#endif`,_b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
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
#endif`,Mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ab=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nb=`uniform sampler2D t2D;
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
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`uniform float backgroundBlurriness;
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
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
}`,Bb=`#if DEPTH_PACKING == 3200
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
}`,zb=`#define DISTANCE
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
}`,Gb=`#define DISTANCE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`uniform float scale;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Yb=`uniform vec3 diffuse;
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
}`,Kb=`#define LAMBERT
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
}`,Zb=`#define LAMBERT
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
}`,Jb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,$b=`#define NORMAL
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
}`,Qb=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,rM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,hM=`uniform float rotation;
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
}`,uM=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Ny,alphahash_pars_fragment:Dy,alphamap_fragment:Uy,alphamap_pars_fragment:Fy,alphatest_fragment:Oy,alphatest_pars_fragment:ky,aomap_fragment:By,aomap_pars_fragment:zy,batching_pars_vertex:Gy,batching_vertex:Hy,begin_vertex:Vy,beginnormal_vertex:Wy,bsdfs:Xy,iridescence_fragment:qy,bumpmap_pars_fragment:Yy,clipping_planes_fragment:Ky,clipping_planes_pars_fragment:Zy,clipping_planes_pars_vertex:Jy,clipping_planes_vertex:jy,color_fragment:$y,color_pars_fragment:Qy,color_pars_vertex:e_,color_vertex:t_,common:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:w_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:v_,gradientmap_pars_fragment:y_,lightmap_pars_fragment:__,lights_lambert_fragment:b_,lights_lambert_pars_fragment:M_,lights_pars_begin:S_,lights_toon_fragment:T_,lights_toon_pars_fragment:A_,lights_phong_fragment:E_,lights_phong_pars_fragment:R_,lights_physical_fragment:C_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:L_,lights_fragment_end:N_,lightprobes_pars_fragment:D_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:k_,map_fragment:B_,map_pars_fragment:z_,map_particle_fragment:G_,map_particle_pars_fragment:H_,metalnessmap_fragment:V_,metalnessmap_pars_fragment:W_,morphinstance_vertex:X_,morphcolor_vertex:q_,morphnormal_vertex:Y_,morphtarget_pars_vertex:K_,morphtarget_vertex:Z_,normal_fragment_begin:J_,normal_fragment_maps:j_,normal_pars_fragment:$_,normal_pars_vertex:Q_,normal_vertex:eb,normalmap_pars_fragment:tb,clearcoat_normal_fragment_begin:nb,clearcoat_normal_fragment_maps:ib,clearcoat_pars_fragment:sb,iridescence_pars_fragment:rb,opaque_fragment:ob,packing:ab,premultiplied_alpha_fragment:lb,project_vertex:cb,dithering_fragment:hb,dithering_pars_fragment:ub,roughnessmap_fragment:fb,roughnessmap_pars_fragment:db,shadowmap_pars_fragment:pb,shadowmap_pars_vertex:mb,shadowmap_vertex:gb,shadowmask_pars_fragment:xb,skinbase_vertex:vb,skinning_pars_vertex:yb,skinning_vertex:_b,skinnormal_vertex:bb,specularmap_fragment:Mb,specularmap_pars_fragment:Sb,tonemapping_fragment:wb,tonemapping_pars_fragment:Tb,transmission_fragment:Ab,transmission_pars_fragment:Eb,uv_pars_fragment:Rb,uv_pars_vertex:Cb,uv_vertex:Ib,worldpos_vertex:Pb,background_vert:Lb,background_frag:Nb,backgroundCube_vert:Db,backgroundCube_frag:Ub,cube_vert:Fb,cube_frag:Ob,depth_vert:kb,depth_frag:Bb,distance_vert:zb,distance_frag:Gb,equirect_vert:Hb,equirect_frag:Vb,linedashed_vert:Wb,linedashed_frag:Xb,meshbasic_vert:qb,meshbasic_frag:Yb,meshlambert_vert:Kb,meshlambert_frag:Zb,meshmatcap_vert:Jb,meshmatcap_frag:jb,meshnormal_vert:$b,meshnormal_frag:Qb,meshphong_vert:eM,meshphong_frag:tM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:sM,meshtoon_frag:rM,points_vert:oM,points_frag:aM,shadow_vert:lM,shadow_frag:cM,sprite_vert:hM,sprite_frag:uM},Pl=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Hr});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=rn),new Ko(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},au=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new dt(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Es||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lu(i,e,t){return new Pl(i,{minFilter:es,generateMipmaps:e,type:Ri,colorSpace:Nn,depthBuffer:t})}function ea(i,e,t){return new zt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:an,blending:Hr,depthTest:!1,depthWrite:!1})}function wg(i){return ea(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tg(i){return ea(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fM=256,Ag=256,dM=512,Td=class{constructor(e){this._cubeMapGenerator=new au(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Rl(6/r),16),fM),a=Math.min(2*o,Ag),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lu(o,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Es||e.mapping===tr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Rl(s),Ag),dM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pM(){return ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ss={basic:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:En([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:En([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:En([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:En([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:En([Se.points,Se.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:En([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:En([Se.common,Se.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:En([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:En([Se.sprite,Se.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:En([Se.common,Se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:En([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ss.physical={uniforms:En([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var ru={r:0,b:0,g:0},mM=new qe,qg=new Je;qg.set(-1,0,0,0,1,0,0,0,1);function gM(i,e,t,n,s,r){let o=new Ae(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Es||m===tr||m===xl||m===vl)&&y.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(y):b=e.get(b)}return b}function g(y){let b=y.background,m=d.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(y,m));let M=y.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Td(i)),m.renderTarget=p.fromTexture(b,M,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function v(y){let b=!1,m=x(y);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,b){let m=x(b);m&&m.isCubeTexture?(c===void 0&&(c=new dt(new js(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:qr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mM.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qg),c.material.toneMapped=rt.getTransfer(m.colorSpace)!==Et,(h!==m||u!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new dt(new Ot(2,2),new zt({name:"BackgroundMaterial",uniforms:qr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,b){y.getRGB(ru,yd(i)),t.buffers.color.setClear(ru.r,ru.g,ru.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,w(o,a)},render:v,addToRenderList:_,dispose:S}}function xM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,E,R,L,D){let F=!1,U=u(A,L,R,E);r!==U&&(r=U,c(r.object)),F=d(A,L,R,D),F&&p(A,L,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(A,E,R,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,E,R,L){let D=L.wireframe===!0,F=n[E.id];F===void 0&&(F={},n[E.id]=F);let U=A.isInstancedMesh===!0?A.id:0,G=F[U];G===void 0&&(G={},F[U]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let X=V[D];return X===void 0&&(X=f(l()),V[D]=X),X}function f(A){let E=[],R=[],L=[];for(let D=0;D<t;D++)E[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,E,R,L){let D=r.attributes,F=E.attributes,U=0,G=R.getAttributes();for(let V in G)if(G[V].location>=0){let Q=D[V],ce=F[V];if(ce===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),Q===void 0||Q.attribute!==ce||ce&&Q.data!==ce.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function p(A,E,R,L){let D={},F=E.attributes,U=0,G=R.getAttributes();for(let V in G)if(G[V].location>=0){let Q=F[V];Q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor));let ce={};ce.attribute=Q,Q&&Q.data&&(ce.data=Q.data),D[V]=ce,U++}r.attributes=D,r.attributesNum=U,r.index=L}function x(){let A=r.newAttributes;for(let E=0,R=A.length;E<R;E++)A[E]=0}function g(A){v(A,0)}function v(A,E){let R=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;R[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),D[A]!==E&&(i.vertexAttribDivisor(A,E),D[A]=E)}function _(){let A=r.newAttributes,E=r.enabledAttributes;for(let R=0,L=E.length;R<L;R++)E[R]!==A[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function w(A,E,R,L,D,F,U){U===!0?i.vertexAttribIPointer(A,E,R,D,F):i.vertexAttribPointer(A,E,R,L,D,F)}function S(A,E,R,L){x();let D=L.attributes,F=R.getAttributes(),U=E.defaultAttributeValues;for(let G in F){let V=F[G];if(V.location>=0){let X=D[G];if(X===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let Q=X.normalized,ce=X.itemSize,se=e.get(X);if(se===void 0)continue;let K=se.buffer,ue=se.type,ge=se.bytesPerElement,Ee=ue===i.INT||ue===i.UNSIGNED_INT||X.gpuType===yh;if(X.isInterleavedBufferAttribute){let re=X.data,H=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ye=X.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)v(V.location+le,re.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<V.locationSize;le++)g(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,K);for(let le=0;le<V.locationSize;le++)w(V.location+le,ce/V.locationSize,ue,Q,H*ge,(ye+ce/V.locationSize*le)*ge,Ee)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)v(V.location+re,X.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<V.locationSize;re++)g(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,K);for(let re=0;re<V.locationSize;re++)w(V.location+re,ce/V.locationSize,ue,Q,ce*ge,ce/V.locationSize*re*ge,Ee)}}else if(U!==void 0){let Q=U[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(V.location,Q);break;case 3:i.vertexAttrib3fv(V.location,Q);break;case 4:i.vertexAttrib4fv(V.location,Q);break;default:i.vertexAttrib1fv(V.location,Q)}}}}_()}function y(){I();for(let A in n){let E=n[A];for(let R in E){let L=E[R];for(let D in L){let F=L[D];for(let U in F)h(F[U].object),delete F[U];delete L[D]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let E=n[A.id];for(let R in E){let L=E[R];for(let D in L){let F=L[D];for(let U in F)h(F[U].object),delete F[U];delete L[D]}}delete n[A.id]}function m(A){for(let E in n){let R=n[E];for(let L in R){let D=R[L];if(D[A.id]===void 0)continue;let F=D[A.id];for(let U in F)h(F[U].object),delete F[U];delete D[A.id]}}}function M(A){for(let E in n){let R=n[E],L=A.isInstancedMesh===!0?A.id:0,D=R[L];if(D!==void 0){for(let F in D){let U=D[F];for(let G in U)h(U[G].object),delete U[G];delete D[F]}delete R[L],Object.keys(R).length===0&&delete n[E]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function vM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==zn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let M=m===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Bn&&m!==gn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:y,samples:b}}function _M(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,v=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,w=_*4,S=v.clippingState||null;l.value=S,S=h(p,f,w,d);for(let y=0;y!==w;++y)S[y]=t[y];v.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let v=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<v)&&(g=new Float32Array(v));for(let w=0,S=d;w!==x;++w,S+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Eg=256,bM=3,MM=20,Yg=256,Kg=16,SM=3,wM=new O,TM=new Ae,cu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new au(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=wM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(TM));let g=new Ko(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eg,Rl(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===tr?this._setSize(e.image.length===0?Eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lu(e,!1,!1),n=Math.log2(e)-bM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AM(),this._integrationMaterial=EM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-SM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Yg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function AM(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yg}u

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
	`)}function EM(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kg}},`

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
	`)}function RM(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MM}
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
	`)}function CM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xl||d===vl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Pl(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xl||d===vl,x=d===Es||d===tr;if(p||x){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new cu(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new cu(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===xl?f.mapping=Es:d===vl&&(f.mapping=tr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function IM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function PM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,v=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,w=g.count>=65535?Bo:ko,S=new w(Math.ceil(_/3)*6,1),y=S.array;if(x!==null){let m=x.array;v=x.version;for(let M=0,I=0;M<_;M+=3){let C=m[M+0],A=m[M+1],E=m[M+2];y[I++]=C,y[I++]=A,y[I++]=A,y[I++]=E,y[I++]=E,y[I++]=C}}else{v=g.version;for(let m=0,M=0;m<_;m+=3){let I=m+0,C=m+1,A=m+2;y[M++]=I,y[M++]=C,y[M++]=C,y[M++]=A,y[M++]=A,y[M++]=I}}S.version=v;let b=r.get(p);b&&e.remove(b),r.set(p,S)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function LM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function NM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function DM(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,y=1;S>e.maxTextureSize&&(y=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*y*4*u),m=new Ka(b,S,y,u);m.type=gn,m.needsUpdate=!0;let M=w*4;for(let C=0;C<u;C++){let A=g[C],E=v[C],R=_[C],L=S*y*4*C;for(let D=0;D<A.count;D++){let F=D*M;d===!0&&(s.fromBufferAttribute(A,D),b[L+F+0]=s.x,b[L+F+1]=s.y,b[L+F+2]=s.z,b[L+F+3]=0),p===!0&&(s.fromBufferAttribute(E,D),b[L+F+4]=s.x,b[L+F+5]=s.y,b[L+F+6]=s.z,b[L+F+7]=0),x===!0&&(s.fromBufferAttribute(R,D),b[L+F+8]=s.x,b[L+F+9]=s.y,b[L+F+10]=s.z,b[L+F+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new Fe(S,y)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function UM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var FM={[Zf]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[jf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qf]:"CUSTOM_TONE_MAPPING"};function OM(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(h,u),d=new kn(-1,1,1,-1,0,1),p=null,x=null,g=!1,v,_=null,w=[],S=!1,y=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(b,m)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let m=o.width,M=o.height;w.length>0&&a===null&&(a=new mn(m,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new mn(m,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ei(m,M),r===!0&&(c.format=ts,c.type=Wr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(m,M),I&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,m){if(g||b.toneMapping===Qi&&w.length===0)return!1;if(_=m,m!==null){let M=m.width,I=m.height;(o.width!==M||o.height!==I)&&this.setSize(M,I)}return S===!1&&b.setRenderTarget(o),v=b.toneMapping,b.toneMapping=Qi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=v,g=!0;let m=performance.now(),M=(m-y)/1e3;y=m;let I=o,C=a;for(let A=0;A<w.length;A++){let E=w[A];E.enabled!==!1&&(E.render(b,C,I,M),E.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},rt.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let A=FM[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Zg=new on,Jg=new Ei(1,1),jg=new sl(1),$g=new Ka,Qg=new th,ex=new nl,Rg=[],Cg=[],Ig=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function ta(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rg[s];if(r===void 0&&(r=new Float32Array(s),Rg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uu(i,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function HM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Lg.set(n),i.uniformMatrix2fv(this.addr,!1,Lg),cn(t,n)}}function VM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Pg.set(n),i.uniformMatrix3fv(this.addr,!1,Pg),cn(t,n)}}function WM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Ig.set(n),i.uniformMatrix4fv(this.addr,!1,Ig),cn(t,n)}}function XM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function YM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function ZM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function fu(i){return i.version===0&&(i.compareFunction=fd,i.needsUpdate=!0),i}function QM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fu(Jg):r=Zg,t.setTexture2D(e||r,s)}function eS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qg,s)}function tS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fu(jg):r=ex,t.setTextureCube(e||r,s)}function nS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$g,s)}function iS(i){switch(i){case 5126:return kM;case 35664:return BM;case 35665:return zM;case 35666:return GM;case 35674:return HM;case 35675:return VM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return JM;case 36295:return jM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}function sS(i,e){i.uniform1fv(this.addr,e)}function rS(i,e){let t=ta(e,this.size,2);i.uniform2fv(this.addr,t)}function oS(i,e){let t=ta(e,this.size,3);i.uniform3fv(this.addr,t)}function aS(i,e){let t=ta(e,this.size,4);i.uniform4fv(this.addr,t)}function lS(i,e){let t=ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cS(i,e){let t=ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hS(i,e){let t=ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uS(i,e){i.uniform1iv(this.addr,e)}function fS(i,e){i.uniform2iv(this.addr,e)}function dS(i,e){i.uniform3iv(this.addr,e)}function pS(i,e){i.uniform4iv(this.addr,e)}function mS(i,e){i.uniform1uiv(this.addr,e)}function gS(i,e){i.uniform2uiv(this.addr,e)}function xS(i,e){i.uniform3uiv(this.addr,e)}function vS(i,e){i.uniform4uiv(this.addr,e)}function yS(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fu(Jg):o=Zg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function _S(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qg,r[o])}function bS(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fu(jg):o=ex;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function MS(i,e,t){let n=this.cache,s=e.length,r=uu(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$g,r[o])}function SS(i){switch(i){case 5126:return sS;case 35664:return rS;case 35665:return oS;case 35666:return aS;case 35674:return lS;case 35675:return cS;case 35676:return hS;case 5124:case 35670:return uS;case 35667:case 35671:return fS;case 35668:case 35672:return dS;case 35669:case 35673:return pS;case 5125:return mS;case 36294:return gS;case 36295:return xS;case 36296:return vS;case 35678:case 36198:case 36298:case 36306:case 35682:return yS;case 35679:case 36299:case 36307:return _S;case 35680:case 36300:case 36308:case 36293:return bS;case 36289:case 36303:case 36311:case 36292:return MS}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iS(t.type)}},Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=SS(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function Ng(i,e){i.seq.push(e),i.map[e.id]=e}function wS(i,e,t){let n=i.name,s=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ng(t,c===void 0?new Ad(a,i,e):new Ed(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Rd(a),Ng(t,u)),t=u}}}var Qo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);wS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Dg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var TS=37297,AS=0;function ES(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ug=new Je;function RS(i){rt._getMatrix(Ug,rt.workingColorSpace,i);let e=`mat3( ${Ug.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ES(i.getShaderSource(e),a)}else return r}function CS(i,e){let t=RS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IS={[Zf]:"Linear",[Jf]:"Reinhard",[jf]:"Cineon",[$f]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qf]:"Custom"};function PS(i,e){let t=IS[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ou=new O;function LS(){rt.getLuminanceCoefficients(ou);let i=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function DS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function US(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Il(i){return i!==""}function Og(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var FS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(FS,OS)}function OS(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var kS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(i){return i.replace(kS,BS)}function BS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zS={[Gr]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function GS(i){return zS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HS={[tr]:"ENVMAP_MODE_REFRACTION"};function VS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WS={[Kf]:"ENVMAP_BLENDING_MULTIPLY",[tg]:"ENVMAP_BLENDING_MIX",[ng]:"ENVMAP_BLENDING_ADD"};function XS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WS[i.combine]||"ENVMAP_BLENDING_NONE"}function qS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=GS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=VS(t),u=XS(t),f=NS(t),d=DS(r),p=s.createProgram(),x,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Il).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Il).join(`
`),g.length>0&&(g+=`
`)):(x=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),g=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?st.tonemapping_pars_fragment:"",t.toneMapping!==Qi?PS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,CS("linearToOutputTexel",t.outputColorSpace),LS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),o=Cd(o),o=Og(o,t),o=kg(o,t),a=Cd(a),a=Og(a,t),a=kg(a,t),o=Bg(o),a=Bg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+x+o,w=v+g+a,S=Dg(s,s.VERTEX_SHADER,_),y=Dg(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,y),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",E=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(y)||"",L=A.trim(),D=E.trim(),F=R.trim(),U=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,y);else{let V=Fg(s,S,"vertex"),X=Fg(s,y,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+X)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(G=!1);G&&(C.diagnostics={runnable:U,programLog:L,vertexShader:{log:D,prefix:x},fragmentShader:{log:F,prefix:g}})}s.deleteShader(S),s.deleteShader(y),m=new Qo(s,p),M=US(s,p)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,TS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}var YS=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=YS++,this.code=e,this.usedTimes=0}};function KS(i){return i===nr||i===wl||i===Tl}function ZS(i,e,t,n,s,r){let o=new Za,a=new Id,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,I,C,A,E){let R=C.fog,L=A.geometry,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=e.get(m.envMap||D,F),G=f[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&ze("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=X!==void 0?X.length:0,ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let se,K,ue,ge;if(G){let Me=ss[G];se=Me.vertexShader,K=Me.fragmentShader}else{se=m.vertexShader,K=m.fragmentShader;let Me=a.getVertexShaderStage(m),nt=a.getFragmentShaderStage(m);a.update(m,Me,nt),ue=Me.id,ge=nt.id}let Ee=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),H=A.isInstancedMesh===!0,ye=A.isBatchedMesh===!0,le=!!m.map,Re=!!m.matcap,Oe=!!U,we=Oe&&U.isPMREMTexture===!0,Qe=!!m.aoMap,ct=!!m.lightMap,mt=!!m.bumpMap&&m.wireframe===!1,$e=!!m.normalMap,bt=!!m.displacementMap,at=!!m.emissiveMap,Dt=!!m.metalnessMap,yt=!!m.roughnessMap,xt=m.anisotropy>0,z=m.clearcoat>0,At=m.diffuseRoughness>0,gt=m.dispersion>0,Ct=m.retroreflectivity>0,q=m.iridescence>0,He=m.sheen>0,Te=m.transmission>0,Ne=xt&&!!m.anisotropyMap,N=z&&!!m.clearcoatMap,T=z&&!!m.clearcoatNormalMap,W=z&&!!m.clearcoatRoughnessMap,j=At&&!!m.diffuseRoughnessMap,ee=q&&!!m.iridescenceMap,he=q&&!!m.iridescenceThicknessMap,pe=He&&!!m.sheenColorMap,te=He&&!!m.sheenRoughnessMap,ne=!!m.specularMap,me=!!m.specularColorMap,Le=!!m.specularIntensityMap,k=Te&&!!m.transmissionMap,$=Te&&!!m.thicknessMap,oe=!!m.gradientMap,fe=!!m.alphaMap,_e=m.alphaTest>0,be=!!m.alphaHash,Ke=!!m.extensions,ae=Qi;m.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ae=i.toneMapping);let et=we?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Be={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:se,fragmentShader:K,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:ye,batchingColor:ye&&A._colorsTexture!==null,instancing:H,instancingColor:H&&A.instanceColor!==null,instancingMorph:H&&A.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:Re,envMap:Oe,envMapMode:Oe&&U.mapping,envMapPMREM:we,envMapMaxLod:we?et.length-1:null,envMapSize:we?et[0].width:null,aoMap:Qe,lightMap:ct,bumpMap:mt,normalMap:$e,displacementMap:bt,emissiveMap:at,normalMapObjectSpace:$e&&m.normalMapType===lg,normalMapTangentSpace:$e&&m.normalMapType===El,packedNormalMap:$e&&m.normalMapType===El&&KS(m.normalMap.format),metalnessMap:Dt,roughnessMap:yt,anisotropy:xt,anisotropyMap:Ne,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:At,diffuseRoughnessMap:j,dispersion:gt,retroreflection:Ct,iridescence:q,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:He,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:Le,transmission:Te,transmissionMap:k,thicknessMap:$,gradientMap:oe,opaque:m.transparent===!1&&m.blending===er&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:_e,alphaHash:be,combine:m.combine,mapUv:le&&d(m.map.channel),aoMapUv:Qe&&d(m.aoMap.channel),lightMapUv:ct&&d(m.lightMap.channel),bumpMapUv:mt&&d(m.bumpMap.channel),normalMapUv:$e&&d(m.normalMap.channel),displacementMapUv:bt&&d(m.displacementMap.channel),emissiveMapUv:at&&d(m.emissiveMap.channel),metalnessMapUv:Dt&&d(m.metalnessMap.channel),roughnessMapUv:yt&&d(m.roughnessMap.channel),anisotropyMapUv:Ne&&d(m.anisotropyMap.channel),clearcoatMapUv:N&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(m.sheenRoughnessMap.channel),specularMapUv:ne&&d(m.specularMap.channel),specularColorMapUv:me&&d(m.specularColorMap.channel),specularIntensityMapUv:Le&&d(m.specularIntensityMap.channel),transmissionMapUv:k&&d(m.transmissionMap.channel),thicknessMapUv:$&&d(m.thicknessMap.channel),alphaMapUv:fe&&d(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&($e||xt),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(le||fe),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&$e===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&rt.getTransfer(m.map.colorSpace)===Et,decodeVideoTextureEmissive:at&&m.emissiveMap.isVideoTexture===!0&&rt.getTransfer(m.emissiveMap.colorSpace)===Et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===St,flipSided:m.side===an,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&m.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)M.push(I),M.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(g(M,m),v(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function v(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let M=f[m.type],I;if(M){let C=ss[M];I=bg.clone(C.uniforms)}else I=m.uniforms;return I}function w(m,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new qS(i,M,m,s),c.push(I),h.set(M,I)),I}function S(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function y(m){a.remove(m)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:b}}function JS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,v){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:v},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=v),e++,_}function l(f,d,p,x,g,v,_){_.reversedDepth===!0&&(g=-g);let w=a(f,d,p,x,g,v);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(f,d,p,x,g,v){let _=a(f,d,p,x,g,v);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||jS),n.length>1&&n.sort(d||Gg),s.length>1&&s.sort(d||Gg)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $S(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hg,i.set(n,[o])):s>=r.length?(o=new Hg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function QS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ae};break;case"SpotLight":t={position:new O,direction:new O,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function ew(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tw=0;function nw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iw(i){let e=new QS,t=ew(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new qe,o=new qe;function a(c){let h=0,u=0,f=0,d=0,p=0,x=0,g=0,v=0,_=0,w=0,S=0,y=0,b=0,m=0,M=0,I=0;c.sort(nw);for(let A=0,E=c.length;A<E;A++){let R=c[A],L=R.color,D=R.intensity,F=R.distance,U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===nr?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=U;let Q=V.getViewportCount();for(let ce=0;ce<Q;ce++)n.sunShadowMatrix[x+ce]=V.getMatrix(ce),n.sunShadowCascade[x+ce]=V._cascadeData[ce];x+=Q,p++}n.sun[d]=G,d++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=R.shadow.matrix,y++}n.directional[g]=G,g++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(L).multiplyScalar(D),G.distance=F,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let V=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,V.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=V.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=U,m++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(L).multiplyScalar(D),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=G,w++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[v]=X,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=R.shadow.matrix,b++}n.point[v]=G,v++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[S]=G,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=v,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=g,C.pointLength=v,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=M,n.version=tw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,v=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let S=c[_];if(S.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(v),u++}else if(S.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),p++}else if(S.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(S.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),d++}else if(S.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function Vg(i){let e=new iw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sw(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vg(i),e.set(s,[a])):r>=o.length?(a=new Vg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ow=`uniform sampler2D shadow_pass;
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
}`,aw=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],lw=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Wg=new qe,Cl=new O,wd=new O;function cw(i,e,t){let n=new li,s=new Fe,r=new Fe,o=new ht,a=new ah,l=new lh,c={},h=t.maxTextureSize,u={[$i]:an,[an]:$i,[St]:St},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:rw,fragmentShader:ow}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let v=this.type;this.render=function(b,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===F0&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Hr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let R=v!==this.type;R&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=b.length;L<D;L++){let F=b[L],U=F.shadow;if(U===void 0){ze("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||R===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Zo){if(F.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mn(s.x,s.y,{format:nr,type:Ri,minFilter:rn,magFilter:rn,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new Ei(s.x,s.y,gn),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Ki,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt}else F.isPointLight?(U.map=new Pl(s.x),U.map.depthTexture=new sl(s.x,Zn)):(U.map=new mn(s.x,s.y),U.map.depthTexture=new Ei(s.x,s.y,Zn)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Ki,this.type===Gr?(U.map.depthTexture.compareFunction=V?ud:hd,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,M);let Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ce=0;ce<X;ce++){let se=U.getCamera(ce);if(F.isPointLight){let K=U.camera,ue=U.matrix,ge=F.distance||K.far;ge!==K.far&&(K.far=ge,K.updateProjectionMatrix()),Cl.setFromMatrixPosition(F.matrixWorld),K.position.copy(Cl),wd.copy(K.position),wd.add(aw[ce]),K.up.copy(lw[ce]),K.lookAt(wd),K.updateMatrixWorld(),ue.makeTranslation(-Cl.x,-Cl.y,-Cl.z),Wg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Wg,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(U.map),i.clear());let K=U.getViewport(ce);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),E.viewport(o)}n=U.getFrustum(ce),S(m,M,se,F,Q,this.type)}U.isPointLightShadow!==!0&&this.type===Zo&&_(U,M),U.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,A)};function _(b,m){let M=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:nr,type:Ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,M,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,M,d,x,null)}function w(b,m,M,I){let C=null,A=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)C=A;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let E=C.uuid,R=m.uuid,L=c[E];L===void 0&&(L={},c[E]=L);let D=L[R];D===void 0&&(D=C.clone(),L[R]=D,m.addEventListener("dispose",y)),C=D}if(C.visible=m.visible,C.wireframe=m.wireframe,I===Zo?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:u[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let E=i.properties.get(C);E.light=M}return C}function S(b,m,M,I,C,A){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Zo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let L=e.update(b),D=b.material;if(Array.isArray(D)){let F=L.groups;for(let U=0,G=F.length;U<G;U++){let V=F[U],X=D[V.materialIndex];if(X&&X.visible){let Q=w(b,X,I,A);b.onBeforeShadow(i,b,m,M,L,Q,V),i.renderBufferDirect(M,null,L,Q,b,V),b.onAfterShadow(i,b,m,M,L,Q,V)}}}else if(D.visible){let F=w(b,D,I,A);b.onBeforeShadow(i,b,m,M,L,F,null),i.renderBufferDirect(M,null,L,F,b,null),b.onAfterShadow(i,b,m,M,L,F,null)}}let R=b.children;for(let L=0,D=R.length;L<D;L++)S(R[L],m,M,I,C,A)}function y(b){b.target.removeEventListener("dispose",y);for(let M in c){let I=c[M],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function hw(i,e){function t(){let k=!1,$=new ht,oe=null,fe=new ht(0,0,0,0);return{setMask:function(_e){oe!==_e&&!k&&(i.colorMask(_e,_e,_e,_e),oe=_e)},setLocked:function(_e){k=_e},setClear:function(_e,be,Ke,ae,et){et===!0&&(_e*=ae,be*=ae,Ke*=ae),$.set(_e,be,Ke,ae),fe.equals($)===!1&&(i.clearColor(_e,be,Ke,ae),fe.copy($))},reset:function(){k=!1,oe=null,fe.set(-1,0,0,0)}}}function n(){let k=!1,$=!1,oe=null,fe=null,_e=null;return{setReversed:function(be){if($!==be){let Ke=e.get("EXT_clip_control");be?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),$=be;let ae=_e;_e=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(be){be?re(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(be){oe!==be&&!k&&(i.depthMask(be),oe=be)},setFunc:function(be){if($&&(be=vg[be]),fe!==be){switch(be){case qc:i.depthFunc(i.NEVER);break;case Yc:i.depthFunc(i.ALWAYS);break;case Kc:i.depthFunc(i.LESS);break;case Io:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=be}},setLocked:function(be){k=be},setClear:function(be){_e!==be&&(_e=be,$&&(be=1-be),i.clearDepth(be))},reset:function(){k=!1,oe=null,fe=null,_e=null,$=!1}}}function s(){let k=!1,$=null,oe=null,fe=null,_e=null,be=null,Ke=null,ae=null,et=null;return{setTest:function(Be){k||(Be?re(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(Be){$!==Be&&!k&&(i.stencilMask(Be),$=Be)},setFunc:function(Be,Me,nt){(oe!==Be||fe!==Me||_e!==nt)&&(i.stencilFunc(Be,Me,nt),oe=Be,fe=Me,_e=nt)},setOp:function(Be,Me,nt){(be!==Be||Ke!==Me||ae!==nt)&&(i.stencilOp(Be,Me,nt),be=Be,Ke=Me,ae=nt)},setLocked:function(Be){k=Be},setClear:function(Be){et!==Be&&(i.clearStencil(Be),et=Be)},reset:function(){k=!1,$=null,oe=null,fe=null,_e=null,be=null,Ke=null,ae=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,v=null,_=null,w=null,S=null,y=null,b=null,m=null,M=new Ae(0,0,0),I=0,C=!1,A=null,E=null,R=null,L=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=G>=2);let X=null,Q={},ce=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),K=new ht().fromArray(ce),ue=new ht().fromArray(se);function ge(k,$,oe,fe){let _e=new Uint8Array(4),be=i.createTexture();i.bindTexture(k,be),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<oe;Ke++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D($+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return be}let Ee={};Ee[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Io),$e(!1),bt(Vf),re(i.CULL_FACE),ct(Hr);function re(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function H(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ye(k,$){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[k]===$?!1:(i.bindFramebuffer(k,$),f[k]=$,!0)}function le(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function Re(k,$){let oe=p,fe=!1;if(k){oe=d.get($),oe===void 0&&(oe=[],d.set($,oe));let _e=k.textures;if(oe.length!==_e.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ke=_e.length;be<Ke;be++)oe[be]=i.COLOR_ATTACHMENT0+be;oe.length=_e.length,fe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,fe=!0);fe&&i.drawBuffers(oe)}function Oe(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let we={[Vr]:i.FUNC_ADD,[k0]:i.FUNC_SUBTRACT,[B0]:i.FUNC_REVERSE_SUBTRACT};we[z0]=i.MIN,we[G0]=i.MAX;let Qe={[H0]:i.ZERO,[V0]:i.ONE,[W0]:i.SRC_COLOR,[qf]:i.SRC_ALPHA,[J0]:i.SRC_ALPHA_SATURATE,[K0]:i.DST_COLOR,[q0]:i.DST_ALPHA,[X0]:i.ONE_MINUS_SRC_COLOR,[Yf]:i.ONE_MINUS_SRC_ALPHA,[Z0]:i.ONE_MINUS_DST_COLOR,[Y0]:i.ONE_MINUS_DST_ALPHA,[j0]:i.CONSTANT_COLOR,[$0]:i.ONE_MINUS_CONSTANT_COLOR,[Q0]:i.CONSTANT_ALPHA,[eg]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,$,oe,fe,_e,be,Ke,ae,et,Be){if(k===Hr){g===!0&&(H(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),k!==O0){if(k!==v||Be!==C){if((_!==Vr||y!==Vr)&&(i.blendEquation(i.FUNC_ADD),_=Vr,y=Vr),Be)switch(k){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case Wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wf:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}w=null,S=null,b=null,m=null,M.set(0,0,0),I=0,v=k,C=Be}return}_e=_e||$,be=be||oe,Ke=Ke||fe,($!==_||_e!==y)&&(i.blendEquationSeparate(we[$],we[_e]),_=$,y=_e),(oe!==w||fe!==S||be!==b||Ke!==m)&&(i.blendFuncSeparate(Qe[oe],Qe[fe],Qe[be],Qe[Ke]),w=oe,S=fe,b=be,m=Ke),(ae.equals(M)===!1||et!==I)&&(i.blendColor(ae.r,ae.g,ae.b,et),M.copy(ae),I=et),v=k,C=!1}function mt(k,$){k.side===St?H(i.CULL_FACE):re(i.CULL_FACE);let oe=k.side===an;$&&(oe=!oe),$e(oe),k.blending===er&&k.transparent===!1?ct(Hr):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let fe=k.stencilWrite;a.setTest(fe),fe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(k){A!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),A=k)}function bt(k){k!==D0?(re(i.CULL_FACE),k!==E&&(k===Vf?i.cullFace(i.BACK):k===U0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),E=k}function at(k){k!==R&&(U&&i.lineWidth(k),R=k)}function Dt(k,$,oe){k?(re(i.POLYGON_OFFSET_FILL),(L!==$||D!==oe)&&(L=$,D=oe,o.getReversed()&&($=-$,oe=-oe),i.polygonOffset($,oe))):H(i.POLYGON_OFFSET_FILL)}function yt(k){k?re(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function xt(k){k===void 0&&(k=i.TEXTURE0+F-1),X!==k&&(i.activeTexture(k),X=k)}function z(k,$,oe){oe===void 0&&(X===null?oe=i.TEXTURE0+F-1:oe=X);let fe=Q[oe];fe===void 0&&(fe={type:void 0,texture:void 0},Q[oe]=fe),(fe.type!==k||fe.texture!==$)&&(X!==oe&&(i.activeTexture(oe),X=oe),i.bindTexture(k,$||Ee[k]),fe.type=k,fe.texture=$)}function At(){let k=Q[X];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function q(){try{i.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function He(){try{i.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function N(){try{i.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function T(){try{i.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function W(){try{i.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function j(){try{i.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ee(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function he(k,$){u[k]!==$&&(i.pixelStorei(k,$),u[k]=$)}function pe(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function te(k){ue.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function ne(k,$){let oe=c.get($);oe===void 0&&(oe=new WeakMap,c.set($,oe));let fe=oe.get(k);fe===void 0&&(fe=i.getUniformBlockIndex($,k.name),i.uniformBlockBinding($,fe,fe),oe.set(k,fe))}function me(k,$,oe){let _e=c.get($).get(k);l[_e]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,oe),l[_e]=oe)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,Q={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,v=null,_=null,w=null,S=null,y=null,b=null,m=null,M=new Ae(0,0,0),I=0,C=!1,A=null,E=null,R=null,L=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:H,bindFramebuffer:ye,getBoundFramebuffer:le,drawBuffers:Re,useProgram:Oe,setBlending:ct,setMaterial:mt,setFlipSided:$e,setCullFace:bt,setLineWidth:at,setPolygonOffset:Dt,setScissorTest:yt,activeTexture:xt,bindTexture:z,unbindTexture:At,compressedTexImage2D:gt,compressedTexImage3D:Ct,texImage2D:W,texImage3D:j,pixelStorei:he,getParameter:ee,updateUBOMapping:ne,uniformBlockBinding:me,texStorage2D:N,texStorage3D:T,texSubImage2D:q,texSubImage3D:He,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ne,scissor:pe,viewport:te,reset:Le}}function uw(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,T){return g?new OffscreenCanvas(N,T):No("canvas")}function _(N,T,W){let j=1,ee=Ne(N);if((ee.width>W||ee.height>W)&&(j=W/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let he=Math.floor(j*ee.width),pe=Math.floor(j*ee.height);f===void 0&&(f=v(he,pe));let te=T?v(he,pe):f;return te.width=he,te.height=pe,te.getContext("2d").drawImage(N,0,0,he,pe),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+pe+")."),te}else return"data"in N&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),N;return N}function w(N){return N.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,T,W,j,ee,he=!1){if(N!==null){if(i[N]!==void 0)return i[N];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pe;j&&(pe=e.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===i.RED&&(W===i.FLOAT&&(te=i.R32F),W===i.HALF_FLOAT&&(te=i.R16F),W===i.UNSIGNED_BYTE&&(te=i.R8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),W===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.R8UI),W===i.UNSIGNED_SHORT&&(te=i.R16UI),W===i.UNSIGNED_INT&&(te=i.R32UI),W===i.BYTE&&(te=i.R8I),W===i.SHORT&&(te=i.R16I),W===i.INT&&(te=i.R32I)),T===i.RG&&(W===i.FLOAT&&(te=i.RG32F),W===i.HALF_FLOAT&&(te=i.RG16F),W===i.UNSIGNED_BYTE&&(te=i.RG8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),W===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RG8UI),W===i.UNSIGNED_SHORT&&(te=i.RG16UI),W===i.UNSIGNED_INT&&(te=i.RG32UI),W===i.BYTE&&(te=i.RG8I),W===i.SHORT&&(te=i.RG16I),W===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGB8UI),W===i.UNSIGNED_SHORT&&(te=i.RGB16UI),W===i.UNSIGNED_INT&&(te=i.RGB32UI),W===i.BYTE&&(te=i.RGB8I),W===i.SHORT&&(te=i.RGB16I),W===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),W===i.UNSIGNED_INT&&(te=i.RGBA32UI),W===i.BYTE&&(te=i.RGBA8I),W===i.SHORT&&(te=i.RGBA16I),W===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),W===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){let ne=he?qa:rt.getTransfer(ee);W===i.FLOAT&&(te=i.RGBA32F),W===i.HALF_FLOAT&&(te=i.RGBA16F),W===i.UNSIGNED_BYTE&&(te=ne===Et?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),W===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function m(N,T){let W;return N?T===null||T===Zn||T===Wr?W=i.DEPTH24_STENCIL8:T===gn?W=i.DEPTH32F_STENCIL8:T===jo&&(W=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zn||T===Wr?W=i.DEPTH_COMPONENT24:T===gn?W=i.DEPTH_COMPONENT32F:T===jo&&(W=i.DEPTH_COMPONENT16),W}function M(N,T){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nt&&N.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){let T=new WeakRef(N);n.get(N).__ref=T,p.add(T),x.register(N,T,T)}function C(N){let T=n.get(N).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function A(N){R(N.target)}function E(N){L(N.target)}function R(N){N.removeEventListener("dispose",A),C(N),F(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function L(N){N.removeEventListener("dispose",E),C(N),G(N)}function D(){for(let N of p){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):R(T))}p.clear(),u.clear()}function F(N){let T=n.get(N);if(T.__webglInit===void 0)return;let W=N.source,j=d.get(W);if(j){let ee=j[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(N),Object.keys(j).length===0&&d.delete(W)}n.remove(N)}function U(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let W=N.source,j=d.get(W);delete j[T.__cacheKey],o.memory.textures--}function G(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&R(W),N.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let he=0;he<T.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(T.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[ee]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=N.textures;for(let ee=0,he=j.length;ee<he;ee++){let pe=n.get(j[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(j[ee])}n.remove(N)}let V=0;function X(){V=0}function Q(){return V}function ce(N){V=N}function se(){let N=V;return N>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function K(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ue(N,T){let W=n.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let j=N.image;if(j===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,N,T);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function ge(N,T){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ct(W,N,T);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Ee(N,T){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ct(W,N,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function re(N,T){let W=n.get(N);if(N.version>0&&W.__version!==N.version){mt(W,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let H={[Yi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ye={[Nt]:i.NEAREST,[Jo]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},le={[hg]:i.NEVER,[fd]:i.ALWAYS,[ug]:i.LESS,[hd]:i.LEQUAL,[fg]:i.EQUAL,[ud]:i.GEQUAL,[dg]:i.GREATER,[pg]:i.NOTEQUAL};function Re(N,T){let W=T.magFilter,j=T.minFilter;if(T.type===gn&&T.format!==Ki&&T.format!==ts&&e.has("OES_texture_float_linear")===!1&&((W!==Nt||j!==Nt&&j!==Jo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Nt,j=j!==Nt&&j!==rn&&T.mipmaps.length>0?Jo:Nt),i.texParameteri(N,i.TEXTURE_WRAP_S,H[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,H[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,H[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ye[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ye[j]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==yl&&T.minFilter!==es||T.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(N,T){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",A),I(T));let j=T.source,ee=d.get(j);ee===void 0&&(ee={},d.set(j,ee));let he=K(T);if(he!==N.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ee[he].usedTimes++;let pe=ee[N.__cacheKey];pe!==void 0&&(ee[N.__cacheKey].usedTimes--,pe.usedTimes===0&&U(T)),N.__cacheKey=he,N.__webglTexture=ee[he].texture}return W}function we(N,T,W){return Math.floor(Math.floor(N/W)/T)}function Qe(N,T,W,j){let he=N.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,j,T.data);else{he.sort((Le,k)=>Le.start-k.start);let pe=0;for(let Le=1;Le<he.length;Le++){let k=he[pe],$=he[Le],oe=k.start+k.count,fe=we($.start,T.width,4),_e=we(k.start,T.width,4);$.start<=oe+1&&fe===_e&&we($.start+$.count-1,T.width,4)===fe?k.count=Math.max(k.count,$.start+$.count-k.start):(++pe,he[pe]=$)}he.length=pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Le=0,k=he.length;Le<k;Le++){let $=he[Le],oe=Math.floor($.start/4),fe=Math.ceil($.count/4),_e=oe%T.width,be=Math.floor(oe/T.width),Ke=fe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,_e,be,Ke,ae,W,j,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ct(N,T,W){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let ee=Oe(N,T),he=T.source;t.bindTexture(j,N.__webglTexture,i.TEXTURE0+W);let pe=n.get(he);if(he.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),et=T.colorSpace===Rs?null:rt.getPrimaries(T.colorSpace),Be=T.colorSpace===Rs||ae===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=_(T.image,!1,s.maxTextureSize);ne=Te(T,ne);let me=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),k=b(T.internalFormat,me,Le,T.normalized,T.colorSpace,T.isVideoTexture);Re(j,T);let $,oe=T.mipmaps,fe=T.isVideoTexture!==!0,_e=pe.__version===void 0||ee===!0,be=he.dataReady,Ke=M(T,ne);if(T.isDepthTexture)k=m(T.format===ts,T.type),_e&&(fe?t.texStorage2D(i.TEXTURE_2D,1,k,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,k,ne.width,ne.height,0,me,Le,null));else if(T.isDataTexture)if(oe.length>0){fe&&_e&&t.texStorage2D(i.TEXTURE_2D,Ke,k,oe[0].width,oe[0].height);for(let ae=0,et=oe.length;ae<et;ae++)$=oe[ae],fe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,Le,$.data):t.texImage2D(i.TEXTURE_2D,ae,k,$.width,$.height,0,me,Le,$.data);T.generateMipmaps=!1}else fe?(_e&&t.texStorage2D(i.TEXTURE_2D,Ke,k,ne.width,ne.height),be&&Qe(T,ne,me,Le)):t.texImage2D(i.TEXTURE_2D,0,k,ne.width,ne.height,0,me,Le,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,k,oe[0].width,oe[0].height,ne.depth);for(let ae=0,et=oe.length;ae<et;ae++)if($=oe[ae],T.format!==zn)if(me!==null)if(fe){if(be)if(T.layerUpdates.size>0){let Be=Md($.width,$.height,T.format,T.type);for(let Me of T.layerUpdates){let nt=$.data.subarray(Me*Be/$.data.BYTES_PER_ELEMENT,(Me+1)*Be/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Me,$.width,$.height,1,me,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,ne.depth,me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,k,$.width,$.height,ne.depth,0,$.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,ne.depth,me,Le,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,k,$.width,$.height,ne.depth,0,me,Le,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&_e&&t.texStorage2D(i.TEXTURE_2D,Ke,k,oe[0].width,oe[0].height);for(let ae=0,et=oe.length;ae<et;ae++)$=oe[ae],T.format!==zn?me!==null?fe?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,k,$.width,$.height,0,$.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,Le,$.data):t.texImage2D(i.TEXTURE_2D,ae,k,$.width,$.height,0,me,Le,$.data)}else if(T.isDataArrayTexture)if(fe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,k,ne.width,ne.height,ne.depth),be)if(T.layerUpdates.size>0){let ae=Md(ne.width,ne.height,T.format,T.type);for(let et of T.layerUpdates){let Be=ne.data.subarray(et*ae/ne.data.BYTES_PER_ELEMENT,(et+1)*ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ne.width,ne.height,1,me,Le,Be)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Le,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ne.width,ne.height,ne.depth,0,me,Le,ne.data);else if(T.isData3DTexture)fe?(_e&&t.texStorage3D(i.TEXTURE_3D,Ke,k,ne.width,ne.height,ne.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Le,ne.data)):t.texImage3D(i.TEXTURE_3D,0,k,ne.width,ne.height,ne.depth,0,me,Le,ne.data);else if(T.isFramebufferTexture){if(_e)if(fe)t.texStorage2D(i.TEXTURE_2D,Ke,k,ne.width,ne.height);else{let ae=ne.width,et=ne.height;for(let Be=0;Be<Ke;Be++)t.texImage2D(i.TEXTURE_2D,Be,k,ae,et,0,me,Le,null),ae>>=1,et>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ae){ae.appendChild(ne),u.add(T),ae.onpaint=nt=>{let $t=nt.changedElements;for(let yi of u)$t.includes(yi.image)&&(yi.needsUpdate=!0)},ae.requestPaint();return}let et;try{et=ae.getElementImageDefaultSize(ne)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ae.requestPaint();return}let Be=Math.ceil(et.width),Me=Math.ceil(et.height);if(Be===0||Me===0)return;(_e||N.__width!==Be||N.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Be,N.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:Be,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(fe&&_e){let ae=Ne(oe[0]);t.texStorage2D(i.TEXTURE_2D,Ke,k,ae.width,ae.height)}for(let ae=0,et=oe.length;ae<et;ae++)$=oe[ae],fe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me,Le,$):t.texImage2D(i.TEXTURE_2D,ae,k,me,Le,$);T.generateMipmaps=!1}else if(fe){if(_e){let ae=Ne(ne);t.texStorage2D(i.TEXTURE_2D,Ke,k,ae.width,ae.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Le,ne)}else t.texImage2D(i.TEXTURE_2D,0,k,me,Le,ne);w(T)&&T.mipmapsAutoUpdate===!0&&S(j),pe.__version=he.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function mt(N,T,W){if(T.image.length!==6)return;let j=Oe(N,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let he=n.get(ee);if(ee.version!==he.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let pe=rt.getPrimaries(rt.workingColorSpace),te=T.colorSpace===Rs?null:rt.getPrimaries(T.colorSpace),ne=T.colorSpace===Rs||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,Le=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Me=0;Me<6;Me++)!me&&!Le?k[Me]=_(T.image[Me],!0,s.maxCubemapSize):k[Me]=Le?T.image[Me].image:T.image[Me],k[Me]=Te(T,k[Me]);let $=k[0],oe=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),_e=b(T.internalFormat,oe,fe,T.normalized,T.colorSpace),be=T.isVideoTexture!==!0,Ke=he.__version===void 0||j===!0,ae=ee.dataReady,et=M(T,$);Re(i.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(_e=m(T.format===ts,T.type),Ke)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,$.width,$.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,$.width,$.height,0,oe,fe,null)}else if(me){be&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,_e,$.width,$.height);for(let Me=0;Me<6;Me++){Be=k[Me].mipmaps;for(let nt=0;nt<Be.length;nt++){let $t=Be[nt];T.format!==zn?oe!==null?be?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,$t.width,$t.height,oe,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,_e,$t.width,$t.height,0,$t.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,$t.width,$t.height,oe,fe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,_e,$t.width,$t.height,0,oe,fe,$t.data)}}}else{if(Be=T.mipmaps,be&&Ke){Be.length>0&&et++;let Me=Ne(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,_e,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Le){be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,k[Me].width,k[Me].height,oe,fe,k[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,k[Me].width,k[Me].height,0,oe,fe,k[Me].data);for(let nt=0;nt<Be.length;nt++){let yi=Be[nt].image[Me].image;be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,yi.width,yi.height,oe,fe,yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,_e,yi.width,yi.height,0,oe,fe,yi.data)}}else{be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,oe,fe,k[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,oe,fe,k[Me]);for(let nt=0;nt<Be.length;nt++){let $t=Be[nt];be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,oe,fe,$t.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,_e,oe,fe,$t.image[Me])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),he.__version=ee.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function $e(N,T,W,j,ee,he){let pe=r.convert(W.format,W.colorSpace),te=r.convert(W.type),ne=b(W.internalFormat,pe,te,W.normalized,W.colorSpace),me=n.get(T),Le=n.get(W);if(Le.__renderTarget=T,!me.__hasExternalTextures){let k=Math.max(1,T.width>>he),$=Math.max(1,T.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,ne,k,$,T.depth,0,pe,te,null):t.texImage2D(ee,he,ne,k,$,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,Le.__webglTexture,0,Ct(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,Le.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(N,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let j=T.depthTexture,ee=j&&j.isDepthTexture?j.type:null,he=m(T.stencilBuffer,ee),pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(T),he,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(T),he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,N)}else{let j=T.textures;for(let ee=0;ee<j.length;ee++){let he=j[ee],pe=r.convert(he.format,he.colorSpace),te=r.convert(he.type),ne=b(he.internalFormat,pe,te,he.normalized,he.colorSpace);q(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(T),ne,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(T),ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ne,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(N,T,W){let j=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let he=j?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),j?re(T.depthTexture,0):ue(T.depthTexture,0);let pe=ee.__webglTexture,te=Ct(T),ne=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,me=T.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,pe,0);else if(T.depthTexture.format===ts)q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(N){let T=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let j=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=j}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let j=0;j<6;j++)at(T.__webglFramebuffer[j],N,j);else N.texture.mipmaps.length>0?at(T.__webglFramebuffer[0],N,0):at(T.__webglFramebuffer,N,0);else if(W){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),bt(T.__webglDepthbuffer[j],N,!1);else{let ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),bt(T.__webglDepthbuffer,N,!1);else{let ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(N,T,W){let j=n.get(N);T!==void 0&&$e(j.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Dt(N)}function xt(N){let T=N.texture,W=n.get(N),j=n.get(T);N.addEventListener("dispose",E),I(N);let ee=N.textures,he=N.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,o.memory.textures++),he){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ne=0;ne<T.mipmaps.length;ne++)W.__webglFramebuffer[te][ne]=i.createFramebuffer()}else W.__webglFramebuffer[te]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[te]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,ne=ee.length;te<ne;te++){let me=n.get(ee[te]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&q(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<ee.length;te++){let ne=ee[te];W.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let me=r.convert(ne.format,ne.colorSpace),Le=r.convert(ne.type),k=b(ne.internalFormat,me,Le,ne.normalized,ne.colorSpace,N.isXRRenderTarget===!0),$=Ct(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,k,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,W.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Re(i.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)$e(W.__webglFramebuffer[te][ne],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else $e(W.__webglFramebuffer[te],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let te=0,ne=ee.length;te<ne;te++){let me=ee[te],Le=n.get(me),k=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Le.__webglTexture),Re(k,me),$e(W.__webglFramebuffer,N,me,i.COLOR_ATTACHMENT0+te,k,0),w(me)&&S(k)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,j.__webglTexture),Re(te,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)$e(W.__webglFramebuffer[ne],N,T,i.COLOR_ATTACHMENT0,te,ne);else $e(W.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,te,0);w(T)?S(te):T.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Dt(N)}function z(N){let T=N.textures;for(let W=0,j=T.length;W<j;W++){let ee=T[W];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let he=y(N),pe=n.get(ee).__webglTexture;t.bindTexture(he,pe),S(he),t.unbindTexture()}}}let At=[];function gt(N){if(N.samples>0){if(q(N)===!1){let T=N.textures,W=N.width,j=N.height,ee=i.COLOR_BUFFER_BIT,he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(N),te=T.length>1;if(te)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<T.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Le=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,ee,i.NEAREST),l===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&At.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Le=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ct(N){return Math.min(s.maxSamples,N.samples)}function q(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Te(N,T){let W=N.colorSpace,j=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Nn&&W!==Rs&&(rt.getTransfer(W)===Et?(j!==zn||ee!==Bn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),T}function Ne(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=X,this.getTextureUnits=Q,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=ge,this.setTexture3D=Ee,this.setTextureCube=re,this.rebindTextures=yt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=q,this.dispose=D}function fw(i,e){function t(n,s=Rs){let r,o=rt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===_h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===jo)return i.UNSIGNED_SHORT;if(n===yh)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===ld)return i.RGB;if(n===zn)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===Sh)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===wh)return i.RG_INTEGER;if(n===Th)return i.RGBA_INTEGER;if(n===_l||n===bl||n===Ml||n===Sl)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ah||n===Eh||n===Rh||n===Ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ih||n===Ph||n===Lh||n===Nh||n===Dh||n===wl||n===Uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ih||n===Ph)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nh)return r.COMPRESSED_R11_EAC;if(n===Dh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wl)return r.COMPRESSED_RG11_EAC;if(n===Uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fh||n===Oh||n===kh||n===Bh||n===zh||n===Gh||n===Hh||n===Vh||n===Wh||n===Xh||n===qh||n===Yh||n===Kh||n===Zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jh||n===jh||n===$h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jh)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qh||n===eu||n===Tl||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:dw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ld,v={},_=t.getContextAttributes(),w=null,S=null,y=[],b=[],m=new Fe,M=null,I=null,C=new sn;C.viewport=new ht;let A=new sn;A.viewport=new ht;let E=[C,A],R=new mh,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=y[K];return ue===void 0&&(ue=new Fo,y[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=y[K];return ue===void 0&&(ue=new Fo,y[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=y[K];return ue===void 0&&(ue=new Fo,y[K]=ue),ue.getHandSpace()};function F(K){let ue=b.indexOf(K.inputSource);if(ue===-1)return;let ge=y[ue];ge!==void 0&&(ge.update(K.inputSource,K.frame,c||o),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let K=0;K<y.length;K++){let ue=b[K];ue!==null&&(b[K]=null,y[K].disconnect(ue))}L=null,D=null,g.reset();for(let K in v)delete v[K];if(e.setRenderTarget(w),d=null,f=null,u=null,s=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?ts:Ki,Ee=_.stencil?Wr:Zn);let H={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(H),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mn(f.textureWidth,f.textureHeight,{format:zn,type:Bn,depthTexture:new Ei(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new mn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(K){for(let ue=0;ue<K.removed.length;ue++){let ge=K.removed[ue],Ee=b.indexOf(ge);Ee>=0&&(b[Ee]=null,y[Ee].disconnect(ge))}for(let ue=0;ue<K.added.length;ue++){let ge=K.added[ue],Ee=b.indexOf(ge);if(Ee===-1){for(let H=0;H<y.length;H++)if(H>=b.length){b.push(ge),Ee=H;break}else if(b[H]===null){b[H]=ge,Ee=H;break}if(Ee===-1)break}let re=y[Ee];re&&re.connect(ge)}}function V(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ue=K.near,ge=K.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),R.near=A.near=C.near=ue,R.far=A.far=C.far=ge,(L!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=K.layers.mask|6,C.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Ee=K.parent,re=R.cameras;V(R,Ee);for(let H=0;H<re.length;H++)V(re[H],Ee);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),X(K,R,Ee)};function X(K,ue,ge){ge===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(K){return v[K]};let Q=null;function ce(K,ue){if(h=ue.getViewerPose(c||o),p=ue,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ee=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,Ee=!0);for(let le=0;le<ge.length;le++){let Re=ge[le],Oe=null;if(d!==null)Oe=d.getViewport(Re);else{let Qe=u.getViewSubImage(f,Re);Oe=Qe.viewport,le===0&&(e.setRenderTargetTextures(S,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(S))}let we=E[le];we===void 0&&(we=new sn,we.layers.enable(le),we.viewport=new ht,E[le]=we),we.matrix.fromArray(Re.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Re.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),le===0&&(R.matrix.copy(we.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ee===!0&&R.cameras.push(we)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let le=u.getDepthInformation(ge[0]);le&&le.isValid&&le.texture&&g.init(le,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let le=0;le<ge.length;le++){let Re=ge[le].camera;if(Re){let Oe=v[Re];Oe||(Oe=new rl,v[Re]=Oe);let we=u.getCameraImage(Re);Oe.sourceTexture=we}}}}for(let ge=0;ge<y.length;ge++){let Ee=b[ge],re=y[ge];Ee!==null&&re!==void 0&&re.update(Ee,ue,c||o)}Q&&Q(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let se=new Xg;se.setAnimationLoop(ce),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},mw=new qe,tx=new Je;tx.set(-1,0,0,0,1,0,0,0,1);function gw(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,yd(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,_,w,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),u(g,v)):v.isMeshPhongMaterial?(r(g,v),h(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&d(g,v,S)):v.isMeshMatcapMaterial?(r(g,v),p(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),x(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,_,w):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===an&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===an&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let _=e.get(v),w=_.envMap,S=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tx),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,_,w){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*_,g.scale.value=w*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function u(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function d(g,v,_){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===an&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,v){v.matcap&&(g.matcap.value=v.matcap)}function x(g,v){let _=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xw(i,e,t,n){let s={},r={};function o(_,w){let S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,w){let S=s[_.id];S===void 0&&(p(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let y=w.program;n.updateUBOMapping(_,y);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let w=i.createBuffer(),S=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],S=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,m=S.length;b<m;b++){let M=S[b];if(Array.isArray(M))for(let I=0,C=M.length;I<C;I++)h(M[I],b,I,y);else h(M,b,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,S,y){if(f(_,w,S,y)===!0){let b=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let I=0;I<m.length;I++){let C=m[I],A=x(C,!0);u(C,_.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function f(_,w,S,y){let b=_.value,m=w+"_"+S;if(Array.isArray(b)){y[m]===void 0&&(y[m]=[]);let M=y[m],I=!1;for(let C=0;C<b.length;C++)d(b[C],M,C)===!0&&(I=!0);return I}return d(b,y,m)}function d(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{let y=w[S];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function p(_){let w=_.uniforms,S=0,y=16;for(let m=0,M=w.length;m<M;m++){let I=Array.isArray(w[m])?w[m]:[w[m]];for(let C=0,A=I.length;C<A;C++){let E=I[C],R=Array.isArray(E.value)?E.value:[E.value],L=Array.isArray(w[m])||Array.isArray(E.value),D=S;for(let U=0,G=R.length;U<G;U++){let V=R[U],X=x(V,L),Q=S%y,ce=Q%X.boundary,se=Q+ce;S+=ce,se!==0&&y-se<X.storage&&(S+=y-se),U===0&&(D=S),S+=X.storage}let F=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new F((S-D)/Float32Array.BYTES_PER_ELEMENT),E.__offset=D}}let b=S%y;return b>0&&(S+=y-b),_.__size=S,_.__cache={},this}function x(_,w){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let w=_.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function v(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:v}}var vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function yw(){return is===null&&(is=new Js(vw,16,16,nr,Ri),is.name="DFG_LUT",is.minFilter=rn,is.magFilter=rn,is.wrapS=ri,is.wrapT=ri,is.generateMipmaps=!1,is.needsUpdate=!0),is}var hu=class{constructor(e={}){let{canvas:t=mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([Th,wh,Sh]),v=new Set([Bn,Zn,jo,Wr,_h,bh]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,b=null,m=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,E=null,R=null,L=null,D=null;this._outputColorSpace=Kt;let F=0,U=0,G=null,V=-1,X=null,Q=new ht,ce=new ht,se=null,K=new Ae(0),ue=0,ge=t.width,Ee=t.height,re=1,H=null,ye=null,le=new ht(0,0,ge,Ee),Re=new ht(0,0,ge,Ee),Oe=!1,we=new li,Qe=new nh,ct=!1,mt=!1,$e=new qe,bt=new O,at=new ht,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function xt(){return G===null?re:1}let z=n;function At(P,B){return t.getContext(P,B)}let gt,Ct,q,He,Te,Ne,N,T,W,j,ee,he,pe,te,ne,me,Le,k,$,oe,fe,_e,be;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let B="webgl2";if(z=At(B,P),z===null)throw At(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(P){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Xe("WebGLRenderer: "+P.message),P}function Ke(){gt=new IM(z),gt.init(),fe=new fw(z,gt),Ct=new yM(z,gt,e,fe),q=new hw(z,gt),Ct.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),R=z.createFramebuffer(),L=z.createFramebuffer(),D=z.createFramebuffer(),He=new NM(z),Te=new JS,Ne=new uw(z,gt,q,Te,Ct,fe,He),N=new CM(C),T=new Ly(z),_e=new xM(z,T),W=new PM(z,T,He,_e),j=new UM(z,W,T,_e,He),k=new DM(z,Ct,Ne),ne=new _M(Te),ee=new ZS(C,N,gt,Ct,_e,ne),he=new gw(C,Te),pe=new $S,te=new sw(gt),Le=new gM(C,N,q,j,p,l),me=new cw(C,j,Ct),be=new xw(z,He,Ct,q),$=new vM(z,gt,He),oe=new LM(z,gt,He),He.programs=ee.programs,C.capabilities=Ct,C.extensions=gt,C.properties=Te,C.renderLists=pe,C.shadowMap=me,C.state=q,C.info=He}x!==Bn&&(I=new OM(x,t.width,t.height,a,s,r));let ae=new Nd(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(P){P===void 0||P===re||(re=P,this.setSize(ge,Ee,!1))},this.getSize=function(P){return P.set(ge,Ee)},this.setSize=function(P,B,J=!0){if(ae.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=P,Ee=B,t.width=Math.floor(P*re),t.height=Math.floor(B*re),J===!0&&(t.style.width=P+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(ge*re,Ee*re).floor()},this.setDrawingBufferSize=function(P,B,J){ge=P,Ee=B,re=J,t.width=Math.floor(P*J),t.height=Math.floor(B*J),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,B)},this.setEffects=function(P){if(x===Bn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let B=0;B<P.length;B++)if(P[B].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Q)},this.getViewport=function(P){return P.copy(le)},this.setViewport=function(P,B,J,Y){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,B,J,Y),q.viewport(Q.copy(le).multiplyScalar(xt()).round())},this.getScissor=function(P){return P.copy(Re)},this.setScissor=function(P,B,J,Y){P.isVector4?Re.set(P.x,P.y,P.z,P.w):Re.set(P,B,J,Y),q.scissor(ce.copy(Re).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(P){q.setScissorTest(Oe=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){ye=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,J=!0){let Y=0;if(P){let Z=!1;if(G!==null){let xe=G.texture.format;Z=g.has(xe)}if(Z){let xe=G.texture.type,De=v.has(xe),ve=Le.getClearColor(),Ce=Le.getClearAlpha(),Ve=ve.r,Ze=ve.g,ut=ve.b;De?(_[0]=Ve,_[1]=Ze,_[2]=ut,_[3]=Ce,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=Ve,w[1]=Ze,w[2]=ut,w[3]=Ce,z.clearBufferiv(z.COLOR,0,w))}else Y|=z.COLOR_BUFFER_BIT}B&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),E=P},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I!==null&&I.dispose(),Le.dispose(),pe.dispose(),te.dispose(),Ne.dispose(),Te.dispose(),N.dispose(),j.dispose(),W.dispose(),_e.dispose(),be.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qp),ae.removeEventListener("sessionend",em),pr.stop()};function et(P){P.preventDefault(),Ya("WebGLRenderer: Context Lost."),A=!0}function Be(){Ya("WebGLRenderer: Context Restored."),A=!1;let P=He.autoReset,B=me.enabled,J=me.autoUpdate,Y=me.needsUpdate,Z=me.type;Ke(),He.autoReset=P,me.enabled=B,me.autoUpdate=J,me.needsUpdate=Y,me.type=Z}function Me(P){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function nt(P){let B=P.target;B.removeEventListener("dispose",nt),$t(B)}function $t(P){yi(P),Te.remove(P)}function yi(P){let B=Te.get(P).programs;B!==void 0&&(B.forEach(function(J){ee.releaseProgram(J)}),(P.isShaderMaterial||P.isNodeMaterial)&&ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,J,Y,Z,xe){B===null&&(B=Dt);let De=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=hv(P,B,J,Y,Z);q.setMaterial(Y,De);let Ce=J.index,Ve=1;if(Y.wireframe===!0){if(Ce=W.getWireframeAttribute(J),Ce===void 0)return;Ve=2}let Ze=J.drawRange,ut=J.attributes.position,ke=Ze.start*Ve,lt=(Ze.start+Ze.count)*Ve;xe!==null&&(ke=Math.max(ke,xe.start*Ve),lt=Math.min(lt,(xe.start+xe.count)*Ve)),Ce!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Ce.count)):ut!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ut.count));let qt=lt-ke;if(qt<0||qt===1/0)return;_e.setup(Z,Y,ve,J,Ce);let Lt,Pt=$;if(Ce!==null&&(Lt=T.get(Ce),Pt=oe,Pt.setIndex(Lt)),Z.isMesh)Y.wireframe===!0?(q.setLineWidth(Y.wireframeLinewidth*xt()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(Z.isLine){let _n=Y.linewidth;_n===void 0&&(_n=1),q.setLineWidth(_n*xt()),Z.isLineSegments?Pt.setMode(z.LINES):Z.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else Z.isPoints?Pt.setMode(z.POINTS):Z.isSprite&&Pt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let _n=Z._multiDrawStarts,Ue=Z._multiDrawCounts,Pn=Z._multiDrawCount,Mt=Ce?T.get(Ce).bytesPerElement:1,mr=Te.get(Y).currentProgram.getUniforms();for(let bn=0;bn<Pn;bn++)mr.setValue(z,"_gl_DrawID",bn),Pt.render(_n[bn]/Mt,Ue[bn])}else if(Z.isInstancedMesh)Pt.renderInstances(ke,qt,Z.count);else if(J.isInstancedBufferGeometry){let _n=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,_n);Pt.renderInstances(ke,qt,Ue)}else Pt.render(ke,qt)};function $p(P,B,J,Y){E!==null&&P.isNodeMaterial&&E.setObject(Y,P),ct===!0&&ne.setState(P,J,!1),P.transparent===!0&&P.side===St&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,Ma(P,B,Y),P.side=$i,P.needsUpdate=!0,Ma(P,B,Y),P.side=St):Ma(P,B,Y)}this.compile=function(P,B,J=null){J===null&&(J=P),E!==null&&E.renderStart(P,B,J),b=te.get(J),b.init(B),M.push(b),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),P!==J&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),E!==null&&E.updateLights(b.state.lightsArray),mt=this.localClippingEnabled,ct=ne.init(this.clippingPlanes,mt),ct===!0&&ne.setGlobalState(this.clippingPlanes,B),E!==null&&me.render(b.state.shadowsArray,J,B);let Y=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){let ve=xe[De];$p(ve,J,B,Z),Y.add(ve)}else $p(xe,J,B,Z),Y.add(xe)}),b=M.pop(),E!==null&&E.renderEnd(),Y},this.compileAsync=function(P,B,J=null){let Y=this.compile(P,B,J);return new Promise(Z=>{function xe(){if(Y.forEach(function(De){let Ce=Te.get(De).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(De)}),Y.size===0){Z(P);return}setTimeout(xe,10)}gt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Wu=null;function lv(P){Wu&&Wu(P)}function Qp(){pr.stop()}function em(){pr.start()}let pr=new Xg;pr.setAnimationLoop(lv),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(P){Wu=P,ae.setAnimationLoop(P),P===null?pr.stop():pr.start()},ae.addEventListener("sessionstart",Qp),ae.addEventListener("sessionend",em),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;E!==null&&E.renderStart(P,B);let J=ae.enabled===!0&&ae.isPresenting===!0,Y=I!==null&&(G===null||J)&&I.begin(C,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,B,G),b=te.get(P,M.length),b.init(B),b.state.textureUnits=Ne.getTextureUnits(),M.push(b),$e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Qe.setFromArrayCamera(B):we.setFromProjectionMatrix($e,oi,B.reversedDepth),mt=this.localClippingEnabled,ct=ne.init(this.clippingPlanes,mt),y=pe.get(P,m.length),y.init(),m.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&Xu(De,B,-1/0,C.sortObjects)}Xu(P,B,0,C.sortObjects),y.finish(),E!==null&&E.updateLights(b.state.lightsArray),C.sortObjects===!0&&y.sort(H,ye),yt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,yt&&Le.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ne.beginShadows();let Z=b.state.shadowsArray;if(me.render(Z,P,B),ct===!0&&ne.endShadows(),(Y&&I.hasRenderPass())===!1){let De=y.opaque,ve=y.transmissive;if(b.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(ve.length>0)for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++){let ut=Ce[Ve];nm(De,ve,P,ut)}yt&&Le.render(P);for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++){let ut=Ce[Ve];tm(y,P,ut,ut.viewport)}}else ve.length>0&&nm(De,ve,P,B),yt&&Le.render(P),tm(y,P,B)}G!==null&&U===0&&(Ne.updateMultisampleRenderTarget(G),Ne.updateRenderTargetMipmap(G)),Y&&I.end(C),P.isScene===!0&&P.onAfterRender(C,P,B),_e.resetDefaultState(),V=-1,X=null,M.pop(),M.length>0?(b=M[M.length-1],Ne.setTextureUnits(b.state.textureUnits),ct===!0&&ne.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,E!==null&&E.renderEnd()};function Xu(P,B,J,Y){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let De=B.isArrayCamera?Qe:we;if(!P.frustumCulled||P.intersectsFrustum(De)){Y&&at.setFromMatrixPosition(P.matrixWorld).applyMatrix4($e);let ve=j.update(P),Ce=P.material;Ce.visible&&y.push(P,ve,Ce,J,at.z,null,B)}}else if(P.isMesh||P.isLine||P.isPoints){let De=B.isArrayCamera?Qe:we;if(!P.frustumCulled||P.intersectsFrustum(De)){let ve=j.update(P),Ce=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),at.copy(P.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),at.copy(ve.boundingSphere.center)),at.applyMatrix4(P.matrixWorld).applyMatrix4($e)),Array.isArray(Ce)){let Ve=ve.groups;for(let Ze=0,ut=Ve.length;Ze<ut;Ze++){let ke=Ve[Ze],lt=Ce[ke.materialIndex];lt&&lt.visible&&y.push(P,ve,lt,J,at.z,ke,B)}}else Ce.visible&&y.push(P,ve,Ce,J,at.z,null,B)}}}let xe=P.children;for(let De=0,ve=xe.length;De<ve;De++)Xu(xe[De],B,J,Y)}function tm(P,B,J,Y){let{opaque:Z,transmissive:xe,transparent:De}=P;b.setupLightsView(J),ct===!0&&ne.setGlobalState(C.clippingPlanes,J),Y&&q.viewport(Q.copy(Y)),Z.length>0&&Ql(Z,B,J),xe.length>0&&Ql(xe,B,J),De.length>0&&Ql(De,B,J),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function nm(P,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let ke=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new mn(1,1,{generateMipmaps:!0,type:ke?Ri:Bn,minFilter:es,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let xe=b.state.transmissionRenderTarget[Y.id],De=Y.viewport||Q;xe.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(K),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),yt&&Le.render(J);let Ze=C.toneMapping;C.toneMapping=Qi;let ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ct===!0&&ne.setGlobalState(C.clippingPlanes,Y),Ql(P,J,Y),Ne.updateMultisampleRenderTarget(xe),Ne.updateRenderTargetMipmap(xe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,qt=B.length;lt<qt;lt++){let Lt=B[lt],{object:Pt,geometry:_n,material:Ue,group:Pn}=Lt;if(Ue.side===St&&Pt.layers.test(Y.layers)){let Mt=Ue.side;Ue.side=an,Ue.needsUpdate=!0,im(Pt,J,Y,_n,Ue,Pn),Ue.side=Mt,Ue.needsUpdate=!0,ke=!0}}ke===!0&&(Ne.updateMultisampleRenderTarget(xe),Ne.updateRenderTargetMipmap(xe))}C.setRenderTarget(ve,Ce,Ve),C.setClearColor(K,ue),ut!==void 0&&(Y.viewport=ut),C.toneMapping=Ze}function Ql(P,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,xe=P.length;Z<xe;Z++){let De=P[Z],{object:ve,geometry:Ce,group:Ve}=De,Ze=De.material;Ze.allowOverride===!0&&Y!==null&&(Ze=Y),ve.layers.test(J.layers)&&im(ve,B,J,Ce,Ze,Ve)}}function im(P,B,J,Y,Z,xe){E!==null&&Z.isNodeMaterial&&E.setObject(P,Z),P.onBeforeRender(C,B,J,Y,Z,xe),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(C,B,J,Y,P,xe),Z.transparent===!0&&Z.side===St&&Z.forceSinglePass===!1?(Z.side=an,Z.needsUpdate=!0,C.renderBufferDirect(J,B,Y,Z,P,xe),Z.side=$i,Z.needsUpdate=!0,C.renderBufferDirect(J,B,Y,Z,P,xe),Z.side=St):C.renderBufferDirect(J,B,Y,Z,P,xe),P.onAfterRender(C,B,J,Y,Z,xe)}function sm(P){let B=0;for(let J of P)J.texture!==null&&B++;return B}function Ma(P,B,J){B.isScene!==!0&&(B=Dt);let Y=Te.get(P),Z=b.state.lights,xe=b.state.shadowsArray,De=Z.state.version,ve=ee.getParameters(P,Z.state,xe,B,J,b.state.lightProbeGridArray),Ce=ee.getProgramCacheKey(ve),Ve=Y.programs;Y.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Ze=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Y.envMap=N.get(P.envMap||Y.environment,Ze),Y.envMapRotation=Y.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Ve===void 0&&(P.addEventListener("dispose",nt),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let ut=Ve.get(Ce);if(ut!==void 0){if(Y.currentProgram===ut&&Y.lightsStateVersion===De)return om(P,ve),ut}else ve.uniforms=ee.getUniforms(P),E!==null&&P.isNodeMaterial&&E.build(P,J,ve),P.onBeforeCompile(ve,C),ut=ee.acquireProgram(ve,Ce),Ve.set(Ce,ut),Y.uniforms=ve.uniforms;let ke=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ke.clippingPlanes=ne.uniform),om(P,ve),Y.needsLights=fv(P),Y.lightsStateVersion=De,Y.needsLights&&(ke.ambientLightColor.value=Z.state.ambient,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=sm(b.state.lightProbeGridArray),Y.currentProgram=ut,Y.uniformsList=null,ut}function cv(P,B,J,Y,Z){let xe=Te.get(P),De=xe.currentProgram.id+","+Y+","+Z,ve=xe.programVariants.get(De);return ve===void 0?(ve=Ma(P,B,J),xe.programVariants.set(De,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=Z),ve}function rm(P){if(P.uniformsList===null){let B=P.currentProgram.getUniforms();P.uniformsList=Qo.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function om(P,B){let J=Te.get(P);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function hv(P,B,J,Y,Z){B.isScene!==!0&&(B=Dt),Ne.resetTextureUnits();let xe=B.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,ve=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:rt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=N.get(Y.envMap||De,Ce),Ze=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ut=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!J.morphAttributes.position,lt=!!J.morphAttributes.normal,qt=!!J.morphAttributes.color,Lt=Qi;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Lt=C.toneMapping);let Pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_n=Pt!==void 0?Pt.length:0,Ue=Te.get(Y),Pn=b.state.lights;if(ct===!0&&(mt===!0||P!==X)){let Ut=P===X&&Y.id===V;ne.setState(Y,P,Ut)}let Mt=!1,mr=!1;Y.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Pn.state.version||Z.isBatchedMesh&&Ue.batching===!1||!Z.isBatchedMesh&&Ue.batching===!0||Z.isBatchedMesh&&Ue.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ue.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ue.instancing===!1||!Z.isInstancedMesh&&Ue.instancing===!0||Z.isSkinnedMesh&&Ue.skinning===!1||!Z.isSkinnedMesh&&Ue.skinning===!0||Z.isInstancedMesh&&Ue.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ue.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ue.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ue.instancingMorph===!1&&Z.morphTexture!==null||Ue.envMap!==Ve||Y.fog===!0&&Ue.fog!==xe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==ut||Ue.morphTargets!==ke||Ue.morphNormals!==lt||Ue.morphColors!==qt||Ue.morphTargetsCount!==_n||Ue.numLightProbeGrids!==sm(b.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==ve||Ue.toneMapping!==Lt)&&(mr=!0):(Mt=!0,Ue.__version=Y.version);let bn=Ue.currentProgram;(Mt===!0||mr===!0)&&(bn=mr===!0?cv(Y,B,Z,ve,Lt):Ma(Y,B,Z),E&&Y.isNodeMaterial&&E.onUpdateProgram(Y,bn,Ue));let ec=!1,Gs=!1,gr=!1,vt=bn.getUniforms(),hn=Ue.uniforms;if(q.useProgram(bn.program)&&(ec=!0,Gs=!0,gr=!0),Y.id!==V&&(V=Y.id,Gs=!0),ec||X!==P){q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),vt.setValue(z,"projectionMatrix",P.projectionMatrix),vt.setValue(z,"viewMatrix",P.matrixWorldInverse);let en=vt.map.cameraPosition;en!==void 0&&en.setValue(z,bt.setFromMatrixPosition(P.matrixWorld)),Ct.logarithmicDepthBuffer&&vt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,Gs=!0,gr=!0)}if(Ue.needsLights&&(Pn.state.sunShadowMap.length>0&&vt.setValue(z,"sunShadowMap",Pn.state.sunShadowMap,Ne),Pn.state.directionalShadowMap.length>0&&vt.setValue(z,"directionalShadowMap",Pn.state.directionalShadowMap,Ne),Pn.state.spotShadowMap.length>0&&vt.setValue(z,"spotShadowMap",Pn.state.spotShadowMap,Ne),Pn.state.pointShadowMap.length>0&&vt.setValue(z,"pointShadowMap",Pn.state.pointShadowMap,Ne)),Z.isSkinnedMesh){vt.setOptional(z,Z,"bindMatrix"),vt.setOptional(z,Z,"bindMatrixInverse");let Ut=Z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(z,"boneTexture",Ut.boneTexture,Ne))}Z.isBatchedMesh&&(vt.setOptional(z,Z,"batchingTexture"),vt.setValue(z,"batchingTexture",Z._matricesTexture,Ne),vt.setOptional(z,Z,"batchingIdTexture"),vt.setValue(z,"batchingIdTexture",Z._indirectTexture,Ne),vt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&vt.setValue(z,"batchingColorTexture",Z._colorsTexture,Ne));let _i=J.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&k.update(Z,J,bn),(Gs||Ue.receiveShadow!==Z.receiveShadow)&&(Ue.receiveShadow=Z.receiveShadow,vt.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=yw()),Gs){if(vt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&uv(hn,gr),xe&&Y.fog===!0&&he.refreshFogUniforms(hn,xe),he.refreshMaterialUniforms(hn,Y,re,Ee,b.state.transmissionRenderTarget[P.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ut=S,en=0;for(let Hi of b.state.lightProbeGridArray)Hi.texture!==null&&(Ut.textures[en]=Hi.texture,Ut.min[en]=Hi.boundingBox.min,Ut.max[en]=Hi.boundingBox.max,Ut.resolution[en]=Hi.resolution,Ut.intensity[en]=Hi.intensity,en++);for(let Hi in Ut)Ut[Hi].length=en;hn.probesSH.value=Ut.textures,hn.probesMin.value=Ut.min,hn.probesMax.value=Ut.max,hn.probesResolution.value=Ut.resolution,hn.probesIntensity.value=Ut.intensity}Qo.upload(z,rm(Ue),hn,Ne)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qo.upload(z,rm(Ue),hn,Ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(z,"center",Z.center),vt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),vt.setValue(z,"normalMatrix",Z.normalMatrix),vt.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ut=Y.uniformsGroups;for(let en=0,Hi=Ut.length;en<Hi;en++){let lm=Ut[en];be.update(lm,bn),be.bind(lm,bn)}}return bn}function uv(P,B){P.ambientLightColor.needsUpdate=B,P.sunLights.needsUpdate=B,P.sunLightShadows.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function fv(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,B,J){let Y=Te.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Te.get(P.texture).__webglTexture=B,Te.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){let J=Te.get(P);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,J=0){G=P,F=B,U=J;let Y=null,Z=!1,xe=!1;if(P){let ve=Te.get(P);if(ve.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),Q.copy(P.viewport),ce.copy(P.scissor),se=P.scissorTest,q.viewport(Q),q.scissor(ce),q.setScissorTest(se),V=-1;return}else if(ve.__webglFramebuffer===void 0)Ne.setupRenderTarget(P);else if(ve.__hasExternalTextures)Ne.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ze=P.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&Te.has(Ze)&&(P.width!==Ze.image.width||P.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(P)}}let Ce=P.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);let Ve=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?Y=Ve[B][J]:Y=Ve[B],Z=!0):P.samples>0&&Ne.useMultisampledRTT(P)===!1?Y=Te.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[J]:Y=Ve,Q.copy(P.viewport),ce.copy(P.scissor),se=P.scissorTest}else Q.copy(le).multiplyScalar(re).round(),ce.copy(Re).multiplyScalar(re).round(),se=Oe;if(J!==0&&(Y=R),q.bindFramebuffer(z.FRAMEBUFFER,Y)&&q.drawBuffers(P,Y),q.viewport(Q),q.scissor(ce),q.setScissorTest(se),Z){let ve=Te.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,J)}else if(xe){let ve=B;for(let Ce=0;Ce<P.textures.length;Ce++){let Ve=Te.get(P.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,J,ve)}}else if(P!==null&&J!==0){let ve=Te.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,J)}V=-1};function am(P){let B=Te.get(P);return(B.__readFormat!==P.format||B.__readType!==P.type)&&(B.__readFormat=P.format,B.__readType=P.type,B.__formatReadable=Ct.textureFormatReadable(P.format),B.__typeReadable=Ct.textureTypeReadable(P.type)),B}this.readRenderTargetPixels=function(P,B,J,Y,Z,xe,De,ve=0){if(!(P&&P.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ve=q.getBoundFramebuffer(z.READ_FRAMEBUFFER);q.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);try{let Ze=P.textures[ve],ut=Ze.format,ke=Ze.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let lt=am(Ze);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-Y&&J>=0&&J<=P.height-Z&&z.readPixels(B,J,Y,Z,fe.convert(ut),fe.convert(ke),xe)}finally{q.bindFramebuffer(z.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,B,J,Y,Z,xe,De,ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(B>=0&&B<=P.width-Y&&J>=0&&J<=P.height-Z){let Ve=q.getBoundFramebuffer(z.READ_FRAMEBUFFER);q.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);let Ze=P.textures[ve],ut=Ze.format,ke=Ze.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let lt=am(Ze);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.bufferData(z.PIXEL_PACK_BUFFER,xe.byteLength,z.STREAM_READ),z.readPixels(B,J,Y,Z,fe.convert(ut),fe.convert(ke),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);let Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xg(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(qt),z.deleteSync(Lt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(P.image.width*Y),xe=Math.floor(P.image.height*Y),De=B!==null?B.x:0,ve=B!==null?B.y:0;Ne.setTexture2D(P,0),q.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,De,ve,Z,xe),q.unbindTexture()},this.copyTextureToTexture=function(P,B,J=null,Y=null,Z=0,xe=0){let De,ve,Ce,Ve,Ze,ut,ke,lt,qt,Lt=P.isCompressedTexture?P.mipmaps[xe]:P.image;if(J!==null)De=J.max.x-J.min.x,ve=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,Ze=J.min.y,ut=J.isBox3?J.min.z:0;else{let vt=Math.pow(2,-Z);De=Math.floor(P.width*vt),ve=Math.floor(P.height*vt),P.isDataArrayTexture?Ce=Lt.depth:P.isData3DTexture?Ce=Math.floor(Lt.depth*vt):Ce=1,Ve=0,Ze=0,ut=0}Y!==null?(ke=Y.x,lt=Y.y,qt=Y.z):(ke=0,lt=0,qt=0);let Pt=fe.convert(B.format),_n=fe.convert(B.type),Ue;B.isData3DTexture?(Ne.setTexture3D(B,0),Ue=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ne.setTexture2DArray(B,0),Ue=z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(B,0),Ue=z.TEXTURE_2D),q.activeTexture(z.TEXTURE0),q.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),q.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),q.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=q.getParameter(z.UNPACK_ROW_LENGTH),Mt=q.getParameter(z.UNPACK_IMAGE_HEIGHT),mr=q.getParameter(z.UNPACK_SKIP_PIXELS),bn=q.getParameter(z.UNPACK_SKIP_ROWS),ec=q.getParameter(z.UNPACK_SKIP_IMAGES);q.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),q.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),q.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),q.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),q.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);let Gs=P.isDataArrayTexture||P.isData3DTexture,gr=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){let vt=Te.get(P),hn=Te.get(B),_i=Te.get(vt.__renderTarget),Ut=Te.get(hn.__renderTarget);q.bindFramebuffer(z.READ_FRAMEBUFFER,_i.__webglFramebuffer),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let en=0;en<Ce;en++)Gs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,Z,ut+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(B).__webglTexture,xe,qt+en)),z.blitFramebuffer(Ve,Ze,Ve+De,Ze+ve,ke,lt,ke+De,lt+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);q.bindFramebuffer(z.READ_FRAMEBUFFER,null),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||Te.has(P)){let vt=Te.get(P),hn=Te.get(B);q.bindFramebuffer(z.READ_FRAMEBUFFER,L),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let _i=0;_i<Ce;_i++)Gs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,Z,ut+_i):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,Z),gr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,xe,qt+_i):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,xe),Z!==0?z.blitFramebuffer(Ve,Ze,Ve+De,Ze+ve,ke,lt,ke+De,lt+ve,z.COLOR_BUFFER_BIT,z.NEAREST):gr?z.copyTexSubImage3D(Ue,xe,ke,lt,qt+_i,Ve,Ze,De,ve):z.copyTexSubImage2D(Ue,xe,ke,lt,Ve,Ze,De,ve);q.bindFramebuffer(z.READ_FRAMEBUFFER,null),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gr?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Ue,xe,ke,lt,qt,De,ve,Ce,Pt,_n,Lt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ue,xe,ke,lt,qt,Lt.width,Lt.height,Ce,Pt,Lt.data):z.texSubImage3D(Ue,xe,ke,lt,qt,De,ve,Ce,Pt,_n,Lt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xe,ke,lt,De,ve,Pt,_n,Lt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xe,ke,lt,Lt.width,Lt.height,Pt,Lt.data):z.texSubImage2D(z.TEXTURE_2D,xe,ke,lt,De,ve,Pt,_n,Lt);q.pixelStorei(z.UNPACK_ROW_LENGTH,Pn),q.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt),q.pixelStorei(z.UNPACK_SKIP_PIXELS,mr),q.pixelStorei(z.UNPACK_SKIP_ROWS,bn),q.pixelStorei(z.UNPACK_SKIP_IMAGES,ec),xe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ue),q.unbindTexture()},this.initRenderTarget=function(P){Te.get(P).__webglFramebuffer===void 0&&Ne.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ne.setTextureCube(P,0):P.isData3DTexture?Ne.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ne.setTexture2DArray(P,0):Ne.setTexture2D(P,0),q.unbindTexture()},this.resetState=function(){F=0,U=0,G=null,q.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Cs=(i,e,t)=>Zt.smoothstep(i,e,t),du=3.78,_w=[[.05,"unsheathe",.86,1],[.42,"dash",.65,1.05],[.536,"shatter",.95,.92],[.612,"thump",.79,.73],[1.21,"sheathe",.54,1.2],[2.24,"treasure",.85,1.04]];function nx(i,e,t){for(let[n,s,r,o]of _w)t<n&&e>=n&&i.play(s,r,o)}function ix(i){let e=Cs(i,.3,.61),t=Cs(i,1.23,1.92),n=Cs(i,.538,.98),s=Cs(i,.72,1.6),r=i>1.89,o=-2.94+1.75*e,a=-220,l=r?Cs(i,1.89,du):0,c=i<=.53?.34*(.39*i/.53+.61*(i/.53)**2):.34+.66*Cs(i,.5,1.47),h=i>1.5,u={t:i,x:o,z:a,face:Math.PI*.494-1.79*t,air:0,index:h?0:15,u:h?(i-1.5)/2.8:c,direct:!h,win:r,proud:t,expression:r?3:1},f={t:i,x:1.12+n*1.24,z:a-.127,face:-1.52-.29*n,air:0,index:0,u:i*.31%1,hurt:i<.538?0:Math.max(0,.89-1.71*(i-.538)),stagger:n*.43,bow:s,direct:!0};return{pose:u,rival:f,after:r,camera:r?[o+.68-.84*l,2.24+.45*l,a+3.35-.91*l]:[1.14-1.29*Cs(i,0,1.89),1.42+.55*t,a+6.67-.82*e+.34*t],focus:r?[o+.46,2.17+.22*l,a]:[-.66+.82*e,1.56,a],progress:Cs(i,1.88,2.49),fall:Cs(i,3.45,du)}}function Dd(i,e,t=!1){return 4.48/(1+.687*Math.abs(i)+.322*Math.max(0,-e)+(t?.903:0))}function Ud(i,e=!1){return .12-.012*Math.abs(i)+(e?.05:0)}function rx(i,e,t,n,s=!1){let r=Math.abs(i),o=Dd(i,e,s),a=(t+(n===1?.5:0)+.5)%1-.5,l=Ud(r,s),c=s?0:Math.max(0,e)**2,h,u,f=0;if(Math.abs(a)<=l)h=-a*o,u=0;else{let d=((a+1)%1-l)/(1-2*l);h=o*(l*(2*d*d*(3-2*d)-1)-(1-2*l)*d*(1-d)*(1-2*d));let p=Math.max(0,Math.sin(d*Math.PI)),x=Math.cos(d*Math.PI);h+=c*(o*4.8*(d*(1-d))**2*(1-2*d)**3-.078*p*p),u=p**1.84*(1+.59*x*c),f=u*(.594+.695*x)}return{x:n*(.156-.03*c+.144*r+(.025+.002*c)*u)+h*i,y:.133+u*(s?.181:.39-.113*r+.061*c),z:h*e-n*r*(.159+.089*u),yaw:(.122-.037*c)*n+i*.245,pitch:f*c+(1-c)*u*(s?.29:.617-.169*r)}}var sx=i=>i*(.57+.43*i*(3-2*i));function ox(i,e,t,n,s=0,r=0){if(t<=0)return i;let o=Math.atan2(Math.sin(e-i),Math.cos(e-i)),a=1-Math.exp(-t*(n?37:19)),l=n?32:16,c=Math.min(.113,r);if(c>0&&s-t<c){let u=sx(Math.max(0,s-t)/c),f=sx(Math.min(1,s/c));a=Math.min(1,Math.max(0,(f-u)/Math.max(1e-8,1-u))),l=Math.min(66,Math.max(32,Math.PI*1.16/c))}let h=l*t;return i+Math.max(-h,Math.min(h,o*a))}function Fd(i){let e=Math.max(0,Math.min(.585,i)),t=.45/.416,n=.116;return e<n?t*e*e/(2*n):e<=.363?t*(e-n*.5):.45-t*(.585-e)**2/(2*.222)}var{sin:na,cos:Yr,max:Od,min:Is,hypot:Jn,PI:ax,atan2:kd,abs:cx}=Math,Dl=i=>kd(na(i),Yr(i));function bw(i,e,t,n){let[s,r,o,a,l,c,h]=oo[t],u=o*(i.difficulty===2?.87:i.difficulty===0?1.13:1),f={key:t,name:s,clip:r,wind:u,recover:a*(e.rage?.81:1),radius:l,cone:c,power:h,elapsed:0,warning:!0,pose:0,stage:0,x:e.x,z:e.z,tx:i.x,tz:i.z,angle:n,damaged:!1};if(t==="spin"&&(f.angle=n+(e.cycle%2?1:-1)*1.26),t==="storm"&&(f.angle=n+.55),t==="arrow"||t==="rain"){let d=t==="rain"?.96:.53;f.tx+=i.mx*d,f.tz+=i.mz*d,i.sound("drawBow",e,.69)}else e.kind>=6?(i.sound(t==="counter"?"sheathe":t==="iaido"?"unsheathe":"danger",e),i.transmit("call",{label:s,phase:e.rage?2:1})):t==="knife"?i.sound("vanish",e,.78):t==="horn"?i.sound("order",e,.5):t==="thrust"&&i.sound("spear",e,.36);e.action=f,e.angle=n,e.walking=!1}function Mw(i,e,t){let n=e.kind;if(n>=6){let s=Mm[n===6?0:e.rage?2:1],r=s[e.cycle%s.length];return t>(["charge","iaido","twins","storm","fan","spin"].includes(r)?13.5:r==="counter"?4.9:6.8)?null:r}if(t>Yt[n][3])return null;switch(n){case 0:return e.cycle%3?"cut":"back";case 1:return t<3.56&&e.cycle%2?"sweep":"thrust";case 2:return e.cycle%3?"arrow":"rain";case 3:return e.cycle%3?"bash":"thrust";case 4:return t>3.1?"knife":"cross";case 5:return e.calls<2?"horn":t<3?"cut":null}}function gu(i,e,t,n,s){let r=Jn(i,e);return r<=n+.17&&i*na(t)+e*Yr(t)>=Yr(s)*r-.29}function pu(i,e,t,n,s){let r=i*na(t)+e*Yr(t);return r>=-.55&&r<=n+.6&&cx(i*Yr(t)-e*na(t))<=s+.22}function Nl(i,e,t){let n=i.x-t.x,s=i.z-t.z,r=t.angle,o=t.key,a=Jn(n,s);return o==="twins"?pu(n,s,r+ax/4,13,1.03)||pu(n,s,r-ax/4,13,1.03)||pu(n,s,r,13,1.05):o==="iaido"||o==="knife"||o==="thrust"?pu(n,s,r,t.radius,o==="iaido"?1.29:.92):o==="storm"?a<4.2||a>6.9&&a<10.3||a>13.1&&a<t.radius:o==="quake"?a<=t.radius:o==="spin"&&a<2.15||gu(n,s,r,t.radius,t.cone)}function Sw(i,e,t){let n=e.action,s=n.key;n.elapsed+=t;let r=n.elapsed-n.wind,o=i.x-e.x,a=i.z-e.z;if(r<0){n.pose=.43*Is(1,n.elapsed/n.wind*1.56),s==="counter"&&Jn(o,a)<5.46&&(n.pose=.21);return}let l=Yt[e.kind][4]*n.power*(e.buff>0?1.21:1)*(e.rage?1.12:1);if(n.stage===0){if(n.warning=!1,n.stage=1,e.kind>=6&&(e.exposed=s==="charge"||s==="series"||s==="guard"?0:Od(.38,n.recover*.84),s==="counter"&&(e.exposed=1.17)),s==="arrow"||s==="rain"){i.sound("loose",e,.87);let c=s==="arrow"?1:3;for(let h=0;h<c;h++)i.project(e.x,e.z,n.tx+(h?h===1?2.2:-2.2:0),n.tz+(h?1.35:0),h===0?n.radius:1.56,l,(s==="rain"?.91:.38)+h*.059,s==="rain")}else if(s==="guard"||s==="horn"){e.calls++,e.kind===6&&(e.poise=Is(e.maxPoise,e.poise+28));for(let c of i.enemies)Jn(c.x-e.x,c.z-e.z)<12&&(c.buff=6);if(i.pulse(e.x,e.z,10,16744497),i.sound("order",e),i.story&&(e.kind===6?e.calls<=3:!i.siege.gate||["fork","bridge","yard"].includes(i.siege.phase)))for(let c of[-1,1]){let h=i.add(e.kind===6?3:0,e.x+3.4*c,e.z-2.1,e.kind===6?"squire":e.squad);h&&(h.awake=!0)}}else if(s!=="charge"&&s!=="counter"){if(s==="quake"||s==="storm"){if(i.pulse(e.x,e.z,s==="storm"?4.2:n.radius,16740405),s==="storm")for(let c of[7,10,13,16])i.pulse(e.x,e.z,c,12550911);i.sound("crush",e),i.shake(.24)}else i.sound(e.kind>=6?"rival":s==="thrust"?"spear":"swish",e,e.kind>=6?.94:.46),i.transmit("slash",{x:e.x,z:e.z,a:n.angle,w:n.cone,r:n.radius,color:e.kind===7?13404927:16737083,enemy:!0});Nl(i,e,n)&&i.injure(l,e,s),s==="twins"&&i.transmit("phantoms",{x:e.x,z:e.z,a:n.angle})}}if(s==="charge"&&r<.62){n.pose=.47+r*.31;let c=Is(14,r*25);e.x=n.x+na(n.angle)*c,e.z=n.z+Yr(n.angle)*c;let h=i.story?cs.findIndex((u,f)=>!i.siege.wrecked[f]&&jt(e,u)<2.36):-1;if(h>=0||i.practice&&Jn(e.x,e.z)>14.2||i.kind===2&&Jn(e.x,e.z)>=30.5){if(h>=0){i.siege.wrecked[h]=!0;let[u,f]=cs[h];i.transmit("burst",{x:u,z:f,count:27,color:16747070})}i.breakGuard(e,3.6),i.sound("pillar",e),i.shake(.36),i.note("\u76FE\u649E\u5931\u8861\u3000\u30FB\u3000\u7834\u52E2\u8FFD\u64CA",1.65),hs(i,e);return}!n.damaged&&Jn(i.x-e.x,i.z-e.z)<2.5&&(i.injure(l,e,s),n.damaged=!0)}else if(n.pose=Is(1,.43+.23*Is(1,r/.13)+.34*r/n.recover),(s==="knife"||s==="iaido"||s==="twins")&&r<.137){let c=Is(1,r/.112)*Is(n.radius,Jn(n.tx-n.x,n.tz-n.z)+1.2);e.x=n.x+na(n.angle)*c,e.z=n.z+Yr(n.angle)*c}s==="series"&&n.stage<3&&r>.32*n.stage&&(n.stage++,i.sound("spear",e),Nl(i,e,n)&&i.injure(l*.78,e,s),i.transmit("slash",{x:e.x,z:e.z,a:n.angle,w:n.cone,r:n.radius,color:16761930,enemy:!0})),r>=n.recover&&(e.action=null,e.kind===7&&(e.cycle%3===0||i.difficulty===2&&e.cycle%2===0)&&(e.relocate=.326,e.drift=e.cycle%2?1:-1),e.delay=e.kind>=6?e.rage?.18:.36:e.kind===2?1.82+i.rand():e.kind===5?3.6:.31+i.rand()*.49)}var Ll=82,ww=292,mu=new Int16Array(Ll*ww),lx=new Int16Array(340);function hx(i,e){mu.fill(-1);let t=0,n=0,s=i.enemies;for(let o=0;o<s.length;o++){let a=s[o];a.hp<=0||(a.cell=Math.floor(a.x)+41+(Math.floor(a.z)+249)*Ll,lx[o]=mu[a.cell],mu[a.cell]=o,a.action?.warning&&(a.kind===2?n++:a.kind<6&&t++))}i.attackGap-=e,i.bowGap-=e;let r=i.boss;for(let o=0;o<s.length;o++){let a=s[o];if(a.hp<=0)continue;let l=a.kind;a.stun-=e,a.flash-=e,a.frost-=e,a.mark-=e,a.fire-=e,a.buff-=e,a.delay-=e,a.broken>0&&(a.broken-=e)<=0&&(a.poise=a.maxPoise,a.delay=.39),a.inv-=e,a.exposed=Od(0,a.exposed-e),a.automatic-=e,a.x+=a.vx*e,a.z+=a.vz*e,a.vx*=Math.exp(-6.6*e),a.vz*=Math.exp(-6.6*e),a.y=Od(0,a.y+a.vy*e),a.vy=a.y===0?0:a.vy-21*e;let c=i.x-a.x,h=i.z-a.z,u=Jn(c,h)||.001,f=kd(c,h);if(a.walking=!1,(u<(l===2?19:16)||!i.story)&&(a.awake=!0),!a.awake)continue;if(a.stun<=0&&a.broken<=0&&a.y===0&&a.frost<=0&&!(i.practice&&(i.trial===0||i.course?.index<5||i.course?.next)))if(a.action)Sw(i,a,e);else if(a.relocate>0){a.relocate-=e;let p=(i.story,0),x=i.story?-220:0,g=Jn(a.x-p,a.z-x)>12?1.4:0,v=a.drift*h/u-.44*c/u+g*(p-a.x)/13,_=-a.drift*c/u-.44*h/u+g*(x-a.z)/13,w=Math.max(1,Jn(v,_));a.x+=v/w*e*18,a.z+=_/w*e*18,a.angle=f,a.walking=!0,a.walk+=e*2.14,i.transmit("dash",{x:a.x,z:a.z,a:f})}else{a.angle+=Dl(f-a.angle)*Is(1,e*13);let x=(l>=6||(l===2?n<(r?1:3)&&i.bowGap<=0:t<(r?2:i.difficulty===2?6:4)&&i.attackGap<=0))&&a.delay<=0?Mw(i,a,u):null;if(x)bw(i,a,x,f),a.cycle++,l===2?(n++,i.bowGap=r?1.29:.57):l<6&&(t++,i.attackGap=i.difficulty===0?.33:.22);else{let g=l===2?11.6:l===5&&a.calls<2?6.1:l===1?3.21:l>=6?2.96:1.79,v=u>g?1:l===2&&u<7.55&&u>2.04?-.68:0,_=0;if(l===4&&u>4?_=(o%2?1:-1)*.94:u<g+1.54&&l<6&&l!==2&&l!==1&&(_=(a.id%2?1:-1)*.27),l===2&&v===0&&u<10&&(_=.17),i.story){let S=null;if(a.squad==="defend"&&l!==2&&a.id%3!==0&&u>3.5)S=[0,-50];else if(i.siege.phase==="fork"&&cx(h)>1.8){let y=[i.x,i.z],b=ao(a,y);y!==b&&(S=b)}if(S){let y=S[0]-a.x,b=S[1]-a.z,m=Jn(y,b);m>1.61&&(a.x+=y/m*a.speed*e,a.z+=b/m*a.speed*e,a.angle=kd(y,b),a.walking=!0,a.walk+=a.speed*e*.31),v=0,_=0}a.squad==="watch"&&l===2&&u>16&&(v=0,_=0)}let w=a.speed*(a.buff>0?1.25:1)*(l>=6&&u>7?1.79:1)*(i.kind===2?Is(1.54,1+i.t/400):1);if(v||_){let S=w*e/u;a.x+=(c*v+h*_)*S,a.z+=(h*v-c*_)*S,a.walk+=w*e*.34,a.walking=!0}}}let d=l>=6?1.66:1.15;if(u<d&&a.y<.5&&i.move?.id!==6&&i.move?.id!==2&&a.action?.key!=="charge"){let p=(d-u)*.58/u;a.x-=c*p,a.z-=h*p}for(let p=-Ll;p<=Ll;p+=Ll)for(let x=a.cell+p-1;x<=a.cell+p+1;x++)for(let g=mu[x];g>=0;g=lx[g]){if(g>=o)continue;let v=s[g],_=a.x-v.x,w=a.z-v.z,S=_*_+w*w,y=l>=6||v.kind>=6?1.28:.878;if(S<y*y&&S>1e-6){let b=(y/Math.sqrt(S)-1)*.32;!a.action&&l<6&&(a.x+=_*b,a.z+=w*b),!v.action&&v.kind<6&&(v.x-=_*b,v.z-=w*b)}}hs(i,a)}for(let o of i.projectiles)o.time+=e,!o.done&&o.time>=o.duration&&(i.transmit("arrowImpact",{x:o.x,z:o.z,r:o.r}),Jn(i.x-o.x,i.z-o.z)<o.r+.2&&i.injure(o.power,o,"arrow"),o.done=!0);i.projectiles.length&&(i.projectiles=i.projectiles.filter(o=>!o.done))}var{abs:sa,atan2:zd,cos:rs,sin:ci,exp:Bd,hypot:ia,min:Kr,max:ir,PI:xu}=Math,jn=(i,e,t)=>ir(e,Kr(t,i)),hi=i=>zd(ci(i),rs(i)),Vt=(i,e,t)=>i+(e-i)*t,Gn=(i,e)=>1-Bd(-i*e);function Gd(i="shoulder",e=!1){return{shoulder:i==="shoulder",close:i==="close",wide:e,yaw:0,pitch:0,target:1,zoom:1,manual:0,side:1,portrait:!1,portraitYaw:0,portraitPitch:0,reveal:0,actualYaw:0,cutBack:!1,pass:0}}function vu(i,e,t=0){if(i.portrait){i.portraitYaw=hi(i.portraitYaw-e),i.portraitPitch=jn(i.portraitPitch+t,-.23,.33);return}i.yaw=hi(i.yaw-e),i.shoulder&&(i.pitch=jn(i.pitch+t,-.24,.47)),i.manual=.62}function ux(i,e,t){if(i.manual=ir(0,i.manual-t),i.pass=ir(0,i.pass-t),i.wide||!i.shoulder||i.manual||i.portrait)return;if(e.target<0){if(e.move?.turnToTarget&&!e.mx&&!e.mz){let c=hi(e.move.a+xu-i.yaw);i.yaw=hi(i.yaw+jn(c*Gn(8,t),-t*5.9,t*5.9))}return}let n=e.enemies.find(c=>c.id===e.target&&c.hp>0);if(!n)return;let s=e.x-n.x,r=e.z-n.z,o=e.move;if(o?.id===6||o?.id===2){let c=o.id===6?26*o.remain:24*ir(0,o.remain-.39*o.duration),h=ci(o.a)*c,u=rs(o.a)*c;(i.pass>0||s*(s+h)+r*(r+u)<0)&&(i.pass=.32,s+=h,r+=u)}if(s*s+r*r<.28)return;let a=hi(zd(s,r)-i.yaw);i.pass>0&&sa(a)>2.93&&(a=-i.side*sa(a));let l=i.pass>0?7.25:4.8;i.yaw=hi(i.yaw+jn(a*Gn(i.pass>0?11:9,t),-t*l,t*l))}function fx(i,e,t){let n=e*rs(i)-t*ci(i),s=-e*ci(i)-t*rs(i);return hi(i+xu-n*(.25+jn(s,0,1)*.31))}function dx(i,e,t=32){let n=ci(e),s=rs(e),r=null,o=1/0;for(let a of i.enemies){if(a.hp<=0)continue;let l=a.x-i.x,c=a.z-i.z,h=-l*n-c*s,u=l*s-c*n,f=ia(l,c);if(h<=.12||f>t||sa(u)>h*1.14+.65)continue;let p=sa(zd(u,h+.4))*11+f*.26-(a.kind>=6?1.25:0);p<o&&(o=p,r=a)}return r}function Hd(i,e,t=!i.portrait){i.portrait=!!(t&&i.shoulder&&!i.wide&&!e.bench),i.portraitYaw=hi(e.face+.225),i.portraitPitch=.028,i.manual=0}function Vd(i,e,t){i.portrait&&(t.x||t.z||t.slash||e.buffer||e.charge>0||e.hurt>0||e.move||e.modal||e.enemies.some(n=>n.hp>0&&n.action?.warning&&n.action.power>0&&ia(n.x-e.x,n.z-e.z)<13))&&(i.portrait=!1,i.cutBack=!0)}function px(){let i=!1,e=0,t=0,n=0,s=0,r=0,o=1,a=0,l=0,c=0,h=0,u=0,f=0,d=0,p=0,x=0,g=0;function v(){i=!1}function _(w,S,y,b,m,M){let I=y.target>=0,C=I?y.enemies?.find(gt=>gt.id===y.target&&gt.hp>0):null,A=C?ia(C.x-y.x,C.z-y.z):100,E=Kr(1,ia(y.mx||0,y.mz||0)),R=y.move||y.charge>0||y.air>0?1:I?.58:0,L=y.air>0?ci(xu*y.air/.69):0,D=C?jn((10-A)/6,0,1):0,F=!i||ia(y.x-c,y.z-h)>5,U=S.portrait?1:0;F&&(n=b,s=L,o=S.side,e=R,t=E,u=D,p=0,x=0,g=0,a=l=r=0,c=y.x,h=y.z,i=!0,f=U?hi(S.portraitYaw-S.yaw):0,d=U),S.cutBack&&(d=f=0,S.cutBack=!1);let G=U?hi(S.portraitYaw-S.yaw):0,V=hi(G-f);f=hi(f+jn(V*Gn(11,m),-5.85*m,5.85*m)),d=Vt(d,U,Gn(7.2,m)),S.reveal=d;let X=y.x-c,Q=y.z-h;c=y.x,h=y.z,t=Vt(t,E,Gn(7,m)),n=Vt(n,b,Gn(16,m)),e=Vt(e,R,Gn(R>e?12:3.3,m)),s=Vt(s,L,Gn(16,m)),o=Vt(o,S.side,Gn(11,m)),r=Vt(r,Kr(.26,M),Gn(28,m)),u=Vt(u,S.manual>0?0:D,Gn(6.5,m));let ce=y.move,se=ce?.duration>0?jn(1-ce.remain/ce.duration,0,1):0,K=ce&&ce.id!==6?ci(xu*se)**2:0,ue=ce?.clip===3?-1:ce?.clip===2?1:0;x=Vt(x,ue*K,Gn(12,m));let ge=C?.action?.warning?jn(1-A/9,0,1):0;p=Vt(p,ge,Gn(9,m)),g=Vt(g,C&&S.pass>0&&!S.manual?1:0,Gn(S.pass>0?16:6,m));let Ee=(.32*u*o*(1-g)+.046*x)*(1-d),re=S.yaw+f+Ee;S.actualYaw=re;let H=ci(re),ye=rs(re);a=jn((a+X*ye-Q*H)*Bd(-16*m),-.24,.24),l=jn((l-X*H-Q*ye)*Bd(-14*m),-.26,.39);let le=jn(w.aspect,.48,2.1),Re=ir(0,1.36-le),Oe=3.48+.85*e+.32*t+.16*u+.39*p+1.78*g+.44*s+1.65*Re,we=Vt(Oe,1.91+Re*1.08,d)*S.zoom,Qe=Vt(.151+.072*e+.045*t+.095*u+.075*p+.195*g+S.pitch,S.portraitPitch,d),ct=n+Vt(2.02-.19*e-.108*t-.052*u+s*.92,2.3,d),mt=ir(1.32,we*rs(Qe)+l-r*.41),$e=Vt(o*Kr(2.47,we*le*(.362-.035*e+.032*u)),-we*le*.122,d)-a,bt=ir(b+1.04,ct+we*ci(Qe)+r*.141);w.position.set(y.x+H*mt+ye*$e,bt,y.z+ye*mt-H*$e);let at=Vt(4.1+.62*e,3.65,d),Dt=o*Kr(.086,le*.055)*(1-d),yt=y.x-H*at+ye*Dt,xt=y.z-ye*at-H*Dt,z=u*(1-d),At=C?g*(1-d)*Kr(1,7/ir(1,A)):0;return w.lookAt(Vt(Vt(yt,y.x-ci(S.yaw)*3.68,z*.35),Vt(y.x,C?.x??y.x,.53),At),ct-Vt(at*Math.tan(Qe),.38,At),Vt(Vt(xt,y.z-rs(S.yaw)*3.68,z*.35),Vt(y.z,C?.z??y.z,.53),At)),mt}return{reset:v,place:_}}function mx(i,e){let t=ci(e),n=rs(e),s=null,r=.78;for(let o of i.enemies){let a=o.action;if(!a?.warning||a.damaged||o.hp<=0||a.key==="horn"||a.key==="counter")continue;let l=a.wind-a.elapsed;if(l<0||l>r)continue;let c=o.x-i.x,h=o.z-i.z,u=c*n-h*t,f=h*n+c*t;if(!(f<-sa(u)*.47)){if(a.key==="arrow"||a.key==="rain"){if(ia(i.x-a.tx,i.z-a.tz)>2.3)continue}else if(!Nl(i,o,a))continue;r=l,s={side:sa(u)<f*.48?0:Math.sign(u),imminent:l<.28}}}return s}var Wd=.181;function yu(i,e){let t=ci(e),n=rs(e),s=null,r=.87,o=null;for(let a of i.enemies){if(a.hp<=0)continue;a.id===i.target&&(o=a);let l=a.action;if(!l?.warning||l.damaged||!l.power||["arrow","rain","counter","charge"].includes(l.key))continue;let c=a.x-i.x,h=a.z-i.z;if(-(c*t+h*n)<-.05||!Nl(i,a,l))continue;let u=l.wind-l.elapsed;u<=0||u>r||(r=u,s=a)}if(s&&i.inv<=0){let a=!(i.cooldowns?.[6]>0)&&(!i.move||i.move.fired);return{enemy:s,state:r<Wd&&a?"evade":"threat",progress:jn(r/Kr(s.action.wind,.87),0,1)}}if(o){let a=o.action?.warning&&o.action.key==="counter";return{enemy:o,state:a?"counter":o.exposed>0||o.broken>0?"open":"lock",progress:0}}return null}var{min:qd,max:_u,abs:gx,hypot:_x,cos:Tw,sin:Aw,PI:bx}=Math;function Ht(i,e,t,n,s,r=1.83,o=6){let a=s.length;for(let l=0;l<a;l++){let c=qd(a-xx(l,o)*o,o),h=(l%o-(c-1)/2)*r;i.add(s[l],t+h+(i.rand()-.5)*.46,n-xx(l,o)*1.47,e)}}function xx(i,e){return Math.floor(i/e)}function Mx(i){let e=i.kind===0;i.siege={phase:"vanguard",region:0,front:-22,rear:9,challenge:Math.floor(i.rand()*3),start:0,wave:0,reinforce:12,gate:!1,watch:!1,east:!1,west:!1,saved:!1,failed:!1,medic:100,medicTimer:34,attackers:0,flames:[!0,!0],seals:[0,0],progress:0,route:"",first:0,arrows:0,warning:0,clock:0,delayed:0,defend:0,defendWaves:0,drops:[],elapsed:0,bridgeWin:!1,targets:[],wrecked:[!1,!1,!1,!1],retaking:!1,held:0,pressure:!1,packing:0,patrol:0,rescued:0,escort:[-23,-87],escortStep:0,escortTime:0,wall:!1,suppressed:!1,firstGate:!1,subWave:0,stage:0,signal:0,rank:0,band:0},i.cooldowns[5]=e?24:16,i.cooldowns[4]=e?7:3,i.cooldowns[3]=1.84,Ul(i,0),i.note("\u57CE\u5916\u6AFB\u9053\u3000\u30FB\u3000\u7834\u9663",2.1),i.transmit("intro",{tip:"\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u5F8C\u518D\u63A5 J"})}function Ul(i,e){let t=i.kind===0,n=i.siege;if(n.wave=e,n.start=i.t,e===0&&Ht(i,"vanguard",0,-7,[0,0,0,0,0,0,0,0,0,0,0,0],2,6),e===1&&(Ht(i,"vanguard",-4,-13,[0,0,0,0,0,0,0,0,0,0],1.6,5),Ht(i,"vanguard",6,-16,[0,0,0,0,0,0,0,0],1.6,4),i.note("\u82B1\u5D50 U\u3000\u30FB\u3000\u6383\u958B\u5305\u570D")),e===2&&(n.phase="spear",n.front=-36,Ht(i,"spears",0,-20,[1,1,1,1,1,1,1,1,1,1,1,1],1.9),Ht(i,"spears",-7,-24,[0,0,0,1,1,1,0],1.72,4),Ht(i,"watch",13,-29,[2,2,2,2,2,2],1.63,3),i.note("\u9577\u69CD\u9663\u3000\u30FB\u3000\u6A6B\u79FB\u8EB2\u958B\u7A81\u523A",2.15),i.sound("order")),e===3&&(Ht(i,"spears",3,-26,[0,1,0,1,1,0,0,0,1,0,0,1],1.85),Ht(i,"spears",-10,-22,[0,0,1,0,0,0],1.85,3),i.note("\u7A7F\u96F2 L\u3000\u30FB\u3000\u7A81\u7834\u5F8C\u63A5 J \u56DE\u5929")),e===4){if(n.phase="camp",n.region=1,n.front=-59,n.reinforce=i.t+(t?11:14),n.wavesLeft=t?5:3,t)for(let s of[-1,1])lo(n,"drum",s*12.5,-52,410,"\u8ECD\u9F13");Ht(i,"camp",0,-43,[1,1,0,0,1,1,0,1,0,0,1,0,0,0,0,0,0,0],2);for(let s of[-1,1])Ht(i,"camp",s*8,-49,[2,1,2,0,0,0,0,1,1,0,0,0],1.73,4);t||Ht(i,"camp",0,-52,[5,3,5],2),i.note("\u8ECD\u65D7\u73FE\u8EAB\u3000\u30FB\u3000\u9760\u8FD1\u91D1\u8272\u6230\u5708",2),i.sound("order")}}function Gt(i,e){let t=0;for(let n of i.enemies)n.squad===e&&n.hp>0&&t++;return t}function bu(i,e){i.checkpointName=e,i.checkpointDue=!0,i.transmit("checkpoint",{label:e})}function Ew(i){let e=i.siege;e.phase="fork",e.region=2,e.rear=-41,e.front=-109,e.progress=0,e.targets=[];for(let[t,n]of[[18,-81],[21,-95]])lo(e,"engine",t,n,804,"\u7BAD\u8ECA");i.enemies.length=0,i.clearDanger(),i.heal(55),Ht(i,"east",22,-84,[1,1,3,1,0,1,1,0,0,0,0,1,2,2,2,2,2,2,5],1.75,5),Ht(i,"west",-22,-85,[4,0,0,1,0,4,0,4,1,1,3,4,0,0,4,0,4,1,5],1.73,5),Ht(i,"path",0,-73,[0,1,0,1,1,0,0,0,4,0,4,0],2.15),e.challenge===0&&Ht(i,"east",23,-94,[2,2,2,2]),e.challenge===1&&Ht(i,"west",-24,-94,[4,4,4,4]),Ht(i,"path",0,-101,[3,3,3,3,3,3,1,1,1,1,1,1],2.09),i.note("\u6771\u8DEF\u65B7\u7BAD\u3000\u30FB\u3000\u897F\u8DEF\u6551\u63F4\u3000\u30FB\u3000\u4E2D\u8DEF\u76F4\u653B",3.1),bu(i,"\u6AFB\u9053\u8ECD\u71DF")}function Rw(i){let e=i.siege;e.phase="bridge",e.region=3,e.rear=-99,e.front=-149,e.arrows=i.t+7,e.wave=0,e.saved=e.saved||e.west,e.targets=[],e.patrol=0,e.west||(e.failed=!0),i.enemies.length=0,i.clearDanger(),e.saved&&i.heal(90),Ht(i,"guard",0,-119,[3,3,3,3,3,1,1,1,1,1,0,1,0,1,0,4,4,4,4,4],2.23,5),Ht(i,"guard",0,-133,[2,2,5,2,2,3,1,3,1,3],2.18,5),e.challenge===2&&Ht(i,"guard",0,-128,[3,3,3,3]),i.note(e.east?"\u7BAD\u6A13\u6C89\u9ED8\u3000\u30FB\u3000\u7A81\u7834\u6A4B\u9632":"\u6771\u6A13\u4ECD\u5728\u3000\u30FB\u3000\u7576\u5FC3\u9F4A\u5C04",2.68),i.sound("order"),bu(i,"\u8D64\u6A4B\u5357\u7AEF")}function vx(i,e){let t=i.siege;t.phase=e===6?"gengaku":"ayano",i.clearDanger(),i.enemies.length=0,i.add(e,0,e===6?-135:-227,"lord");let n=i.boss;n.awake=!0,n.delay=1.4,e===6?(t.rear=-114,t.front=-148,i.z=-121):(t.region=5,t.rear=-204,t.front=-239,i.z=-210,t.arrows=i.t+18,t.wave=0),i.x=0,i.face=bx,i.target=n.id,i.move=null,i.buffer=null,i.inv=1.4,i.notice=0,i.charge=0,i.sound("challenge"),i.modal="duel",i.heal(e===6?45:68),i.cooldowns.fill(0),bu(i,e===6?"\u9435\u58C1\u30FB\u7384\u5CB3":"\u6727\u6708\u30FB\u7DBE\u4E43")}function Cw(i){let e=i.siege;e.rear=-137,e.front=-201,e.phase="yard",e.region=4,e.start=i.t,e.wave=0,e.progress=0,e.targets=[],i.z=-146,i.x=0,i.heal(66);for(let[t,n]of[We.first,We.second].entries())Ht(i,"beacon"+t,n[0],n[1]+4,[1,3,1,3,0,4,4,0,1,3,2,2,5,2,2],1.89,5);Ht(i,"gate",0,-163,[0,1,3,3,1,0,0,1,0,1,0,0,4,4,0,0,4,4],2.07),Ht(i,"gate",0,-184,[3,3,1,1,3,3,2,2,5,5,2,2,0,0,0,0,0,0],1.96),bu(i,"\u57CE\u5167\u5EAD\u9662"),i.note("\u7184\u6EC5\u70FD\u706B\u3000\u30FB\u3000\u963B\u6B62\u5929\u5B88\u63F4\u8ECD",2.27)}function yx(i,e,t,n,s,r=2.7){let o=jt(i,e),a=i.enemies.some(l=>l.hp>0&&jt(l,e)<r);return o<t&&!a?qd(1,n+s/3.35):_u(0,n-(o>=t?s*.082:0))}function Rn(i,e,t,n,s,r=2){Ht(i,e,t,n,s,r);for(let o of i.enemies)o.squad===e&&(o.awake=!0)}function Xd(i){let e=i.siege;e.arrows=i.t+(e.challenge===0?5.4:8.7),i.sound("drawBow");for(let t=0;t<5;t++){let n=t*Math.PI*.5;i.project(e.phase==="defend"?13:23,e.phase==="defend"?-29:-87,i.x+(t?Tw(n)*3.3:0),i.z+(t?Aw(n)*3.3:0),1.6,10,1.25+.08*t,!0)}}function Iw(i,e){let t=i.siege,[n,s]=t.escort;if(Gt(i,"ambush")||jt(i,t.escort)>10.5)return!1;let[r,o]=[[-14,-94],[-5,-101]][t.escortStep],a=_x(r-n,o-s);return a>.15?(t.escort[0]+=(r-n)/a*e*3.24,t.escort[1]+=(o-s)/a*e*3.24,t.escortTime+=e,!1):t.escortStep?(t.west=!0,t.saved=!0,t.route+="\u897F",t.challenge===1&&(i.extraLife+=25,i.heal(25)),i.rewardFx(...t.escort),i.spoils("\u88DC\u7D66\u5175\u7684\u8B1D\u79AE"),!0):(t.escortStep++,Rn(i,"ambush",-6,-98,[3,3,1,1,4,4,1,4,4,0,1,4,1,2,2,1,4,0],1.64),i.note("\u4F0F\u5175\u3000\u30FB\u3000\u5B88\u4F4F\u7CE7\u9053"),i.sound("step"),!1)}function Sx(i,e){let t=i.siege;t.elapsed+=e;for(let s of t.targets)s.flash=_u(0,s.flash-e);let n=i.kind===0;switch(!t.watch&&t.wave>=2&&["camp","spear","defend"].includes(t.phase)&&!Gt(i,"watch")&&(t.watch=!0,i.note("\u5F13\u9663\u5DF2\u7834\u3000\u30FB\u3000\u53CD\u653B\u4E0D\u518D\u6709\u7BAD\u96E8",2.5),i.heal(18),i.sound("flag")),t.phase){case"vanguard":if(!Gt(i,"vanguard"))if(!t.wave)Ul(i,1);else if(n&&t.subWave<2){t.subWave++;for(let s of[-1,1])Rn(i,"vanguard",s*(t.subWave===1?14:11),t.subWave===1?-11:-18,[0,0,0,0,0,0,0,0,0,0,0,0],1.92);i.note(t.subWave===1?"\u5DE6\u53F3\u593E\u64CA\u3000\u30FB\u3000\u6309 U \u65CB\u98A8\u6383\u8569":"\u5408\u6D41\u65B7\u5F8C\u3000\u30FB\u3000\u8A66\u8A66 L \u7A81\u9032")}else t.subWave=0,Ul(i,2);break;case"spear":if(!Gt(i,"spears"))if(t.wave===2)Ul(i,3);else if(n&&t.subWave<2){t.subWave++;for(let s of[-1,1])Rn(i,"spears",s*12,-30,[1,0,1,0,1,0,0,1,1,1,0,0],1.65);i.note(t.subWave===1?"\u9577\u69CD\u5408\u64CA\u3000\u30FB\u3000\u7A7A\u767D\u9375\u9583\u8EAB\u518D\u63A5 J":"\u524D\u92D2\u672B\u9663\u3000\u30FB\u3000O \u65BD\u653E\u5343\u672C\u6AFB")}else Ul(i,4);break;case"camp":{if(i.t>=t.reinforce&&t.wavesLeft>0&&(t.wavesLeft--,t.reinforce=i.t+(n?12:17),Rn(i,"camp",t.wavesLeft%2?-8:8,-56,[0,1,0,0,1,0,0,1,0,0],1.72),i.note("\u6575\u71DF\u589E\u63F4\u3000\u30FB\u3000\u5347\u65D7\u53EF\u622A\u65B7\u63F4\u8ECD"),i.sound("order")),t.targets.some(s=>s.hp>0))break;if(t.progress=yx(i,We.camp,4.5,t.progress,e,5.3),t.progress>=1){t.gate=!0,t.phase="defend",t.defend=i.t,t.defendWaves=0,t.reinforce=i.t+.55,t.arrows=i.t+3,t.held=1,t.targets=[],t.rear=-25,i.note("\u596A\u65D7\u6210\u529F\u3000\u30FB\u3000\u963B\u64CB\u6700\u5F8C\u53CD\u653B",2),i.sound("flag"),i.heal(48),i.rewardFx(...We.camp);for(let s of i.enemies)s.squad!=="watch"&&(s.awake=!0)}break}case"defend":{!t.watch&&i.t>t.arrows&&Xd(i);let s=n?6:3,r=i.enemies.some(a=>a.squad==="defend"&&a.hp>0&&jt(a,We.camp)<4),o=jt(i,We.camp)<4.5;if(!o&&r?(t.pressure||(i.note("\u8ECD\u65D7\u544A\u6025\u3000\u30FB\u3000\u8FD4\u56DE\u91D1\u5708",2),i.sound("order")),t.pressure=!0,t.held=_u(0,t.held-e*.153),t.held<=0&&!t.retaking&&(t.retaking=!0,i.note("\u6575\u8ECD\u596A\u65D7\u3000\u30FB\u3000\u56DE\u5230\u5708\u5167\u91CD\u65B0\u5360\u9818",2.2),i.sound("loss"))):(t.pressure=!1,o&&!r&&(t.held=qd(1,t.held+e*.23)),t.retaking&&t.held>=1&&(t.retaking=!1,i.note("\u8ECD\u65D7\u596A\u56DE"),i.sound("flag"))),t.progress=t.held,!t.retaking&&t.defendWaves<s&&i.t>=t.reinforce){if(t.defendWaves===s-1){for(let a of[-1,1])Rn(i,"defend",14*a,-44,[1,1,1,0,0,0,1,1,0,0,1,0,2,1,0,0,2,1],1.46);n||Rn(i,"defend",0,-55,[3,3,3,3,3,5])}else t.defendWaves%2===0?(Rn(i,"defend",-10,-54,[1,0,1,0,1,0,0,1,0,1,0,0],1.6),Rn(i,"defend",11,-53,[1,0,1,0,1,0,2,2,2,0],1.65)):(Rn(i,"defend",0,-56,[1,0,1,1,0,1,0,0,0,0,0,0,2,1,0,0,1,2],2.24),Rn(i,"defend",0,-39,[0,0,1,0,1,0,1,1,1,1,0,0],1.8));t.defendWaves++,t.reinforce=i.t+(n?12:9),i.note("\u53CD\u653B\u3000"+t.defendWaves+" \uFF0F "+s),i.sound("order")}!t.retaking&&t.defendWaves>=s&&!Gt(i,"defend")&&!Gt(i,"camp")&&(n?i.victory():Ew(i));break}case"fork":{if(!t.east&&t.targets.some(s=>s.hp>0)&&i.x>9&&i.t>t.arrows){i.sound("drawBow"),t.arrows=i.t+5.5;for(let s of t.targets)if(s.hp>0)for(let r=-1;r<=1;r++)i.project(s.x,s.z,i.x+r*2.5,i.z+r*.65,1.46,11,1.61,!0)}if(!t.east&&!Gt(i,"east")&&!t.targets.some(s=>s.hp>0)&&(t.east=!0,t.route+="\u6771",i.note("\u6771\u6A13\u653B\u9677\u3000\u30FB\u3000\u8D64\u6A4B\u9F4A\u5C04\u505C\u6B62"),i.sound("flag"),i.rewardFx(...We.east),t.challenge===0&&(i.cooldowns[5]=0),i.heal(32)),!t.west&&!t.failed&&((jt(i,We.west)<16||t.attackers)&&(t.attackers=1),t.attackers)){if(Gt(i,"west")>0)t.medicTimer=_u(0,t.medicTimer-e),t.medic=100*t.medicTimer/34,t.medicTimer||(t.failed=!0,i.note("\u6551\u63F4\u903E\u6642\u3000\u30FB\u3000\u88DC\u7D66\u5175\u64A4\u96E2"),i.sound("loss"));else if(t.rescued||(t.rescued=1,i.rewardFx(...We.west),i.heal(35),i.note("\u8B77\u9001\u88DC\u7D66\u5175\u3000\u30FB\u3000\u8DDF\u96A8\u9752\u8272\u6230\u65D7",2.35),i.sound("ally"),Rn(i,"ambush",-14,-96,[4,4,1,0,1,4,4,4,0,1,0,0],1.51)),Iw(i,e))return}i.z<-106&&gx(i.x)<11.45&&Rw(i);break}case"bridge":if(!t.east&&i.t>t.arrows&&Xd(i),!Gt(i,"guard")&&i.z<-112)if(t.patrol<2){t.patrol++,Rn(i,"guard",0,t.patrol===1?-139:-122,[3,1,1,3,1,3,1,1,3,3,1,3,0,0,4,4,1,1,2,2,5,2,2,5],1.85);for(let s of[-1,1])Rn(i,"guard",s*6,t.patrol===1?-115:-142,[4,4,0,1,1,4,1,4,1],1.48);i.note(t.patrol===1?"\u593E\u64CA\u3000\u30FB\u3000\u512A\u5148\u6253\u65B7\u865F\u4EE4":"\u6A4B\u982D\u89AA\u885B\u3000\u30FB\u3000\u84C4\u529B\u64CA\u7834\u76FE\u9663",2.03),i.sound("order")}else vx(i,6);break;case"gengaku":i.boss?!t.east&&i.t>t.arrows&&Xd(i):(t.bridgeWin=!0,t.phase="chest",i.clearDanger(),i.enemies.length=0,i.target=-1,i.move=null,i.inv=1,i.x=0,i.z=-129,i.face=bx,i.rewardFx(0,-134),t.challenge===2&&i.heal(999),i.note("\u7384\u5CB3\u6557\u9000\u3000\u30FB\u3000\u4E0A\u524D\u53D6\u5BF6",2.5),i.sound("treasure"));break;case"chest":jt(i,[0,-134])<3.2&&(t.phase="toYard",i.spoils("\u8D64\u6A4B\u6230\u5229\u54C1"));break;case"toYard":Cw(i);break;case"yard":{for(let[s,r]of[We.first,We.second].entries())t.flames[s]&&(t.seals[s]=yx(i,r,4.12,t.seals[s],e,4),t.seals[s]>=1&&(t.flames[s]=!1,i.rewardFx(...r),i.heal(24),i.sound("flag"),i.note((s?"\u6771":"\u897F")+"\u70FD\u706B\u5DF2\u7184\u3000\u30FB\u3000\u63F4\u8ECD\u6E1B\u4E00\u6CE2")));if(!Gt(i,"gate"))if(t.wave===0)t.wave=1,Rn(i,"gate",0,-193,[4,1,1,4,3,3,1,2,5,2,1,4,0,3,1,3,0,0],2.08),i.note("\u5929\u5B88\u89AA\u885B\u968A\u3000\u30FB\u3000\u51FA\u64CA");else if(t.wave===1){t.wave=2,t.wall=!0;for(let s of[-1,1])lo(t,"gate",s*4.8,-196,1280,"\u9580\u9582");i.note("\u64CA\u7834\u5169\u5074\u9580\u9582\u3000\u30FB\u3000H \u84C4\u529B",2.5),i.sound("order")}else if(t.targets.some(s=>s.hp>0)){if(t.wave===2&&t.targets.some(s=>s.hp<=0)){t.wave=3;for(let s of[-1,1])Rn(i,"gate",s*10,-188,[4,4,4,1,0,0,1,1,3,3,0,4]);i.note("\u5167\u9580\u4F0F\u5175\u3000\u30FB\u3000\u5F8C\u65B9\u4F86\u8972",1.64)}}else t.wall?(t.wall=!1,i.note("\u57CE\u9580\u5DF2\u7834\u3000\u30FB\u3000\u9032\u5165\u5929\u5B88"),i.sound("doors"),i.rewardFx(0,-197)):i.z<-196&&gx(i.x)<9&&vx(i,7);break}case"ayano":if(!i.boss){i.victory();return}i.t>t.arrows&&t.wave<t.flames.filter(Boolean).length&&(Rn(i,"final",0,-234,[3,1,4,4,1,3,2,2,1,1,2,2]),t.arrows=i.t+26,t.wave++,i.note("\u70FD\u706B\u5F15\u4F86\u63F4\u8ECD"),i.sound("order"))}}function Ii(i,e){let t=null,n=1e10;for(let s of i.enemies){if(s.hp<=0||e&&s.squad!==e)continue;let r=_x(s.x-i.x,s.z-i.z);r<n&&(t=s,n=r)}return t?[t.x,t.z]:null}function Ps(i){let e=i.siege;if(!e)return null;let t=e.watch?"\u2713 \u9AD8\u53F0\u5F13\u9663\u5DF2\u7834":"\u652F\u7DDA\u3000\u64CA\u7834\u6771\u5074\u5F13\u968A\u3000\u5269 "+Gt(i,"watch")+" \u4EBA",n=c=>e.east?"\u2713 \u6771\u6A13\u5DF2\u5236\u58D3":c,s,r,o,a,l=oc(i,300);switch(e.phase){case"vanguard":s="\u64CA\u6F70\u5148\u92D2\u3000"+Gt(i,"vanguard")+" \u4EBA",r="\u6309\u4F4F J \u4E94\u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u63A5 J",o=Ii(i,"vanguard");break;case"spear":s="\u7A81\u7834\u69CD\u9663\u3000"+Gt(i,"spears")+" \u4EBA",r=t,o=Ii(i,"spears");break;case"camp":if(l){s="\u6467\u6BC0\u589E\u63F4\u8ECD\u9F13\u3000"+e.targets.filter(c=>c.hp<=0).length+" \uFF0F 2",r="\u9760\u8FD1\u8ECD\u9F13\u3000\xB7\u3000\u9023\u65AC\u6216\u84C4\u529B\u7834\u58DE",o=[l.x,l.z],a=1-l.hp/l.maxHp;break}s="\u596A\u53D6\u8ECD\u65D7\u3000"+Math.floor(e.progress*100)+"%",r=jt(i,We.camp)>4.5?t:i.enemies.some(c=>jt(c,We.camp)<5.3)?"\u6E05\u9664\u5708\u5167\u5B88\u8ECD\uFF0C\u963B\u6B62\u6575\u65B9\u589E\u63F4":"\u7559\u5728\u91D1\u8272\u6230\u5708\u5167\u5347\u65D7",o=We.camp,a=e.progress;break;case"defend":s=e.retaking?"\u596A\u56DE\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":e.pressure?"\u56DE\u9632\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":"\u5B88\u4F4F\u8ECD\u65D7\u3000"+e.defendWaves+" \uFF0F "+(i.kind===0?6:3),a=e.held,r="\u53CD\u653B\u90E8\u968A\u3000"+(Gt(i,"defend")+Gt(i,"camp"))+" \u4EBA\u3000\xB7\u3000"+(e.watch?"\u7BAD\u96E8\u5DF2\u505C":"\u7576\u5FC3\u7BAD\u96E8"),o=e.pressure||e.retaking?We.camp:Ii(i,"defend")||Ii(i,"camp")||We.camp;break;case"fork":s="\u5317\u4E0A\u8D64\u6A4B\u3000\u6216\u5148\u652F\u63F4\u5169\u7FFC",r=(e.west?"\u2713 \u897F\u8DEF\u6551\u63F4":e.failed?"\u897F\u8DEF\u64A4\u9000":e.attackers?"\u6551\u63F4 "+Math.ceil(e.medicTimer)+" \u79D2\u3000\u5269 "+Gt(i,"west")+" \u4EBA":"\u897F\u8DEF\u6551\u63F4\u53D6\u5BF6")+"\u3000\uFF0F\u3000"+(e.east?"\u2713 \u6771\u6A13":"\u6771\u6A13\u65B7\u7BAD "+Gt(i,"east")),o=[0,-108],!e.west&&!e.failed&&e.rescued&&i.x<3?(s="\u8B77\u9001\u88DC\u7D66\u5175\u3000"+e.escortStep+" \uFF0F 2",r=Gt(i,"ambush")?"\u64CA\u9000\u4F0F\u5175\u3000\u5269 "+Gt(i,"ambush")+" \u4EBA":"\u9760\u8FD1\u9752\u8272\u8ECD\u65D7\u3000\xB7\u3000\u8DDF\u96A8\u88DC\u7D66\u5175",o=Ii(i,"ambush")||e.escort):!e.west&&!e.failed&&i.x<-11?o=Ii(i,"west")||e.escort:!e.east&&i.x>11&&(s=l?"\u7834\u58DE\u7BAD\u8ECA\u3000"+e.targets.filter(c=>!c.hp).length+" \uFF0F 2":"\u8085\u6E05\u7BAD\u6A13\u3000"+Gt(i,"east")+" \u4EBA",r=l?"\u9760\u8FD1\u7BAD\u8ECA\u4EE5 J \u9023\u65AC\u3000\xB7\u3000H \u84C4\u529B":"\u6B64\u8DEF\u653B\u9677\u5F8C\uFF0C\u8D64\u6A4B\u4E0D\u518D\u843D\u7BAD",o=l?[l.x,l.z]:Ii(i,"east"),l&&(a=1-l.hp/l.maxHp));break;case"bridge":s="\u64CA\u7834\u6A4B\u9632\u3000"+Gt(i,"guard")+" \u4EBA",r=n("\u6771\u6A13\u9F4A\u5C04\u3000\xB7\u3000\u79FB\u51FA\u7D05\u5708"),o=Ii(i,"guard")||We.bridge;break;case"gengaku":s="\u64CA\u6557\u7384\u5CB3",r="\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\u3000\xB7\u3000\u84C4\u529B H \u7834\u52E2",o=Ii(i,"lord");break;case"chest":case"toYard":s="\u9818\u53D6\u8D64\u6A4B\u6230\u5229\u54C1",r="\u63A5\u8FD1\u5BF6\u7BB1\uFF0C\u9078\u64C7\u4E00\u4EF6\u5BF6\u7269",o=[0,-134];break;case"yard":{let c=e.flames.findIndex((h,u)=>h&&jt(i,u?We.second:We.first)<4.5);s=Gt(i,"gate")?"\u64CA\u7834\u5B88\u9580\u90E8\u968A\u3000"+Gt(i,"gate")+" \u4EBA":"\u7A7F\u904E\u5317\u9580\uFF0C\u9032\u5165\u5929\u5B88",r=c>=0?"\u6E05\u9664\u706B\u53F0\u65C1\u6575\u5175\uFF0C\u7559\u5728\u5708\u5167\u7184\u706B":"\u652F\u7DDA\u3000\u7184\u6EC5\u70FD\u706B\u3000"+e.flames.filter(h=>!h).length+" \uFF0F 2",c>=0&&(a=e.seals[c]),o=Ii(i,"gate")||[0,-199],!Gt(i,"gate")&&l&&(s="\u64CA\u7834\u9580\u9582\u3000"+e.targets.filter(h=>!h.hp).length+" \uFF0F 2",r="\u627E\u91D1\u8272\u9580\u9582\u3000\xB7\u3000\u653E\u958B\u65B9\u5411\u9375\u6309 J \u6216\u84C4\u529B H",o=[l.x,l.z],a=1-l.hp/l.maxHp);break}case"ayano":s="\u64CA\u6557\u7DBE\u4E43",r="\u53CD\u67B6\u6642\u505C\u624B\u3000\xB7\u3000\u6708\u8F2A\u65AC\u8EB2\u5165\u7F3A\u53E3",o=Ii(i,"lord");break}return{title:s,sub:r,pos:ao(i,o),progress:a}}var{max:kt,min:Pi,hypot:Cn,abs:wx,sin:ui,cos:fi,atan2:Li,PI:di,floor:pi}=Math,Tx=300,Pw=()=>{},Ax=1/60,Mu=class{#e=.5;constructor(e={},t=Pw){if(this.output=t,this.kind=e.kind??1,this.story=this.kind<2,this.bench=this.kind===3,this.practice=this.kind===4,this.trial=e.trial??0,this.manual=e.manual??0,this.difficulty=this.bench?1:e.difficulty??1,this.seed=e.seed??(this.bench?405:Math.floor(Math.random()*2**32)),this.enemies=[],this.projectiles=[],this.ground=[],this.after=[],this.fallen=[],this.nextId=0,this.x=0,this.z=0,this.face=di,this.t=0,this.mx=0,this.mz=0,this.air=0,this.walk=0,this.hp=120,this.extraLife=0,this.hurt=0,this.level=1,this.xp=0,this.kills=0,this.combo=0,this.best=0,this.strikes=0,this.last=-4,this.chain=0,this.lastMove=-4,this.prior=-1,this.cooldowns=ti.map(()=>0),this.up=Jt.map(()=>0),this.story&&(this.up[[0,1,3][this.manual]]=1),this.bench&&(this.up=[2,2,2,2,1,1,1,0]),this.auto=[0,0,0,0],this.weapon=0,this.shift=0,this.charge=0,this.queuedSwap=!1,this.relay=0,this.perfect=0,this.perfectCount=0,this.inv=0,this.evadeUntil=0,this.target=-1,this.relics=[],this.rankAt=0,this.nextLevel=0,this.offer=[],this.notice=0,this.message="",this.caption="",this.move=null,this.buffer=null,this.attackGap=.55,this.bowGap=.5,this.modal="",this.dead=!1,this.stop=0,this.damage=0,this.ledger=wa(),this.checkpointDue=!1,this.checkpointName="",this.siege=null,this.huntAt=100,this.hunts=0,this.claimHunt=!1,this.tutorial=0,this.foot=0,this.dodgeStart=null,e.load){this.restore(e.load);return}if(this.story)Mx(this),this.kind===1&&(this.siege.order=this.seed%6);else if(this.practice){if(this.trial===5){Ca(this);return}this.z=this.trial===0?.54:4;let n=this.add(_r[this.trial][2],0,-3,"trial");if(this.trial||(n.hp=n.maxHp=5e5),this.trial===1)for(let s of[-3,3])this.add(1,s,-3,"trial");this.trial>=3&&(this.target=n.id),this.note(_r[this.trial][1],3.2)}else{if(e.carry){for(let n of["up","relics","level","hp","weapon","manual","extraLife"])this[n]=structuredClone(e.carry[n]);this.hp=this.cap}for(let n=0;n<Tx;n++)this.spawn(!0);this.bench||this.note("\u7B2C\u4E00\u9663\u3000\u30FB\u3000\u6AFB\u4E4B\u5EAD")}}rand(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}get cap(){return 120+20*this.up[7]+this.extraLife}get threshold(){return this.story?9+this.level*3:18+this.level*9+pi(.34*kt(0,this.level-34)**2)}get boss(){return this.enemies.find(e=>e.kind>=6&&e.hp>0)}get damageFactor(){return(1+.25*this.up[4]+.05*kt(0,this.up[5]-10)+.09*kt(0,this.up[6]-12))*(this.has(4)?1+.75*(1-this.hp/this.cap):1)}evolved(e){return this.up[e]>=2&&this.up[e+4]>=1}has(e){return this.relics.includes(e)}snapshot(){let{output:e,...t}=this;return JSON.parse(JSON.stringify(t))}restore(e){let{output:t}=this;Object.assign(this,structuredClone(e)),this.output=t,this.foot=Number.isFinite(this.foot)&&this.foot>=0&&this.foot<=.285?this.foot:0,this.ledger={...wa(),...this.ledger},this.checkpointDue=!1,this.move=null,this.buffer=null,this.charge=0,this.mx=this.mz=0,this.stop=0,this.inv=1.4}transmit(e,t={}){this.output({type:e,...t})}sound(e,t=null,n=1,s=1){this.bench||this.transmit("sound",{name:e,volume:n,rate:s,offset:t?t.x-this.x:0,depth:t?t.z-this.z:0,distance:t?Cn(t.x-this.x,t.z-this.z):0})}shake(e){this.bench||this.transmit("shake",{strength:e})}pulse(e,t,n,s){this.transmit("ring",{x:e,z:t,r:n,color:s})}rewardFx(e,t){this.pulse(e,t,5.4,16767847),this.transmit("burst",{x:e,z:t,color:16762414,count:14})}heal(e){this.hp=Pi(this.cap,this.hp+e)}note(e,t=1.19){this.message=e,this.notice=t}clearDanger(){this.projectiles.length=this.after.length=this.ground.length=0,this.target=-1}add(e,t,n,s="army"){if(this.enemies.length>=Tx&&!this.enemies.some(u=>u.hp<=0))return null;let r=Yt[e],o=r[1],a=e>=6,l=Math.round((o+(this.kind===2||this.bench?25*pi(this.t/30):0))*(a?[.72,1,1.39][this.difficulty]:[.86,1,1.22][this.difficulty])),c=e===3?48:e===6?252:e===7?228:0,h={id:this.nextId++,kind:e,x:t,z:n,squad:s,y:0,angle:Li(this.x-t,this.z-n),vx:0,vy:0,vz:0,hp:l,maxHp:l,speed:r[2]*(.86+this.rand()*.24),walk:this.rand(),walking:!1,stun:0,flash:0,action:null,frost:0,broken:0,mark:0,fire:0,buff:0,inv:0,automatic:0,exposed:0,relocate:0,drift:0,calls:0,delay:.36+this.rand()*.85,cycle:a?0:pi(this.rand()*6),awake:!1,rage:!1,maxPoise:c,poise:c};return hs(this,h),this.enemies.push(h),h}spawn(e){let t=this.rand()*di*2,n=e?5.7+Math.sqrt(this.rand())*25:18+this.rand()*12,s=(e?0:this.x)+ui(t)*n,r=(e?0:this.z)+fi(t)*n;Cn(s,r)>32&&(s=ui(t)*31,r=fi(t)*31,Cn(this.x-s,this.z-r)<10&&(s*=-1,r*=-1));let o=[0,0,1,0,2,0,1,0,3,0,0,4,1,0,0,5,1,0,0,0];if(this.kind===2&&this.t>=this.huntAt&&!this.boss){let l=6+this.hunts%2,c=this.add(l,s,r,"hunt");c.maxHp=c.hp=Math.round(Yt[l][1]*(.97+this.t/186)*1.18),c.awake=!0,c.delay=1.13,this.huntAt=this.t+129,this.note("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000"+Yt[l][0],2.1),this.sound("challenge");return}let a=this.add(o[this.nextId%o.length],s,r);this.kind===2&&!e&&this.t>112&&this.nextId%14===2&&(a.elite=!0,a.hp=a.maxHp=pi(a.hp*(1.88+this.t/360)),a.speed*=1.21)}project(e,t,n,s,r,o,a,l){this.projectiles.push({fromX:e,fromZ:t,x:n,z:s,r,power:o,duration:a,time:0,loft:l,done:!1})}breakGuard(e,t=2.7){e.broken>0||(e.action=null,e.broken=t,e.poise=0,e.stun=0,this.ledger.breaks++,this.sound("shatter",e,.86),this.shake(.25),this.pulse(e.x,e.z,2.56,16759890),this.transmit("burst",{x:e.x,z:e.z,color:16768880,count:11}),e.kind>=6&&(this.note("\u7834\u52E2\u3000\u30FB\u3000\u50B7\u5BB3\u63D0\u5347",1.63),this.heal(6)),this.has(2)&&this.heal(12))}injure(e,t,n){if(!(this.hp<=0||this.bench)){if(this.evadeUntil>this.t&&!this.perfect){this.perfect=.93,this.perfectCount++,this.cooldowns[6]=.12,this.sound("parry"),this.note("\u5B8C\u7F8E\u9583\u907F\u3000\u30FB\u3000J \u5C45\u5408",1.17),this.pulse(this.x,this.z,4.7,8256255),this.stop=.065,this.has(3)&&this.after.push({x:this.x,z:this.z,at:this.t+.37,power:145,r:7,color:9434367});return}if(!(this.inv>0||this.air>.29)){if(e=Math.round((e+(this.kind===2?pi(this.t/60)*2:0))*[.65,1,1.34][this.difficulty]),this.hp=this.practice?kt(1,this.hp-e):kt(0,this.hp-e),this.ledger.incoming+=e,this.ledger.injuries++,this.wound={amount:e,until:this.t+2.5,name:(t?.kind!=null?Yt[t.kind][0]+"\u30FB":"")+(oo[n]?.[0]||"\u7BAD\u96E8"),key:n},this.hurt=.89,this.inv=.73,this.shake(.26),this.blowAngle=Number.isFinite(t?.x)&&Number.isFinite(t?.z)?Li(t.x-this.x,t.z-this.z):this.face,this.sound(n==="arrow"?"arrowHit":"thump",null,1,.76),n==="charge"||n==="quake"||n==="counter"){this.move=null,this.charge=0,this.buffer=null;let s=Li(this.x-t.x,this.z-t.z);this.x+=ui(s)*2.3,this.z+=fi(s)*2.3,hs(this,this)}this.transmit("damage",{x:this.x,z:this.z,amount:-e,color:16748966})}}}hit(e,t,n=0,s=0,r={}){if(!e||e.hp<=0||e.inv>0)return 0;let o=e.x-this.x,a=e.z-this.z,l=Cn(o,a)||.001,{manual:c=!1,breakPower:h=0,element:u=!1,freeze:f=!1,punish:d=!1}=r,p=e.kind>=6,x=e.kind===3||e.kind===6,g=-(o*ui(e.angle)+a*fi(e.angle))>.24*l;if(p&&!c){if(e.automatic>0)return 0;e.automatic=.195}if(e.action?.key==="counter"&&e.action.warning&&c&&l<5.5)return e.action=null,e.delay=.69,e.inv=.4,this.pulse(e.x,e.z,5.4,13537535),this.note("\u6575\u5C07\u53CD\u67B6\u3000\u30FB\u3000\u6536\u5200\u7B49\u5019"),this.injure(26,e,"counter"),this.sound("parry",e),0;let v=x&&g&&e.broken<=0&&!u&&e.maxPoise>0,_=t*this.damageFactor;if(e.maxPoise>0&&e.broken<=0&&(e.poise-=c?h*(p&&!d?e.action?.warning?.58:.91:1):p?.81:2.1,e.poise<=0&&(this.breakGuard(e,p?2.48:3.2),v=!1)),v&&(_*=e.kind===3?.12:.4,c&&(this.sound("shield",e,.76),this.guardAt=this.t,this.guardId=e.id)),p?(c||(_*=.36),e.broken>0?_*=1.5:d||e.exposed>0?_*=1.14:e.action?.warning?_*=.4:_*=.72):e.broken>0&&(_*=1.68),p&&e.action?.key==="guard"&&(_*=.62),_=kt(1,Math.round(_)),e.hp=this.course?kt(1,e.hp-_):e.hp-_,e.flash=.088,e.awake=!0,this.damage+=_,c?this.ledger.manual+=_:this.ledger.assist+=_,c&&(this.lastDamage=(this.lastDamage||0)+_),e.kind===7&&e.hp<=e.maxHp*.5&&e.hp>0&&!e.rage){e.rage=!0,e.cycle=0,e.action=null,e.delay=.86,e.broken=0,e.poise=e.maxPoise,e.inv=.81,e.relocate=.57,e.drift=1,this.note("\u6727\u6708\u958B\u773C\u3000\u30FB\u3000\u6B98\u5F71\u4EA4\u53C9\u65AC",2.31);let w=this.target===e.id;this.clearDanger(),w&&(this.target=e.id),this.pulse(e.x,e.z,11,13081855),this.sound("challenge"),this.transmit("phase",{kind:e.kind})}return!p&&!v&&(e.stun=c?.385:.245,e.action=null,e.vx=o/l*n,e.vz=a/l*n,e.vy=kt(e.vy,s),f&&(e.frost=f),this.practice&&(this.trial===0||this.course)&&(e.vx*=.14,e.vz*=.14)),this.last=this.t,this.combo++,this.best=kt(this.best,this.combo),this.transmit("impact",{x:e.x,y:e.y+1.15,z:e.z,color:v?8899327:16756050,amount:_,manual:c,boss:p}),e.hp<=0&&(p&&this.transmit("commanderDown",{kind:e.kind}),e.squad==="hunt"&&(this.hunts++,this.claimHunt=!0,this.heal(46),this.huntAt=kt(this.t+47,this.huntAt)),this.fallen.push({kind:e.kind,x:e.x,y:e.y,z:e.z,a:e.angle,vx:o/l*(4+n*.36),vz:a/l*(4+n*.36),vy:4.13+s*.35,age:0}),this.fallen.length>125&&this.fallen.shift(),this.kills++,this.xp+=e.kind===5?3:p?5:1,this.kills%10===0&&this.heal(Pi(16,this.up[7]*2)),this.has(2)&&this.kills%6===0&&this.heal(6),e.id===this.target&&(this.target=-1),this.story&&e.kind===5&&(this.heal(9),this.sound("pickup",e))),_}nearest(e=10,t=!1,n=!1){let s=null,r=e;for(let o of this.enemies){if(o.hp<=0)continue;let a=Cn(o.x-this.x,o.z-this.z);if(t&&o.kind>=6&&a<e)return o;let l=a;if(n&&Number.isFinite(this.cameraYaw)){let c=-(o.x-this.x)*ui(this.cameraYaw)-(o.z-this.z)*fi(this.cameraYaw);if(c<-.48)continue;l+=(1-c/kt(.001,a))*2.2}l<r&&(r=l,s=o)}return s}toggleLock(){let e=this.target>=0,t=Number.isFinite(this.cameraYaw),n=this.target>=0?null:t?dx(this,this.cameraYaw):this.nearest(32,!0);this.target=n?.id??-1,this.note(n?"\u9396\u5B9A\u3000\u30FB\u3000"+Yt[n.kind][0]:e?"\u81EA\u7531\u7784\u6E96":"\u524D\u65B9\u6C92\u6709\u53EF\u9396\u5B9A\u7684\u6575\u4EBA",.77),this.sound("select",null,.52)}cycleLock(){let e=this.enemies.filter(s=>s.hp>0&&Cn(s.x-this.x,s.z-this.z)<26).sort((s,r)=>Li(s.x-this.x,s.z-this.z)-Li(r.x-this.x,r.z-this.z));if(!e.length)return;let t=e.findIndex(s=>s.id===this.target),n=e[(t+1)%e.length];this.target=n.id,this.note("\u9396\u5B9A\u3000\u30FB\u3000"+Yt[n.kind][0],.88),this.sound("select",null,.42)}swap(){if(this.shift>0)return;if(this.move&&!this.move.fired){this.queuedSwap=!0;return}this.weapon=1-this.weapon,this.shift=.39,this.charge=0,this.sound("sheathe",null,.79,this.weapon?.82:1.24);let e=this.t-this.lastMove<1.4&&this.prior!==6&&this.lastConfirmed===this.lastMove;e&&(this.relay=.81,this.move=null,this.cooldowns[0]=0,this.buffer={id:0,until:this.t+.41}),this.note(this.weapon?e?"\u8599\u5200\u3000\u30FB\u3000\u56DE\u62C9":"\u63DB\u6B66\u3000\u30FB\u3000\u8599\u5200":e?"\u592A\u5200\u3000\u30FB\u3000\u62D4\u65AC":"\u63DB\u6B66\u3000\u30FB\u3000\u592A\u5200")}press(e){if(!(this.modal||this.bench||e<0||e>7)){if(e===7){this.cooldowns[7]<=.04&&(!this.move||this.move.fired)&&(this.charge=.001,this.move=null,this.sound("charge"));return}e===0&&this.buffer&&[1,2,6].includes(this.buffer.id)?this.buffer.queueStrike=!0:this.cooldowns[e]<.34&&(this.buffer={id:e,until:this.t+(e===0?.58:.34)})}}release(e){e===7&&this.charge>0&&(this.buffer={id:7,until:this.t+.36,charge:Pi(1,this.charge/.81)},this.charge=0)}attack(e){let t=this.enemies.find(f=>f.id===this.target&&f.hp>0),n=Number.isFinite(this.cameraYaw)&&!t?Dl(this.cameraYaw+di):this.face,s=!1;if((this.mx||this.mz)&&(e===6||!t))n=Li(this.mx,this.mz);else if(e!==6){let f=this.nearest(10,!1,!0),d=oc(this,f?Cn(f.x-this.x,f.z-this.z)+.35:10),p=t||d||f||Number.isFinite(this.cameraYaw)&&this.nearest(6);p&&(n=Li(p.x-this.x,p.z-this.z),s=Number.isFinite(this.cameraYaw)&&!t&&wx(Dl(n-this.cameraYaw-di))>.95)}this.face=n;let r=e===0&&this.relay>0,o=e===0&&!r&&this.t-this.lastMove<.92&&[1,2,6].includes(this.prior)?this.prior:-1;e===0&&(this.chain=this.t-this.lastMove>1||o>=0?1:this.chain%5+1),this.lastMove=this.t,this.prior=e,this.lastInput=e,this.lastDamage=0;let a=r?this.weapon?14:15:e===7?10:cm(e,this.chain,o),l=tn[a][2]*(this.weapon&&e===0?1.19:1)/(e===0?Pi(2.25,1+.12*this.up[5]):1),c=this.buffer?.charge||0,h=e===7?.07+.277*c:0;this.move={id:e,a:n,follow:o,clip:a,duration:l,remain:l*(1-h),fired:!1,turnToTarget:s,relay:r,charge:c},this.cooldowns[e]=e===0?l:ti[e][2]/(1+.14*this.up[5]),r&&(this.relay=0),(e===6||e===2||e===5)&&(this.inv=kt(this.inv,e===2?.234:e===6?.322:l+.1)),e===1&&(this.air=0,this.inv=kt(this.inv,.29)),e===6&&(this.evadeUntil=this.t+Wd,this.perfect=0,this.charge=0),o===6&&this.perfect>0&&this.transmit("perfectDraw"),e===5&&(this.note("\u5967\u7FA9\u3000\u30FB\u3000\u5343\u672C\u6AFB"),this.transmit("cutin"));let u=e===6?"step":e===2?"dash":e===5?"draw":e===7?"rival":o===6?"unsheathe":this.weapon?"heavyAir":"cutAir";this.sound(u,null,e===0?.59:.68,e===0?(this.weapon?.75:1.04)+this.chain*.063:e===5?.77:1.16)}strike(e){let{id:t,a:n,follow:s,relay:r,charge:o}=e,[,,,a,l,c,h]=ti[t],u=t===0&&this.chain===5&&s<0&&!r,f=[16748209,16766589,7597823,14060031,5694975,16742319,8519612,16766811][t];this.weapon&&(a*=1.27,l=Pi(di,l*1.34),c*=.95),a*=1+.12*Pi(12,this.up[6]),s===1&&(c*=2.5,a*=1.5,l=di,h=12,this.air=.15,this.note("\u98DB\u71D5\u6D3E\u751F \u30FB \u589C\u6AFB")),s===2&&(c*=2,a*=1.75,l=di,h=9,this.note("\u7A7F\u96F2\u6D3E\u751F \u30FB \u56DE\u5929")),s===6&&(c*=this.perfect>0?5:3,a*=1.65,h=14,this.note(this.perfect>0?"\u6975\u610F \u30FB \u8FD4\u6AFB\u5C45\u5408":"\u9583\u8EAB\u6D3E\u751F \u30FB \u5C45\u5408"),this.has(5)&&this.projectiles.some(g=>Cn(g.x-this.x,g.z-this.z)<=a)&&(this.projectiles=this.projectiles.filter(g=>Cn(g.x-this.x,g.z-this.z)>a),this.cooldowns[5]=0,this.sound("parry"),this.pulse(this.x,this.z,a,10738431),this.after.push({x:this.x,z:this.z,at:this.t+.17,power:180,r:19,color:12881151})),this.manual===2&&this.after.push({x:this.x,z:this.z,at:this.t+.21,power:97,r:a,color:14124031})),u&&(l=di,c*=2,h=10,a*=1.35),r&&(l=di,c*=this.weapon?2:3.67,a*=1.53,h=this.weapon?-21:11),t===7&&(c*=.76+o*2.15,a*=.84+o*.46,h=8+o*7);let d=s===6?7012351:r?9039816:s>=0?16759640:f;this.transmit("slash",{x:this.x,z:this.z,a:n,r:a,w:l,color:d,id:t,chain:this.chain}),(t>=3||u||r||s===1)&&this.pulse(this.x,this.z,a,d),(t===4||t===5)&&this.sound("storm",null,.78),t===5&&(this.sound("blast",null,.9,.91),this.transmit("petalStorm",{x:this.x,z:this.z,r:a})),t===3&&this.sound("dash",null,.53,.76),t===2&&this.has(1)&&this.ground.push({x:this.x,z:this.z,a:n,until:this.t+3,next:this.t});let p=Tm(this,n,a,l,c,t===7?90+o*51:u?57:0),x=0;for(let g of this.enemies){if(g.hp<=0||!gu(g.x-this.x,g.z-this.z,n,a,l))continue;(t===4||t===5)&&p<15&&this.transmit("lightning",{x:g.x,z:g.z,color:f});let v=c;t===2&&(g.mark=2.35),t===7&&this.up[2]&&(g.fire=5.4),u&&g.fire>0&&(g.fire=0,this.after.push({x:g.x,z:g.z,at:this.t+.08,power:85+22*this.up[2],r:4,color:16742964})),s===2&&g.mark>0&&this.up[1]&&(v+=61+21*this.up[1],this.transmit("lightning",{x:g.x,z:g.z,color:8186623}),g.mark=0),s===1&&g.y>0&&this.up[0]&&(v+=47+12*this.up[0],g.vy=-16);let _=u?this.has(0)?126:42:t===7?24+o*94:t===5?84:t===0?s>=0?27:8:25,w=this.hit(g,v,h,t===1?10.4:u||t===3?5:0,{manual:!0,breakPower:_,punish:r||s===6&&this.perfect>0||t===7&&o>=.88,element:t===4||t===5,freeze:s===6&&this.perfect>0&&this.up[3]?1.76:0});w>0&&(p++,x=kt(x,w))}p&&(r&&this.ledger.links++,t===7&&o>=.88&&this.ledger.heavy++,u&&this.ledger.cuts++,this.course&&Nm(this,e,u),this.lastConfirmed=this.lastMove,this.strikes++,this.shake(t===5?.39:t===0&&!u?.127:.26),this.stop=this.bench?0:this.guardAt===this.t?.046:t===0?u||s>=0?.057:.024:t===5?.099:.057,this.sound("clash",null,this.guardAt===this.t?.25:.63,.87+this.rand()*.3),this.weapon&&(r||u)&&this.sound("surge",null,.6,.95),this.sound("thump",null,u||s>=0?.73:.47,u?.84:1.14),p>2&&x>0&&this.transmit("damage",{x:this.x,z:this.z-1.5,amount:x,n:p,color:d}))}burst(e,t,n,s,r,o=0){this.pulse(e,t,n,r);for(let a of this.enemies)a.hp>0&&Cn(a.x-e,a.z-t)<n&&this.hit(a,s,4,0,{freeze:o,element:!0})}get blades(){return this.up[0]?Pi(16,(2+pi(this.up[0]/2))*(this.evolved(0)?2:1)):0}passives(e){for(let t of this.after)this.t>=t.at&&(this.burst(t.x,t.z,t.r,t.power,t.color),this.sound("parry",null,.29));this.after.length&&(this.after=this.after.filter(t=>this.t<t.at));for(let t of this.ground)if(this.t>=t.next){t.next=this.t+.51;for(let n=0;n<4;n++)this.burst(t.x-ui(t.a)*n*1.7,t.z-fi(t.a)*n*1.7,1.76,23,6799103)}this.ground.length&&(this.ground=this.ground.filter(t=>this.t<t.until));for(let t=0;t<4;t++){let n=this.up[t];if(!(!n||(this.auto[t]-=e)>0))if(this.auto[t]=kt(.106,[.17,2.2,3.4,4][t]/(1+.14*this.up[5])),t===0){let s=this.blades;for(let r=0;r<s;r++){let o=this.t*3.2+di*2*r/s,a=this.x+ui(o)*3.65,l=this.z+fi(o)*3.65;for(let c of this.enemies)c.hp>0&&Cn(c.x-a,c.z-l)<1.4&&this.hit(c,14+n*10,1)}}else if(t===1||t===2){let s=o=>Cn(o.x-this.x,o.z-this.z),r=this.enemies.filter(o=>o.hp>0&&s(o)<16).sort((o,a)=>(t===1?+(a.mark>0)-+(o.mark>0):0)||s(o)-s(a));if(!r.length){this.auto[t]=.26;continue}if(this.sound(t===1?"spark":"flare",null,t===1?.34:.23,t===1?1.47:1.27),t===1)for(let o of r.slice(0,Pi(20,2+n+(this.evolved(1)?3:0))))this.transmit("lightning",{x:o.x,z:o.z,color:7727871}),this.hit(o,45+30*n+(o.mark>0?80:0),2,0,{element:!0});else{let{x:o,z:a}=r[0],l=Pi(18,3+.55*n)*(this.evolved(2)?2:1);this.burst(o,a,l,50+25*n,16737314),this.transmit("burst",{x:o,z:a,color:16744241,count:12})}}else this.sound("crystal",null,.38,.91),this.burst(this.x,this.z,Pi(27,4+n),(this.evolved(3)?65:15)*n,6998783,Pi(4.1,1+n*.25))}}offerCards(e,t=e.length){this.offer=[];for(let n=0;n<3;n++)this.offer.push(e.splice(pi(this.rand()*(n?e.length:t)),1)[0])}upgrade(){this.rankAt=0,this.nextLevel=this.t+4.5,this.xp-=this.threshold,this.level++,this.offerCards(Jt.map((e,t)=>t),4),this.modal="upgrade",this.sound("bell",null,.52)}spoils(e){this.offerCards(ni.map((t,n)=>n).filter(t=>!this.has(t))),this.modal="spoils",this.caption=e,this.sound("treasure")}pick(e){if(!["upgrade","spoils"].includes(this.modal)||!Number.isInteger(e)||e<0||e>=this.offer.length)return;let t=this.offer[e];if(this.modal==="upgrade"){let n=this.evolved(t%4);this.up[t]++,t===7&&this.heal(45),t<4&&(this.auto[t]=0);let s=!n&&this.evolved(t%4);this.sound(s?"evolve":"bell",null,s?.72:.38,s?1:1.58),this.note(s?"\u9032\u5316\u3000\u30FB\u3000"+Jt[t%4][3]:Jt[t][1]+"\u3000\u30FB\u3000"+this.up[t]+" \u968E")}else this.relics.push(t),this.note("\u7372\u5F97\u3000\u30FB\u3000"+ni[t][0]),this.sound("pickup"),this.siege&&this.siege.drops.push(t),this.transmit("acquire",{k:t}),this.siege&&(this.checkpointDue=!0,this.checkpointName=this.siege.phase==="fork"?"\u897F\u8DEF\u88DC\u7D66\u7AD9":"\u8D64\u6A4B\u6230\u5229\u54C1");this.inv=kt(this.inv,.77),this.offer=[],this.modal="",this.buffer=null,this.charge=0}victory(){this.modal!=="win"&&(this.modal="win",this.clearDanger(),this.sound("flag"),this.transmit("win"))}step(e,t={}){if(this.modal)return;this.t+=e,this.inv-=e,this.air=kt(0,this.air-e),this.hurt=kt(0,this.hurt-e*2.7),this.notice-=e,this.shift=kt(0,this.shift-e),this.relay=kt(0,this.relay-e),this.perfect=kt(0,this.perfect-e),this.t-this.last>1.85&&(this.combo=0);for(let p=0;p<this.cooldowns.length;p++)this.cooldowns[p]=kt(0,this.cooldowns[p]-e);let n=t.x||0,s=t.z||0;this.bench&&(n=fi(this.t*.95),s=-ui(this.t*.95));let r=kt(1,Cn(n,s));this.mx=n/r,this.mz=s/r,this.cameraYaw=t.cameraYaw,this.move&&this.move.remain<=0&&(this.move=null),this.move?.id===0&&this.move.fired&&this.move.remain<.012&&t.slash&&!this.buffer&&!this.bench&&(this.move=null,this.cooldowns[0]=0),this.queuedSwap&&(!this.move||this.move.fired)&&(this.queuedSwap=!1,this.swap()),this.buffer?.until<this.t&&(this.buffer=null);let o=this.buffer?.id??(t.slash?0:-1);this.charge>0&&(this.charge+=e,this.charge>=.81&&this.charge-e<.81&&(this.sound("parry",null,.4),this.pulse(this.x,this.z,2.4,16770969)),o!==6&&(o=-1)),this.bench&&(o=[5,4,3,2,1,0].find(p=>this.cooldowns[p]<=0&&(p!==5||this.t>4))??-1),o>=0&&this.cooldowns[o]<=0&&(!this.move||!this.bench&&this.move.fired&&(o===6||this.move.id===0&&o>0))&&(this.attack(o),this.buffer=this.buffer?.queueStrike?{id:0,until:this.t+.56}:null);let a=this.mx||this.mz;if(this.target>=0){let p=this.enemies.find(x=>x.id===this.target);!p||p.hp<=0||Cn(p.x-this.x,p.z-this.z)>37?this.target=-1:this.move||(this.face=Li(p.x-this.x,p.z-this.z))}if(this.target<0&&!this.move)if(Number.isFinite(t.cameraYaw)){let p=this.mx*ui(t.cameraYaw)+this.mz*fi(t.cameraYaw);a?this.face=p>.54*Cn(this.mx,this.mz)&&!this.charge?Li(this.mx,this.mz):fx(t.cameraYaw,this.mx,this.mz):this.charge&&(this.face=Dl(t.cameraYaw+di))}else a&&(this.face=Li(this.mx,this.mz));let l=this.move?1-this.move.remain/this.move.duration:0,c=this.move?.id===0?.72+1.82*Math.cos(di*l)**2:3.15,h=Li(this.mx,this.mz)-this.face,u=Number.isFinite(t.cameraYaw)?7.95/(1+.48*wx(ui(h))+.235*kt(0,-fi(h))):7.95,f=this.charge>0?3.1:this.move?c:u;if(this.x+=f*this.mx*e,this.z+=f*this.mz*e,a&&!this.move){let p=Dd(ui(h),fi(h),this.charge>0);this.foot-=e,this.foot<=0&&(this.foot=.285,this.#e=this.rand());let x=this.walk;if(this.walk+=e*f*Cn(this.mx,this.mz)/p,x===0||pi(2*(x+.104))!==pi(2*(this.walk+.104))){let g=this.story&&this.z<-110&&this.z>-150;this.sound(g?"walkWood":"walkStone",null,g?.185:.152,(g?.73:.98)+this.#e*.24)}}if(this.move){let p=this.move;p.remain-=e;let x=1-p.remain/p.duration,g=p.id===6?26:p.id===2&&x<.61?24:p.id===0?(Fd(x)-Fd(x-e/p.duration))*p.duration*3/e:0;this.x+=ui(p.a)*g*e,this.z+=fi(p.a)*g*e,hs(this,this),!p.fired&&x>=tn[p.clip][3]&&(p.fired=!0,p.id===1&&(this.air=.69),p.id!==6?this.strike(p):this.pulse(this.x,this.z,1.57,16777215)),(p.id===6||p.id===2)&&x<.76&&this.transmit("dash",{x:this.x,z:this.z,a:p.a})}hs(this,this),this.passives(e),hx(this,e);let d=0;for(let p=this.enemies.length-1;p>=0;p--)this.enemies[p].hp<=0&&(this.enemies.splice(p,1),d++);if(!this.story&&!this.practice)for(let p=0;p<d;p++)this.spawn(!1);this.course?Dm(this):this.practice&&!this.enemies.length&&this.victory();for(let p=this.fallen.length-1;p>=0;p--){let x=this.fallen[p];x.age+=e,x.x+=x.vx*e,x.z+=x.vz*e,x.y+=x.vy*e,x.vy-=17*e,x.age>.68&&this.fallen.splice(p,1)}if(this.hp<=0){this.dead=!0,this.modal="loss",this.sound("loss");return}this.story&&(Sx(this,e),_m(this)),this.claimHunt&&!this.modal&&(this.claimHunt=!1,this.relics.length<=3?this.spoils("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000\u6230\u5229\u54C1"):(this.xp+=this.threshold,this.note("\u8FFD\u7375\u6210\u529F\u3000\u30FB\u3000\u984D\u5916\u5F37\u5316"))),this.kind===2&&pi((this.t-e)/30)<pi(this.t/30)&&this.note("\u7B2C "+(1+pi(this.t/30))+" \u9663\u3000\u30FB\u3000\u6575\u8ECD\u589E\u63F4"),!this.modal&&!this.bench&&!this.practice&&this.xp>=this.threshold&&(this.rankAt||(this.rankAt=kt(this.t+.72,this.nextLevel)),this.t>=this.rankAt&&this.upgrade())}};var Fl=(i,e,t)=>i+(e-i)*t,Ex=(i,e,t)=>(i+(e-i+1)%1*t)%1;function Lw(i,e,t){if(!i||t>=1||e.win)return e;let n=i.index===e.index&&i.weapon===e.weapon,s=Ex(i.cycle,e.cycle,t),r=e.index===1?s:e.index===0?n?Ex(i.u,e.u,t):e.u:n&&i.u<=e.u?Fl(i.u,e.u,t):e.u;return{...e,t:Fl(i.t,e.t,t),x:Fl(i.x,e.x,t),z:Fl(i.z,e.z,t),air:Math.abs(e.air-i.air)<.1?Fl(i.air,e.air,t):e.air,cycle:s,u:r}}function Rx(i){let e=0,t=null,n=null;function s(){e=0,t=n=null}function r(o,a,l,c){for(e+=a;!o.modal;){if(o.stop>0){let u=Math.min(o.stop,e);if(o.stop-=u,e-=u,o.stop>0)break}if(e+1e-10<i)break;e=Math.max(0,e-i),t=n??Vi(o),n=null;let h=o.move?.fired;o.step(i,l),o.checkpointDue&&c(o),o.stop>0&&(n=Vi(o),!h&&o.move?.fired&&n.index===o.move.clip&&(n.u=tn[n.index][3]))}return o.modal?(s(),Vi(o)):n||Lw(t,Vi(o),e/i)}return{advance:r,reset:s}}var{sin:Kd,cos:Zd,min:Px,max:Cx,atan2:Jd,hypot:Nw,exp:Ix}=Math,Yd=i=>Jd(Kd(i),Zd(i)),mi=(i,e,t)=>i+(e-i)*t;function Lx(i){let e=i.getObjectByName("Head"),t=new O,n=new O,s=new O,r=new O,o=new O,a=new O,l=-1,c=0,h=0;function u(d,p,x){let g=l!==p.serial;l=p.serial;let v=p.age,_=p.mix,w=so(0,p.hold,v),S=p.kind==="bloom",y=p.kind==="victory";t.set(0,.133,.08).applyMatrix4(e.matrixWorld),n.set(0,0,1).transformDirection(e.matrixWorld);let b=S?mi(.63,.354,w):y?mi(-.53,-.13,w):mi(-.36,.11,w),m=Jd(n.x,n.z)+b;g&&(c=m,a.copy(t));let M=1-so(p.hold-.024,p.hold+.075,v);c+=Yd(m-c)*(1-Ix(-x*14))*M,a.lerp(t,1-Ix(-x*(y?16:24)));let C=(S?mi(1.67,1.17,w):y?mi(1.97,1.38,w):mi(1.32,1.085,w))+.92*Cx(0,1.25-d.aspect),A=S?.036:f(y,w),E=Px(1.87,Cx(.46,d.aspect)),R=C*E*(d.aspect<1?.036:.098),L=C*(y?.135:S?.064:.048),D=d.position,F=D.x-a.x,U=D.z-a.z,G=Jd(F,U),V=Yd(c-G);g||v<=p.hold?h=V:h+=Yd(V-h);let X=G+h*_,Q=mi(Nw(F,U),C,_);d.getWorldDirection(o),o.multiplyScalar(D.distanceTo(a)).add(D),s.copy(a),s.y-=L,s.x-=Zd(X)*R,s.z+=Kd(X)*R,r.set(a.x+Q*Kd(X),mi(D.y,a.y+A,_),a.z+Q*Zd(X)),D.copy(r),o.lerp(s,_),d.lookAt(o);let ce=S?mi(-.056,.035,w):y?-.012:mi(.076,-.027,w);return d.rotateZ(ce*_),d.updateMatrixWorld(),{depth:-n.copy(t).applyMatrix4(d.matrixWorldInverse).z,yaw:X,mix:_}}function f(d,p){return d?mi(-.21,-.056,p):mi(.036,-.092,p)}return{place:u}}function Nx(i){let e=new Ai,t=new kn(-1,1,1,-1,0,2);t.position.z=1;let n=new Fe,s=new mn(1,1,{depthTexture:new Ei(1,1,Zn),samples:2}),r={frame:{value:s.texture},distances:{value:s.depthTexture},stepUV:{value:new Fe},eye:{value:1},weight:{value:0},range:{value:new Fe}},o=new zt({uniforms:r,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 st;
    uniform sampler2D frame,distances;
    uniform vec2 stepUV,range;
    uniform float eye,weight;
    void main(){
      float depth=texture2D(distances,st).r;
      float z=range.x*range.y/(range.y-depth*(range.y-range.x));
      float blur=smoothstep(.32,2.82,abs(z-eye))*weight;
      vec3 col=texture2D(frame,st).rgb;
      if(blur>.025){
        vec3 samples=col;
        vec2 v=vec2(1.,0.);
        for(int i=0;i<12;i++){
          v=mat2(-.73737,-.67549,.67549,-.73737)*v;
          vec2 delta=stepUV*blur*v*sqrt((float(i)+.6)/12.);
          samples+=texture2D(frame,st+delta).rgb;
        }
        col=mix(col,samples/13.,min(1.,blur*2.5));
      }
      float edge=smoothstep(.19,.74,distance(st,vec2(.54,.54)));
      col*=1.+weight*(vec3(.038,.009,.003)-.25*edge);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`}),a=new dt(new Ot(2,2),o);a.frustumCulled=!1,e.add(a);function l(c,h,u){i.getDrawingBufferSize(n);let f=Px(1,1728/n.x,1080/n.y);s.setSize(Math.round(n.x*f),Math.round(n.y*f)),r.eye.value=u.depth,r.weight.value=u.mix,r.range.value.set(h.near,h.far),r.stepUV.value.set(.005*n.y/n.x,.005),i.setRenderTarget(s),i.render(c,h),i.setRenderTarget(null),i.render(e,t)}return{draw:l}}function Dx(i,e,t){let n=t.getObjectByName("Head"),s=6,r=document.querySelector("#profile .portrait");for(let b of["Portrait","Cornea","SakuraSilk","Scarlet","Kanzashi","Hizakura_Skin"]){let m=t.getObjectByName(b);m&&m.layers.enable(s)}let o=new Ts(16775423,15315910,1.53),a=new Kn(16770519,2.11);o.layers.set(s),a.layers.set(s),e.add(o,a,a.target);let l=new kn(-.3,.3,.3,-.3,.08,3);l.layers.set(s);let c=new mn(192,192,{samples:2}),h=new dt(new ol(1,64),new ft({map:c.texture,depthTest:!1,depthWrite:!1,toneMapped:!1})),u=new Ai;u.add(h);let f=new kn(-1,1,1,-1,0,3);f.position.z=1;let d=new O,p=new _t,x=new ht,g=new Ae,v=null,_=-1/0,w=!1;function S(){v=null}function y(b,m,M){if(w!==b&&(r.classList.toggle("live",b),w=b,v=null,_=-1/0),!b||((!v||!v.width)&&(v=r.getBoundingClientRect()),!v.width))return;let I=i.autoClear,C=i.shadowMap.autoUpdate;if(i.getViewport(x),i.shadowMap.autoUpdate=!1,m<_||m-_>=1/22){_=m,n.getWorldQuaternion(p),d.set(0,.127,.075).applyMatrix4(n.matrixWorld),l.up.set(0,1,0).applyQuaternion(p),l.position.set(-.31+.057*Math.sin(m*2.1),.035,1.48).applyQuaternion(p).add(d),l.lookAt(d),a.position.set(-1.79,3.1,3.6).applyQuaternion(p).add(d),a.target.position.copy(d);let A=i.getClearAlpha();i.getClearColor(g),i.setRenderTarget(c),i.setClearColor(M?10104895:5709883,1),i.render(e,l),i.setRenderTarget(null),i.setClearColor(g,A)}i.autoClear=!1,i.setViewport(v.left,innerHeight-v.bottom,v.width,v.height),i.render(u,f),i.setViewport(x),i.autoClear=I,i.shadowMap.autoUpdate=C}return{paint:y,resize:S}}var sr=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Zr(i,e){if(e<-19&&e>-37&&i>6&&i<21)return 1.27*sr(6,12,i)*(1-sr(18,21,i))*sr(19,24,-e)*(1-sr(32,37,-e));if(e<-154&&e>-193){let t=Math.abs(i);return 1.38*sr(8,15,t)*(1-sr(23,27,t))*sr(154,162,-e)*(1-sr(184,193,-e))}return 0}var Ux=`
float riseAt(vec2 p) {
 float x=p.x;
 float d=-p.y;
 if(d>19.&&d<37.&&x>6.&&x<21.)return 1.27*smoothstep(6.,12.,x)*(1.-smoothstep(18.,21.,x))*smoothstep(19.,24.,d)*(1.-smoothstep(32.,37.,d));
 if(d>154.&&d<193.)return 1.38*smoothstep(8.,15.,abs(x))*(1.-smoothstep(23.,27.,abs(x)))*smoothstep(154.,162.,d)*(1.-smoothstep(184.,193.,d));
 return 0.;
}
`;function Su(i,e,t){let n=i.attributes.position;for(let s=0;s<n.count;s++)n.setZ(s,Zr(n.getX(s)+e,t-n.getY(s)));return i.computeVertexNormals(),i}var{sin:Dw,cos:Uw,PI:Fw,abs:Ow,pow:Fx}=Math,Ol=1775664,Ox=3684691,oa=14261077,rr=5317941,jd=6382982,$d=new Map;function ra(i,e,t,n,s,r,o=1){$d.has(r)||$d.set(r,new Ae(r));let a=$d.get(r);for(let l of[e,t,n,e,n,s])i.p.push(...l),i.c.push(a.r*o,a.g*o,a.b*o)}function kx(i,e,t,n,s,r,o,a){let l=o?24:10;for(let c=0;c<4;c++){let h=c*Fw*.5,u=Dw(h),f=Uw(h),d=c%2?.696:.868,p=c%2?.868:.696,x=(_,w,S=0,y=1)=>{let b=(1-(a?.81:.476)*w)*y,m=_*d*s*b,M=p*s*b,I=(.027+.048*Fx(Ow(_),4.4))*(1-w)+(.17+(a?.128:0))*Fx(w,1.6);return[e+m*f+M*u,t+r*(I+S),n+M*f-m*u]},g=[1.19,.83,.71,1.01][c];for(let _=0;_<l;_++){let w=-1+_*2/l,S=w+2/l,y=o?4:2;for(let b=0;b<y;b++){let m=b/y,M=(b+1)/y;ra(i,x(w,m),x(S,m),x(S,M),x(w,M),Ox,g*(.85+.085*b+_%2*.083))}if(ra(i,x(w,0,-.035),x(S,0,-.035),x(S,0),x(w,0),Ol,g),o){ra(i,x(w,0,.001,1.001),x(S,0,.001,1.001),x(S,0,.007,1.001),x(w,0,.007,1.001),jd,g);let b=w+.007;if(ra(i,x(w,0,.005),x(b,0,.005),x(b,.56,.014),x(w,.56,.014),jd,.75*g),ra(i,x(w,.56,.014),x(b,.56,.014),x(b,1,.006),x(w,1,.006),jd,.67*g),_%2===0){let m=x(w,0,-.017,1.001);i.box(_%6===0?oa:7426394,...m,.014*r,.013*r,.007*r,0,h)}}ra(i,x(w,0,-.04,.68),x(S,0,-.04,.68),x(S,0,-.035),x(w,0,-.035),3612467,g)}let v=x(1,0,.018);i.box(oa,...v,.018*r,.066*r,.02*r,0,h,.18),(a||o)&&i.solid("rock",oa,v[0],v[1]+.043*r,v[2],.022*r,.042*r,.022*r,.24,h,.29)}if(a){i.box(Ox,e,t+.296*r,n,s*.385,.049*r,s*.29);for(let c of[-1,1])i.box(Ol,e+s*c*.19,t+.33*r,n,s*.22,.046*r,s*.157,0,0,.21*c),i.solid("rock",oa,e+s*c*.267,t+.399*r,n,.024*r,.083*r,.039*r,0,0,-.29*c)}}function kl(i,e,t,n,s,r){let o=r>=6.05;for(let a=0;a<s;a++){let l=r*(1-.088*a),c=t+a*r*.392;i.box(14073516,e,c+.156*r,n,l*1.24,.332*r,l*.98),i.box(3745085,e,c+.211*r,n,l*1.269,.159*r,l*1.024),i.box(rr,e,c+.116*r,n,l*1.304,.027*r,l*1.052),i.box(Ol,e,c+.29*r,n,l*1.39,.028*r,l*1.093);for(let h of[-1,1]){for(let u=-4;u<=4;u++){let f=(u+a*3)%5!==0;i.glow(f?16759149:13857101,e+l*u*.129,c+.215*r,n+h*l*.517,l*.09,.089*r,.048),i.glow(f?16756316:12543049,e+h*l*.638,c+.215*r,n+l*u*.104,.048,.084*r,l*.069),o&&(i.box(rr,e+l*u*.129,c+.215*r,n+h*(l*.517+.038),l*.0057,.091*r,.037),i.box(rr,e+h*(l*.638+.038),c+.215*r,n+l*u*.104,.037,.086*r,l*.0057))}if(o){for(let u of[-1,1])i.box(rr,e,c+(.215+u*.018)*r,n+h*(l*.517+.041),l*1.207,.0041*r,.025),i.box(rr,e+h*(l*.638+.041),c+(.215+u*.018)*r,n,.025,.0041*r,l*.958);i.box(rr,e,c+.071*r,n+h*l*.501,l*1.25,.009*r,.03*r),i.box(10310962,e,c+.146*r,n+h*l*.522,l*1.3,.015*r,.05*r);for(let u=-4;u<=4;u++)i.box(rr,e+l*u*.145,c+.077*r,n+h*l*.499,.018*r,.134*r,.039*r);for(let u of[-1,1])i.box(Ol,e+u*.619*l,c+.16*r,n+h*.491*l,.062*r,.329*r,.063*r),i.box(oa,e+u*.619*l,c+.127*r,n+h*.491*l,.066*r,.007*r,.066*r)}}kx(i,e,c+.266*r,n,l,r,o,a===s-1)}if(r>=9){let a=n+r*.57;i.box(Ol,e,t+r*.125,a,r*.284,r*.253,r*.092);for(let l=-6;l<=6;l++)i.box(l%2?9318969:7348279,e+r*.018*l,t+r*.11,a+r*.057,r*.016,r*.217,r*.047);for(let l of[-1,1])i.cyl(rr,e+r*.151*l,t+r*.113,a+.107*r,.016*r,.231*r,.016*r),i.box(oa,e+r*.033*l,t+r*.11,a+.084*r,.024*r,.024*r,.009*r,0,0,.785);kx(i,e,t+r*.218,a,r*.268,r*.286,!1,!1)}}var kw=new Ot(2.5,3.5),Bw=new Ot(3.8,6.1),zx=`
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
`,zw=zx+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);
 p.x+=.033*sin(p.y*11.+time*6.)+.075*sin(time*5.11)*p.y*p.y;
 float c=field(p*vec2(6.,4.)+vec2(.27*time,-time*3.89));
 float a=1.-abs(p.x)*2.9-p.y*1.5+1.6*(c-.41)*(.47+p.y);
 float mask=smoothstep(.01,.143,a)*smoothstep(.02,.099,p.y)*(1.-smoothstep(.82,.99,p.y));
 vec3 col=mix(vec3(1.,.059,.024),vec3(1.,.442,.018),smoothstep(.13,.37,a));
 col=mix(col,vec3(1.,.989,.535),smoothstep(.42,.81,a));
 gl_FragColor=vec4(col,mask);
}`,Gw=zx+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);p.x+=.1*sin(p.y*7.+time)*p.y;
 float c=field(p*3.+vec2(1.89,time*-.68));
 float a=(1.-smoothstep(.13,.47,abs(p.x)))*(1.-smoothstep(.27,1.,p.y))*smoothstep(0.,.24,p.y);
 gl_FragColor=vec4(.43,.35,.44,a*smoothstep(.24,.84,c)*.54);
}`;function Bx(i,e,t,n){return new dt(i,new zt({uniforms:{time:t},side:St,transparent:!0,depthWrite:!1,blending:n?Fn:er,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e}))}function Gx(i,e,t,n){let s=[We.first,We.second,[13.3,-217],[-13.3,-217],[12.8,-231],[-12.8,-231]],r={value:0},o=s.map(([c,h],u)=>{let f=c+(u<2?2.82:0),d=Zr(f,h),p=new wn,x=Bx(kw,zw,r,!1),g=Bx(Bw,Gw,r,!1),v=new Zs(t);v.position.y=1,v.scale.set(5.48,6.48,1),x.position.y=1.49,g.position.y=3.99,g.renderOrder=-2;let _=new dt(new Ot(6,6),new ft({transparent:!0,depthWrite:!1,map:n,blending:Fn,opacity:.41}));_.position.y=-2.354,_.rotation.x=-Math.PI*.5,p.position.set(f,d+2.39,h),p.add(x,g,v,_),p.scale.set(1,1,1),i.add(p),e.cyl(3154487,f,d+.24,h,.685,.476,.685),e.cyl(10958128,f,d+.61,h,.348,.818,.348),e.cyl(3283749,f,d+1.45,h,.288,1.84,.288);for(let w of[.94,1.21,2.056])e.cyl(16302200,f,d+w,h,.36,.138,.36);e.cyl(2300464,f,d+2.19,h,.565,.437,.565),e.cyl(15639376,f,d+2.36,h,.73,.112,.73);for(let w=0;w<9;w++){let S=Math.PI*2*w/9;e.box(7815756,f+Math.sin(S)*.579,d+2.44,h+Math.cos(S)*.579,.081,.37,.092,0,S)}return p}),a=new Dn(new $s(1),new ft({color:16762198}),180);a.frustumCulled=!1,i.add(a);let l=new pt;return function(c,h,u){r.value=u,a.count=0;for(let f=0;f<o.length;f++){let d=o[f],{x:p,y:x,z:g}=d.position;if(d.visible=!!(f>1||c.flames[f])&&Math.abs(h.position.z-g)<72,!!d.visible){d.rotation.y=Math.atan2(h.position.x-p,h.position.z-g),d.children[0].scale.y=.983+.098*Math.sin(u*11+f),d.children[2].material.opacity=.557+.072*Math.sin(u*14);for(let v=0;v<19;v++){let _=(u*.78+v*.37+f)%1,w=f+3.1*v+_*2;l.position.set(p+.57*Math.sin(w),x+_*4.21,g+.434*Math.cos(w)),l.scale.set(.019,.049*(1-_),.022),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix)}}}a.instanceMatrix.needsUpdate=!0}}var{abs:LE,min:Hw,max:NE,sin:Ns,cos:Ls,PI:Vx,sqrt:Hx}=Math,Ni=Vx*2;function Wx(i,e){let t=e(47006);function n(s,r,o,a,l,c,h){let u=h?14:23,f=i(Math.ceil(a*u),Math.ceil(l*u),(x,g,v)=>{x.translate(g/2,v/2),x.scale(g/a,v/l),x.translate(-r,-o);let _=o-l/2,w=o+l/2;function S(I,C,A,E,R,L=.04){x.beginPath(),x.moveTo(I,C),x.lineTo(A,E),x.strokeStyle=R,x.lineWidth=L,x.stroke()}function y(I,C,A,E,R=.04){x.strokeStyle=E,x.lineWidth=R,x.beginPath(),x.arc(I,C,A,0,Ni),x.stroke()}function b(I,C,A,E,R=1){x.save(),x.translate(I,C),x.scale(1,R);let L=x.createRadialGradient(0,0,0,0,0,A);L.addColorStop(0,E),L.addColorStop(1,E.slice(0,7)+"00"),x.fillStyle=L,x.fillRect(-A,-A,A*2,A*2),x.restore()}function m(I,C,A,E){x.save(),x.translate(I,C),y(0,0,A,E,.13),y(0,0,A*.935,E,.045);for(let R=0;R<5;R++){x.rotate(Ni/5),x.beginPath(),x.moveTo(0,0),x.bezierCurveTo(-A*.38,-A*.32,-A*.47,-A*.77,-A*.127,-A*.84),x.lineTo(0,-A*.716),x.lineTo(A*.127,-A*.84),x.bezierCurveTo(A*.47,-A*.77,A*.38,-A*.32,0,0),x.lineWidth=.087,x.strokeStyle=E,x.stroke(),x.beginPath(),x.arc(0,-A*.37,A*.046,0,Ni),x.fillStyle=E,x.fill();for(let L=0;L<3;L++){let D=(L-1)*.161;S(0,0,A*Ns(D)*.54,-A*Ls(D)*.54,E,.042)}}x.restore()}function M(I,C,A,E,R,L="#dbb47252"){let D=Math.hypot(A-I,E-C);x.save(),x.translate(I,C),x.rotate(Math.atan2(A-I,C-E));for(let F of[-1,1]){S(R*F,0,R*F,-D,"#25132788",.71);for(let U of[-.35,.35])S(F*(R+U),0,F*(R+U),-D,L,.049);for(let U=.46;U<D;U+=2.9){let G=F*R;S(G-.18,-U,G,-U-.22,L,.052),S(G,-U-.22,G+.18,-U,L,.052),S(G+.18,-U,G,-U+.22,L,.052),S(G,-U+.22,G-.18,-U,L,.052)}}x.restore()}if(h)m(0,0,4.9,"#f6cc9976");else{if((o>-65||o<-150&&o>-201)&&M(0,w,0,_,5.99),o<-201&&m(0,-220,8.5,"#e4b97b51"),o>-110&&o<-65){M(0,-64,0,-110,5);for(let I of[-1,1])M(I*4,-67,I*23,-86,2.68,I===1?"#ffc26699":"#86ffdd91"),M(I*23,-88,I*5,-106,2.68,I===1?"#ffc26699":"#86ffdd91"),m(I*22,-87,3.39,I===1?"#ffc26670":"#86ffdd70")}c&&(M(0,-109,0,-151,8.32),m(0,-130,6.23,"#ffcc756d")),o>-65&&(m(0,-50,4.35,"#ffdb8368"),m(0,1,3.52,"#eb986057"),M(6,-23,13,-29,2.08));for(let I of Ra){if(I>w+2||I<_-12)continue;let C=I===-199?1.94:1.28;x.save(),x.transform(1,.023,.69,1,0,I);for(let A of[-1,1])S(A*4.7*C,0,A*4.59*C,5.86*C,"#1109216e",.72*C),b(A*4.7*C,0,1.94,"#1a0c22c7",.64);S(-8*C,5.85*C,8*C,5.85*C,"#10091e70",.81*C),S(-6.52*C,4.64*C,6.52*C,4.64*C,"#10091e55",.39*C),x.restore()}}for(let I of[-1,1]){let C=h?30:a*.5,A=x.createLinearGradient(I*(C-8),0,I*C,0);A.addColorStop(0,"#120b2700"),A.addColorStop(1,"#120c268f"),x.fillStyle=A,x.fillRect(I*(C-8),_,8*I,l);for(let E=0;E<l*.41;E++){let R=I*(C-1-t()*5),L=_+l*t();if(b(R,L,4+t()*6,"#130c3057",.79),!c)for(let D=0;D<17;D++){let F=t()*Ni,U=t()*6;b(R+Ns(F)*U,L+Ls(F)*U,1.4+2*t(),"#0b0c2245",.62)}}}if(!h&&!c)for(let I=0;I<a*l*.37;I++){let C=I%2===0?-1:1,A=C*a*.51,E=_+l*t(),R=t()**2*Hw(15,a*.38),L=A-R*C,D=E+Ns(I)*R,F=["#fd939fa6","#fcb2c1a8","#ffc2d580","#f1588366"];x.fillStyle=F[I%4],x.beginPath(),x.ellipse(L,D,.042+t()*.066,.044,t()*Ni,0,Ni),x.fill()}for(let I=0;I<a*l*.062;I++)b((t()-.5)*a,_+l*t(),2.3+4.6*t(),I%2?"#13213a31":"#ffbf9721",.62)}),d=!h&&(o===-25||o===-175.5)?Su(new Ot(a,l,a*2,l*2),r,o):new Ot(a,l),p=new dt(d,new ft({map:f,depthWrite:!1,transparent:!0}));p.position.set(r,.008,o),p.rotation.x=-Vx*.5,p.renderOrder=-3,s.add(p)}return n}function Qd(i,e,t,n){if(!e.length)return;let s=()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296),r=35046,o=t(512,512,c=>{let h=["#7a2d55","#9f385e","#c84e75","#e1738e","#ef8daa","#ffb9c5","#ffe6d5"];function u(f,d,p,x,g){c.fillStyle=h[Math.min(6,Math.max(0,x))],c.beginPath();for(let v=0;v<5;v++){let _=g+v*1.25664;c.moveTo(f,d),c.ellipse(f+p*.43*Ls(_),d+p*.43*Ns(_),p*.567,p*.327,_,0,Ni)}c.fill()}c.lineCap="round";for(let f=0;f<64;f++){let d=s()*Ni;c.beginPath(),c.moveTo(255,302),c.quadraticCurveTo(256+156*Ns(d+.15),304+142*Ls(d),256+206*Ns(d),249+172*Ls(d)),c.strokeStyle=f%2?"#6f3447":"#9d4155",c.lineWidth=1.1+s()*3,c.stroke()}for(let f=0;f<125;f++){let d=s()*Ni,p=Hx(s())*190,x=256+Ns(d)*p,g=256+Ls(d)*p,v=Math.round(3.15+(256-g)/77+s()*1.2);for(let _=0;_<27;_++){let w=s()*Ni,S=8+Hx(s())*55,y=x+Ns(w)*S,b=g+.68*Ls(w)*S,m=7.3+s()*13.3;u(y,b,m,v-Math.floor(s()*2.67),w),_%3===1&&u(y,b-m*.42,m*.57,v+1,w+.1)}}for(let f=0;f<230;f++){let d=s()*Ni,p=182+s()*65;u(256+Ns(d)*p,256+Ls(d)*p*.925,2.7+s()*7.5,Math.round(4.6-1.7*Ls(d)+s()),d)}}),a=new Dn(new Ot(1,1),new ft({map:o,side:St,alphaTest:.424,clippingPlanes:[n]}),e.length*2),l=new pt;for(let c=0;c<e.length;c++){let[h,u,f,d,p,x]=e[c];for(let g=0;g<2;g++){l.position.set(h,u,f),l.scale.set(d*(g?2.47:2.74),d*(g?1.58:1.66),d),l.rotation.set((g?-1.07:-.26)-s()*.25,x+g*1.58+(s()-.5)*.68,(s()-.5)*.58,"YXZ"),l.updateMatrix(),a.setMatrixAt(c*2+g,l.matrix);let v=(p===-1?.6:p===0?.78:.97)*(.82+s()*.3);a.setColorAt(c*2+g,new Ae(v,v*(p===-1?.65:.95),v*(p===-1?.73:1.04)))}}a.frustumCulled=!1,i.add(a),e.length=0}var{PI:un,sin:Xx,cos:Vw}=Math,Ds=2299946,Jr=11873079,$n=16301676,aa=6435386,qx=16309676;function Ww(i){for(let e of[-1,1])i.box(Ds,e*.55,.74,0,.143,1.88,.189,0,0,e*.14),i.box(aa,e*.6,.13,0,.286,.271,1.24);i.cyl(Jr,0,1.516,0,.819,.865,.819,un/2,0,0);for(let e of[-1,1]){i.cyl($n,0,1.516,.421*e,.853,.112,.853,un/2,0,0),i.cyl(Ds,0,1.516,.495*e,.784,.079,.784,un/2,0,0),i.cyl(qx,0,1.516,.548*e,.732,.064,.732,un/2,0,0),i.cyl(Jr,0,1.516,.599*e,.443,.041,.443,un/2),i.box($n,0,1.516,.642*e,.338,.338,.05,0,0,un/4);for(let t=0;t<12;t++){let n=t*un/6;i.solid("rock",Ds,.644*Xx(n),1.516+.644*Vw(n),.62*e,.05,.05,.045)}}}function Xw(i){i.box(aa,0,.812,0,1.73,.245,2.08);for(let e of[-1,1]){for(let t of[-1,1])i.cyl(Ds,e*.97,.478,t*.62,.481,.182,.481,0,0,un/2),i.cyl($n,e*1.07,.478,t*.62,.256,.083,.256,0,0,un/2);i.box(aa,.74*e,1.304,0,.161,1.04,.18,.16,0,0),i.box(Jr,1.027*e,1.794,.57,2.217,.178,.177,0,e*.292,.05*e),i.box($n,2.09*e,1.826,.249,.127,.239,.21),i.box(qx,1.05*e,1.794,-.161,2.29,.032,.043,0,-e*.37)}i.box(aa,0,1.687,0,.97,.408,2.43,.122);for(let e of[-.311,0,.311])i.cyl(Ds,e,1.96,.35,.051,2.89,.049,un/2+.096),i.solid("rock",$n,e,1.833,1.85,.132,.124,.34);i.box(Jr,0,1.65,1.19,.53,.53,.1,0,0,un/4),i.box($n,0,1.65,1.26,.37,.37,.092,0,0,un/4)}function qw(i){for(let e of[-.77,.77]){i.box(Ds,e,1.51,0,.337,3.02,.432);for(let t of[.29,1.22,2.54])i.box($n,e,t,0,.368,.144,.448)}for(let e=0;e<4;e++)i.box(Jr,(e-1.5)*.459,1.28,.272,.444,2.44,.203);for(let e of[.184,2.39])i.box(aa,0,e,.39,2.21,.26,.18);i.box($n,0,1.48,.57,2.323,.458,.3),i.box(Ds,0,1.47,.79,.756,.756,.151,0,0,un/4),i.box($n,0,1.47,.9,.51,.51,.152,0,0,un/4),i.box(Jr,0,1.47,.98,.32,.32,.059,0,0,un/4)}function Yx(i,e,t){let n=a=>{let l=new e;return a(l),l.mesh(i,t)},s=n(a=>{for(let l=-13;l<=13;l++){a.box(l%2?8401209:9189184,l*.567,3.2,0,.561,6.4,.435);for(let c of[1.16,4.92])a.solid("rock",$n,l*.567,c,.413,.065,.075,.094)}for(let l of[.41,1.16,4.92,5.83])a.box(Ds,0,l,.237,15.31,.214,.217);for(let l of[-1,1])a.box(Ds,l*.178,3.21,.226,.323,6.38,.208),a.box($n,l*2.9,3.091,.301,2.29,2.29,.093,0,0,un/4),a.box(Jr,l*2.9,3.091,.355,1.93,1.93,.087,0,0,un/4),a.box($n,l*2.9,3.091,.419,1.15,1.15,.104,0,0,un/4)});s.position.set(0,0,-198.9);let r={};for(let[a,l]of Object.entries({gate:qw,engine:Xw,drum:Ww}))r[a]=[n(l),n(l)];let o=n(a=>{for(let l of[-1,1])a.cyl(aa,l,1.44,0,.066,2.82,.066),a.box(1474688,l*.86,2.58,0,2.26,.092,2.41,0,0,-l*.386);for(let l of[-.59,.59]){a.box(7815728,l,.384,0,.882,.786,.837);for(let c of[-1,1])a.box($n,l+c*.264,.386,0,.088,.81,.891)}});return o.position.set(-9.13,0,-115.43),function(l,c){s.visible=l.phase==="yard"&&l.wall,o.visible=l.saved&&["bridge","gengaku"].includes(l.phase);for(let h of Object.values(r))for(let u of h)u.visible=!1;for(let[h,u]of l.targets.entries()){let f=r[u.type][h];f.visible=u.hp>0,f.position.set(u.x,0,u.z),f.rotation.z=u.flash*.35*Xx(c*70),f.rotation.y=u.type==="engine"?-.61:0,f.material.color.setScalar(u.flash>.1?2.8:1)}}}var ca=[],{sin:Ui,cos:Di,max:Yw,min:Kw,PI:gi}=Math,Ru=gi*2,Us=11347250,ua=7608871,xn=1578798,fn=16035412,Eu=4465467,Zw=2563382;function Jx(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var wt=Jx(247);function jr(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new il(n);return s.colorSpace=Kt,s.anisotropy=4,s}var Jw=`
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
 }`,np={branch:new Zi(.61,1,1,6),box:new js,cyl:new Zi(1,1,1,9),bulb:new Xo(1,9,6),rock:new Wo(1,0),roof:new Zi(.51,1,1,4),cluster:new Wo(1,1)};for(let[i,e]of Object.entries(np))e.index&&(np[i]=e.toNonIndexed());var ep=new Map,la=new pt,wu=new O,Tu=new O,Kx=new Je,ha=class{constructor(){this.p=[],this.c=[]}solid(e,t,n,s,r,o,a,l,c=0,h=0,u=0,f=!0){let{position:d,normal:p}=np[e].attributes;ep.has(t)||ep.set(t,new Ae(t));let x=ep.get(t);la.position.set(n,s,r),la.rotation.set(c,h,u),la.scale.set(o,a,l),la.updateMatrix(),Kx.getNormalMatrix(la.matrix);for(let g=0;g<d.count;g++){wu.fromBufferAttribute(d,g).applyMatrix4(la.matrix),Tu.fromBufferAttribute(p,g).applyMatrix3(Kx).normalize();let v=f?.68+.29*Tu.y-.26*Tu.x+.09*Tu.z:1;this.p.push(wu.x,wu.y,wu.z),this.c.push(x.r*v,x.g*(f?v*.91:1),x.b*(f?v*.85+.32:1))}}box(...e){this.solid("box",...e)}cyl(...e){this.solid("cyl",...e)}glow(e,t,n,s,r,o,a){this.solid("box",e,t,n,s,r,o,a,0,0,0,!1)}mesh(e,t){let n=new Rt;n.setAttribute("position",new tt(this.p,3)),n.setAttribute("color",new tt(this.c,3));let s=new dt(n,new ft({vertexColors:!0,clippingPlanes:t?[t]:[]}));return e.add(s),this.p.length=this.c.length=0,s}};function Au(i,e,t,n){for(let s of[-1,1]){let r=e+s*4.7*n;i.cyl(Us,r,3.85*n,t,.35*n,7.7*n,.35*n,0,0,s*.044),i.cyl(xn,r,.69*n,t,.441*n,1.38*n,.441*n),i.cyl(fn,r,1.42*n,t,.449*n,.092*n,.449*n),i.cyl(ua,r,7.24*n,t,.532*n,.237*n,.532*n),i.box(xn,e+s*6.9*n,8.23*n,t,2.24*n,.44*n,1.03*n,0,0,.16*s),i.box(Us,e+s*6.9*n,7.89*n,t,2.24*n,.33*n,.79*n,0,0,.16*s)}i.box(Us,e,6.14*n,t,12.2*n,.397*n,.39*n),i.box(Us,e,7.68*n,t,12.56*n,.61*n,.74*n),i.box(xn,e,8.07*n,t,12.24*n,.45*n,1.04*n),i.box(fn,e,6.765*n,t+.174*n,1.28*n,1.85*n,.09),i.box(xn,e,6.765*n,t+.24*n,1.125*n,1.69*n,.087),i.box(fn,e,6.765*n,t+.32*n,.57*n,.57*n,.074,0,0,gi/4),i.box(ua,e,6.765*n,t+.38*n,.35*n,.35*n,.074,0,0,gi/4)}function tp(i,e,t,n,s=!0){let r=wt()*2-1,o=(h,u,f,d=Eu)=>{let p=u[0]-h[0],x=u[1]-h[1],g=u[2]-h[2];i.solid("branch",d,h[0]+p*.5,h[1]+x*.5,h[2]+g*.5,f,Math.hypot(p,x,g),f,0,Math.atan2(-g,p),-Math.atan2(Math.hypot(p,g),x))},a=[e-.49*r,n*.47,t+.31*r],l=[e+.61*r,n*.69,t-.29];o([e,-.13,t],a,.449),o(a,l,.288);for(let h=0;h<5;h++){let u=r+.2*h+h*1.2566;o([e,n*.11,t],[e+Ui(u),-.04,t+.83*Di(u)],.269)}let c=s?[7483727,11089759,14310268,15437742,16758470]:[2041154,2633810,3489892,5130615,5064816];for(let h=0;h<5;h++){let u=h*2.398+r,f=Ui(u),d=Di(u),p=[e+f*(h%2?1.45:1.86),n*(.612+.039*h),t+d*1.72];o(h%2?l:a,p,.176);let x=[e+f*3.09,n*.819+.4,t+d*3.34];o(p,x,.116);let g=[e+f*4.64+d*.41,n*.818+.66,t+d*4.54-f*.42];if(o(x,g,.073),o(p,[x[0]+1.31*d,n*.809+.15,x[2]-f*1.25],.069),s)for(let v=0;v<4;v++){let _=3.1+.57*v,w=(v%2-.5)*1.62,S=e+f*_+w*d,y=t+d*_-w*f,b=n*.844+(v===3?.02:.64)+.38*Ui(6.1*v+2.35*h);ca.push([S,b,y,1.91-.256*v,0,u]),v!==3&&ca.push([S,b-.68,y,1.28-.14*v,-1,u-.5])}for(let v=0;v<3;v++){let _=1.9+wt(),w=n*.82+v*.58+wt()*.51;i.solid(s&&v!==1?"cluster":"rock",c[v+1],e+f*_*.86,w,t+d*_*.91,_*.8,_*.36,_*.79,0,u),s&&ca.push([e+f*_*.9,w+.18,t+d*_*.93,_*1.29,v-1,u])}}for(let h=0;h<21;h++){let u=wt()*Ru,f=2+2.6*wt(),d=.46+wt()*.56,p=n*.86+.83+wt()*1.89,x=c[1+Math.floor(wt()*4)];s||i.solid("rock",x,e+Ui(u)*f,p,t+Di(u)*f,d*.833,d*.62,d*.82),s&&ca.push([e+Ui(u)*f,p,t+Di(u)*f,d*1.64,1,u])}}function jw(i,e,t,n){for(let s of[.394,.97])i.box(Us,e,s,(t+n)*.5,.214,.16,n-t);for(let s=t;s<=n;s+=3.85)i.box(ua,e,.579,s,.275,1.19,.275),i.box(xn,e,1.18,s,.307,.281,.307),i.solid("rock",fn,e,1.4,s,.186,.25,.186)}function Bl(i,e,t,n,s=1){i.cyl(xn,e,2.44*s,t,.041,4.88*s,.041),i.box(fn,e+.65*s,4.68*s,t,1.75*s,.069,.085),i.box(n,e+.71*s,3.13*s,t,1.28*s,3.01*s,.065);for(let r of[1.79,1.9,4.46])i.box(fn,e+.71*s,r*s,t+.04,1.26*s,.047,.016);i.box(fn,e+.71*s,3.51*s,t+.04,.653*s,.653*s,.024,0,0,gi/4),i.box(n,e+.71*s,3.51*s,t+.067,.382*s,.382*s,.019,0,0,gi/4)}function Zx(i,e,t,n=1.62){i.box(xn,e,n*.5,t,.169,n,.169),i.box(xn,e,n,t,.73,.153,.73),i.glow(16760167,e,n+.418,t,.55,.779,.55);for(let s of[-1,1])for(let r of[-1,1])i.box(ua,e+.28*s,n+.42,t+.28*r,.063,.83,.064);i.solid("roof",xn,e,n+.893,t,.703,.268,.703,0,gi/4),i.solid("rock",fn,e,n+1.09,t,.1,.164,.1)}function $w(i=!1){return jr(1024,1024,(e,t,n)=>{e.fillStyle=i?"#372037":"#38324a",e.fillRect(0,0,t,n);let s=i?32:64;for(let r=0;r<n;r+=s)for(let o=r/s%2?-64:0;o<t;o+=i?512:128){let a=Math.floor(wt()*14),l=i?512:128;e.fillStyle=i?"rgb("+(102+a)+","+(47+a)+","+(53+a)+")":"rgb("+(65+a)+","+(59+a)+","+(80+a)+")",e.fillRect(o+1,r+1,l-1,s-1),e.fillStyle="#ffdfcc14",e.fillRect(o+2,r+1,l-5,1);for(let c=0;c<14;c++)e.fillStyle=wt()>.54?"#2619310d":"#fff7d709",e.fillRect(o+1+wt()*l,r+1+wt()*s,wt()*l*.42,1+wt()*6)}for(let r=0;r<195;r++){let o=wt()*Ru,a=Math.sqrt(wt())*126;e.fillStyle=["#ffa6b29f","#f78e9f80","#ffcfde85"][r%3],e.beginPath(),e.ellipse((Math.floor(wt()*5)*206+a*Ui(o)+1024)%1024,(wt()*1024+a*Di(o)+1024)%1024,1.1+wt()*2.4,1+wt(),o,0,Ru),e.fill()}})}async function jx(i){let e=new dt(new Xo(139,48,28),new zt({uniforms:{dusk:{value:0}},side:an,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Jw,depthWrite:!1}));e.renderOrder=-5,i.add(e);let t=new Xn(new O(0,-.82,-1).normalize(),100),n=new wn,s=new wn;i.add(n,s);let r=await new Br().loadAsync("./assets/stones.8825568751047517.jpg"),o=$w(!0);r.colorSpace=Kt,r.anisotropy=8;let a=Wx(jr,Jx);r.wrapS=r.wrapT=o.wrapS=o.wrapT=Yi;let l=jr(128,128,E=>{let R=E.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"#ffe8bf"),R.addColorStop(.2,"#ff994580"),R.addColorStop(1,"#e2431700"),E.fillStyle=R,E.fillRect(0,0,128,128)}),c=new zo({map:l,transparent:!0,opacity:.64,blending:Fn,depthWrite:!1});function h(E,R,L,D=1.6,F=1){let U=new Zs(c);U.position.set(R,D+.42,L+.17),U.scale.setScalar(3.92*F),E.add(U);let G=new dt(new Ot(9*F,11*F),new ft({map:l,transparent:!0,opacity:.38,depthWrite:!1,blending:Fn}));G.rotation.x=-gi*.5,G.position.set(R,.017,L),E.add(G)}function u(E,R,L,D,F,U=!1,G=0){let V=(U?o:r).clone();V.repeat.set(D/(U?27:17),F/(U?21:17)),V.needsUpdate=!0;let X=L===-25||L===-175.5?Su(new Ot(D,F,D*2,F*2),R,L):new Ot(D,F),Q=new dt(X,new ft({map:V,color:U?16773087:14870271}));Q.rotation.x=-gi*.5,Q.position.set(R,G,L),E.add(Q),F>12&&a(E,R,L,D,F,U,E===n)}function f(E,R,L,D,F=16107656){let U=new dt(new Fr(D-.071,D,80),new ft({color:F,transparent:!0,opacity:.55,depthWrite:!1}));U.position.set(R,.015,L),U.rotation.x=-gi*.5,E.add(U)}let d=new ha;u(n,0,0,135,135);for(let E of[5,5.41,14,14.38,29,29.61,32.6,32.95])f(n,0,0,E);for(let E=0;E<48;E++){let R=Ru*E/48,L=Ui(R)*33.5,D=Di(R)*33.5;if(E!==24)for(let F of[.44,.92])d.box(Us,L,F,D,4.5,.138,.16,0,R);d.box(xn,L,.62,D,.265,1.35,.265),d.box(fn,L,1.34,D,.308,.15,.308),E%2===1&&tp(d,L*1.14,D*1.14,5+wt()*4),E%4===0&&E!==24&&Bl(d,L,D,Us),E%6===1&&Zx(d,L,D)}for(let E of[-1,1]){kl(d,E*25,.01,-47,5,10);for(let R=0;R<17;R++)d.solid("rock",3681620,E*(30+wt()*56),-4,-30-wt()*50,16,8+19*wt(),16)}Au(d,0,-34,1.43),Au(d,0,-42,1.24),Au(d,0,-49,1.17),d.mesh(n,t),Qd(n,ca,jr,t),u(s,0,-25,43,80),u(s,0,-87.5,65,45),u(s,0,-130,23.98,40,!0),u(s,0,-175.5,57,51),u(s,0,-222,46,42),u(s,0,-248,92,10);let p=new dt(new Ot(245,345),new zt({uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float time;
     void main(){
     float k=sin(9.2*p.z+sin(p.x*1.91+time*2.)+.53*sin(p.x*3.+p.z*21.));
     float r=sin(p.x*.55+p.z*1.1+time+sin(p.z*5.8));
     float lamp=smoothstep(.68,1.,r)*max(0.,1.-abs(abs(p.x)-13.)*.17);
     vec3 v=mix(vec3(.071,.089,.21),vec3(.242,.225,.412),.27+.17*r+.16*k);
     gl_FragColor=vec4(v+lamp*vec3(1.,.55,.26)*step(.41,k),1.);
   }`}));p.rotation.x=-gi*.5,p.position.set(0,-1.4,-121),s.add(p);let x=[];function g(E){let R=d.mesh(s,t);if(E===-29||E===-173){let L=R.geometry.attributes.position;for(let D=0;D<L.count;D++)L.setY(D,L.getY(D)+Zr(L.getX(D),L.getZ(D)))}x.push({mesh:R,z:E})}for(let E=0;E<7;E++){let R=7-E*39;for(let L of[-1,1])for(let D=0;D<6;D++){let F=19+wt()*23;d.solid("rock",3553630,L*(52+wt()*32),F*.15-9,R+21-D*8,17,F,16)}g(R)}for(let[E,R,L]of[[13,-64,21],[-65,-109,32],[-110,-150,11.6],[-150,-200,28],[-201,-240,22]]){for(let D of[-1,1]){let F=D*L;jw(d,F,R,E);for(let U=E-2;U>=R;U-=7.95)Zx(d,F,U),h(s,F,U),L>13&&(tp(d,F+4*D,U+1,5+wt()*5,U<-106||wt()>.19),U%2&&Bl(d,F-D*.94,U-3.3,U<-160?5321845:12199478),d.solid("rock",4471119,F+D*2,.2,U-1,2.1,1.77,4.75));if(L!==11.6)for(let U=R;U<E;U+=21)kl(d,F+D*(12+wt()*5),-1.4,U,2+Math.floor(3*wt()),5.35)}g((R+E)*.5)}for(let E of Ra){Au(d,0,E,E===-199?1.94:1.28);let R=E===-199?1.94:1.28;for(let L of[-1,1]){let D=4.7*R*L;d.cyl(xn,D,.164,E,.797,.316,.797),d.cyl(fn,D,.327,E,.759,.047,.759);for(let G=0;G<5;G++)d.cyl(G===2?fn:Zw,D,2.86+G*.06,E,.497,.053,.497);let F=4.68*L;d.box(xn,F,5.31*R,E,.066,1.56*R,.07),d.solid("bulb",16746838,F,4.92*R,E,.367,.626,.367,0,0,0,!1);for(let G of[-1,1])d.cyl(xn,F,4.92*R+G*.554,E,.223,.104,.223);d.cyl(fn,F,4.92*R-.756,E,.046,.33,.046);let U=new Zs(c);U.scale.setScalar(2.98),U.position.set(F,4.92*R,E+.31),s.add(U)}for(let L=-7;L<=7;L++){let D=(5.8-.62*Di(L*.209))*R;d.box(13014124,L*.748,D,E,.8,.059,.067,0,0,.207*Ui(L*.209)),L%2===0&&d.box(16771022,L*.748,D-.258,E,.124,.534,.043,0,0,L%4?.22:-.31)}if(E!==-12&&E!==-38)for(let L of[-1,1]){let D=15.88*L;kl(d,D,.01,E,2,6.1),d.box(4731974,L*18,1.46,E,20,3.06,1.63),d.box(xn,L*18,3.06,E,20.43,.39,2.21);for(let F=0;F<6;F++)d.box(10389374,L*(9.1+F*3),3.56,E,2.08,.76,1.44)}g(E)}let v=Yx(s,ha,t),_=[];for(let E=0;E<4;E++){let[R,L]=cs[E];d.cyl(Us,R,1.229,L,.629,2.46,.629),d.cyl(fn,R,2.5,L,.756,.295,.756),d.cyl(fn,R,.217,L,.756,.387,.756),d.cyl(xn,R,1.29,L,.646,.787,.646);for(let F of[-1,1])d.box(fn,R+.651*F,1.26,L,.082,.537,.537,gi/4);let D=d.mesh(s,t);d.cyl(Us,R,.239,L,.613,.469,.611),d.cyl(fn,R,.193,L,.705,.285,.705);for(let F=0;F<7;F++){let U=F*2.398;d.box(F%2?ua:Eu,R+.77*Ui(U),.223,L+.71*Di(U),.18,.24,1.046,0,U,.46*F)}_.push({whole:D,damaged:d.mesh(s,t)})}for(let E=-150;E<-110;E+=2.02)for(let R of[-1,1])d.box(15313750,10.89*R,.013,E,.044,.016,1.89),d.box(7025986,11.59*R,-.39,E,1.8,.73,2.09);g(-130);for(let[E,R]of[We.watch,We.east,We.west]){let L=Math.sign(E);d.box(Eu,E+L*4,.74,R-2.7,4.3,1.42,4.32);for(let D of[-1,1])for(let F of[-1,1])d.cyl(Eu,E+L*4+D*1.91,3.42,R-2.7+F*1.85,.17,6.84,.17);d.box(ua,E+L*4,4.48,R-2.7,4.65,.39,4.65),d.solid("roof",xn,E+L*4,7.384,R-2.7,4.1,1.56,4.1,0,gi/4);for(let D of[-1,1])Bl(d,E+4*L+D*1.69,R-.51,E<0?1472630:3166581,1.46);g(R)}let w=Gx(s,d,c.clone(),l);g(-202);for(let E of[-37,37,0])kl(d,E,0,-255,E===0?6:4,E===0?16:10);for(let E=0;E<13;E++){let R=-51+E*8.5;Math.abs(R)>11&&tp(d,R,-245,9+wt()*5)}g(-244),Qd(s,ca,jr,t);for(let E of[9.9,10.32,18,18.5])f(s,0,-220,E);let S=new ha,y=new ha;Bl(S,5.36,-50,11151159,1.49),Bl(y,5.36,-50,1472886,1.49);let b=S.mesh(s,t),m=y.mesh(s,t);d.box(xn,0,.48,-134,1.78,.893,1.102),d.box(fn,0,.739,-134,1.816,.096,1.149),d.box(11945773,0,1,-134,1.77,.399,1.104);for(let E of[-.687,0,.687])d.box(fn,E,.707,-134,.129,1.076,1.15);let M=d.mesh(s,t),I=new Ae(15772595),C=new Ae(8484516);function A(E,R,L,D=!1,F=0,U=!1){let G=E?.story&&!D;n.visible=!G,s.visible=!!G,n.rotation.y=D?.32:0;let V=E?.z??0,X=E?.t??0;p.material.uniforms.time.value=X;let Q=G?Kw(1,Yw(0,(-V-24)/154)):0;e.material.uniforms.dusk.value=Q,i.fog.color.copy(I).lerp(C,Q),i.fog.density=L?.0042:.015,e.position.copy(R.position);let ce=U?.135:.82;if(t.normal.set(-Ui(F),-ce,-Di(F)).normalize(),t.constant=L||D?300:((E.x||0)*Ui(F)+V*Di(F)+(U?1.06:4.26))/Math.sqrt(1+ce**2),G){let se=E.siege;v(se,X);for(let K=0;K<4;K++)_[K].whole.visible=!se.wrecked[K],_[K].damaged.visible=se.wrecked[K];for(let K of x)K.mesh.visible=K.z>V-(L?120:92)&&K.z<V+(L?55:Di(F)<.3?84:42);w(se,R,X),M.visible=se.phase==="chest",b.visible=!se.gate||se.retaking,m.visible=se.gate&&!se.retaking}}return{update:A,road:s,yard:n}}var{min:Qx,max:Qw,floor:qE,sin:e2}=Math,$x=i=>Qx(1,Qw(0,i)),t2=[1.18,1.22,1.12,1.3,1.14,1.18,1.82,1.47,1.21];async function e1(i){let e=globalThis.kasumiData("ARMY"),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),n=new DataView(t),s=n.getUint32(0,!0),{models:r,clips:o,joints:a,height:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),c=s+4,h=new Js(null,a.length*3,l,zn,gn),u=new zt({uniforms:{atlas:{value:h},fogTint:{value:new Ae(9598611)},fogScale:{value:.018},shoulderDepth:{value:0}},vertexShader:`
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
    }`,side:St}),f=r.map((M,I)=>M.map(([C,A],E)=>{let R=new Rt,L=new Float32Array(C*3),D=new Float32Array(C*3),F=new Uint8Array(C);for(let X=0;X<C;X++,c+=10){for(let Q=0;Q<3;Q++)L[3*X+Q]=n.getInt16(c+2*Q,!0)/5500,D[3*X+Q]=(n.getUint8(c+6+Q)/255)**2.2;F[X]=n.getUint8(c+9)}R.setIndex(new Ft(new Uint16Array(t.slice(c,c+A*2)),1)),c+=A*2,R.setAttribute("position",new Ft(L,3)),R.setAttribute("dye",new Ft(D,3)),R.setAttribute("joint",new Ft(F,1)),R.computeVertexNormals();let U=I>=6?8:528,G=new Yn(new Float32Array(U*4),4);G.setUsage(Xr),R.setAttribute("animation",G);let V=new Dn(R,u,U);return V.instanceMatrix.setUsage(Xr),V.frustumCulled=!1,V.count=0,i.add(V),V}));if(h.image.data=new Float32Array(t.slice(c)),h.image.data.length!==a.length*12*l)throw Error("Army animation atlas size mismatch");h.needsUpdate=!0;let d=f.flat(),p=new pt,x=new O,g=new li,v=new qe,_=new Tn(new O,3);function w(M,I,C=0){u.uniforms.shoulderDepth.value=C>0?C-.18:0;for(let A of d)A.count=0;x.copy(M.position),g.setFromProjectionMatrix(v.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),u.uniforms.fogScale.value=I.density,u.uniforms.fogTint.value.copy(I.color)}function S(M,I,C,A,E,R,L,D=0,F=1,U=0,G=0,V=!1){if(_.center.set(I,C+1.2,A),!V&&!g.intersectsSphere(_))return;let X=x.distanceToSquared(_.center),Q=f[M][V||M>=6||X<260?0:X<770?1:2],ce=Q.count++;p.rotation.set(U,E,G,"YXZ"),p.position.set(I,C,A),p.scale.setScalar(t2[M]*F),p.updateMatrix(),Q.setMatrixAt(ce,p.matrix);let[se,K]=o[R],ue=m[D];Q.geometry.attributes.animation.setXYZW(ce,se+Qx(K-1e-4,K*$x(L)),...ue)}function y(){for(let M of d)M.visible=M.count>0,M.count&&(M.geometry.attributes.animation.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0)}function b(M,I,C=0){let A=M.kind,E=A===3||A===6?"Guard":"Stand",R=(I*.75+M.id*.17)%1;M.walking&&(E="March",R=M.walk%1),M.action&&(E=M.action.clip,R=M.action.pose),M.stun>0&&(E="Stagger",R=$x(1-M.stun/.4)),M.y>.02&&(E="Airborne",R=.54),M.broken>0&&(E="Broken",R=.5+.08*e2(I*7)),S(A,M.x,M.y+C,M.z,M.angle,E,R,M.flash>0?1:M.frost>0?2:M.action?.warning?3:M.mark>0?4:M.elite?5:0,M.elite?1.18:1)}let m=[[1,1,1],[6,4.4,3],[.45,2.1,4.2],[2.25,1.04,.94],[1.25,1.53,2.4],[2.14,1.54,.72]];return{begin:w,add:S,draw:b,end:y,clips:o}}function Cu(i,e){let t=new Kn(16770496,.001);t.castShadow=!0,Object.assign(t.shadow.camera,{left:-2.15,right:2.15,top:2.15,bottom:-2.15,near:.22,far:13.5}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(1024,1024),t.shadow.normalBias=.004,t.shadow.bias=-29e-5,t.shadow.radius=1.54,e.shadowMap.enabled=!0,e.shadowMap.type=Gr,i.add(t,t.target);let n=new O;return function(r,o,a=!1){n.set(.68,.89,.75).normalize().multiplyScalar(5.5).applyQuaternion(r.quaternion),t.target.position.copy(o.position),t.target.position.y+=1.8,t.position.copy(t.target.position).add(n),t.shadow.autoUpdate=!a,t.shadow.intensity=a?0:1}}var n2=`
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

`,i2=`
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
`,s2=`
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
`,r2=new Set(["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","Sode","Obidome","Hanabira","Greaves","Tsuba","GlovePlates","Saya"]),o2=new Set(["SakuraBlade","Naginata","Moonsteel","WaningMoon"]);function t1(i,e,t){let n=i.name==="Portrait"||i.name==="Cornea",s=r2.has(i.name),r=n?"SKIN":i.name==="Hands"?"FINGERS":i.name==="SakuraSilk"?"HAIR":o2.has(i.name)?"BLADE":s?"ARMOR":"ROBE",o=new kr({side:St,vertexColors:!n,map:n?i.material.map:null});i.castShadow=i.name!=="Cornea",i.receiveShadow=!0,o.customProgramCacheKey=()=>"rose:"+r,o.onBeforeCompile=a=>{a.uniforms.faceState=e,a.uniforms.gaze=t,a.vertexShader=`varying vec3 modelPt; varying vec2 loom;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 modelPt = position; loom = uv;`),a.fragmentShader="#define CONTOUR_"+r+`
varying vec3 modelPt; varying vec2 loom;
uniform vec4 faceState;uniform vec2 gaze;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`),n&&(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",n2)),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",(n?i2:s2)+`
#include <opaque_fragment>`)},i.material=o}function n1(i,e,t){let n=i.clone(!1);n.name=i.name+"_Ink",n.position.set(0,0,0),n.quaternion.identity(),n.scale.setScalar(1),n.castShadow=!1,n.receiveShadow=!1,n.morphTargetInfluences=i.morphTargetInfluences;let s=new ft({side:an,color:t,depthWrite:!1});return s.customProgramCacheKey=()=>"pen",s.onBeforeCompile=r=>{r.uniforms.nib={value:e},r.vertexShader=`uniform float nib;
`+r.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1").replace("#include <project_vertex>",`
    #include <project_vertex>
    vec3 outward=-normalize(transformedNormal);
    float ink=nib*clamp(1.+.097*(abs(mvPosition.z)-1.25),1.,1.72);
    mvPosition.xy+=outward.xy*ink;
    mvPosition.z-=ink*1.63;
    gl_Position=projectionMatrix*mvPosition;
    `)},n.material=s,i.add(n),n}function i1(i,e){let t=["R","L"].map(w=>{let S=i.getObjectByName("Arm_"+w),y=i.getObjectByName("Forearm_"+w),b=i.getObjectByName("Wrist_"+w);return{upper:S,fore:y,wrist:b,a:y.position.length(),b:b.position.length(),goal:new O,anchor:new O,elbow:new O,end:new O,roll:new _t,first:new _t,second:new _t}}),n=new O,s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O,f=new O,d=49*Math.PI/180,p=Math.hypot(.028,.1),x=new _t,g=new _t,v=new O;function _(w){let{anchor:S,elbow:y,end:b,goal:m,upper:M,fore:I,wrist:C,roll:A,a:E,b:R}=w,L=a.copy(m).sub(S).length();if(L<.001||(a.multiplyScalar(1/L),o.copy(y).sub(S),o.addScaledVector(a,-o.dot(a)),o.lengthSq()<1e-8))return;o.normalize();let D=Math.max(Math.abs(E-R)+.001,Math.min(E+R-6e-4,L)),F=(D*D+E*E-R*R)/(2*D);if(l.copy(a).multiplyScalar(F).addScaledVector(o,Math.sqrt(Math.max(0,E*E-F*F))),c.copy(a).multiplyScalar(D).sub(l),h.set(0,.028,.1).applyQuaternion(A).normalize(),w===t[1]&&c.dot(h)<R*Math.cos(d)){u.copy(m).sub(S).addScaledVector(h,p);let U=u.length(),G=Math.sqrt(R*R+p*p+2*R*p*Math.cos(d));if(U>Math.abs(E-G)+.001&&U<E+G-.001){a.copy(u).divideScalar(U),o.copy(l).addScaledVector(a,-l.dot(a)).normalize();let V=(U*U+E*E-G*G)/(2*U);l.copy(a).multiplyScalar(V).addScaledVector(o,Math.sqrt(Math.max(0,E*E-V*V))),a.copy(u).sub(l).normalize(),f.copy(h).addScaledVector(a,-h.dot(a)).normalize();let X=Math.asin(p*Math.sin(d)/G);c.copy(a).multiplyScalar(Math.cos(X)).addScaledVector(f,-Math.sin(X)),v.copy(a).multiplyScalar(Math.cos(d-X)).addScaledVector(f,Math.sin(d-X)),A.premultiply(x.setFromUnitVectors(h,v))}}x.setFromUnitVectors(v.copy(y).sub(S).normalize(),l.normalize()),g.setFromUnitVectors(v.copy(b).sub(y).normalize(),c.normalize()),w.first.premultiply(x),w.second.premultiply(g),M.quaternion.copy(M.parent.getWorldQuaternion(x).invert()).multiply(w.first),I.quaternion.copy(w.first).invert().multiply(w.second),C.quaternion.copy(w.second).invert().multiply(A)}return function(S,y=1){if(!S||y<.001)return;e.updateWorldMatrix(!0,!1),n.set(0,-S,0).applyMatrix4(e.matrixWorld);let b=t[1];if(b.wrist.updateWorldMatrix(!0,!1),s.set(0,.028,.1).applyMatrix4(b.wrist.matrixWorld),r.copy(n).sub(s).multiplyScalar(y),!(r.lengthSq()<25e-10)){for(let m of t)m.upper.getWorldPosition(m.anchor),m.fore.getWorldPosition(m.elbow),m.wrist.getWorldPosition(m.end),m.upper.getWorldQuaternion(m.first),m.fore.getWorldQuaternion(m.second),m.wrist.getWorldQuaternion(m.roll),m.goal.copy(m.end);b.goal.add(r);for(let m=0;m<4;m++)for(let M of t){let I=v.copy(M.goal).sub(M.anchor).length(),C=.165,A=M.a+M.b-.007;if(!(I>=C&&I<=A)){v.multiplyScalar((Math.max(C,Math.min(A,I))-I)/Math.max(I,1e-6));for(let E of t)E.goal.add(v)}}for(let m of t)_(m)}}}var{smoothstep:s1,clamp:ip}=Zt,a2=new O(0,1,0),l2=new O(1,0,0),c2=new qe,zl=new _t,sp=new _t,rp=new O,r1=new O,vn=new O,Fi=new O,fa=new O,Gl=new O,o1=new O,Hn=new O,$r=new O,Hl=new _t,a1=new _t,or=new O,op=new O,l1=new O,Vl=new _t,ap=new _t;function c1(i,e,t){or.copy(e).normalize().negate(),op.crossVectors(or,t).normalize(),l1.crossVectors(op,or),i.setFromRotationMatrix(c2.makeBasis(op,or,l1))}function h1(i){let e=i.getObjectByName("Hips"),t=[-1,1].map(a=>{let l=a===1?"_L":"_R",c=i.getObjectByName("Thigh"+l),h=i.getObjectByName("Shin"+l),u=i.getObjectByName("Foot"+l);return{sign:a,thigh:c,shin:h,foot:u,top:h.position.length(),bottom:u.position.length(),target:new O,sole:new _t,anchor:new O,weight:0,release:!1}}),n=0,s=0;function r(){n=0,s=0,t.forEach(a=>{a.weight=0,a.release=!1})}function o({index:a,cycle:l,dx:c,dz:h,charge:u,air:f,dt:d,floor:p,ground:x}){if(f>0||[8,12].includes(a)){r();return}let g=a===1,_=Math.hypot(c,h)>.001&&(g||u>0),w=Math.atan2(c,h)-i.rotation.y;if(_){let I=Math.atan2(Math.sin(w-s),Math.cos(w-s));s+=I*(n<.01?1:1-Math.exp(-d*24))}let S=Math.sin(s),y=Math.cos(s),b=_?u>0?1:1-s1(y,.86,.999):0;n+=(b-n)*(1-Math.exp(-d*33)),n<.001&&(n=0);let m=_?n:0,M=0;for(let I of t){let{sign:C,thigh:A,shin:E,foot:R,top:L,bottom:D}=I,F=e.quaternion;if(Gl.copy(A.position).applyQuaternion(F).add(e.position),zl.copy(F).multiply(A.quaternion),sp.copy(zl).multiply(E.quaternion),o1.copy(E.position).applyQuaternion(zl).add(Gl),Hn.copy(R.position).applyQuaternion(sp).add(o1),Hl.copy(sp).multiply(R.quaternion),m>0){let Q=rx(S,y,l,C,u>0);Hn.lerp($r.set(Q.x,Q.y,Q.z),m),a1.setFromAxisAngle(a2,Q.yaw).multiply(Vl.setFromAxisAngle(l2,Q.pitch)),Hl.slerp(a1,m)}$r.copy(Hn).applyQuaternion(i.quaternion).add(i.position);let U=0,G=(l+(C===1?.5:0)+.5)%1-.5;if(_&&Math.abs(G)>Ud(S,u>0)||Hn.y>.206||[6,9,11,14].includes(a))I.weight=0,I.release=!1;else if(Hn.y<.158&&!I.weight&&!I.release&&(I.anchor.copy($r),I.weight=1),I.weight){fa.copy(I.anchor).sub($r),fa.y=0;let Q=fa.length(),ce=1-s1(Hn.y,.147,.211);(Q>.185||I.release)&&(I.release=!0,I.weight=Math.max(0,I.weight-d*11)),fa.applyQuaternion(Vl.copy(i.quaternion).invert()),Q>.198&&fa.setLength(.198),Hn.addScaledVector(fa,I.weight*ce),I.release&&(Hn.y+=.052*Math.sin(I.weight*Math.PI)),U=Q*I.weight*ce,I.weight===0&&(I.release=!1)}$r.copy(Hn).applyQuaternion(i.quaternion).add(i.position);let X=p?ip(p($r.x,$r.z)-x,-.43,.43):0;if(Hn.y+=X,I.target.copy(Hn),I.sole.copy(Hl),I.active=m>0||Math.abs(X)>1e-5||U>=4e-5,I.active){vn.copy(Hn).sub(Gl);let Q=Math.sqrt(Math.max(.01,(L+D-.009)**2-vn.x*vn.x-vn.z*vn.z));M=Math.max(M,-vn.y-Q)}}M=ip(M,0,.342),e.position.y-=M;for(let I of t){if(!I.active&&!M)continue;let{sign:C,thigh:A,shin:E,foot:R,top:L,bottom:D}=I,F=e.quaternion;Gl.copy(A.position).applyQuaternion(F).add(e.position),zl.copy(F).multiply(A.quaternion),Hn.copy(I.target),Hl.copy(I.sole),vn.copy(Hn).sub(Gl);let U=ip(vn.length(),Math.abs(L-D)+.004,L+D-.0015);vn.normalize();let G=(U*U+L*L-D*D)/(2*U);Fi.set(0,0,1).applyQuaternion(zl),Fi.addScaledVector(vn,-Fi.dot(vn)).normalize(),m>0&&(or.set(C*.232+S*.38,0,1),or.addScaledVector(vn,-or.dot(vn)).normalize(),Fi.lerp(or,m)),Fi.lengthSq()<1e-7&&Fi.set(C*.2,0,1),Fi.addScaledVector(vn,-Fi.dot(vn)).normalize(),rp.copy(vn).multiplyScalar(G).addScaledVector(Fi,Math.sqrt(Math.max(0,L*L-G*G))),r1.copy(vn).multiplyScalar(U).sub(rp),c1(Vl,rp,Fi),c1(ap,r1,Fi),A.quaternion.copy(F).invert().multiply(Vl),E.quaternion.copy(Vl).invert().multiply(ap),R.quaternion.copy(ap).invert().multiply(Hl)}}return{plant:o,reset:r}}var ar=i=>Math.max(-1,Math.min(1,i)),u1=i=>Math.atan2(Math.sin(i),Math.cos(i));function f1(i){let e=i.filter(a=>/^(Hair_[LR]|Scarf)\d+$/.test(a.name)).map(a=>{let l=Number(a.name.slice(-1)),c=a.name.startsWith("Scarf"),h=c?0:a.name.includes("_L")?1:-1;return{bone:a,speed:(c?20:24)-l*2.5+h*.54,weight:(c?1.29:1)*(.014+.0056*l),x:0,z:0,vx:0,vz:0}}),t=null,n=0,s=0;function r(){t=null,n=s=0;for(let a of e)a.x=a.z=a.vx=a.vz=0}function o(a,l,c,h,u){if(!t||Math.hypot(l-t.x,c-t.z)>2.5){r(),t={x:l,z:c,yaw:h,twist:u};return}if(a>0){let f=Math.cos(h),d=Math.sin(h),p=(l-t.x)/a,x=(c-t.z)/a,g=ar(((p-n)*f-(x-s)*d)/6),v=ar(((p-n)*d+(x-s)*f)/7),_=ar((u1(h-t.yaw)+.46*u1(u-t.twist))/(a*8)),w=ar((p*d+x*f)/9),S=ar(.46*w+v*.81+.18*Math.abs(_)),y=ar(_*.95-g*.76),b=1-Math.exp(-a*10);n+=(p-n)*b,s+=(x-s)*b,t={x:l,z:c,yaw:h,twist:u};let m=Math.ceil(a*160),M=a/m;for(let I of e){let C=I.speed;for(let A=0;A<m;A++)I.vx+=M*C*(C*(S-I.x)-1.29*I.vx),I.vz+=M*C*(C*(y-I.z)-1.29*I.vz),I.x+=I.vx*M,I.z+=I.vz*M}}for(let f of e)f.bone.rotateX(f.weight*ar(f.x)),f.bone.rotateZ(f.weight*ar(f.z))}return{reset:r,apply:o}}function d1(i){let e={};for(let t of["Hips","Spine","Chest","Head","Neck","Thigh_R","Shin_R","Thigh_L","Shin_L","Clavicle_R","Clavicle_L"])e[t]=i.getObjectByName(t);return function({hurt:n=0,impact:s=0,stagger:r=0,proud:o=0,bow:a=0}){if(n>0||r>0||a>0){let l=Zt.clamp(1-n/.89,0,1),h=.24*(Math.sin(Math.pow(l,.63)*Math.PI)*Math.pow(1-l,.55)),u=Math.sin(s),f=Math.cos(s),d=r*.12+a*.54+h*.22;e.Hips.position.y-=d,e.Spine.rotateX(-h*.68*f+.31*r+.37*a),e.Chest.rotateZ(h*u*.58+.12*r),e.Chest.rotateY(h*u*.32-.15*a),e.Chest.rotateX(-h*.46*f+.15*r+.13*a),e.Neck.rotateX(-.55*h*f+.32*a),e.Head.rotateZ(.37*h*u-.095*r),e.Head.rotateX(.21*r+.21*a);for(let p of["R","L"]){let x=p==="R"?1:.68;e["Thigh_"+p].rotateX(-d*1.39*x),e["Shin_"+p].rotateX(d*2.96*x)}}o>0&&(e.Spine.rotateX(-.036*o),e.Chest.rotateY(-.14*o),e.Head.rotateY(.19*o),e.Head.rotateX(-.046*o))}}var h2=new Float64Array(1),sR=new Int32Array(h2.buffer);function lp(i,e){if(e===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$o||e===Al){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$o)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function p1(i){let e=new Map,t=new Map,n=i.clone();return m1(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function m1(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)m1(i.children[n],e.children[n],t)}var Iu=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new Pu(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pu(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=As.extractUrlBase(e);o=As.resolveURL(c,this.path)}else o=As.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new qo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_1){try{o[ot.KHR_BINARY_GLTF]=new Ip(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Op(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new dp;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new Pp(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new Lp;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new Np;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function u2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fp=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Kn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pl(h),c.distance=u;break;case"spot":c=new dl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),os(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},dp=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},gp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},_p=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],Nn),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],Nn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Kt)),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Tp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ep=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Rp=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Pu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Cp=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new qe,g=new O,v=new _t,_=new O(1,1,1),w=new Dn(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),w.setMatrixAt(y,x.compose(g,v,_));let S=null;for(let y in l)if(y==="_COLOR_0"){let b=l[y];w.instanceColor=new Yn(b.array,b.itemSize,b.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(S===null){let m=w.geometry;S=new Rt,S.name=m.name;for(let M in m.attributes)S.setAttribute(M,m.attributes[M]);for(let M in m.morphAttributes)S.morphAttributes[M]=m.morphAttributes[M];m.index!==null&&S.setIndex(m.index),S.morphTargetsRelative=m.morphTargetsRelative;for(let M of m.groups)S.addGroup(M.start,M.count,M.materialIndex);m.boundingBox!==null&&(S.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(S.boundingSphere=m.boundingSphere.clone()),S.drawRange.start=m.drawRange.start,S.drawRange.count=m.drawRange.count,S.userData=Object.assign({},m.userData),w.geometry=S}let b=l[y];S.setAttribute(y,new Yn(b.array,b.itemSize,b.normalized))}pt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},_1="glTF",Wl=12,g1={JSON:1313821514,BIN:5130562},Ip=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Wl,r=new DataView(e,Wl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===g1.JSON){let c=new Uint8Array(e,Wl+o,a);this.content=n.decode(c)}else if(l===g1.BIN){let c=Wl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Up[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Up[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=da[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,Nn,f)})})}},Lp=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Np=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Lu=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,v=d-f,_=1-g,w=v-f+u;for(let S=0;S!==a;S++){let y=o[x+S+a],b=o[x+S+l]*h,m=o[p+S+a],M=o[p+S]*h;r[S]=_*y+w*b+g*m+v*M}return r}},f2=new _t,Dp=class extends Lu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return f2.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x1={9728:Nt,9729:rn,9984:Jo,9985:vh,9986:yl,9987:es},v1={33071:ri,33648:Po,10497:Yi},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Up={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},d2={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Ir},hp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function p2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Or({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),i.DefaultMaterial}function Qr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function m2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function g2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x2(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+up(t.attributes):e=i.indices+":"+up(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+up(i.targets[n]);return e}function up(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var y2=new qe,Op=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new u2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Br(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ml(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Qr(r,a,s),os(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(As.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=cp[s.type],a=da[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=cp[s.type],c=da[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let v=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count,w=t.cache.get(_);w||(x=new c(a,v*d,s.count*d/h),w=new Nr(x,d/h),t.cache.add(_,w)),g=new Ks(w,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Ft(x,l,p);if(s.sparse!==void 0){let v=cp.SCALAR,_=da[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,y=new _(o[1],w,s.sparse.count*v),b=new c(o[2],S,s.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,M=y.length;m<M;m++){let I=y[m];if(g.setX(I,b[m*l]),l>=2&&g.setY(I,b[m*l+1]),l>=3&&g.setZ(I,b[m*l+2]),l>=4&&g.setW(I,b[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=x1[f.magFilter]||rn,h.minFilter=x1[f.minFilter]||es,h.wrapS=v1[f.wrapS]||Yi,h.wrapT=v1[f.wrapT]||Yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==rn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let v=new on(g);v.needsUpdate=!0,d(v)}),t.load(As.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),os(f,o),f.userData.mimeType=o.mimeType||v2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vo,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ho,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Or}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=St);let h=r.alphaMode||hp.OPAQUE;if(h===hp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ft&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ft&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ft){let u=r.emissiveFactor;a.emissive=new Ae().setRGB(u[0],u[1],u[2],Nn)}return r.emissiveTexture!==void 0&&o!==ft&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&Qr(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return y1(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=x2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=y1(new Rt,c,t),c.mode===xi.TRIANGLE_STRIP?f=f.then(d=>lp(d,Al)):c.mode===xi.TRIANGLE_FAN&&(f=f.then(d=>lp(d,$o))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?p2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],v,_=c[d];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,S=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=w&&S?new ja(x,_):new dt(x,_),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===xi.LINES)v=new Qa(x,_);else if(g.mode===xi.LINE_STRIP)v=new Ur(x,_);else if(g.mode===xi.LINE_LOOP)v=new el(x,_);else if(g.mode===xi.POINTS)v=new tl(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&g2(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),os(v,r),g.extensions&&Qr(s,v,g),t.assignFinalMaterial(v),u.push(v)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Qr(s,u[0],r),u[0];let f=new wn;r.extensions&&Qr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Zt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $a(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,v=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],v=[];for(let w=0,S=f.length;w<S;w++){let y=f[w],b=d[w],m=p[w],M=x[w],I=g[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let C=n._createAnimationTracks(y,b,m,M,I);if(C)for(let A=0;A<C.length;A++)v.push(C[A])}let _=new ws(r,void 0,v);return os(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,y2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Go:c.length>1?h=new wn:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),os(h,r),r.extensions&&Qr(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wn;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Qr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(p1(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof An||f instanceof on)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}lr[r.path]===lr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(lr[r.path]){case lr.weights:h=bs;break;case lr.rotation:h=Ms;break;case lr.translation:case lr.scale:h=Qs;break;default:n.itemSize===1?h=bs:h=Qs;break}let u=s.interpolation!==void 0?d2[s.interpolation]:Pr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+lr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ms?Dp:Lu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _2(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=Fp(da[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Fp(da[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function y1(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Up[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),os(i,e),_2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?m2(i,e.targets,t):i})}async function kp(i,e=!1){let t=globalThis.kasumiData(e?"AYANO":"MODEL"),{scene:n,animations:s}=await new Iu().parseAsync(t.buffer,"");i.add(n);let r=d1(n),o=e?null:h1(n),a=n.getObjectByName("Hizakura_Skin"),l=n.getObjectByName("Katana"),c=e?null:i1(n,l),h=a.skeleton.bones,u=n.getObjectByName("Portrait"),f=n.getObjectByName("Cornea"),d=n.getObjectByName("SakuraBlade"),p=n.getObjectByName("Naginata"),x={value:new ht},g={value:new Fe},v=a.skeleton.bones.filter(se=>se.name.startsWith("Scarf")||se.name.startsWith("Hair_")||se.name.startsWith("Skirt")),_=e?null:f1(v),w=e?tn:[...tn,...tn.map(([se])=>["Nagi_"+se]),["Banner"]];if(e&&n.scale.setScalar(1.09),n.traverse(se=>{if(!se.isMesh)return;if(se.frustumCulled=!1,!e){t1(se,x,g);return}if(se===u||se===f){se.material=new ft({map:se.material.map,side:St}),se.material.customProgramCacheKey=()=>e?"moon":"sakura",se.material.onBeforeCompile=Ee=>{Ee.uniforms.faceState=x,Ee.fragmentShader=`uniform vec4 faceState;
`+Ee.fragmentShader,Ee.fragmentShader=Ee.fragmentShader.replace("#include <map_fragment>",`
          vec2 uvEye = vMapUv;
          vec2 irisPos = vec2((abs(uvEye.x-.5)-.225)/.069,(uvEye.y-.459)/.048);
          float pupilArea = 1.-smoothstep(.63,1.22,length(irisPos));
          float turn = .006*sin(faceState.z*1.89) + .0025*sin(4.13*faceState.z);
          uvEye.x += turn * pupilArea;
          uvEye.y += .0025 * sin(faceState.z*2.35) * pupilArea;
          diffuseColor *= texture2D(map, uvEye);
        `),Ee.fragmentShader=Ee.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};return}let K=new kr({vertexColors:!0,side:St}),ue=se.name==="SakuraSilk",ge=["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","SakuraBlade","Moonsteel","Gekkou","WaningMoon","Naginata"].includes(se.name);K.customProgramCacheKey=()=>ue?"hair":ge?"lacquer":"cloth",K.onBeforeCompile=Ee=>{Ee.vertexShader=`varying vec3 modelPt;
`+Ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
modelPt=position;`),Ee.fragmentShader=`varying vec3 modelPt;
`+(ue?`#define HAIR_LOCK
`:ge?`#define LACQUER
`:"")+Ee.fragmentShader,Ee.fragmentShader=Ee.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)},se.material=K}),!e)for(let[se,K,ue]of[["Portrait",.00221,5182240],["SakuraSilk",94e-5,6689836],["Kanzashi",.0013,4856094],["Hands",.00194,6625066],["Kosode",.00174,4789546],["Scarlet",.00152,3803931],["Hizakura_Skin",.0038,2493985]]){let ge=n.getObjectByName(se);ge&&n1(ge,K,ue)}let S=new gl(n),y=w.map(([se])=>{let K=S.clipAction(ws.findByName(s,se));return K.setLoop(nu,1),K.clampWhenFinished=!0,K}),b=-1,m=0,M=0,I=0,C=0,A=!1,E=h.map(se=>/^(Hips$|Thigh_|Shin_|Foot_)/.test(se.name)),R=h.map(se=>se.quaternion.clone()),L=n.getObjectByName("Hips"),D=L.position.clone(),F=h.map(se=>se.quaternion.clone()),U=h.map(se=>se.quaternion.clone()),G=L.position.clone(),V=!1;function X(){V&&(h.forEach((se,K)=>se.quaternion.copy(U[K])),L.position.copy(G),V=!1)}function Q(){o?.reset(),_?.reset(),X(),S.stopAllAction(),b=-1,I=0,C=0,A=!1,m=0}function ce({t:se,x:K,z:ue,face:ge,air:Ee,index:re,u:H,direct:ye=!1,hurt:le=0,weapon:Re=0,expression:Oe=-1,shot:we=null,charge:Qe=0,win:ct=!1,ground:mt=0,impact:$e=0,stagger:bt=0,proud:at=0,bow:Dt=0,illustration:yt=!1,duration:xt=0,cycle:z=0,dx:At=0,dz:gt=0,floor:Ct=null}){p&&(p.visible=!!Re,d.visible=!Re);let q=yt&&!e?32:re+(Re&&!e?16:0),He=b<0,Te=Math.min(.09,Math.max(0,se-I));if(I=se,q!==b||!ye&&re>1&&H<C-.36){m=0,A=b>=0&&Math.floor(b/16)!==Math.floor(q/16);let N=b%16>=2&&b%16<6&&q===b+1,T=xt*(tn[re]?.[3]??0),j=re===12&&[6,9,11,14].includes(b%16)?.116:Re||A||b%16===12?.078:T>0?Zt.clamp(.83*T,.082,.105):.086;M=b<0||ye?0:N?Math.min(.042,j):re===0?b%16>1?.235:.175:re===1?.163:j,b%16===1&&!ye&&h.forEach((he,pe)=>{E[pe]&&he!==L&&R[pe].copy(he.quaternion)}),X(),b>=0&&y[b].stop(),h.forEach((he,pe)=>he.quaternion.copy(F[pe])),b=q;let ee=y[q];ee.reset().play(),ee.paused=!0}X(),C=H;let Ne=m;if(m+=Te,y[q].time=H*y[q].getClip().duration,S.update(0),V=!0,h.forEach((N,T)=>U[T].copy(N.quaternion)),G.copy(L.position),m<M){let N=j=>Math.min(1,(1-Zt.smoothstep(m,0,j))/Math.max(1e-8,1-Zt.smoothstep(Ne,0,j))),T=N(M),W=N(M*(re===1?.68:re===0?.76:.97));h.forEach((j,ee)=>j.quaternion.slerp(R[ee],E[ee]?W:T)),L.position.lerp(D,W)}h.forEach((N,T)=>R[T].copy(N.quaternion)),D.copy(L.position);for(let N of v){let T=+N.name.slice(-1)||0,W=N.name.startsWith("Skirt")||yt?.012:.019;if(N.name.startsWith("Hair_")&&(Dt>0||bt>0)){let j=[.51,.32,.14,.05,0][T]||0;N.rotateX(-(Dt*.94+bt*.48)*j)}N.rotateZ(Math.sin(se*3.84-.8*T)*W),N.rotateX(Math.cos(se*3.38-.68*T)*W*.41)}if(r({hurt:le,impact:$e,stagger:bt,proud:at,bow:Dt}),we?.kind==="bloom"&&re===11){let N=Zt.smoothstep(H,.005,.16)*(1-Zt.smoothstep(H,.28,.415));n.getObjectByName("Head").rotateY(.63*N)}if(Qe>0&&n.getObjectByName("Spine").rotateZ(.008*Math.min(1,Qe*1.3)*Math.sin(se*32)),n.position.set(K,.01+mt+Math.max(0,Math.sin(Math.PI*Ee/.69))*1.64,ue),n.rotation.x=0,n.rotation.y=ye||He?ge:e?n.rotation.y+Math.atan2(Math.sin(ge-n.rotation.y),Math.cos(ge-n.rotation.y))*(1-Math.exp(-Te*(re>1?41:19))):ox(n.rotation.y,ge,Te,re>1,H*xt,xt*(tn[re]?.[3]??0)),!ye&&!yt?_?.apply(Te,K,ue,n.rotation.y,L.rotation.y):_?.reset(),!ye&&o&&o.plant({index:re,cycle:z,dx:At,dz:gt,charge:Qe,air:Ee,dt:Te,floor:Ct,ground:mt}),c&&!yt){let T=Re?1:re===4||re===5||re===10?Zt.smoothstep(H,.249,.302)*(1-Zt.smoothstep(H,.713,.769)):0,W=A&&M>0?Zt.smoothstep(m/M,.2,1):1;c(Re?.492:.226,T*W)}if(g.value.set(yt?.031:0,yt?-.002:0),u.morphTargetInfluences){let N=(se+1.12)%3.58,T=u.morphTargetInfluences,W=re>1?Math.sin(H*Math.PI):0;if(T[0]=!ye||re===0?Math.exp(-(((N-1.86)/.048)**2)):0,T[1]=Oe===1?1:yt&&Oe<0?.32:Math.min(1,W*1.18+Qe),T[2]=Oe===2?1:W*(re===11?.91:re===10?.56:re===6?.59:.07),T[3]=Oe===3||ct?1:yt&&Oe<0?.24:0,T[4]=Oe===4?1:Math.min(1,le*1.15+Dt+bt*.78),we){let j=we.mix;T[0]*=1-j,we.kind==="victory"?(T[1]*=1-j,T[2]*=1-j,T[3]+=(.64-T[3])*j,g.value.x=-.012*j):(T[1]=Math.max(T[1],.76*j),we.kind==="draw"&&(T[2]=Math.max(T[2],.16*j)),g.value.x=(we.kind==="bloom"?.017:-.007)*j)}for(let j=1;j<=4;j++)T[j]*=1-T[0]*.94;if(f)for(let j=0;j<5;j++)f.morphTargetInfluences[j]=T[j];x.value.set(e?1:0,T[2],se,T[0])}return n.updateMatrixWorld(!0),l}return{hero:n,pose:ce,reset:Q}}var eo=[{name:"\u81C9\u90E8",crop:[1091,311,622],span:1.14,x:-.033,y:2.5125,lean:-.292},{name:"\u534A\u8EAB",crop:[1087,470.5,941],span:1.747,x:-.041,y:2.197,lean:-.28},{name:"\u5168\u8EAB",span:3.458,x:.012,y:1.547,lean:-.019}],vi=(i,e,t)=>Math.min(t,Math.max(e,i));function b1(i,e,t){let n=new Ai,s=new kn(-1,1,1,-1,.05,45),r=Cu(n,i);n.add(new Ts(16774651,9998528,1.7),new Kn(16771801,2.31));let o=new dt(new Ot(2,2),new zt({uniforms:{aspect:{value:1},view:{value:0}},vertexShader:`varying vec2 st;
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
        }`,depthWrite:!1,depthTest:!1}));return o.frustumCulled=!1,o.renderOrder=-200,n.add(o),function(l,c,h=!1){let{left:u,top:f,width:d,height:p}=l;if(d<1||p<1)return;let x=eo[c.lens],g=x.lean+c.tilt,v=c.coverSpan*c.zoom,_=x.x+c.offsetX+c.panX,w=x.y+c.offsetY+c.panY,S=v*.5,y=S*d/p;s.left=-y,s.right=y,s.top=S,s.bottom=-S,s.position.set(_,w+Math.sin(g)*9,Math.cos(g)*9),s.lookAt(_,w,0),s.updateProjectionMatrix(),o.material.uniforms.aspect.value=d/p,o.material.uniforms.view.value=c.lens===2?1:0,t.hero.visible=!0,t.pose({t:c.time,x:0,z:0,face:c.angle,air:0,index:0,u:c.time/3.4%1,direct:!0,illustration:!0,expression:c.expression}),r(s,t.hero),n.add(t.hero),i.setViewport(u,innerHeight-f-p,d,p),i.setScissor(u,innerHeight-f-p,d,p),i.setScissorTest(!0);try{if(i.render(n,s),h){let b=i.getPixelRatio(),m=document.createElement("canvas");m.width=Math.floor(d*b),m.height=Math.floor(p*b),m.getContext("2d").drawImage(i.domElement,Math.round(u*b),Math.round(f*b),m.width,m.height,0,0,m.width,m.height);let M=document.createElement("a");M.href=m.toDataURL("image/png"),M.download="Kasumi-Hizakura-"+["Face","Portrait","Figure"][c.lens]+".png",M.click()}}finally{e.add(t.hero),i.setScissorTest(!1),i.setViewport(0,0,innerWidth,innerHeight)}}}function M1(i,e,t,n,s){let r={lens:0,angle:0,zoom:1,tilt:0,coverSpan:eo[0].span,offsetX:0,offsetY:0,panY:0,panX:0,time:0,showSource:!0,overlay:!1,cut:null,magnification:1,rotate:!1,play:!0,expression:-1},o=A=>e.querySelector("#"+A),a=A=>'<svg class="studioIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+A+'"/></svg>',l='<svg class="mon" aria-hidden="true"><use href="#mon"/></svg>';e.innerHTML=`<section class="unscaled">
   <header>
    <div class="sitter">${l}<h2>\u7DCB\u6AFB</h2><span>\u7ACB\u7E6A\u5C0D\u7167</span></div>
    <div class="framing" role="group" aria-label="\u93E1\u4F4D">${eo.map((A,E)=>'<button id="lens'+E+'">'+A.name+"</button>").join("")}</div>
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
   </footer></section>`;let c=o("sourceArt"),h=o("liveFigure"),u=null,f=!1,d=!0,p="",x=c.parentElement,g=!0;function v(A){r.cut=vi(A,0,1);let E=Math.round(r.cut*100);x.style.setProperty("--cut",r.cut*100+"%"),h.setAttribute("aria-valuenow",String(E)),h.setAttribute("aria-valuetext","\u7ACB\u7E6A "+E+"%\uFF0C\u6A21\u578B "+(100-E)+"%")}function _(A){r.overlay!==A&&(A?(g=r.play,r.play=!1):(r.play=g,h.removeAttribute("aria-valuenow"),h.removeAttribute("aria-valuetext")),r.overlay=A,r.showSource=!0,h.setAttribute("role",A?"slider":"group"),h.setAttribute("aria-label",A?"\u539F\u59CB\u7ACB\u7E6A\u8207\u5373\u6642\u6A21\u578B\u5206\u754C":"\u53EF\u65CB\u8F49\u7684\u7DCB\u6AFB\u4E09\u7DAD\u6A21\u578B"),x.classList.toggle("wiping",A))}function w(){d=!0;let A=r.showSource&&r.lens!==2;c.hidden=!A,o("split").querySelector("span").textContent=A?"\u53EA\u770B\u6A21\u578B":"\u7ACB\u7E6A\u5C0D\u7167",o("split").setAttribute("aria-pressed",String(A)),o("wipe").setAttribute("aria-pressed",String(r.overlay)),o("wipe").querySelector("span").textContent=r.overlay?"\u56DE\u5230\u4E26\u6392":"\u540C\u6846\u6BD4\u5C0D",o("spin").setAttribute("aria-pressed",String(r.rotate)),o("breath").textContent=r.play?"\u66AB\u505C":"\u64AD\u653E",h.querySelector("i").hidden=!A,eo.forEach((E,R)=>o("lens"+R).setAttribute("aria-pressed",String(r.lens===R))),o("faceMood").textContent="\u8868\u60C5\u3000"+["\u81EA\u7136","\u51DD\u8996","\u6230\u543C","\u5FAE\u7B11","\u53D7\u50B7"][Math.max(0,r.expression)],p=""}function S(A){A===2&&_(!1),Object.assign(r,{cut:null,magnification:1,lens:A,angle:0,tilt:0,zoom:1,panX:0,panY:0,rotate:!1,time:0,expression:-1}),w()}function y(A,E){o(A).onclick=()=>{t.play("select",.48),E()}}eo.forEach((A,E)=>y("lens"+E,()=>S(E))),y("match",()=>S(r.lens)),y("wipe",()=>{_(!r.overlay),S(Math.min(1,r.lens))}),y("split",()=>{r.overlay&&(_(!1),S(r.lens)),r.lens===2?(r.showSource=!0,S(1)):(r.showSource=!r.showSource,w())}),y("spin",()=>{r.overlay&&(_(!1),r.showSource=!1,S(r.lens)),r.rotate=!r.rotate,w()}),y("breath",()=>{r.play=!r.play,w()}),y("faceMood",()=>{r.expression=r.expression===4?-1:Math.max(0,r.expression)+1,w()}),y("leave",n),y("moves",s),y("saveFigure",()=>{f=!0,t.play("seal",.6,1.28)});let b=new Map;function m(A,E=.5,R=.5){if(r.overlay){r.magnification=vi(r.magnification/A,1,3.6),d=!0,p="";return}let L=r.zoom;r.zoom=vi(L*A,.24,2.16);let D=(L-r.zoom)*r.coverSpan;r.panX=vi(r.panX+D*(E-.5)*h.clientWidth/h.clientHeight,-1.75,1.75),r.panY=vi(r.panY+D*(.5-R),-2.98,1.65),d=!0}function M(){let[A,E]=Array.from(b.values());return A?E?{x:(A.x+E.x)/2,y:(A.y+E.y)/2,length:Math.max(1,Math.hypot(A.x-E.x,A.y-E.y)),alt:!0}:{...A}:null}h.onpointerdown=A=>{if(!(A.button!==0||b.size===2)){if(b.set(A.pointerId,{x:A.clientX,y:A.clientY,alt:A.shiftKey}),u=M(),h.setPointerCapture(A.pointerId),r.overlay&&b.size===1){let E=h.getBoundingClientRect();v((A.clientX-E.left)/E.width)}r.rotate=!1,w()}},h.onpointermove=A=>{if(!u||!b.has(A.pointerId))return;let E=b.get(A.pointerId);E.x=A.clientX,E.y=A.clientY;let R=M();if(r.overlay){if(R.length&&u.length)m(u.length/R.length);else if(!R.length){let U=h.getBoundingClientRect();v((R.x-U.left)/U.width)}u=R;return}let L=R.x-u.x,D=R.y-u.y,F=r.coverSpan*r.zoom/Math.max(1,h.clientHeight);if(u.alt?r.panX=vi(r.panX-L*F,-1.75,1.75):r.angle+=.009*L,r.panY=vi(r.panY+D*F,-2.98,1.65),R.length&&u.length){let U=h.getBoundingClientRect();m(u.length/R.length,(R.x-U.left)/U.width,(R.y-U.top)/U.height)}u=R,d=!0};function I(A){b.delete(A.pointerId),u=M()}h.onpointerup=h.onpointercancel=h.onlostpointercapture=I,h.ondblclick=()=>S(r.lens),h.onwheel=A=>{A.preventDefault();let E=h.getBoundingClientRect();m(Math.exp(A.deltaY*(A.deltaMode===1?.027:.0015)),(A.clientX-E.left)/E.width,(A.clientY-E.top)/E.height)};function C(A,E,R,L,D){if(E&&m(Math.exp(E*D*1.43)),r.overlay){(A||R)&&v((r.cut??.5)+(A+R)*D*.62),L&&m(Math.exp(-L*D*1.4));return}if(A&&(r.rotate&&(r.rotate=!1,w()),r.angle+=A*D*2.48),R||L){let F=.883*D*r.zoom*r.coverSpan;r.panX=vi(r.panX-F*R,-1.75,1.75),r.panY=vi(r.panY+F*L,-2.98,1.65)}d=!0}return w(),{stick:C,hints(A){o("cameraHelp").textContent=A?"\u53F3\u6416\u687F\u65CB\u8F49\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u540C\u6846\u6BD4\u5C0D":navigator.maxTouchPoints>0?"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E",o("wipeHelp").textContent=A?"\u53F3\u6416\u687F\u79FB\u52D5\u5206\u754C\u8207\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u56DE\u5230\u4E26\u6392":navigator.maxTouchPoints>0?"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u4E0A\u4E0B\u9375\u7E2E\u653E"},frame(A){let E=h.getBoundingClientRect(),R=[E.left,E.top,E.width,E.height,devicePixelRatio].join("/");if(p!==R){if(d=!0,r.coverSpan=eo[r.lens].span,r.offsetX=r.offsetY=0,!c.hidden){let[L,D,F]=eo[r.lens].crop,U=Math.max(E.height/F,c.clientWidth/1672)*r.magnification,G=r.overlay?1151:L,V=r.overlay?Math.max(214,D/r.magnification):D,X=vi(c.clientWidth*.5-G*U,c.clientWidth-1672*U,0),Q=vi(E.height*.5-V*U,E.height-941*U,0);r.coverSpan*=E.height/(F*U),r.offsetX=-(X+L*U-c.clientWidth*.5)*r.coverSpan/E.height,r.offsetY=(Q+D*U-E.height*.5)*r.coverSpan/E.height,r.overlay&&r.cut===null&&v((X+G*U)/c.clientWidth),c.style.backgroundSize=1672*U+"px "+941*U+"px",c.style.backgroundPosition=X+"px "+Q+"px"}p=R}!d&&!r.play&&!r.rotate&&!f||(r.play&&(r.time+=A*.68),r.rotate&&(r.angle+=.426*A),i.sitting(E,r,f),f=!1,d=!1)},key(A){let E={Escape:"leave",Space:"breath",Digit1:"lens0",Digit2:"lens1",Digit3:"lens2",KeyP:"saveFigure",KeyR:"match",KeyV:"split",KeyB:"wipe",KeyT:"spin"};if(E[A]){o(E[A]).click();return}if((A==="Equal"||A==="NumpadAdd")&&m(.88),(A==="Minus"||A==="NumpadSubtract")&&m(1/.88),r.overlay){(A==="ArrowLeft"||A==="ArrowRight")&&v((r.cut??.5)+(A==="ArrowLeft"?-.027:.027)),(A==="ArrowUp"||A==="ArrowDown")&&m(A==="ArrowUp"?.9:1/.9),(A==="Home"||A==="End")&&v(A==="Home"?0:1);return}(A==="ArrowLeft"||A==="ArrowRight")&&(r.rotate=!1,r.angle+=A==="ArrowLeft"?-.12:.12,w()),(A==="ArrowUp"||A==="ArrowDown")&&(r.tilt=vi(r.tilt+(A==="ArrowUp"?.05:-.05),-.47,.97),d=!0)}}}var{sin:Bp,cos:S1,PI:b2}=Math;function w1(){let i=[],e=[],t=[],n=new Ae(16775898),s=new Ae(16487744),r=new Ae(12136003);for(let a=0;a<=26;a++){let l=a/26,c=(l-.5)*1.57,h=Math.pow(Bp(l*b2),.73),u=.313*S1(c*2),f=Bp(c)*1.04;for(let[d,p,x]of[[0,-.21,s],[.059,-.083,r],[.07,.011,s],[.039,.079,n],[0,.167,n],[-.039,.08,n],[-.058,-.07,s]])i.push(f,d*h,u+p*h),e.push(x.r,x.g,x.b);if(a>0)for(let d=0;d<7;d++){let p=(a-1)*7+d,x=(a-1)*7+(d+1)%7;t.push(p,x,p+7,x,x+7,p+7)}}let o=new Rt;return o.setAttribute("position",new tt(i,3)),o.setAttribute("color",new tt(e,3)),o.setIndex(t),[o,new ft({vertexColors:!0,side:St})]}function T1(){let i=[],e=[],t=[];for(let s=0;s<=30;s++){let r=.747*s/30,o=(1-s/30)**2;for(let a of[3.62,3.828,3.96]){let l=a===3.828?1:.05;i.push(-Bp(r)*a,0,S1(r)*a-3.65),e.push(o*l,o*l*.42,o*l*.077)}if(s)for(let a=0;a<2;a++){let l=(s-1)*3+a;t.push(l,l+1,l+3,l+1,l+4,l+3)}}let n=new Rt;return n.setAttribute("position",new tt(i,3)),n.setAttribute("color",new tt(e,3)),n.setIndex(t),[n,new ft({vertexColors:!0,side:St,transparent:!0,depthWrite:!1,blending:Fn,opacity:.75})]}var{sin:Oi,cos:Fs,abs:kR,min:yn,max:as,hypot:zp,PI:ki,random:Os}=Math,M2=2*ki;function S2(i){let e=new Ot(2,2,34,34).rotateX(-ki/2),t=new Yn(new Float32Array(720),4);e.setAttribute("params",t);let n=new zt({uniforms:{graded:{value:0}},vertexShader:`${Ux}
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
    }`,side:St,depthWrite:!1,transparent:!0}),s=new Dn(e,n,180),r=new pt,o=new Ae;s.setColorAt(0,o),s.frustumCulled=!1,s.count=0,s.renderOrder=2,i.add(s);function a(u,f,d,p,x,g,v,_,w,S){if(s.count>=180)return;let y=s.count++;r.position.set(u,.049+y*2e-4,f),r.rotation.y=d,r.scale.set(p,1,x),r.updateMatrix(),s.setMatrixAt(y,r.matrix),s.setColorAt(y,o.setHex(S)),t.setXYZW(y,g,v,_,w)}function l(u,f,d,p=0,x=0,g=16523573){a(u,f,0,d,d,p,0,.9,x,g)}function c(u,f,d,p,x,g){a(u+Oi(d)*p/2,f+Fs(d)*p/2,d,x,p/2,g,2,.85,0,16725042)}function h(u){n.uniforms.graded.value=u.story?1:0,s.count=0;for(let p of u.enemies){let x=p.action;if(!x?.warning)continue;let{x:g,z:v,angle:_,key:w,cone:S,radius:y}=x,b=yn(1,x.elapsed/x.wind);if(w==="arrow"||w==="rain")l(x.tx,x.tz,y,b*.55);else if(w==="thrust"||w==="knife"||w==="iaido"||w==="charge")c(g,v,_,y,w==="charge"?2.39:w==="iaido"?1.29:.92,b);else if(w==="twins")for(let m of[-ki/4,0,ki/4])c(g,v,_+m,y,1.03,b);else if(w==="storm")for(let[m,M]of[[0,4.2],[6.9,10.3],[13.1,16]])l(g,v,M,b,m/M,15413922);else w==="counter"||w==="guard"||w==="horn"?a(g,v,_,y,y,b,3,.85,u.t*2,w==="counter"?14122751:16749118):w==="quake"?l(g,v,y,b):(a(g,v,_,y,y,b,1,.9,S,16725047),w==="spin"&&l(g,v,2.15,b))}for(let p of u.projectiles)l(p.x,p.z,p.r,.55+.45*p.time/p.duration);let f=u.siege;if(f){(f.phase==="camp"||f.phase==="defend")&&a(...We.camp,0,4.5,4.5,f.progress,3,1,u.t*2,f.gate?7012323:16768105);for(let p of f.targets)p.hp>0&&a(p.x,p.z,0,2.02,2.02,p.hp/p.maxHp,3,.9,u.t*1.36,16759636);if(f.phase==="fork"&&!f.failed&&a(...f.escort,0,1.95,1.95,1,3,1,u.t*2,7012316),f.phase==="yard")for(let[p,x]of[We.first,We.second].entries())f.flames[p]&&a(...x,0,4.12,4.12,f.seals[p],3,1,u.t*2,16760670);if(f.phase==="fork")for(let[p,x]of[[We.east,f.east],[We.west,f.west||f.failed||f.rescued]])x||a(...p,0,4,4,1,3,.9,u.t*2,5757951);f.phase==="chest"&&a(0,-134,0,3.2,3.2,1,3,1,u.t*3,16763719)}u.charge&&a(u.x,u.z,0,1.64,1.64,yn(1,u.charge/.81),3,1,u.t*6,16764506);let d=u.enemies.find(p=>p.id===u.target);d&&a(d.x,d.z,0,1.54,1.54,1,4,1,u.t*4,16770952),s.count>0&&(s.instanceColor.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,t.needsUpdate=!0)}return{render:h,clear(){s.count=0}}}function w2(i,e){let t=[],n=new Fr(.943,1,54),s=new $s(1),r=new Zi(.049,.096,1,6),o=new Map,a=[],l=new Ae;for(let p of[n,s,r]){let x=new Dn(p,new ft({transparent:!0,vertexColors:!1,blending:Fn,depthWrite:!1,side:St}),320);x.frustumCulled=!1,x.setColorAt(0,l),x.count=0,x.instanceMatrix.setUsage(Xr),x.instanceColor.setUsage(Xr),o.set(p,x),i.add(x)}let c=new zt({transparent:!0,depthWrite:!1,side:St,blending:Fn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 col;uniform float opacity;
   void main(){
     float edge=1.-smoothstep(.013,.07,abs(v.y-.894));
     float shape=pow(sin(v.x*3.14159),.38)*pow(v.y,1.38);
     float flash=smoothstep(.65,1.,v.y)*(1.-smoothstep(.9,1.,v.y));
     gl_FragColor=vec4(mix(col,vec3(1.,.89,.72),edge*.78),opacity*(.74*shape+.48*edge+flash*.43));
     #include <colorspace_fragment>
   }`,uniforms:{col:{value:new Ae},opacity:{value:1}}});function h(p,x,g,v,_,w,S,y){let b=o.get(p),m=b?a.pop()||new pt:new dt(p,c.clone());return b||(m.material.uniforms.col.value.setHex(x),i.add(m)),m.rotation.set(0,0,0,"XYZ"),m.position.set(g,v+e(g,_),_),m.scale.setScalar(S),t.push({o:m,type:y,r:S,time:w,batch:b,c:x,remain:w}),m}function u(p){let x=[],g=[],v=[];for(let S=0;S<=40;S++){let y=S/40,b=p.w*(y*2-1);for(let m=0;m<=1;m++){let M=m?1:.64+.31*(2*y-1)**2;x.push(M*Oi(b),.032*Oi(b*2),M*Fs(b)),g.push(y,m)}if(S){let m=S*2;v.push(m-2,m-1,m,m-1,m+1,m)}}let _=new Rt;_.setAttribute("position",new tt(x,3)),_.setAttribute("uv",new tt(g,2)),_.setIndex(v);let w=h(_,p.color,p.x,p.enemy?.47:1.07,p.z,p.enemy?.22:.26,p.r,"slash");w.rotation.order="YXZ",w.rotation.y=p.a,w.rotation.z=p.id===1?.91:p.enemy?.054:p.chain%2?.135:-.139,w.userData.spin=p.chain%2?1:-1}function f(p){if(p.type==="slash"){u(p);return}if(p.type==="ring"){let x=h(n,p.color,p.x,.135,p.z,.39,p.r,"pulse");x.rotation.x=-ki/2}if(p.type==="arrowImpact"&&t.length<119){let x=h(n,16746564,p.x,.145,p.z,.23,p.r,"pulse");x.rotation.x=-ki/2}if(p.type==="impact"||p.type==="burst"){let x=p.count||(p.manual?4:2);for(let g=0;g<x&&t.length<156;g++){let v=new O(Os()*10-5,Os()*6-.66,Os()*10-5),_=h(s,g%3?p.color:16774332,p.x,p.y??1,p.z,.16+Os()*.19,1,"ember");_.scale.set(.042,.042,.18+Os()*.48),_.lookAt(v.clone().add(_.position)),_.userData.v=v}}if(p.type==="dash"){let x=h(s,16744110,p.x,.95,p.z,.19,1,"trace");x.rotation.y=p.a,x.scale.set(.16,.8,.5)}if(p.type==="lightning"&&t.length<158){for(let x=0;x<3;x++){let g=h(r,p.color,p.x+(x===1?.41:0),2.1+x*4,p.z,.23+x*.032,1,"thunder");g.rotation.z=x===1?.21:-.2,g.scale.set(1,4.33,1)}h(n,p.color,p.x,.18,p.z,.26,1.31,"pulse").rotation.x=-ki/2}if(p.type==="petalStorm")for(let x=0;x<6;x++){let g=h(n,x%2?16267665:16763732,p.x,1.23,p.z,.51+.038*x,p.r*(1-x*.1),"pulse");g.rotation.order="YXZ",g.rotation.y=x*1.06,g.rotation.x=1.23}if(p.type==="phantoms")for(let x of[-.785,.785])u({x:p.x,z:p.z,a:p.a+x,r:13,w:.11,color:15711743,enemy:!0})}function d(p){for(let x of o.values())x.count=0;for(let x=t.length-1;x>=0;x--){let g=t[x],{o:v,r:_,type:w}=g;if(g.remain-=p,g.remain<=0){g.batch?a.push(v):(i.remove(v),v.material.dispose(),v.geometry.dispose()),t.splice(x,1);continue}let S=g.remain/g.time;if(w==="slash"&&(v.rotation.y+=p*v.userData.spin*2.03,v.scale.setScalar(_*(1.05-.29*S)),v.material.uniforms.opacity.value=S*.87),w==="ember"&&(v.position.addScaledVector(v.userData.v,p),v.userData.v.y-=19*p,v.scale.z*=1-p*3),w==="pulse"&&v.scale.setScalar(_*(1-.92*S*S)),w==="trace"&&(v.position.y+=p*2.1),g.batch&&g.batch.count<320){let y=g.batch;v.updateMatrix(),y.setMatrixAt(y.count,v.matrix),y.setColorAt(y.count++,l.setHex(g.c).multiplyScalar(S*S*.96))}}for(let x of o.values())x.visible=x.count>0,x.count>0&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0)}return{emit:f,update:d}}function T2(i){let e=[],t=new Rt,n=new Float32Array(288),s=new Float32Array(n.length),r=[];for(let l=0;l<32;l++){let c=Math.max(0,1-l/28)**1.35;if(s.set([.12*c,0,.04*c,c,.105*c,.35*c,c,c,c],9*l),l)for(let h=0;h<2;h++){let u=(l-1)*3+h;r.push(u,u+1,u+3,u+3,u+1,u+4)}}t.setIndex(r),t.setAttribute("position",new Ft(n,3)),t.setAttribute("color",new Ft(s,3));let o=new dt(t,new ft({vertexColors:!0,side:St,transparent:!0,depthWrite:!1,blending:Fn}));i.add(o),o.frustumCulled=!1;function a(l,c,h,u,f){if(h<0||h===6||c<.12||c>.82){e.length=0,o.visible=!1;return}let d=e[0];if(d&&(f<d.time||c<d.u||d.weapon!==u||d.id!==h)&&(e.length=0),f!==e[0]?.time){let x=(u?[1.39,2.774,2.913]:[.66,2.24,2.39]).map(g=>l.localToWorld(new O((u?.293:.169)*(g/(u?2.913:2.39))**2,g,0)));for(e.unshift({pos:x,time:f,u:c,id:h,weapon:u});e.length>2&&e.at(-2).time<=f-7/60;)e.pop()}let p=yn(28,Math.round(240*(f-e.at(-1).time)));if(p>0)for(let x=0;x<3;x++){let g=new cl(e.map(_=>_.pos[x])),v=0;for(let _=0;_<=p;_++){let w=f-_/240;for(;v+2<e.length&&e[v+1].time>w;)v++;let S=e[v].time,y=yn(1,(S-w)/(S-e[v+1].time));g.getPoint((v+y)/(e.length-1)).toArray(n,_*9+x*3)}}t.attributes.position.needsUpdate=!0,t.setDrawRange(0,as(0,p)*12),o.material.opacity=yn(1,(1-c)*2.4),o.visible=!0}return{trail:a,clear(){e.length=0,o.visible=!1}}}var A2={iaido:15,fan:9,counter:0,spin:6,twins:14,storm:11,series:5};async function A1(){let i=new hu({antialias:!0,powerPreference:"high-performance",alpha:!1});i.localClippingEnabled=!0;let e=new Ai,t=new sn(49,1,.1,170),n=i.domElement;n.id="battle",document.body.prepend(n);let s={quality:1,shake:1,flash:1},r=px(),o;function a(){o?.resize(),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix(),i.setPixelRatio(yn(1.5,devicePixelRatio,1920/innerWidth)*s.quality),i.setSize(innerWidth,innerHeight)}addEventListener("resize",a),a(),e.fog=new Ja(16758431,.018),e.add(new Ts(16774651,9998528,1.7));let l=new Kn(16769479,2.31);l.position.set(-6,10,5),e.add(l);let c=!1,h=(H,ye)=>c?Zr(H,ye):0,u=await jx(e),f=w2(e,h),d=S2(e),p=T2(e),[x,g,v]=await Promise.all([kp(e),kp(e,!0),e1(e)]),_=Cu(e,i),w=Lx(x.hero),S,y=(H,ye,le)=>H+(ye-H)*le;g.hero.visible=!1;let b=new O,m=new li,M=new qe,I=jr(96,96,H=>{let ye=H.createRadialGradient(48,48,9,48,48,47);ye.addColorStop(0,"#160f25b7"),ye.addColorStop(.55,"#1b122876"),ye.addColorStop(1,"#1b102400"),H.fillStyle=ye,H.fillRect(0,0,96,96)}),C=new pt;function A(H,ye,le){let Re=new Dn(H,ye,le);return Re.frustumCulled=!1,Re.count=0,e.add(Re),Re}let E=A(new Ot(2.32,1.73).rotateX(-ki/2),new ft({map:I,transparent:!0,depthWrite:!1}),318),R=A(new al(.077,1.34,5),new ft({color:16763752}),92),L=A(...w1(),16),D=A(...T1(),16),F=A(new $s(1),new ft({color:16757188}),468),U=Array.from({length:468},()=>[Os()*72-36,Os()*16,Os()*69-37]);function G(H,ye,le,Re,Oe,we,Qe,ct=0,mt=0,$e=0){C.position.set(ye,le,Re),C.rotation.set(ct,mt,$e,"YXZ"),C.scale.set(Oe,we,Qe),C.updateMatrix(),H.setMatrixAt(H.count++,C.matrix)}function V(H,ye,le=1){let Re=h(H,ye),Oe=Re?Math.atan(h(H,ye-.5)-h(H,ye+.5)):0,we=Re?Math.atan(h(H+.5,ye)-h(H-.5,ye)):0;G(E,H,Re+.046,ye,le,1,le,Oe,0,we)}function X(){for(let H of[E,R,L,D,F])H.instanceMatrix.needsUpdate=!0}function Q(){r.reset(),p.clear(),d.clear(),f.update(99),x.reset(),g.reset(),g.hero.visible=!1,x.hero.visible=!0;for(let H of[E,R,L,D,F])H.count=0;v.begin(t,e.fog),v.end(),se=0}function ce(H,ye,le){return b.set(H,ye+h(H,le),le).project(t),{x:(b.x+1)*.5*innerWidth,y:(1-b.y)*.5*innerHeight,behind:b.z>1||b.z<-1}}let se=0;function K(H){H.type==="shake"?se=as(se,H.strength*s.shake):f.emit(H)}function ue(H,ye){let le=H.action,Re=H.broken>0?0:le?A2[le.key]??0:H.walking?1:0,Oe=tn[Re][3],we=le?le.warning?Oe*.89*le.elapsed/le.wind:Oe+(1-Oe)*yn(1,(le.elapsed-le.wind)/le.recover):0;Re<2&&(we=Re===1?H.walk%1:ye%2.8/2.8),g.hero.visible=!0,g.pose({t:ye,x:H.x,z:H.z,index:Re,u:we,face:H.angle,air:0,hurt:H.flash>0?.59:0,stagger:yn(1,H.broken*3),ground:h(H.x,H.z)})}function ge(H,ye,le,Re){let{wide:Oe,close:we,yaw:Qe=0,zoom:ct=1}=le;c=H.story;let mt=h(H.x,H.z),$e=H.t,bt=Re?{...Re,floor:h,ground:h(Re.x,Re.z)}:Vi(H,h,mt),at=le.shot;bt.shot=at;let Dt=x.pose(bt);p.trail(Dt,bt.u,H.move?.id??-1,bt.weapon,bt.t);let yt=H.boss,xt=!!le.shoulder&&!Oe;s.shoulder=xt,s.lensName=Oe?"\u5168\u666F":xt?"\u8D8A\u80A9":we?"\u8FD1\u666F":"\u6230\u8853";let z=0;if(xt||r.reset(),xt)z=r.place(t,le,H,mt,ye,se);else if(Oe){let q=(H.story?47:72)/yn(1,t.aspect);t.position.set(H.story?as(-4,yn(4,H.x)):0,q,(H.story?H.z:0)+q*.5),t.lookAt(H.story?as(-4,yn(4,H.x)):0,0,H.story?H.z-3:3)}else{let q=(Os()-.5)*se,He=(we?.584:1)*ct,Te=(we?3.54:6.24)*ct,Ne=yt&&H.target===yt.id&&!we,N=Ne?as(-3.6,yn(3.6,(yt.x-H.x)*.36)):0,T=Ne?as(-3,yn(4.5,(yt.z-H.z)*.43)):0,W=Ne?yn(5,zp(yt.x-H.x,yt.z-H.z)*.24):0,j=10.04*He+W-se*.7,ee=we?.42:1.38,he=Ne?1.485:0;t.position.set(H.x+N+q+Oi(Qe)*j+he*Fs(Qe),mt+Te+W*.63+q,H.z+Fs(Qe)*j+T-he*Oi(Qe)),t.lookAt(H.x+N-Oi(Qe)*ee,mt+(we?1.39:1.21),H.z+T-Fs(Qe)*ee)}!Oe&&Re&&(t.position.x+=bt.x-H.x,t.position.z+=bt.z-H.z,t.position.y+=bt.ground-mt);let At=xt&&at?w.place(t,at,ye):null,gt=At?At.yaw:xt?le.actualYaw:Qe;s.shot=At?at:null,s.portrait=xt&&le.portrait,s.aimYaw=xt?gt:Qe,u.update(H,t,Oe,!1,gt,xt),t.updateMatrixWorld(),m.setFromProjectionMatrix(M.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),xt&&(z=-b.set(H.x,mt+1.64,H.z).applyMatrix4(t.matrixWorldInverse).z),v.begin(t,e.fog,z);let Ct=0;E.count=R.count=L.count=D.count=F.count=0,V(H.x,H.z,1.31),g.hero.visible=!1;for(let q of H.enemies){if(m.containsPoint(b.set(q.x,q.y+h(q.x,q.z)+1.02,q.z))&&Ct++,At&&At.mix>.34){let He=b.set(q.x,q.y+h(q.x,q.z)+1.68,q.z).applyMatrix4(t.matrixWorldInverse);if(-He.z<At.depth+.42&&Math.abs(He.x)<1.33)continue}q.kind===7?ue(q,$e):v.draw(q,$e,h(q.x,q.z)),V(q.x,q.z,q.kind>=6?1.64:1.06)}if(H.siege?.phase==="fork"&&!H.siege.failed){let[q,He]=H.siege.escort,Te=H.siege.escortTime>0&&!H.siege.saved&&!H.enemies.some(Ne=>Ne.squad==="ambush")&&zp(H.x-q,H.z-He)<10.5;v.add(8,q,0,He,Te?2.24:Math.atan2(H.x-q,H.z-He),Te?"March":"Stand",(Te?H.siege.escortTime*1.24:$e*.73)%1),V(q,He,1.16)}for(let q of H.fallen)if(q.kind!==7){let He=le.afterTime||0,Te=yn(1,(q.age+He)/.68);if(Te>=1)continue;v.add(q.kind,q.x+q.vx*He,h(q.x,q.z)+as(0,q.y+q.vy*He-8.5*He*He)+.13,q.z+q.vz*He,q.a,"Fall",Te,0,yn(1,(1-Te)*2.44),-Te*.39,Te*.29)}v.end(),d.render(H);for(let q of H.projectiles){if(R.count>=90)break;let He=yn(1,q.time/q.duration),Te=y(q.fromX,q.x,He),Ne=y(q.fromZ,q.z,He),N=q.loft?8:1.1,T=y(h(q.fromX,q.fromZ)+1.87,h(q.x,q.z),He)+Oi(ki*He)*N,W=zp(q.x-q.fromX,q.z-q.fromZ);G(R,Te,T,Ne,1,1.49,1,Math.atan2(W,-1.87+ki*Fs(ki*He)*N),Math.atan2(q.x-q.fromX,q.z-q.fromZ))}for(let q=0;q<H.blades;q++){let He=$e*3.2+M2*q/H.blades,Te=H.x+Oi(He)*3.65,Ne=H.z+Fs(He)*3.65,N=mt+1.04+.16*Oi(4*He),T=H.blades>9?.711:1;G(L,Te,N,Ne,T,T,T,.43,He,.19*Fs(He*4)),G(D,Te,N,Ne,1,1,1,0,He,.11*Fs(He*4))}for(let q=0;q<U.length;q++){let[He,Te,Ne]=U[q];H.story&&(Ne+=Math.floor((H.z-Ne+34)/69)*69),G(F,He+Oi($e+q)*.85,(Te+16-$e*1.13%16)%16,Ne,.043+.01*(q%4),.014,.088,$e+q,$e*.69+q,q)}return X(),se*=Math.exp(-14*ye),f.update(H.stop<=0?ye:ye*.16),_(t,x.hero.visible?x.hero:g.hero,s.quality<.75||t.position.y>24),At&&At.mix>.012&&s.quality>=.75?(S??=Nx(i),S.draw(e,t,At)):i.render(e,t),xt&&!o&&!H.bench&&(o=Dx(i,e,x.hero)),o?.paint(xt&&!H.bench&&!s.portrait&&(!at||at.mix<.27),H.t,H.hurt>0),Ct}function Ee(H,ye,le){let{pose:Re,rival:Oe,after:we,camera:Qe,focus:ct,progress:mt,fall:$e}=ix(ye);c=!0,x.hero.visible=!0,g.hero.visible=!we;let bt=x.pose({...Re,weapon:H.weapon});we?p.clear():(g.pose(Oe),Re.index===15?p.trail(bt,Re.u,0,H.weapon,ye):p.clear()),t.position.set(...Qe),t.lookAt(...ct),u.update(H,t,!1,!1,0),t.updateMatrixWorld(),v.begin(t,e.fog),v.end(),E.count=R.count=L.count=D.count=F.count=0,V(Re.x,Re.z,1.31),we||V(Oe.x,Oe.z,1.43),ye>=.538&&ye-le<.538&&(f.emit({type:"burst",x:Oe.x,z:Oe.z,y:1.74,count:53,color:16746683}),f.emit({type:"slash",x:Re.x,z:Re.z,w:1.65,r:3.28,a:Re.face,id:1,chain:5,color:16746941}),f.emit({type:"ring",x:Oe.x,z:Oe.z,color:16238715,r:3.94})),f.update(ye>.5&&ye<1.4?le*.39:le);for(let at=0;at<198;at++){let[Dt,yt,xt]=U[at],z=Re.x+(Dt*.197+Oi(at)*.445+ye*.82+21)%14-7,At=(yt+14-ye*.91)%7,gt=-220+xt*.146-2.15;G(F,z,At,gt,.041,.017,.09,ye+at,ye*.63+at,at)}return X(),_(t,x.hero.visible?x.hero:g.hero,s.quality<.75||t.position.y>24),i.render(e,t),{progress:mt,fall:$e}}function re(H,ye){c=!1;let le=H.subject,Re=le===-1?x:g;x.hero.visible=le===-1,g.hero.visible=le===7;let Oe=x.hero.visible||g.hero.visible,we=H.radius,Qe=[2.12,2.18,2.01,2.31,2.04,2.11,3.27][le],ct=Oe?0:Zt.smoothstep(4.7-we,0,le===6?1.77:2.4),mt=1.5+as(0,4.7-we)*.356+as(0,we-5)*.301+(le===7?.229*Zt.smoothstep(4.75-we,0,2.5):0),$e=2.18+.055*we+as(0,3.9-we)*.195;if(t.position.set(0,Oe?$e:y($e,Qe+.175,ct),we),t.lookAt(0,Oe?mt:y(mt,Qe+(le===6?.078:-.041),ct),0),u.update(null,t,!1,!0),t.updateMatrixWorld(),v.begin(t,e.fog),E.count=0,V(0,0,1.26),Oe){let bt=Re.pose({t:ye,x:0,z:0,index:H.index,u:H.u,face:H.angle,air:0,direct:!0,weapon:H.weapon,expression:H.expression});H.playing&&H.index>=2&&H.index!==12?p.trail(bt,H.u,0,H.weapon,ye):p.clear()}else p.clear(),v.add(le,0,0,0,H.angle,H.clip,H.u,0,1,0,0,!0);v.end(),X(),_(t,x.hero.visible?x.hero:g.hero,s.quality<.75||t.position.y>24),i.render(e,t)}return{draw:ge,exhibition:re,sitting:b1(i,e,x),finale:Ee,reset:Q,event:K,onscreen:ce,settings:s,resize:a,canvas:n,info:i.info,clearTrail:p.clear}}var E1={stoneA:[9,0,.283,1.08],stoneB:[9,1.48,.21,.84],stoneC:[9,2.98,.21,.91],boardA:[9,4.48,.27,1.19],boardB:[9,5.98,.27,1.29],boardC:[9,7.48,.29,1.4],coat:[9,8.98,.628,1.38],body:[9,10.48,.653,1.55],buckler:[9,11.98,.64,1.28],vanish:[9,13.394,.41,.82],crystal:[9,15.003,.652,1.01],spark:[9,16.498,.743,.95],flare:[9,19.477,.66,.76],seal:[9,20.981,.356,.77],evolve:[9,21.983,1.3,.97],slice:[8,.091,.396,1.14],silver:[8,1.47,.29,1.16],swing:[8,2.811,.471,1.17],flick:[8,4.262,.335,1.21],wooden:[8,7.069,.57,1.28],lock:[8,9.835,.54,.88],mail:[8,12.59,.34,.89],crack:[8,13.995,.672,1.11],surge:[8,16.899,.979,.96],edge:[8,19.56,.47,.83],map:[6,.332,1.03,.64],pin:[6,1.773,.165,.71],drum:[6,3.578,.95,.96],timber:[6,5.38,1.27,.72],bolt:[6,7.17,.613,.85],doors:[6,9.018,1.88,1],pillar:[6,12.61,1.81,.83],unsheathe:[6,16.245,.83,1.42],ally:[6,19.696,.97,.66],swish:[0,.976,.47,.78],clash:[0,.329,.31,.81],dash:[0,4.156,.46,.64],draw:[0,.01,.63,.77],storm:[0,6.007,1.42,1],blast:[0,7.5,1.44,.94],bell:[0,9.03,1.28,.82],thump:[0,10.489,.69,.9],drawBow:[1,.09,1.26,1.26],loose:[1,1.45,.24,.61],arrowHit:[1,5.961,.27,.63],shield:[1,8.98,.67,.83],shatter:[1,10.475,.77,.81],stepSoft:[1,12.46,.39,1.08],step:[1,13.53,.72,1.21],crush:[1,17.89,1.18,1.33],parry:[1,19.47,1.03,.76],treasure:[1,20.96,2.6,.91],arrow:[2,.286,.69,.9],spear:[2,2.36,.98,.78],danger:[2,3.986,.68,1.35],charge:[2,6.29,1.58,1.38],loss:[2,7.98,.89,1.4],select:[2,9.982,.158,.52],pickup:[2,12.016,.433,1.77],gate:[2,13.45,1.11,.67],order:[2,14.63,1.55,.74],flag:[2,16.14,2.71,.9],rival:[2,2.366,1.25,1],sheathe:[1,19.48,.86,.71],challenge:[2,14.64,1.51,.93]},E2=new Set(["order","danger","drawBow","challenge","parry","flag","loss","treasure","bell","pickup","select","shatter","drum","unsheathe","doors","ally","pin","seal","evolve","vanish"]),R1={clash:["clash","mail","silver","lock"],shield:["shield","wooden","lock"],cutAir:["slice","swish","flick"],heavyAir:["swing","dash","swish"],thump:["thump","coat","body","buckler"],walkStone:["stoneA","stoneB","stoneC"],walkWood:["boardA","boardB","boardC"],swish:["swish","slice","swing"]},R2=["swish","clash","spear","stepSoft","thump","shield","rival","arrowHit","cutAir","heavyAir"],C1=(i,e,t)=>Math.max(e,Math.min(t,i));function I1(i){let e,t,n,s,r,o,a="",l=0,c=[],h=0,u=0,f=[],d=new Map,p=new Map;function x(b,m,M=.018){b&&b.gain.setTargetAtTime(m,e.currentTime,M)}function g(){e&&(x(n,i.fx*.9),x(o,i.fx),x(s,i.music*.51),x(r,i.ambient*.71),x(t,i.muted?0:a==="pause"?.3:.83))}function v(){if(!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext({latencyHint:"interactive"});let b=e.createDynamicsCompressor();b.threshold.value=-14,b.knee.value=15,b.ratio.value=5,b.attack.value=.003,t=e.createGain(),t.connect(b).connect(e.destination);function m(){let M=e.createGain();return M.connect(t),M}n=m(),o=m(),s=m(),r=m(),t.gain.value=i.muted?0:.8,g();for(let M of["SFX","WAR","SIGNALS","WIND","ASSAULT","DUEL","SIEGE","RIVER","STEEL","STEPS"]){let I=globalThis.kasumiData(M);f.push(e.decodeAudioData(I.buffer).catch(C=>(console.error("Audio decode",C),null)))}e.resume()}async function _(b,m=1,M=1,I=0,C=0){if(!e||i.muted||!E1[b]&&!R1[b]||a==="test")return;let A=E2.has(b);if(!A&&h>13)return;let E=e.currentTime;if(E-(d.get(b)??-1)<(b==="order"?1:b==="danger"?.35:b==="stepSoft"?.19:A?.09:.073))return;d.set(b,E);let R=R1[b],L=b;if(R){let ge=p.get(b)??0;L=R[ge%R.length],p.set(b,ge+1)}let[D,F,U,G]=E1[L],V=await f[D];if(!V||i.muted||a==="test")return;let X=e.createBufferSource(),Q=e.createGain(),ce=e.createStereoPanner(),se=e.currentTime,K=M*(R2.includes(b)?[.936,1.038,.993,1.099][u++%4]:1),ue=G*m*C1(1-C*.031,A?.6:.16,1);X.buffer=V,X.playbackRate.value=K,ce.pan.value=C1(I/11,-.88,.88),Q.gain.setValueAtTime(0,se),Q.gain.linearRampToValueAtTime(ue,se+.003),Q.gain.setValueAtTime(ue,se+U*.71/K),Q.gain.linearRampToValueAtTime(0,se+U/K),X.connect(Q).connect(ce).connect(A?o:n),X.onended=()=>h--,h++,X.start(se,F,U),b==="loose"&&_("arrow",m*.69,1.44,I,C),b==="shatter"&&(_("gate",.49,1.24,I,C),_("crack",.74,1.08,I,C)),b==="parry"&&_("edge",.61,1.16,I,C),b==="crush"&&(_("surge",.77,.93,I,C),_("flare",.62,.74,I,C)),b==="evolve"&&_("bell",.45,1.29,I,C),b==="vanish"&&_("step",.63,1.25,I,C),b==="walkStone"&&_("stepSoft",.072,1.13,I,C),b==="pillar"&&_("crush",.89,.91,I,C),b==="drum"&&_("timber",.6,1.3,I,C)}async function w(b,m,M){let I=await f[b];if(!I||M!==l)return;let C=e.createBufferSource(),A=e.createGain();C.buffer=I,C.loop=!0,A.gain.value=0,C.connect(A).connect(m),C.start(),x(A,1,.26),c.push({src:C,v:A})}let S="";function y(b){if(a=b,!e||(g(),b==="pause"))return;let m=["battle","duel","dojo","brief","bridge","bridgeDuel"].includes(b)?b:"";if(m!==S){S=m;for(let{src:M,v:I}of c)x(I,0,.16),M.stop(e.currentTime+.91);c=[],l++,m&&(w(m.startsWith("bridge")?7:3,r,l),["brief","dojo"].includes(m)||w(m==="duel"||m==="bridgeDuel"?5:4,s,l))}}return{init:v,scene:y,play:_,update:g}}function Nu(i){let e=i.siege,t=e.phase,n=[["goal","\u4E3B\u7DDA",Ps(i).pos]];return["spear","camp"].includes(t)&&!e.watch&&n.push(["watch","\u6771\u5074\u5F13\u968A",We.watch]),t==="fork"&&(!e.west&&!e.failed&&n.push(["west",e.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u897F\u5074\u7CE7\u9053",e.escort]),e.east||n.push(["east","\u6771\u5074\u7BAD\u6A13",We.east]),n.push(["bridge","\u76F4\u653B\u8D64\u6A4B",[0,-107]])),t==="yard"&&(e.flames[0]&&n.push(["first","\u897F\u70FD\u706B",We.first]),e.flames[1]&&n.push(["second","\u6771\u70FD\u706B",We.second])),n}function Du(i,e){let t=i.siege;if(!t?.pin||t.pin==="goal")return e;let n=Nu(i).find(s=>s[0]===t.pin);return!n||!n[2]||jt(i,n[2])<4.38?e:{...e,title:"\u5F15\u8DEF\u3000\u30FB\u3000"+n[1],pos:ao(i,n[2]),sub:e.title+"\u3000\xB7\u3000Tab \u6230\u8853\u5716"}}function C2(i){let e=i.siege,t=(h,u)=>[207+h*4.07,512+u*1.98],n=(h,u,f,d)=>{let[p,x]=t(h,u);return'<circle cx="'+p+'" cy="'+x+'" r="'+f+'" fill="'+d+'"/>'},s=(h,u,f,d,p,x)=>'<path d="M'+t(h,u).join(" ")+" L"+t(f,d).join(" ")+'" fill="none" stroke="'+p+'" stroke-width="'+x+'" />',r=[[0,-4,"\u6AFB\u9053",1,e.gate],[13,-29,"\u5F13\u9663",1,e.watch],[0,-50,"\u8ECD\u71DF",-1,e.gate]];i.kind===1&&r.push([-23,-87,"\u7CE7\u9053",-1,e.west],[23,-87,"\u7BAD\u6A13",1,e.east],[0,-129,"\u8D64\u6A4B",1,e.bridgeWin],[-18,-169,"\u897F\u70FD\u706B",-1,!e.flames[0]],[18,-176,"\u6771\u70FD\u706B",1,!e.flames[1]],[0,-195,"\u57CE\u9580",-1,e.region===5],[0,-227,"\u5929\u5B88",1,!1]);let o='<svg viewBox="0 0 414 550" role="img" aria-label="\u971E\u57CE\u8DEF\u7DDA\u8207\u73FE\u5728\u4F4D\u7F6E"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M2 0V6" stroke="#c5a790" stroke-width="1.1" opacity=".28"/></pattern></defs>';o+='<rect x="2" y="2" width="410" height="546" rx="9" fill="#161527a8" stroke="#eec09455"/>',o+='<g opacity="'+(i.kind===1?1:.25)+'"><path d="M44 265 Q95 244 163 262T365 254" stroke-width="63" stroke="#254a61" opacity=".45" fill="none"/>';for(let h=0;h<11;h++)o+='<path d="M42 '+(240+h*5)+' q29 -9 57 0 t62 0 t65 0 t67 0 t78 0" stroke="#a5ddee" opacity=".19" fill="none"/>';for(let[h,u,f]of[[22,-240,-200],[28,-200,-150],[11.5,-150,-110],[32,-110,-65],[21,-65,10]]){let[d,p]=t(-h,u);o+='<rect x="'+d+'" y="'+p+'" width="'+h*8.14+'" height="'+(f-u)*1.98+'" fill="'+(h<20?"#904639":"#3d3545")+'" stroke="#e8bc883b"/>',o+='<rect x="'+d+'" y="'+p+'" width="'+h*8.14+'" height="'+(f-u)*1.98+'" fill="url(#hatch)"/>'}for(let h of[-1,1]){for(let u of[-62,-109,-151,-199])o+=s(7*h,u,26*h,u,"#d7aa7999",4);o+=s(0,-62,23*h,-87,"#f3ca8a86",2.3)+s(23*h,-87,0,-109,"#f3ca8a86",2.3)}o+="</g>"+s(0,2,0,i.kind===1?-226:-50,"#f3ca8aac",2.2);for(let[h,u,f,d,p]of r){let[x,g]=t(h,u),v=h!==0?d*37:d*64,_=p?"#85eac7":"#ffcf91";o+='<path d="M'+x+" "+g+"h"+v+'" stroke="'+_+'" opacity=".78"/>',o+='<rect x="'+(x-6)+'" y="'+(g-6)+'" width="12" height="12" transform="rotate(45 '+x+" "+g+')" fill="'+_+'" stroke="#352135"/>',o+='<text x="'+(x+v+d*5)+'" y="'+(g+5)+'" text-anchor="'+(d<0?"end":"start")+'" fill="'+_+'" font-weight="700" font-size="15">'+f+"</text>"}for(let h of i.enemies)o+=n(h.x,h.z,h.kind>=6?6:2.31,h.kind>=6?"#ff77d5":"#fa6865");for(let h of e.targets)h.hp>0&&(o+=n(h.x,h.z,4.5,"#ffe67f"));let[a,l]=t(i.x,i.z),c=Du(i,Ps(i)).pos;return c&&(o+='<path d="M'+a+" "+l+" L"+t(...c).join(" ")+'" stroke="#97fadb" stroke-width="2.6" stroke-dasharray="5 3"/>'),o+=n(i.x,i.z,13,"#65ffd96b")+n(i.x,i.z,6,"#ebfff6"),o+='<text x="35" y="41" font-size="15" fill="#e6be8e" text-anchor="middle">\u5317</text><path d="M35 51l-7 22 7-5 7 5z" fill="#ffe8b2"/>',i.kind||(o+='<text x="207" y="237" fill="#fbdda0" text-anchor="middle" font-size="18" letter-spacing="4">\u524D\u54E8\u6230\u3000\uFF0F\u3000\u57CE\u5916\u6AFB\u9053</text>'),o+"</svg>"}function P1(i,e){let t=i.siege,n=Ps(i),s=[["\u6AFB\u9053\u8ECD\u65D7",t.gate?"\u6211\u8ECD\u5DF2\u5207\u65B7\u64DA\u9EDE\u589E\u63F4\u3002":i.kind===0?"\u7834\u58DE\u5169\u5EA7\u8ECD\u9F13\uFF0C\u6E05\u9664\u8ECD\u65D7\u4E0B\u7684\u5B88\u8ECD\u3002":"\u5728\u91D1\u8272\u5708\u5167\u5347\u65D7\uFF0C\u53CD\u653B\u6642\u7559\u610F\u65D7\u9EDE\u3002",t.gate],["\u9AD8\u53F0\u5F13\u5175",t.watch?"\u5B88\u65D7\u6642\u4E0D\u518D\u843D\u7BAD\u3002":t.region>=2?"\u672A\u6E05\u9664\u5F13\u968A\u3002":"\u5F80\u6771\u7A81\u64CA\uFF0C\u963B\u6B62\u5B88\u65D7\u6642\u7684\u7BAD\u96E8\u3002",t.watch]];i.kind===1&&s.push(["\u6771\u8DEF\u7BAD\u6A13",t.east?"\u8D64\u6A4B\u7684\u7BAD\u96E8\u5DF2\u505C\u6B62\u3002":t.region>2?"\u7BAD\u6A13\u4ECD\u5728\uFF0C\u8D64\u6A4B\u6703\u6709\u7BAD\u96E8\u3002":"\u64CA\u7834\u5169\u8F1B\u7BAD\u8ECA\u548C\u5F13\u968A\u53EF\u505C\u6B62\u9F4A\u5C04\u3002",t.east],["\u897F\u5074\u7CE7\u9053",t.west?"\u53D6\u5F97\u5BF6\u7269\uFF0C\u6A4B\u982D\u6709\u88DC\u7D66\u3002":t.failed?"\u88DC\u7D66\u5175\u5DF2\u64A4\u96E2\u3002":t.rescued?"\u8DDF\u8457\u9752\u65D7\u64CA\u9000\u4F0F\u5175\u3002":"\u6551\u63F4\u88DC\u7D66\u5175\uFF0C\u518D\u8B77\u9001\u4ED6\u5230\u6A4B\u982D\u3002",t.west],["\u8D64\u6A4B\u5B88\u5C07",t.bridgeWin?"\u5DF2\u64CA\u7834\u7384\u5CB3\u3002":"\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\uFF0C\u7834\u52E2\u6642\u8FFD\u64CA\u3002",t.bridgeWin],["\u5EAD\u9662\u70FD\u706B","\u5C1A\u6709 "+t.flames.filter(Boolean).length+" \u8655\uFF0C\u6BCF\u8655\u6703\u70BA\u7DBE\u4E43\u62DB\u4F86\u4E00\u6CE2\u63F4\u8ECD\u3002",!t.flames.some(Boolean)]);let r=Hs(i);r&&s.unshift(["\u8ECD\u4EE4 "+r.current+"/"+r.target,r.description+(r.missed?"\u3000\u30FB\u3000\u672A\u5B8C\u6210":"\u3000\u30FB\u3000\u901A\u95DC\u518D\u5F97 2 \u7389"),r.complete]),i.wound&&s.push(["\u4E0A\u6B21\u8CA0\u50B7",i.wound.name+"\u3000\u2212"+i.wound.amount,!1]);let o=i.kind===1?vr[t.challenge][0]:"\u6AFB\u9053\u596A\u65D7",a=i.relics.map(l=>ni[l][0]).concat(i.up.flatMap((l,c)=>l?[(c<4&&i.evolved(c)?Jt[c][3]:Jt[c][1])+" "+l]:[]));return'<div class="mapCard">'+C2(i)+'</div><div class="tactics"><small>\u971E\u57CE\u3000\uFF0F\u3000'+o+"\u3000\uFF0F\u3000"+sc[t.region]+"</small><h2>\u6230\u8853\u5716</h2><h3>"+n.title+"</h3><p>"+n.sub+'</p><div class="pins">'+Nu(i).map(([l,c])=>e("pin-"+l,c,(t.pin||"goal")===l)).join("")+"</div><dl>"+s.map(([l,c,h])=>'<dt class="'+(h?"done":"")+'">'+(h?"\u2713 ":"\u25C7 ")+l+"</dt><dd>"+c+"</dd>").join("")+"</dl><small>\u7576\u524D\u914D\u88DD</small><p>"+a.join("\u3000\xB7\u3000")+"</p>"+e("resume","\u8FD4\u56DE\u6230\u9B25\u3000Tab",!0)+e("pause","\u62DB\u5F0F\u8868")+"</div>"}var L1={charge:"\u7AD9\u5230\u91D1\u8272\u6A4B\u67F1\u524D\uFF0C\u76FE\u649E\u903C\u8FD1\u6642\u5F80\u5074\u9762\u9583\u8EAB",series:"\u9023\u523A\u4E09\u6B21\uFF0C\u7E5E\u5230\u80CC\u5F8C\u518D\u9084\u64CA",quake:"\u96E2\u958B\u7D05\u5708\uFF0C\u6216\u5728\u9707\u5730\u77AC\u9593\u9583\u8EAB",guard:"\u8B77\u885B\u5373\u5C07\u62B5\u9054\uFF0C\u84C4\u529B\u7834\u52E2\u53EF\u6253\u65B7\u865F\u4EE4",counter:"\u53CD\u67B6\u671F\u9593\u5148\u505C\u5200\uFF0C\u7B49\u5979\u6536\u5200\u518D\u8FFD\u64CA",iaido:"\u5200\u9798\u767C\u4EAE\u5F8C\uFF0C\u5411\u7D05\u7DDA\u5169\u5074\u9583\u8EAB",fan:"\u96E2\u958B\u6247\u5F62\u7BC4\u570D\uFF0C\u9760\u8FD1\u6642\u53EF\u7E5E\u5230\u80CC\u5F8C",spin:"\u9000\u96E2\u4E2D\u5FC3\uFF0C\u5F80\u6247\u5F62\u7F3A\u53E3\u79FB\u52D5",twins:"\u8D70\u51FA\u4EA4\u53C9\u7D05\u7DDA\uFF0C\u7559\u610F\u6B63\u4E2D\u7684\u7B2C\u4E09\u5200",storm:"\u7AD9\u9032\u5169\u5708\u7D05\u5149\u4E4B\u9593\u7684\u7A7A\u9699"};function N1(i,e){if(i.bench||i.practice||i.charge>0)return"";if(e?.action?.warning&&L1[e.action.key])return L1[e.action.key];if(i.perfect>0&&i.prior===6)return"\u73FE\u5728\u6309 J\u3000\u30FB\u3000\u5B8C\u7F8E\u53CD\u64CA";if(i.t-i.lastMove<.89){if(i.prior===1)return"J\u3000\u589C\u6AFB\u8FFD\u64CA";if(i.prior===2)return"J\u3000\u56DE\u5929\u5F15\u96F7";if(i.prior===6)return"J\u3000\u5C45\u5408\u53CD\u65AC"}if(i.guardAt!=null&&i.t-i.guardAt<1.64)return"\u76FE\u724C\u64CB\u4E0B\u653B\u64CA\u3000\u30FB\u3000\u9577\u6309 H \u7834\u52E2\uFF0C\u6216\u7E5E\u80CC\u653B\u64CA";if(e)return e.broken>0?"\u67B6\u52E2\u5D29\u89E3\u3000\u30FB\u3000\u9023\u65AC\u547D\u4E2D\u5F8C\u6309 Q \u8FFD\u64CA":e.exposed>0?"\u6575\u5C07\u9732\u51FA\u7834\u7DBB\u3000\u30FB\u3000\u6293\u7DCA\u6642\u9593\u9084\u64CA":"";if(!i.story)return i.t<5?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u547D\u4E2D\u5F8C\u6309 Q \u63A5\u63DB\u6B66\u653B\u64CA":"";let t=i.siege;return i.t<4.6?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u653E\u958B\u65B9\u5411\u9375\uFF0C\u81EA\u52D5\u7784\u6E96":i.t<8.5?"K \u6311\u7A7A\u63A5 J \u589C\u6AFB\u3000\u30FB\u3000L \u7A81\u9032\u63A5 J \u56DE\u5929":i.t<13&&Hs(i)?"\u8ECD\u4EE4\u3000\u30FB\u3000"+Hs(i).description+"\u3000\uFF0B2 \u935B\u7389":t.phase==="spear"&&i.t<26?"\u69CD\u5175\u9396\u5B9A\u7D05\u7DDA\u5F8C\uFF0C\u671D\u5074\u9762\u6309\u7A7A\u767D\u9375\u9583\u8EAB":t.phase==="camp"&&i.kind===0&&t.targets.some(n=>n.hp>0)?"\u6467\u6BC0\u8ECD\u9F13\u5F8C\u56DE\u5230\u91D1\u5708\uFF0C\u6E05\u9664\u5B88\u8ECD\u4F86\u5347\u65D7":t.phase==="fork"&&!t.rescued&&!t.east&&!t.failed&&i.z>-74?"\u6309 Tab \u6307\u5B9A\u8DEF\u7DDA\u3000\u30FB\u3000\u53EF\u5148\u6551\u63F4\u518D\u53BB\u65B7\u7BAD":t.phase==="yard"&&t.wall?"\u64CA\u7834\u57CE\u9580\u5169\u5074\u7684\u9580\u9582\uFF0C\u7576\u5FC3\u80CC\u5F8C\u4F0F\u5175":""}var Ie=i=>document.getElementById(i),{min:to,max:ks,floor:ma,ceil:tC,hypot:Gp,abs:Uu,sin:D1,cos:U1,PI:pa}=Math,I2=["M6 36L12 30M11 27L16 32M13 29Q32 18 37 5Q23 18 12 31 M18 30L31 23","M10 35Q4 19 28 9L24 5L38 7L34 19L30 13Q11 20 10 35M15 37Q18 26 30 20","M4 34L36 7L29 20ZM8 24L18 13M22 30L33 20","M22 9C4 4 1 31 22 29C40 28 38 10 28 7M36 19C43 39 5 43 5 25M17 20L25 14L26 23Z","M26 4L9 24L19 23L15 38L34 15L23 17Z","M21 5L26 15L37 10L33 21L40 26L28 29L26 39L20 31L10 37L11 26L3 22L14 17ZM21 18L25 22L21 26L17 22Z","M4 22L18 10L16 20L30 10L25 23L38 15M6 33L24 25L22 33L37 25","M6 33L18 21L14 13L34 5L27 27L21 23L10 37ZM26 31L34 36M31 24L39 25M8 15L4 8"],P2=["#ff9fad","#ffdb77","#76e4fb","#e5aff9","#a5e9ff","#ffc06a","#b9f4df","#ffcc82"],Xl=i=>[ma(i/60),ma(i%60)].map(e=>String(e).padStart(2,"0")).join(":");function L2(i,e,t=0){let n=Ie("map").getContext("2d"),s=150;n.clearRect(0,0,330,330),n.save(),n.translate(165,165);function r(c,h,u,f,d=!0){n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n[d?"fillStyle":"strokeStyle"]=f,n.lineWidth=2,d?n.fill():n.stroke()}r(0,0,s+5,"#efd597bf",!1),r(0,0,s+1,"#130e20e6"),n.beginPath(),n.arc(0,0,s-2,0,pa*2),n.clip();let o=i.story?4.04:3.91,a=i.story?-i.x*o:0,l=i.story?-i.z*o:0;if(i.story){n.beginPath();for(let u of[1,-1])for(let f=0;f<254;f++){let d=u===1?10-f:f-243;n.lineTo(a+u*rc(d)*o,l+d*o)}n.closePath(),n.fillStyle="#413a51",n.fill(),n.strokeStyle="#b7827d",n.lineWidth=3,n.stroke(),n.fillStyle="#ba6f6288",n.fillRect(a-11.5*o,l-150*o,23*o,40*o),n.lineWidth=2,n.strokeStyle="#ffde9c36",n.setLineDash([6,6]),n.beginPath(),n.moveTo(a,l),n.lineTo(a,l-231*o),n.stroke(),n.setLineDash([]);let c=i.siege;n.beginPath();for(let u of[-1,1])n.moveTo(a,l-65*o),n.lineTo(a+u*23*o,l-87*o),n.lineTo(a,l-108*o);n.strokeStyle="#d8a88599",n.lineWidth=4,n.stroke(),n.fillStyle="#251f35";for(let u of[-62,-109,-151,-199])for(let f of[-1,1])n.fillRect(a+7.4*o*f,l+(u-1)*o,f*22*o,2*o);for(let[u,[f,d]]of cs.entries())c.wrecked[u]||r(a+f*o,l+d*o,5,"#ffcb76");for(let u of c.targets)u.hp>0&&(n.fillStyle="#ffbc5b",n.fillRect(a+u.x*o-7,l+u.z*o-7,14,14));let h=[[We.camp,c.gate,"\u65D7"],[We.watch,c.watch,"\u5F13"],[We.east,c.east,"\u6771"],[c.escort,c.west,c.failed?"\u9000":c.rescued?"\u63F4":"\u897F"],[We.first,!c.flames[0],"\u706B"],[We.second,!c.flames[1],"\u706B"],[We.keep,!1,"\u57CE"]];for(let[[u,f],d,p]of h)u=u*o+a,f=f*o+l,!(Uu(f)>s)&&(r(u,f,15,d?"#267c6b":"#a95137"),n.textAlign="center",n.fillStyle="#fff5d7",n.font="900 20px system-ui",n.fillText(p,u,f+7))}else r(0,0,i.practice?68:130,"#383549");for(let c=0;c<12;c++){let h=c*pa/6;n.strokeStyle="#ffe8a999",n.lineWidth=2,n.beginPath(),n.moveTo(139*D1(h),139*U1(h)),n.lineTo(147*D1(h),147*U1(h)),n.stroke()}for(let c of i.enemies){let h=a+c.x*o,u=l+c.z*o;h*h+u*u<21600&&r(h,u,c.kind>=6?10:i.story?4:2.9,c.kind>=6?"#ff83de":c.kind===2?"#ffad6a":"#ff6369")}if(e?.pos){let[c,h]=e.pos;c=c*o+a,h=h*o+l;let u=ks(1,Gp(c,h)/127);n.save(),n.translate(c/u,h/u),n.rotate(pa/4),n.strokeStyle="#ffdb74",n.lineWidth=4,n.strokeRect(-10,-10,20,20),n.restore()}n.translate(i.x*o+a,i.z*o+l),n.save(),n.rotate(-t),n.fillStyle="#b1ffdf24",n.beginPath(),n.moveTo(0,0),n.arc(0,0,90,-pa*.72,-pa*.28),n.closePath(),n.fill(),n.restore(),n.rotate(-i.face+pa),n.beginPath(),n.moveTo(0,-17),n.lineTo(11,11),n.lineTo(0,6),n.lineTo(-11,11),n.closePath(),n.strokeStyle="#08222c",n.lineWidth=6,n.stroke(),n.fillStyle="#86ffe3",n.fill(),n.restore()}function F1(i,e=n=>n,t=()=>!1){let n=[0,1,2,7,3,4,5,6];Ie("skills").innerHTML=n.map(y=>'<div class="slot"><b>'+ti[y][0]+'</b><svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="color:'+P2[y]+'"><path d="'+I2[y]+'"/></svg><span>'+ti[y][1]+"</span><i></i><em></em></div>").join("");let s=Array.from(Ie("skills").children),r=Array.from({length:13},()=>{let y=document.createElement("div");return y.innerHTML="<span></span><i><em></em></i>",Ie("tags").append(y),y.hidden=!0,y});function o(y,b){let m=0,M=Ie("hud"),I=M.clientWidth,C=M.clientHeight,A=[];function E(L,D,F,U,G,V=""){if(m>=r.length)return;let X=i.onscreen(L,D,F);if(X.behind||X.x<0||X.x>innerWidth||X.y<innerHeight*.12||X.y>innerHeight*.85||A.some(ce=>Uu(ce.x-X.x)<(U?95:42)&&Uu(ce.y-X.y)<(U?34:15)))return;A.push(X);let Q=r[m++];Q.hidden=!1,Q.style.transform="translate("+Math.round(X.x*I/innerWidth)+"px,"+Math.round(X.y*C/innerHeight)+"px) translate(-50%,-100%)",Q.className=V,Q.firstChild.textContent=U,Q.lastChild.hidden=G==null,G!=null&&(Q.lastChild.firstChild.style.transform="scaleX("+to(1,ks(0,G))+")")}let R=y.siege;if(R){for(let L of R.targets)L.hp>0&&Gp(L.x-y.x,L.z-y.z)<29&&E(L.x,3.43,L.z,L.label,L.hp/L.maxHp,"objective");if(R.phase==="fork"&&!R.failed&&jt(y,R.escort)<27&&E(R.escort[0],3.95,R.escort[1],R.saved?"\u88DC\u7D66\u5B8C\u6210":R.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u88DC\u7D66\u5175",R.rescued?null:R.medic/100,"ally"),R.phase==="fork"&&y.z>-78&&Uu(y.x)<12&&(R.east||E(13,3,-76,"\u6771\u3000\u65B7\u7BAD",null,"objective"),!R.west&&!R.failed&&E(-13,3,-76,"\u897F\u3000\u6551\u63F4",null,"ally")),R.phase==="yard")for(let[L,[D,F]]of[We.first,We.second].entries())R.flames[L]&&E(D+2.82,4.83,F,"\u70FD\u706B",R.seals[L]||null,"objective")}if(!y.bench)for(let L of y.enemies){if(L.kind>=6||L.hp<=0||Gp(L.x-y.x,L.z-y.z)>14)continue;let D=y.target===L.id,F=L.action?.key==="horn";if(!F&&!D&&L.hp===L.maxHp&&L.mark<=0)continue;let U=D?Yt[L.kind][0]:F?"\u865F\u4EE4":L.broken>0?"\u7834\u52E2":L.mark>0?"\u96F7\u5370":L.fire>0?"\u706B\u7A2E":"";E(L.x,L.y+(L.kind===5?3.85:2.77),L.z,U,L.hp/L.maxHp,D?"locked":L.mark>0?"lightning":"")}for(;m<r.length;)r[m++].hidden=!0}function a(y){let b=y.practice&&i.settings.aids;if(Ie("train").hidden=!b,!b)return;let m=Ie("train"),M=y.move,I=M?1-M.remain/M.duration:y.charge?to(1,y.charge/.81):0,C=M?tn[M.clip][3]:1,A=M?.id===7?"\u84C4\u529B\u7834\u52E2":M?M.relay?y.weapon?"\u8599\u5200\u56DE\u62C9":"\u592A\u5200\u62D4\u65AC":tn[M.clip][1]:"",E=M?.id===1?"J \u589C\u6AFB":M?.id===2?"J \u56DE\u5929":M?.id===6?"J \u5C45\u5408":M?.id===0?"Q \u63DB\u6B66\u3000\xB7\u3000\u7A7A\u767D\u9375\u53D6\u6D88":"";Ie("trainMove").textContent=M?ti[M.id][0]+"\u3000"+A:y.charge?"H\u3000\u84C4\u529B":"\u7DF4\u7FD2\u4E2D\u3000\uFF0F\u3000"+Ku[y.weapon],Ie("trainHit").textContent=(y.lastDamage||0)+"\u3000\u50B7\u5BB3",Ie("trainPhase").textContent=M?M.fired?M.id===6?"\u9583\u8EAB\u4E2D":y.lastDamage?"\u547D\u4E2D\u3000\xB7\u3000\u53EF\u53D6\u6D88":"\u6536\u62DB\u3000\xB7\u3000\u53EF\u9583\u8EAB":"\u6E96\u5099\u3000\xB7\u3000"+Math.ceil(ks(0,C-I)*M.duration*60)+" \u5E40":y.charge?I>=1?"\u84C4\u529B\u5B8C\u6210":"\u84C4\u529B\u4E2D":"\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE",Ie("trainFollow").textContent=M?E:y.charge?"\u653E\u958B H \u51FA\u62DB":"X \u91CD\u7F6E\u3000\xB7\u3000T \u96B1\u85CF",m.style.setProperty("--hit",100*C+"%"),m.style.setProperty("--progress",100*I+"%")}let l=Ie("reveal"),c=Ie("duelCue"),h=c.querySelector(".timer"),u=c.querySelector("span"),f=Ie("film"),d=f.querySelector("span"),p=f.querySelector("strong"),x=!1,g=0;function v(y){let b=i.settings.shot;if(b){g!==b.serial&&(f.hidden=!1,f.dataset.kind=b.kind,g=b.serial,d.textContent=b.kind==="victory"?"\u6575\u5C07\u64CA\u7834":b.kind==="bloom"?"\u5967\u7FA9":"\u6975\u610F",p.textContent=b.kind==="victory"?Yt[b.victim][0]:b.kind==="bloom"?"\u5343\u672C\u6AFB":"\u8FD4\u6AFB\u5C45\u5408",Ie("hud").classList.add("onFilm"));let F=Math.min(1,(b.age+.022)/.135),U=b.mix;f.style.setProperty("--matte",String(U*F)),f.style.setProperty("--ink",String(Math.min(1,U*1.46)*F)),Ie("hud").classList.toggle("quiet",U>.27)}else g&&(g=0,f.hidden=!0,Ie("hud").classList.remove("onFilm","quiet"));let M=!!i.settings.portrait&&!y.modal;if(l.hidden===M&&(l.hidden=!M,Ie("hud").classList.toggle("portraitMode",M)),M){Ie("rehearsals").hidden=!(y.practice&&y.trial===0),Ie("lastCut").hidden=Ie("ultimate").hidden=!x,x&&(Ie("ultimate").querySelector("kbd").textContent=e("O"),Ie("ultimate").disabled=y.cooldowns[5]>.03);let F=t()?"\u5DE6\u6416\u687F\u79FB\u52D5\u3000\u3000X \u51FA\u5200\u3000\u3000\u53F3\u6416\u687F\u74B0\u8996":e("WASD \u79FB\u52D5\u3000\u3000J \u8A66\u5200\u3000\u3000\u62D6\u66F3\u74B0\u8996\u3000\u3000G \u56DE\u5230\u8D8A\u80A9");Ie("revealHint").textContent!==F&&(Ie("revealHint").textContent=F)}let C=i.settings.shoulder&&!b&&!y.bench&&!M&&!y.modal&&i.settings.aids?yu(y,i.settings.aimYaw):null;if(!C){c.hidden=!0;return}let{enemy:A,state:E,progress:R}=C,L=i.onscreen(A.x,(A.y||0)+(A.kind===6?2.19:A.kind===7?2.02:A.kind===5?1.87:1.56),A.z);if(c.hidden=L.behind||L.x<20||L.x>innerWidth-20||L.y<26||L.y>innerHeight*.86,c.hidden)return;c.style.left=(100*L.x/innerWidth).toFixed(2)+"%",c.style.top=(100*L.y/innerHeight).toFixed(2)+"%",c.dataset.state!==E&&(c.dataset.state=E),h.style.strokeDasharray=(R*100).toFixed(2)+" 100";let D=E==="evade"?e("\u7A7A\u767D\u9375 \u9583\u8EAB"):E==="threat"?A.action.name:E==="counter"?"\u53CD\u67B6\u3000\u6536\u5200":E==="open"?e("J \u8FFD\u64CA"):"";u.textContent!==D&&(u.textContent=D)}function _(y,b,m,M,I){let C=Um(y)??Du(y,Ps(y)),A=y.boss;Ie("mission").hidden=!C,C&&(Ie("task").textContent=C.title,Ie("side").textContent=C.sub,Ie("order").textContent=i.settings.aids?C.tip||xr(y):"",Ie("capture").hidden=C.progress==null,Ie("capture").firstElementChild.style.width=100*(C.progress||0)+"%"),Ie("advice").textContent=i.settings.aids?N1(y,A):"",Ie("timer").hidden=!!A,Ie("time").textContent=Xl(y.bench?ks(0,23-M):y.t),Ie("wave").textContent=y.course?"\u9023\u651C\u4FEE\u7DF4":C?sc[y.siege.region]:y.practice?"\u5BE6\u6230\u6F14\u7DF4":y.bench?M<3?"\u6E2C\u8A66\u6696\u6A5F":"\u5168\u666F\u81EA\u52D5\u6E2C\u8A66":"\u7B2C "+(1+ma(y.t/30))+" \u9663",Ie("hp").textContent=y.hp+" / "+y.cap,Ie("weapon").textContent=Ku[y.weapon],Ie("life").style.width=ks(0,y.hp/y.cap*100)+"%",Ie("lv").textContent=y.practice?"\u7D2F\u7A4D\u50B7\u5BB3\u3000"+y.damage:y.bench?"\u56FA\u5B9A\u914D\u88DD":"LV. "+y.level,Ie("next").textContent=y.bench?"\u81EA\u52D5\u51FA\u62DB":y.practice?"\u547D\u4E2D "+y.strikes:y.rankAt?"\u5F37\u5316\u6E96\u5099\u4E2D":"\u7D93\u9A57 "+y.xp+" / "+y.threshold,Ie("exp").style.width=(y.practice||y.bench?0:to(100,y.xp/y.threshold*100))+"%",Ie("stats").innerHTML="\u5728\u5834 "+y.enemies.length+" \u4EBA\u3000\uFF0F\u3000"+ma(1e3/m+.5)+" FPS"+(y.bench?"<br>\u8996\u91CE\u5167 "+b+" \u4EBA\u3000\xB7\u3000"+m.toFixed(1)+" ms":""),Ie("kills").innerHTML="<b>"+y.kills+"</b>\u64CA\u7834",Ie("combo").innerHTML=y.combo>1?"<b>"+y.combo+"</b>\u9023\u64CA":"",Ie("banner").textContent=y.message,Ie("banner").style.opacity=to(1,ks(0,y.notice*3)),Ie("hurt").style.opacity=y.hurt*i.settings.flash,Ie("shortcut").textContent=y.bench?"":y.practice?"X \u91CD\u7F6E\u3000 T \u63D0\u793A\u3000 Esc \u66AB\u505C":y.story?"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 Tab \u6230\u8853\u5716":"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 M \u8072\u97F3",Ie("buffs").innerHTML=y.up.map((D,F)=>D?"<div>"+us(F)+(F<4&&y.evolved(F)?Jt[F][3]:Jt[F][1])+"<b>"+D+"</b></div>":"").join("")+y.relics.map(D=>"<small>"+us(D,!0)+ni[D][0]+"</small>").join(""),Ie("charge").textContent=y.charge>0?y.charge>=.81?"\u7834\u52E2\u3000\u30FB\u3000\u653E\u958B H":"\u84C4\u529B\u3000"+ma(100*y.charge/.81)+"%":"",Ie("bossHud").hidden=!A,A&&(Ie("bossName").innerHTML=Yt[A.kind][0]+"<small>"+Math.ceil(A.hp/A.maxHp*100)+"%</small>",Ie("bossHealth").style.width=100*A.hp/A.maxHp+"%",Ie("stance").style.width=ks(0,100*A.poise/A.maxPoise)+"%",Ie("bossAction").textContent=A.broken>0?"\u7834\u52E2\u3000"+A.broken.toFixed(1)+" \u79D2":A.action?.warning?"\u2726\u3000"+A.action.name+"\u3000\u2726":A.exposed>0?"\u7834\u7DBB\u3000\u30FB\u3000\u8FFD\u64CA":A.rage?"\u5F26\u6708\u4E8C\u5F0F":"");for(let D=0;D<s.length;D++){let F=n[D],U=s[D],G=y.cooldowns[F],V=U.lastChild,X=e(ti[F][0]);U.firstElementChild.textContent!==X&&(U.firstElementChild.textContent=X),V.hidden=G<=.1||F===0,V.textContent=G.toFixed(1),V.previousSibling.style.height=to(100,100*G/ti[F][2])+"%",U.classList.toggle("ready",F===5&&G<=.1||F===0&&y.perfect>0),F===0&&(U.querySelector("span").textContent=y.perfect?"\u5C45\u5408":y.weapon?"\u6A6B\u6383":"\u9023\u65AC")}let E=i.settings.shoulder&&i.settings.aids&&!y.bench?mx(y,i.settings.facing):null,R=Ie("rear");R.hidden=!E,E&&(R.dataset.bearing=E.side,R.classList.toggle("urgent",E.imminent),R.textContent=E.side<0?"\u25C0\u3000\u5DE6\u5074\u4F86\u8972":E.side>0?"\u53F3\u5074\u4F86\u8972\u3000\u25B6":"\u25BC\u3000\u80CC\u5F8C\u4F86\u8972\u3000\u25BC"),L2(y,C,i.settings.facing),a(y);let L=i.settings.shoulder&&!t()?"\u3000B \u63DB\u80A9\u3000G \u56DE\u7738":"";Ie("corner").textContent=y.bench?"":e((i.settings.lensName||"\u6230\u8853")+"\u3000C \u8B8A\u66F4"+L+"\u3000V \u5168\u666F\u3000Esc \u66AB\u505C");for(let D of["banner","charge","advice","shortcut",...C?["task","side","order"]:[],...y.practice&&i.settings.aids?["trainMove","trainFollow"]:[]]){let F=Ie(D),U=F.textContent,G=e(U);U!==G&&(F.textContent=G)}t()&&y.practice&&(Ie("shortcut").textContent="Start \u66AB\u505C\u3000\u30FB\u3000B \u8FD4\u56DE"),Ie("tags").hidden=!i.settings.aids,i.settings.aids&&o(y,M),Ie("lastWound").textContent=y.wound&&y.t<y.wound.until?y.wound.name+"\u3000\u2212"+y.wound.amount:""}function w(y){let b=Du(y,Ps(y)),m=Ie("waypoint");if(m.hidden=!i.settings.aids||!b?.pos||!!y.boss||jt(y,b.pos)<5.5||y.notice>.22&&jt(y,b.pos)<14,m.hidden)return;let[M,I]=b.pos,C=ma(jt(y,b.pos)),A=i.onscreen(M,2.7,I),E=Ie("hud").clientWidth,R=Ie("hud").clientHeight,L=A.behind?E*.5:A.x*E/innerWidth,D=A.behind?R*.78:A.y*R/innerHeight,F=L<40?"\u25C0":L>E-40?"\u25B6":D>R*.74?"\u25BC":D<R*.15?"\u25B2":"\u25C6";m.style.left=to(E-68,ks(18,L-24))+"px",m.style.top=to(R*.746,ks(R*.122,D-28))+"px",m.innerHTML=C+" m<i>"+F+"</i>"}function S(y){if(y.type==="damage"||y.type==="impact"&&y.boss&&y.manual){let b=i.onscreen(y.x,y.type==="impact"?3.51:2.83,y.z);if(b.behind||Ie("floats").childElementCount>10)return;let m=document.createElement("div");m.className="damage",m.style.color="#"+y.color.toString(16).padStart(6,"0"),m.textContent=y.amount+(y.n?" \xD7 "+y.n:""),m.style.left=b.x/innerWidth*100+2.7+"%",m.style.top=b.y/innerHeight*100+"%",Ie("floats").append(m),m.addEventListener("animationend",()=>m.remove())}if(y.type==="order"&&i.settings.aids&&Ie("order").animate([{color:"#fff",transform:"translateX(0)"},{color:"#fff0b5",transform:"translateX(6px)",offset:.3},{color:"#8fffd2",transform:"translateX(0)"}],{duration:1600}),y.type==="cutin"&&i.settings.flash){for(let b of Ie("cutin").getAnimations())b.cancel();Ie("cutin").animate([{opacity:0,transform:"translateX(25%)"},{opacity:1,transform:"translateX(0)",offset:.21},{opacity:1,offset:.62},{opacity:0,transform:"translateX(-12%)"}],{duration:540})}}return{combat:_,marker:w,event:S,frame:v}}var je=i=>document.getElementById(i),Hp=[["Stand","\u5F85\u6A5F"],["March","\u884C\u8ECD"],["Stagger","\u53D7\u64CA"],["Airborne","\u64CA\u98DB"],["Broken","\u7834\u52E2"],["Fall","\u5012\u5730"],["Cut","\u76F4\u5288"],["Backhand","\u6383\u64CA"],["Thrust","\u7A81\u523A"],["Loose","\u9EDE\u5C04"],["Volley","\u9F4A\u5C04"],["Guard","\u683C\u64CB"],["Bash","\u76FE\u64CA"],["Twin","\u80CC\u523A"],["Raise","\u865F\u4EE4"],["Charge","\u9435\u5C71\u9760"],["Quake","\u5730\u88C2\u9707"]],O1=[[6,7],[8,7],[9,10],[11,12,8],[13,6],[14,6],[15,16,8,11,14]],k1=i=>i.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function B1(i,e,t,n){let s={index:0,subject:-1,angle:-.29,playing:!0,series:!1,weapon:0,u:0,time:0,t:0,radius:4.92,speed:.45,expression:-1},r=tn,o="",a=0,l={Draw:"draw",Wheel:"dash",Bloom:"blast",Thunder:"storm",Pierce:"dash",Dash:"step",Iaido:"unsheathe",Quake:"crush",Charge:"charge",Bash:"shield",Loose:"loose",Volley:"loose",Thrust:"spear",Raise:"order",Guard:"shield"},c=je("modal");c.className="dojo",c.hidden=!1,c.innerHTML=`<section>
 <div id="stage">
 <div class="stageTitle"><small id="owner"></small><h2 id="tech"></h2><span id="count"></span></div>
 <div class="look">
 <button id="back">\u8FD4\u56DE\u6A19\u984C\u3000Esc</button><br>
 <select id="subject" aria-label="\u9078\u64C7\u89D2\u8272">${k1([[-1,"\u7DCB\u6AFB"],...Yt.map(([y],b)=>[b,y])])}</select><br>
 <select id="expression" aria-label="\u8868\u60C5">${k1([[-1,"\u81EA\u52D5\u8868\u60C5"],[1,"\u51DD\u8996"],[2,"\u6230\u543C"],[3,"\u5FAE\u7B11"],[4,"\u53D7\u50B7"]])}</select><br>
 <button id="pole">\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200</button><br>
 <button id="toSitting" data-action="atelier">\u7ACB\u7E6A\u5C0D\u7167</button><br><button id="training">\u5BE6\u6230\u7DF4\u7FD2</button><div class="exhibit"><button id="portrait">\u4EBA\u50CF</button><button id="fullShot">\u5168\u8EAB</button><br><button id="photo">\u64F7\u53D6\u756B\u9762\u3000P</button><br><button id="clean">\u96B1\u85CF\u4ECB\u9762\u3000Z</button></div><p id="bio"></p></div>
 <div class="rail"></div>
 <div class="deck"><div><button id="prev" aria-label="\u4E0A\u4E00\u62DB">\u2039</button><button id="playback">\u66AB\u505C</button><button id="next" aria-label="\u4E0B\u4E00\u62DB">\u203A</button><button id="series">\u4E94\u9023\u65AC</button><button id="slow">0.45 \xD7</button><span id="progress"></span></div>
 <div class="scrub"><i id="contact"></i><input aria-label="\u52D5\u756B\u9032\u5EA6" type="range" min="0" max="1000" id="frame"></div>
 <small>\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000\u7A7A\u767D\u9375\u66AB\u505C\u3000\xB7\u3000\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE</small></div></div></section>`,je("back").onclick=e,je("training").onclick=t;let h=document.querySelector(".rail");function u(y){s.series=!1,s.index=(y+r.length)%r.length,s.time=0,o="",a=0,i.clearTrail(),s.radius=s.index<2?4.99:s.subject===6?8:s.index===10||s.index===7||s.index===13||s.index===11?7.45:6.64,je("series").classList.remove("primary"),h.children[s.index].scrollIntoView({block:"nearest"})}function f(){s.subject=+je("subject").value,s.weapon=0,je("pole").textContent="\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200";let y=s.subject,b=y===-1||y===7;r=b?tn:[...Hp.slice(0,2),...O1[y].map(m=>Hp[m]),...Hp.slice(2,6)].map(([m,M],I)=>[m,M,I===0?1.4:1,I>=2&&I<O1[y].length+2?.5:0]),je("series").hidden=!b,je("pole").hidden=y!==-1,je("toSitting").hidden=y!==-1,je("expression").hidden=!b,je("owner").textContent=(y===-1?"\u7DCB\u6AFB":Yt[y][0])+"\u3000\uFF0F\u3000\u6F14\u6B66\u5834",je("bio").textContent=b&&y<0?"":Yt[y][5],h.innerHTML=r.map((m,M)=>'<button data-id="'+M+'">'+m[1]+"</button>").join(""),Array.from(h.children).forEach((m,M)=>m.onclick=()=>u(M)),u(0),y===6&&(s.radius=6.73)}je("subject").onchange=f,je("pole").onclick=()=>{s.weapon=1-s.weapon,n.play("sheathe",.62,s.weapon?.84:1.13),s.radius=s.weapon?7.24:5.7,i.clearTrail(),je("pole").textContent=s.weapon?"\u8599\u5200\u3000\xB7\u3000\u5207\u63DB":"\u592A\u5200\u3000\xB7\u3000\u5207\u63DB"},je("expression").onchange=()=>{s.expression=+je("expression").value},je("playback").onclick=()=>{s.playing=!s.playing,je("playback").textContent=s.playing?"\u66AB\u505C":"\u64AD\u653E"},je("prev").onclick=()=>u(s.index-1),je("next").onclick=()=>u(s.index+1),je("series").onclick=()=>{if(s.series){u(s.index);return}u(2),s.series=!0,s.radius=7.74,je("series").classList.add("primary"),s.playing||je("playback").click()},je("slow").onclick=()=>{s.speed=s.speed===.45?1:s.speed===1?.25:.45,je("slow").textContent=s.speed+" \xD7"},je("frame").oninput=y=>{s.playing&&je("playback").click(),s.time=y.target.value/1e3,i.clearTrail()};let d=je("stage"),p=!1,x=null;function g(){d.classList.remove("clean")}je("clean").onclick=()=>{d.classList.toggle("clean"),document.activeElement?.blur()},d.ondblclick=y=>{y.target===d&&g()},je("portrait").onclick=()=>{u(0),s.radius=s.subject===6?2.92:s.subject===7||s.subject>=0&&s.subject<=5?1.78:1.54,s.angle=-.24,i.clearTrail()},je("fullShot").onclick=()=>{s.radius=s.subject===6?8.76:s.subject===1||s.subject===3?6.4:s.weapon?7.85:5.5,s.angle=-.29,i.clearTrail()},je("photo").onclick=()=>{p=!0};function v(){p=!1;let y=["Hizakura","Swordsman","Yari","Archer","Bulwark","Shinobi","Herald","Gengaku","Ayano"][s.subject+1],b=i.canvas.toDataURL("image/png"),m="Kasumi-"+y+"-"+String(s.index+1).padStart(2,"0")+".png",M=document.createElement("div");M.className="photoPanel",M.setAttribute("role","dialog"),M.setAttribute("aria-modal","true");let I=s.subject===-1?"\u7DCB\u6AFB":Yt[s.subject][0];M.innerHTML='<div><img id="shotPreview" alt="\u6F14\u6B66\u5834\u64F7\u53D6\u756B\u9762"><footer><span>'+I+"\u3000\uFF0F\u3000"+r[s.index][1]+"</span><small>"+i.canvas.width+" \xD7 "+i.canvas.height+'</small><a id="saveShot">\u5132\u5B58 PNG</a><button id="closeShot">\u8FD4\u56DE\u3000Esc</button></footer></div>',d.parentElement.appendChild(M),x=M,d.inert=!0,je("saveShot").href=je("shotPreview").src=b,je("saveShot").download=m,je("closeShot").onclick=_,je("closeShot").focus(),n.play("seal",.71,1.33)}function _(){x?.remove(),x=null,d.inert=!1}let w=null;d.onpointerdown=y=>{y.target===d&&(w=y.clientX,d.setPointerCapture(y.pointerId))},d.onpointermove=y=>{w!==null&&(s.angle+=(y.clientX-w)*.012,w=y.clientX)},d.onlostpointercapture=()=>{w=null},d.onwheel=y=>{y.target.closest(".rail")||(y.preventDefault(),s.radius=Math.min(11,Math.max(1.18,s.radius+y.deltaY*.006)))},f();function S(y){if(x)return;let b=s.series?1.89:r[s.index][2];s.playing&&(s.time=(s.time+y*s.speed/b)%1,s.t+=y*s.speed);let m=0,M=s.index;if(s.series)for(M=2;M<6&&s.time*b>=m+r[M][2];)m+=r[M][2],M++;M!==s.index&&(i.clearTrail(),s.index=M);let[I,C,A,E]=r[M];s.u=Math.min(1,(s.time*b-m)/A),s.clip=I;let R=s.subject+"-"+I,L=o===R&&s.u>=a?a:0,D=Math.max(.04,E-.102*s.speed/A);if(s.playing&&(I==="Loose"||I==="Volley")&&L<.019&&s.u>=.019&&n.play("drawBow",.47,.92),s.playing&&E&&L<D&&s.u>=D){let F=(s.weapon?.83:1.06)*(.77+.23*s.speed);n.play(l[I]||(s.weapon?"heavyAir":"cutAir"),.59,F)}o=R,a=s.u,je("tech").textContent=C,je("count").textContent=s.series?"\u9023\u65AC\u3000"+(M-1)+" / 5":String(M+1).padStart(2,"0")+" \uFF0F "+r.length,je("contact").hidden=!E,je("contact").style.left=100*(m+A*E)/b+"%",Array.from(h.children).forEach((F,U)=>F.classList.toggle("primary",M===U)),je("frame").value=Math.round(s.time*1e3),je("progress").textContent=(s.time*b).toFixed(2)+" / "+b.toFixed(2)+" s",i.exhibition(s,s.t),p&&v()}return{frame:S,key(y){if(x){(y==="Escape"||y==="KeyP")&&_();return}y==="Escape"&&(d.classList.contains("clean")?g():e()),y==="KeyZ"&&je("clean").click(),y==="KeyP"&&(p=!0),y==="Space"&&je("playback").click(),y==="ArrowRight"&&u(s.index+1),y==="ArrowLeft"&&u(s.index-1)}}}var Bs=i=>document.getElementById(i),In=Bs("modal"),pn=new hc({getItem:i=>localStorage.getItem(i),setItem:(i,e)=>localStorage.setItem(i,e)}),Ge=pn.data,Tt=Ge.settings,dn=I1(Tt),zs=vm(()=>navigator.getGamepads?.()),zi="",X1=Sa(Ge.keys),q1=Sa(Ge.keys,!0),Kp=i=>(zs.active?q1:X1)(i),Xp=!1,Vp=new WeakMap;function Zp(){if(Xp=zs.active,Pe==="atelier"&&fr?.hints?.(Xp),["keys","padGuide","settings","dojo","atelier","home","backup"].includes(Pe))return;let i=document.createTreeWalker(In,NodeFilter.SHOW_TEXT);for(let e=i.nextNode();e;e=i.nextNode()){Vp.has(e)||Vp.set(e,e.nodeValue);let t=Vp.get(e),n=Kp(t);zs.active&&(n=n.replace("\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247","\u5341\u5B57\u9375\u9078\u64C7\u3000\u30FB\u3000A \u78BA\u8A8D").replace("1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316","\u5341\u5B57\u9375\u8207 A \u9078\u64C7\u5F37\u5316").replace("RT \u5341\u5B57\u4E0A \u5341\u5B57\u53F3 \u65BD\u6280","RT \u8207\u5341\u5B57\u9375\u65BD\u6280").replace("\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E","\u53F3\u6416\u687F\u8F49\u5411\u8207\u8ABF\u6574\u93E1\u982D").replace("\u3000\xB7\u3000B \u63DB\u80A9","").replace("G \u56DE\u7738\u3000\xB7\u3000\u505C\u6B65\u62D6\u66F3\u74B0\u8996","\u505C\u6B65\u7528\u53F3\u6416\u687F\u74B0\u8996").replace("\u21B5","A")),e.nodeValue!==n&&(e.nodeValue=n)}}function va(i=""){Xt("keys",gm(Ge.keys,zi,i))}function Jp(){X1=Sa(Ge.keys),q1=Sa(Ge.keys,!0),pn.save()}function Y1(){zs.active&&(zs.setActive(!1),Zp())}var qp='<svg class="mon"><use href="#mon"/></svg>',Ye=(i,e,t=!1,n=!1)=>'<button data-action="'+i+'" class="'+(t?"primary":"")+'" '+(n?"disabled":"")+">"+e+"</button>",ql=(i,e,t,n=!1)=>Ye(i,"<span>"+e+"</span><small>"+t+"</small>",n),jp=i=>'<div class="kicker">'+qp+" "+i+"</div>",z1=(i,e,t)=>e.map((n,s)=>'<button data-action="'+i+s+'" class="'+(s===t?"active":"")+'">'+n+"</button>").join(""),Qn=new Set,ie,ur,Bt,Pe="loading",fr,ya=0,Yp=0,Yl=0,Kl=16.667,ku=0,Hu=[],Zl=0,Jl=300,G1="",Fu,K1=0,Bu="home",zu=1,de=Gd(),ei=hm(),dr=!1,Vu=!1,Z1=Rx(Ax);function N2(){return Tt.overShoulder?"shoulder":Tt.nearCamera?"close":"tactical"}function D2(){let i=de.wide?"shoulder":de.shoulder?"tactical":de.close?"shoulder":"close";de.wide=!1,de.portrait=!1,de.reveal=0,de.cutBack=!1,Tt.overShoulder=de.shoulder=i==="shoulder",Tt.nearCamera=de.close=i==="close",de.target=de.zoom=1,de.pitch=0,pn.save(),ie.note(de.shoulder?"\u8D8A\u80A9\u8996\u89D2":de.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.92)}var cr=null,U2=ti.map(([i])=>i==="Space"?i:"Key"+i);function J1(i){return i.siege?.region===3?i.boss?"bridgeDuel":"bridge":i.boss?"duel":"battle"}function Gu(i){G1!==i&&(dn.scene(i),G1=i)}function Xt(i,e="",t=""){let n=Pe;Pe=i,!["upgrade","spoils"].includes(i)&&!(i==="play"&&["upgrade","spoils"].includes(n))&&Qn.clear(),Bs("hud").hidden=!["play","pause","upgrade","spoils","loss","duel"].includes(Pe),In.hidden=i==="play",In.className=i+" "+t,In.innerHTML=e?"<section>"+e+"</section>":"",In.scrollTop=0,Zp(),ie&&(ie.buffer=null,ie.charge=0),i==="play"||i==="duel"?Gu(ie.bench?"test":ie.practice?"dojo":J1(ie)):["pause","settings","upgrade","spoils","chart"].includes(i)?Gu("pause"):Gu(i==="atelier"?"dojo":i)}function _a(){Bt.reset(),ie=null,fr=null;let i=Ge.checkpoint;Xt("home",`<div class="title">
 <div class="kicker">${qp} SAKURA</div>
 <h1>\u6AFB\u5203<span>\u591C\u8972</span></h1><div class="subtitle">\u5343\u8ECD\u591C\u884C</div></div>
 <nav class="mainMenu">
 ${i?ql("continue","\u7E7C\u7E8C\u6230\u5F79",Ge.checkpoint.checkpointName,!0):""}
 ${ql("campaign","\u971E\u57CE\u591C\u8972","\u6230\u5F79\u3000"+(i?"":"\u21B5"),!i)}
 ${ql("skirmish","\u6AFB\u9053\u596A\u65D7","\u77ED\u95DC")}
 ${ql("start","\u7121\u76E1\u4E4B\u9663","\u4E09\u767E\u4EBA")}
 ${ql("dojo","\u6F14\u6B66\u5834","\u62DB\u5F0F\u9451\u8CDE")}
 </nav><nav class="utility">${Ye("codex","\u5BF6\u7269\u5716\u9451")}${Ye("practice","\u5BE6\u6230\u7DF4\u7FD2")}${Ye("settings","\u8A2D\u5B9A")}${Ye("test","300 \u4EBA\u6548\u80FD\u6E2C\u8A66")}</nav>
 <button class="homePortrait" data-action="atelier">${qp}\u7ACB\u7E6A\u5C0D\u7167 <i>\u203A</i></button>
 <div class="footer"><span>${pn.available?"\u6700\u9AD8\u64CA\u7834\u3000"+Ge.best+"\u3000\u3000\u6230\u5F79\u901A\u95DC\u3000"+Ge.wins:"\u700F\u89BD\u5668\u672A\u958B\u653E\u672C\u6A5F\u5132\u5B58\uFF0C\u672C\u6B21\u9032\u5EA6\u50C5\u4FDD\u7559\u5230\u95DC\u9589\u3002"}</span><b>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u8D8A\u80A9\u8996\u89D2</b></div>`)}function Ou(i){zu=i;let e=i===0;Xt("brief",`<div class="copy">
 ${jp(e?"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u524D\u54E8\u6230":"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0")}
 <h2>${yr[i]}</h2>
 <div class="meta">${e?"\u7A81\u7834\u69CD\u9663\u3000\u25C6\u3000\u596A\u65D7\u3000\u25C6\u3000\u5B88\u4F4F\u53CD\u653B":"\u653B\u71DF\u3000\u25C6\u3000\u5206\u8DEF\u3000\u25C6\u3000\u8D64\u6A4B\u3000\u25C6\u3000\u5929\u5B88\u6C7A\u6230"}</div>
 <p>${e?"\u7A81\u7834\u5169\u6392\u69CD\u5175\uFF0C\u9032\u5165\u91D1\u8272\u6230\u5708\u5347\u8D77\u8ECD\u65D7\u3002<br>\u5148\u53D6\u6771\u5074\u9AD8\u53F0\uFF0C\u5B88\u65D7\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":"\u7A7F\u904E\u6AFB\u9053\uFF0C\u5C07\u8ECD\u65D7\u63D2\u4E0A\u6575\u71DF\u3002<br>\u6771\u8DEF\u53EF\u622A\u65B7\u7BAD\u96E8\uFF0C\u897F\u8DEF\u80FD\u6551\u51FA\u88DC\u7D66\u5175\u3002\u653B\u4E0B\u8D64\u6A4B\uFF0C\u76F4\u53D6\u5929\u5B88\u3002"}</p>
 <fieldset><legend>\u96E3\u5EA6</legend>${z1("difficulty",Ta,Ge.difficulty)}</fieldset>
 <fieldset><legend>\u51FA\u9663\u5200\u8B5C</legend>${z1("manual",Zu.map((t,n)=>n===2&&!Ge.wins?"\u6727\u6708\u3000\u672A\u89E3\u9396":t[0]),Ge.manual)}</fieldset>
 <div class="guide">${Zu[Ge.manual][1]} ${Ge.forge?"\u9AD4\u529B +"+Ge.forge*5+"\u3002":""}</div>
 <p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000\u7A7A\u767D\u9375\u9583\u8EAB<br>K \u6311\u7A7A\u3000\xB7\u3000L \u7A81\u9032\u3000\xB7\u3000U I O \u65BD\u6280\u3000\xB7\u3000Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u62DB\u5F0F\u8868</p>
 ${!e&&Ge.checkpoint?"<small>\u62B5\u9054\u65B0\u64DA\u9EDE\u5F8C\uFF0C\u5C07\u66F4\u65B0\u4E0A\u6B21\u6230\u5F79\u7684\u9032\u5EA6\u3002</small>":""}
 <div class="commands">${Ye("march","\u51FA\u9663\u3000\u21B5",!0)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>
 </div><div class="storynote">${e?"\u57CE\u5916\u6AFB\u9053":"\u6708\u4E0B\u971E\u57CE"}<small>\u7DCB\u6AFB\u3000\u30FB\u3000\u592A\u5200\u8207\u8599\u5200</small></div>`)}function H1(){Xt("codex",`<div>${jp("\u7DCB\u6AFB\u3000\uFF0F\u3000\u5BF6\u7269\u5716\u9451")}<h2>\u6230\u5229\u54C1</h2>
 <div class="meta">\u5DF2\u6536\u85CF\u3000${Ge.found.length} \uFF0F 6\u3000\u3000\u3000\u935B\u7389\u3000${Ge.ore}\u3000\u3000\u3000\u935B\u934A\u3000${Ge.forge} \uFF0F 6</div></div>
 <div class="panelGrid">${ni.map(([i,e,t],n)=>"<div>"+us(n,!0)+"<h3>"+i+"</h3><strong>"+e+"\u3000\uFF0F\u3000"+(Ge.found.includes(n)?"\u5DF2\u6536\u85CF":"\u5C1A\u672A\u53D6\u5F97")+"</strong><p>"+t+"</p></div>").join("")}</div>
 <small>\u5BF6\u7269\u6548\u679C\u9650\u7576\u5C40\u3002\u6BCF 3 \u935B\u7389\u53EF\u63D0\u5347\u4E0B\u6B21\u6230\u5F79\u521D\u59CB\u9AD4\u529B 5 \u9EDE\u3002\u596A\u65D7\u53EF\u5F97 1 \u7389\uFF0C\u6230\u5F79\u53EF\u5F97 3 \u7389\u53CA\u5BF6\u7269\u52A0\u6210\u3002</small>
 <p>${["\u4E5D\u5206\u9418\u5167\u7834\u57CE","\u4E09\u6B21\u5B8C\u7F8E\u9583\u907F","\u7184\u6EC5\u5169\u5EA7\u70FD\u706B"].map((i,e)=>(Ge.medals.includes(e)?"\u2726 ":"\u25C7 ")+i).join("\u3000\u3000 ")}</p>
 <div>${Ye("forge","\u935B\u934A\u9AD4\u529B\u3000\u22123 \u7389",!0,Ge.ore<3||Ge.forge>=6)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>`)}function j1(){Xt("practice",'<small>\u7DCB\u6AFB\u3000\uFF0F\u3000\u6F14\u6B66\u5834</small><h2>\u5BE6\u6230\u7DF4\u7FD2</h2><p>\u9AD4\u529B\u6700\u4F4E\u4FDD\u7559 1 \u9EDE\u3002\u9078\u64C7\u5C0D\u624B\uFF0C\u96A8\u6642\u6309 Esc \u91CD\u65B0\u6311\u6230\u3002</p><div class="trials">'+[5,0,1,2,3,4].map(i=>Ye("trial"+i,"<span>"+_r[i][0]+(i===5&&Ge.course?Ge.course===2?"\u3000\u2726 \u6975\u610F":"\u3000\u2713 \u5B8C\u6210":"")+"</span><small>"+_r[i][1]+"</small>",i===5)).join("")+"</div><br>"+Ye("dojo","\u62DB\u5F0F\u9451\u8CDE")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function $1(){ie=null,Bt.reset(),Xt("atelier"),fr=M1(Bt,In,dn,_a,Q1),fr.hints(zs.active)}function Q1(){ie=null,Bt.reset(),Xt("dojo"),fr=B1(Bt,_a,j1,dn)}var Gi=null,no=null;function jl(i=""){Xt("backup","<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u9032\u5EA6</small><h2>\u672C\u6A5F\u5B58\u6A94</h2>"+ef(Ge)+"<p>\u9019\u4EFD\u5099\u4EFD\u5305\u542B\u6230\u5F79\u64DA\u9EDE\u3001\u6536\u85CF\u3001\u935B\u934A\u8207\u64CD\u4F5C\u8A2D\u5B9A\u3002<br>\u79FB\u52D5\u904A\u6232\u6A94\u3001\u6E05\u9664\u700F\u89BD\u5668\u8CC7\u6599\u6216\u66F4\u63DB\u96FB\u8166\u524D\uFF0C\u8ACB\u5148\u532F\u51FA\u3002</p>"+(i?'<p class="controlHint">'+i+"</p>":"")+(Gi?'<div class="pending"><small>\u6E96\u5099\u532F\u5165</small>'+ef(Gi)+"<p>\u5957\u7528\u6642\u6703\u53D6\u4EE3\u9019\u500B\u700F\u89BD\u5668\u88E1\u7684\u904A\u6232\u9032\u5EA6\u8207\u8A2D\u5B9A\u3002</p>"+Ye("cancelRestore","\u53D6\u6D88",!0)+Ye("applyRestore","\u5957\u7528\u5099\u4EFD")+"</div>":Ye("exportSave","\u532F\u51FA\u5099\u4EFD",!0)+Ye("chooseSave","\u532F\u5165\u5099\u4EFD")+(no?Ye("undoRestore","\u5FA9\u539F\u4E0A\u6B21\u532F\u5165"):"")+Ye("settingsBack","\u8FD4\u56DE\u8A2D\u5B9A")+'<input hidden id="saveFile" type="file" accept=".json,application/json">'));let e=Bs("saveFile");e&&(e.onchange=async()=>{let t=e.files?.[0];if(t)try{let n=t.size<=Qu?Im(await t.text()):null;if(!e.isConnected||Pe!=="backup")return;Gi=n,jl(Gi?"":"\u7121\u6CD5\u8FA8\u8B58\u9019\u4EFD\u5099\u4EFD\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}catch{e.isConnected&&jl("\u8B80\u53D6\u5931\u6557\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}})}function V1(i){Pm(pn,i),Gi=null,Jp(),dn.update(),Object.assign(Bt.settings,Tt),Bt.resize(),jl(pn.available?"\u5DF2\u8F09\u5165\u9032\u5EA6\u3002\u8FD4\u56DE\u6A19\u984C\u5373\u53EF\u7E7C\u7E8C\u3002":"\u700F\u89BD\u5668\u672A\u80FD\u5132\u5B58\u9032\u5EA6\uFF0C\u9019\u6B21\u532F\u5165\u53EA\u5728\u672C\u6B21\u958B\u555F\u671F\u9593\u6709\u6548\u3002")}function Wp(){let i=(e,t)=>'<label class="setting">'+t+'<input data-pref="'+e+'" type="range" min="0" max="1" step=".01" value="'+Tt[e]+'"></label>';Xt("settings",'<small>\u6AFB\u5203\u3000\uFF0F\u3000\u7CFB\u7D71</small><h2>\u904A\u6232\u8A2D\u5B9A</h2><div class="config"><div><h3>\u8072\u97F3</h3>'+i("fx","\u62DB\u5F0F\u8207\u63D0\u793A")+i("music","\u80CC\u666F\u97F3\u6A02")+i("ambient","\u74B0\u5883\u8072")+Ye("mute",Tt.muted?"\u958B\u555F\u8072\u97F3":"\u5168\u90E8\u975C\u97F3")+"</div><div><h3>\u756B\u9762</h3>"+i("shake","\u93E1\u982D\u9707\u52D5")+i("flash","\u53D7\u50B7\u9583\u5149")+'<label class="setting">\u8D8A\u80A9\u6230\u9B25\u7279\u5BEB<select data-pref="cinema"><option value="1" '+(Tt.cinema?"selected":"")+'>\u958B\u555F</option><option value="0" '+(Tt.cinema?"":"selected")+'>\u95DC\u9589</option></select></label><label class="setting">\u7E6A\u88FD\u89E3\u6790\u5EA6<select data-pref="quality">'+[[1,"\u6A19\u6E96"],[.8,"\u5E73\u8861"],[.6,"\u6D41\u66A2"]].map(([e,t])=>'<option value="'+e+'" '+(Tt.quality===e?"selected":"")+">"+t+"</option>").join("")+"</select></label><small>\u6A19\u6E96\u6A21\u5F0F\u6700\u9AD8\u7E6A\u88FD\u5BEC\u5EA6 1920 \u50CF\u7D20\u3002</small></div></div>"+Ye("keys","\u9375\u76E4\u914D\u7F6E")+Ye("padGuide","\u624B\u628A\u8AAA\u660E")+(Bu==="home"?Ye("backup","\u672C\u6A5F\u5B58\u6A94"):"")+Ye("return","\u5B8C\u6210",!0))}In.oninput=i=>{let e=i.target.dataset.pref;e&&(Tt[e]=Number(i.target.value),Object.assign(Bt.settings,Tt),e==="quality"&&Bt.resize(),dn.update(),pn.save())};function F2(i){if(i.type==="win"&&ei.trigger(i,ie,de,Tt.cinema),!((i.type==="cutin"||i.type==="perfectDraw"||i.type==="commanderDown")&&(ei.trigger(i,ie,de,Tt.cinema)||i.type!=="cutin"||de.shoulder&&!de.wide))){if(i.type==="sound"){let e=de.wide?0:de.yaw,t=(i.offset||0)*Math.cos(e)-(i.depth||0)*Math.sin(e);dn.play(i.name,i.volume,i.rate,t,i.distance);return}i.type==="acquire"&&(Ge.found.includes(i.k)||Ge.found.push(i.k),ie.siege||pn.save()),Bt.event(i),ur.event(i)}}function ev(i){if(dn.init(),Bt.reset(),ei.clear(),de.shot=null,de.afterTime=0,Object.assign(de,Gd(i.introduction||i.sparring||i.finalCut?"shoulder":N2(),i.kind===3)),de.side=Tt.leftShoulder?-1:1,cr=null,ie=new Mu(i,F2),Vu=!!(i.finalCut&&ie.practice&&ie.trial===3),Vu){ie.z=.37;let e=ie.boss;e.hp=1,e.broken=4,e.poise=0,ie.note("\u7384\u5CB3\u5DF2\u7834\u52E2\u3000\u30FB\u3000\u6309 J \u65AC\u5C07",3)}ie.story&&!i.load&&Ge.forge&&(ie.extraLife+=Ge.forge*5,ie.hp=ie.cap),ie.kind===1&&!i.load&&ie.note(vr[ie.siege.challenge][0]+"\u3000\u30FB\u3000\u57CE\u5916\u6AFB\u9053",2.42),Hu=[],Jl=300,ku=0,Yl=0,Kl=16.667,Z1.reset(),Yp=0,ya=0,Bs("floats").replaceChildren(),ie.modal==="duel"?tv():Xt("play"),ie.bench||dn.play("draw",.72,.97),Bt.settings.facing=0,de.shoulder&&!de.wide&&!ie.bench&&(ie.cameraYaw=de.yaw),i.introduction&&Hd(de,ie,!0),i.sparring&&(ie.toggleLock(),ie.note(dr?Kp("\u91D1\u5708\u4EAE\u8D77\u6309\u7A7A\u767D\u9375\u3000\u30FB\u3000\u518D\u6309 J \u5C45\u5408"):"\u69CD\u9663\u3000\u30FB\u3000\u91D1\u5708\u4EAE\u8D77\u6642\u9583\u8EAB",2.3)),Zl=Bt.draw(ie,0,de),ur.frame(ie),ur.combat(ie,Zl,Kl,0),ur.marker(ie)}function Bi(i,e={}){ev({kind:i,difficulty:i===2?1:Ge.difficulty,manual:i===1||i===0?Ge.manual:0,...e})}function xa(){ie&&(ie.modal="",Xt("play"),ya=0)}function tv(){let i=ie.boss,e=i.kind===7,t=Yt[i.kind][0].split("\u30FB");Xt("duel",'<div class="enemyArt"></div><div class="dialog"><div class="kicker">'+t[0]+"</div><h2>"+t[1]+"</h2><small>"+(e?"\u5929\u5B88\u524D\u3000\uFF0F\u3000\u6C7A\u6230":"\u8D64\u6A4B\u3000\uFF0F\u3000\u5B88\u95DC\u5927\u5C07")+"</small><p>"+Yt[i.kind][5]+"</p>"+Ye("resume","\u8FCE\u6230\u3000\u21B5",!0)+"</div>",e?"moon":"")}function $l(){if(Pe!=="play"||ie.modal&&ei.settling)return;let i=Ps(ie);Xt("pause","<small>"+yr[ie.kind]+"\u3000\uFF0F\u3000"+Ta[ie.difficulty]+"</small><h2>\u66AB\u505C</h2>"+(i?"<em>"+i.title+"\u3000\xB7\u3000"+i.sub+"</em>":"")+'<div class="panelGrid"><div><h3>\u5200\u6CD5</h3><p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u4E94\u9023\u65AC<br>K \u2192 J \u98DB\u71D5\u63A5\u589C\u6AFB\u3000\xB7\u3000L \u2192 J \u7A7F\u96F2\u63A5\u56DE\u5929<br>\u7A7A\u767D\u9375 \u2192 J \u9583\u907F\u63A5\u5C45\u5408\u3000\xB7\u3000\u6309\u4F4F H \u84C4\u529B\u7834\u52E2<br>U \u82B1\u5D50\u3000\xB7\u3000I \u843D\u96F7\u3000\xB7\u3000O \u5343\u672C\u6AFB</p><strong>\u5373\u5C07\u53D7\u64CA\u6642\u9583\u8EAB\uFF0C\u53EF\u89F8\u767C\u5B8C\u7F8E\u9583\u907F\u3002</strong></div><div><h3>\u6230\u8853</h3><p>Q \u63DB\u6B66\u3000\xB7\u3000\u653B\u64CA\u547D\u4E2D\u5F8C\u5207\u63DB\u53EF\u76F4\u63A5\u63A5\u62DB<br>F \u9396\u5B9A\u6216\u89E3\u9664\u3000\xB7\u3000R \u5207\u63DB\u76EE\u6A19\u3000\xB7\u3000\u9B06\u958B\u65B9\u5411\u9375\u81EA\u52D5\u7784\u6E96<br>C \u8D8A\u80A9\uFF0F\u6230\u8853\uFF0F\u8FD1\u666F\u3000\xB7\u3000V \u5168\u666F\u3000\xB7\u3000B \u63DB\u80A9<br>G \u56DE\u7738\u3000\xB7\u3000\u505C\u6B65\u62D6\u66F3\u74B0\u8996\u3000\xB7\u3000\u91D1\u5708\u4EAE\u8D77\u6642\u9583\u8EAB<br>M \u975C\u97F3\u3000\xB7\u3000T \u6230\u9B25\u63D0\u793A<br>\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000N \u671D\u5317<br>1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316</p><strong>'+(ie.kind===1?vr[ie.siege.challenge].join("\u3000\xB7\u3000")+"<br>"+xr(ie,!0):ie.practice?_r[ie.trial][1]:ie.kind===2?"\u6BCF 30 \u79D2\u6575\u8ECD\u589E\u5F37\uFF0C\u6230\u6557\u5F8C\u91CD\u7F6E\u914D\u88DD\u3002":"\u9760\u8FD1\u8ECD\u65D7\uFF0C\u6E05\u9664\u5708\u5167\u7684\u5B88\u8ECD\u5373\u53EF\u5347\u65D7\u3002")+"</strong></div></div>"+(ie.kind===1?"<small>\u6700\u8FD1\u64DA\u9EDE\u3000"+(Ge.checkpoint?.checkpointName??"\u5C1A\u672A\u62B5\u9054")+"\u3000\uFF0F\u3000"+(pn.available?"\u64DA\u9EDE\u81EA\u52D5\u5132\u5B58":"\u672C\u6B21\u9032\u5EA6\u50C5\u5B58\u65BC\u8A18\u61B6\u9AD4")+"</small><br>":"")+Ye("resume","\u7E7C\u7E8C\u6230\u9B25",!0)+(ie.story?Ye("chart","\u6230\u8853\u5716\u3000Tab"):"")+(ie.practice?Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("retry","\u91CD\u8A66"):"")+Ye("settings","\u8A2D\u5B9A")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function O2(){let i=ie,e=i.modal==="spoils";K1=performance.now()+155;let t=i.offer.map((n,s)=>{let[,r,o]=Jt[n],a=i.up[n],[l,c,h]=ni[n]||[],u=e?Ge.found.includes(n)?"\u5DF2\u6536\u85CF\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":"\u65B0\u5716\u9451\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":km(i,n);return'<button class="card '+(e?"relic":"")+'" data-action="card'+s+'"><small>0'+(s+1)+"\u3000"+(e?c:a?"Lv. "+a+" \u2192 "+(a+1):"\u65B0\u80FD\u529B")+"</small>"+us(n,e)+"<strong>"+(e?l:r)+"</strong><em>"+u+"</em><p>"+(e?h:o)+"</p><footer>"+(e?Om(i,n):Bm(i,n))+"</footer></button>"}).join("");Xt(i.modal,"<small>\u7DCB\u6AFB\u3000\uFF0F\u3000LV. "+i.level+"</small><h2>"+(e?i.caption:"\u9078\u64C7\u5F37\u5316")+"</h2><small>"+(e?"\u53D6\u5F97\u4E00\u4EF6\u3000\u30FB\u3000\u767B\u9304\u5BF6\u7269\u5716\u9451":"\u672C\u5C40\u751F\u6548\u3000\u30FB\u3000\u53EF\u91CD\u8907\u758A\u52A0")+'</small><div class="cards">'+t+"</div><small>\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247</small>")}function nv(i){pn.checkpoint(i),dn.play("seal",.49,.93)}function iv(i){performance.now()<K1||(ie.pick(i),ie.checkpointDue&&nv(ie),Xt("play"),ya=0)}var ga=0;function ba(){let i=ie;if(pn.result(i),i.kind===1&&i.modal==="win"&&Pe!=="finale"&&Pe!=="debrief"&&Tt.flash>.05){ga=0,Bt.reset(),In.style.setProperty("--shade",0),Xt("finale",'<div class="seal"><small>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0</small><h2>\u971E\u57CE\u9677\u843D</h2><p>\u7372\u5F97\u3000\u6727\u6708\u5200\u8B5C</p></div>'+Ye("skip","\u7565\u904E\u3000\u21B5"));let t=In.querySelector(".seal");Ge.wins>1&&(t.querySelector("p").textContent="\u6230\u529F\u3000\u30FB\u3000\u64CA\u7834 "+i.kills+" \u4EBA"),t.style.opacity=0,Bt.finale(ie,0,0);return}let e='<div class="resultGrid">'+[["\u6230\u9B25\u6642\u9593",Xl(i.t)],["\u64CA\u7834",i.kills],["\u6700\u9AD8\u9023\u64CA",i.best],["\u5B8C\u7F8E\u9583\u907F",i.perfectCount]].map(([t,n])=>"<div><small>"+t+"</small><b>"+n+"</b></div>").join("")+"</div>";if(i.modal==="loss"){let t=i.kind===1&&i.checkpointName&&Ge.checkpoint;Xt("loss","<small>\u7DCB\u6AFB\u3000\uFF0F\u3000"+yr[i.kind]+"</small><h2>\u6230\u81F3\u6700\u5F8C\u4E00\u523B</h2><p>\u751F\u5B58 "+Xl(i.t)+"\u3000\xB7\u3000\u64CA\u7834 "+i.kills+" \u4EBA\u3000\xB7\u3000\u6700\u9AD8 "+i.best+" \u9023\u64CA</p>"+(i.wound?"<p>\u6700\u5F8C\u4E00\u64CA\u3000"+i.wound.name+"\u3000\u2212"+i.wound.amount+"</p>":"")+(t?Ye("continue","\u5F9E\u300C"+Ge.checkpoint.checkpointName+"\u300D\u91CD\u8A66",!0):"")+Ye("retry","\u518D\u6B21\u51FA\u9663",!t)+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}else if(i.practice)Xt("practice","<h2>"+(i.course?i.course.expert?"\u6975\u610F\u7686\u50B3":"\u516D\u8AB2\u7686\u50B3":"\u6F14\u7DF4\u5B8C\u6210")+"</h2>"+(i.course?"<p>\u4E94\u9023\u65AC\u3000\xB7\u3000\u589C\u6AFB\u3000\xB7\u3000\u56DE\u5929\u3000\xB7\u3000\u63DB\u6B66\u3000\xB7\u3000\u7834\u76FE\u3000\xB7\u3000\u5C45\u5408</p>"+Ye("campaign","\u524D\u5F80\u971E\u57CE",!0):"")+"<p>\u7D2F\u7A4D\u50B7\u5BB3 "+i.damage+"\u3000\uFF0F\u3000\u547D\u4E2D "+i.strikes+" \u6B21\u3000\uFF0F\u3000\u8017\u6642 "+Xl(i.t)+"</p>"+Ye("retry","\u518D\u6230",!0)+(dr?Ye("rehearse","\u56DE\u5230\u6F14\u6B66\u5834"):"")+Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("home","\u8FD4\u56DE\u6A19\u984C"));else{let t=i.siege,n=i.kind===1;Xt("victory",'<div class="copy">'+jp("\u6230\u529F\u7D50\u7B97\u3000\uFF0F\u3000"+yr[i.kind])+"<h2>"+(n?"\u971E\u57CE\u653B\u9677":"\u8ECD\u65D7\u5DF2\u7ACB")+"</h2>"+e+"<p>"+(n?"\u8D64\u6A4B\u5927\u5C07\u8207\u5929\u5B88\u5B88\u5C07\u7686\u5DF2\u64CA\u7834\u3002<br>"+(t.east?"\u6771\u6A13\u5236\u58D3":"\u76F4\u9762\u7BAD\u96E8")+"\u3000\xB7\u3000"+(t.west?"\u6551\u63F4\u6210\u529F":"\u88DC\u7D66\u5175\u64A4\u9000")+"\u3000\xB7\u3000\u7184\u6EC5\u70FD\u706B "+t.flames.filter(s=>!s).length+" \u8655":"\u5DF2\u5207\u65B7\u64DA\u9EDE\u63F4\u8ECD\uFF0C\u6210\u529F\u5B88\u4F4F\u516D\u6CE2\u53CD\u653B\u3002<br>"+(t.watch?"\u6771\u5074\u9AD8\u53F0\u5DF2\u8085\u6E05\u3002":"\u5B88\u8ECD\u5728\u7BAD\u96E8\u4E0B\u5B88\u4F4F\u4E86\u8ECD\u65D7\u3002"))+"</p><em>"+(n?(Ge.wins===1?"\u89E3\u9396\u300C\u6727\u6708\u5200\u8B5C\u300D\u3000\u30FB\u3000":"")+"\u935B\u7389 +"+ro(i):"\u935B\u7389 +1")+"</em>"+(n?"<br><small>"+xr(i)+"</small>":"")+'<p>\u53EF\u651C\u5E36\u672C\u5C40\u914D\u88DD\uFF0C\u7E7C\u7E8C\u6311\u6230\u4E09\u767E\u4EBA\u7121\u76E1\u4E4B\u9663\u3002</p><div class="commands">'+(n?Ye("carry","\u8F49\u5165\u7121\u76E1",!0):Ye("campaign","\u9032\u653B\u971E\u57CE",!0)+Ye("carry","\u8F49\u5165\u7121\u76E1"))+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C")+"</div></div>")}}function k2(){let i=Hu.slice().sort((o,a)=>o-a),e=i.reduce((o,a)=>o+a,0),t=i.slice(-Math.ceil(i.length*.01)),n=1e3*i.length/e,s=1e3*t.length/t.reduce((o,a)=>o+a,0),r=i[Math.floor(.95*i.length)];Fu={width:Bt.canvas.width,height:Bt.canvas.height,frames:i.length,duration:e/1e3,visible:Jl,active:ie.enemies.length,fps:n,low:s,p95:r,kills:ie.kills,long:i.filter(o=>o>33.33).length},Xt("result","<small>300 \u4EBA\u540C\u5834\u3000\uFF0F\u3000\u5168\u666F\u81EA\u52D5\u6230\u9B25</small><h2>\u6548\u80FD\u6E2C\u8A66\u7D50\u679C</h2><p>"+Fu.width+" \xD7 "+Fu.height+"\u3000\xB7\u3000"+i.length+" \u5E40\u3000\xB7\u3000"+(e/1e3).toFixed(1)+" \u79D2<br>\u8996\u91CE\u5167\u6575\u5175\u6700\u5C11 "+Jl+" \u4EBA\u3000\uFF0F\u3000\u540C\u5834 "+ie.enemies.length+" \u4EBA</p><h2>"+n.toFixed(1)+" FPS</h2><p>\u6700\u6162 1% \u5E73\u5747\u3000"+s.toFixed(1)+" FPS\u3000\uFF0F\u3000P95 \u5E40\u6642\u9593\u3000"+r.toFixed(1)+" ms<br>\u8D85\u904E 33.3 ms\u3000"+Fu.long+" \u5E40\u3000\xB7\u3000\u64CA\u7834 "+ie.kills+" \u4EBA</p>"+Ye("campaign","\u6230\u5F79\u51FA\u9663",!0)+Ye("test","\u91CD\u65B0\u6E2C\u8A66")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function hr(i){if(i)if(i!=="test"&&i!=="mute"&&i!=="resume"&&(dn.init(),dn.play("select",.56)),i==="report"&&(Pe==="victory"||Pe==="loss"))Xt("debrief",zm(ie,Ye));else if(i==="closeReport"&&Pe==="debrief")ba();else if(i==="skip"&&Pe==="finale")ba();else if(i==="home")_a();else if(i==="campaign")Ou(1);else if(i==="skirmish")Ou(0);else if(i==="march")Bi(zu);else if(i==="start")Bi(2);else if(i==="retry")Bi(ie.kind,{trial:ie.trial,finalCut:Vu});else if(i==="continue"&&Ge.checkpoint)ev({load:Ge.checkpoint,kind:1});else if(i==="test")Bi(3);else if(i==="carry")Bi(2,{carry:ie.snapshot()});else if(i==="resume")xa();else if(i==="chart"&&ie?.story)Xt("chart",P1(ie,Ye)),dn.play("map",1.45);else if(i==="pause"&&ie)Pe="play",$l();else if(i.startsWith("pin-")&&ie?.story){let e=i.slice(4),t=Nu(ie).find(([n])=>n===e);t&&(ie.siege.pin=e,xa(),dn.play("pin"),ie.note("\u5F15\u8DEF\u3000\u30FB\u3000"+t[1]))}else if(i==="dojo")Q1();else if(i==="atelier")$1();else if(i==="rehearse"&&dr)Bi(4,{trial:0,introduction:!0});else if(i==="practice")j1();else if(i==="codex")H1();else if(i==="forge"&&Ge.ore>=3&&Ge.forge<6)Ge.forge++,Ge.ore-=3,pn.save(),dn.play("shatter"),H1();else if(i==="settings")Bu=Pe,Wp();else if(i==="keys")zi="",va();else if(i==="padGuide")zi="",Xt("padGuide",xm());else if(i==="settingsBack")zi="",Gi=no=null,Wp();else if(i==="backup"&&Bu==="home")Gi=no=null,jl();else if(i==="exportSave"&&Pe==="backup")Lm(Ge);else if(i==="chooseSave"&&Pe==="backup")Bs("saveFile")?.click();else if(i==="cancelRestore")Gi=null,jl();else if(i==="applyRestore"&&Pe==="backup"&&Gi)no=structuredClone(Ge),V1(Gi);else if(i==="undoRestore"&&Pe==="backup"&&no){let e=no;no=null,V1(e)}else if(i==="defaultKeys")zi="",Ge.keys=ic(),Jp(),va("\u5DF2\u9084\u539F\u9810\u8A2D\u6309\u9375\u3002");else if(i.startsWith("bind-"))zi=i.slice(5),va();else if(i==="mute")Tt.muted=!Tt.muted,dn.update(),pn.save(),Wp();else if(i==="return")Bu==="pause"?(Pe="play",$l()):_a();else if(i.startsWith("difficulty"))Ge.difficulty=+i.at(-1),pn.save(),Ou(zu);else if(i.startsWith("manual")){if(i==="manual2"&&!Ge.wins){In.querySelector(".guide").textContent="\u9996\u6B21\u653B\u9677\u971E\u57CE\u5F8C\uFF0C\u5373\u53EF\u89E3\u9396\u6727\u6708\u5200\u8B5C\u3002";return}Ge.manual=+i.at(-1),pn.save(),Ou(zu)}else i.startsWith("card")?iv(+i.at(-1)):i.startsWith("trial")&&Bi(4,{trial:+i.at(-1)})}In.onclick=i=>hr(i.target.closest("button")?.dataset.action);function sv(){Pe!=="play"||!dr&&!de.portrait||!ie.practice||ie.trial!==0||Bi(4,{trial:1,sparring:!0})}Bs("sparring").onclick=sv;function rv(){Pe==="play"&&ie.practice&&ie.trial===0&&dr&&Bi(4,{trial:3,finalCut:!0})}Bs("lastCut").onclick=rv;Bs("ultimate").onclick=()=>{Pe==="play"&&ie.practice&&ie.trial===0&&de.portrait&&(Bs("ultimate").blur(),ie.press(5))};function ov(i){if(i.metaKey||i.ctrlKey||i.altKey||Pe==="loading")return;if(i.fromPad||Y1(),Pe==="keys"&&zi){if(i.preventDefault(),i.repeat)return;if(i.code==="Escape"){zi="",va();return}if(!mm(Ge.keys,zi,i.code)){va("\u6B64\u9375\u4FDD\u7559\u7D66\u7CFB\u7D71\u6216\u9078\u55AE\u3002\u8ACB\u6539\u7528\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002");return}let n=nc.find(([s])=>s===zi)[1];zi="",Jp(),va("\u5DF2\u66F4\u65B0\u300C"+n+"\u300D\u6309\u9375\u3002");return}let e=Pe==="play"&&!i.fromPad?Yu(Ge.keys,i.code):i.code;if(Pe==="play"&&/^(?:Arrow|Space|Shift)/.test(i.code)&&i.preventDefault(),Pe==="dojo"||Pe==="atelier"){if(i.target.tagName==="SELECT"&&!["Escape","KeyP","KeyZ"].includes(e)||((["Space","ArrowRight","ArrowLeft"].includes(e)||Pe==="atelier"&&e.startsWith("Arrow"))&&i.preventDefault(),Pe==="atelier"&&(i.ctrlKey||i.metaKey))||Pe==="atelier"&&e==="Enter"&&i.target.tagName==="BUTTON")return;(!i.repeat||Pe==="atelier"&&e.startsWith("Arrow"))&&fr.key(e);return}if(i.repeat)return;if(Pe==="play"&&ie.modal&&ei.settling){["Escape","Enter","Space"].includes(e)&&(i.preventDefault(),ei.clear());return}if(Pe==="finale"){["Escape","Enter","Space"].includes(e)&&(i.preventDefault(),ba());return}if(e==="Tab"&&ie?.story&&["play","pause","chart"].includes(Pe)){i.preventDefault(),Pe==="chart"?xa():hr("chart");return}if(e==="Escape"){Pe==="backup"&&Gi?hr("cancelRestore"):["keys","padGuide","backup"].includes(Pe)?hr("settingsBack"):Pe==="debrief"?ba():Pe==="pause"||Pe==="chart"?xa():Pe==="play"?$l():Pe==="settings"?hr("return"):Pe==="duel"?xa():["upgrade","spoils","home"].includes(Pe)||_a();return}if(e==="Enter"&&i.target.tagName!=="BUTTON"){i.preventDefault(),Pe==="play"?sv():Pe==="home"?hr(Ge.checkpoint?"continue":"campaign"):Pe==="brief"?hr("march"):Pe==="duel"||Pe==="pause"?xa():Pe==="loss"&&hr(ie.kind===1&&ie.checkpointName?"continue":"retry");return}if((Pe==="upgrade"||Pe==="spoils")&&/^Digit[123]$/.test(e)){iv(+e.at(-1)-1);return}if(Pe!=="play"||ie.bench)return;if(e==="Digit1"&&ie.practice&&ie.trial===0&&dr){rv();return}if(e==="Space"&&i.preventDefault(),!i.fromPad&&e&&Qn.add(e),["Space","KeyF","KeyR","KeyN","KeyB"].includes(e)&&ei.release(),e==="KeyM"&&(Tt.muted=!Tt.muted,dn.update(),pn.save(),ie.note(Tt.muted?"\u8072\u97F3\u95DC\u9589":"\u8072\u97F3\u958B\u555F")),e==="KeyG"&&de.shoulder&&!de.wide&&Hd(de,ie),["KeyV","KeyC","KeyF","KeyR","KeyN","KeyX"].includes(e)&&(de.portrait&&(de.cutBack=!0),de.portrait=!1,(e==="KeyF"||e==="KeyR")&&(de.manual=0)),e==="KeyV"&&(de.wide=!de.wide,ie.note(de.wide?"\u6230\u5834\u5168\u666F":de.shoulder?"\u8D8A\u80A9\u8996\u89D2":de.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.86)),e==="KeyB"&&de.shoulder&&!de.wide&&(de.side*=-1,Tt.leftShoulder=de.side<0,pn.save(),ie.note(de.side<0?"\u5DE6\u80A9\u8996\u89D2":"\u53F3\u80A9\u8996\u89D2",.79)),e==="KeyN"&&(de.zoom=de.target=1,de.yaw=0,de.wide=!1,de.pitch=0,de.manual=.8,ie.note("\u8996\u89D2\u91CD\u7F6E\u3000\u30FB\u3000\u671D\u5317")),e==="KeyT"&&(Tt.aids=!Tt.aids,Bt.settings.aids=Tt.aids,pn.save(),ie.note(Tt.aids?"\u6230\u9B25\u63D0\u793A\u958B\u555F":"\u6230\u9B25\u63D0\u793A\u95DC\u9589")),e==="KeyX"&&ie.practice){let n=ie.course?.index;Bi(4,{trial:ie.trial,finalCut:Vu}),n&&Ca(ie,n);return}e==="KeyC"&&D2(),e==="KeyF"&&(ie.cameraYaw=de.shoulder&&!de.wide?de.yaw:void 0,ie.toggleLock()),e==="KeyR"&&ie.cycleLock(),e==="KeyQ"&&ie.swap();let t=U2.indexOf(e);t>=0&&ie.press(t)}addEventListener("keydown",ov);addEventListener("pointerdown",Y1,{capture:!0});addEventListener("keyup",i=>{let e=Yu(Ge.keys,i.code);Qn.delete(e),Pe==="play"&&e==="KeyH"&&ie.release(7)});function W1(i){ov({code:i,fromPad:!0,target:In,preventDefault(){}})}function B2(i){let e=zs.read({panel:In,mode:Pe,bench:ie?.bench,story:ie?.story,action:W1,cancel:()=>W1("Escape"),pause:$l,release:()=>ie?.release(7),portrait:(...t)=>fr?.stick?.(...t),look:(t,n)=>{de.wide||(vu(de,t,n*1.52),de.shoulder||(de.target=Math.max(.724,Math.min(1.475,de.target+n))))}},i);return Xp!==zs.active&&Zp(),e}addEventListener("blur",()=>{Qn.clear(),Pe==="play"&&$l()});function av(i){requestAnimationFrame(av);let e=ya?Math.max(.01,i-ya):16.67,t=Math.min(.08,e*.001);ya=i;let n=B2(t);if(Pe==="dojo"||Pe==="atelier"){fr.frame(t);return}if(Pe==="finale"){ga+=t,nx(dn,ga,ga-t);let{progress:u,fall:f}=Bt.finale(ie,ga,t),d=In.querySelector(".seal");d.style.opacity=u,d.style.transform="translateY("+Math.round(21*(1-u))+"px)",In.style.setProperty("--shade",f*.83),ga>=du&&ba();return}if(Pe!=="play")return;let s=ie;if(Kl+=.075*(e-Kl),s.bench&&(Yl+=e*.001,Yl>=3&&(ku?Hu.push(e):ku=i,Jl=Math.min(Jl,Zl)),Yl>=23&&Hu.length)){k2(),ku=0;return}if(!de.wide){let u=Number(Qn.has("ArrowRight"))-Number(Qn.has("ArrowLeft")),f=Number(Qn.has("ArrowDown"))-Number(Qn.has("ArrowUp"));(u||f)&&vu(de,u*t*2.73,f*t*.95)}ux(de,s,t),de.zoom+=(de.target-de.zoom)*(1-Math.exp(-t*13));let r=Number(Qn.has("KeyD"))-Number(Qn.has("KeyA"))+n.x,o=Number(Qn.has("KeyS"))-Number(Qn.has("KeyW"))+n.z,a=de.wide?0:de.yaw;Bt.settings.facing=a;let l={x:r*Math.cos(a)+o*Math.sin(a),z:o*Math.cos(a)-r*Math.sin(a),slash:Qn.has("KeyJ")||n.held,cameraYaw:de.shoulder&&!de.wide?a:void 0};Vd(de,s,l);let c=ei.step(t,s,de,Tt.cinema);if(dr&&s.practice&&s.trial===1&&!s.perfectCount&&Tt.aids&&Tt.cinema&&de.shoulder&&!de.wide&&!s.move&&!ei.shot){let u=yu(s,de.actualYaw);u?.state==="evade"?c=.48:u?.state==="threat"&&u.progress<.42&&(c=.74)}let h=ei.pose(s,Z1.advance(s,t*c,l,nv));de.shot=ei.shot,de.afterTime=s.modal?ei.afterTime:0,de.portrait&&Vd(de,s,l),!s.modal&&!s.bench&&!s.practice&&Gu(J1(s)),Zl=Bt.draw(s,t,de,h),ur.frame(s),s.siege&&ur.marker(s),(i-Yp>66||s.modal)&&(ur.combat(s,Zl,Kl,Yl,Pe),Yp=i),!(s.modal&&ei.settling)&&(s.modal==="upgrade"||s.modal==="spoils"?O2():s.modal==="duel"?tv():(s.modal==="loss"||s.modal==="win")&&ba())}A1().then(i=>{Bt=i,Object.assign(i.settings,Tt),Bt.resize(),ur=F1(Bt,Kp,()=>zs.active);let e=Bt.canvas;if(e.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("pointerdown",t=>{Pe!=="play"||ie.bench||de.wide||(cr={id:t.pointerId,x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{Pe==="play"&&cr?.id===t.pointerId&&(vu(de,(t.clientX-cr.x)*(de.shoulder?.0048:.007),(t.clientY-cr.y)*.0031),cr.x=t.clientX,cr.y=t.clientY)}),e.addEventListener("lostpointercapture",()=>{cr=null}),e.addEventListener("wheel",t=>{Pe!=="play"||ie.bench||(t.preventDefault(),de.wide=!1,de.target=Math.max(.724,Math.min(1.475,de.target+t.deltaY*97e-5)))},{passive:!1}),location.hash==="#atelier")$1();else if(location.hash==="#shoulder"||!location.hash&&dr){Bi(4,{trial:0,introduction:!0});let t=()=>{dn.init(),removeEventListener("keydown",t),removeEventListener("pointerdown",t)};addEventListener("keydown",t),addEventListener("pointerdown",t),ie.notice=0}else _a();requestAnimationFrame(av)}).catch(i=>{console.error(i),In.textContent="\u8F09\u5165\u5931\u6557\u3002\u8ACB\u5728\u5DF2\u555F\u7528 WebGL 2 \u7684\u684C\u9762 Chrome \u91CD\u65B0\u958B\u555F\u3002"});})();
