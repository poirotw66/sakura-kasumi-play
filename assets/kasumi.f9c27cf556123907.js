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
(()=>{var lf=["\u592A\u5200","\u8599\u5200"],dc=["\u57CE\u5916\u6AFB\u9053","\u6AFB\u9053\u8ECD\u71DF","\u6771\u897F\u5C94\u8DEF","\u8D64\u6A4B","\u57CE\u5167\u5EAD\u9662","\u5929\u5B88\u524D"],Gt=[["\u5200\u8DB3\u8F15",72,3.45,2.5,8,"\u7D05\u7B20\u77ED\u5200\uFF0C\u63EE\u5200\u524D\u80FD\u6436\u5148\u6253\u65B7\u3002"],["\u9577\u69CD\u5175",108,2.86,4.4,13,"\u85CD\u65D7\u9577\u69CD\uFF0C\u62AC\u69CD\u5F8C\u9396\u5B9A\u76F4\u7DDA\uFF0C\u5F80\u5DE6\u53F3\u9583\u3002"],["\u5F13\u5175",54,2.64,18,10,"\u7DA0\u8863\u9577\u5F13\uFF0C\u7559\u610F\u8173\u908A\u843D\u9EDE\uFF0C\u8FD1\u8EAB\u6253\u65B7\u62C9\u5F13\u3002"],["\u76FE\u5175",144,2.18,3.2,15,"\u6B63\u9762\u64CB\u5200\uFF0C\u7E5E\u80CC\u3001\u84C4\u529B\u7834\u52E2\u6216\u7528\u96F7\u64CA\u7A7F\u76FE\u3002"],["\u5FCD\u5175",72,4.15,5.8,11,"\u7D2B\u5DFE\u96D9\u5203\uFF0C\u6703\u7E5E\u80CC\u7A81\u8972\u3002\u7159\u6563\u6642\u9583\u8EAB\u53CD\u64CA\u3002"],["\u8ECD\u65D7\u624B",126,2.62,12,7,"\u6731\u65D7\u9F13\u821E\u5468\u570D\u540C\u4F34\u3002\u5439\u865F\u6642\u51FA\u5200\u53EF\u6253\u65B7\u589E\u63F4\u3002"],["\u9435\u58C1\u30FB\u7384\u5CB3",14300,3.3,6.2,22,"\u8A98\u5C0E\u76FE\u649E\u885D\u5411\u5169\u5074\u91D1\u8272\u6A4B\u67F1\uFF0C\u6216\u4EE5\u84C4\u529B\u7834\u52E2\u3002"],["\u6727\u6708\u30FB\u7DBE\u4E43",29400,4.48,7.2,24,"\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u6708\u8F2A\u65AC\u7559\u6709\u7F3A\u53E3\u3002\u8EB2\u904E\u9023\u64CA\u5F8C\u8FFD\u64CA\u3002"]],si=[["J","\u9023\u65AC",.29,4.1,1.61,36,3],["K","\u98DB\u71D5",2.5,5.6,1.78,66,6],["L","\u7A7F\u96F2",3,4.4,1.74,82,11],["U","\u82B1\u5D50",4.8,7.6,Math.PI,95,13],["I","\u843D\u96F7",6,9,Math.PI,133,6],["O","\u5343\u672C\u6AFB",13,13,Math.PI,260,20],["Space","\u9583\u8EAB",1.1,0,0,0,0],["H","\u7834\u52E2",1.55,5,1.37,104,7]],Jt=[["\u2725","\u6708\u8F2A","\u98DB\u5203\u74B0\u8EAB\uFF0C\u8FFD\u64CA\u6D6E\u7A7A\u76EE\u6A19\u3002\u6BCF\u5169\u7D1A\u589E\u52A0\u98DB\u5203\u3002","\u65E5\u6708\u96D9\u8F2A","\u98DB\u5203\u6578\u91CF\u52A0\u500D"],["\u03DF","\u5929\u96F7","\u96FB\u64CA\u9644\u8FD1\u6575\u8ECD\uFF0C\u512A\u5148\u8FFD\u64CA\u7A7F\u96F2\u7559\u4E0B\u7684\u96F7\u5370\u3002","\u842C\u921E\u96F7","\u8FFD\u52A0\u4E09\u500B\u76EE\u6A19"],["\u273F","\u82B1\u706B","\u5F15\u7206\u6575\u7FA4\uFF0C\u84C4\u529B\u64CA\u4E2D\u6642\u9644\u8457\u706B\u7A2E\uFF0C\u7B2C\u4E94\u5200\u5F15\u7206\u3002","\u696D\u706B\u7D05\u84EE","\u7206\u70B8\u534A\u5F91\u52A0\u500D"],["\u2744","\u971C\u74B0","\u9031\u671F\u6027\u51B0\u5C01\u3002\u5B8C\u7F8E\u9583\u907F\u63A5\u5C45\u5408\u8FFD\u52A0\u51CD\u7D50\u3002","\u51B0\u5C01\u5343\u91CC","\u51CD\u7D50\u4E26\u91CD\u5275\u6575\u7FA4"],["\u2694","\u78E8\u5203","\u5168\u62DB\u5F0F\u8207\u81EA\u52D5\u6B66\u5668\u7684\u50B7\u5BB3\u589E\u52A0 25%\u3002"],["\u2727","\u75BE\u98A8","\u7E2E\u77ED\u62DB\u5F0F\u8207\u6B66\u5668\u51B7\u537B\u3001\u52A0\u5FEB\u9023\u65AC\u3002\u6EA2\u51FA\u653B\u901F\u8F49\u70BA\u50B7\u5BB3\u3002"],["\u25C8","\u528D\u6C23","\u624B\u52D5\u653B\u64CA\u7BC4\u570D\u64F4\u5927 12%\u3002\u8D85\u904E\u4E0A\u9650\u8F49\u70BA\u984D\u5916\u50B7\u5BB3\u3002"],["\u2665","\u8D64\u971E","\u56DE\u5FA9 45 \u9EDE\u751F\u547D\uFF0C\u4E0A\u9650\u589E\u52A0 20\uFF0C\u6BCF 10 \u64CA\u7834\u56DE\u8840\u3002"]],ri=[["\u5D29\u5C71\u9354","\u7834\u7532","\u7B2C\u4E94\u5200\u8FFD\u52A0\u4E09\u500D\u67B6\u52E2\u50B7\u5BB3\uFF0C\u76F4\u63A5\u64CA\u788E\u5C0F\u5175\u7684\u76FE\u3002","\u9354"],["\u96F7\u7D0B\u7D50","\u96F7\u5370","\u7A7F\u96F2\u7559\u4E0B\u5C0E\u96F7\u8ECC\u8DE1\uFF0C\u4E09\u79D2\u5167\u518D\u96FB\u64CA\u6CBF\u9014\u6575\u4EBA\u3002","\u96F7"],["\u8840\u6AFB\u77F3","\u5438\u8840","\u6BCF 6 \u64CA\u7834\u56DE\u5FA9 6 \u9EDE\u751F\u547D\uFF0C\u7834\u52E2\u6642\u56DE\u5FA9 12 \u9EDE\u3002","\u8840"],["\u5E7B\u5F71\u7FBD","\u6B98\u5F71","\u5B8C\u7F8E\u9583\u907F\u7559\u4E0B\u5F71\u5203\uFF0C\u77ED\u66AB\u5EF6\u9072\u5F8C\u5411\u56DB\u5468\u53CD\u64CA\u3002","\u5E7B"],["\u9B3C\u795E\u9762","\u80CC\u6C34","\u751F\u547D\u8D8A\u4F4E\uFF0C\u589E\u50B7\u8D8A\u9AD8\uFF0C\u6700\u591A\u63D0\u5347 75%\u3002","\u9B3C"],["\u6727\u6708\u93E1","\u53CD\u5C04","\u6D3E\u751F\u5C45\u5408\u5F48\u958B\u9644\u8FD1\u7BAD\u77E2\uFF0C\u547D\u4E2D\u53CD\u5C04\u5F8C\u56DE\u5FA9\u5967\u7FA9\u3002","\u93E1"]],cf=[["\u6AFB\u6D41","\u8D77\u59CB\u651C\u5E36\u6708\u8F2A\uFF0C\u9069\u5408\u98DB\u71D5\u6D6E\u7A7A\u9023\u64CA\u3002"],["\u96F7\u5207","\u8D77\u59CB\u651C\u5E36\u5929\u96F7\uFF0C\u7A7F\u96F2\u5F8C\u8FFD\u64CA\u5E36\u5370\u8A18\u7684\u6575\u4EBA\u3002"],["\u6727\u6708\u5200\u8B5C","\u5C45\u5408\u8FFD\u52A0\u7B2C\u4E8C\u9053\u6708\u5F27\uFF0C\u8D77\u59CB\u651C\u5E36\u971C\u74B0\u3002"]],Pa=["\u521D\u9663","\u6B66\u8005","\u4FEE\u7F85"],wr=[["\u70FD\u7159\u56DB\u8D77","\u5F13\u5175\u9F4A\u5C04\u8F03\u591A\uFF0C\u653B\u4E0B\u6771\u8DEF\u6642\u5967\u7FA9\u7ACB\u523B\u5C31\u7DD2\u3002"],["\u591C\u8972\u7CE7\u9053","\u897F\u8DEF\u6709\u5FCD\u5175\u57CB\u4F0F\uFF0C\u6551\u63F4\u6210\u529F\u63D0\u9AD8\u751F\u547D\u4E0A\u9650\u3002"],["\u9435\u7532\u5148\u92D2","\u6A4B\u982D\u589E\u6D3E\u76FE\u5175\u3002\u64CA\u7834\u5B88\u5C07\u6642\u56DE\u6EFF\u751F\u547D\u3002"]],Tr=["\u6AFB\u9053\u596A\u65D7","\u971E\u57CE\u591C\u8972","\u7121\u76E1\u4E4B\u9663","\u5168\u666F\u81EA\u52D5\u6E2C\u8A66","\u5BE6\u6230\u6F14\u7DF4"],qe={camp:[0,-50],watch:[13,-29],east:[23,-87],west:[-23,-87],bridge:[0,-130],first:[-18,-169],second:[18,-176],keep:[0,-220]},_s=[[-10,-124],[10,-124],[-10,-136],[10,-136]];var Ar=[["\u6728\u6A01","\u81EA\u7531\u7DF4\u7FD2\u5200\u6CD5\uFF0C\u5C0D\u624B\u4E0D\u6703\u9084\u64CA\u3002",0],["\u69CD\u9663","\u5074\u9583\u7A81\u523A\uFF0C\u7DF4\u7FD2\u5B8C\u7F8E\u9583\u907F\u3002",1],["\u7834\u76FE","H \u84C4\u529B\u7834\u76FE\uFF0C\u6216\u8A66\u8457\u6253\u80CC\u5F8C\u3002",3],["\u7384\u5CB3","\u55AE\u6311\u8D64\u6A4B\u7684\u5DE8\u76FE\u5B88\u5C07\u3002",6],["\u7DBE\u4E43","\u7DF4\u7FD2\u8EB2\u907F\u53CD\u67B6\u8207\u6708\u8F2A\u65AC\u3002",7],["\u9023\u651C\u4FEE\u7DF4","\u516D\u5802\u5BE6\u4F5C\uFF0C\u5F9E\u4E94\u9023\u65AC\u7DF4\u5230\u9583\u8EAB\u5C45\u5408\u3002",0]],fo={cut:["\u76F4\u5288","Cut",.62,.54,2.84,1.02,1],back:["\u8FD4\u5200","Backhand",.82,.64,3.08,1.73,1.3],thrust:["\u76F4\u523A","Thrust",.78,.69,5.3,.33,1],sweep:["\u6383\u69CD","Backhand",1.03,.77,4.6,1.63,.88],arrow:["\u9EDE\u5C04","Loose",.86,.83,1.47,0,1],rain:["\u9F4A\u5C04","Volley",1.18,1.27,2.9,0,1.25],bash:["\u76FE\u64CA","Bash",.83,.68,3.72,1.06,1],knife:["\u80CC\u523A","Twin",.69,.8,6.57,.44,1.22],cross:["\u96D9\u5203","Crescent",.68,.69,3.1,1.63,1],horn:["\u865F\u4EE4","Raise",1.36,.72,10,Math.PI,0],charge:["\u9435\u5C71\u9760","Charge",1.11,1.61,14,.21,1.19],quake:["\u5730\u88C2\u9707","Quake",1.33,1.36,7.95,Math.PI,1.35],series:["\u9023\u74B0\u69CD","Thrust",.98,1.44,7.8,.68,.91],guard:["\u9435\u58C1\u9663","Raise",1.79,.91,12,Math.PI,0],counter:["\u53CD\u67B6","Guard",1.55,.84,5.48,Math.PI,1.32],iaido:["\u6708\u5F71\u5C45\u5408","Iaido",.78,1.05,14,.14,1.12],fan:["\u6247\u5F62\u528D\u6C23","Crescent",1.09,.95,11.6,.94,1],spin:["\u6708\u8F2A\u65AC","Spin",1.38,1.39,12,2.44,1.43],twins:["\u6B98\u5F71\u4EA4\u53C9\u65AC","Rend",1.36,1.19,13,.18,1.17],storm:["\u6727\u6708\u5343\u5203","Spin",1.86,1.82,16,Math.PI,1.28]},Rm=[["charge","series","quake","guard","series","charge","quake"],["iaido","fan","counter","iaido","fan","series"],["twins","spin","iaido","storm","counter","twins","fan","spin"]];var{sin:Oy,cos:Cm,min:hf,max:La,hypot:Na,abs:oi,sign:Im}=Math,Da=[-12,-38,-62,-109,-151,-199],ky=[-62,-109,-151,-199],By=[qe.east,qe.west,qe.watch].map(([n,e])=>[n+4*Im(n),e-2.7]),pc=n=>n<-110&&n>-150?11.35:n<=-201?21.45:n<=-150?27.5:n<=-65?31.45:20.5,$t=(n,e)=>Na(n.x-e[0],n.z-e[1]);function Er(n,e,t,i){if(oi(n.z-t)>=i||oi(n.x-e)>=i)return;let s=n.x-e,r=n.z-t,o=Na(s,r);o<i&&(n.x=e+(o>1e-4?i*s/o:0),n.z=t+(o>1e-4?i*r/o:i))}function uf(n,e,t,i,s){let r=n.x-e,o=n.z-t;oi(r)>=i||oi(o)>=s||(i-oi(r)<s-oi(o)?n.x=e+(r<0?-i:i):n.z=t+(o<0?-s:s))}function Ci(n,e){if(!n.story){let s=Na(e.x,e.z),r=n.practice?16:e===n?30.9:32.7;s>r&&(e.x*=r/s,e.z*=r/s);return}let t=n.siege;e.z=La(t.front,hf(t.rear,e.z)),oi(e.x)>11.35&&e.z<-110&&e.z>-150&&oi(e.x)>12.1&&(e.z=e.z>-130?-107.54:-152.46);for(let s of Da){let r=e.z-s;if(!(oi(r)>4.1))for(let o of[-1,1]){let a=s===-199?1.94:1.28;Er(e,o*a*4.7,s,.48*a+.405),s<-60&&(uf(e,19.8*o,s,12.25,1.45),uf(e,15.88*o,s,4.31,3.51))}}for(let[s,r]of By)uf(e,s,r,2.52,2.6);if(e.z<-118&&e.z>-142&&e.kind!==6)for(let s=0;s<4;s++)t.wrecked?.[s]||Er(e,..._s[s],1.19);if(e.z<-163&&e.z>-180)for(let[s,r]of[qe.first,qe.second])Er(e,s+2.82,r,.89);if((t.phase==="camp"||t.phase==="defend")&&Er(e,5.36,-50,.53),e.z<-212)for(let s of[-1,1])Er(e,13.3*s,-217,1.04),Er(e,12.8*s,-231,1.04);for(let s of t.targets||[])s.hp>0&&Er(e,s.x,s.z,s.type==="gate"?1.31:.76);t.wall&&e===n&&(e.z=La(-194.83,e.z)),e.z=La(t.front,hf(t.rear,e.z));let i=pc(e.z);e.x=hf(i,La(-i,e.x))}function po(n,e){if(!e)return null;let[t,i]=e;for(let s of ky){if((n.z-s)*(i-s)>=0)continue;let r=(s-n.z)/(i-n.z),o=n.x+(t-n.x)*r;if(oi(o)>4.5||oi(n.z-s)<4.6&&oi(n.x)>5.1)return[0,s+Im(i-n.z)*2.2]}return e}function mo(n,e,t,i,s,r){n.targets.push({type:e,x:t,z:i,hp:s,maxHp:s,label:r,flash:0})}function mc(n,e){let t=null,i=e;for(let s of n.siege?.targets||[]){if(s.hp<=0)continue;let r=Na(s.x-n.x,s.z-n.z);r<i&&(t=s,i=r)}return t}function Pm(n,e,t,i,s,r){let o=0;for(let a of n.siege?.targets||[]){if(a.hp<=0)continue;let l=a.x-n.x,c=a.z-n.z,h=Na(l,c);if(h>t+.48||l*Oy(e)+c*Cm(e)<Cm(i)*h-.34)continue;let u=Math.round((s+r*.17)*n.damageFactor*(r>=90?1.52:1));a.hp=La(0,a.hp-u),a.flash=.175,o++,n.transmit("burst",{x:a.x,z:a.z,color:a.hp?15238746:16764280,count:a.hp?4:20}),n.transmit("damage",{x:a.x,z:a.z,amount:u,color:16761444}),a.hp||(n.sound(a.type==="drum"?"drum":a.type==="engine"?"timber":"bolt",a),n.shake(.164),n.rewardFx(a.x,a.z),n.note(a.label+"\u3000\u30FB\u3000\u6467\u6BC0",1.07))}return o}var{atan2:zy,cos:Gy,sin:Hy,hypot:Vy,min:Wy,max:Lm,PI:Xy}=Math,qy=4.8,Yy=.2,go=.51,fn=1.68,Ii=3.34;function Ua(n,e=!1){if(!n||n.execution||n.modal||n.dead||n.bench||n.hp<=0||n.course||n.air>0)return null;let t=null;for(let i of n.enemies){if(i.kind<6||i.hp<=0||i.inv>0||i.relocate>0||i.y>.1)continue;let s=i.broken>0;if(!s&&i.hp>i.maxHp*Yy)continue;let r=Vy(i.x-n.x,i.z-n.z),o=r<=qy;!o&&(!e||r>18)||(!t||o&&!t.ready||o===t.ready&&(i.id===n.target||t.enemy.id!==n.target&&r<t.range))&&(t={enemy:i,range:r,ready:o,broken:s})}return t}function xo(n,e,t=0){return{x:n.cx+e*n.c+t*n.s,z:n.cz-e*n.s+t*n.c}}function Nm(n){let e=Ua(n);if(!e)return!1;let{enemy:t,range:i,broken:s}=e,r=i>.01?zy(t.x-n.x,t.z-n.z):n.face,o=r-Xy/2;return n.execution={id:t.id,kind:t.kind,age:0,previous:-.001,range:i,broken:s,cx:t.x,cz:t.z,heading:r,yaw:o,c:Gy(o),s:Hy(o),hit:!1,weapon:n.weapon,stamp:n.t},t.action=null,t.walking=!1,t.flash=t.stun=t.frost=t.vx=t.vz=t.vy=0,n.face=r,n.move=n.buffer=null,n.mx=n.mz=n.charge=n.hurt=n.stop=0,n.queuedSwap=!1,n.target=t.id,n.notice=0,n.sound("unsheathe",null,.72,.93),!0}function Dm(n,e){let t=n.execution;if(!t)return!1;let i=n.enemies.find(l=>l.id===t.id);if(!i)return n.execution=null,!1;let s=t.previous=t.age;t.age=Wy(Ii,s+Lm(0,e));let r=l=>!t.skip&&s<l&&t.age>=l,o=t.kind===7;if(r(.255)&&n.sound("heavyAir",null,.71,.92),r(go)&&n.sound(o?"steelBind":"ironBind",null,1,o?1.04:.87),r(.85)&&n.sound(o?"edge":"crack",null,.66,.86),r(1.06)&&n.sound(o?"vanish":"mail",null,.56,.91),r(1.48)&&n.sound("dash",null,.69,1.17),!t.hit&&t.age>=fn&&(t.hit=!0,n.sound("lastEdge",null,1.08,.95),n.sound("slice",null,.63,o?1.27:.91),n.lastDamage=0,n.hit(i,i.hp,0,0,{manual:!0,execution:!0}),n.strikes++,n.lastConfirmed=n.lastMove=n.t),r(2.25)&&n.sound(o?"coat":"body",null,.7,.82),r(2.68)&&n.sound("sheathe",null,.61,1.14),t.age<Ii)return!0;let a=xo(t,o?2.16:-2.38,o?.84:-.35);return n.x=a.x,n.z=a.z,Ci(n,n),n.face=t.heading,n.execution=null,n.prior=-1,n.chain=0,n.charge=0,n.buffer=n.move=null,n.inv=Lm(n.inv,.64),n.perfect=n.relay=0,n.evadeUntil=0,n.lastExecution=t.kind,!1}var nn=[["Guard","\u6301\u5200\u5F85\u6A5F",2.8,0],["Run","\u75BE\u884C",.52,0],["Draw","\u4E00\u5F0F\u30FB\u62D4\u5200",.35,.34],["Return","\u4E8C\u5F0F\u30FB\u8FD4\u5203",.32,.35],["Diagonal","\u4E09\u5F0F\u30FB\u659C\u65AC",.37,.39],["Thrust","\u56DB\u5F0F\u30FB\u7A81\u523A",.34,.37],["Wheel","\u4E94\u5F0F\u30FB\u8F2A\u821E",.51,.42],["Rising","\u98DB\u71D5",.48,.37],["Pierce","\u7A7F\u96F2",.46,.34],["Whirl","\u82B1\u5D50",.6,.42],["Thunder","\u843D\u96F7",.63,.47],["Bloom","\u5343\u672C\u6AFB",.94,.44],["Dash","\u9583\u8EAB",.26,.23],["Falling","\u589C\u6AFB",.43,.39],["Reversal","\u56DE\u5929",.48,.41],["Iaido","\u5C45\u5408",.38,.34]];function Um(n,e,t){return n===0?t===1?13:t===2?14:t===6?15:1+e:6+n}function $i(n,e,t=e?.(n.x,n.z)??0){let i=n.move,s=!!(n.mx||n.mz),r=n.charge>0?10:i?i.clip:s?1:0,o=n.walk%1,a=n.charge>0?.07+.277*Math.min(1,n.charge/.81):i?Math.min(1,1-i.remain/i.duration):s?o:n.t%2.8/2.8;return{t:n.t,x:n.x,z:n.z,face:n.face,air:n.air,index:r,u:a,hurt:n.hurt,impact:(n.blowAngle??n.face)-n.face,weapon:n.weapon,charge:n.charge,cycle:o,dx:n.mx,dz:n.mz,floor:e,ground:t,win:n.modal==="win",duration:i?.duration??0}}var{min:Ky,max:yo}=Math,Zy={draw:{lead:.068,hold:.435,back:.58,pace:.25},bloom:{lead:0,hold:.704,back:.69,pace:.357},victory:{lead:0,hold:.89,back:.755,pace:.59}};function At(n,e,t){let i=Ky(1,yo(0,(t-n)/(e-n)));return i*i*(3-2*i)}function Fm(){let n=null,e=null,t=0;function i(){n=null,e=null}function s(c,h,u){let f=Zy[c],d=c==="draw"?yo(.12,f.pace*(h.move?.duration??.38)/.38):f.pace;n={kind:c,serial:++t,age:-f.lead,hold:f.hold,back:f.back,pace:d,hurt:h.hurt,victim:u,mix:1}}function r(c,h,u,f){return!f||!u.shoulder||u.wide||h.bench||h.dead?!1:c.type==="win"&&n&&!e?(e={age:0,used:!0,pose:$i(h)},!0):c.type==="commanderDown"?(e={age:0,victim:c.kind,pose:$i(h)},!0):c.type==="cutin"||c.type==="perfectDraw"?(e||s(c.type==="cutin"?"bloom":"draw",h),!0):!1}function o(){if(!(!n||n.fast)){if(n.age<0){n=null;return}n.fast=!0}}function a(c,h,u,f){if(!f||!u.shoulder||u.wide||u.portrait||h.bench||h.dead||h.modal&&!e||e?.done)return i(),1;if(n){let p=n;!h.modal&&(u.manual>0||h.move?.id===6||h.hurt>(p.hurt??0)+.03)&&o(),n&&(p.hurt=h.hurt,p.age+=c,p.fast&&(p.age+=c*yo(0,(p.hold+p.back-p.age)/.088)),p.mix=1-At(p.hold,p.hold+p.back,p.age),p.age>=p.hold+p.back&&(n=null))}if(e){e.age+=c;let p=e.pose.index===11?.56:.205;!n&&e.age>=p&&(e.used?e.done=!0:(s("victory",h,e.victim),e.used=!0))}if(!n||n.fast||n.age<0)return 1;let d=At(n.hold-.06,n.hold+n.back*.69,n.age);return n.pace+(1-n.pace)*d}function l(c,h){if(!e||!c.modal)return h;let{pose:u,age:f}=e,d=yo(0,f-.063)*.76,p=u.u+d/yo(.01,u.duration),g=u.index>1&&p<1;return{...u,t:u.t+d,index:g?u.index:0,u:g?p:(d+1.2)%2.8/2.8,duration:g?u.duration:0,air:yo(0,u.air-d),dx:0,dz:0,win:!g,proud:g?0:At(.19,.64,f)*.33}}return{clear:i,trigger:r,step:a,release:o,pose:l,get shot(){return n&&n.age>=0?n:null},get settling(){return!!e&&!e.done},get afterTime(){return e?.age??0}}}var xc=[["KeyW","\u524D\u9032"],["KeyS","\u5F8C\u9000"],["KeyA","\u5F80\u5DE6"],["KeyD","\u5F80\u53F3"],["KeyJ","\u4E94\u9023\u65AC"],["KeyK","\u98DB\u71D5"],["KeyL","\u7A7F\u96F2"],["Space","\u9583\u8EAB"],["KeyH","\u84C4\u529B\u7834\u52E2"],["KeyQ","\u63DB\u6B66\u8FFD\u64CA"],["KeyF","\u9396\u5B9A\u76EE\u6A19"],["KeyR","\u5207\u63DB\u76EE\u6A19"],["KeyU","\u82B1\u5D50"],["KeyI","\u843D\u96F7"],["KeyO","\u5343\u672C\u6AFB"],["KeyX","\u91CD\u7F6E\u7DF4\u7FD2"],["KeyC","\u5207\u63DB\u8996\u89D2"],["KeyV","\u5168\u666F"],["KeyN","\u91CD\u7F6E\u8996\u89D2"],["KeyG","\u8D8A\u80A9\u56DE\u7738"],["KeyE","\u8FD1\u8EAB\u8655\u6C7A"],["KeyT","\u6230\u9B25\u63D0\u793A"],["KeyM","\u975C\u97F3"]],bs=xc.map(([n])=>n),km={Space:"\u7A7A\u767D\u9375",ArrowUp:"\u2191",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowDown:"\u2193",ShiftLeft:"\u5DE6 Shift",ShiftRight:"\u53F3 Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"=",Backslash:"\\"},Bm=n=>typeof n=="string"&&(/^Key[A-Z]$/.test(n)||Object.hasOwn(km,n)),gc=n=>km[n]??n.slice(3);function yc(n){let e=bs.map(i=>n?.[i]??i);for(let i of["KeyG","KeyE"])if(n&&n[i]==null&&e.filter(s=>s===i).length>1){let s=bs.find(r=>!e.includes(r));s&&(e[bs.indexOf(i)]=s)}let t=e.every(Bm)&&new Set(e).size===e.length;return Object.fromEntries(bs.map((i,s)=>[i,t?e[s]:i]))}function zm(n,e,t){if(!Bm(t)||!bs.includes(e))return!1;let i=bs.find(s=>n[s]===t);return i&&(n[i]=n[e]),n[e]=t,!0}function pf(n,e){return bs.find(t=>n[t]===e)??(bs.includes(e)?"":e)}var jy=["A","B","X","Y","LB","RB","LT","RT","View","Start","L3","R3","\u5341\u5B57\u4E0A","\u5341\u5B57\u4E0B","\u5341\u5B57\u5DE6","\u5341\u5B57\u53F3"],ff=["Space","KeyL","KeyJ","KeyK","KeyQ","KeyH","KeyF","KeyU","Tab","Escape","KeyN","KeyV","KeyI","KeyC","KeyR","KeyO"],df=Object.fromEntries(ff.map((n,e)=>[n,jy[e]]));df.KeyE="R3";var Jy=/\b(?:WASD|Space|Tab|Esc|[A-Z])\b|空白鍵/g;function Fa(n,e=!1){let t=["KeyW","KeyA","KeyS","KeyD"].map(r=>gc(n[r])),s={WASD:e?"\u5DE6\u6416\u687F":t.join("")==="WASD"?"WASD":t.join(" "),Tab:e?"View":"Tab",Esc:e?"Start":"Esc"};for(let r of bs){let o=e&&df[r]?df[r]:gc(n[r]);s[gc(r)]=o,r==="Space"&&(s.Space=e?o:n[r]==="Space"?"Space":o)}return r=>r.replace(Jy,o=>s[o]??o)}function Gm(n,e,t=""){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u9375\u76E4\u914D\u7F6E</h2><div class="keys">'+xc.map(([s,r])=>'<button data-action="bind-'+s+'" class="'+(s===e?"active":"")+'"><span>'+r+"</span><kbd>"+(s===e?"\u6309\u65B0\u6309\u9375":gc(n[s]))+"</kbd></button>").join("")+'</div><p class="controlHint">'+(t||(e?"\u6309\u4E00\u500B\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001\u7A7A\u767D\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002Esc \u53D6\u6D88\u3002":"\u9EDE\u9078\u6307\u4EE4\u5F8C\u6309\u65B0\u6309\u9375\u3002\u6307\u5B9A\u5DF2\u4F7F\u7528\u7684\u6309\u9375\u6642\uFF0C\u5169\u9805\u6703\u4E92\u63DB\u3002"))+'</p><small>Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u66AB\u505C\u3000\xB7\u30001 \u81F3 3 \u9078\u5361\u3000\xB7\u3000\u62D6\u66F3\u6ED1\u9F20\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E</small><div class="commands"><button data-action="defaultKeys">\u9084\u539F\u9810\u8A2D</button><button data-action="padGuide">\u624B\u628A\u8AAA\u660E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button></div>'}function Hm(){return'<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u64CD\u4F5C</small><h2>\u6A19\u6E96\u624B\u628A</h2><p>\u63A5\u4E0A\u624B\u628A\u4E26\u6309\u4E00\u4E0B\u6309\u9215\uFF0C\u64CD\u4F5C\u63D0\u793A\u6703\u96A8\u8F38\u5165\u88DD\u7F6E\u5207\u63DB\u3002</p><div class="padHelp">'+[["\u5DE6\u6416\u687F","\u79FB\u52D5"],["\u53F3\u6416\u687F","\u5DE6\u53F3\u8F49\u5411\u3001\u4E0A\u4E0B\u8ABF\u6574\u93E1\u982D"],["X \uFF0F Y \uFF0F B","\u9023\u65AC\u3001\u98DB\u71D5\u3001\u7A7F\u96F2"],["A","\u9583\u8EAB"],["LB \uFF0F RB","\u63DB\u6B66\u3001\u84C4\u529B\u7834\u52E2"],["LT \uFF0F \u5341\u5B57\u5DE6","\u9396\u5B9A\u3001\u5207\u63DB\u76EE\u6A19"],["RT \uFF0F \u5341\u5B57\u4E0A\uFF0F\u53F3","\u82B1\u5D50\u3001\u843D\u96F7\u3001\u5343\u672C\u6AFB"],["\u5341\u5B57\u4E0B \uFF0F R3 \uFF0F L3","\u5207\u63DB\u8996\u89D2\u3001\u8655\u6C7A\u6216\u5168\u666F\u3001\u91CD\u7F6E"],["View \uFF0F Start","\u6230\u8853\u5716\u3001\u66AB\u505C"],["\u9078\u55AE","\u5341\u5B57\u9375\u9078\u64C7\uFF0CA \u78BA\u5B9A\uFF0CB \u8FD4\u56DE"]].map(([e,t])=>"<div><b>"+e+"</b><span>"+t+"</span></div>").join("")+'</div><p>\u6309\u9375\u540D\u7A31\u4EE5\u6A19\u6E96\u914D\u7F6E\u70BA\u6E96\u3002\u6F14\u6B66\u5834\u7528\u65B9\u5411\u9375\u5207\u63DB\u62DB\u5F0F\u8207\u89D2\u8272\u3002View \u5207\u63DB\u6F14\u6B66\u5834\u8207\u7ACB\u7E6A\u5C0D\u7167\u3002</p><button data-action="keys">\u9375\u76E4\u914D\u7F6E</button><button data-action="settingsBack" class="primary">\u5B8C\u6210</button>'}function Om(n,e){let t=Math.hypot(n,e);if(!Number.isFinite(t)||t<.19)return[0,0];let i=Math.min(1,(t-.19)/.73)/t;return[n*i,e*i]}function Vm(n){let e=[],t=!1,i=!1,s=null,r=null,o=!1;function a(){s?.classList.remove("padFocus"),s=null,r=null}function l(f,d){a(),f&&(s=f,r=d,f.classList.add("padFocus"),f.focus({preventScroll:!0}),f.scrollIntoView({block:"nearest",inline:"nearest"}))}function c({panel:f,mode:d,cancel:p},g){if(d==="atelier"){let v={0:"breath",1:"leave",2:"faceMood",3:"spin",4:"split",5:"match",6:"lens0",7:"lens2",8:"moves",9:"leave",10:"match",11:"wipe",12:"lens0",13:"lens2"};for(let S of g)if(S===14||S===15){let M=Array.from(f.querySelectorAll(".framing button")),b=M.findIndex(_=>_.getAttribute("aria-pressed")==="true");M[(b+(S===14?-1:1)+M.length)%M.length].click()}else if(v[S]&&(f.querySelector("#"+v[S]).click(),[1,8,9].includes(S)))break;return}if(d==="dojo"){if(f.querySelector(".photoPanel")){g.includes(0)&&f.querySelector("#saveShot").click(),(g.includes(1)||g.includes(9))&&p();return}let v={0:"playback",1:"back",2:"pole",3:"series",4:"slow",5:"training",6:"portrait",7:"fullShot",10:"clean",8:"toSitting",9:"back",14:"prev",15:"next"};for(let S of g)if(S===12||S===13){let M=f.querySelector("#subject");M.selectedIndex=(M.selectedIndex+(S===12?-1:1)+M.options.length)%M.options.length,M.dispatchEvent(new Event("change"))}else if(v[S]){let M=f.querySelector("#"+v[S]);M&&!M.hidden&&M.click()}return}if(g.includes(1)||g.includes(9)||d==="chart"&&g.includes(8)){p();return}let m=f.firstElementChild,x=Array.from(f.querySelectorAll("button:not(:disabled),select,input[type=range]")).filter(v=>v.getClientRects().length);if(x.length){(r!==m||!x.includes(s))&&l(x.find(v=>v.classList.contains("primary"))||x[0],m);for(let v of g){if(v===0){s?.tagName==="BUTTON"&&s.click();return}if(![12,13,14,15].includes(v))continue;let S=v===12||v===14?-1:1;v>=14&&s.tagName!=="BUTTON"?(s.tagName==="SELECT"?s.selectedIndex=(s.selectedIndex+S+s.options.length)%s.options.length:s.value=+s.value+.05*S,s.dispatchEvent(new Event("input",{bubbles:!0}))):l(x[(x.indexOf(s)+S+x.length)%x.length],m)}}}function h(f,d){let p={x:0,z:0,held:!1},g;try{g=Array.from(n()||[]).find(y=>y&&y.connected!==!1&&y.mapping==="standard")}catch{return p}if(!g)return t&&(e[5]&&f.release(),i&&f.mode==="play"&&f.pause(),u(!1)),e=[],t=!1,p;t=!0;let m=ff.map((y,w)=>!!g.buttons[w]?.pressed||g.buttons[w]?.value>.56),x=m.flatMap((y,w)=>y&&!e[w]?[w]:[]),v=e[5];e=m,f.mode!=="play"&&m[2]&&(o=!0),m[2]||(o=!1),v&&!m[5]&&f.mode==="play"&&f.release();let[S,M]=Om(g.axes[0],g.axes[1]),[b,_]=Om(g.axes[2],g.axes[3]);if((x.length||(f.mode==="play"||f.mode==="atelier")&&(S||M||b||_))&&u(!0),!i)return p;if(f.mode!=="play")return f.mode==="atelier"&&(S||M||b||_)&&f.portrait(b,_,S,M,d),c(f,x),p;if(a(),x.includes(9))return f.pause(),p;if(f.bench)return p;if(x.includes(8)&&f.story)return f.action("Tab"),p;for(let y of x)y!==8&&y!==9&&f.action(ff[y]);return(b||_)&&f.look(b*d*2.61,_*d*.65),{x:S,z:M,held:m[2]&&!o}}function u(f){f||a(),i=f}return{read:h,setActive:u,get active(){return i}}}var Wm=[["\u96F7\u9706\u63DB\u6B66","\u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u63DB\u6B66\u8FFD\u64CA\u547D\u4E2D 5 \u6B21",5],["\u8D64\u6A4B\u5D29\u58C1","\u5F15\u5C0E\u7384\u5CB3\u649E\u65B7\u4E00\u6839\u91D1\u8272\u6A4B\u67F1",1],["\u70FD\u706B\u7121\u8072","\u5165\u57CE\u524D\u7184\u6EC5\u5DE6\u53F3\u5169\u5EA7\u70FD\u706B",2],["\u96D9\u8DEF\u5947\u8972","\u622A\u65B7\u6771\u8DEF\u7BAD\u96E8\uFF0C\u8B77\u9001\u897F\u8DEF\u88DC\u7D66\u5175",2],["\u6BEB\u91D0\u4E4B\u9593","\u5B8C\u6210 3 \u6B21\u5B8C\u7F8E\u9583\u907F",3],["\u7834\u9663\u5148\u92D2","\u4EE5\u84C4\u529B\u7834\u52E2\u547D\u4E2D 5 \u6B21",5]],Oa=()=>({cuts:0,links:0,heavy:0,breaks:0,manual:0,assist:0,incoming:0,injuries:0,rests:0});function Qs(n){if(n.kind!==1||!n.siege)return null;let e=n.siege,t=e.order;if(!Number.isInteger(t)||!Wm[t])return null;let[i,s,r]=Wm[t],o=n.ledger,a=Math.min(r,[o.links,e.wrecked.filter(Boolean).length,e.flames.filter(h=>!h).length,+e.east+ +e.west,n.perfectCount,o.heavy][t]),l=a>=r,c=!l&&(n.modal==="win"||t===1&&e.bridgeWin||t===2&&e.region===5||t===3&&(e.failed||e.region>2));return{title:i,description:s,current:a,target:r,complete:l,missed:c,bonus:l?2:0}}function Rr(n,e=!1){let t=Qs(n);if(!t)return"";let{title:i,current:s,target:r,complete:o,missed:a,description:l}=t,c=o?"\u9054\u6210":a?"\u672A\u9054\u6210":s+" \uFF0F "+r;return"\u8ECD\u4EE4\u3000"+i+"\u3000\u30FB\u3000"+c+(e?"\u3000\u3000"+l+"\u3000\uFF08\u901A\u95DC +2 \u935B\u7389\uFF09":"")}function vo(n){return!n.story||n.modal!=="win"?0:n.kind===0?1:3+n.relics.length+(Qs(n)?.bonus??0)}function Xm(n){if(n.kind!==1||n.siege.notified||n.modal)return;let e=Qs(n);!e||!e.complete||(n.siege.notified=!0,n.sound("pickup",null,1.02,1.04),n.transmit("order",{title:e.title}))}function qm(n){let e=n.ledger,t=n.siege;return e.injuries&&n.wound?.key==="counter"?"\u7DBE\u4E43\u53CD\u67B6\u6642\u505C\u5200\uFF0C\u7B49\u5979\u9732\u51FA\u7834\u7DBB\u5F8C\u518D\u63A5\u7A7F\u96F2\u3002":n.wound?.key==="charge"?"\u8B93\u91D1\u8272\u6A4B\u67F1\u5728\u8EAB\u5F8C\uFF0C\u7384\u5CB3\u649E\u4F86\u6642\u6309\u5074\u65B9\u5411\u52A0\u7A7A\u767D\u9375\u3002":n.kind===1&&t.region>=3&&!t.east?"\u4E0B\u6B21\u5148\u62FF\u4E0B\u6771\u5074\u7BAD\u6A13\uFF0C\u8D64\u6A4B\u6C7A\u9B25\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":n.kind===1&&t.region>=3&&!t.west?"\u4E0B\u6B21\u9032\u897F\u5074\u7CE7\u9053\uFF0C\u8B77\u9001\u88DC\u7D66\u5175\u5230\u6A4B\u982D\u53EF\u4EE5\u591A\u9078\u4E00\u4EF6\u5BF6\u7269\u3002":n.kind===1&&t.region===5&&t.flames.some(Boolean)?"\u5148\u53BB\u5EAD\u9662\u7184\u6EC5\u5169\u8655\u70FD\u706B\uFF0C\u7DBE\u4E43\u5C31\u7121\u6CD5\u53EC\u63F4\u3002":e.links<3?"\u8A66\u8A66\u7A7F\u96F2\u547D\u4E2D\u5F8C\u6309 Q\u3002\u8599\u5200\u6703\u5C07\u6575\u4EBA\u62C9\u56DE\u8EAB\u908A\uFF0C\u518D\u6309 J \u6A6B\u6383\u3002":e.heavy===0?"\u6309\u4F4F H \u81F3\u51FA\u73FE\u91D1\u5149\u518D\u653E\u958B\uFF0C\u4E00\u64CA\u5C31\u80FD\u6253\u7834\u8DB3\u8F15\u7684\u5927\u76FE\u3002":n.perfectCount?n.kind===1&&n.modal==="win"&&n.manual!==2?"\u4E0B\u6B21\u5E36\u6727\u6708\u5200\u8B5C\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u8FFD\u52A0\u6708\u5F27\u3002":"\u642D\u914D\u5929\u96F7\u8207\u75BE\u98A8\uFF0C\u7A7F\u96F2\u547D\u4E2D\u5F8C\u63A5 J \u5F15\u7206\u96F7\u5370\u3002":"\u7D05\u5149\u5373\u5C07\u586B\u6EFF\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u5B8C\u7F8E\u9583\u907F\u5F8C\u6309 J \u5C45\u5408\u3002"}var Ym="sakura-chronicle-1",Km=2,Zm={fx:.86,ambient:.44,music:.54,quality:1,muted:!1,flash:1,cinema:1,shake:.77,hints:!0,aids:!0,overShoulder:!0,nearCamera:!1,leftShoulder:!1},$y=(n,e,t)=>Math.min(t,Math.max(e,n)),sn=(n,e=1e9)=>Number.isInteger(n)&&n>=0&&n<=e,Cr=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(t),vc=n=>typeof n=="string"&&n.length<100&&!/[<>]/.test(n),_c=(n,e)=>e.every(t=>Number.isFinite(n?.[t]));function Qy(n,e){if(!n||n.kind!==1||n.story!==!0||!sn(n.level)||n.level<1||!sn(n.hp)||!n.hp||!Array.isArray(n.enemies)||n.enemies.length>300||!vc(n.checkpointName)||!_c(n,["x","z","t","seed","xp","extraLife","face","kills"])||!Cr(n.up,8,s=>sn(s))||!Cr(n.auto,4,Number.isFinite)||!Cr(n.cooldowns,8,Number.isFinite)||!sn(n.manual,2)||!sn(n.difficulty,2)||!sn(n.weapon,1)||!["","duel"].includes(n.modal)||!Array.isArray(n.relics)||n.relics.some(s=>!sn(s,5))||n.relics.length>2||!["after","ground","fallen","projectiles"].every(s=>Array.isArray(n[s])&&n[s].length<1024))return null;let t=structuredClone(n),i=t.siege;if(!["fork","bridge","gengaku","toYard","yard","ayano"].includes(i?.phase)||!_c(i,["front","rear","arrows","start","wave"])||!sn(i.region,5)||!sn(i.challenge,2)||!Cr(i.flames,2,s=>typeof s=="boolean")||!Cr(i.seals,2,Number.isFinite)||!Array.isArray(i.drops)||i.order!==void 0&&!sn(i.order,5)||t.ledger&&!Object.keys(Oa()).every(s=>sn(t.ledger[s],Number.MAX_SAFE_INTEGER))||t.modal==="duel"&&!t.enemies.some(s=>s?.kind>=6&&s.hp>0))return null;t.wound&&!vc(t.wound.name)&&(t.wound=null);for(let s of t.enemies){if(!s||!sn(s.kind,7)||!_c(s,["id","hp","maxHp","x","z","y","angle","speed","walk","delay","vx","vy","vz"])||s.action&&(!Object.hasOwn(fo,s.action.key)||!vc(s.action.name)))return null;e&&(s.exposed=0,s.relocate=0,s.drift=0,s.automatic=0)}if(e&&(Object.assign(i,{targets:[],escort:[-23,-87],escortTime:0,escortStep:0,retaking:!1,patrol:0,held:1,wall:!1,wrecked:[!1,!1,!1,!1]}),i.phase==="fork"&&!i.east))for(let[s,r]of[[18,-81],[21,-95]])mo(i,"engine",s,r,804,"\u7BAD\u8ECA");return!Cr(i.wrecked,4,s=>typeof s=="boolean")||!Cr(i.escort,2,Number.isFinite)||!Array.isArray(i.targets)||i.targets.length>2||i.targets.some(s=>!_c(s,["x","z","hp","maxHp"])||!["drum","gate","engine"].includes(s.type)||!vc(s.label))?null:t}function bc(n){let e={};try{e=JSON.parse(n||"{}")||{}}catch{}let t={version:Km,course:0,wins:0,short:0,best:0,ore:0,found:[],medals:[],manual:0,difficulty:1,settings:{...Zm},keys:yc(e.keys),checkpoint:null,forge:0};for(let i of["wins","short","best","ore"])sn(e[i])&&(t[i]=e[i]);sn(e.course,2)&&(t.course=e.course),sn(e.difficulty,2)&&(t.difficulty=e.difficulty),sn(e.manual,2)&&(e.manual!==2||t.wins)&&(t.manual=e.manual),sn(e.forge,6)&&(t.forge=e.forge);for(let[i,s]of Object.entries(Zm)){let r=e.settings?.[i];typeof r==typeof s&&(t.settings[i]=typeof s=="number"?$y(r,i==="quality"?.55:0,1):r)}for(let i of["found","medals"])Array.isArray(e[i])&&(t[i]=[...new Set(e[i].filter(s=>sn(s,i==="found"?5:2)))]);return(e.version===1||e.version===Km)&&(t.checkpoint=Qy(e.checkpoint,e.version===1)),t}var Mc=class{constructor(e){this.storage=e;try{this.data=bc(e.getItem(Ym));let t=Number(e.getItem("sakuraBest"));sn(t)&&(this.data.best=Math.max(this.data.best,t)),this.available=!0}catch{this.data=bc(),this.available=!1}}save(){try{this.storage.setItem(Ym,JSON.stringify(this.data)),this.available=!0}catch{this.available=!1}}checkpoint(e){e.checkpointDue=!1,this.data.checkpoint=e.snapshot(),this.save()}result(e){if(e.settled)return;e.settled=!0;let t=this.data;e.course&&e.modal==="win"&&(t.course=Math.max(t.course,e.course.expert?2:1)),e.kind===2&&(t.best=Math.max(t.best,e.kills)),e.story&&e.modal==="win"&&(e.kind===0?(t.short++,t.ore+=1):(t.wins++,t.ore+=vo(e),t.checkpoint=null,e.t<540&&!t.medals.includes(0)&&t.medals.push(0),e.perfectCount>=3&&!t.medals.includes(1)&&t.medals.push(1),!e.siege.flames.some(Boolean)&&!t.medals.includes(2)&&t.medals.push(2))),this.save()}};var jm="sakura-kasumi/progress",gf=4*1024*1024;function ev(n){return JSON.stringify({kind:jm,format:1,data:n})}var tv=/^[a-zA-Z][a-zA-Z0-9]*$/;function mf(n,e=0){return e>15?!1:n===null||typeof n=="boolean"?!0:typeof n=="number"?Number.isFinite(n)&&Math.abs(n)<=Number.MAX_SAFE_INTEGER:typeof n=="string"?n.length<200&&!/[<>&]/.test(n):Array.isArray(n)?n.length<=2048&&n.every(t=>mf(t,e+1)):Object.keys(n).every(t=>tv.test(t)&&!Object.hasOwn(Object.prototype,t)&&!["prototype","constructor"].includes(t)&&mf(n[t],e+1))}var nv=new Set("kind story bench practice trial manual difficulty seed enemies projectiles ground after fallen nextId x z face t mx mz air walk hp extraLife hurt level xp kills combo best strikes last chain lastMove prior cooldowns up auto weapon shift charge queuedSwap relay perfect perfectCount inv evadeUntil target relics rankAt nextLevel offer notice message caption move buffer attackGap bowGap modal dead stop damage ledger checkpointDue checkpointName siege huntAt hunts claimHunt tutorial foot dodgeStart lastInput lastDamage lastConfirmed guardAt guardId wound blowAngle settled".split(" "));function iv(n){return Object.keys(n).some(e=>!nv.has(e))||n.bench||n.practice||n.dead||n.settled||typeof n.message!="string"||typeof n.caption!="string"||typeof n.siege.route!="string"||!["xp","combo","best","strikes","nextId","last","prior","lastMove","target","shift","damage","walk","perfectCount","air","bowGap","attackGap","notice","inv","nextLevel"].every(e=>Number.isFinite(n[e]))||!["enemies","ground","after","projectiles","fallen"].every(e=>n[e].every(t=>t&&Number.isFinite(t.x)&&Number.isFinite(t.z)))||n.enemies.some(e=>e.action&&(!Number.isFinite(e.action.elapsed)||typeof e.action.clip!="string"))?!1:n.x>=-40&&n.x<=40&&n.z>=-250&&n.z<=20&&n.t>=0}function Jm(n){if(typeof n!="string"||n.length>gf)return null;try{let e=JSON.parse(n);if(e?.kind!==jm||e.format!==1||![1,2].includes(e.data?.version)||!mf(e.data))return null;let t=e.data;if(!["ore","best","wins","short"].every(s=>Number.isSafeInteger(t[s])&&t[s]>=0&&t[s]<=1e9)||!Array.isArray(t.found)||!Array.isArray(t.medals)||!t.settings)return null;let i=bc(JSON.stringify(t));return t.checkpoint!=null&&(!i.checkpoint||!iv(i.checkpoint))?null:i}catch{return null}}function $m(n,e){let t=n.data.settings;Object.assign(t,e.settings),Object.assign(n.data,structuredClone(e),{settings:t}),n.save()}function xf(n){return'<div class="statusLine"><span>\u6230\u5F79\u901A\u95DC <b>'+n.wins+"</b></span><span>\u935B\u7389 <b>"+n.ore+"</b></span><span>\u5BF6\u7269 <b>"+n.found.length+" \uFF0F 6</b></span><span>\u6700\u9AD8\u64CA\u7834 <b>"+n.best+"</b></span></div><p>\u6700\u8FD1\u64DA\u9EDE\u3000"+(n.checkpoint?.checkpointName||"\u5C1A\u7121\u9032\u5EA6")+"</p>"}function Qm(n){let e=new Blob([ev(n)],{type:"application/json"}),t=document.createElement("a"),i=URL.createObjectURL(e);t.href=i,t.download="Sakura-Kasumi-"+new Date().toISOString().slice(0,10)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(i),3e3)}var _o=[["\u4E94\u9023\u65AC","\u653E\u958B\u65B9\u5411\u9375\uFF0C\u6309\u4F4F J \u76F4\u5230\u7B2C\u4E94\u5200\u547D\u4E2D\u3002","\u7B2C\u4E94\u5200\u6703\u6253\u98DB\u5468\u570D\u6575\u4EBA\u3002",0],["\u6D6E\u7A7A\u8FFD\u64CA","\u6309 K \u6311\u7A7A\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u589C\u6AFB\u3002","\u642D\u914D\u6708\u8F2A\uFF0C\u53EF\u8FFD\u52A0\u7A7A\u4E2D\u8FFD\u64CA\u3002",0],["\u96F7\u5370\u7A81\u64CA","\u6309 L \u7A7F\u96F2\uFF0C\u7ACB\u523B\u6309\u4F4F J \u63A5\u56DE\u5929\u3002","\u5929\u96F7\u6703\u512A\u5148\u653B\u64CA\u88AB\u7A7F\u96F2\u6A19\u8A18\u7684\u76EE\u6A19\u3002",0],["\u63DB\u6B66\u8FFD\u64CA","J \u547D\u4E2D\u5F8C\u6309 Q\uFF0C\u8B93\u7B2C\u4E8C\u628A\u6B66\u5668\u547D\u4E2D\u3002","\u592A\u5200\u5207\u8599\u5200\u56DE\u62C9\uFF0C\u8599\u5200\u5207\u592A\u5200\u62D4\u65AC\u3002",0],["\u84C4\u529B\u7834\u76FE","\u6309\u4F4F H \u76F4\u5230\u91D1\u5149\u4EAE\u8D77\uFF0C\u518D\u653E\u958B\u547D\u4E2D\u76FE\u5175\u3002","\u6253\u7834\u67B6\u52E2\u5F8C\uFF0C\u6575\u4EBA\u77ED\u6642\u9593\u7121\u6CD5\u9632\u79A6\u3002",3],["\u9583\u8EAB\u5C45\u5408","\u9760\u8FD1\u69CD\u5175\uFF0C\u6309\u7A7A\u767D\u9375\u5F8C\u7ACB\u523B\u6309\u4F4F J \u53CD\u64CA\u3002","\u7D05\u5149\u5C07\u6EFF\u6642\u518D\u9583\u8EAB\uFF0C\u6311\u6230\u5B8C\u7F8E\u53CD\u64CA\u3002",1]];function ka(n,e=0){n.course={index:e,next:0,expert:!1},n.x=0,n.z=.54,n.face=Math.PI,n.mx=n.mz=0,n.air=0,n.inv=.36,n.hurt=0,n.charge=0,n.shift=0,n.relay=0,n.perfect=0,n.evadeUntil=0,n.cooldowns.fill(0),n.move=n.buffer=null,n.queuedSwap=!1,n.chain=0,n.prior=-1,n.lastMove=-4,n.lastConfirmed=-8,n.lastDamage=0,n.enemies.length=0;let[t,,,i]=_o[e],s=n.add(i,0,-3,"dojo");s.angle=0,s.delay=1.25,s.hp=s.maxHp=5e5,n.target=s.id,n.note("\u7B2C "+(e+1)+" \u8AB2\u3000\u30FB\u3000"+t,1.18)}function e0(n,e,t){let i=n.course;!i||i.next||[t,e.follow===1,e.follow===2,e.relay,e.id===7&&e.charge>=.98,e.follow===6][i.index]&&(i.expert=i.index===5&&n.perfect>0,i.next=n.t+1.16,n.note(i.expert?"\u6975\u610F\u3000\u30FB\u3000\u5B8C\u7F8E\u5C45\u5408":_o[i.index][0]+"\u3000\u30FB\u3000\u5B8C\u6210",1.05),n.rewardFx(n.x,n.z),n.sound("pickup",null,.83,1+.04*i.index))}function t0(n){if(!n.course.next||n.t<n.course.next)return;let e=n.course.index+1;e===_o.length?n.victory():ka(n,e)}function n0(n){let e=n.course;if(!e)return null;let[t,i,s]=_o[e.index],r=n.enemies[0],o=r&&Math.hypot(r.x-n.x,r.z-n.z)>4.2;return{title:"\u4FEE\u7DF4 "+(e.index+1)+" \uFF0F "+_o.length+"\u3000"+t,sub:e.next?"\u2713 \u547D\u4E2D\u6210\u529F":o?"\u5148\u7528 WASD \u9760\u8FD1\u5C0D\u624B\u3002":i,tip:s,progress:(e.index+ +!!e.next)/_o.length}}var yf=n=>Number(n.toFixed(2))+"%",i0=n=>Math.round(n*100)/100;function Ms(n,e=!1){let t=e?3:4;return'<i class="iconArt '+(e?"treasureIcon":"skillIcon")+'" aria-hidden="true" style="--ix:'+n%t*100/(t-1)+"%;--iy:"+Math.floor(n/t)*100+'%"></i>'}function s0(n,e){return[n.weapon?"\u8599\u5200\u56DE\u62C9\u5F8C\u63A5\u7B2C\u4E94\u6BB5\u7834\u7532\u3002":"\u6309\u4F4F J \u9023\u65AC\uFF0C\u7B2C\u4E94\u5200\u76F4\u63A5\u7834\u76FE\u3002",n.up[1]?"\u5DF2\u914D\u5929\u96F7\u3000\xB7\u3000L \u6A19\u8A18\u5F8C\u63A5 J \u653E\u96FB\u3002":"L \u7A81\u9032\u7559\u4E0B\u96F7\u5340\uFF0C\u8FFD\u52A0\u5929\u96F7\u53EF\u8FFD\u64CA\u3002",n.up[7]?"\u8207\u8D64\u971E\u758A\u52A0\uFF0C\u9069\u5408\u5728\u6575\u7FA4\u4E2D\u56DE\u5FA9\u3002":"H \u84C4\u529B\u9707\u788E\u6575\u5C07\u67B6\u52E2\u53EF\u56DE\u5FA9\u751F\u547D\u3002",n.up[3]?"\u8207\u971C\u74B0\u642D\u914D\uFF0C\u9583\u907F\u5F8C\u63A5 J \u51B0\u5C01\u3002":"\u6575\u62DB\u5C07\u4E2D\u6642\u6309\u7A7A\u767D\u9375\uFF0C\u6B98\u5F71\u81EA\u52D5\u9084\u64CA\u3002",n.hp<n.cap*.5?"\u7576\u524D\u9AD4\u529B\u4F4E\u65BC\u4E00\u534A\uFF0C\u7ACB\u5373\u589E\u50B7\u3002":"\u4F4E\u9AD4\u529B\u6642\u4EE5\u5967\u7FA9\u5343\u672C\u6AFB\u9006\u8F49\u6230\u5C40\u3002",n.siege?.east?"\u5C0D\u5F13\u5175\u6709\u6548\uFF0C\u9069\u5408\u57CE\u5167\u5EAD\u9662\u3002":"\u7BAD\u77E2\u843D\u4E0B\u524D\u6309\u7A7A\u767D\u9375\u518D\u63A5 J\u3002"][e]}function sv(n,e,t){let i=e%4,s=n.up[e]+t,o=n.up[i]+(e===i?t:0)>=2&&n.up[i+4]+(e===i+4?t:0)>=1;switch(e){case 0:return s?Math.min(16,(2+Math.floor(s/2))*(o?2:1))+" \u5203\u3000\xB7\u3000"+(14+10*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 1:return s?Math.min(20,2+s+(o?3:0))+" \u9AD4\u3000\xB7\u3000"+(45+30*s)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 2:return s?"\u534A\u5F91 "+i0(Math.min(18,3+.55*s)*(o?2:1))+" m":"\u672A\u88DD\u5099";case 3:return s?"\u51B0\u5C01 "+i0(Math.min(4.1,1+s*.25))+" \u79D2\u3000\xB7\u3000"+s*(o?65:15)+" \u5A01\u529B":"\u672A\u88DD\u5099";case 4:return"\u50B7\u5BB3 +"+yf(25*s);case 5:return"\u51B7\u537B\u7E2E\u77ED "+yf((1-1/(1+.14*s))*100);case 6:return"\u7BC4\u570D +"+yf(Math.min(s,12)*12);case 7:return"\u751F\u547D\u4E0A\u9650 "+(n.cap+t*20)}}function r0(n,e){let t=sv(n,e,1);return e===6&&n.up[6]>=12&&(t="\u6EA2\u51FA\u8F49\u70BA\u50B7\u5BB3 +9%"),e===2&&n.up[e]>=28&&(t="\u7206\u70B8\u5A01\u529B "+(75+25*n.up[e])),t}function o0(n,e){let t=e%4,i=n.up[t]+ +(e===t),s=n.up[t+4]+ +(e===t+4),r=n.evolved(t),o=i>=2&&s>=1,a=r?"\u5DF2\u9032\u5316":o?"\u672C\u6B21\u9032\u5316":Jt[t][1]+" "+Math.min(2,i)+"/2\u3000\uFF0B\u3000"+Jt[t+4][1]+" "+Math.min(s,1)+"/1";return'<b class="'+(o?"soon":"")+'">'+a+"</b><br>\u2726 "+Jt[t][3]+" \u30FB "+Jt[t][4]}var vf=n=>Math.floor(n).toLocaleString("en-US");function a0(n,e){let t=n.ledger,i=Math.round(100*t.manual/Math.max(1,t.manual+t.assist)),s=[["\u4E94\u9023\u65AC\u6536\u5C3E",t.cuts],["\u63DB\u6B66\u8FFD\u64CA",t.links],["\u6EFF\u84C4\u529B\u547D\u4E2D",t.heavy],["\u64CA\u788E\u67B6\u52E2",t.breaks],["\u53D7\u64CA\u6B21\u6578",t.injuries],["\u627F\u53D7\u50B7\u5BB3",t.incoming]],r=n.up.map((c,h)=>{let u=h<4&&n.evolved(h);return c?'<span class="'+(u?"evolved":"")+'">'+Ms(h)+(u?Jt[h][3]:Jt[h][1])+"\u3000"+c+"</span>":""}).join("")+n.relics.map(c=>'<span class="evolved">'+Ms(c,!0)+ri[c][0]+"</span>").join(""),o=Rr(n,!0),a=n.modal==="loss"?"\u6230\u6557":"\u52DD\u5229",l=vo(n);return"<small>"+Tr[n.kind]+"\u3000\uFF0F\u3000"+Pa[n.difficulty]+(n.kind===1?"\u3000\uFF0F\u3000"+wr[n.siege.challenge][0]:"")+'</small><h2>\u6230\u9B25\u7D00\u9304</h2><div class="reportGrid"><div><h3>\u5200\u6CD5</h3><dl>'+s.map(([c,h])=>"<dt>"+c+"</dt><dd>"+vf(h)+"</dd>").join("")+'</dl><div class="damageBar"><i style="width:'+i+'%"></i></div><p>\u624B\u52D5\u5200\u6280\u3000'+vf(t.manual)+"<br>\u81EA\u52D5\u6B66\u5668\u8207\u8FFD\u64CA\u3000"+vf(t.assist)+"</p></div><div><h3>"+a+"\u6642\u7684\u914D\u88DD\u3000<span>Lv. "+n.level+'</span></h3><div class="loadout">'+(r||"\u5C1A\u672A\u5F37\u5316")+"</div>"+(n.wound?"<p>\u6700\u8FD1\u53D7\u64CA\u3000"+n.wound.name+"\u3000\u2212"+n.wound.amount+"</p>":"")+"<small>\u4E0B\u6B21\u51FA\u9663</small><p>"+qm(n)+"</p></div></div>"+(o?'<div class="commission">'+o+"</div>":"")+'<div class="reportActions">'+(l?"<em>\u935B\u7389\u5408\u8A08\u3000+"+l+"</em>":"")+e("closeReport","\u8FD4\u56DE\u7D50\u7B97\u3000Esc",!0)+"</div>"}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tg=0,rd=1,ng=2;var Zr=1,ig=2,sa=3,cs=0,ln=1,Et=2,jr=0,hr=1,dn=2,od=3,ad=4,sg=5;var Jr=100,rg=101,og=102,ag=103,lg=104,cg=200,hg=201,ug=202,fg=203,ld=204,cd=205,dg=206,pg=207,mg=208,gg=209,xg=210,yg=211,vg=212,_g=213,bg=214,sh=0,rh=1,oh=2,zo=3,ah=4,lh=5,ch=6,hh=7,hd=0,Mg=1,Sg=2,hs=0,ud=1,fd=2,dd=3,pd=4,md=5,gd=6,xd=7,jf="attached",wg="detached",yd=300,ks=301,ur=302,Tl=303,Al=304,ns=1e3,li=1001,Go=1002,Ft=1003,ra=1004;var El=1005;var on=1006,Ih=1007;var us=1008;var Hn=1009,vd=1010,_d=1011,oa=1012,Ph=1013,ei=1014,_n=1015,ki=1016,Lh=1017,Nh=1018,$r=1020,bd=35902,Md=35899,Sd=1021,wd=1022,Vn=1023,is=1026,fs=1027,Dh=1028,Uh=1029,fr=1030,Fh=1031;var Oh=1033,Rl=33776,Cl=33777,Il=33778,Pl=33779,kh=35840,Bh=35841,zh=35842,Gh=35843,Hh=36196,Vh=37492,Wh=37496,Xh=37488,qh=37489,Ll=37490,Yh=37491,Kh=37808,Zh=37809,jh=37810,Jh=37811,$h=37812,Qh=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,lu=36492,cu=36494,hu=36495,uu=36283,fu=36284,Nl=36285,du=36286,pu=2200,Tg=2201,Ag=2202,Or=2300,kr=2301,nh=2302,Jf=2303,Ur=2400,Fr=2401,el=2402,mu=2500,Eg=2501,Td=0,Dl=1,aa=2,Rg=3200;var Ul=0,Cg=1,Bs="",jt="srgb",On="srgb-linear",tl="linear",It="srgb";var ih=7680;var Ig=519,Pg=512,Lg=513,Ng=514,Ad=515,Dg=516,Ug=517,Ed=518,Rd=519,Cd=35044,Qr=35048;var Id="300 es",ci=2e3,Ho=2001;function rv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ov={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ov.Float16Array=Float16Array);function av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fg(){let n=Vo("canvas");return n.style.display="block",n}var l0={},Wo=null;function nl(...n){let e="THREE."+n.shift();Wo?Wo("log",e,...n):console.log(e,...n)}function Og(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Og(n);let e="THREE."+n.shift();if(Wo)Wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Og(n);let e="THREE."+n.shift();if(Wo)Wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hi(...n){let e=n.join(" ");e in l0||(l0[e]=!0,Ge(...n))}function kg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bg={[sh]:sh,[oh]:ch,[ah]:ah,[zo]:lh,[rh]:rh,[ch]:oh,[hh]:hh,[lh]:zo},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c0=1234567,$a=Math.PI/180,Br=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Pd(n,e){return(n%e+e)%e}function lv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cv(n,e,t){return n!==e?(t-n)/(e-n):0}function Qa(n,e,t){return(1-t)*n+t*e}function hv(n,e,t,i){return Qa(n,e,1-Math.exp(-t*i))}function uv(n,e=1){return e-Math.abs(Pd(n,e*2)-e)}function fv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mv(n,e){return n+Math.random()*(e-n)}function gv(n){return n*(.5-Math.random())}function xv(n){n!==void 0&&(c0=n);let e=c0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yv(n){return n*$a}function vv(n){return n*Br}function _v(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Fl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Vt={DEG2RAD:$a,RAD2DEG:Br,generateUUID:ds,clamp:lt,euclideanModulo:Pd,mapLinear:lv,inverseLerp:cv,lerp:Qa,damp:hv,pingpong:uv,smoothstep:fv,smootherstep:dv,randInt:pv,randFloat:mv,randFloatSpread:gv,seededRandom:xv,degToRad:yv,radToDeg:vv,isPowerOfTwo:_v,ceilPowerOfTwo:bv,floorPowerOfTwo:Fl,setQuaternionFromProperEuler:Mv,normalize:Nd,denormalize:Ld},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);x=Math.sin(x*v)/S,a=Math.sin(a*v)/S,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_f=new O,h0=new yt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],g=s[0],m=s[3],x=s[6],v=s[1],S=s[4],M=s[7],b=s[2],_=s[5],y=s[8];return r[0]=o*g+a*v+l*b,r[3]=o*m+a*S+l*_,r[6]=o*x+a*M+l*y,r[1]=c*g+h*v+u*b,r[4]=c*m+h*S+u*_,r[7]=c*x+h*M+u*y,r[2]=f*g+d*v+p*b,r[5]=f*m+d*S+p*_,r[8]=f*x+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bf.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bf.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bf=new et,u0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let n={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Bo(s.r),s.g=Bo(s.g),s.b=Bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[On]:{primaries:e,whitePoint:i,transfer:tl,toXYZ:u0,fromXYZ:f0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:It,toXYZ:u0,fromXYZ:f0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var ht=Sv();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bo,uh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bo===void 0&&(bo=Vo("canvas")),bo.width=e.width,bo.height=e.height;let s=bo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=bo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cs(t[i]/255)*255):t[i]=Cs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wv=0,Xo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mf(s[o].image)):r.push(Mf(s[o]))}else r=Mf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Tv=0,Sf=new O,an=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,r=on,o=us,a=Vn,l=Hn,c=n.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=ds(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=yd;an.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,b=(x+1)/2,_=(h+f)/4,y=(u+g)/4,w=(p+m)/4;return S>M&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=y/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=w/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=y/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},il=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,g,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Mo.setFromMatrixColumn(e,0).length(),r=1/Mo.setFromMatrixColumn(e,1).length(),o=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Av,e,Ev)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),er.crossVectors(i,Kn),er.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),er.crossVectors(i,Kn)),er.normalize(),Sc.crossVectors(Kn,er),s[0]=er.x,s[4]=Sc.x,s[8]=Kn.x,s[1]=er.y,s[5]=Sc.y,s[9]=Kn.y,s[2]=er.z,s[6]=Sc.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],x=i[14],v=i[3],S=i[7],M=i[11],b=i[15],_=s[0],y=s[4],w=s[8],A=s[12],I=s[1],C=s[5],R=s[9],L=s[13],N=s[2],T=s[6],F=s[10],U=s[14],B=s[3],X=s[7],W=s[11],q=s[15];return r[0]=o*_+a*I+l*N+c*B,r[4]=o*y+a*C+l*T+c*X,r[8]=o*w+a*R+l*F+c*W,r[12]=o*A+a*L+l*U+c*q,r[1]=h*_+u*I+f*N+d*B,r[5]=h*y+u*C+f*T+d*X,r[9]=h*w+u*R+f*F+d*W,r[13]=h*A+u*L+f*U+d*q,r[2]=p*_+g*I+m*N+x*B,r[6]=p*y+g*C+m*T+x*X,r[10]=p*w+g*R+m*F+x*W,r[14]=p*A+g*L+m*U+x*q,r[3]=v*_+S*I+M*N+b*B,r[7]=v*y+S*C+M*T+b*X,r[11]=v*w+S*R+M*F+b*W,r[15]=v*A+S*L+M*U+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15],v=l*d-c*f,S=a*d-c*u,M=a*f-l*u,b=o*d-c*h,_=o*f-l*h,y=o*u-a*h;return t*(g*v-m*S+x*M)-i*(p*v-m*b+x*_)+s*(p*S-g*b+x*y)-r*(p*M-g*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],v=t*a-i*o,S=t*l-s*o,M=t*c-r*o,b=i*l-s*a,_=i*c-r*a,y=s*c-r*l,w=h*g-u*p,A=h*m-f*p,I=h*x-d*p,C=u*m-f*g,R=u*x-d*g,L=f*x-d*m,N=v*L-S*R+M*C+b*I-_*A+y*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/N;return e[0]=(a*L-l*R+c*C)*T,e[1]=(s*R-i*L-r*C)*T,e[2]=(g*y-m*_+x*b)*T,e[3]=(f*_-u*y-d*b)*T,e[4]=(l*I-o*L-c*A)*T,e[5]=(t*L-s*I+r*A)*T,e[6]=(m*M-p*y-x*S)*T,e[7]=(h*y-f*M+d*S)*T,e[8]=(o*R-a*I+c*w)*T,e[9]=(i*I-t*R-r*w)*T,e[10]=(p*_-g*M+x*v)*T,e[11]=(u*M-h*_-d*v)*T,e[12]=(a*A-o*C-l*w)*T,e[13]=(t*C-i*A+s*w)*T,e[14]=(g*S-p*b-m*v)*T,e[15]=(h*b-u*S+f*v)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,g=o*h,m=o*u,x=a*u,v=l*c,S=l*h,M=l*u,b=i.x,_=i.y,y=i.z;return s[0]=(1-(g+x))*b,s[1]=(d+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+x))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(p+S)*y,s[9]=(m-v)*y,s[10]=(1-(f+g))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),l=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,h=1/a,u=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===ci)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ho)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Mo=new O,Pi=new Je,Av=new O(0,0,0),Ev=new O(1,1,1),er=new O,Sc=new O,Kn=new O,d0=new Je,p0=new yt,Is=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return d0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return p0.setFromEuler(this),this.setFromQuaternion(p0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rv=0,m0=new O,So=new yt,Ss=new Je,wc=new O,Ba=new O,Cv=new O,Iv=new yt,g0=new O(1,0,0),x0=new O(0,1,0),y0=new O(0,0,1),v0={type:"added"},Pv={type:"removed"},wo={type:"childadded",child:null},wf={type:"childremoved",child:null},Tf=!0,Af=!0,gt=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Is,i=new yt,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new et}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Tf,this.matrixWorldAutoUpdate=Af,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(g0,e)}rotateY(e){return this.rotateOnAxis(x0,e)}rotateZ(e){return this.rotateOnAxis(y0,e)}translateOnAxis(e,t){return m0.copy(e).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(g0,e)}translateY(e){return this.translateOnAxis(x0,e)}translateZ(e){return this.translateOnAxis(y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wc.copy(e):wc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Ba,wc,this.up):Ss.lookAt(wc,Ba,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),So.setFromRotationMatrix(Ss),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(v0),wo.child=e,this.dispatchEvent(wo),wo.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pv),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(v0),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Af}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Af=e}};gt.DEFAULT_UP=new O(0,1,0);var Cn=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lv={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Pd(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ef(o,r,e+1/3),this.g=Ef(o,r,e),this.b=Ef(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=zg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return ht.workingToColorSpace(Rn.copy(this),e),Math.round(lt(Rn.r*255,0,255))*65536+Math.round(lt(Rn.g*255,0,255))*256+Math.round(lt(Rn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=jt){ht.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Ir),Li.s===0&&(Li.h=Ir.h),Ir.s===0&&(Ir.h=Li.h);let i=Qa(Li.h,Ir.h,t),s=Qa(Li.s,Ir.s,t),r=Qa(Li.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Te;Te.NAMES=zg;var rl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fi=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new O,ws=new O,Rf=new O,Ts=new O,To=new O,Ao=new O,_0=new O,Cf=new O,If=new O,Pf=new O,Lf=new mt,Nf=new mt,Df=new mt,Yo=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),ws.subVectors(i,t),Rf.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(ws),l=Ni.dot(Rf),c=ws.dot(ws),h=ws.dot(Rf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Lf.setScalar(0),Nf.setScalar(0),Df.setScalar(0),Lf.fromBufferAttribute(e,t),Nf.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lf,r.x),o.addScaledVector(Nf,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),ws.subVectors(e,t),Ni.cross(ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Ni.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,i),Ao.subVectors(r,i),Cf.subVectors(e,i);let l=To.dot(Cf),c=Ao.dot(Cf);if(l<=0&&c<=0)return t.copy(i);If.subVectors(e,s);let h=To.dot(If),u=Ao.dot(If);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(To,o);Pf.subVectors(e,r);let d=To.dot(Pf),p=Ao.dot(Pf);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ao,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return _0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(_0,a);let x=1/(m+g+f);return o=g*x,a=f*x,t.copy(i).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),Ac.subVectors(this.max,za),Eo.subVectors(e.a,za),Ro.subVectors(e.b,za),Co.subVectors(e.c,za),!Uf(Nv,Eo,Ro,Co,Ac)))return!1;tr.subVectors(Ro,Eo),nr.subVectors(Co,Ro),Pr.subVectors(Eo,Co);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Pr.z,Pr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Pr.z,0,-Pr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Pr.y,Pr.x,0];return Uf(t,Eo,Ro,Co,Ac)?(Ec.crossVectors(tr,nr),t=[Ec.x,Ec.y,Ec.z],Uf(t,Eo,Ro,Co,Ac)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new O,new O,new O,new O,new O,new O,new O,new O],Di=new O,Tc=new Jn,Eo=new O,Ro=new O,Co=new O,tr=new O,nr=new O,Pr=new O,za=new O,Ac=new O,Ec=new O,Lr=new O,Nv=[1,0,0,0,1,0,0,0,1];function Uf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Lr.fromArray(n,r);let a=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var en=new O,Rc=new Oe,Dv=0,kt=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cd,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rc.fromBufferAttribute(this,t),Rc.applyMatrix3(e),this.setXY(t,Rc.x,Rc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var Ko=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zo=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uv=new Jn,Ga=new O,Ff=new O,In=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Uv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Ff)),this.expandByPoint(Ga.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fv=0,ai=new Je,Of=new gt,Io=new O,Zn=new Jn,Ha=new Jn,Qi=new O,Cc=new O,Ic=new O,Pt=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rv(e)?Zo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,Zn.min),Ic.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Ic)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Cc.addVectors(Zn.min,Ha.min),Ic.addVectors(Zn.max,Ha.max),Zn.expandByPoint(Cc),Zn.expandByPoint(Ic)):(Zn.expandByPoint(Ha.min),Zn.expandByPoint(Ha.max))}Zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qi.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(e,c),Qi.add(Io)),s=Math.max(s,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new O,l[A]=new O;let h=new O,u=new O,f=new O,d=new Oe,p=new Oe,g=new Oe,m=new O,x=new O;function v(A,I,C){c[A]=c[I]=c[C]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(m),a[I].add(m),a[C].add(m),l[A].add(x),l[I].add(x),l[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,I=S.length;A<I;++A){let C=S[A],R=C.start,L=C.count;for(let N=R,T=Math.min(e.count,R+L);N<T;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new O,b=new O,_=new O,y=new O;function w(A){_.fromBufferAttribute(s,A),y.copy(_);let I=a[A];M.copy(I),M.sub(_.multiplyScalar(_.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),b.crossVectors(y,I);let R=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,I=i.count;A<I;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=b0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=b0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function b0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Fn=new O,rr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}},kf=new O,Ov=new O,kv=new et,jn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=kf.subVectors(i,t).cross(Ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(kf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kv.getNormalMatrix(e),s=this.coplanarPoint(kf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bv=0,Pn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=hr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ld,this.blendDst=cd,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ih,this.stencilZFail=ih,this.stencilZPass=ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},or=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Po,Va=new O,Lo=new O,No=new O,Do=new Oe,Wa=new Oe,Gg=new Je,Pc=new O,Xa=new O,Lc=new O,M0=new Oe,Bf=new Oe,S0=new Oe,ss=class extends gt{constructor(e=new or){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zr(t,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new rr(i,3,0,!1)),Po.setAttribute("uv",new rr(i,2,3,!1))}this.geometry=Po,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),Gg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-No.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Nc(Pc.set(-.5,-.5,0),No,o,Lo,s,r),Nc(Xa.set(.5,-.5,0),No,o,Lo,s,r),Nc(Lc.set(.5,.5,0),No,o,Lo,s,r),M0.set(0,0),Bf.set(1,0),S0.set(1,1);let a=e.ray.intersectTriangle(Pc,Xa,Lc,!1,Va);if(a===null&&(Nc(Xa.set(-.5,.5,0),No,o,Lo,s,r),Bf.set(0,1),a=e.ray.intersectTriangle(Pc,Lc,Xa,!1,Va),a===null))return;let l=e.ray.origin.distanceTo(Va);l<e.near||l>e.far||t.push({distance:l,point:Va.clone(),uv:Yo.getInterpolation(Va,Pc,Xa,Lc,M0,Bf,S0,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Nc(n,e,t,i,s,r){Do.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wa.x=r*Do.x-s*Do.y,Wa.y=s*Do.x+r*Do.y):Wa.copy(Do),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4(Gg)}var Es=new O,zf=new O,Dc=new O,Uc=new O,Gr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zf.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Uc.copy(this.origin).sub(zf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dc),a=Uc.dot(this.direction),l=-Uc.dot(Dc),c=Uc.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zf).addScaledVector(Dc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Es.subVectors(e.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,x=i.x-o.x,v=i.y-o.y,S=i.z-o.z,M=Math.abs(l),b=Math.abs(c),_=Math.abs(h),y,w,A,I,C,R,L,N,T,F,U,B;if(M>=b&&M>=_?(A=l,R=u,T=p,B=x,l>=0?(y=c,w=h,I=f,C=d,L=g,N=m,F=v,U=S):(y=h,w=c,I=d,C=f,L=m,N=g,F=S,U=v)):b>=_?(A=c,R=f,T=g,B=v,c>=0?(y=h,w=l,I=d,C=u,L=m,N=p,F=S,U=x):(y=l,w=h,I=u,C=d,L=p,N=m,F=x,U=S)):(A=h,R=d,T=m,B=S,h>=0?(y=l,w=c,I=u,C=f,L=p,N=g,F=x,U=v):(y=c,w=l,I=f,C=u,L=g,N=p,F=v,U=x)),A===0)return null;let X=y/A,W=w/A,q=1/A,Q=I-X*R,$=C-W*R,V=L-X*T,te=N-W*T,le=F-X*B,me=U-W*B,ae=le*te-me*V,Pe=Q*me-$*le,Ke=V*$-te*Q;if(s){if(ae<0||Pe<0||Ke<0)return null}else if((ae<0||Pe<0||Ke<0)&&(ae>0||Pe>0||Ke>0))return null;let Ne=ae+Pe+Ke;if(Ne===0)return null;let Y=q*(ae*R+Pe*T+Ke*B);return(Ne>0?Y<0:Y>0)?null:this.at(Y/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},w0=new Je,Nr=new Gr,Fc=new In,T0=new O,Oc=new O,kc=new O,Bc=new O,A0=new O,E0=new O,R0=new O,zc=new Oe,Gc=new Oe,Hc=new Oe,Gf=new mt,Vc=new mt,C0=new O,Wc=new O,vt=class extends gt{constructor(e=new Pt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Vc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Gf.fromBufferAttribute(o[c],t),a?Vc.addScaledVector(Gf,u):Vc.addScaledVector(Gf.sub(i),u))}i.add(Vc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(Fc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Fc,T0)===null||Nr.origin.distanceToSquared(T0)>(e.far-e.near)**2))&&(w0.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(w0),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let _=a.getX(M),y=a.getX(M+1),w=a.getX(M+2);s=Xc(this,x,e,i,c,h,u,_,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Xc(this,o,e,i,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let _=M,y=M+1,w=M+2;s=Xc(this,x,e,i,c,h,u,_,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let v=m,S=m+1,M=m+2;s=Xc(this,o,e,i,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zv(n,e,t,i,s,r,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===cs,a),l===null)return null;Wc.copy(a),Wc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wc);return c<t.near||c>t.far?null:{distance:c,point:Wc.clone(),object:n}}function Xc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Oc),n.getVertexAttribute("position",l,kc),n.getVertexAttribute("position",c,Bc);let h=zv(n,e,t,i,Oc,kc,Bc,C0);if(h){let u=new O;Yo.getBarycoord(C0,Oc,kc,Bc,u),s&&(n.getVertexAttribute("uv",a,zc),n.getVertexAttribute("uv",l,Gc),n.getVertexAttribute("uv",c,Hc),h.uv=new Oe().addScaledVector(zc,u.x).addScaledVector(Gc,u.y).addScaledVector(Hc,u.z)),r&&(n.getVertexAttribute("uv1",a,zc),n.getVertexAttribute("uv1",l,Gc),n.getVertexAttribute("uv1",c,Hc),h.uv1=new Oe().addScaledVector(zc,u.x).addScaledVector(Gc,u.y).addScaledVector(Hc,u.z)),o&&(n.getVertexAttribute("normal",a,A0),n.getVertexAttribute("normal",l,E0),n.getVertexAttribute("normal",c,R0),h.normal=new O().addScaledVector(A0,u.x).addScaledVector(E0,u.y).addScaledVector(R0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Yo.getNormal(Oc,kc,Bc,f.normal),h.face=f,h.barycoord=u}return h}var qa=new mt,I0=new mt,P0=new mt,L0=new mt,Ya=new mt,qc=new O,Hf=new In,N0=new Je,Vf=new Gr,ol=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qc),this.boundingSphere.expandByPoint(qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hf.copy(this.boundingSphere),Hf.applyMatrix4(s),e.ray.intersectsSphere(Hf)!==!1&&(N0.copy(s).invert(),Vf.copy(e.ray).applyMatrix4(N0),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ya.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ya),i.x=Ya.x,i.y=Ya.y,i.z=Ya.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;I0.fromBufferAttribute(s.attributes.skinIndex,e),P0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qa.copy(t),t.set(0,0,0,0)):(qa.set(t.x,t.y,t.z,1),t.set(0,0,0)),qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=P0.getComponent(r);if(o!==0){let a=I0.getComponent(r);L0.copy(qa).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(L0,o)}}return t.isVector4&&(t.w=qa.w),t.applyMatrix4(this.bindMatrixInverse)}},jo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends an{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ft,h=Ft,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},D0=new Je,Gv=new Je,al=class n{constructor(e=[],t=[]){this.uuid=ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Gv;D0.multiplyMatrices(a,t[r]),D0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ar(t,e,e,Vn,_n);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new jo),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},$n=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new Je,U0=new Je,Yc=[],F0=new Jn,Hv=new Je,Ka=new vt,Za=new In,vn=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),F0.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(F0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),Za.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),U0.multiplyMatrices(i,Uo),Ka.matrixWorld=U0,Ka.raycast(e,Yc);for(let o=0,a=Yc.length;o<a;o++){let l=Yc[o];l.instanceId=r,l.object=this,t.push(l)}Yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,Dh,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new In,Vv=new Oe(.5,.5),Kc=new O,ui=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,x-p,b-v).normalize(),s[1].setComponents(c+o,d+h,x+p,b+v).normalize(),s[2].setComponents(c+a,d+u,x+g,b+S).normalize(),s[3].setComponents(c-a,d-u,x-g,b-S).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,x-m,b-M).normalize();else if(s[4].setComponents(c-l,d-f,x-m,b-M).normalize(),t===ci)s[5].setComponents(c+l,d+f,x+m,b+M).normalize();else if(t===Ho)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=Vv.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kc.x=s.normal.x>0?e.max.x:e.min.x,Kc.y=s.normal.y>0?e.max.y:e.min.y,Kc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},O0=new Je,ph=class n{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];O0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ui),i[s].setFromProjectionMatrix(O0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ui),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Jo=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mh=new O,gh=new O,k0=new Je,ja=new Gr,Zc=new In,Wf=new O,B0=new O,Hr=class extends gt{constructor(e=new Pt,t=new Jo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)mh.fromBufferAttribute(t,s-1),gh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=mh.distanceTo(gh);e.setAttribute("lineDistance",new ot(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;k0.copy(s).invert(),ja.copy(e.ray).applyMatrix4(k0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=h.getX(g),v=h.getX(g+1),S=jc(this,e,ja,l,x,v,g);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=jc(this,e,ja,l,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){let x=jc(this,e,ja,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=jc(this,e,ja,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(mh.fromBufferAttribute(a,s),gh.fromBufferAttribute(a,r),t.distanceSqToSegment(mh,gh,Wf,B0)>i)return;Wf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wf);if(!(c<e.near||c>e.far))return{distance:c,point:B0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var z0=new O,G0=new O,ll=class extends Hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)z0.fromBufferAttribute(t,s),G0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+z0.distanceTo(G0);e.setAttribute("lineDistance",new ot(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cl=class extends Hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$o=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},H0=new Je,$f=new Gr,Jc=new In,$c=new O,hl=class extends gt{constructor(e=new Pt,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;H0.copy(s).invert(),$f.copy(e.ray).applyMatrix4(H0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let m=c.getX(p);$c.fromBufferAttribute(u,m),V0($c,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++)$c.fromBufferAttribute(u,p),V0($c,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function V0(n,e,t,i,s,r,o){let a=$f.distanceSqToPoint(n);if(a<t){let l=new O;$f.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ul=class extends an{constructor(e=[],t=ks,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vr=class extends an{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends an{constructor(e,t,i=ei,s,r,o,a=Ft,l=Ft,c,h=is,u=1){if(h!==is&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends Oi{constructor(e,t=ei,i=ks,s,r,o=Ft,a=Ft,l,c=is){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dl=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lr=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function p(g,m,x,v,S,M,b,_,y,w,A){let I=M/y,C=b/w,R=M/2,L=b/2,N=_/2,T=y+1,F=w+1,U=0,B=0,X=new O;for(let W=0;W<F;W++){let q=W*C-L;for(let Q=0;Q<T;Q++){let $=Q*I-R;X[g]=$*v,X[m]=q*S,X[x]=N,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[x]=_>0?1:-1,h.push(X.x,X.y,X.z),u.push(Q/y),u.push(1-W/w),U+=1}}for(let W=0;W<w;W++)for(let q=0;q<y;q++){let Q=f+q+T*W,$=f+q+T*(W+1),V=f+(q+1)+T*(W+1),te=f+(q+1)+T*W;l.push(Q,$,te),l.push($,V,te),B+=6}a.addGroup(d,B,A),d+=B,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pl=class n extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rs=class n extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],m=i/2,x=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){let M=new O,b=new O,_=0,y=(t-e)/i;for(let w=0;w<=r;w++){let A=[],I=w/r,C=I*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,N=L*l+a,T=Math.sin(N),F=Math.cos(N);b.x=C*T,b.y=-I*i+m,b.z=C*F,u.push(b.x,b.y,b.z),M.set(T,y,F).normalize(),f.push(M.x,M.y,M.z),d.push(L,1-I),A.push(p++)}g.push(A)}for(let w=0;w<s;w++)for(let A=0;A<r;A++){let I=g[A][w],C=g[A+1][w],R=g[A+1][w+1],L=g[A][w+1];(e>0||A!==0)&&(h.push(I,C,L),_+=3),(t>0||A!==r-1)&&(h.push(C,R,L),_+=3)}c.addGroup(x,_,0),x+=_}function S(M){let b=p,_=new Oe,y=new O,w=0,A=M===!0?e:t,I=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let N=R/s*l+a,T=Math.cos(N),F=Math.sin(N);y.x=A*F,y.y=m*I,y.z=A*T,u.push(y.x,y.y,y.z),f.push(0,I,0),_.x=T*.5+.5,_.y=F*.5*I+.5,d.push(_.x,_.y),p++}for(let R=0;R<s;R++){let L=b+R,N=C+R;M===!0?h.push(N,N+1,L):h.push(N+1,N,L),w+=3}c.addGroup(x,w,M===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ml=class n extends rs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gl=class n extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new O,M=new O,b=new O;for(let _=0;_<t.length;_+=3)d(t[_+0],S),d(t[_+1],M),d(t[_+2],b),l(S,M,b,v)}function l(v,S,M,b){let _=b+1,y=[];for(let w=0;w<=_;w++){y[w]=[];let A=v.clone().lerp(M,w/_),I=S.clone().lerp(M,w/_),C=_-w;for(let R=0;R<=C;R++)R===0&&w===_?y[w][R]=A:y[w][R]=A.clone().lerp(I,R/C)}for(let w=0;w<_;w++)for(let A=0;A<2*(_-w)-1;A++){let I=Math.floor(A/2);A%2===0?(f(y[w][I+1]),f(y[w+1][I]),f(y[w][I])):(f(y[w][I+1]),f(y[w+1][I+1]),f(y[w+1][I]))}}function c(v){let S=new O;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new O;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,b=x(v)/Math.PI+.5;o.push(M,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],M=o[v+2],b=o[v+4],_=Math.max(S,M,b),y=Math.min(S,M,b);_>.9&&y<.1&&(S<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let v=new O,S=new O,M=new O,b=new O,_=new Oe,y=new Oe,w=new Oe;for(let A=0,I=0;A<r.length;A+=9,I+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),_.set(o[I+0],o[I+1]),y.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),b.copy(v).add(S).add(M).divideScalar(3);let C=m(b);g(_,I+0,v,C),g(y,I+2,S,C),g(w,I+4,M,C)}}function g(v,S,M,b){b<0&&v.x===1&&(o[S]=v.x-1),M.x===0&&M.z===0&&(o[S]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var xh=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Dd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var W0=new O,X0=new O,Xf=new Dd,qf=new Dd,Yf=new Dd,xl=class extends xh{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(X0.subVectors(s[0],s[1]).add(s[0]),c=X0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(W0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=W0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Xf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,m),qf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,m),Yf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Xf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),qf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Xf.calc(l),qf.calc(l),Yf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Qo=class n extends gl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var os=class n extends gl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bt=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*f-o;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-v,0),g.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let S=v+c*x,M=v+c*(x+1),b=v+1+c*(x+1),_=v+1+c*x;d.push(S,M,_),d.push(M,b,_)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wr=class n extends Pt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new O,p=new Oe;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let x=r+m/i*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let g=0;g<s;g++){let m=g*(i+1);for(let x=0;x<i;x++){let v=x+m,S=v,M=v+i+1,b=v+i+2,_=v+1;a.push(S,M,_),a.push(M,b,_)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ea=class n extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],g=[],m=[];for(let x=0;x<=i;x++){let v=[],S=x/i,M=o+S*a,b=e*Math.cos(M),_=Math.sqrt(e*e-b*b),y=0;x===0&&o===0?y=.5/t:x===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let A=w/t,I=s+A*r;u.x=-_*Math.cos(I),u.y=b,u.z=_*Math.sin(I),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(A+y,1-S),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let S=h[x][v+1],M=h[x][v],b=h[x+1][v],_=h[x+1][v+1];(x!==0||o>0)&&d.push(S,M,_),(x!==i-1||l<Math.PI)&&d.push(M,b,_)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(q0(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(q0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let s in i)e[s]=i[s]}return e}function q0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ud(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Hg={clone:eo,merge:Ln},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yh=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends Xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qr=class extends Pn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vh=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_h=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Yv(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Y0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Kv(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bh=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ur,endingEnd:Ur}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fr:r=e,a=2*t-i;break;case el:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fr:o=e,l=2*i-t;break;case el:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*g+.5*p,M=d*m-d*g;for(let b=0;b!==a;++b)r[b]=x*o[h+b]+v*o[c+b]+S*o[l+b]+M*o[u+b];return r}},yl=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Mh=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sh=class extends as{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=d*f+p*2,v=u[x],S=u[x+1],M=e*f+p*2,b=h[M],_=h[M+1],y=jv(i,t,v,b,s);r[p]=Vg(y,g,S,_,m)}return r}};function Vg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Zv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Vg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Zv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ja(e.settings)&&(i.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case nh:t=this.InterpolantFactoryMethodSmooth;break;case Jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return nh;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ja(this.settings)&&(K0(this.settings.inTangents,e),K0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ja(this.settings)&&(Z0(this.settings.inTangents,e),Z0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&av(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let g=t[u+p];if(g!==t[f+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function K0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Z0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=kr;var Ps=class extends zn{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Or;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="color";var Ls=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};Ls.prototype.ValueTypeName="number";var wh=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ns=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends zn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Or;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};cr.prototype.ValueTypeName="vector";var Us=class{constructor(e="",t=-1,i=[],s=mu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ds(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push($v(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(zn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Yv(l);l=Y0(l,1,h),c=Y0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ls(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ls;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return vl;case"quaternion":return Ns;case"bool":case"boolean":return Ps;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $v(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jv(n.type);if(n.times===void 0){let i=[],s=[];Kv(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ja(n.settings)&&(t.settings={inTangents:sr(n.settings.inTangents,Float32Array),outTangents:sr(n.settings.outTangents,Float32Array)}),t}var ts={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(j0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!j0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function j0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Th=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wg=new Th,ls=class{constructor(e){this.manager=e!==void 0?e:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs={},Qf=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ts.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Rs[e]!==void 0){Rs[e].push({onLoad:t,onProgress:i,onError:s});return}Rs[e]=[],Rs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Rs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,m=new ReadableStream({start(x){v();function v(){u.read().then(({done:S,value:M})=>{if(S)x.close();else{g+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let _=0,y=h.length;_<y;_++){let w=h[_];w.onProgress&&w.onProgress(b)}x.enqueue(M),v()}},S=>{x.error(S)})}}});return new Response(m)}else throw new Qf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ts.add(`file:${e}`,c);let h=Rs[e];delete Rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete Rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo=new WeakMap,Ah=class extends ls{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Fo.get(o);u===void 0&&(u=[],Fo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Vo("img");function l(){h(),t&&t(this);let u=Fo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fo.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ts.remove(`image:${e}`);let f=Fo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Fo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Yr=class extends ls{constructor(e){super(e)}load(e,t,i,s){let r=new an,o=new Ah(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Kr=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fs=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kf=new Je,J0=new O,$0=new O,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;J0.setFromMatrixPosition(e.matrixWorld),t.position.copy(J0),$0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ho||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qc=new O,eh=new yt,es=new O,_l=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qc,eh,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,eh,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Qc,eh,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,eh,es.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ir=new O,Q0=new Oe,eg=new Oe,rn=class extends _l{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Q0,eg),t.subVectors(eg,Q0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ed=class extends na{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bl=class extends Kr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},td=class extends na{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ml=class extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gn=class extends _l{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends na{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zf=new WeakMap,Sl=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Zf.has(o)===!0?(s&&s(Zf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Zf.set(l,c),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Oo=-90,ko=1,ia=class extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Oo,ko,e,t);s.layers=this.layers,this.add(s);let r=new rn(Oo,ko,e,t);r.layers=this.layers,this.add(r);let o=new rn(Oo,ko,e,t);o.layers=this.layers,this.add(o);let a=new rn(Oo,ko,e,t);a.layers=this.layers,this.add(a);let l=new rn(Oo,ko,e,t);l.layers=this.layers,this.add(l);let c=new rn(Oo,ko,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eh=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){yt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;yt.multiplyQuaternionsFlat(e,o,e,t,e,i),yt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Fd="\\[\\]\\.:\\/",Qv=new RegExp("["+Fd+"]","g"),Od="[^"+Fd+"]",e_="[^"+Fd.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Od),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),r_=new RegExp("^"+t_+n_+i_+s_+"$"),o_=["material","materials","bones","map"],th=["__proto__","constructor","prototype"],id=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qv,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(th.includes(i)||th.includes(t.objectIndex)||th.includes(s)||th.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=id;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ch=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ur,endingEnd:Ur};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Eg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case mu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Ag;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===pu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(i?(s.endingStart=Fr,s.endingEnd=Fr):(e?s.endingStart=this.zeroSlopeAtStart?Fr:Ur:s.endingStart=el,t?s.endingEnd=this.zeroSlopeAtEnd?Fr:Ur:s.endingEnd=el),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},a_=new Float32Array(1),wl=class extends Ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;p=new Rh(Lt.create(i,d,g),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new yl(new Float32Array(2),new Float32Array(2),1,a_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Us.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=mu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Ch(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Us.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o of i.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var sd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function kd(n,e,t,i){let s=l_(i);switch(t){case Sd:return n*e;case Dh:return n*e/s.components*s.byteLength;case Uh:return n*e/s.components*s.byteLength;case fr:return n*e*2/s.components*s.byteLength;case Fh:return n*e*2/s.components*s.byteLength;case wd:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Oh:return n*e*4/s.components*s.byteLength;case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:case Gh:return Math.max(n,16)*Math.max(e,8)/4;case kh:case zh:return Math.max(n,8)*Math.max(e,8)/2;case Hh:case Vh:case Xh:case qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wh:case Ll:case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(n){switch(n){case Hn:case vd:return{byteLength:1,components:1};case oa:case _d:case ki:return{byteLength:2,components:1};case Lh:case Nh:return{byteLength:2,components:4};case ei:case Ph:case _n:return{byteLength:4,components:1};case bd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fx(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function h_(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let g=f[d],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w_=`#ifdef USE_IRIDESCENCE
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
#endif`,T_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D_=`#define PI 3.141592653589793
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
} // validated`,U_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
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
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nb=`#ifdef USE_ANISOTROPY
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
#endif`,ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ab=`PhysicalMaterial material;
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
#endif`,lb=`uniform sampler2D dfgLUT;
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
}`,cb=`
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
#endif`,hb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_b=`#if defined( USE_POINTS_UV )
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
#endif`,bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`#ifdef USE_MORPHTARGETS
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
#endif`,Eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nb=`#ifdef USE_NORMALMAP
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
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ob=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zb=`float getShadowMask() {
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
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qb=`#ifdef USE_SKINNING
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
#endif`,eM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dM=`uniform float backgroundBlurriness;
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`#include <common>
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
}`,xM=`#if DEPTH_PACKING == 3200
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
}`,yM=`#define DISTANCE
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
}`,vM=`#define DISTANCE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,SM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,EM=`#define LAMBERT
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
}`,RM=`#define MATCAP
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
}`,CM=`#define MATCAP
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
}`,IM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,LM=`#define PHONG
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
}`,NM=`#define PHONG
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
}`,DM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,OM=`#define TOON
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
}`,kM=`uniform float size;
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
}`,BM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,GM=`uniform vec3 color;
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
}`,HM=`uniform float rotation;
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
}`,VM=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:u_,alphahash_pars_fragment:f_,alphamap_fragment:d_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:g_,aomap_fragment:x_,aomap_pars_fragment:y_,batching_pars_vertex:v_,batching_vertex:__,begin_vertex:b_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:w_,bumpmap_pars_fragment:T_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:C_,color_fragment:I_,color_pars_fragment:P_,color_pars_vertex:L_,color_vertex:N_,common:D_,defaultnormal_vertex:U_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:k_,emissivemap_pars_fragment:B_,colorspace_fragment:z_,colorspace_pars_fragment:G_,envmap_fragment:H_,envmap_common_pars_fragment:V_,envmap_pars_fragment:W_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:nb,envmap_vertex:q_,fog_vertex:Y_,fog_pars_vertex:K_,fog_fragment:Z_,fog_pars_fragment:j_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:$_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:eb,lights_pars_begin:tb,lights_toon_fragment:ib,lights_toon_pars_fragment:sb,lights_phong_fragment:rb,lights_phong_pars_fragment:ob,lights_physical_fragment:ab,lights_physical_pars_fragment:lb,lights_fragment_begin:cb,lights_fragment_maps:hb,lights_fragment_end:ub,lightprobes_pars_fragment:fb,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:pb,logdepthbuf_pars_vertex:mb,logdepthbuf_vertex:gb,map_fragment:xb,map_pars_fragment:yb,map_particle_fragment:vb,map_particle_pars_fragment:_b,metalnessmap_fragment:bb,metalnessmap_pars_fragment:Mb,morphinstance_vertex:Sb,morphcolor_vertex:wb,morphnormal_vertex:Tb,morphtarget_pars_vertex:Ab,morphtarget_vertex:Eb,normal_fragment_begin:Rb,normal_fragment_maps:Cb,normal_pars_fragment:Ib,normal_pars_vertex:Pb,normal_vertex:Lb,normalmap_pars_fragment:Nb,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Ub,clearcoat_pars_fragment:Fb,iridescence_pars_fragment:Ob,opaque_fragment:kb,packing:Bb,premultiplied_alpha_fragment:zb,project_vertex:Gb,dithering_fragment:Hb,dithering_pars_fragment:Vb,roughnessmap_fragment:Wb,roughnessmap_pars_fragment:Xb,shadowmap_pars_fragment:qb,shadowmap_pars_vertex:Yb,shadowmap_vertex:Kb,shadowmask_pars_fragment:Zb,skinbase_vertex:jb,skinning_pars_vertex:Jb,skinning_vertex:$b,skinnormal_vertex:Qb,specularmap_fragment:eM,specularmap_pars_fragment:tM,tonemapping_fragment:nM,tonemapping_pars_fragment:iM,transmission_fragment:sM,transmission_pars_fragment:rM,uv_pars_fragment:oM,uv_pars_vertex:aM,uv_vertex:lM,worldpos_vertex:cM,background_vert:hM,background_frag:uM,backgroundCube_vert:fM,backgroundCube_frag:dM,cube_vert:pM,cube_frag:mM,depth_vert:gM,depth_frag:xM,distance_vert:yM,distance_frag:vM,equirect_vert:_M,equirect_frag:bM,linedashed_vert:MM,linedashed_frag:SM,meshbasic_vert:wM,meshbasic_frag:TM,meshlambert_vert:AM,meshlambert_frag:EM,meshmatcap_vert:RM,meshmatcap_frag:CM,meshnormal_vert:IM,meshnormal_frag:PM,meshphong_vert:LM,meshphong_frag:NM,meshphysical_vert:DM,meshphysical_frag:UM,meshtoon_vert:FM,meshtoon_frag:OM,points_vert:kM,points_frag:BM,shadow_vert:zM,shadow_frag:GM,sprite_vert:HM,sprite_frag:VM},Bl=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ul(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lr(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:jr});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===us&&(t.minFilter=on),new ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new vt(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ks||e.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _u(n,e,t){return new Bl(n,{minFilter:us,generateMipmaps:e,type:ki,colorSpace:On,depthBuffer:t})}function ca(n,e,t){return new Ht({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:ln,blending:jr,depthTest:!1,depthWrite:!1})}function Xg(n){return ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qg(n){return ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var WM=256,Yg=256,XM=512,Gd=class{constructor(e){this._cubeMapGenerator=new vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Fl(6/r),16),WM),a=Math.min(2*o,Yg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=_u(o,!1,!1),i.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ks||e.mapping===ur?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fl(s),Yg),XM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_u(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qM(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ms={basic:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Ln([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Ln([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Ln([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Ln([Ae.lights,Ae.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ms.physical={uniforms:Ln([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var xu={r:0,b:0,g:0},YM=new Je,dx=new et;dx.set(-1,0,0,0,1,0,0,0,1);function KM(n,e,t,i,s,r){let o=new Te(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function g(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let y=_.mapping;(y===ks||y===ur||y===Tl||y===Al)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(b):_=e.get(_)}return _}function m(b){let _=b.background,y=d.get(b);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(b,y));let w=b.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==w){let A=_.image;if(!(A&&(_.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Gd(n)),y.renderTarget=p.fromTexture(_,w,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function x(b){let _=!1,y=g(b);y===null?S(o,a):y&&y.isColor&&(S(y,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,_){let y=g(_);y&&y.isCubeTexture?(c===void 0&&(c=new vt(new lr(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:eo(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dx),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==It,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vt(new Bt(2,2),new Ht({name:"BackgroundMaterial",uniforms:eo(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,_){b.getRGB(xu,Ud(n)),t.buffers.color.setClear(xu.r,xu.g,xu.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),a=_,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:x,addToRenderList:v,dispose:M}}function ZM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,R,L,N,T){let F=!1,U=u(C,N,L,R);r!==U&&(r=U,c(r.object)),F=d(C,N,L,T),F&&p(C,N,L,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(C,R,L,N),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,R,L,N){let T=N.wireframe===!0,F=i[R.id];F===void 0&&(F={},i[R.id]=F);let U=C.isInstancedMesh===!0?C.id:0,B=F[U];B===void 0&&(B={},F[U]=B);let X=B[L.id];X===void 0&&(X={},B[L.id]=X);let W=X[T];return W===void 0&&(W=f(l()),X[T]=W),W}function f(C){let R=[],L=[],N=[];for(let T=0;T<t;T++)R[T]=0,L[T]=0,N[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,R,L,N){let T=r.attributes,F=R.attributes,U=0,B=L.getAttributes();for(let X in B)if(B[X].location>=0){let q=T[X],Q=F[X];if(Q===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function p(C,R,L,N){let T={},F=R.attributes,U=0,B=L.getAttributes();for(let X in B)if(B[X].location>=0){let q=F[X];q===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),T[X]=Q,U++}r.attributes=T,r.attributesNum=U,r.index=N}function g(){let C=r.newAttributes;for(let R=0,L=C.length;R<L;R++)C[R]=0}function m(C){x(C,0)}function x(C,R){let L=r.newAttributes,N=r.enabledAttributes,T=r.attributeDivisors;L[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),T[C]!==R&&(n.vertexAttribDivisor(C,R),T[C]=R)}function v(){let C=r.newAttributes,R=r.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==C[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function S(C,R,L,N,T,F,U){U===!0?n.vertexAttribIPointer(C,R,L,T,F):n.vertexAttribPointer(C,R,L,N,T,F)}function M(C,R,L,N){g();let T=N.attributes,F=L.getAttributes(),U=R.defaultAttributeValues;for(let B in F){let X=F[B];if(X.location>=0){let W=T[B];if(W===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let q=W.normalized,Q=W.itemSize,$=e.get(W);if($===void 0)continue;let V=$.buffer,te=$.type,le=$.bytesPerElement,me=te===n.INT||te===n.UNSIGNED_INT||W.gpuType===Ph;if(W.isInterleavedBufferAttribute){let ae=W.data,Pe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ke=W.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)x(X.location+Ne,ae.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)m(X.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Ne=0;Ne<X.locationSize;Ne++)S(X.location+Ne,Q/X.locationSize,te,q,Pe*le,(Ke+Q/X.locationSize*Ne)*le,me)}else{if(W.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)x(X.location+ae,W.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ae=0;ae<X.locationSize;ae++)S(X.location+ae,Q/X.locationSize,te,q,Q*le,Q/X.locationSize*ae*le,me)}}else if(U!==void 0){let q=U[B];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(X.location,q);break;case 3:n.vertexAttrib3fv(X.location,q);break;case 4:n.vertexAttrib4fv(X.location,q);break;default:n.vertexAttrib1fv(X.location,q)}}}}v()}function b(){A();for(let C in i){let R=i[C];for(let L in R){let N=R[L];for(let T in N){let F=N[T];for(let U in F)h(F[U].object),delete F[U];delete N[T]}}delete i[C]}}function _(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let L in R){let N=R[L];for(let T in N){let F=N[T];for(let U in F)h(F[U].object),delete F[U];delete N[T]}}delete i[C.id]}function y(C){for(let R in i){let L=i[R];for(let N in L){let T=L[N];if(T[C.id]===void 0)continue;let F=T[C.id];for(let U in F)h(F[U].object),delete F[U];delete T[C.id]}}}function w(C){for(let R in i){let L=i[R],N=C.isInstancedMesh===!0?C.id:0,T=L[N];if(T!==void 0){for(let F in T){let U=T[F];for(let B in U)h(U[B].object),delete U[B];delete T[F]}delete L[N],Object.keys(L).length===0&&delete i[R]}}}function A(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function jM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function JM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Vn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==_n&&!w&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:_}}function $M(n){let e=this,t=null,i=0,s=!1,r=!1,o=new jn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,S=v*4,M=x.clippingState||null;l.value=M,M=h(p,f,S,d);for(let b=0;b!==S;++b)M[b]=t[b];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==g;++S,M+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Kg=256,QM=3,eS=20,px=256,mx=16,tS=3,nS=new O,iS=new Te,bu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=nS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(iS));let m=new ia(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kg,Fl(e))}_fromTexture(e,t){e.mapping===ks||e.mapping===ur?this._setSize(e.image.length===0?Kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=_u(e,!1,!1),i=Math.log2(e)-QM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_u(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sS(),this._integrationMaterial=rS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(px*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function sS(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${px}u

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
	`)}function rS(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mx}},`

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
	`)}function oS(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eS}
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
	`)}function aS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Tl||d===Al)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Bl(p.height);return g.fromEquirectangularTexture(n,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Tl||d===Al,g=d===ks||d===ur;if(p||g){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new bu(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new bu(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Tl?f.mapping=ks:d===Al&&(f.mapping=ur),f}function l(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hi("WebGLRenderer: "+i+" extension not supported."),s}}}function cS(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,S=m.count>=65535?Zo:Ko,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(g!==null){let y=g.array;x=g.version;for(let w=0,A=0;w<v;w+=3){let I=y[w+0],C=y[w+1],R=y[w+2];b[A++]=I,b[A++]=C,b[A++]=C,b[A++]=R,b[A++]=R,b[A++]=I}}else{x=m.version;for(let y=0,w=0;y<v;y+=3){let A=y+0,I=y+1,C=y+2;b[w++]=A,b[w++]=I,b[w++]=I,b[w++]=C,b[w++]=C,b[w++]=A}}M.version=x;let _=r.get(p);_&&e.remove(_),r.set(p,M)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function hS(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fS(n,e,t){let i=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*b*4*u),y=new il(_,M,b,u);y.type=_n,y.needsUpdate=!0;let w=S*4;for(let I=0;I<u;I++){let C=m[I],R=x[I],L=v[I],N=M*b*4*I;for(let T=0;T<C.count;T++){let F=T*w;d===!0&&(s.fromBufferAttribute(C,T),_[N+F+0]=s.x,_[N+F+1]=s.y,_[N+F+2]=s.z,_[N+F+3]=0),p===!0&&(s.fromBufferAttribute(R,T),_[N+F+4]=s.x,_[N+F+5]=s.y,_[N+F+6]=s.z,_[N+F+7]=0),g===!0&&(s.fromBufferAttribute(L,T),_[N+F+8]=s.x,_[N+F+9]=s.y,_[N+F+10]=s.z,_[N+F+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Oe(M,b)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dS(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var pS={[ud]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[dd]:"CINEON_TONE_MAPPING",[pd]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function mS(n,e,t,i,s,r){let o=new yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vt(h,u),d=new Gn(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,v=null,S=[],M=!1,b=performance.now();this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let w=0;w<S.length;w++){let A=S[w];A.setSize&&A.setSize(_,y)}},this.setEffects=function(_){S=_,M=S.length>0&&S[0].isRenderPass===!0;let y=o.width,w=o.height;S.length>0&&a===null&&(a=new yn(y,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new yn(y,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Oi(y,w),r===!0&&(c.format=fs,c.type=$r)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<S.length;I++){let C=S[I];C.setSize&&C.setSize(y,w),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(_,y){if(m||_.toneMapping===hs&&S.length===0)return!1;if(v=y,y!==null){let w=y.width,A=y.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return M===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=hs,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=x,m=!0;let y=performance.now(),w=(y-b)/1e3;b=y;let A=o,I=a;for(let C=0;C<S.length;C++){let R=S[C];R.enabled!==!1&&(R.render(_,I,A,w),R.needsSwap!==!1&&(A=I,I=I===a?l:a))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,u.defines={},ht.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let C=pS[g];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(v),_.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var gx=new an,xx=new Oi(1,1),yx=new fl(1),vx=new il,_x=new dh,bx=new ul,Zg=[],jg=[],Jg=new Float32Array(16),$g=new Float32Array(9),Qg=new Float32Array(4);function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Zg[s];if(r===void 0&&(r=new Float32Array(s),Zg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Su(n,e){let t=jg[e];t===void 0&&(t=new Int32Array(e),jg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function _S(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Qg.set(i),n.uniformMatrix2fv(this.addr,!1,Qg),hn(t,i)}}function bS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;$g.set(i),n.uniformMatrix3fv(this.addr,!1,$g),hn(t,i)}}function MS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Jg.set(i),n.uniformMatrix4fv(this.addr,!1,Jg),hn(t,i)}}function SS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function TS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function AS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function ES(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function CS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function IS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function wu(n){return n.version===0&&(n.compareFunction=Rd,n.needsUpdate=!0),n}function PS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wu(xx):r=gx,t.setTexture2D(e||r,s)}function LS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_x,s)}function NS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wu(yx):r=bx,t.setTextureCube(e||r,s)}function DS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vx,s)}function US(n){switch(n){case 5126:return gS;case 35664:return xS;case 35665:return yS;case 35666:return vS;case 35674:return _S;case 35675:return bS;case 35676:return MS;case 5124:case 35670:return SS;case 35667:case 35671:return wS;case 35668:case 35672:return TS;case 35669:case 35673:return AS;case 5125:return ES;case 36294:return RS;case 36295:return CS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return DS}}function FS(n,e){n.uniform1fv(this.addr,e)}function OS(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function kS(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function BS(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function zS(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function GS(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HS(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VS(n,e){n.uniform1iv(this.addr,e)}function WS(n,e){n.uniform2iv(this.addr,e)}function XS(n,e){n.uniform3iv(this.addr,e)}function qS(n,e){n.uniform4iv(this.addr,e)}function YS(n,e){n.uniform1uiv(this.addr,e)}function KS(n,e){n.uniform2uiv(this.addr,e)}function ZS(n,e){n.uniform3uiv(this.addr,e)}function jS(n,e){n.uniform4uiv(this.addr,e)}function JS(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=wu(xx):o=gx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $S(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_x,r[o])}function QS(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=wu(yx):o=bx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ew(n,e,t){let i=this.cache,s=e.length,r=Su(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vx,r[o])}function tw(n){switch(n){case 5126:return FS;case 35664:return OS;case 35665:return kS;case 35666:return BS;case 35674:return zS;case 35675:return GS;case 35676:return HS;case 5124:case 35670:return VS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return YS;case 36294:return KS;case 36295:return ZS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return ew}}var Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=US(t.type)}},Vd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tw(t.type)}},Wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function ex(n,e){n.seq.push(e),n.map[e.id]=e}function nw(n,e,t){let i=n.name,s=i.length;for(Bd.lastIndex=0;;){let r=Bd.exec(i),o=Bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ex(t,c===void 0?new Hd(a,n,e):new Vd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Wd(a),ex(t,u)),t=u}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);nw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function tx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var iw=37297,sw=0;function rw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var nx=new et;function ow(n){ht._getMatrix(nx,ht.workingColorSpace,n);let e=`mat3( ${nx.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case tl:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ix(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rw(n.getShaderSource(e),a)}else return r}function aw(n,e){let t=ow(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lw={[ud]:"Linear",[fd]:"Reinhard",[dd]:"Cineon",[pd]:"ACESFilmic",[gd]:"AgX",[xd]:"Neutral",[md]:"Custom"};function cw(n,e){let t=lw[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yu=new O;function hw(){ht.getLuminanceCoefficients(yu);let n=yu.x.toFixed(4),e=yu.y.toFixed(4),t=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function fw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function kl(n){return n!==""}function sx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(pw,mw)}function mw(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}var gw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(n){return n.replace(gw,xw)}function xw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ax(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yw={[Zr]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function vw(n){return yw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _w={[ur]:"ENVMAP_MODE_REFRACTION"};function bw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_w[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mw={[hd]:"ENVMAP_BLENDING_MULTIPLY",[Mg]:"ENVMAP_BLENDING_MIX",[Sg]:"ENVMAP_BLENDING_ADD"};function Sw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Mw[n.combine]||"ENVMAP_BLENDING_NONE"}function ww(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bw(t),u=Sw(t),f=uw(t),d=fw(r),p=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(kl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(kl).join(`
`),m.length>0&&(m+=`
`)):(g=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),m=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?ct.tonemapping_pars_fragment:"",t.toneMapping!==hs?cw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,aw("linearToOutputTexel",t.outputColorSpace),hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kl).join(`
`)),o=Xd(o),o=sx(o,t),o=rx(o,t),a=Xd(a),a=sx(a,t),a=rx(a,t),o=ox(o),a=ox(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+o,S=x+m+a,M=tx(s,s.VERTEX_SHADER,v),b=tx(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(I){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(b)||"",N=C.trim(),T=R.trim(),F=L.trim(),U=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,b);else{let X=ix(s,M,"vertex"),W=ix(s,b,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+X+`
`+W)}else N!==""?Ge("WebGLProgram: Program Info Log:",N):(T===""||F==="")&&(B=!1);B&&(I.diagnostics={runnable:U,programLog:N,vertexShader:{log:T,prefix:g},fragmentShader:{log:F,prefix:m}})}s.deleteShader(M),s.deleteShader(b),y=new la(s,p),w=dw(s,p)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,iw)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var Tw=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yd(e),t.set(e,i)),i}},Yd=class{constructor(e){this.id=Tw++,this.code=e,this.usedTimes=0}};function Aw(n){return n===fr||n===Ll||n===Nl}function Ew(n,e,t,i,s,r){let o=new sl,a=new qd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,A,I,C,R){let L=I.fog,N=C.geometry,T=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||T,F),B=f[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=W!==void 0?W.length:0,Q=0;N.morphAttributes.position!==void 0&&(Q=1),N.morphAttributes.normal!==void 0&&(Q=2),N.morphAttributes.color!==void 0&&(Q=3);let $,V,te,le;if(B){let we=ms[B];$=we.vertexShader,V=we.fragmentShader}else{$=y.vertexShader,V=y.fragmentShader;let we=a.getVertexShaderStage(y),at=a.getFragmentShaderStage(y);a.update(y,we,at),te=we.id,le=at.id}let me=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Pe=C.isInstancedMesh===!0,Ke=C.isBatchedMesh===!0,Ne=!!y.map,Y=!!y.matcap,be=!!U,fe=be&&U.isPMREMTexture===!0,Ie=!!y.aoMap,ke=!!y.lightMap,He=!!y.bumpMap&&y.wireframe===!1,Ze=!!y.normalMap,st=!!y.displacementMap,it=!!y.emissiveMap,pt=!!y.metalnessMap,bt=!!y.roughnessMap,tt=y.anisotropy>0,G=y.clearcoat>0,wt=y.diffuseRoughness>0,Le=y.dispersion>0,_t=y.retroreflectivity>0,de=y.iridescence>0,Mt=y.sheen>0,Ve=y.transmission>0,ie=tt&&!!y.anisotropyMap,D=G&&!!y.clearcoatMap,E=G&&!!y.clearcoatNormalMap,z=G&&!!y.clearcoatRoughnessMap,oe=wt&&!!y.diffuseRoughnessMap,j=de&&!!y.iridescenceMap,pe=de&&!!y.iridescenceThicknessMap,ge=Mt&&!!y.sheenColorMap,ee=Mt&&!!y.sheenRoughnessMap,se=!!y.specularMap,ye=!!y.specularColorMap,De=!!y.specularIntensityMap,k=Ve&&!!y.transmissionMap,ne=Ve&&!!y.thicknessMap,ce=!!y.gradientMap,xe=!!y.alphaMap,Me=y.alphaTest>0,Se=!!y.alphaHash,$e=!!y.extensions,he=hs;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(he=n.toneMapping);let rt=fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ze={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:V,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Ke,batchingColor:Ke&&C._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&C.instanceColor!==null,instancingMorph:Pe&&C.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:Y,envMap:be,envMapMode:be&&U.mapping,envMapPMREM:fe,envMapMaxLod:fe?rt.length-1:null,envMapSize:fe?rt[0].width:null,aoMap:Ie,lightMap:ke,bumpMap:He,normalMap:Ze,displacementMap:st,emissiveMap:it,normalMapObjectSpace:Ze&&y.normalMapType===Cg,normalMapTangentSpace:Ze&&y.normalMapType===Ul,packedNormalMap:Ze&&y.normalMapType===Ul&&Aw(y.normalMap.format),metalnessMap:pt,roughnessMap:bt,anisotropy:tt,anisotropyMap:ie,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:wt,diffuseRoughnessMap:oe,dispersion:Le,retroreflection:_t,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:pe,sheen:Mt,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:se,specularColorMap:ye,specularIntensityMap:De,transmission:Ve,transmissionMap:k,thicknessMap:ne,gradientMap:ce,opaque:y.transparent===!1&&y.blending===hr&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:Me,alphaHash:Se,combine:y.combine,mapUv:Ne&&d(y.map.channel),aoMapUv:Ie&&d(y.aoMap.channel),lightMapUv:ke&&d(y.lightMap.channel),bumpMapUv:He&&d(y.bumpMap.channel),normalMapUv:Ze&&d(y.normalMap.channel),displacementMapUv:st&&d(y.displacementMap.channel),emissiveMapUv:it&&d(y.emissiveMap.channel),metalnessMapUv:pt&&d(y.metalnessMap.channel),roughnessMapUv:bt&&d(y.roughnessMap.channel),anisotropyMapUv:ie&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(y.sheenRoughnessMap.channel),specularMapUv:se&&d(y.specularMap.channel),specularColorMapUv:ye&&d(y.specularColorMap.channel),specularIntensityMapUv:De&&d(y.specularIntensityMap.channel),transmissionMapUv:k&&d(y.transmissionMap.channel),thicknessMapUv:ne&&d(y.thicknessMap.channel),alphaMapUv:xe&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ze||tt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Ne||xe),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Ze===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===It,decodeVideoTextureEmissive:it&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===It,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Et,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function g(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)w.push(A),w.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(w,y),x(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=f[y.type],A;if(w){let I=ms[w];A=Hg.clone(I.uniforms)}else A=y.uniforms;return A}function S(y,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new ww(n,w,y,s),c.push(A),h.set(w,A)),A}function M(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:_}}function Rw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,m,x){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=x),e++,v}function l(f,d,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);let S=a(f,d,p,g,m,x);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,d,p,g,m,x){let v=a(f,d,p,g,m,x);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Cw),i.length>1&&i.sort(d||lx),s.length>1&&s.sort(d||lx)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Iw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new cx,n.set(i,[o])):s>=r.length?(o=new cx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Pw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Te};break;case"SpotLight":t={position:new O,direction:new O,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Lw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Nw=0;function Dw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Uw(n){let e=new Pw,t=Lw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0,d=0,p=0,g=0,m=0,x=0,v=0,S=0,M=0,b=0,_=0,y=0,w=0,A=0;c.sort(Dw);for(let C=0,R=c.length;C<R;C++){let L=c[C],N=L.color,T=L.intensity,F=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fr?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*T,u+=N.g*T,f+=N.b*T;else if(L.isSunLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,W=t.get(L);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=U;let q=X.getViewportCount();for(let Q=0;Q<q;Q++)i.sunShadowMatrix[g+Q]=X.getMatrix(Q),i.sunShadowCascade[g+Q]=X._cascadeData[Q];g+=q,p++}i.sun[d]=B,d++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,W=t.get(L);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=B,m++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(N).multiplyScalar(T),B.distance=F,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[v]=B;let X=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,X.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=X.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=U,y++}v++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(N).multiplyScalar(T),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=B,S++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let X=L.shadow,W=t.get(L);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=U,i.pointShadowMatrix[x]=L.shadow.matrix,_++}i.point[x]=B,x++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(T),B.groundColor.copy(L.groundColor).multiplyScalar(T),i.hemi[M]=B,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=x,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,I.sunLength=d,I.directionalLength=m,I.pointLength=x,I.spotLength=v,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=w,i.version=Nw++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),f++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function hx(n){let e=new Uw(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Fw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hx(n),e.set(s,[a])):r>=o.length?(a=new hx(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ow=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kw=`uniform sampler2D shadow_pass;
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
}`,Bw=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],zw=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ux=new Je,Ol=new O,zd=new O;function Gw(n,e,t){let i=new ui,s=new Oe,r=new Oe,o=new mt,a=new vh,l=new _h,c={},h=t.maxTextureSize,u={[cs]:ln,[ln]:cs,[Et]:Et},f=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Ow,fragmentShader:kw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let x=this.type;this.render=function(_,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===ig&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let A=n.getRenderTarget(),I=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(jr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=x!==this.type;L&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(T=>T.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,T=_.length;N<T;N++){let F=_[N],U=F.shadow;if(U===void 0){Ge("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();s.multiply(B),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,U.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=X,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===sa){if(F.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new yn(s.x,s.y,{format:fr,type:ki,minFilter:on,magFilter:on,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new Oi(s.x,s.y,_n),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=is,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ft,U.map.depthTexture.magFilter=Ft}else F.isPointLight?(U.map=new Bl(s.x),U.map.depthTexture=new fl(s.x,ei)):(U.map=new yn(s.x,s.y),U.map.depthTexture=new Oi(s.x,s.y,ei)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=is,this.type===Zr?(U.map.depthTexture.compareFunction=X?Ed:Ad,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ft,U.map.depthTexture.magFilter=Ft);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,w);let q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let Q=0;Q<W;Q++){let $=U.getCamera(Q);if(F.isPointLight){let V=U.camera,te=U.matrix,le=F.distance||V.far;le!==V.far&&(V.far=le,V.updateProjectionMatrix()),Ol.setFromMatrixPosition(F.matrixWorld),V.position.copy(Ol),zd.copy(V.position),zd.add(Bw[Q]),V.up.copy(zw[Q]),V.lookAt(zd),V.updateMatrixWorld(),te.makeTranslation(-Ol.x,-Ol.y,-Ol.z),ux.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ux,V.coordinateSystem,V.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(U.map),n.clear());let V=U.getViewport(Q);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),R.viewport(o)}i=U.getFrustum(Q),M(y,w,$,F,q,this.type)}U.isPointLightShadow!==!0&&this.type===sa&&v(U,w),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(A,I,C)};function v(_,y){let w=e.update(g);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new yn(s.x,s.y,{format:fr,type:ki}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(y,null,w,f,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(y,null,w,d,g,null)}function S(_,y,w,A){let I=null,C=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)I=C;else if(I=w.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=I.uuid,L=y.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let T=N[L];T===void 0&&(T=I.clone(),N[L]=T,y.addEventListener("dispose",b)),I=T}if(I.visible=y.visible,I.wireframe=y.wireframe,A===sa?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=n.properties.get(I);R.light=w}return I}function M(_,y,w,A,I,C){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&C===sa)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let N=e.update(_),T=_.material;if(Array.isArray(T)){let F=N.groups;for(let U=0,B=F.length;U<B;U++){let X=F[U],W=T[X.materialIndex];if(W&&W.visible){let q=S(_,W,A,C);_.onBeforeShadow(n,_,y,w,N,q,X),n.renderBufferDirect(w,null,N,q,_,X),_.onAfterShadow(n,_,y,w,N,q,X)}}}else if(T.visible){let F=S(_,T,A,C);_.onBeforeShadow(n,_,y,w,N,F,null),n.renderBufferDirect(w,null,N,F,_,null),_.onAfterShadow(n,_,y,w,N,F,null)}}let L=_.children;for(let N=0,T=L.length;N<T;N++)M(L[N],y,w,A,I,C)}function b(_){_.target.removeEventListener("dispose",b);for(let w in c){let A=c[w],I=_.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function Hw(n,e){function t(){let k=!1,ne=new mt,ce=null,xe=new mt(0,0,0,0);return{setMask:function(Me){ce!==Me&&!k&&(n.colorMask(Me,Me,Me,Me),ce=Me)},setLocked:function(Me){k=Me},setClear:function(Me,Se,$e,he,rt){rt===!0&&(Me*=he,Se*=he,$e*=he),ne.set(Me,Se,$e,he),xe.equals(ne)===!1&&(n.clearColor(Me,Se,$e,he),xe.copy(ne))},reset:function(){k=!1,ce=null,xe.set(-1,0,0,0)}}}function i(){let k=!1,ne=!1,ce=null,xe=null,Me=null;return{setReversed:function(Se){if(ne!==Se){let $e=e.get("EXT_clip_control");Se?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ne=Se;let he=Me;Me=null,this.setClear(he)}},getReversed:function(){return ne},setTest:function(Se){Se?ae(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(Se){ce!==Se&&!k&&(n.depthMask(Se),ce=Se)},setFunc:function(Se){if(ne&&(Se=Bg[Se]),xe!==Se){switch(Se){case sh:n.depthFunc(n.NEVER);break;case rh:n.depthFunc(n.ALWAYS);break;case oh:n.depthFunc(n.LESS);break;case zo:n.depthFunc(n.LEQUAL);break;case ah:n.depthFunc(n.EQUAL);break;case lh:n.depthFunc(n.GEQUAL);break;case ch:n.depthFunc(n.GREATER);break;case hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Se}},setLocked:function(Se){k=Se},setClear:function(Se){Me!==Se&&(Me=Se,ne&&(Se=1-Se),n.clearDepth(Se))},reset:function(){k=!1,ce=null,xe=null,Me=null,ne=!1}}}function s(){let k=!1,ne=null,ce=null,xe=null,Me=null,Se=null,$e=null,he=null,rt=null;return{setTest:function(ze){k||(ze?ae(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(ze){ne!==ze&&!k&&(n.stencilMask(ze),ne=ze)},setFunc:function(ze,we,at){(ce!==ze||xe!==we||Me!==at)&&(n.stencilFunc(ze,we,at),ce=ze,xe=we,Me=at)},setOp:function(ze,we,at){(Se!==ze||$e!==we||he!==at)&&(n.stencilOp(ze,we,at),Se=ze,$e=we,he=at)},setLocked:function(ze){k=ze},setClear:function(ze){rt!==ze&&(n.clearStencil(ze),rt=ze)},reset:function(){k=!1,ne=null,ce=null,xe=null,Me=null,Se=null,$e=null,he=null,rt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,S=null,M=null,b=null,_=null,y=null,w=new Te(0,0,0),A=0,I=!1,C=null,R=null,L=null,N=null,T=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=B>=2);let W=null,q={},Q=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),V=new mt().fromArray(Q),te=new mt().fromArray($);function le(k,ne,ce,xe){let Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(k,Se),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ce;$e++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ne+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}let me={};me[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(zo),Ze(!1),st(rd),ae(n.CULL_FACE),ke(jr);function ae(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Pe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ke(k,ne){return k===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ne&&f[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),f[n.DRAW_FRAMEBUFFER]=ne,f[n.READ_FRAMEBUFFER]=ne,!0):f[k]===ne?!1:(n.bindFramebuffer(k,ne),f[k]=ne,!0)}function Ne(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),f[k]||null}function Y(k,ne){let ce=p,xe=!1;if(k){ce=d.get(ne),ce===void 0&&(ce=[],d.set(ne,ce));let Me=k.textures;if(ce.length!==Me.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,$e=Me.length;Se<$e;Se++)ce[Se]=n.COLOR_ATTACHMENT0+Se;ce.length=Me.length,xe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ce)}function be(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let fe={[Jr]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[og]:n.FUNC_REVERSE_SUBTRACT};fe[ag]=n.MIN,fe[lg]=n.MAX;let Ie={[cg]:n.ZERO,[hg]:n.ONE,[ug]:n.SRC_COLOR,[ld]:n.SRC_ALPHA,[xg]:n.SRC_ALPHA_SATURATE,[mg]:n.DST_COLOR,[dg]:n.DST_ALPHA,[fg]:n.ONE_MINUS_SRC_COLOR,[cd]:n.ONE_MINUS_SRC_ALPHA,[gg]:n.ONE_MINUS_DST_COLOR,[pg]:n.ONE_MINUS_DST_ALPHA,[yg]:n.CONSTANT_COLOR,[vg]:n.ONE_MINUS_CONSTANT_COLOR,[_g]:n.CONSTANT_ALPHA,[bg]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(k,ne,ce,xe,Me,Se,$e,he,rt,ze){if(k===jr){m===!0&&(Pe(n.BLEND),m=!1);return}if(m===!1&&(ae(n.BLEND),m=!0),k!==sg){if(k!==x||ze!==I){if((v!==Jr||b!==Jr)&&(n.blendEquation(n.FUNC_ADD),v=Jr,b=Jr),ze)switch(k){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",k);break}else switch(k){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case od:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",k);break}S=null,M=null,_=null,y=null,w.set(0,0,0),A=0,x=k,I=ze}return}Me=Me||ne,Se=Se||ce,$e=$e||xe,(ne!==v||Me!==b)&&(n.blendEquationSeparate(fe[ne],fe[Me]),v=ne,b=Me),(ce!==S||xe!==M||Se!==_||$e!==y)&&(n.blendFuncSeparate(Ie[ce],Ie[xe],Ie[Se],Ie[$e]),S=ce,M=xe,_=Se,y=$e),(he.equals(w)===!1||rt!==A)&&(n.blendColor(he.r,he.g,he.b,rt),w.copy(he),A=rt),x=k,I=!1}function He(k,ne){k.side===Et?Pe(n.CULL_FACE):ae(n.CULL_FACE);let ce=k.side===ln;ne&&(ce=!ce),Ze(ce),k.blending===hr&&k.transparent===!1?ke(jr):ke(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let xe=k.stencilWrite;a.setTest(xe),xe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(k){C!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),C=k)}function st(k){k!==tg?(ae(n.CULL_FACE),k!==R&&(k===rd?n.cullFace(n.BACK):k===ng?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),R=k}function it(k){k!==L&&(U&&n.lineWidth(k),L=k)}function pt(k,ne,ce){k?(ae(n.POLYGON_OFFSET_FILL),(N!==ne||T!==ce)&&(N=ne,T=ce,o.getReversed()&&(ne=-ne,ce=-ce),n.polygonOffset(ne,ce))):Pe(n.POLYGON_OFFSET_FILL)}function bt(k){k?ae(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function tt(k){k===void 0&&(k=n.TEXTURE0+F-1),W!==k&&(n.activeTexture(k),W=k)}function G(k,ne,ce){ce===void 0&&(W===null?ce=n.TEXTURE0+F-1:ce=W);let xe=q[ce];xe===void 0&&(xe={type:void 0,texture:void 0},q[ce]=xe),(xe.type!==k||xe.texture!==ne)&&(W!==ce&&(n.activeTexture(ce),W=ce),n.bindTexture(k,ne||me[k]),xe.type=k,xe.texture=ne)}function wt(){let k=q[W];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function de(){try{n.texSubImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function D(){try{n.texStorage2D(...arguments)}catch(k){je("WebGLState:",k)}}function E(){try{n.texStorage3D(...arguments)}catch(k){je("WebGLState:",k)}}function z(){try{n.texImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function oe(){try{n.texImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function j(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function pe(k,ne){u[k]!==ne&&(n.pixelStorei(k,ne),u[k]=ne)}function ge(k){V.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),V.copy(k))}function ee(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function se(k,ne){let ce=c.get(ne);ce===void 0&&(ce=new WeakMap,c.set(ne,ce));let xe=ce.get(k);xe===void 0&&(xe=n.getUniformBlockIndex(ne,k.name),n.uniformBlockBinding(ne,xe,xe),ce.set(k,xe))}function ye(k,ne,ce){let Me=c.get(ne).get(k);l[Me]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ce),l[Me]=ce)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,q={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,S=null,M=null,b=null,_=null,y=null,w=new Te(0,0,0),A=0,I=!1,C=null,R=null,L=null,N=null,T=null,V.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Pe,bindFramebuffer:Ke,getBoundFramebuffer:Ne,drawBuffers:Y,useProgram:be,setBlending:ke,setMaterial:He,setFlipSided:Ze,setCullFace:st,setLineWidth:it,setPolygonOffset:pt,setScissorTest:bt,activeTexture:tt,bindTexture:G,unbindTexture:wt,compressedTexImage2D:Le,compressedTexImage3D:_t,texImage2D:z,texImage3D:oe,pixelStorei:pe,getParameter:j,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:D,texStorage3D:E,texSubImage2D:de,texSubImage3D:Mt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:ie,scissor:ge,viewport:ee,reset:De}}function Vw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return m?new OffscreenCanvas(D,E):Vo("canvas")}function v(D,E,z){let oe=1,j=ie(D);if((j.width>z||j.height>z)&&(oe=z/Math.max(j.width,j.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pe=Math.floor(oe*j.width),ge=Math.floor(oe*j.height);f===void 0&&(f=x(pe,ge));let ee=E?x(pe,ge):f;return ee.width=pe,ee.height=ge,ee.getContext("2d").drawImage(D,0,0,pe,ge),Ge("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pe+"x"+ge+")."),ee}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),D;return D}function S(D){return D.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,E,z,oe,j,pe=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge;oe&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===n.RED&&(z===n.FLOAT&&(ee=n.R32F),z===n.HALF_FLOAT&&(ee=n.R16F),z===n.UNSIGNED_BYTE&&(ee=n.R8),z===n.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),z===n.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.R8UI),z===n.UNSIGNED_SHORT&&(ee=n.R16UI),z===n.UNSIGNED_INT&&(ee=n.R32UI),z===n.BYTE&&(ee=n.R8I),z===n.SHORT&&(ee=n.R16I),z===n.INT&&(ee=n.R32I)),E===n.RG&&(z===n.FLOAT&&(ee=n.RG32F),z===n.HALF_FLOAT&&(ee=n.RG16F),z===n.UNSIGNED_BYTE&&(ee=n.RG8),z===n.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),z===n.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RG8UI),z===n.UNSIGNED_SHORT&&(ee=n.RG16UI),z===n.UNSIGNED_INT&&(ee=n.RG32UI),z===n.BYTE&&(ee=n.RG8I),z===n.SHORT&&(ee=n.RG16I),z===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),z===n.UNSIGNED_INT&&(ee=n.RGB32UI),z===n.BYTE&&(ee=n.RGB8I),z===n.SHORT&&(ee=n.RGB16I),z===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),z===n.UNSIGNED_INT&&(ee=n.RGBA32UI),z===n.BYTE&&(ee=n.RGBA8I),z===n.SHORT&&(ee=n.RGBA16I),z===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),z===n.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){let se=pe?tl:ht.getTransfer(j);z===n.FLOAT&&(ee=n.RGBA32F),z===n.HALF_FLOAT&&(ee=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ee=se===It?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),z===n.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(D,E){let z;return D?E===null||E===ei||E===$r?z=n.DEPTH24_STENCIL8:E===_n?z=n.DEPTH32F_STENCIL8:E===oa&&(z=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ei||E===$r?z=n.DEPTH_COMPONENT24:E===_n?z=n.DEPTH_COMPONENT32F:E===oa&&(z=n.DEPTH_COMPONENT16),z}function w(D,E){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ft&&D.minFilter!==on?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){let E=new WeakRef(D);i.get(D).__ref=E,p.add(E),g.register(D,E,E)}function I(D){let E=i.get(D).__ref;E!==void 0&&(p.delete(E),g.unregister(E))}function C(D){L(D.target)}function R(D){N(D.target)}function L(D){D.removeEventListener("dispose",C),I(D),F(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",R),I(D),B(D)}function T(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}p.clear(),u.clear()}function F(D){let E=i.get(D);if(E.__webglInit===void 0)return;let z=D.source,oe=d.get(z);if(oe){let j=oe[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(D),Object.keys(oe).length===0&&d.delete(z)}i.remove(D)}function U(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let z=D.source,oe=d.get(z);delete oe[E.__cacheKey],o.memory.textures--}function B(D){let E=i.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=D.depthTexture;if(z&&z.renderTarget===D&&L(z),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let pe=0;pe<E.__webglFramebuffer[j].length;pe++)n.deleteFramebuffer(E.__webglFramebuffer[j][pe]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=D.textures;for(let j=0,pe=oe.length;j<pe;j++){let ge=i.get(oe[j]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(oe[j])}i.remove(D)}let X=0;function W(){X=0}function q(){return X}function Q(D){X=D}function $(){let D=X;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function V(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function te(D,E){let z=i.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&z.__version!==D.version){let oe=D.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(z,D,E);return}}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function le(D,E){let z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){ke(z,D,E);return}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function me(D,E){let z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){ke(z,D,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function ae(D,E){let z=i.get(D);if(D.version>0&&z.__version!==D.version){He(z,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Pe={[ns]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},Ke={[Ft]:n.NEAREST,[ra]:n.NEAREST_MIPMAP_NEAREST,[El]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Ih]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Ne={[Pg]:n.NEVER,[Rd]:n.ALWAYS,[Lg]:n.LESS,[Ad]:n.LEQUAL,[Ng]:n.EQUAL,[Ed]:n.GEQUAL,[Dg]:n.GREATER,[Ug]:n.NOTEQUAL};function Y(D,E){let z=E.magFilter,oe=E.minFilter;if(E.type===_n&&E.format!==is&&E.format!==fs&&e.has("OES_texture_float_linear")===!1&&((z!==Ft||oe!==Ft&&oe!==ra)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ft,oe=oe!==Ft&&oe!==on&&E.mipmaps.length>0?ra:Ft),n.texParameteri(D,n.TEXTURE_WRAP_S,Pe[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Pe[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Pe[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ke[z]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ke[oe]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ft||E.minFilter!==El&&E.minFilter!==us||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function be(D,E){let z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",C),A(E));let oe=E.source,j=d.get(oe);j===void 0&&(j={},d.set(oe,j));let pe=V(E);if(pe!==D.__cacheKey){j[pe]===void 0&&(j[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[pe].usedTimes++;let ge=j[D.__cacheKey];ge!==void 0&&(j[D.__cacheKey].usedTimes--,ge.usedTimes===0&&U(E)),D.__cacheKey=pe,D.__webglTexture=j[pe].texture}return z}function fe(D,E,z){return Math.floor(Math.floor(D/z)/E)}function Ie(D,E,z,oe){let pe=D.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,oe,E.data);else{pe.sort((De,k)=>De.start-k.start);let ge=0;for(let De=1;De<pe.length;De++){let k=pe[ge],ne=pe[De],ce=k.start+k.count,xe=fe(ne.start,E.width,4),Me=fe(k.start,E.width,4);ne.start<=ce+1&&xe===Me&&fe(ne.start+ne.count-1,E.width,4)===xe?k.count=Math.max(k.count,ne.start+ne.count-k.start):(++ge,pe[ge]=ne)}pe.length=ge+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let De=0,k=pe.length;De<k;De++){let ne=pe[De],ce=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),Me=ce%E.width,Se=Math.floor(ce/E.width),$e=xe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,$e,he,z,oe,E.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function ke(D,E,z){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let j=be(D,E),pe=E.source;t.bindTexture(oe,D.__webglTexture,n.TEXTURE0+z);let ge=i.get(pe);if(pe.version!==ge.__version||j===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=ht.getPrimaries(ht.workingColorSpace),rt=E.colorSpace===Bs?null:ht.getPrimaries(E.colorSpace),ze=E.colorSpace===Bs||he===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let se=v(E.image,!1,s.maxTextureSize);se=Ve(E,se);let ye=r.convert(E.format,E.colorSpace),De=r.convert(E.type),k=_(E.internalFormat,ye,De,E.normalized,E.colorSpace,E.isVideoTexture);Y(oe,E);let ne,ce=E.mipmaps,xe=E.isVideoTexture!==!0,Me=ge.__version===void 0||j===!0,Se=pe.dataReady,$e=w(E,se);if(E.isDepthTexture)k=y(E.format===fs,E.type),Me&&(xe?t.texStorage2D(n.TEXTURE_2D,1,k,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,k,se.width,se.height,0,ye,De,null));else if(E.isDataTexture)if(ce.length>0){xe&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,k,ce[0].width,ce[0].height);for(let he=0,rt=ce.length;he<rt;he++)ne=ce[he],xe?Se&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ye,De,ne.data):t.texImage2D(n.TEXTURE_2D,he,k,ne.width,ne.height,0,ye,De,ne.data);E.generateMipmaps=!1}else xe?(Me&&t.texStorage2D(n.TEXTURE_2D,$e,k,se.width,se.height),Se&&Ie(E,se,ye,De)):t.texImage2D(n.TEXTURE_2D,0,k,se.width,se.height,0,ye,De,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,k,ce[0].width,ce[0].height,se.depth);for(let he=0,rt=ce.length;he<rt;he++)if(ne=ce[he],E.format!==Vn)if(ye!==null)if(xe){if(Se)if(E.layerUpdates.size>0){let ze=kd(ne.width,ne.height,E.format,E.type);for(let we of E.layerUpdates){let at=ne.data.subarray(we*ze/ne.data.BYTES_PER_ELEMENT,(we+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,we,ne.width,ne.height,1,ye,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,se.depth,ye,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,k,ne.width,ne.height,se.depth,0,ne.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,se.depth,ye,De,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,k,ne.width,ne.height,se.depth,0,ye,De,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{xe&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,k,ce[0].width,ce[0].height);for(let he=0,rt=ce.length;he<rt;he++)ne=ce[he],E.format!==Vn?ye!==null?xe?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,he,k,ne.width,ne.height,0,ne.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Se&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ye,De,ne.data):t.texImage2D(n.TEXTURE_2D,he,k,ne.width,ne.height,0,ye,De,ne.data)}else if(E.isDataArrayTexture)if(xe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,k,se.width,se.height,se.depth),Se)if(E.layerUpdates.size>0){let he=kd(se.width,se.height,E.format,E.type);for(let rt of E.layerUpdates){let ze=se.data.subarray(rt*he/se.data.BYTES_PER_ELEMENT,(rt+1)*he/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,se.width,se.height,1,ye,De,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,De,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,se.width,se.height,se.depth,0,ye,De,se.data);else if(E.isData3DTexture)xe?(Me&&t.texStorage3D(n.TEXTURE_3D,$e,k,se.width,se.height,se.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,De,se.data)):t.texImage3D(n.TEXTURE_3D,0,k,se.width,se.height,se.depth,0,ye,De,se.data);else if(E.isFramebufferTexture){if(Me)if(xe)t.texStorage2D(n.TEXTURE_2D,$e,k,se.width,se.height);else{let he=se.width,rt=se.height;for(let ze=0;ze<$e;ze++)t.texImage2D(n.TEXTURE_2D,ze,k,he,rt,0,ye,De,null),he>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==he){he.appendChild(se),u.add(E),he.onpaint=at=>{let Qt=at.changedElements;for(let Ei of u)Qt.includes(Ei.image)&&(Ei.needsUpdate=!0)},he.requestPaint();return}let rt;try{rt=he.getElementImageDefaultSize(se)}catch(at){if(at.name!=="InvalidStateError")throw at;he.requestPaint();return}let ze=Math.ceil(rt.width),we=Math.ceil(rt.height);if(ze===0||we===0)return;(Me||D.__width!==ze||D.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,we,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=ze,D.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:ze,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Me){let he=ie(ce[0]);t.texStorage2D(n.TEXTURE_2D,$e,k,he.width,he.height)}for(let he=0,rt=ce.length;he<rt;he++)ne=ce[he],xe?Se&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ye,De,ne):t.texImage2D(n.TEXTURE_2D,he,k,ye,De,ne);E.generateMipmaps=!1}else if(xe){if(Me){let he=ie(se);t.texStorage2D(n.TEXTURE_2D,$e,k,he.width,he.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,De,se)}else t.texImage2D(n.TEXTURE_2D,0,k,ye,De,se);S(E)&&E.mipmapsAutoUpdate===!0&&M(oe),ge.__version=pe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function He(D,E,z){if(E.image.length!==6)return;let oe=be(D,E),j=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+z);let pe=i.get(j);if(j.version!==pe.__version||oe===!0){t.activeTexture(n.TEXTURE0+z);let ge=ht.getPrimaries(ht.workingColorSpace),ee=E.colorSpace===Bs?null:ht.getPrimaries(E.colorSpace),se=E.colorSpace===Bs||ge===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,De=E.image[0]&&E.image[0].isDataTexture,k=[];for(let we=0;we<6;we++)!ye&&!De?k[we]=v(E.image[we],!0,s.maxCubemapSize):k[we]=De?E.image[we].image:E.image[we],k[we]=Ve(E,k[we]);let ne=k[0],ce=r.convert(E.format,E.colorSpace),xe=r.convert(E.type),Me=_(E.internalFormat,ce,xe,E.normalized,E.colorSpace),Se=E.isVideoTexture!==!0,$e=pe.__version===void 0||oe===!0,he=j.dataReady,rt=w(E,ne);Y(n.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(Me=y(E.format===fs,E.type),$e)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ne.width,ne.height,0,ce,xe,null)}else if(ye){Se&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Me,ne.width,ne.height);for(let we=0;we<6;we++){ze=k[we].mipmaps;for(let at=0;at<ze.length;at++){let Qt=ze[at];E.format!==Vn?ce!==null?Se?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,Qt.width,Qt.height,ce,Qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,Me,Qt.width,Qt.height,0,Qt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,Qt.width,Qt.height,ce,xe,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,Me,Qt.width,Qt.height,0,ce,xe,Qt.data)}}}else{if(ze=E.mipmaps,Se&&$e){ze.length>0&&rt++;let we=ie(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Me,we.width,we.height)}for(let we=0;we<6;we++)if(De){Se?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,k[we].width,k[we].height,ce,xe,k[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,k[we].width,k[we].height,0,ce,xe,k[we].data);for(let at=0;at<ze.length;at++){let Ei=ze[at].image[we].image;Se?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,Ei.width,Ei.height,ce,xe,Ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,Me,Ei.width,Ei.height,0,ce,xe,Ei.data)}}else{Se?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ce,xe,k[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ce,xe,k[we]);for(let at=0;at<ze.length;at++){let Qt=ze[at];Se?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,ce,xe,Qt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,Me,ce,xe,Qt.image[we])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=j.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ze(D,E,z,oe,j,pe){let ge=r.convert(z.format,z.colorSpace),ee=r.convert(z.type),se=_(z.internalFormat,ge,ee,z.normalized,z.colorSpace),ye=i.get(E),De=i.get(z);if(De.__renderTarget=E,!ye.__hasExternalTextures){let k=Math.max(1,E.width>>pe),ne=Math.max(1,E.height>>pe);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,pe,se,k,ne,E.depth,0,ge,ee,null):t.texImage2D(j,pe,se,k,ne,0,ge,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,j,De.__webglTexture,0,_t(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,j,De.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(D,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let oe=E.depthTexture,j=oe&&oe.isDepthTexture?oe.type:null,pe=y(E.stencilBuffer,j),ge=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),pe,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),pe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,D)}else{let oe=E.textures;for(let j=0;j<oe.length;j++){let pe=oe[j],ge=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),se=_(pe.internalFormat,ge,ee,pe.normalized,pe.colorSpace);de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),se,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,se,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(D,E,z){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let pe=oe?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||pe.width!==E.width||pe.height!==E.height)&&(pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0),oe?ae(E.depthTexture,0):te(E.depthTexture,0);let ge=j.__webglTexture,ee=_t(E),se=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ye=E.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,ge,0);else if(E.depthTexture.format===fs)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(D){let E=i.get(D),z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let oe=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",j)};oe.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=oe}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)it(E.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?it(E.__webglFramebuffer[0],D,0):it(E.__webglFramebuffer,D,0);else if(z){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),st(E.__webglDepthbuffer[oe],D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,pe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),st(E.__webglDepthbuffer,D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(D,E,z){let oe=i.get(D);E!==void 0&&Ze(oe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&pt(D)}function tt(D){let E=D.texture,z=i.get(D),oe=i.get(E);D.addEventListener("dispose",R),A(D);let j=D.textures,pe=D.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),pe){z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){z.__webglFramebuffer[ee]=[];for(let se=0;se<E.mipmaps.length;se++)z.__webglFramebuffer[ee][se]=n.createFramebuffer()}else z.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)z.__webglFramebuffer[ee]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ee=0,se=j.length;ee<se;ee++){let ye=i.get(j[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&de(D)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ee=0;ee<j.length;ee++){let se=j[ee];z.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ee]);let ye=r.convert(se.format,se.colorSpace),De=r.convert(se.type),k=_(se.internalFormat,ye,De,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),ne=_t(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,k,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,z.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),st(z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Y(n.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)Ze(z.__webglFramebuffer[ee][se],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,se);else Ze(z.__webglFramebuffer[ee],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,se=j.length;ee<se;ee++){let ye=j[ee],De=i.get(ye),k=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,De.__webglTexture),Y(k,ye),Ze(z.__webglFramebuffer,D,ye,n.COLOR_ATTACHMENT0+ee,k,0),S(ye)&&M(k)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ee=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),Y(ee,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)Ze(z.__webglFramebuffer[se],D,E,n.COLOR_ATTACHMENT0,ee,se);else Ze(z.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ee,0);S(E)?M(ee):E.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&pt(D)}function G(D){let E=D.textures;for(let z=0,oe=E.length;z<oe;z++){let j=E[z];if(S(j)&&j.mipmapsAutoUpdate===!0){let pe=b(D),ge=i.get(j).__webglTexture;t.bindTexture(pe,ge),M(pe),t.unbindTexture()}}}let wt=[];function Le(D){if(D.samples>0){if(de(D)===!1){let E=D.textures,z=D.width,oe=D.height,j=n.COLOR_BUFFER_BIT,pe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(D),ee=E.length>1;if(ee)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let De=i.get(E[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,z,oe,0,0,z,oe,j,n.NEAREST),l===!0&&(wt.length=0,wt.push(n.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&wt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let De=i.get(E[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _t(D){return Math.min(s.maxSamples,D.samples)}function de(D){let E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ve(D,E){let z=D.colorSpace,oe=D.format,j=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||z!==On&&z!==Bs&&(ht.getTransfer(z)===It?(oe!==Vn||j!==Hn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",z)),E}function ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=te,this.setTexture2DArray=le,this.setTexture3D=me,this.setTextureCube=ae,this.rebindTextures=bt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=de,this.dispose=T}function Ww(n,e){function t(i,s=Bs){let r,o=ht.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vd)return n.BYTE;if(i===_d)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===Ph)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===Sd)return n.ALPHA;if(i===wd)return n.RGB;if(i===Vn)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Uh)return n.RED_INTEGER;if(i===fr)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Oh)return n.RGBA_INTEGER;if(i===Rl||i===Cl||i===Il||i===Pl)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Bh||i===zh||i===Gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hh||i===Vh||i===Wh||i===Xh||i===qh||i===Ll||i===Yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hh||i===Vh)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xh)return r.COMPRESSED_R11_EAC;if(i===qh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ll)return r.COMPRESSED_RG11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kh||i===Zh||i===jh||i===Jh||i===$h||i===Qh||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ru)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===au)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lu||i===cu||i===hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lu)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uu||i===fu||i===Nl||i===du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qw=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:Xw,fragmentShader:qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Kd,x={},v=t.getContextAttributes(),S=null,M=null,b=[],_=[],y=new Oe,w=null,A=null,I=new rn;I.viewport=new mt;let C=new rn;C.viewport=new mt;let R=[I,C],L=new Eh,N=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=b[V];return te===void 0&&(te=new qo,b[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=b[V];return te===void 0&&(te=new qo,b[V]=te),te.getGripSpace()},this.getHand=function(V){let te=b[V];return te===void 0&&(te=new qo,b[V]=te),te.getHandSpace()};function F(V){let te=_.indexOf(V.inputSource);if(te===-1)return;let le=b[te];le!==void 0&&(le.update(V.inputSource,V.frame,c||o),le.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",B);for(let V=0;V<b.length;V++){let te=_[V];te!==null&&(_[V]=null,b[V].disconnect(te))}N=null,T=null,m.reset();for(let V in x)delete x[V];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?fs:is,me=v.stencil?$r:ei);let Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:Vn,type:Hn,depthTexture:new Oi(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(V){for(let te=0;te<V.removed.length;te++){let le=V.removed[te],me=_.indexOf(le);me>=0&&(_[me]=null,b[me].disconnect(le))}for(let te=0;te<V.added.length;te++){let le=V.added[te],me=_.indexOf(le);if(me===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=_.length){_.push(le),me=Pe;break}else if(_[Pe]===null){_[Pe]=le,me=Pe;break}if(me===-1)break}let ae=b[me];ae&&ae.connect(le)}}function X(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let te=V.near,le=V.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(le=m.depthFar)),L.near=C.near=I.near=te,L.far=C.far=I.far=le,(N!==L.near||T!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,T=L.far),L.layers.mask=V.layers.mask|6,I.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let me=V.parent,ae=L.cameras;X(L,me);for(let Pe=0;Pe<ae.length;Pe++)X(ae[Pe],me);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),W(V,L,me)};function W(V,te,le){le===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Br*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(V){return x[V]};let q=null;function Q(V,te){if(h=te.getViewerPose(c||o),p=te,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let me=!1;le.length!==L.cameras.length&&(L.cameras.length=0,me=!0);for(let Ne=0;Ne<le.length;Ne++){let Y=le[Ne],be=null;if(d!==null)be=d.getViewport(Y);else{let Ie=u.getViewSubImage(f,Y);be=Ie.viewport,Ne===0&&(e.setRenderTargetTextures(M,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(M))}let fe=R[Ne];fe===void 0&&(fe=new rn,fe.layers.enable(Ne),fe.viewport=new mt,R[Ne]=fe),fe.matrix.fromArray(Y.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Y.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(be.x,be.y,be.width,be.height),Ne===0&&(L.matrix.copy(fe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),me===!0&&L.cameras.push(fe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Ne=u.getDepthInformation(le[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(ae&&ae.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<le.length;Ne++){let Y=le[Ne].camera;if(Y){let be=x[Y];be||(be=new dl,x[Y]=be);let fe=u.getCameraImage(Y);be.sourceTexture=fe}}}}for(let le=0;le<b.length;le++){let me=_[le],ae=b[le];me!==null&&ae!==void 0&&ae.update(me,te,c||o)}q&&q(V,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let $=new fx;$.setAnimationLoop(Q),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}},Yw=new Je,Mx=new et;Mx.set(-1,0,0,0,1,0,0,0,1);function Kw(n,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Ud(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ln&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ln&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zw(n,e,t,i){let s={},r={};function o(v,S){let M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(v,b);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let S=n.createBuffer(),M=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,y=M.length;_<y;_++){let w=M[_];if(Array.isArray(w))for(let A=0,I=w.length;A<I;A++)h(w[A],_,A,b);else h(w,_,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,M,b){if(f(v,S,M,b)===!0){let _=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let A=0;A<y.length;A++){let I=y[A],C=g(I,!0);u(I,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,b){let _=v.value,y=S+"_"+M;if(Array.isArray(_)){b[y]===void 0&&(b[y]=[]);let w=b[y],A=!1;for(let I=0;I<_.length;I++)d(_[I],w,I)===!0&&(A=!0);return A}return d(_,b,y)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,b=16;for(let y=0,w=S.length;y<w;y++){let A=Array.isArray(S[y])?S[y]:[S[y]];for(let I=0,C=A.length;I<C;I++){let R=A[I],L=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(S[y])||Array.isArray(R.value),T=M;for(let U=0,B=L.length;U<B;U++){let X=L[U],W=g(X,N),q=M%b,Q=q%W.boundary,$=q+Q;M+=Q,$!==0&&b-$<W.storage&&(M+=b-$),U===0&&(T=M),M+=W.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((M-T)/Float32Array.BYTES_PER_ELEMENT),R.__offset=T}}let _=M%b;return _>0&&(M+=b-_),v.__size=M,v.__cache={},this}function g(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var jw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Jw(){return ps===null&&(ps=new ar(jw,16,16,fr,ki),ps.name="DFG_LUT",ps.minFilter=on,ps.magFilter=on,ps.wrapS=li,ps.wrapT=li,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var Mu=class{constructor(e={}){let{canvas:t=Fg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,m=new Set([Oh,Fh,Uh]),x=new Set([Hn,ei,oa,$r,Lh,Nh]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,y=[],w=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,C=!1,R=null,L=null,N=null,T=null;this._outputColorSpace=jt;let F=0,U=0,B=null,X=-1,W=null,q=new mt,Q=new mt,$=null,V=new Te(0),te=0,le=t.width,me=t.height,ae=1,Pe=null,Ke=null,Ne=new mt(0,0,le,me),Y=new mt(0,0,le,me),be=!1,fe=new ui,Ie=new ph,ke=!1,He=!1,Ze=new Je,st=new O,it=new mt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function tt(){return B===null?ae:1}let G=i;function wt(P,H){return t.getContext(P,H)}let Le,_t,de,Mt,Ve,ie,D,E,z,oe,j,pe,ge,ee,se,ye,De,k,ne,ce,xe,Me,Se;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),G===null){let H="webgl2";if(G=wt(H,P),G===null)throw wt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(P){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),je("WebGLRenderer: "+P.message),P}function $e(){Le=new lS(G),Le.init(),xe=new Ww(G,Le),_t=new JM(G,Le,e,xe),de=new Hw(G,Le),_t.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),L=G.createFramebuffer(),N=G.createFramebuffer(),T=G.createFramebuffer(),Mt=new uS(G),Ve=new Rw,ie=new Vw(G,Le,de,Ve,_t,xe,Mt),D=new aS(I),E=new h_(G),Me=new ZM(G,E),z=new cS(G,E,Mt,Me),oe=new dS(G,z,E,Me,Mt),k=new fS(G,_t,ie),se=new $M(Ve),j=new Ew(I,D,Le,_t,Me,se),pe=new Kw(I,Ve),ge=new Iw,ee=new Fw(Le),De=new KM(I,D,de,oe,p,l),ye=new Gw(I,oe,_t),Se=new Zw(G,Mt,_t,de),ne=new jM(G,Le,Mt),ce=new hS(G,Le,Mt),Mt.programs=j.programs,I.capabilities=_t,I.extensions=Le,I.properties=Ve,I.renderLists=ge,I.shadowMap=ye,I.state=de,I.info=Mt}g!==Hn&&(A=new mS(g,t.width,t.height,a,s,r));let he=new Zd(I,G);this.xr=he,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(P){P===void 0||P===ae||(ae=P,this.setSize(le,me,!1))},this.getSize=function(P){return P.set(le,me)},this.setSize=function(P,H,J=!0){if(he.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}le=P,me=H,t.width=Math.floor(P*ae),t.height=Math.floor(H*ae),J===!0&&(t.style.width=P+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(le*ae,me*ae).floor()},this.setDrawingBufferSize=function(P,H,J){le=P,me=H,ae=J,t.width=Math.floor(P*J),t.height=Math.floor(H*J),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(g===Hn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(Ne)},this.setViewport=function(P,H,J,K){P.isVector4?Ne.set(P.x,P.y,P.z,P.w):Ne.set(P,H,J,K),de.viewport(q.copy(Ne).multiplyScalar(tt()).round())},this.getScissor=function(P){return P.copy(Y)},this.setScissor=function(P,H,J,K){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,H,J,K),de.scissor(Q.copy(Y).multiplyScalar(tt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(P){de.setScissorTest(be=P)},this.setOpaqueSort=function(P){Pe=P},this.setTransparentSort=function(P){Ke=P},this.getClearColor=function(P){return P.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,J=!0){let K=0;if(P){let Z=!1;if(B!==null){let ve=B.texture.format;Z=m.has(ve)}if(Z){let ve=B.texture.type,Ue=x.has(ve),_e=De.getClearColor(),Ee=De.getClearAlpha(),Xe=_e.r,Qe=_e.g,xt=_e.b;Ue?(v[0]=Xe,v[1]=Qe,v[2]=xt,v[3]=Ee,G.clearBufferuiv(G.COLOR,0,v)):(S[0]=Xe,S[1]=Qe,S[2]=xt,S[3]=Ee,G.clearBufferiv(G.COLOR,0,S))}else K|=G.COLOR_BUFFER_BIT}H&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),A!==null&&A.dispose(),De.dispose(),ge.dispose(),ee.dispose(),ie.dispose(),Ve.dispose(),D.dispose(),oe.dispose(),z.dispose(),Me.dispose(),Se.dispose(),j.dispose(),he.dispose(),he.removeEventListener("sessionstart",ym),he.removeEventListener("sessionend",vm),br.stop()};function rt(P){P.preventDefault(),nl("WebGLRenderer: Context Lost."),C=!0}function ze(){nl("WebGLRenderer: Context Restored."),C=!1;let P=Mt.autoReset,H=ye.enabled,J=ye.autoUpdate,K=ye.needsUpdate,Z=ye.type;$e(),Mt.autoReset=P,ye.enabled=H,ye.autoUpdate=J,ye.needsUpdate=K,ye.type=Z}function we(P){je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function at(P){let H=P.target;H.removeEventListener("dispose",at),Qt(H)}function Qt(P){Ei(P),Ve.remove(P)}function Ei(P){let H=Ve.get(P).programs;H!==void 0&&(H.forEach(function(J){j.releaseProgram(J)}),(P.isShaderMaterial||P.isNodeMaterial)&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,J,K,Z,ve){H===null&&(H=pt);let Ue=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_e=Dy(P,H,J,K,Z);de.setMaterial(K,Ue);let Ee=J.index,Xe=1;if(K.wireframe===!0){if(Ee=z.getWireframeAttribute(J),Ee===void 0)return;Xe=2}let Qe=J.drawRange,xt=J.attributes.position,Be=Qe.start*Xe,ft=(Qe.start+Qe.count)*Xe;ve!==null&&(Be=Math.max(Be,ve.start*Xe),ft=Math.min(ft,(ve.start+ve.count)*Xe)),Ee!==null?(Be=Math.max(Be,0),ft=Math.min(ft,Ee.count)):xt!=null&&(Be=Math.max(Be,0),ft=Math.min(ft,xt.count));let Zt=ft-Be;if(Zt<0||Zt===1/0)return;Me.setup(Z,K,_e,J,Ee);let Ut,Dt=ne;if(Ee!==null&&(Ut=E.get(Ee),Dt=ce,Dt.setIndex(Ut)),Z.isMesh)K.wireframe===!0?(de.setLineWidth(K.wireframeLinewidth*tt()),Dt.setMode(G.LINES)):Dt.setMode(G.TRIANGLES);else if(Z.isLine){let Tn=K.linewidth;Tn===void 0&&(Tn=1),de.setLineWidth(Tn*tt()),Z.isLineSegments?Dt.setMode(G.LINES):Z.isLineLoop?Dt.setMode(G.LINE_LOOP):Dt.setMode(G.LINE_STRIP)}else Z.isPoints?Dt.setMode(G.POINTS):Z.isSprite&&Dt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Tn=Z._multiDrawStarts,Fe=Z._multiDrawCounts,Un=Z._multiDrawCount,Tt=Ee?E.get(Ee).bytesPerElement:1,Mr=Ve.get(K).currentProgram.getUniforms();for(let An=0;An<Un;An++)Mr.setValue(G,"_gl_DrawID",An),Dt.render(Tn[An]/Tt,Fe[An])}else if(Z.isInstancedMesh)Dt.renderInstances(Be,Zt,Z.count);else if(J.isInstancedBufferGeometry){let Tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Fe=Math.min(J.instanceCount,Tn);Dt.renderInstances(Be,Zt,Fe)}else Dt.render(Be,Zt)};function xm(P,H,J,K){R!==null&&P.isNodeMaterial&&R.setObject(K,P),ke===!0&&se.setState(P,J,!1),P.transparent===!0&&P.side===Et&&P.forceSinglePass===!1?(P.side=ln,P.needsUpdate=!0,Ia(P,H,K),P.side=cs,P.needsUpdate=!0,Ia(P,H,K),P.side=Et):Ia(P,H,K)}this.compile=function(P,H,J=null){J===null&&(J=P),R!==null&&R.renderStart(P,H,J),_=ee.get(J),_.init(H),w.push(_),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),P!==J&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),He=this.localClippingEnabled,ke=se.init(this.clippingPlanes,He),ke===!0&&se.setGlobalState(this.clippingPlanes,H),R!==null&&ye.render(_.state.shadowsArray,J,H);let K=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ve=Z.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let _e=ve[Ue];xm(_e,J,H,Z),K.add(_e)}else xm(ve,J,H,Z),K.add(ve)}),_=w.pop(),R!==null&&R.renderEnd(),K},this.compileAsync=function(P,H,J=null){let K=this.compile(P,H,J);return new Promise(Z=>{function ve(){if(K.forEach(function(Ue){let Ee=Ve.get(Ue).currentProgram;(Ee===void 0||Ee.isReady())&&K.delete(Ue)}),K.size===0){Z(P);return}setTimeout(ve,10)}Le.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let of=null;function Ly(P){of&&of(P)}function ym(){br.stop()}function vm(){br.start()}let br=new fx;br.setAnimationLoop(Ly),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(P){of=P,he.setAnimationLoop(P),P===null?br.stop():br.start()},he.addEventListener("sessionstart",ym),he.addEventListener("sessionend",vm),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(P,H);let J=he.enabled===!0&&he.isPresenting===!0,K=A!==null&&(B===null||J)&&A.begin(I,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,H,B),_=ee.get(P,w.length),_.init(H),_.state.textureUnits=ie.getTextureUnits(),w.push(_),Ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ie.setFromArrayCamera(H):fe.setFromProjectionMatrix(Ze,ci,H.reversedDepth),He=this.localClippingEnabled,ke=se.init(this.clippingPlanes,He),b=ge.get(P,y.length),b.init(),y.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ue=I.xr.getDepthSensingMesh();Ue!==null&&af(Ue,H,-1/0,I.sortObjects)}af(P,H,0,I.sortObjects),b.finish(),R!==null&&R.updateLights(_.state.lightsArray),I.sortObjects===!0&&b.sort(Pe,Ke),bt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,bt&&De.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),ke===!0&&se.beginShadows();let Z=_.state.shadowsArray;if(ye.render(Z,P,H),ke===!0&&se.endShadows(),(K&&A.hasRenderPass())===!1){let Ue=b.opaque,_e=b.transmissive;if(_.setupLights(),H.isArrayCamera){let Ee=H.cameras;if(_e.length>0)for(let Xe=0,Qe=Ee.length;Xe<Qe;Xe++){let xt=Ee[Xe];bm(Ue,_e,P,xt)}bt&&De.render(P);for(let Xe=0,Qe=Ee.length;Xe<Qe;Xe++){let xt=Ee[Xe];_m(b,P,xt,xt.viewport)}}else _e.length>0&&bm(Ue,_e,P,H),bt&&De.render(P),_m(b,P,H)}B!==null&&U===0&&(ie.updateMultisampleRenderTarget(B),ie.updateRenderTargetMipmap(B)),K&&A.end(I),P.isScene===!0&&P.onAfterRender(I,P,H),Me.resetDefaultState(),X=-1,W=null,w.pop(),w.length>0?(_=w[w.length-1],ie.setTextureUnits(_.state.textureUnits),ke===!0&&se.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,R!==null&&R.renderEnd()};function af(P,H,J,K){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){let Ue=H.isArrayCamera?Ie:fe;if(!P.frustumCulled||P.intersectsFrustum(Ue)){K&&it.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ze);let _e=oe.update(P),Ee=P.material;Ee.visible&&b.push(P,_e,Ee,J,it.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Ue=H.isArrayCamera?Ie:fe;if(!P.frustumCulled||P.intersectsFrustum(Ue)){let _e=oe.update(P),Ee=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),it.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),it.copy(_e.boundingSphere.center)),it.applyMatrix4(P.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ee)){let Xe=_e.groups;for(let Qe=0,xt=Xe.length;Qe<xt;Qe++){let Be=Xe[Qe],ft=Ee[Be.materialIndex];ft&&ft.visible&&b.push(P,_e,ft,J,it.z,Be,H)}}else Ee.visible&&b.push(P,_e,Ee,J,it.z,null,H)}}}let ve=P.children;for(let Ue=0,_e=ve.length;Ue<_e;Ue++)af(ve[Ue],H,J,K)}function _m(P,H,J,K){let{opaque:Z,transmissive:ve,transparent:Ue}=P;_.setupLightsView(J),ke===!0&&se.setGlobalState(I.clippingPlanes,J),K&&de.viewport(q.copy(K)),Z.length>0&&uc(Z,H,J),ve.length>0&&uc(ve,H,J),Ue.length>0&&uc(Ue,H,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function bm(P,H,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[K.id]===void 0){let Be=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[K.id]=new yn(1,1,{generateMipmaps:!0,type:Be?ki:Hn,minFilter:us,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ve=_.state.transmissionRenderTarget[K.id],Ue=K.viewport||q;ve.setSize(Ue.z*I.transmissionResolutionScale,Ue.w*I.transmissionResolutionScale);let _e=I.getRenderTarget(),Ee=I.getActiveCubeFace(),Xe=I.getActiveMipmapLevel();I.setRenderTarget(ve),I.getClearColor(V),te=I.getClearAlpha(),te<1&&I.setClearColor(16777215,.5),I.clear(),bt&&De.render(J);let Qe=I.toneMapping;I.toneMapping=hs;let xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),_.setupLightsView(K),ke===!0&&se.setGlobalState(I.clippingPlanes,K),uc(P,J,K),ie.updateMultisampleRenderTarget(ve),ie.updateRenderTargetMipmap(ve),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ft=0,Zt=H.length;ft<Zt;ft++){let Ut=H[ft],{object:Dt,geometry:Tn,material:Fe,group:Un}=Ut;if(Fe.side===Et&&Dt.layers.test(K.layers)){let Tt=Fe.side;Fe.side=ln,Fe.needsUpdate=!0,Mm(Dt,J,K,Tn,Fe,Un),Fe.side=Tt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(ie.updateMultisampleRenderTarget(ve),ie.updateRenderTargetMipmap(ve))}I.setRenderTarget(_e,Ee,Xe),I.setClearColor(V,te),xt!==void 0&&(K.viewport=xt),I.toneMapping=Qe}function uc(P,H,J){let K=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,ve=P.length;Z<ve;Z++){let Ue=P[Z],{object:_e,geometry:Ee,group:Xe}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),_e.layers.test(J.layers)&&Mm(_e,H,J,Ee,Qe,Xe)}}function Mm(P,H,J,K,Z,ve){R!==null&&Z.isNodeMaterial&&R.setObject(P,Z),P.onBeforeRender(I,H,J,K,Z,ve),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(I,H,J,K,P,ve),Z.transparent===!0&&Z.side===Et&&Z.forceSinglePass===!1?(Z.side=ln,Z.needsUpdate=!0,I.renderBufferDirect(J,H,K,Z,P,ve),Z.side=cs,Z.needsUpdate=!0,I.renderBufferDirect(J,H,K,Z,P,ve),Z.side=Et):I.renderBufferDirect(J,H,K,Z,P,ve),P.onAfterRender(I,H,J,K,Z,ve)}function Sm(P){let H=0;for(let J of P)J.texture!==null&&H++;return H}function Ia(P,H,J){H.isScene!==!0&&(H=pt);let K=Ve.get(P),Z=_.state.lights,ve=_.state.shadowsArray,Ue=Z.state.version,_e=j.getParameters(P,Z.state,ve,H,J,_.state.lightProbeGridArray),Ee=j.getProgramCacheKey(_e),Xe=K.programs;K.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let Qe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;K.envMap=D.get(P.envMap||K.environment,Qe),K.envMapRotation=K.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",at),Xe=new Map,K.programs=Xe,K.programVariants=new Map);let xt=Xe.get(Ee);if(xt!==void 0){if(K.currentProgram===xt&&K.lightsStateVersion===Ue)return Tm(P,_e),xt}else _e.uniforms=j.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,J,_e),P.onBeforeCompile(_e,I),xt=j.acquireProgram(_e,Ee),Xe.set(Ee,xt),K.uniforms=_e.uniforms;let Be=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Be.clippingPlanes=se.uniform),Tm(P,_e),K.needsLights=Fy(P),K.lightsStateVersion=Ue,K.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.sunLights.value=Z.state.sun,Be.sunLightShadows.value=Z.state.sunShadow,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.sunShadowMatrix.value=Z.state.sunShadowMatrix,Be.sunShadowCascade.value=Z.state.sunShadowCascade,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=Sm(_.state.lightProbeGridArray),K.currentProgram=xt,K.uniformsList=null,xt}function Ny(P,H,J,K,Z){let ve=Ve.get(P),Ue=ve.currentProgram.id+","+K+","+Z,_e=ve.programVariants.get(Ue);return _e===void 0?(_e=Ia(P,H,J),ve.programVariants.set(Ue,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=K,ve.toneMapping=Z),_e}function wm(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=la.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Tm(P,H){let J=Ve.get(P);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Dy(P,H,J,K,Z){H.isScene!==!0&&(H=pt),ie.resetTextureUnits();let ve=H.fog,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,_e=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ht.workingColorSpace,Ee=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xe=D.get(K.envMap||Ue,Ee),Qe=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,xt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color,Ut=hs;K.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ut=I.toneMapping);let Dt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Tn=Dt!==void 0?Dt.length:0,Fe=Ve.get(K),Un=_.state.lights;if(ke===!0&&(He===!0||P!==W)){let Ot=P===W&&K.id===X;se.setState(K,P,Ot)}let Tt=!1,Mr=!1;K.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Un.state.version||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==Xe||K.fog===!0&&Fe.fog!==ve||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==xt||Fe.morphTargets!==Be||Fe.morphNormals!==ft||Fe.morphColors!==Zt||Fe.morphTargetsCount!==Tn||Fe.numLightProbeGrids!==Sm(_.state.lightProbeGridArray)?Tt=!0:(Fe.outputColorSpace!==_e||Fe.toneMapping!==Ut)&&(Mr=!0):(Tt=!0,Fe.__version=K.version);let An=Fe.currentProgram;(Tt===!0||Mr===!0)&&(An=Mr===!0?Ny(K,H,Z,_e,Ut):Ia(K,H,Z),R&&K.isNodeMaterial&&R.onUpdateProgram(K,An,Fe));let fc=!1,$s=!1,Sr=!1,St=An.getUniforms(),un=Fe.uniforms;if(de.useProgram(An.program)&&(fc=!0,$s=!0,Sr=!0),K.id!==X&&(X=K.id,$s=!0),fc||W!==P){de.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),St.setValue(G,"projectionMatrix",P.projectionMatrix),St.setValue(G,"viewMatrix",P.matrixWorldInverse);let tn=St.map.cameraPosition;tn!==void 0&&tn.setValue(G,st.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&St.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),W!==P&&(W=P,$s=!0,Sr=!0)}if(Fe.needsLights&&(Un.state.sunShadowMap.length>0&&St.setValue(G,"sunShadowMap",Un.state.sunShadowMap,ie),Un.state.directionalShadowMap.length>0&&St.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,ie),Un.state.spotShadowMap.length>0&&St.setValue(G,"spotShadowMap",Un.state.spotShadowMap,ie),Un.state.pointShadowMap.length>0&&St.setValue(G,"pointShadowMap",Un.state.pointShadowMap,ie)),Z.isSkinnedMesh){St.setOptional(G,Z,"bindMatrix"),St.setOptional(G,Z,"bindMatrixInverse");let Ot=Z.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),St.setValue(G,"boneTexture",Ot.boneTexture,ie))}Z.isBatchedMesh&&(St.setOptional(G,Z,"batchingTexture"),St.setValue(G,"batchingTexture",Z._matricesTexture,ie),St.setOptional(G,Z,"batchingIdTexture"),St.setValue(G,"batchingIdTexture",Z._indirectTexture,ie),St.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&St.setValue(G,"batchingColorTexture",Z._colorsTexture,ie));let Ri=J.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&k.update(Z,J,An),($s||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,St.setValue(G,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Jw()),$s){if(St.setValue(G,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&Uy(un,Sr),ve&&K.fog===!0&&pe.refreshFogUniforms(un,ve),pe.refreshMaterialUniforms(un,K,ae,me,_.state.transmissionRenderTarget[P.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ot=M,tn=0;for(let Ji of _.state.lightProbeGridArray)Ji.texture!==null&&(Ot.textures[tn]=Ji.texture,Ot.min[tn]=Ji.boundingBox.min,Ot.max[tn]=Ji.boundingBox.max,Ot.resolution[tn]=Ji.resolution,Ot.intensity[tn]=Ji.intensity,tn++);for(let Ji in Ot)Ot[Ji].length=tn;un.probesSH.value=Ot.textures,un.probesMin.value=Ot.min,un.probesMax.value=Ot.max,un.probesResolution.value=Ot.resolution,un.probesIntensity.value=Ot.intensity}la.upload(G,wm(Fe),un,ie)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(la.upload(G,wm(Fe),un,ie),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(G,"center",Z.center),St.setValue(G,"modelViewMatrix",Z.modelViewMatrix),St.setValue(G,"normalMatrix",Z.normalMatrix),St.setValue(G,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let Ot=K.uniformsGroups;for(let tn=0,Ji=Ot.length;tn<Ji;tn++){let Em=Ot[tn];Se.update(Em,An),Se.bind(Em,An)}}return An}function Uy(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Fy(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,H,J){let K=Ve.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ve.get(P.texture).__webglTexture=H,Ve.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let J=Ve.get(P);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,J=0){B=P,F=H,U=J;let K=null,Z=!1,ve=!1;if(P){let _e=Ve.get(P);if(_e.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(G.FRAMEBUFFER,_e.__webglFramebuffer),q.copy(P.viewport),Q.copy(P.scissor),$=P.scissorTest,de.viewport(q),de.scissor(Q),de.setScissorTest($),X=-1;return}else if(_e.__webglFramebuffer===void 0)ie.setupRenderTarget(P);else if(_e.__hasExternalTextures)ie.rebindTextures(P,Ve.get(P.texture).__webglTexture,Ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Qe=P.depthTexture;if(_e.__boundDepthTexture!==Qe){if(Qe!==null&&Ve.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(P)}}let Ee=P.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Xe=Ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?K=Xe[H][J]:K=Xe[H],Z=!0):P.samples>0&&ie.useMultisampledRTT(P)===!1?K=Ve.get(P).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[J]:K=Xe,q.copy(P.viewport),Q.copy(P.scissor),$=P.scissorTest}else q.copy(Ne).multiplyScalar(ae).round(),Q.copy(Y).multiplyScalar(ae).round(),$=be;if(J!==0&&(K=L),de.bindFramebuffer(G.FRAMEBUFFER,K)&&de.drawBuffers(P,K),de.viewport(q),de.scissor(Q),de.setScissorTest($),Z){let _e=Ve.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,_e.__webglTexture,J)}else if(ve){let _e=H;for(let Ee=0;Ee<P.textures.length;Ee++){let Xe=Ve.get(P.textures[Ee]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ee,Xe.__webglTexture,J,_e)}}else if(P!==null&&J!==0){let _e=Ve.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,J)}X=-1};function Am(P){let H=Ve.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=_t.textureFormatReadable(P.format),H.__typeReadable=_t.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,J,K,Z,ve,Ue,_e=0){if(!(P&&P.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ee=Ee[Ue]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Xe=de.getBoundFramebuffer(G.READ_FRAMEBUFFER);de.bindFramebuffer(G.READ_FRAMEBUFFER,Ee);try{let Qe=P.textures[_e],xt=Qe.format,Be=Qe.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let ft=Am(Qe);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-K&&J>=0&&J<=P.height-Z&&G.readPixels(H,J,K,Z,xe.convert(xt),xe.convert(Be),ve)}finally{de.bindFramebuffer(G.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,H,J,K,Z,ve,Ue,_e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ee=Ee[Ue]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(H>=0&&H<=P.width-K&&J>=0&&J<=P.height-Z){let Xe=de.getBoundFramebuffer(G.READ_FRAMEBUFFER);de.bindFramebuffer(G.READ_FRAMEBUFFER,Ee);let Qe=P.textures[_e],xt=Qe.format,Be=Qe.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let ft=Am(Qe);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.bufferData(G.PIXEL_PACK_BUFFER,ve.byteLength,G.STREAM_READ),G.readPixels(H,J,K,Z,xe.convert(xt),xe.convert(Be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(G.READ_FRAMEBUFFER,Xe);let Ut=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await kg(G,Ut,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Zt),G.deleteSync(Ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,J=0){let K=Math.pow(2,-J),Z=Math.floor(P.image.width*K),ve=Math.floor(P.image.height*K),Ue=H!==null?H.x:0,_e=H!==null?H.y:0;ie.setTexture2D(P,0),de.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ue,_e,Z,ve),de.unbindTexture()},this.copyTextureToTexture=function(P,H,J=null,K=null,Z=0,ve=0){let Ue,_e,Ee,Xe,Qe,xt,Be,ft,Zt,Ut=P.isCompressedTexture?P.mipmaps[ve]:P.image;if(J!==null)Ue=J.max.x-J.min.x,_e=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Xe=J.min.x,Qe=J.min.y,xt=J.isBox3?J.min.z:0;else{let St=Math.pow(2,-Z);Ue=Math.floor(P.width*St),_e=Math.floor(P.height*St),P.isDataArrayTexture?Ee=Ut.depth:P.isData3DTexture?Ee=Math.floor(Ut.depth*St):Ee=1,Xe=0,Qe=0,xt=0}K!==null?(Be=K.x,ft=K.y,Zt=K.z):(Be=0,ft=0,Zt=0);let Dt=xe.convert(H.format),Tn=xe.convert(H.type),Fe;H.isData3DTexture?(ie.setTexture3D(H,0),Fe=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ie.setTexture2DArray(H,0),Fe=G.TEXTURE_2D_ARRAY):(ie.setTexture2D(H,0),Fe=G.TEXTURE_2D),de.activeTexture(G.TEXTURE0),de.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),de.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),de.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Un=de.getParameter(G.UNPACK_ROW_LENGTH),Tt=de.getParameter(G.UNPACK_IMAGE_HEIGHT),Mr=de.getParameter(G.UNPACK_SKIP_PIXELS),An=de.getParameter(G.UNPACK_SKIP_ROWS),fc=de.getParameter(G.UNPACK_SKIP_IMAGES);de.pixelStorei(G.UNPACK_ROW_LENGTH,Ut.width),de.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut.height),de.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),de.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),de.pixelStorei(G.UNPACK_SKIP_IMAGES,xt);let $s=P.isDataArrayTexture||P.isData3DTexture,Sr=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let St=Ve.get(P),un=Ve.get(H),Ri=Ve.get(St.__renderTarget),Ot=Ve.get(un.__renderTarget);de.bindFramebuffer(G.READ_FRAMEBUFFER,Ri.__webglFramebuffer),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let tn=0;tn<Ee;tn++)$s&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get(P).__webglTexture,Z,xt+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get(H).__webglTexture,ve,Zt+tn)),G.blitFramebuffer(Xe,Qe,Xe+Ue,Qe+_e,Be,ft,Be+Ue,ft+_e,G.DEPTH_BUFFER_BIT,G.NEAREST);de.bindFramebuffer(G.READ_FRAMEBUFFER,null),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||Ve.has(P)){let St=Ve.get(P),un=Ve.get(H);de.bindFramebuffer(G.READ_FRAMEBUFFER,N),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,T);for(let Ri=0;Ri<Ee;Ri++)$s?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,St.__webglTexture,Z,xt+Ri):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,St.__webglTexture,Z),Sr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,ve,Zt+Ri):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,ve),Z!==0?G.blitFramebuffer(Xe,Qe,Xe+Ue,Qe+_e,Be,ft,Be+Ue,ft+_e,G.COLOR_BUFFER_BIT,G.NEAREST):Sr?G.copyTexSubImage3D(Fe,ve,Be,ft,Zt+Ri,Xe,Qe,Ue,_e):G.copyTexSubImage2D(Fe,ve,Be,ft,Xe,Qe,Ue,_e);de.bindFramebuffer(G.READ_FRAMEBUFFER,null),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Sr?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Fe,ve,Be,ft,Zt,Ue,_e,Ee,Dt,Tn,Ut.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,ve,Be,ft,Zt,Ut.width,Ut.height,Ee,Dt,Ut.data):G.texSubImage3D(Fe,ve,Be,ft,Zt,Ue,_e,Ee,Dt,Tn,Ut):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ve,Be,ft,Ue,_e,Dt,Tn,Ut.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ve,Be,ft,Ut.width,Ut.height,Dt,Ut.data):G.texSubImage2D(G.TEXTURE_2D,ve,Be,ft,Ue,_e,Dt,Tn,Ut);de.pixelStorei(G.UNPACK_ROW_LENGTH,Un),de.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt),de.pixelStorei(G.UNPACK_SKIP_PIXELS,Mr),de.pixelStorei(G.UNPACK_SKIP_ROWS,An),de.pixelStorei(G.UNPACK_SKIP_IMAGES,fc),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Fe),de.unbindTexture()},this.initRenderTarget=function(P){Ve.get(P).__webglFramebuffer===void 0&&ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ie.setTextureCube(P,0):P.isData3DTexture?ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ie.setTexture2DArray(P,0):ie.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){F=0,U=0,B=null,de.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var zs=(n,e,t)=>Vt.smoothstep(n,e,t),Tu=3.78,$w=[[.05,"unsheathe",.86,1],[.42,"dash",.65,1.05],[.536,"shatter",.95,.92],[.612,"thump",.79,.73],[1.21,"sheathe",.54,1.2],[2.24,"treasure",.85,1.04]];function Sx(n,e,t){for(let[i,s,r,o]of $w)t<i&&e>=i&&n.play(s,r,o)}function wx(n){let e=zs(n,.3,.61),t=zs(n,1.23,1.92),i=zs(n,.538,.98),s=zs(n,.72,1.6),r=n>1.89,o=-2.94+1.75*e,a=-220,l=r?zs(n,1.89,Tu):0,c=n<=.53?.34*(.39*n/.53+.61*(n/.53)**2):.34+.66*zs(n,.5,1.47),h=n>1.5,u={t:n,x:o,z:a,face:Math.PI*.494-1.79*t,air:0,index:h?0:15,u:h?(n-1.5)/2.8:c,direct:!h,win:r,proud:t,expression:r?3:1},f={t:n,x:1.12+i*1.24,z:a-.127,face:-1.52-.29*i,air:0,index:0,u:n*.31%1,hurt:n<.538?0:Math.max(0,.89-1.71*(n-.538)),stagger:i*.43,bow:s,direct:!0};return{pose:u,rival:f,after:r,camera:r?[o+.68-.84*l,2.24+.45*l,a+3.35-.91*l]:[1.14-1.29*zs(n,0,1.89),1.42+.55*t,a+6.67-.82*e+.34*t],focus:r?[o+.46,2.17+.22*l,a]:[-.66+.82*e,1.56,a],progress:zs(n,1.88,2.49),fall:zs(n,3.45,Tu)}}function jd(n,e,t=!1){return 4.48/(1+.687*Math.abs(n)+.322*Math.max(0,-e)+(t?.903:0))}function Jd(n,e=!1){return .12-.012*Math.abs(n)+(e?.05:0)}function Ax(n,e,t,i,s=!1){let r=Math.abs(n),o=jd(n,e,s),a=(t+(i===1?.5:0)+.5)%1-.5,l=Jd(r,s),c=s?0:Math.max(0,e)**2,h,u,f=0;if(Math.abs(a)<=l)h=-a*o,u=0;else{let d=((a+1)%1-l)/(1-2*l);h=o*(l*(2*d*d*(3-2*d)-1)-(1-2*l)*d*(1-d)*(1-2*d));let p=Math.max(0,Math.sin(d*Math.PI)),g=Math.cos(d*Math.PI);h+=c*(o*4.8*(d*(1-d))**2*(1-2*d)**3-.078*p*p),u=p**1.84*(1+.59*g*c),f=u*(.594+.695*g)}return{x:i*(.156-.03*c+.144*r+(.025+.002*c)*u)+h*n,y:.133+u*(s?.181:.39-.113*r+.061*c),z:h*e-i*r*(.159+.089*u),yaw:(.122-.037*c)*i+n*.245,pitch:f*c+(1-c)*u*(s?.29:.617-.169*r)}}var Tx=n=>n*(.57+.43*n*(3-2*n));function Ex(n,e,t,i,s=0,r=0){if(t<=0)return n;let o=Math.atan2(Math.sin(e-n),Math.cos(e-n)),a=1-Math.exp(-t*(i?37:19)),l=i?32:16,c=Math.min(.113,r);if(c>0&&s-t<c){let u=Tx(Math.max(0,s-t)/c),f=Tx(Math.min(1,s/c));a=Math.min(1,Math.max(0,(f-u)/Math.max(1e-8,1-u))),l=Math.min(66,Math.max(32,Math.PI*1.16/c))}let h=l*t;return n+Math.max(-h,Math.min(h,o*a))}function $d(n){let e=Math.max(0,Math.min(.585,n)),t=.45/.416,i=.116;return e<i?t*e*e/(2*i):e<=.363?t*(e-i*.5):.45-t*(.585-e)**2/(2*.222)}var{sin:ua,cos:to,max:Qd,min:Gs,hypot:ti,PI:Rx,atan2:ep,abs:Ix}=Math,Hl=n=>ep(ua(n),to(n));function Qw(n,e,t,i){let[s,r,o,a,l,c,h]=fo[t],u=o*(n.difficulty===2?.87:n.difficulty===0?1.13:1),f={key:t,name:s,clip:r,wind:u,recover:a*(e.rage?.81:1),radius:l,cone:c,power:h,elapsed:0,warning:!0,pose:0,stage:0,x:e.x,z:e.z,tx:n.x,tz:n.z,angle:i,damaged:!1};if(t==="spin"&&(f.angle=i+(e.cycle%2?1:-1)*1.26),t==="storm"&&(f.angle=i+.55),t==="arrow"||t==="rain"){let d=t==="rain"?.96:.53;f.tx+=n.mx*d,f.tz+=n.mz*d,n.sound("drawBow",e,.69)}else e.kind>=6?(n.sound(t==="counter"?"sheathe":t==="iaido"?"unsheathe":"danger",e),n.transmit("call",{label:s,phase:e.rage?2:1})):t==="knife"?n.sound("vanish",e,.78):t==="horn"?n.sound("order",e,.5):t==="thrust"&&n.sound("spear",e,.36);e.action=f,e.angle=i,e.walking=!1}function e2(n,e,t){let i=e.kind;if(i>=6){let s=Rm[i===6?0:e.rage?2:1],r=s[e.cycle%s.length];return t>(["charge","iaido","twins","storm","fan","spin"].includes(r)?13.5:r==="counter"?4.9:6.8)?null:r}if(t>Gt[i][3])return null;switch(i){case 0:return e.cycle%3?"cut":"back";case 1:return t<3.56&&e.cycle%2?"sweep":"thrust";case 2:return e.cycle%3?"arrow":"rain";case 3:return e.cycle%3?"bash":"thrust";case 4:return t>3.1?"knife":"cross";case 5:return e.calls<2?"horn":t<3?"cut":null}}function Ru(n,e,t,i,s){let r=ti(n,e);return r<=i+.17&&n*ua(t)+e*to(t)>=to(s)*r-.29}function Au(n,e,t,i,s){let r=n*ua(t)+e*to(t);return r>=-.55&&r<=i+.6&&Ix(n*to(t)-e*ua(t))<=s+.22}function Gl(n,e,t){let i=n.x-t.x,s=n.z-t.z,r=t.angle,o=t.key,a=ti(i,s);return o==="twins"?Au(i,s,r+Rx/4,13,1.03)||Au(i,s,r-Rx/4,13,1.03)||Au(i,s,r,13,1.05):o==="iaido"||o==="knife"||o==="thrust"?Au(i,s,r,t.radius,o==="iaido"?1.29:.92):o==="storm"?a<4.2||a>6.9&&a<10.3||a>13.1&&a<t.radius:o==="quake"?a<=t.radius:o==="spin"&&a<2.15||Ru(i,s,r,t.radius,t.cone)}function t2(n,e,t){let i=e.action,s=i.key;i.elapsed+=t;let r=i.elapsed-i.wind,o=n.x-e.x,a=n.z-e.z;if(r<0){i.pose=.43*Gs(1,i.elapsed/i.wind*1.56),s==="counter"&&ti(o,a)<5.46&&(i.pose=.21);return}let l=Gt[e.kind][4]*i.power*(e.buff>0?1.21:1)*(e.rage?1.12:1);if(i.stage===0){if(i.warning=!1,i.stage=1,e.kind>=6&&(e.exposed=s==="charge"||s==="series"||s==="guard"?0:Qd(.38,i.recover*.84),s==="counter"&&(e.exposed=1.17)),s==="arrow"||s==="rain"){n.sound("loose",e,.87);let c=s==="arrow"?1:3;for(let h=0;h<c;h++)n.project(e.x,e.z,i.tx+(h?h===1?2.2:-2.2:0),i.tz+(h?1.35:0),h===0?i.radius:1.56,l,(s==="rain"?.91:.38)+h*.059,s==="rain")}else if(s==="guard"||s==="horn"){e.calls++,e.kind===6&&(e.poise=Gs(e.maxPoise,e.poise+28));for(let c of n.enemies)ti(c.x-e.x,c.z-e.z)<12&&(c.buff=6);if(n.pulse(e.x,e.z,10,16744497),n.sound("order",e),n.story&&(e.kind===6?e.calls<=3:!n.siege.gate||["fork","bridge","yard"].includes(n.siege.phase)))for(let c of[-1,1]){let h=n.add(e.kind===6?3:0,e.x+3.4*c,e.z-2.1,e.kind===6?"squire":e.squad);h&&(h.awake=!0)}}else if(s!=="charge"&&s!=="counter"){if(s==="quake"||s==="storm"){if(n.pulse(e.x,e.z,s==="storm"?4.2:i.radius,16740405),s==="storm")for(let c of[7,10,13,16])n.pulse(e.x,e.z,c,12550911);n.sound("crush",e),n.shake(.24)}else n.sound(e.kind>=6?"rival":s==="thrust"?"spear":"swish",e,e.kind>=6?.94:.46),n.transmit("slash",{x:e.x,z:e.z,a:i.angle,w:i.cone,r:i.radius,color:e.kind===7?13404927:16737083,enemy:!0});Gl(n,e,i)&&n.injure(l,e,s),s==="twins"&&n.transmit("phantoms",{x:e.x,z:e.z,a:i.angle})}}if(s==="charge"&&r<.62){i.pose=.47+r*.31;let c=Gs(14,r*25);e.x=i.x+ua(i.angle)*c,e.z=i.z+to(i.angle)*c;let h=n.story?_s.findIndex((u,f)=>!n.siege.wrecked[f]&&$t(e,u)<2.36):-1;if(h>=0||n.practice&&ti(e.x,e.z)>14.2||n.kind===2&&ti(e.x,e.z)>=30.5){if(h>=0){n.siege.wrecked[h]=!0;let[u,f]=_s[h];n.transmit("burst",{x:u,z:f,count:27,color:16747070})}n.breakGuard(e,3.6),n.sound("pillar",e),n.shake(.36),n.note("\u76FE\u649E\u5931\u8861\u3000\u30FB\u3000\u7834\u52E2\u8FFD\u64CA",1.65),Ci(n,e);return}!i.damaged&&ti(n.x-e.x,n.z-e.z)<2.5&&(n.injure(l,e,s),i.damaged=!0)}else if(i.pose=Gs(1,.43+.23*Gs(1,r/.13)+.34*r/i.recover),(s==="knife"||s==="iaido"||s==="twins")&&r<.137){let c=Gs(1,r/.112)*Gs(i.radius,ti(i.tx-i.x,i.tz-i.z)+1.2);e.x=i.x+ua(i.angle)*c,e.z=i.z+to(i.angle)*c}s==="series"&&i.stage<3&&r>.32*i.stage&&(i.stage++,n.sound("spear",e),Gl(n,e,i)&&n.injure(l*.78,e,s),n.transmit("slash",{x:e.x,z:e.z,a:i.angle,w:i.cone,r:i.radius,color:16761930,enemy:!0})),r>=i.recover&&(e.action=null,e.kind===7&&(e.cycle%3===0||n.difficulty===2&&e.cycle%2===0)&&(e.relocate=.326,e.drift=e.cycle%2?1:-1),e.delay=e.kind>=6?e.rage?.18:.36:e.kind===2?1.82+n.rand():e.kind===5?3.6:.31+n.rand()*.49)}var zl=82,n2=292,Eu=new Int16Array(zl*n2),Cx=new Int16Array(340);function Px(n,e){Eu.fill(-1);let t=0,i=0,s=n.enemies;for(let o=0;o<s.length;o++){let a=s[o];a.hp<=0||(a.cell=Math.floor(a.x)+41+(Math.floor(a.z)+249)*zl,Cx[o]=Eu[a.cell],Eu[a.cell]=o,a.action?.warning&&(a.kind===2?i++:a.kind<6&&t++))}n.attackGap-=e,n.bowGap-=e;let r=n.boss;for(let o=0;o<s.length;o++){let a=s[o];if(a.hp<=0)continue;let l=a.kind;a.stun-=e,a.flash-=e,a.frost-=e,a.mark-=e,a.fire-=e,a.buff-=e,a.delay-=e,a.broken>0&&(a.broken-=e)<=0&&(a.poise=a.maxPoise,a.delay=.39),a.inv-=e,a.exposed=Qd(0,a.exposed-e),a.automatic-=e,a.x+=a.vx*e,a.z+=a.vz*e,a.vx*=Math.exp(-6.6*e),a.vz*=Math.exp(-6.6*e),a.y=Qd(0,a.y+a.vy*e),a.vy=a.y===0?0:a.vy-21*e;let c=n.x-a.x,h=n.z-a.z,u=ti(c,h)||.001,f=ep(c,h);if(a.walking=!1,(u<(l===2?19:16)||!n.story)&&(a.awake=!0),!a.awake)continue;if(a.stun<=0&&a.broken<=0&&a.y===0&&a.frost<=0&&!(n.practice&&(n.trial===0||n.course?.index<5||n.course?.next)))if(a.action)t2(n,a,e);else if(a.relocate>0){a.relocate-=e;let p=(n.story,0),g=n.story?-220:0,m=ti(a.x-p,a.z-g)>12?1.4:0,x=a.drift*h/u-.44*c/u+m*(p-a.x)/13,v=-a.drift*c/u-.44*h/u+m*(g-a.z)/13,S=Math.max(1,ti(x,v));a.x+=x/S*e*18,a.z+=v/S*e*18,a.angle=f,a.walking=!0,a.walk+=e*2.14,n.transmit("dash",{x:a.x,z:a.z,a:f})}else{a.angle+=Hl(f-a.angle)*Gs(1,e*13);let g=(l>=6||(l===2?i<(r?1:3)&&n.bowGap<=0:t<(r?2:n.difficulty===2?6:4)&&n.attackGap<=0))&&a.delay<=0?e2(n,a,u):null;if(g)Qw(n,a,g,f),a.cycle++,l===2?(i++,n.bowGap=r?1.29:.57):l<6&&(t++,n.attackGap=n.difficulty===0?.33:.22);else{let m=l===2?11.6:l===5&&a.calls<2?6.1:l===1?3.21:l>=6?2.96:1.79,x=u>m?1:l===2&&u<7.55&&u>2.04?-.68:0,v=0;if(l===4&&u>4?v=(o%2?1:-1)*.94:u<m+1.54&&l<6&&l!==2&&l!==1&&(v=(a.id%2?1:-1)*.27),l===2&&x===0&&u<10&&(v=.17),n.story){let M=null;if(a.squad==="defend"&&l!==2&&a.id%3!==0&&u>3.5)M=[0,-50];else if(n.siege.phase==="fork"&&Ix(h)>1.8){let b=[n.x,n.z],_=po(a,b);b!==_&&(M=_)}if(M){let b=M[0]-a.x,_=M[1]-a.z,y=ti(b,_);y>1.61&&(a.x+=b/y*a.speed*e,a.z+=_/y*a.speed*e,a.angle=ep(b,_),a.walking=!0,a.walk+=a.speed*e*.31),x=0,v=0}a.squad==="watch"&&l===2&&u>16&&(x=0,v=0)}let S=a.speed*(a.buff>0?1.25:1)*(l>=6&&u>7?1.79:1)*(n.kind===2?Gs(1.54,1+n.t/400):1);if(x||v){let M=S*e/u;a.x+=(c*x+h*v)*M,a.z+=(h*x-c*v)*M,a.walk+=S*e*.34,a.walking=!0}}}let d=l>=6?1.66:1.15;if(u<d&&a.y<.5&&n.move?.id!==6&&n.move?.id!==2&&a.action?.key!=="charge"){let p=(d-u)*.58/u;a.x-=c*p,a.z-=h*p}for(let p=-zl;p<=zl;p+=zl)for(let g=a.cell+p-1;g<=a.cell+p+1;g++)for(let m=Eu[g];m>=0;m=Cx[m]){if(m>=o)continue;let x=s[m],v=a.x-x.x,S=a.z-x.z,M=v*v+S*S,b=l>=6||x.kind>=6?1.28:.878;if(M<b*b&&M>1e-6){let _=(b/Math.sqrt(M)-1)*.32;!a.action&&l<6&&(a.x+=v*_,a.z+=S*_),!x.action&&x.kind<6&&(x.x-=v*_,x.z-=S*_)}}Ci(n,a)}for(let o of n.projectiles)o.time+=e,!o.done&&o.time>=o.duration&&(n.transmit("arrowImpact",{x:o.x,z:o.z,r:o.r}),ti(n.x-o.x,n.z-o.z)<o.r+.2&&n.injure(o.power,o,"arrow"),o.done=!0);n.projectiles.length&&(n.projectiles=n.projectiles.filter(o=>!o.done))}var{abs:da,atan2:np,cos:gs,sin:di,exp:tp,hypot:fa,min:no,max:dr,PI:Cu}=Math,ni=(n,e,t)=>dr(e,no(t,n)),pi=n=>np(di(n),gs(n)),qt=(n,e,t)=>n+(e-n)*t,Wn=(n,e)=>1-tp(-n*e);function ip(n="shoulder",e=!1){return{shoulder:n==="shoulder",close:n==="close",wide:e,yaw:0,pitch:0,target:1,zoom:1,manual:0,side:1,portrait:!1,portraitYaw:0,portraitPitch:0,reveal:0,actualYaw:0,cutBack:!1,pass:0}}function Iu(n,e,t=0){if(n.portrait){n.portraitYaw=pi(n.portraitYaw-e),n.portraitPitch=ni(n.portraitPitch+t,-.23,.33);return}n.yaw=pi(n.yaw-e),n.shoulder&&(n.pitch=ni(n.pitch+t,-.24,.47)),n.manual=.62}function Lx(n,e,t){if(n.manual=dr(0,n.manual-t),n.pass=dr(0,n.pass-t),n.wide||!n.shoulder||n.manual||n.portrait)return;if(e.target<0){if(e.move?.turnToTarget&&!e.mx&&!e.mz){let c=pi(e.move.a+Cu-n.yaw);n.yaw=pi(n.yaw+ni(c*Wn(8,t),-t*5.9,t*5.9))}return}let i=e.enemies.find(c=>c.id===e.target&&c.hp>0);if(!i)return;let s=e.x-i.x,r=e.z-i.z,o=e.move;if(o?.id===6||o?.id===2){let c=o.id===6?26*o.remain:24*dr(0,o.remain-.39*o.duration),h=di(o.a)*c,u=gs(o.a)*c;(n.pass>0||s*(s+h)+r*(r+u)<0)&&(n.pass=.32,s+=h,r+=u)}if(s*s+r*r<.28)return;let a=pi(np(s,r)-n.yaw);n.pass>0&&da(a)>2.93&&(a=-n.side*da(a));let l=n.pass>0?7.25:4.8;n.yaw=pi(n.yaw+ni(a*Wn(n.pass>0?11:9,t),-t*l,t*l))}function Nx(n,e,t){let i=e*gs(n)-t*di(n),s=-e*di(n)-t*gs(n);return pi(n+Cu-i*(.25+ni(s,0,1)*.31))}function Dx(n,e,t=32){let i=di(e),s=gs(e),r=null,o=1/0;for(let a of n.enemies){if(a.hp<=0)continue;let l=a.x-n.x,c=a.z-n.z,h=-l*i-c*s,u=l*s-c*i,f=fa(l,c);if(h<=.12||f>t||da(u)>h*1.14+.65)continue;let p=da(np(u,h+.4))*11+f*.26-(a.kind>=6?1.25:0);p<o&&(o=p,r=a)}return r}function sp(n,e,t=!n.portrait){n.portrait=!!(t&&n.shoulder&&!n.wide&&!e.bench),n.portraitYaw=pi(e.face+.225),n.portraitPitch=.028,n.manual=0}function rp(n,e,t){n.portrait&&(t.x||t.z||t.slash||e.buffer||e.charge>0||e.hurt>0||e.move||e.modal||e.enemies.some(i=>i.hp>0&&i.action?.warning&&i.action.power>0&&fa(i.x-e.x,i.z-e.z)<13))&&(n.portrait=!1,n.cutBack=!0)}function Ux(){let n=!1,e=0,t=0,i=0,s=0,r=0,o=1,a=0,l=0,c=0,h=0,u=0,f=0,d=0,p=0,g=0,m=0;function x(){n=!1}function v(S,M,b,_,y,w){let A=b.target>=0,I=A?b.enemies?.find(Le=>Le.id===b.target&&Le.hp>0):null,C=I?fa(I.x-b.x,I.z-b.z):100,R=no(1,fa(b.mx||0,b.mz||0)),L=b.move||b.charge>0||b.air>0?1:A?.58:0,N=b.air>0?di(Cu*b.air/.69):0,T=I?ni((10-C)/6,0,1):0,F=!n||fa(b.x-c,b.z-h)>5,U=M.portrait?1:0;F&&(i=_,s=N,o=M.side,e=L,t=R,u=T,p=0,g=0,m=0,a=l=r=0,c=b.x,h=b.z,n=!0,f=U?pi(M.portraitYaw-M.yaw):0,d=U),M.cutBack&&(d=f=0,M.cutBack=!1);let B=U?pi(M.portraitYaw-M.yaw):0,X=pi(B-f);f=pi(f+ni(X*Wn(11,y),-5.85*y,5.85*y)),d=qt(d,U,Wn(7.2,y)),M.reveal=d;let W=b.x-c,q=b.z-h;c=b.x,h=b.z,t=qt(t,R,Wn(7,y)),i=qt(i,_,Wn(16,y)),e=qt(e,L,Wn(L>e?12:3.3,y)),s=qt(s,N,Wn(16,y)),o=qt(o,M.side,Wn(11,y)),r=qt(r,no(.26,w),Wn(28,y)),u=qt(u,M.manual>0?0:T,Wn(6.5,y));let Q=b.move,$=Q?.duration>0?ni(1-Q.remain/Q.duration,0,1):0,V=Q&&Q.id!==6?di(Cu*$)**2:0,te=Q?.clip===3?-1:Q?.clip===2?1:0;g=qt(g,te*V,Wn(12,y));let le=I?.action?.warning?ni(1-C/9,0,1):0;p=qt(p,le,Wn(9,y)),m=qt(m,I&&M.pass>0&&!M.manual?1:0,Wn(M.pass>0?16:6,y));let me=(.32*u*o*(1-m)+.046*g)*(1-d),ae=M.yaw+f+me;M.actualYaw=ae;let Pe=di(ae),Ke=gs(ae);a=ni((a+W*Ke-q*Pe)*tp(-16*y),-.24,.24),l=ni((l-W*Pe-q*Ke)*tp(-14*y),-.26,.39);let Ne=ni(S.aspect,.48,2.1),Y=dr(0,1.36-Ne),be=3.48+.85*e+.32*t+.16*u+.39*p+1.78*m+.44*s+1.65*Y,fe=qt(be,1.91+Y*1.08,d)*M.zoom,Ie=qt(.151+.072*e+.045*t+.095*u+.075*p+.195*m+M.pitch,M.portraitPitch,d),ke=i+qt(2.02-.19*e-.108*t-.052*u+s*.92,2.3,d),He=dr(1.32,fe*gs(Ie)+l-r*.41),Ze=qt(o*no(2.47,fe*Ne*(.362-.035*e+.032*u)),-fe*Ne*.122,d)-a,st=dr(_+1.04,ke+fe*di(Ie)+r*.141);S.position.set(b.x+Pe*He+Ke*Ze,st,b.z+Ke*He-Pe*Ze);let it=qt(4.1+.62*e,3.65,d),pt=o*no(.086,Ne*.055)*(1-d),bt=b.x-Pe*it+Ke*pt,tt=b.z-Ke*it-Pe*pt,G=u*(1-d),wt=I?m*(1-d)*no(1,7/dr(1,C)):0;return S.lookAt(qt(qt(bt,b.x-di(M.yaw)*3.68,G*.35),qt(b.x,I?.x??b.x,.53),wt),ke-qt(it*Math.tan(Ie),.38,wt),qt(qt(tt,b.z-gs(M.yaw)*3.68,G*.35),qt(b.z,I?.z??b.z,.53),wt)),He}return{reset:x,place:v}}function Fx(n,e){let t=di(e),i=gs(e),s=null,r=.78;for(let o of n.enemies){let a=o.action;if(!a?.warning||a.damaged||o.hp<=0||a.key==="horn"||a.key==="counter")continue;let l=a.wind-a.elapsed;if(l<0||l>r)continue;let c=o.x-n.x,h=o.z-n.z,u=c*i-h*t,f=h*i+c*t;if(!(f<-da(u)*.47)){if(a.key==="arrow"||a.key==="rain"){if(fa(n.x-a.tx,n.z-a.tz)>2.3)continue}else if(!Gl(n,o,a))continue;r=l,s={side:da(u)<f*.48?0:Math.sign(u),imminent:l<.28}}}return s}var op=.181;function Pu(n,e){let t=di(e),i=gs(e),s=null,r=.87,o=null;for(let a of n.enemies){if(a.hp<=0)continue;a.id===n.target&&(o=a);let l=a.action;if(!l?.warning||l.damaged||!l.power||["arrow","rain","counter","charge"].includes(l.key))continue;let c=a.x-n.x,h=a.z-n.z;if(-(c*t+h*i)<-.05||!Gl(n,a,l))continue;let u=l.wind-l.elapsed;u<=0||u>r||(r=u,s=a)}if(s&&n.inv<=0){let a=!(n.cooldowns?.[6]>0)&&(!n.move||n.move.fired);return{enemy:s,state:r<op&&a?"evade":"threat",progress:ni(r/no(s.action.wind,.87),0,1)}}if(o){let a=o.action?.warning&&o.action.key==="counter";return{enemy:o,state:a?"counter":o.exposed>0||o.broken>0?"open":"lock",progress:0}}return null}var{min:lp,max:Lu,abs:Ox,hypot:Gx,cos:i2,sin:s2,PI:Hx}=Math;function Xt(n,e,t,i,s,r=1.83,o=6){let a=s.length;for(let l=0;l<a;l++){let c=lp(a-kx(l,o)*o,o),h=(l%o-(c-1)/2)*r;n.add(s[l],t+h+(n.rand()-.5)*.46,i-kx(l,o)*1.47,e)}}function kx(n,e){return Math.floor(n/e)}function Vx(n){let e=n.kind===0;n.siege={phase:"vanguard",region:0,front:-22,rear:9,challenge:Math.floor(n.rand()*3),start:0,wave:0,reinforce:12,gate:!1,watch:!1,east:!1,west:!1,saved:!1,failed:!1,medic:100,medicTimer:34,attackers:0,flames:[!0,!0],seals:[0,0],progress:0,route:"",first:0,arrows:0,warning:0,clock:0,delayed:0,defend:0,defendWaves:0,drops:[],elapsed:0,bridgeWin:!1,targets:[],wrecked:[!1,!1,!1,!1],retaking:!1,held:0,pressure:!1,packing:0,patrol:0,rescued:0,escort:[-23,-87],escortStep:0,escortTime:0,wall:!1,suppressed:!1,firstGate:!1,subWave:0,stage:0,signal:0,rank:0,band:0},n.cooldowns[5]=e?24:16,n.cooldowns[4]=e?7:3,n.cooldowns[3]=1.84,Vl(n,0),n.note("\u57CE\u5916\u6AFB\u9053\u3000\u30FB\u3000\u7834\u9663",2.1),n.transmit("intro",{tip:"\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u5F8C\u518D\u63A5 J"})}function Vl(n,e){let t=n.kind===0,i=n.siege;if(i.wave=e,i.start=n.t,e===0&&Xt(n,"vanguard",0,-7,[0,0,0,0,0,0,0,0,0,0,0,0],2,6),e===1&&(Xt(n,"vanguard",-4,-13,[0,0,0,0,0,0,0,0,0,0],1.6,5),Xt(n,"vanguard",6,-16,[0,0,0,0,0,0,0,0],1.6,4),n.note("\u82B1\u5D50 U\u3000\u30FB\u3000\u6383\u958B\u5305\u570D")),e===2&&(i.phase="spear",i.front=-36,Xt(n,"spears",0,-20,[1,1,1,1,1,1,1,1,1,1,1,1],1.9),Xt(n,"spears",-7,-24,[0,0,0,1,1,1,0],1.72,4),Xt(n,"watch",13,-29,[2,2,2,2,2,2],1.63,3),n.note("\u9577\u69CD\u9663\u3000\u30FB\u3000\u6A6B\u79FB\u8EB2\u958B\u7A81\u523A",2.15),n.sound("order")),e===3&&(Xt(n,"spears",3,-26,[0,1,0,1,1,0,0,0,1,0,0,1],1.85),Xt(n,"spears",-10,-22,[0,0,1,0,0,0],1.85,3),n.note("\u7A7F\u96F2 L\u3000\u30FB\u3000\u7A81\u7834\u5F8C\u63A5 J \u56DE\u5929")),e===4){if(i.phase="camp",i.region=1,i.front=-59,i.reinforce=n.t+(t?11:14),i.wavesLeft=t?5:3,t)for(let s of[-1,1])mo(i,"drum",s*12.5,-52,410,"\u8ECD\u9F13");Xt(n,"camp",0,-43,[1,1,0,0,1,1,0,1,0,0,1,0,0,0,0,0,0,0],2);for(let s of[-1,1])Xt(n,"camp",s*8,-49,[2,1,2,0,0,0,0,1,1,0,0,0],1.73,4);t||Xt(n,"camp",0,-52,[5,3,5],2),n.note("\u8ECD\u65D7\u73FE\u8EAB\u3000\u30FB\u3000\u9760\u8FD1\u91D1\u8272\u6230\u5708",2),n.sound("order")}}function Wt(n,e){let t=0;for(let i of n.enemies)i.squad===e&&i.hp>0&&t++;return t}function Nu(n,e){n.checkpointName=e,n.checkpointDue=!0,n.transmit("checkpoint",{label:e})}function r2(n){let e=n.siege;e.phase="fork",e.region=2,e.rear=-41,e.front=-109,e.progress=0,e.targets=[];for(let[t,i]of[[18,-81],[21,-95]])mo(e,"engine",t,i,804,"\u7BAD\u8ECA");n.enemies.length=0,n.clearDanger(),n.heal(55),Xt(n,"east",22,-84,[1,1,3,1,0,1,1,0,0,0,0,1,2,2,2,2,2,2,5],1.75,5),Xt(n,"west",-22,-85,[4,0,0,1,0,4,0,4,1,1,3,4,0,0,4,0,4,1,5],1.73,5),Xt(n,"path",0,-73,[0,1,0,1,1,0,0,0,4,0,4,0],2.15),e.challenge===0&&Xt(n,"east",23,-94,[2,2,2,2]),e.challenge===1&&Xt(n,"west",-24,-94,[4,4,4,4]),Xt(n,"path",0,-101,[3,3,3,3,3,3,1,1,1,1,1,1],2.09),n.note("\u6771\u8DEF\u65B7\u7BAD\u3000\u30FB\u3000\u897F\u8DEF\u6551\u63F4\u3000\u30FB\u3000\u4E2D\u8DEF\u76F4\u653B",3.1),Nu(n,"\u6AFB\u9053\u8ECD\u71DF")}function o2(n){let e=n.siege;e.phase="bridge",e.region=3,e.rear=-99,e.front=-149,e.arrows=n.t+7,e.wave=0,e.saved=e.saved||e.west,e.targets=[],e.patrol=0,e.west||(e.failed=!0),n.enemies.length=0,n.clearDanger(),e.saved&&n.heal(90),Xt(n,"guard",0,-119,[3,3,3,3,3,1,1,1,1,1,0,1,0,1,0,4,4,4,4,4],2.23,5),Xt(n,"guard",0,-133,[2,2,5,2,2,3,1,3,1,3],2.18,5),e.challenge===2&&Xt(n,"guard",0,-128,[3,3,3,3]),n.note(e.east?"\u7BAD\u6A13\u6C89\u9ED8\u3000\u30FB\u3000\u7A81\u7834\u6A4B\u9632":"\u6771\u6A13\u4ECD\u5728\u3000\u30FB\u3000\u7576\u5FC3\u9F4A\u5C04",2.68),n.sound("order"),Nu(n,"\u8D64\u6A4B\u5357\u7AEF")}function Bx(n,e){let t=n.siege;t.phase=e===6?"gengaku":"ayano",n.clearDanger(),n.enemies.length=0,n.add(e,0,e===6?-135:-227,"lord");let i=n.boss;i.awake=!0,i.delay=1.4,e===6?(t.rear=-114,t.front=-148,n.z=-121):(t.region=5,t.rear=-204,t.front=-239,n.z=-210,t.arrows=n.t+18,t.wave=0),n.x=0,n.face=Hx,n.target=i.id,n.move=null,n.buffer=null,n.inv=1.4,n.notice=0,n.charge=0,n.sound("challenge"),n.modal="duel",n.heal(e===6?45:68),n.cooldowns.fill(0),Nu(n,e===6?"\u9435\u58C1\u30FB\u7384\u5CB3":"\u6727\u6708\u30FB\u7DBE\u4E43")}function a2(n){let e=n.siege;e.rear=-137,e.front=-201,e.phase="yard",e.region=4,e.start=n.t,e.wave=0,e.progress=0,e.targets=[],n.z=-146,n.x=0,n.heal(66);for(let[t,i]of[qe.first,qe.second].entries())Xt(n,"beacon"+t,i[0],i[1]+4,[1,3,1,3,0,4,4,0,1,3,2,2,5,2,2],1.89,5);Xt(n,"gate",0,-163,[0,1,3,3,1,0,0,1,0,1,0,0,4,4,0,0,4,4],2.07),Xt(n,"gate",0,-184,[3,3,1,1,3,3,2,2,5,5,2,2,0,0,0,0,0,0],1.96),Nu(n,"\u57CE\u5167\u5EAD\u9662"),n.note("\u7184\u6EC5\u70FD\u706B\u3000\u30FB\u3000\u963B\u6B62\u5929\u5B88\u63F4\u8ECD",2.27)}function zx(n,e,t,i,s,r=2.7){let o=$t(n,e),a=n.enemies.some(l=>l.hp>0&&$t(l,e)<r);return o<t&&!a?lp(1,i+s/3.35):Lu(0,i-(o>=t?s*.082:0))}function Nn(n,e,t,i,s,r=2){Xt(n,e,t,i,s,r);for(let o of n.enemies)o.squad===e&&(o.awake=!0)}function ap(n){let e=n.siege;e.arrows=n.t+(e.challenge===0?5.4:8.7),n.sound("drawBow");for(let t=0;t<5;t++){let i=t*Math.PI*.5;n.project(e.phase==="defend"?13:23,e.phase==="defend"?-29:-87,n.x+(t?i2(i)*3.3:0),n.z+(t?s2(i)*3.3:0),1.6,10,1.25+.08*t,!0)}}function l2(n,e){let t=n.siege,[i,s]=t.escort;if(Wt(n,"ambush")||$t(n,t.escort)>10.5)return!1;let[r,o]=[[-14,-94],[-5,-101]][t.escortStep],a=Gx(r-i,o-s);return a>.15?(t.escort[0]+=(r-i)/a*e*3.24,t.escort[1]+=(o-s)/a*e*3.24,t.escortTime+=e,!1):t.escortStep?(t.west=!0,t.saved=!0,t.route+="\u897F",t.challenge===1&&(n.extraLife+=25,n.heal(25)),n.rewardFx(...t.escort),n.spoils("\u88DC\u7D66\u5175\u7684\u8B1D\u79AE"),!0):(t.escortStep++,Nn(n,"ambush",-6,-98,[3,3,1,1,4,4,1,4,4,0,1,4,1,2,2,1,4,0],1.64),n.note("\u4F0F\u5175\u3000\u30FB\u3000\u5B88\u4F4F\u7CE7\u9053"),n.sound("step"),!1)}function Wx(n,e){let t=n.siege;t.elapsed+=e;for(let s of t.targets)s.flash=Lu(0,s.flash-e);let i=n.kind===0;switch(!t.watch&&t.wave>=2&&["camp","spear","defend"].includes(t.phase)&&!Wt(n,"watch")&&(t.watch=!0,n.note("\u5F13\u9663\u5DF2\u7834\u3000\u30FB\u3000\u53CD\u653B\u4E0D\u518D\u6709\u7BAD\u96E8",2.5),n.heal(18),n.sound("flag")),t.phase){case"vanguard":if(!Wt(n,"vanguard"))if(!t.wave)Vl(n,1);else if(i&&t.subWave<2){t.subWave++;for(let s of[-1,1])Nn(n,"vanguard",s*(t.subWave===1?14:11),t.subWave===1?-11:-18,[0,0,0,0,0,0,0,0,0,0,0,0],1.92);n.note(t.subWave===1?"\u5DE6\u53F3\u593E\u64CA\u3000\u30FB\u3000\u6309 U \u65CB\u98A8\u6383\u8569":"\u5408\u6D41\u65B7\u5F8C\u3000\u30FB\u3000\u8A66\u8A66 L \u7A81\u9032")}else t.subWave=0,Vl(n,2);break;case"spear":if(!Wt(n,"spears"))if(t.wave===2)Vl(n,3);else if(i&&t.subWave<2){t.subWave++;for(let s of[-1,1])Nn(n,"spears",s*12,-30,[1,0,1,0,1,0,0,1,1,1,0,0],1.65);n.note(t.subWave===1?"\u9577\u69CD\u5408\u64CA\u3000\u30FB\u3000\u7A7A\u767D\u9375\u9583\u8EAB\u518D\u63A5 J":"\u524D\u92D2\u672B\u9663\u3000\u30FB\u3000O \u65BD\u653E\u5343\u672C\u6AFB")}else Vl(n,4);break;case"camp":{if(n.t>=t.reinforce&&t.wavesLeft>0&&(t.wavesLeft--,t.reinforce=n.t+(i?12:17),Nn(n,"camp",t.wavesLeft%2?-8:8,-56,[0,1,0,0,1,0,0,1,0,0],1.72),n.note("\u6575\u71DF\u589E\u63F4\u3000\u30FB\u3000\u5347\u65D7\u53EF\u622A\u65B7\u63F4\u8ECD"),n.sound("order")),t.targets.some(s=>s.hp>0))break;if(t.progress=zx(n,qe.camp,4.5,t.progress,e,5.3),t.progress>=1){t.gate=!0,t.phase="defend",t.defend=n.t,t.defendWaves=0,t.reinforce=n.t+.55,t.arrows=n.t+3,t.held=1,t.targets=[],t.rear=-25,n.note("\u596A\u65D7\u6210\u529F\u3000\u30FB\u3000\u963B\u64CB\u6700\u5F8C\u53CD\u653B",2),n.sound("flag"),n.heal(48),n.rewardFx(...qe.camp);for(let s of n.enemies)s.squad!=="watch"&&(s.awake=!0)}break}case"defend":{!t.watch&&n.t>t.arrows&&ap(n);let s=i?6:3,r=n.enemies.some(a=>a.squad==="defend"&&a.hp>0&&$t(a,qe.camp)<4),o=$t(n,qe.camp)<4.5;if(!o&&r?(t.pressure||(n.note("\u8ECD\u65D7\u544A\u6025\u3000\u30FB\u3000\u8FD4\u56DE\u91D1\u5708",2),n.sound("order")),t.pressure=!0,t.held=Lu(0,t.held-e*.153),t.held<=0&&!t.retaking&&(t.retaking=!0,n.note("\u6575\u8ECD\u596A\u65D7\u3000\u30FB\u3000\u56DE\u5230\u5708\u5167\u91CD\u65B0\u5360\u9818",2.2),n.sound("loss"))):(t.pressure=!1,o&&!r&&(t.held=lp(1,t.held+e*.23)),t.retaking&&t.held>=1&&(t.retaking=!1,n.note("\u8ECD\u65D7\u596A\u56DE"),n.sound("flag"))),t.progress=t.held,!t.retaking&&t.defendWaves<s&&n.t>=t.reinforce){if(t.defendWaves===s-1){for(let a of[-1,1])Nn(n,"defend",14*a,-44,[1,1,1,0,0,0,1,1,0,0,1,0,2,1,0,0,2,1],1.46);i||Nn(n,"defend",0,-55,[3,3,3,3,3,5])}else t.defendWaves%2===0?(Nn(n,"defend",-10,-54,[1,0,1,0,1,0,0,1,0,1,0,0],1.6),Nn(n,"defend",11,-53,[1,0,1,0,1,0,2,2,2,0],1.65)):(Nn(n,"defend",0,-56,[1,0,1,1,0,1,0,0,0,0,0,0,2,1,0,0,1,2],2.24),Nn(n,"defend",0,-39,[0,0,1,0,1,0,1,1,1,1,0,0],1.8));t.defendWaves++,t.reinforce=n.t+(i?12:9),n.note("\u53CD\u653B\u3000"+t.defendWaves+" \uFF0F "+s),n.sound("order")}!t.retaking&&t.defendWaves>=s&&!Wt(n,"defend")&&!Wt(n,"camp")&&(i?n.victory():r2(n));break}case"fork":{if(!t.east&&t.targets.some(s=>s.hp>0)&&n.x>9&&n.t>t.arrows){n.sound("drawBow"),t.arrows=n.t+5.5;for(let s of t.targets)if(s.hp>0)for(let r=-1;r<=1;r++)n.project(s.x,s.z,n.x+r*2.5,n.z+r*.65,1.46,11,1.61,!0)}if(!t.east&&!Wt(n,"east")&&!t.targets.some(s=>s.hp>0)&&(t.east=!0,t.route+="\u6771",n.note("\u6771\u6A13\u653B\u9677\u3000\u30FB\u3000\u8D64\u6A4B\u9F4A\u5C04\u505C\u6B62"),n.sound("flag"),n.rewardFx(...qe.east),t.challenge===0&&(n.cooldowns[5]=0),n.heal(32)),!t.west&&!t.failed&&(($t(n,qe.west)<16||t.attackers)&&(t.attackers=1),t.attackers)){if(Wt(n,"west")>0)t.medicTimer=Lu(0,t.medicTimer-e),t.medic=100*t.medicTimer/34,t.medicTimer||(t.failed=!0,n.note("\u6551\u63F4\u903E\u6642\u3000\u30FB\u3000\u88DC\u7D66\u5175\u64A4\u96E2"),n.sound("loss"));else if(t.rescued||(t.rescued=1,n.rewardFx(...qe.west),n.heal(35),n.note("\u8B77\u9001\u88DC\u7D66\u5175\u3000\u30FB\u3000\u8DDF\u96A8\u9752\u8272\u6230\u65D7",2.35),n.sound("ally"),Nn(n,"ambush",-14,-96,[4,4,1,0,1,4,4,4,0,1,0,0],1.51)),l2(n,e))return}n.z<-106&&Ox(n.x)<11.45&&o2(n);break}case"bridge":if(!t.east&&n.t>t.arrows&&ap(n),!Wt(n,"guard")&&n.z<-112)if(t.patrol<2){t.patrol++,Nn(n,"guard",0,t.patrol===1?-139:-122,[3,1,1,3,1,3,1,1,3,3,1,3,0,0,4,4,1,1,2,2,5,2,2,5],1.85);for(let s of[-1,1])Nn(n,"guard",s*6,t.patrol===1?-115:-142,[4,4,0,1,1,4,1,4,1],1.48);n.note(t.patrol===1?"\u593E\u64CA\u3000\u30FB\u3000\u512A\u5148\u6253\u65B7\u865F\u4EE4":"\u6A4B\u982D\u89AA\u885B\u3000\u30FB\u3000\u84C4\u529B\u64CA\u7834\u76FE\u9663",2.03),n.sound("order")}else Bx(n,6);break;case"gengaku":n.boss?!t.east&&n.t>t.arrows&&ap(n):(t.bridgeWin=!0,t.phase="chest",n.clearDanger(),n.enemies.length=0,n.target=-1,n.move=null,n.inv=1,n.x=0,n.z=-129,n.face=Hx,n.rewardFx(0,-134),t.challenge===2&&n.heal(999),n.note("\u7384\u5CB3\u6557\u9000\u3000\u30FB\u3000\u4E0A\u524D\u53D6\u5BF6",2.5),n.sound("treasure"));break;case"chest":$t(n,[0,-134])<3.2&&(t.phase="toYard",n.spoils("\u8D64\u6A4B\u6230\u5229\u54C1"));break;case"toYard":a2(n);break;case"yard":{for(let[s,r]of[qe.first,qe.second].entries())t.flames[s]&&(t.seals[s]=zx(n,r,4.12,t.seals[s],e,4),t.seals[s]>=1&&(t.flames[s]=!1,n.rewardFx(...r),n.heal(24),n.sound("flag"),n.note((s?"\u6771":"\u897F")+"\u70FD\u706B\u5DF2\u7184\u3000\u30FB\u3000\u63F4\u8ECD\u6E1B\u4E00\u6CE2")));if(!Wt(n,"gate"))if(t.wave===0)t.wave=1,Nn(n,"gate",0,-193,[4,1,1,4,3,3,1,2,5,2,1,4,0,3,1,3,0,0],2.08),n.note("\u5929\u5B88\u89AA\u885B\u968A\u3000\u30FB\u3000\u51FA\u64CA");else if(t.wave===1){t.wave=2,t.wall=!0;for(let s of[-1,1])mo(t,"gate",s*4.8,-196,1280,"\u9580\u9582");n.note("\u64CA\u7834\u5169\u5074\u9580\u9582\u3000\u30FB\u3000H \u84C4\u529B",2.5),n.sound("order")}else if(t.targets.some(s=>s.hp>0)){if(t.wave===2&&t.targets.some(s=>s.hp<=0)){t.wave=3;for(let s of[-1,1])Nn(n,"gate",s*10,-188,[4,4,4,1,0,0,1,1,3,3,0,4]);n.note("\u5167\u9580\u4F0F\u5175\u3000\u30FB\u3000\u5F8C\u65B9\u4F86\u8972",1.64)}}else t.wall?(t.wall=!1,n.note("\u57CE\u9580\u5DF2\u7834\u3000\u30FB\u3000\u9032\u5165\u5929\u5B88"),n.sound("doors"),n.rewardFx(0,-197)):n.z<-196&&Ox(n.x)<9&&Bx(n,7);break}case"ayano":if(!n.boss){n.victory();return}n.t>t.arrows&&t.wave<t.flames.filter(Boolean).length&&(Nn(n,"final",0,-234,[3,1,4,4,1,3,2,2,1,1,2,2]),t.arrows=n.t+26,t.wave++,n.note("\u70FD\u706B\u5F15\u4F86\u63F4\u8ECD"),n.sound("order"))}}function Bi(n,e){let t=null,i=1e10;for(let s of n.enemies){if(s.hp<=0||e&&s.squad!==e)continue;let r=Gx(s.x-n.x,s.z-n.z);r<i&&(t=s,i=r)}return t?[t.x,t.z]:null}function Hs(n){let e=n.siege;if(!e)return null;let t=e.watch?"\u2713 \u9AD8\u53F0\u5F13\u9663\u5DF2\u7834":"\u652F\u7DDA\u3000\u64CA\u7834\u6771\u5074\u5F13\u968A\u3000\u5269 "+Wt(n,"watch")+" \u4EBA",i=c=>e.east?"\u2713 \u6771\u6A13\u5DF2\u5236\u58D3":c,s,r,o,a,l=mc(n,300);switch(e.phase){case"vanguard":s="\u64CA\u6F70\u5148\u92D2\u3000"+Wt(n,"vanguard")+" \u4EBA",r="\u6309\u4F4F J \u4E94\u9023\u65AC\u3000\xB7\u3000K \u6311\u7A7A\u63A5 J",o=Bi(n,"vanguard");break;case"spear":s="\u7A81\u7834\u69CD\u9663\u3000"+Wt(n,"spears")+" \u4EBA",r=t,o=Bi(n,"spears");break;case"camp":if(l){s="\u6467\u6BC0\u589E\u63F4\u8ECD\u9F13\u3000"+e.targets.filter(c=>c.hp<=0).length+" \uFF0F 2",r="\u9760\u8FD1\u8ECD\u9F13\u3000\xB7\u3000\u9023\u65AC\u6216\u84C4\u529B\u7834\u58DE",o=[l.x,l.z],a=1-l.hp/l.maxHp;break}s="\u596A\u53D6\u8ECD\u65D7\u3000"+Math.floor(e.progress*100)+"%",r=$t(n,qe.camp)>4.5?t:n.enemies.some(c=>$t(c,qe.camp)<5.3)?"\u6E05\u9664\u5708\u5167\u5B88\u8ECD\uFF0C\u963B\u6B62\u6575\u65B9\u589E\u63F4":"\u7559\u5728\u91D1\u8272\u6230\u5708\u5167\u5347\u65D7",o=qe.camp,a=e.progress;break;case"defend":s=e.retaking?"\u596A\u56DE\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":e.pressure?"\u56DE\u9632\u8ECD\u65D7\u3000"+Math.floor(e.held*100)+"%":"\u5B88\u4F4F\u8ECD\u65D7\u3000"+e.defendWaves+" \uFF0F "+(n.kind===0?6:3),a=e.held,r="\u53CD\u653B\u90E8\u968A\u3000"+(Wt(n,"defend")+Wt(n,"camp"))+" \u4EBA\u3000\xB7\u3000"+(e.watch?"\u7BAD\u96E8\u5DF2\u505C":"\u7576\u5FC3\u7BAD\u96E8"),o=e.pressure||e.retaking?qe.camp:Bi(n,"defend")||Bi(n,"camp")||qe.camp;break;case"fork":s="\u5317\u4E0A\u8D64\u6A4B\u3000\u6216\u5148\u652F\u63F4\u5169\u7FFC",r=(e.west?"\u2713 \u897F\u8DEF\u6551\u63F4":e.failed?"\u897F\u8DEF\u64A4\u9000":e.attackers?"\u6551\u63F4 "+Math.ceil(e.medicTimer)+" \u79D2\u3000\u5269 "+Wt(n,"west")+" \u4EBA":"\u897F\u8DEF\u6551\u63F4\u53D6\u5BF6")+"\u3000\uFF0F\u3000"+(e.east?"\u2713 \u6771\u6A13":"\u6771\u6A13\u65B7\u7BAD "+Wt(n,"east")),o=[0,-108],!e.west&&!e.failed&&e.rescued&&n.x<3?(s="\u8B77\u9001\u88DC\u7D66\u5175\u3000"+e.escortStep+" \uFF0F 2",r=Wt(n,"ambush")?"\u64CA\u9000\u4F0F\u5175\u3000\u5269 "+Wt(n,"ambush")+" \u4EBA":"\u9760\u8FD1\u9752\u8272\u8ECD\u65D7\u3000\xB7\u3000\u8DDF\u96A8\u88DC\u7D66\u5175",o=Bi(n,"ambush")||e.escort):!e.west&&!e.failed&&n.x<-11?o=Bi(n,"west")||e.escort:!e.east&&n.x>11&&(s=l?"\u7834\u58DE\u7BAD\u8ECA\u3000"+e.targets.filter(c=>!c.hp).length+" \uFF0F 2":"\u8085\u6E05\u7BAD\u6A13\u3000"+Wt(n,"east")+" \u4EBA",r=l?"\u9760\u8FD1\u7BAD\u8ECA\u4EE5 J \u9023\u65AC\u3000\xB7\u3000H \u84C4\u529B":"\u6B64\u8DEF\u653B\u9677\u5F8C\uFF0C\u8D64\u6A4B\u4E0D\u518D\u843D\u7BAD",o=l?[l.x,l.z]:Bi(n,"east"),l&&(a=1-l.hp/l.maxHp));break;case"bridge":s="\u64CA\u7834\u6A4B\u9632\u3000"+Wt(n,"guard")+" \u4EBA",r=i("\u6771\u6A13\u9F4A\u5C04\u3000\xB7\u3000\u79FB\u51FA\u7D05\u5708"),o=Bi(n,"guard")||qe.bridge;break;case"gengaku":s="\u64CA\u6557\u7384\u5CB3",r="\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\u3000\xB7\u3000\u84C4\u529B H \u7834\u52E2",o=Bi(n,"lord");break;case"chest":case"toYard":s="\u9818\u53D6\u8D64\u6A4B\u6230\u5229\u54C1",r="\u63A5\u8FD1\u5BF6\u7BB1\uFF0C\u9078\u64C7\u4E00\u4EF6\u5BF6\u7269",o=[0,-134];break;case"yard":{let c=e.flames.findIndex((h,u)=>h&&$t(n,u?qe.second:qe.first)<4.5);s=Wt(n,"gate")?"\u64CA\u7834\u5B88\u9580\u90E8\u968A\u3000"+Wt(n,"gate")+" \u4EBA":"\u7A7F\u904E\u5317\u9580\uFF0C\u9032\u5165\u5929\u5B88",r=c>=0?"\u6E05\u9664\u706B\u53F0\u65C1\u6575\u5175\uFF0C\u7559\u5728\u5708\u5167\u7184\u706B":"\u652F\u7DDA\u3000\u7184\u6EC5\u70FD\u706B\u3000"+e.flames.filter(h=>!h).length+" \uFF0F 2",c>=0&&(a=e.seals[c]),o=Bi(n,"gate")||[0,-199],!Wt(n,"gate")&&l&&(s="\u64CA\u7834\u9580\u9582\u3000"+e.targets.filter(h=>!h.hp).length+" \uFF0F 2",r="\u627E\u91D1\u8272\u9580\u9582\u3000\xB7\u3000\u653E\u958B\u65B9\u5411\u9375\u6309 J \u6216\u84C4\u529B H",o=[l.x,l.z],a=1-l.hp/l.maxHp);break}case"ayano":s="\u64CA\u6557\u7DBE\u4E43",r="\u53CD\u67B6\u6642\u505C\u624B\u3000\xB7\u3000\u6708\u8F2A\u65AC\u8EB2\u5165\u7F3A\u53E3",o=Bi(n,"lord");break}return{title:s,sub:r,pos:po(n,o),progress:a}}var{max:zt,min:zi,hypot:Dn,abs:Xx,sin:mi,cos:gi,atan2:Gi,PI:xi,floor:yi}=Math,qx=300,c2=()=>{},cp=1/60,Du=class{#e=.5;constructor(e={},t=c2){if(this.output=t,this.kind=e.kind??1,this.story=this.kind<2,this.bench=this.kind===3,this.practice=this.kind===4,this.trial=e.trial??0,this.manual=e.manual??0,this.difficulty=this.bench?1:e.difficulty??1,this.seed=e.seed??(this.bench?405:Math.floor(Math.random()*2**32)),this.enemies=[],this.projectiles=[],this.ground=[],this.after=[],this.fallen=[],this.nextId=0,this.x=0,this.z=0,this.face=xi,this.t=0,this.mx=0,this.mz=0,this.air=0,this.walk=0,this.hp=120,this.extraLife=0,this.hurt=0,this.level=1,this.xp=0,this.kills=0,this.combo=0,this.best=0,this.strikes=0,this.last=-4,this.chain=0,this.lastMove=-4,this.prior=-1,this.cooldowns=si.map(()=>0),this.up=Jt.map(()=>0),this.story&&(this.up[[0,1,3][this.manual]]=1),this.bench&&(this.up=[2,2,2,2,1,1,1,0]),this.auto=[0,0,0,0],this.weapon=0,this.shift=0,this.charge=0,this.queuedSwap=!1,this.relay=0,this.perfect=0,this.perfectCount=0,this.inv=0,this.evadeUntil=0,this.target=-1,this.relics=[],this.rankAt=0,this.nextLevel=0,this.offer=[],this.notice=0,this.message="",this.caption="",this.move=null,this.buffer=null,this.attackGap=.55,this.bowGap=.5,this.modal="",this.dead=!1,this.stop=0,this.damage=0,this.ledger=Oa(),this.checkpointDue=!1,this.checkpointName="",this.siege=null,this.huntAt=100,this.hunts=0,this.claimHunt=!1,this.tutorial=0,this.foot=0,this.dodgeStart=null,e.load){this.restore(e.load);return}if(this.story)Vx(this),this.kind===1&&(this.siege.order=this.seed%6);else if(this.practice){if(this.trial===5){ka(this);return}this.z=this.trial===0?.54:4;let i=this.add(Ar[this.trial][2],0,-3,"trial");if(this.trial||(i.hp=i.maxHp=5e5),this.trial===1)for(let s of[-3,3])this.add(1,s,-3,"trial");this.trial>=3&&(this.target=i.id),this.note(Ar[this.trial][1],3.2)}else{if(e.carry){for(let i of["up","relics","level","hp","weapon","manual","extraLife"])this[i]=structuredClone(e.carry[i]);this.hp=this.cap}for(let i=0;i<qx;i++)this.spawn(!0);this.bench||this.note("\u7B2C\u4E00\u9663\u3000\u30FB\u3000\u6AFB\u4E4B\u5EAD")}}rand(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}get cap(){return 120+20*this.up[7]+this.extraLife}get threshold(){return this.story?9+this.level*3:18+this.level*9+yi(.34*zt(0,this.level-34)**2)}get boss(){return this.enemies.find(e=>e.kind>=6&&e.hp>0)}get damageFactor(){return(1+.25*this.up[4]+.05*zt(0,this.up[5]-10)+.09*zt(0,this.up[6]-12))*(this.has(4)?1+.75*(1-this.hp/this.cap):1)}evolved(e){return this.up[e]>=2&&this.up[e+4]>=1}has(e){return this.relics.includes(e)}snapshot(){let{output:e,execution:t,...i}=this;return JSON.parse(JSON.stringify(i))}restore(e){let{output:t}=this;Object.assign(this,structuredClone(e)),this.output=t,this.foot=Number.isFinite(this.foot)&&this.foot>=0&&this.foot<=.285?this.foot:0,this.ledger={...Oa(),...this.ledger},this.checkpointDue=!1,this.move=null,this.buffer=null,this.charge=0,this.mx=this.mz=0,this.stop=0,this.inv=1.4}transmit(e,t={}){this.output({type:e,...t})}sound(e,t=null,i=1,s=1){this.bench||this.transmit("sound",{name:e,volume:i,rate:s,offset:t?t.x-this.x:0,depth:t?t.z-this.z:0,distance:t?Dn(t.x-this.x,t.z-this.z):0})}shake(e){this.bench||this.transmit("shake",{strength:e})}pulse(e,t,i,s){this.transmit("ring",{x:e,z:t,r:i,color:s})}rewardFx(e,t){this.pulse(e,t,5.4,16767847),this.transmit("burst",{x:e,z:t,color:16762414,count:14})}heal(e){this.hp=zi(this.cap,this.hp+e)}note(e,t=1.19){this.message=e,this.notice=t}clearDanger(){this.projectiles.length=this.after.length=this.ground.length=0,this.target=-1}add(e,t,i,s="army"){if(this.enemies.length>=qx&&!this.enemies.some(u=>u.hp<=0))return null;let r=Gt[e],o=r[1],a=e>=6,l=Math.round((o+(this.kind===2||this.bench?25*yi(this.t/30):0))*(a?[.72,1,1.39][this.difficulty]:[.86,1,1.22][this.difficulty])),c=e===3?48:e===6?252:e===7?228:0,h={id:this.nextId++,kind:e,x:t,z:i,squad:s,y:0,angle:Gi(this.x-t,this.z-i),vx:0,vy:0,vz:0,hp:l,maxHp:l,speed:r[2]*(.86+this.rand()*.24),walk:this.rand(),walking:!1,stun:0,flash:0,action:null,frost:0,broken:0,mark:0,fire:0,buff:0,inv:0,automatic:0,exposed:0,relocate:0,drift:0,calls:0,delay:.36+this.rand()*.85,cycle:a?0:yi(this.rand()*6),awake:!1,rage:!1,maxPoise:c,poise:c};return Ci(this,h),this.enemies.push(h),h}spawn(e){let t=this.rand()*xi*2,i=e?5.7+Math.sqrt(this.rand())*25:18+this.rand()*12,s=(e?0:this.x)+mi(t)*i,r=(e?0:this.z)+gi(t)*i;Dn(s,r)>32&&(s=mi(t)*31,r=gi(t)*31,Dn(this.x-s,this.z-r)<10&&(s*=-1,r*=-1));let o=[0,0,1,0,2,0,1,0,3,0,0,4,1,0,0,5,1,0,0,0];if(this.kind===2&&this.t>=this.huntAt&&!this.boss){let l=6+this.hunts%2,c=this.add(l,s,r,"hunt");c.maxHp=c.hp=Math.round(Gt[l][1]*(.97+this.t/186)*1.18),c.awake=!0,c.delay=1.13,this.huntAt=this.t+129,this.note("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000"+Gt[l][0],2.1),this.sound("challenge");return}let a=this.add(o[this.nextId%o.length],s,r);this.kind===2&&!e&&this.t>112&&this.nextId%14===2&&(a.elite=!0,a.hp=a.maxHp=yi(a.hp*(1.88+this.t/360)),a.speed*=1.21)}project(e,t,i,s,r,o,a,l){this.projectiles.push({fromX:e,fromZ:t,x:i,z:s,r,power:o,duration:a,time:0,loft:l,done:!1})}breakGuard(e,t=2.7){e.broken>0||(e.action=null,e.broken=t,e.poise=0,e.stun=0,this.ledger.breaks++,this.sound("shatter",e,.86),this.shake(.25),this.pulse(e.x,e.z,2.56,16759890),this.transmit("burst",{x:e.x,z:e.z,color:16768880,count:11}),e.kind>=6&&(this.note("\u7834\u52E2\u3000\u30FB\u3000\u50B7\u5BB3\u63D0\u5347",1.63),this.heal(6)),this.has(2)&&this.heal(12))}injure(e,t,i){if(!(this.hp<=0||this.bench)){if(this.evadeUntil>this.t&&!this.perfect){this.perfect=.93,this.perfectCount++,this.cooldowns[6]=.12,this.sound("parry"),this.note("\u5B8C\u7F8E\u9583\u907F\u3000\u30FB\u3000J \u5C45\u5408",1.17),this.pulse(this.x,this.z,4.7,8256255),this.stop=.065,this.has(3)&&this.after.push({x:this.x,z:this.z,at:this.t+.37,power:145,r:7,color:9434367});return}if(!(this.inv>0||this.air>.29)){if(e=Math.round((e+(this.kind===2?yi(this.t/60)*2:0))*[.65,1,1.34][this.difficulty]),this.hp=this.practice?zt(1,this.hp-e):zt(0,this.hp-e),this.ledger.incoming+=e,this.ledger.injuries++,this.wound={amount:e,until:this.t+2.5,name:(t?.kind!=null?Gt[t.kind][0]+"\u30FB":"")+(fo[i]?.[0]||"\u7BAD\u96E8"),key:i},this.hurt=.89,this.inv=.73,this.shake(.26),this.blowAngle=Number.isFinite(t?.x)&&Number.isFinite(t?.z)?Gi(t.x-this.x,t.z-this.z):this.face,this.sound(i==="arrow"?"arrowHit":"thump",null,1,.76),i==="charge"||i==="quake"||i==="counter"){this.move=null,this.charge=0,this.buffer=null;let s=Gi(this.x-t.x,this.z-t.z);this.x+=mi(s)*2.3,this.z+=gi(s)*2.3,Ci(this,this)}this.transmit("damage",{x:this.x,z:this.z,amount:-e,color:16748966})}}}hit(e,t,i=0,s=0,r={}){if(!e||e.hp<=0||e.inv>0)return 0;let o=e.x-this.x,a=e.z-this.z,l=Dn(o,a)||.001,{manual:c=!1,breakPower:h=0,element:u=!1,freeze:f=!1,punish:d=!1}=r,p=e.kind>=6,g=e.kind===3||e.kind===6,m=-(o*mi(e.angle)+a*gi(e.angle))>.24*l;if(p&&!c){if(e.automatic>0)return 0;e.automatic=.195}if(!r.execution&&e.action?.key==="counter"&&e.action.warning&&c&&l<5.5)return e.action=null,e.delay=.69,e.inv=.4,this.pulse(e.x,e.z,5.4,13537535),this.note("\u6575\u5C07\u53CD\u67B6\u3000\u30FB\u3000\u6536\u5200\u7B49\u5019"),this.injure(26,e,"counter"),this.sound("parry",e),0;let x=g&&m&&e.broken<=0&&!u&&e.maxPoise>0,v=t*this.damageFactor;if(!r.execution&&e.maxPoise>0&&e.broken<=0&&(e.poise-=c?h*(p&&!d?e.action?.warning?.58:.91:1):p?.81:2.1,e.poise<=0&&(this.breakGuard(e,p?2.48:3.2),x=!1)),x&&(v*=e.kind===3?.12:.4,c&&(this.sound("shield",e,.76),this.guardAt=this.t,this.guardId=e.id)),p?(c||(v*=.36),e.broken>0?v*=1.5:d||e.exposed>0?v*=1.14:e.action?.warning?v*=.4:v*=.72):e.broken>0&&(v*=1.68),p&&e.action?.key==="guard"&&(v*=.62),v=r.execution?e.hp:zt(1,Math.round(v)),e.hp=this.course?zt(1,e.hp-v):e.hp-v,e.flash=.088,e.awake=!0,this.damage+=v,c?this.ledger.manual+=v:this.ledger.assist+=v,c&&(this.lastDamage=(this.lastDamage||0)+v),e.kind===7&&e.hp<=e.maxHp*.5&&e.hp>0&&!e.rage){e.rage=!0,e.cycle=0,e.action=null,e.delay=.86,e.broken=0,e.poise=e.maxPoise,e.inv=.81,e.relocate=.57,e.drift=1,this.note("\u6727\u6708\u958B\u773C\u3000\u30FB\u3000\u6B98\u5F71\u4EA4\u53C9\u65AC",2.31);let S=this.target===e.id;this.clearDanger(),S&&(this.target=e.id),this.pulse(e.x,e.z,11,13081855),this.sound("challenge"),this.transmit("phase",{kind:e.kind})}return!p&&!x&&(e.stun=c?.385:.245,e.action=null,e.vx=o/l*i,e.vz=a/l*i,e.vy=zt(e.vy,s),f&&(e.frost=f),this.practice&&(this.trial===0||this.course)&&(e.vx*=.14,e.vz*=.14)),this.last=this.t,this.combo++,this.best=zt(this.best,this.combo),r.execution||this.transmit("impact",{x:e.x,y:e.y+1.15,z:e.z,color:x?8899327:16756050,amount:v,manual:c,boss:p}),e.hp<=0&&(p&&!r.execution&&this.transmit("commanderDown",{kind:e.kind}),e.squad==="hunt"&&(this.hunts++,this.claimHunt=!0,this.heal(46),this.huntAt=zt(this.t+47,this.huntAt)),r.execution||this.fallen.push({kind:e.kind,x:e.x,y:e.y,z:e.z,a:e.angle,vx:o/l*(4+i*.36),vz:a/l*(4+i*.36),vy:4.13+s*.35,age:0}),this.fallen.length>125&&this.fallen.shift(),this.kills++,this.xp+=e.kind===5?3:p?5:1,this.kills%10===0&&this.heal(zi(16,this.up[7]*2)),this.has(2)&&this.kills%6===0&&this.heal(6),e.id===this.target&&(this.target=-1),this.story&&e.kind===5&&(this.heal(9),this.sound("pickup",e))),v}nearest(e=10,t=!1,i=!1){let s=null,r=e;for(let o of this.enemies){if(o.hp<=0)continue;let a=Dn(o.x-this.x,o.z-this.z);if(t&&o.kind>=6&&a<e)return o;let l=a;if(i&&Number.isFinite(this.cameraYaw)){let c=-(o.x-this.x)*mi(this.cameraYaw)-(o.z-this.z)*gi(this.cameraYaw);if(c<-.48)continue;l+=(1-c/zt(.001,a))*2.2}l<r&&(r=l,s=o)}return s}toggleLock(){let e=this.target>=0,t=Number.isFinite(this.cameraYaw),i=this.target>=0?null:t?Dx(this,this.cameraYaw):this.nearest(32,!0);this.target=i?.id??-1,this.note(i?"\u9396\u5B9A\u3000\u30FB\u3000"+Gt[i.kind][0]:e?"\u81EA\u7531\u7784\u6E96":"\u524D\u65B9\u6C92\u6709\u53EF\u9396\u5B9A\u7684\u6575\u4EBA",.77),this.sound("select",null,.52)}cycleLock(){let e=this.enemies.filter(s=>s.hp>0&&Dn(s.x-this.x,s.z-this.z)<26).sort((s,r)=>Gi(s.x-this.x,s.z-this.z)-Gi(r.x-this.x,r.z-this.z));if(!e.length)return;let t=e.findIndex(s=>s.id===this.target),i=e[(t+1)%e.length];this.target=i.id,this.note("\u9396\u5B9A\u3000\u30FB\u3000"+Gt[i.kind][0],.88),this.sound("select",null,.42)}swap(){if(this.shift>0)return;if(this.move&&!this.move.fired){this.queuedSwap=!0;return}this.weapon=1-this.weapon,this.shift=.39,this.charge=0,this.sound("sheathe",null,.79,this.weapon?.82:1.24);let e=this.t-this.lastMove<1.4&&this.prior!==6&&this.lastConfirmed===this.lastMove;e&&(this.relay=.81,this.move=null,this.cooldowns[0]=0,this.buffer={id:0,until:this.t+.41}),this.note(this.weapon?e?"\u8599\u5200\u3000\u30FB\u3000\u56DE\u62C9":"\u63DB\u6B66\u3000\u30FB\u3000\u8599\u5200":e?"\u592A\u5200\u3000\u30FB\u3000\u62D4\u65AC":"\u63DB\u6B66\u3000\u30FB\u3000\u592A\u5200")}press(e){if(!(this.modal||this.execution||this.bench||e<0||e>7)){if(e===7){this.cooldowns[7]<=.04&&(!this.move||this.move.fired)&&(this.charge=.001,this.move=null,this.sound("charge"));return}e===0&&this.buffer&&[1,2,6].includes(this.buffer.id)?this.buffer.queueStrike=!0:this.cooldowns[e]<.34&&(this.buffer={id:e,until:this.t+(e===0?.58:.34)})}}release(e){e===7&&this.charge>0&&(this.buffer={id:7,until:this.t+.36,charge:zi(1,this.charge/.81)},this.charge=0)}attack(e){let t=this.enemies.find(f=>f.id===this.target&&f.hp>0),i=Number.isFinite(this.cameraYaw)&&!t?Hl(this.cameraYaw+xi):this.face,s=!1;if((this.mx||this.mz)&&(e===6||!t))i=Gi(this.mx,this.mz);else if(e!==6){let f=this.nearest(10,!1,!0),d=mc(this,f?Dn(f.x-this.x,f.z-this.z)+.35:10),p=t||d||f||Number.isFinite(this.cameraYaw)&&this.nearest(6);p&&(i=Gi(p.x-this.x,p.z-this.z),s=Number.isFinite(this.cameraYaw)&&!t&&Xx(Hl(i-this.cameraYaw-xi))>.95)}this.face=i;let r=e===0&&this.relay>0,o=e===0&&!r&&this.t-this.lastMove<.92&&[1,2,6].includes(this.prior)?this.prior:-1;e===0&&(this.chain=this.t-this.lastMove>1||o>=0?1:this.chain%5+1),this.lastMove=this.t,this.prior=e,this.lastInput=e,this.lastDamage=0;let a=r?this.weapon?14:15:e===7?10:Um(e,this.chain,o),l=nn[a][2]*(this.weapon&&e===0?1.19:1)/(e===0?zi(2.25,1+.12*this.up[5]):1),c=this.buffer?.charge||0,h=e===7?.07+.277*c:0;this.move={id:e,a:i,follow:o,clip:a,duration:l,remain:l*(1-h),fired:!1,turnToTarget:s,relay:r,charge:c},this.cooldowns[e]=e===0?l:si[e][2]/(1+.14*this.up[5]),r&&(this.relay=0),(e===6||e===2||e===5)&&(this.inv=zt(this.inv,e===2?.234:e===6?.322:l+.1)),e===1&&(this.air=0,this.inv=zt(this.inv,.29)),e===6&&(this.evadeUntil=this.t+op,this.perfect=0,this.charge=0),o===6&&this.perfect>0&&this.transmit("perfectDraw"),e===5&&(this.note("\u5967\u7FA9\u3000\u30FB\u3000\u5343\u672C\u6AFB"),this.transmit("cutin"));let u=e===6?"step":e===2?"dash":e===5?"draw":e===7?"rival":o===6?"unsheathe":this.weapon?"heavyAir":"cutAir";this.sound(u,null,e===0?.59:.68,e===0?(this.weapon?.75:1.04)+this.chain*.063:e===5?.77:1.16)}strike(e){let{id:t,a:i,follow:s,relay:r,charge:o}=e,[,,,a,l,c,h]=si[t],u=t===0&&this.chain===5&&s<0&&!r,f=[16748209,16766589,7597823,14060031,5694975,16742319,8519612,16766811][t];this.weapon&&(a*=1.27,l=zi(xi,l*1.34),c*=.95),a*=1+.12*zi(12,this.up[6]),s===1&&(c*=2.5,a*=1.5,l=xi,h=12,this.air=.15,this.note("\u98DB\u71D5\u6D3E\u751F \u30FB \u589C\u6AFB")),s===2&&(c*=2,a*=1.75,l=xi,h=9,this.note("\u7A7F\u96F2\u6D3E\u751F \u30FB \u56DE\u5929")),s===6&&(c*=this.perfect>0?5:3,a*=1.65,h=14,this.note(this.perfect>0?"\u6975\u610F \u30FB \u8FD4\u6AFB\u5C45\u5408":"\u9583\u8EAB\u6D3E\u751F \u30FB \u5C45\u5408"),this.has(5)&&this.projectiles.some(m=>Dn(m.x-this.x,m.z-this.z)<=a)&&(this.projectiles=this.projectiles.filter(m=>Dn(m.x-this.x,m.z-this.z)>a),this.cooldowns[5]=0,this.sound("parry"),this.pulse(this.x,this.z,a,10738431),this.after.push({x:this.x,z:this.z,at:this.t+.17,power:180,r:19,color:12881151})),this.manual===2&&this.after.push({x:this.x,z:this.z,at:this.t+.21,power:97,r:a,color:14124031})),u&&(l=xi,c*=2,h=10,a*=1.35),r&&(l=xi,c*=this.weapon?2:3.67,a*=1.53,h=this.weapon?-21:11),t===7&&(c*=.76+o*2.15,a*=.84+o*.46,h=8+o*7);let d=s===6?7012351:r?9039816:s>=0?16759640:f;this.transmit("slash",{x:this.x,z:this.z,a:i,r:a,w:l,color:d,id:t,chain:this.chain}),(t>=3||u||r||s===1)&&this.pulse(this.x,this.z,a,d),(t===4||t===5)&&this.sound("storm",null,.78),t===5&&(this.sound("blast",null,.9,.91),this.transmit("petalStorm",{x:this.x,z:this.z,r:a})),t===3&&this.sound("dash",null,.53,.76),t===2&&this.has(1)&&this.ground.push({x:this.x,z:this.z,a:i,until:this.t+3,next:this.t});let p=Pm(this,i,a,l,c,t===7?90+o*51:u?57:0),g=0;for(let m of this.enemies){if(m.hp<=0||!Ru(m.x-this.x,m.z-this.z,i,a,l))continue;(t===4||t===5)&&p<15&&this.transmit("lightning",{x:m.x,z:m.z,color:f});let x=c;t===2&&(m.mark=2.35),t===7&&this.up[2]&&(m.fire=5.4),u&&m.fire>0&&(m.fire=0,this.after.push({x:m.x,z:m.z,at:this.t+.08,power:85+22*this.up[2],r:4,color:16742964})),s===2&&m.mark>0&&this.up[1]&&(x+=61+21*this.up[1],this.transmit("lightning",{x:m.x,z:m.z,color:8186623}),m.mark=0),s===1&&m.y>0&&this.up[0]&&(x+=47+12*this.up[0],m.vy=-16);let v=u?this.has(0)?126:42:t===7?24+o*94:t===5?84:t===0?s>=0?27:8:25,S=this.hit(m,x,h,t===1?10.4:u||t===3?5:0,{manual:!0,breakPower:v,punish:r||s===6&&this.perfect>0||t===7&&o>=.88,element:t===4||t===5,freeze:s===6&&this.perfect>0&&this.up[3]?1.76:0});S>0&&(p++,g=zt(g,S))}p&&(r&&this.ledger.links++,t===7&&o>=.88&&this.ledger.heavy++,u&&this.ledger.cuts++,this.course&&e0(this,e,u),this.lastConfirmed=this.lastMove,this.strikes++,this.shake(t===5?.39:t===0&&!u?.127:.26),this.stop=this.bench?0:this.guardAt===this.t?.046:t===0?u||s>=0?.057:.024:t===5?.099:.057,this.sound("clash",null,this.guardAt===this.t?.25:.63,.87+this.rand()*.3),this.weapon&&(r||u)&&this.sound("surge",null,.6,.95),this.sound("thump",null,u||s>=0?.73:.47,u?.84:1.14),p>2&&g>0&&this.transmit("damage",{x:this.x,z:this.z-1.5,amount:g,n:p,color:d}))}burst(e,t,i,s,r,o=0){this.pulse(e,t,i,r);for(let a of this.enemies)a.hp>0&&Dn(a.x-e,a.z-t)<i&&this.hit(a,s,4,0,{freeze:o,element:!0})}get blades(){return this.up[0]?zi(16,(2+yi(this.up[0]/2))*(this.evolved(0)?2:1)):0}passives(e){for(let t of this.after)this.t>=t.at&&(this.burst(t.x,t.z,t.r,t.power,t.color),this.sound("parry",null,.29));this.after.length&&(this.after=this.after.filter(t=>this.t<t.at));for(let t of this.ground)if(this.t>=t.next){t.next=this.t+.51;for(let i=0;i<4;i++)this.burst(t.x-mi(t.a)*i*1.7,t.z-gi(t.a)*i*1.7,1.76,23,6799103)}this.ground.length&&(this.ground=this.ground.filter(t=>this.t<t.until));for(let t=0;t<4;t++){let i=this.up[t];if(!(!i||(this.auto[t]-=e)>0))if(this.auto[t]=zt(.106,[.17,2.2,3.4,4][t]/(1+.14*this.up[5])),t===0){let s=this.blades;for(let r=0;r<s;r++){let o=this.t*3.2+xi*2*r/s,a=this.x+mi(o)*3.65,l=this.z+gi(o)*3.65;for(let c of this.enemies)c.hp>0&&Dn(c.x-a,c.z-l)<1.4&&this.hit(c,14+i*10,1)}}else if(t===1||t===2){let s=o=>Dn(o.x-this.x,o.z-this.z),r=this.enemies.filter(o=>o.hp>0&&s(o)<16).sort((o,a)=>(t===1?+(a.mark>0)-+(o.mark>0):0)||s(o)-s(a));if(!r.length){this.auto[t]=.26;continue}if(this.sound(t===1?"spark":"flare",null,t===1?.34:.23,t===1?1.47:1.27),t===1)for(let o of r.slice(0,zi(20,2+i+(this.evolved(1)?3:0))))this.transmit("lightning",{x:o.x,z:o.z,color:7727871}),this.hit(o,45+30*i+(o.mark>0?80:0),2,0,{element:!0});else{let{x:o,z:a}=r[0],l=zi(18,3+.55*i)*(this.evolved(2)?2:1);this.burst(o,a,l,50+25*i,16737314),this.transmit("burst",{x:o,z:a,color:16744241,count:12})}}else this.sound("crystal",null,.38,.91),this.burst(this.x,this.z,zi(27,4+i),(this.evolved(3)?65:15)*i,6998783,zi(4.1,1+i*.25))}}offerCards(e,t=e.length){this.offer=[];for(let i=0;i<3;i++)this.offer.push(e.splice(yi(this.rand()*(i?e.length:t)),1)[0])}upgrade(){this.rankAt=0,this.nextLevel=this.t+4.5,this.xp-=this.threshold,this.level++,this.offerCards(Jt.map((e,t)=>t),4),this.modal="upgrade",this.sound("bell",null,.52)}spoils(e){this.offerCards(ri.map((t,i)=>i).filter(t=>!this.has(t))),this.modal="spoils",this.caption=e,this.sound("treasure")}pick(e){if(!["upgrade","spoils"].includes(this.modal)||!Number.isInteger(e)||e<0||e>=this.offer.length)return;let t=this.offer[e];if(this.modal==="upgrade"){let i=this.evolved(t%4);this.up[t]++,t===7&&this.heal(45),t<4&&(this.auto[t]=0);let s=!i&&this.evolved(t%4);this.sound(s?"evolve":"bell",null,s?.72:.38,s?1:1.58),this.note(s?"\u9032\u5316\u3000\u30FB\u3000"+Jt[t%4][3]:Jt[t][1]+"\u3000\u30FB\u3000"+this.up[t]+" \u968E")}else this.relics.push(t),this.note("\u7372\u5F97\u3000\u30FB\u3000"+ri[t][0]),this.sound("pickup"),this.siege&&this.siege.drops.push(t),this.transmit("acquire",{k:t}),this.siege&&(this.checkpointDue=!0,this.checkpointName=this.siege.phase==="fork"?"\u897F\u8DEF\u88DC\u7D66\u7AD9":"\u8D64\u6A4B\u6230\u5229\u54C1");this.inv=zt(this.inv,.77),this.offer=[],this.modal="",this.buffer=null,this.charge=0}victory(){this.modal!=="win"&&(this.modal="win",this.clearDanger(),this.sound("flag"),this.transmit("win"))}step(e,t={}){if(this.modal||this.execution)return;this.t+=e,this.inv-=e,this.air=zt(0,this.air-e),this.hurt=zt(0,this.hurt-e*2.7),this.notice-=e,this.shift=zt(0,this.shift-e),this.relay=zt(0,this.relay-e),this.perfect=zt(0,this.perfect-e),this.t-this.last>1.85&&(this.combo=0);for(let p=0;p<this.cooldowns.length;p++)this.cooldowns[p]=zt(0,this.cooldowns[p]-e);let i=t.x||0,s=t.z||0;this.bench&&(i=gi(this.t*.95),s=-mi(this.t*.95));let r=zt(1,Dn(i,s));this.mx=i/r,this.mz=s/r,this.cameraYaw=t.cameraYaw,this.move&&this.move.remain<=0&&(this.move=null),this.move?.id===0&&this.move.fired&&this.move.remain<.012&&t.slash&&!this.buffer&&!this.bench&&(this.move=null,this.cooldowns[0]=0),this.queuedSwap&&(!this.move||this.move.fired)&&(this.queuedSwap=!1,this.swap()),this.buffer?.until<this.t&&(this.buffer=null);let o=this.buffer?.id??(t.slash?0:-1);this.charge>0&&(this.charge+=e,this.charge>=.81&&this.charge-e<.81&&(this.sound("parry",null,.4),this.pulse(this.x,this.z,2.4,16770969)),o!==6&&(o=-1)),this.bench&&(o=[5,4,3,2,1,0].find(p=>this.cooldowns[p]<=0&&(p!==5||this.t>4))??-1),o>=0&&this.cooldowns[o]<=0&&(!this.move||!this.bench&&this.move.fired&&(o===6||this.move.id===0&&o>0))&&(this.attack(o),this.buffer=this.buffer?.queueStrike?{id:0,until:this.t+.56}:null);let a=this.mx||this.mz;if(this.target>=0){let p=this.enemies.find(g=>g.id===this.target);!p||p.hp<=0||Dn(p.x-this.x,p.z-this.z)>37?this.target=-1:this.move||(this.face=Gi(p.x-this.x,p.z-this.z))}if(this.target<0&&!this.move)if(Number.isFinite(t.cameraYaw)){let p=this.mx*mi(t.cameraYaw)+this.mz*gi(t.cameraYaw);a?this.face=p>.54*Dn(this.mx,this.mz)&&!this.charge?Gi(this.mx,this.mz):Nx(t.cameraYaw,this.mx,this.mz):this.charge&&(this.face=Hl(t.cameraYaw+xi))}else a&&(this.face=Gi(this.mx,this.mz));let l=this.move?1-this.move.remain/this.move.duration:0,c=this.move?.id===0?.72+1.82*Math.cos(xi*l)**2:3.15,h=Gi(this.mx,this.mz)-this.face,u=Number.isFinite(t.cameraYaw)?7.95/(1+.48*Xx(mi(h))+.235*zt(0,-gi(h))):7.95,f=this.charge>0?3.1:this.move?c:u;if(this.x+=f*this.mx*e,this.z+=f*this.mz*e,a&&!this.move){let p=jd(mi(h),gi(h),this.charge>0);this.foot-=e,this.foot<=0&&(this.foot=.285,this.#e=this.rand());let g=this.walk;if(this.walk+=e*f*Dn(this.mx,this.mz)/p,g===0||yi(2*(g+.104))!==yi(2*(this.walk+.104))){let m=this.story&&this.z<-110&&this.z>-150;this.sound(m?"walkWood":"walkStone",null,m?.185:.152,(m?.73:.98)+this.#e*.24)}}if(this.move){let p=this.move;p.remain-=e;let g=1-p.remain/p.duration,m=p.id===6?26:p.id===2&&g<.61?24:p.id===0?($d(g)-$d(g-e/p.duration))*p.duration*3/e:0;this.x+=mi(p.a)*m*e,this.z+=gi(p.a)*m*e,Ci(this,this),!p.fired&&g>=nn[p.clip][3]&&(p.fired=!0,p.id===1&&(this.air=.69),p.id!==6?this.strike(p):this.pulse(this.x,this.z,1.57,16777215)),(p.id===6||p.id===2)&&g<.76&&this.transmit("dash",{x:this.x,z:this.z,a:p.a})}Ci(this,this),this.passives(e),Px(this,e);let d=0;for(let p=this.enemies.length-1;p>=0;p--)this.enemies[p].hp<=0&&(this.enemies.splice(p,1),d++);if(!this.story&&!this.practice)for(let p=0;p<d;p++)this.spawn(!1);this.course?t0(this):this.practice&&!this.enemies.length&&this.victory();for(let p=this.fallen.length-1;p>=0;p--){let g=this.fallen[p];g.age+=e,g.x+=g.vx*e,g.z+=g.vz*e,g.y+=g.vy*e,g.vy-=17*e,g.age>.68&&this.fallen.splice(p,1)}if(this.hp<=0){this.dead=!0,this.modal="loss",this.sound("loss");return}this.story&&(Wx(this,e),Xm(this)),this.claimHunt&&!this.modal&&(this.claimHunt=!1,this.relics.length<=3?this.spoils("\u767E\u9B3C\u8FFD\u7375\u3000\u30FB\u3000\u6230\u5229\u54C1"):(this.xp+=this.threshold,this.note("\u8FFD\u7375\u6210\u529F\u3000\u30FB\u3000\u984D\u5916\u5F37\u5316"))),this.kind===2&&yi((this.t-e)/30)<yi(this.t/30)&&this.note("\u7B2C "+(1+yi(this.t/30))+" \u9663\u3000\u30FB\u3000\u6575\u8ECD\u589E\u63F4"),!this.modal&&!this.bench&&!this.practice&&this.xp>=this.threshold&&(this.rankAt||(this.rankAt=zt(this.t+.72,this.nextLevel)),this.t>=this.rankAt&&this.upgrade())}};var Wl=(n,e,t)=>n+(e-n)*t,Yx=(n,e,t)=>(n+(e-n+1)%1*t)%1;function h2(n,e,t){if(!n||t>=1||e.win)return e;let i=n.index===e.index&&n.weapon===e.weapon,s=Yx(n.cycle,e.cycle,t),r=e.index===1?s:e.index===0?i?Yx(n.u,e.u,t):e.u:i&&n.u<=e.u?Wl(n.u,e.u,t):e.u;return{...e,t:Wl(n.t,e.t,t),x:Wl(n.x,e.x,t),z:Wl(n.z,e.z,t),air:Math.abs(e.air-n.air)<.1?Wl(n.air,e.air,t):e.air,cycle:s,u:r}}function Kx(n){let e=0,t=null,i=null;function s(){e=0,t=i=null}function r(o,a,l,c){for(e+=a;!o.modal;){if(o.stop>0){let u=Math.min(o.stop,e);if(o.stop-=u,e-=u,o.stop>0)break}if(e+1e-10<n)break;e=Math.max(0,e-n),t=i??$i(o),i=null;let h=o.move?.fired;o.step(n,l),o.checkpointDue&&c(o),o.stop>0&&(i=$i(o),!h&&o.move?.fired&&i.index===o.move.clip&&(i.u=nn[i.index][3]))}return o.modal?(s(),$i(o)):i||h2(t,$i(o),e/n)}return{advance:r,reset:s}}var{max:Zx,min:u2,PI:f2,sin:ql,cos:Fu,exp:jx}=Math,vi=(n,e,t)=>n+(e-n)*t,Uu=(n,e,t,i,s)=>vi(i,s,At(e,t,n)),Xn=O;function Jx(n,e){let t=n.age,i=n.kind===7,s=n.weapon===1,r=At(.09,go,t),o=At(.64,1.04,t),a=At(.87,1.39,t),l=At(1.41,fn,t),c=At(1.805,2.41,t),h=At(2.21,2.78,t),u=At(1.76,2.27,t),f=At(2.07,2.96,t),d=At(.32,.494,t)*(1-At(.715,.9,t)),p=At(1.51,1.665,t)*(1-At(1.8,1.945,t)),g=i?s?4.25:4.07:s?5.02:4.63,m=i?s?2.94:2.42:s?3.45:2.91,x=.47*o+.38*u,v=-g-1.17*(1-r)+.18*o,S=i?-.41:.03;v=vi(v,x-m,l),v=vi(v,i?2.16:-2.38,c),S=vi(S,i?.13:-.21,a),S=vi(S,i?.84:-.35,At(1.791,i?2.022:2.32,t));let M=x+(i?.29:.55)*u,b=i?.28-.28*o:-.06,_=xo(n,v,S),y=xo(n,M,b),w=e(n.cx,n.cz),A=n.stamp+t,I=i?s?.37:.395:s?.239:.296,C=7,R=Uu(t,.04,.51,.025,I);if(t>=.51&&(R=I+.008*At(.51,.73,t)+(.65-I)*At(.735,1.06,t)),t>=1.035){C=i?15:10;let T=i?.358:s?.425:.451,F=i?.03:.18,U=i?.178:.334;R=t<1.41?Uu(t,1.035,1.41,F,U):t<=fn?Uu(t,1.41,fn,U,T):T+(.987-T)*At(1.8,2.55,t)}t>2.56&&(C=0,R=(t-2.56)/2.8);let L={..._,t:A,paired:!0,air:0,ground:vi(w,e(_.x,_.z),h),index:C,u:R,face:n.heading+(i?-.18:.095)*a*(1-l),weapon:n.weapon,expression:t<1.51?1:t<1.93?2:t>2.69?3:-1,proud:h*.78,duration:C===7?1.02:1.45},N={...y,t:A,paired:!0,air:0,ground:w,face:n.heading-f2,index:t<1.14?7:0,u:t<.51?Uu(t,0,.51,.045,.413):t<1.14?.413+.26*At(.725,1.125,t):(t-1.14)*.36%1,stagger:.19*o*(1-l)+.4*u,hurt:t>1.76?.89*(1-At(1.76,2.355,t)):0,impact:-.8,expression:t<1.73?1:4,bow:f,tilt:-.05*o-.13*u,roll:.04*o+.12*u};if(i)N.face+=.83*o*(1-l)-.97*u,N.ground-=f*.12;else{let T=At(.713,1.12,t);N.face+=-.262+1.04*T-.54*u,N.clip=t<.719?"Guard":t<1.795?"Bash":"Fall",N.u=t<.719?.24+.24*r:t<1.795?.021+.552*T:u2(.985,.985*At(1.8,2.99,t)),N.tilt=-.19*T*(1-l),N.roll=.081*T*(1-u)}return{t,pose:L,foePose:N,lock:d,contact:p,ground:w,moon:i,after:c,collapse:f,px:v,pz:S}}function Xl(n,e,t,i=!1){let s=(i?.293:.169)*(e/(i?2.913:2.39))**2;return t.set(s,e,0).applyMatrix4(n.matrixWorld)}function $x(){let n=new Xn,e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn,a=new Xn,l=new Xn,c=new Xn,h=new yt,u=new yt,f=new yt;function d(g,m,x,v,S,M){Xl(m,0,i),Xl(m,v,n,M),t.copy(n).sub(i);let b=t.length(),_=Vt.clamp(x.y-i.y,-b*.96,b*.96);return s.copy(t),s.y=0,s.setLength(Math.sqrt(b*b-_*_)),s.y=_,u.setFromUnitVectors(t.normalize(),s.normalize()),h.identity().slerp(u,S),m.parent.getWorldQuaternion(f),m.quaternion.premultiply(f.clone().invert().multiply(h).multiply(f)),m.updateWorldMatrix(!0,!1),Xl(m,v,n,M),s.copy(x).sub(n),s.y=0,g.position.addScaledVector(s,S),g.updateMatrixWorld(!0),Xl(m,v,n,M),n.distanceTo(x)}function p(g,m,x,v,S){let{pose:M,foePose:b,moon:_,lock:y,contact:w}=g,A=null;if(y>0&&(_?Xl(S,1.04,e):m.shieldPoint(b,e),A=d(x,v,e,_?M.weapon?1.19:1.16:M.weapon?2.31:2.1,y,M.weapon),r.lerpVectors(e,n,.5)),w>0){_?(S.parent.parent.updateWorldMatrix(!0,!1),g.rival.getObjectByName("Spine").getWorldPosition(a),g.rival.getObjectByName("Chest").getWorldPosition(l),e.lerpVectors(a,l,M.weapon?.94:.34)):e.set(b.x,b.ground+2.27,b.z);let I=_?.27:.57;e.x-=I*ql(M.face),e.z-=I*Fu(M.face),A=d(x,v,e,M.weapon?2.08:1.72,w,M.weapon),o.lerpVectors(e,n,.5)}return{cross:r,core:o,error:A}}return p}function Qx(n,e,t,i,s,r=!0){let{t:o,ground:a,moon:l,px:c,pz:h}=e,u=(b,_)=>At(b,_,o),f=l?-1.66:-1.99,d=Zx(0,1.49-t.aspect),p,g,m=0;if(!r)p=[-4,2.83,7.02],g=[-1.23,1.66,0];else if(o<.458){let b=u(0,.51);p=[-4.89+.74*b,1.14+.34*b,6.86-1.39*b],g=[-2.7+.56*b,1.7+.25*b,.17],m=.029*b}else if(o<1.044){let b=u(.458,1.05);p=[f+.92-b*1.53,2.13+.61*b,4.49-.94*b],g=[f,l?2.31:1.96,.26],m=-.045+.072*b}else if(o<1.469){let b=u(1.044,1.46);p=l?[c+1.54-.28*b,2.41+.04*b,h+.98-.36*b]:[c+1.62-.23*b,2.89-.44*b,h-1.27+.17*b],g=[c+.27,l?2.31:2.52,h],m=.04*(1-b)}else if(o<2.417){let b=u(1.52,2.34);p=l?[-1.58+2.28*b,.97+.62*b,5.56+.73*b]:[-2.91+2.12*b,2.28+.85*b,-5.61-.48*b],g=[-1.21+(l?1.76:1.01)*b,l?1.64-.07*b:1.79-.17*b,.14],m=.065-.138*b}else{let b=u(2.417,Ii),_=u(2.86,Ii);if(p=[c+2.75-.76*b,2.12+.41*b,h+1.59-.75*b],g=[c+.22,2.24+.17*b,h],m=-.022*(1-b),l||(p[2]+=.31,p[0]-=.26,p[1]+=.24,g[1]+=.1),_){let y=Math.atan2(p[2]-h,p[0]-c),w=Math.hypot(p[2]-h,p[0]-c),A=vi(y,2.556,_);p=[c+Fu(A)*vi(w,4.15,_),vi(p[1],2.66,_),h+ql(A)*vi(w,4.15,_)],g=[c+vi(.22,4.1,_),vi(g[1],1.4,_),h]}}let x=(b,_)=>b>=_?jx(-17*(b-_)):0,v=r?s*(.095*x(o,go)+.15*x(o,fn)):0,S=xo(n,p[0],p[2]+Math.sign(p[2])*d*(o>1.044&&o<1.469?1.1:3.64)),M=xo(n,g[0],g[2]);return t.position.set(S.x,a+p[1]+v*ql(129*o),S.z),t.lookAt(M.x,a+g[1],M.z),t.rotateZ(m+v*.29*Fu(116*o)),t.updateMatrixWorld(),{yaw:Math.atan2(S.x-M.x,S.z-M.z),depth:t.position.distanceTo(new Xn(M.x,a+g[1],M.z)),mix:r?(1-u(2.86,Ii))*.91:0}}function e1(n){let e=new vn(new os(1),new dt({blending:dn,transparent:!0,depthWrite:!1}),88),t=new ss(new or({transparent:!0,depthWrite:!1,depthTest:!1,blending:dn}));t.renderOrder=11;let i=document.createElement("canvas");i.width=i.height=128;let s=i.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#ffffffff"),r.addColorStop(.12,"#ffffffc8"),r.addColorStop(.45,"#ffffff30"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,128,128),t.material.map=new Vr(i);let o=new gt,a=new Xn,l=new Xn(0,0,1),c=new Te,h=new Xn;e.setColorAt(0,c),e.frustumCulled=!1,n.add(e,t);function u(){e.visible=t.visible=!1}u();function f(d,p,g){let m=d.age>=fn,x=d.age-(m?fn:go);if(x<0||x>.78){u();return}d.previous<(m?fn:go)&&h.copy(m?p.core:p.cross);let v=m?16729453:d.kind===7?5753599:16753698;e.visible=!0,e.count=0;let S=x*(m?1.19:.91);for(let b=0;b<(m?84:54);b++){let _=.24+b*37%39*.013,y=Zx(0,1-x/_);if(y<.01)continue;let w=b*2.39996,A=.62*ql(b*6.14+.3),I=1.71+b*29%47*.146;a.set(Fu(w),ql(w)+.34,A).multiplyScalar(I),o.position.copy(h).addScaledVector(a,S+.006),o.position.y-=S*S*5.4,a.y-=10.8*S,o.quaternion.setFromUnitVectors(l,a.normalize());let C=(.009+b%4*.005)*y;o.scale.set(C,C,.035+I*y*.055),o.updateMatrix(),e.setMatrixAt(e.count,o.matrix),e.setColorAt(e.count++,c.set(b%3?v:16776146).multiplyScalar(1.3*y))}e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0,t.visible=x<.34&&g>0,t.position.copy(h),t.material.opacity=jx(-10*x)*g,t.material.color.set(v);let M=(m?3.64:2.4)*(1+x*1.4);t.scale.set(M,M,1)}return{off:u,render:f}}var{sin:up,cos:fp,min:i1,max:t1,atan2:dp,hypot:d2,exp:n1}=Math,hp=n=>dp(up(n),fp(n)),_i=(n,e,t)=>n+(e-n)*t;function s1(n){let e=n.getObjectByName("Head"),t=new O,i=new O,s=new O,r=new O,o=new O,a=new O,l=-1,c=0,h=0;function u(d,p,g){let m=l!==p.serial;l=p.serial;let x=p.age,v=p.mix,S=At(0,p.hold,x),M=p.kind==="bloom",b=p.kind==="victory";t.set(0,.133,.08).applyMatrix4(e.matrixWorld),i.set(0,0,1).transformDirection(e.matrixWorld);let _=M?_i(.63,.354,S):b?_i(-.53,-.13,S):_i(-.36,.11,S),y=dp(i.x,i.z)+_;m&&(c=y,a.copy(t));let w=1-At(p.hold-.024,p.hold+.075,x);c+=hp(y-c)*(1-n1(-g*14))*w,a.lerp(t,1-n1(-g*(b?16:24)));let I=(M?_i(1.67,1.17,S):b?_i(1.97,1.38,S):_i(1.32,1.085,S))+.92*t1(0,1.25-d.aspect),C=M?.036:f(b,S),R=i1(1.87,t1(.46,d.aspect)),L=I*R*(d.aspect<1?.036:.098),N=I*(b?.135:M?.064:.048),T=d.position,F=T.x-a.x,U=T.z-a.z,B=dp(F,U),X=hp(c-B);m||x<=p.hold?h=X:h+=hp(X-h);let W=B+h*v,q=_i(d2(F,U),I,v);d.getWorldDirection(o),o.multiplyScalar(T.distanceTo(a)).add(T),s.copy(a),s.y-=N,s.x-=fp(W)*L,s.z+=up(W)*L,r.set(a.x+q*up(W),_i(T.y,a.y+C,v),a.z+q*fp(W)),T.copy(r),o.lerp(s,v),d.lookAt(o);let Q=M?_i(-.056,.035,S):b?-.012:_i(.076,-.027,S);return d.rotateZ(Q*v),d.updateMatrixWorld(),{depth:-i.copy(t).applyMatrix4(d.matrixWorldInverse).z,yaw:W,mix:v}}function f(d,p){return d?_i(-.21,-.056,p):_i(.036,-.092,p)}return{place:u}}function pp(n){let e=new Fi,t=new Gn(-1,1,1,-1,0,2);t.position.z=1;let i=new Oe,s=new yn(1,1,{depthTexture:new Oi(1,1,ei),samples:2}),r={frame:{value:s.texture},distances:{value:s.depthTexture},stepUV:{value:new Oe},eye:{value:1},weight:{value:0},range:{value:new Oe}},o=new Ht({uniforms:r,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`varying vec2 st;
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
    }`}),a=new vt(new Bt(2,2),o);a.frustumCulled=!1,e.add(a);function l(c,h,u){n.getDrawingBufferSize(i);let f=i1(1,1728/i.x,1080/i.y);s.setSize(Math.round(i.x*f),Math.round(i.y*f)),r.eye.value=u.depth,r.weight.value=u.mix,r.range.value.set(h.near,h.far),r.stepUV.value.set(.005*i.y/i.x,.005),n.setRenderTarget(s),n.render(c,h),n.setRenderTarget(null),n.render(e,t)}return{draw:l}}function r1(n,e,t){let i=t.getObjectByName("Head"),s=6,r=document.querySelector("#profile .portrait");for(let _ of["Portrait","Cornea","SakuraSilk","Scarlet","Kanzashi","Hizakura_Skin"]){let y=t.getObjectByName(_);y&&y.layers.enable(s)}let o=new Fs(16775423,15315910,1.53),a=new Qn(16770519,2.11);o.layers.set(s),a.layers.set(s),e.add(o,a,a.target);let l=new Gn(-.3,.3,.3,-.3,.08,3);l.layers.set(s);let c=new yn(192,192,{samples:2}),h=new vt(new pl(1,64),new dt({map:c.texture,depthTest:!1,depthWrite:!1,toneMapped:!1})),u=new Fi;u.add(h);let f=new Gn(-1,1,1,-1,0,3);f.position.z=1;let d=new O,p=new yt,g=new mt,m=new Te,x=null,v=-1/0,S=!1;function M(){x=null}function b(_,y,w){if(S!==_&&(r.classList.toggle("live",_),S=_,x=null,v=-1/0),!_||((!x||!x.width)&&(x=r.getBoundingClientRect()),!x.width))return;let A=n.autoClear,I=n.shadowMap.autoUpdate;if(n.getViewport(g),n.shadowMap.autoUpdate=!1,y<v||y-v>=1/22){v=y,i.getWorldQuaternion(p),d.set(0,.127,.075).applyMatrix4(i.matrixWorld),l.up.set(0,1,0).applyQuaternion(p),l.position.set(-.31+.057*Math.sin(y*2.1),.035,1.48).applyQuaternion(p).add(d),l.lookAt(d),a.position.set(-1.79,3.1,3.6).applyQuaternion(p).add(d),a.target.position.copy(d);let C=n.getClearAlpha();n.getClearColor(m),n.setRenderTarget(c),n.setClearColor(w?10104895:5709883,1),n.render(e,l),n.setRenderTarget(null),n.setClearColor(m,C)}n.autoClear=!1,n.setViewport(x.left,innerHeight-x.bottom,x.width,x.height),n.render(u,f),n.setViewport(g),n.autoClear=A,n.shadowMap.autoUpdate=I}return{paint:b,resize:M}}var pr=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function io(n,e){if(e<-19&&e>-37&&n>6&&n<21)return 1.27*pr(6,12,n)*(1-pr(18,21,n))*pr(19,24,-e)*(1-pr(32,37,-e));if(e<-154&&e>-193){let t=Math.abs(n);return 1.38*pr(8,15,t)*(1-pr(23,27,t))*pr(154,162,-e)*(1-pr(184,193,-e))}return 0}var o1=`
float riseAt(vec2 p) {
 float x=p.x;
 float d=-p.y;
 if(d>19.&&d<37.&&x>6.&&x<21.)return 1.27*smoothstep(6.,12.,x)*(1.-smoothstep(18.,21.,x))*smoothstep(19.,24.,d)*(1.-smoothstep(32.,37.,d));
 if(d>154.&&d<193.)return 1.38*smoothstep(8.,15.,abs(x))*(1.-smoothstep(23.,27.,abs(x)))*smoothstep(154.,162.,d)*(1.-smoothstep(184.,193.,d));
 return 0.;
}
`;function Ou(n,e,t){let i=n.attributes.position;for(let s=0;s<i.count;s++)i.setZ(s,io(i.getX(s)+e,t-i.getY(s)));return n.computeVertexNormals(),n}var{sin:p2,cos:m2,PI:g2,abs:x2,pow:a1}=Math,Yl=1775664,l1=3684691,ma=14261077,mr=5317941,mp=6382982,gp=new Map;function pa(n,e,t,i,s,r,o=1){gp.has(r)||gp.set(r,new Te(r));let a=gp.get(r);for(let l of[e,t,i,e,i,s])n.p.push(...l),n.c.push(a.r*o,a.g*o,a.b*o)}function c1(n,e,t,i,s,r,o,a){let l=o?24:10;for(let c=0;c<4;c++){let h=c*g2*.5,u=p2(h),f=m2(h),d=c%2?.696:.868,p=c%2?.868:.696,g=(v,S,M=0,b=1)=>{let _=(1-(a?.81:.476)*S)*b,y=v*d*s*_,w=p*s*_,A=(.027+.048*a1(x2(v),4.4))*(1-S)+(.17+(a?.128:0))*a1(S,1.6);return[e+y*f+w*u,t+r*(A+M),i+w*f-y*u]},m=[1.19,.83,.71,1.01][c];for(let v=0;v<l;v++){let S=-1+v*2/l,M=S+2/l,b=o?4:2;for(let _=0;_<b;_++){let y=_/b,w=(_+1)/b;pa(n,g(S,y),g(M,y),g(M,w),g(S,w),l1,m*(.85+.085*_+v%2*.083))}if(pa(n,g(S,0,-.035),g(M,0,-.035),g(M,0),g(S,0),Yl,m),o){pa(n,g(S,0,.001,1.001),g(M,0,.001,1.001),g(M,0,.007,1.001),g(S,0,.007,1.001),mp,m);let _=S+.007;if(pa(n,g(S,0,.005),g(_,0,.005),g(_,.56,.014),g(S,.56,.014),mp,.75*m),pa(n,g(S,.56,.014),g(_,.56,.014),g(_,1,.006),g(S,1,.006),mp,.67*m),v%2===0){let y=g(S,0,-.017,1.001);n.box(v%6===0?ma:7426394,...y,.014*r,.013*r,.007*r,0,h)}}pa(n,g(S,0,-.04,.68),g(M,0,-.04,.68),g(M,0,-.035),g(S,0,-.035),3612467,m)}let x=g(1,0,.018);n.box(ma,...x,.018*r,.066*r,.02*r,0,h,.18),(a||o)&&n.solid("rock",ma,x[0],x[1]+.043*r,x[2],.022*r,.042*r,.022*r,.24,h,.29)}if(a){n.box(l1,e,t+.296*r,i,s*.385,.049*r,s*.29);for(let c of[-1,1])n.box(Yl,e+s*c*.19,t+.33*r,i,s*.22,.046*r,s*.157,0,0,.21*c),n.solid("rock",ma,e+s*c*.267,t+.399*r,i,.024*r,.083*r,.039*r,0,0,-.29*c)}}function Kl(n,e,t,i,s,r){let o=r>=6.05;for(let a=0;a<s;a++){let l=r*(1-.088*a),c=t+a*r*.392;n.box(14073516,e,c+.156*r,i,l*1.24,.332*r,l*.98),n.box(3745085,e,c+.211*r,i,l*1.269,.159*r,l*1.024),n.box(mr,e,c+.116*r,i,l*1.304,.027*r,l*1.052),n.box(Yl,e,c+.29*r,i,l*1.39,.028*r,l*1.093);for(let h of[-1,1]){for(let u=-4;u<=4;u++){let f=(u+a*3)%5!==0;n.glow(f?16759149:13857101,e+l*u*.129,c+.215*r,i+h*l*.517,l*.09,.089*r,.048),n.glow(f?16756316:12543049,e+h*l*.638,c+.215*r,i+l*u*.104,.048,.084*r,l*.069),o&&(n.box(mr,e+l*u*.129,c+.215*r,i+h*(l*.517+.038),l*.0057,.091*r,.037),n.box(mr,e+h*(l*.638+.038),c+.215*r,i+l*u*.104,.037,.086*r,l*.0057))}if(o){for(let u of[-1,1])n.box(mr,e,c+(.215+u*.018)*r,i+h*(l*.517+.041),l*1.207,.0041*r,.025),n.box(mr,e+h*(l*.638+.041),c+(.215+u*.018)*r,i,.025,.0041*r,l*.958);n.box(mr,e,c+.071*r,i+h*l*.501,l*1.25,.009*r,.03*r),n.box(10310962,e,c+.146*r,i+h*l*.522,l*1.3,.015*r,.05*r);for(let u=-4;u<=4;u++)n.box(mr,e+l*u*.145,c+.077*r,i+h*l*.499,.018*r,.134*r,.039*r);for(let u of[-1,1])n.box(Yl,e+u*.619*l,c+.16*r,i+h*.491*l,.062*r,.329*r,.063*r),n.box(ma,e+u*.619*l,c+.127*r,i+h*.491*l,.066*r,.007*r,.066*r)}}c1(n,e,c+.266*r,i,l,r,o,a===s-1)}if(r>=9){let a=i+r*.57;n.box(Yl,e,t+r*.125,a,r*.284,r*.253,r*.092);for(let l=-6;l<=6;l++)n.box(l%2?9318969:7348279,e+r*.018*l,t+r*.11,a+r*.057,r*.016,r*.217,r*.047);for(let l of[-1,1])n.cyl(mr,e+r*.151*l,t+r*.113,a+.107*r,.016*r,.231*r,.016*r),n.box(ma,e+r*.033*l,t+r*.11,a+.084*r,.024*r,.024*r,.009*r,0,0,.785);c1(n,e,t+r*.218,a,r*.268,r*.286,!1,!1)}}var y2=new Bt(2.5,3.5),v2=new Bt(3.8,6.1),u1=`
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
`,_2=u1+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);
 p.x+=.033*sin(p.y*11.+time*6.)+.075*sin(time*5.11)*p.y*p.y;
 float c=field(p*vec2(6.,4.)+vec2(.27*time,-time*3.89));
 float a=1.-abs(p.x)*2.9-p.y*1.5+1.6*(c-.41)*(.47+p.y);
 float mask=smoothstep(.01,.143,a)*smoothstep(.02,.099,p.y)*(1.-smoothstep(.82,.99,p.y));
 vec3 col=mix(vec3(1.,.059,.024),vec3(1.,.442,.018),smoothstep(.13,.37,a));
 col=mix(col,vec3(1.,.989,.535),smoothstep(.42,.81,a));
 gl_FragColor=vec4(col,mask);
}`,b2=u1+`
void main(){
 vec2 p=vec2(v.x-.5,v.y);p.x+=.1*sin(p.y*7.+time)*p.y;
 float c=field(p*3.+vec2(1.89,time*-.68));
 float a=(1.-smoothstep(.13,.47,abs(p.x)))*(1.-smoothstep(.27,1.,p.y))*smoothstep(0.,.24,p.y);
 gl_FragColor=vec4(.43,.35,.44,a*smoothstep(.24,.84,c)*.54);
}`;function h1(n,e,t,i){return new vt(n,new Ht({uniforms:{time:t},side:Et,transparent:!0,depthWrite:!1,blending:i?dn:hr,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:e}))}function f1(n,e,t,i){let s=[qe.first,qe.second,[13.3,-217],[-13.3,-217],[12.8,-231],[-12.8,-231]],r={value:0},o=s.map(([c,h],u)=>{let f=c+(u<2?2.82:0),d=io(f,h),p=new Cn,g=h1(y2,_2,r,!1),m=h1(v2,b2,r,!1),x=new ss(t);x.position.y=1,x.scale.set(5.48,6.48,1),g.position.y=1.49,m.position.y=3.99,m.renderOrder=-2;let v=new vt(new Bt(6,6),new dt({transparent:!0,depthWrite:!1,map:i,blending:dn,opacity:.41}));v.position.y=-2.354,v.rotation.x=-Math.PI*.5,p.position.set(f,d+2.39,h),p.add(g,m,x,v),p.scale.set(1,1,1),n.add(p),e.cyl(3154487,f,d+.24,h,.685,.476,.685),e.cyl(10958128,f,d+.61,h,.348,.818,.348),e.cyl(3283749,f,d+1.45,h,.288,1.84,.288);for(let S of[.94,1.21,2.056])e.cyl(16302200,f,d+S,h,.36,.138,.36);e.cyl(2300464,f,d+2.19,h,.565,.437,.565),e.cyl(15639376,f,d+2.36,h,.73,.112,.73);for(let S=0;S<9;S++){let M=Math.PI*2*S/9;e.box(7815756,f+Math.sin(M)*.579,d+2.44,h+Math.cos(M)*.579,.081,.37,.092,0,M)}return p}),a=new vn(new os(1),new dt({color:16762198}),180);a.frustumCulled=!1,n.add(a);let l=new gt;return function(c,h,u){r.value=u,a.count=0;for(let f=0;f<o.length;f++){let d=o[f],{x:p,y:g,z:m}=d.position;if(d.visible=!!(f>1||c.flames[f])&&Math.abs(h.position.z-m)<72,!!d.visible){d.rotation.y=Math.atan2(h.position.x-p,h.position.z-m),d.children[0].scale.y=.983+.098*Math.sin(u*11+f),d.children[2].material.opacity=.557+.072*Math.sin(u*14);for(let x=0;x<19;x++){let v=(u*.78+x*.37+f)%1,S=f+3.1*x+v*2;l.position.set(p+.57*Math.sin(S),g+v*4.21,m+.434*Math.cos(S)),l.scale.set(.019,.049*(1-v),.022),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix)}}}a.instanceMatrix.needsUpdate=!0}}var{abs:gR,min:M2,max:xR,sin:Ws,cos:Vs,PI:p1,sqrt:d1}=Math,Hi=p1*2;function m1(n,e){let t=e(47006);function i(s,r,o,a,l,c,h){let u=h?14:23,f=n(Math.ceil(a*u),Math.ceil(l*u),(g,m,x)=>{g.translate(m/2,x/2),g.scale(m/a,x/l),g.translate(-r,-o);let v=o-l/2,S=o+l/2;function M(A,I,C,R,L,N=.04){g.beginPath(),g.moveTo(A,I),g.lineTo(C,R),g.strokeStyle=L,g.lineWidth=N,g.stroke()}function b(A,I,C,R,L=.04){g.strokeStyle=R,g.lineWidth=L,g.beginPath(),g.arc(A,I,C,0,Hi),g.stroke()}function _(A,I,C,R,L=1){g.save(),g.translate(A,I),g.scale(1,L);let N=g.createRadialGradient(0,0,0,0,0,C);N.addColorStop(0,R),N.addColorStop(1,R.slice(0,7)+"00"),g.fillStyle=N,g.fillRect(-C,-C,C*2,C*2),g.restore()}function y(A,I,C,R){g.save(),g.translate(A,I),b(0,0,C,R,.13),b(0,0,C*.935,R,.045);for(let L=0;L<5;L++){g.rotate(Hi/5),g.beginPath(),g.moveTo(0,0),g.bezierCurveTo(-C*.38,-C*.32,-C*.47,-C*.77,-C*.127,-C*.84),g.lineTo(0,-C*.716),g.lineTo(C*.127,-C*.84),g.bezierCurveTo(C*.47,-C*.77,C*.38,-C*.32,0,0),g.lineWidth=.087,g.strokeStyle=R,g.stroke(),g.beginPath(),g.arc(0,-C*.37,C*.046,0,Hi),g.fillStyle=R,g.fill();for(let N=0;N<3;N++){let T=(N-1)*.161;M(0,0,C*Ws(T)*.54,-C*Vs(T)*.54,R,.042)}}g.restore()}function w(A,I,C,R,L,N="#dbb47252"){let T=Math.hypot(C-A,R-I);g.save(),g.translate(A,I),g.rotate(Math.atan2(C-A,I-R));for(let F of[-1,1]){M(L*F,0,L*F,-T,"#25132788",.71);for(let U of[-.35,.35])M(F*(L+U),0,F*(L+U),-T,N,.049);for(let U=.46;U<T;U+=2.9){let B=F*L;M(B-.18,-U,B,-U-.22,N,.052),M(B,-U-.22,B+.18,-U,N,.052),M(B+.18,-U,B,-U+.22,N,.052),M(B,-U+.22,B-.18,-U,N,.052)}}g.restore()}if(h)y(0,0,4.9,"#f6cc9976");else{if((o>-65||o<-150&&o>-201)&&w(0,S,0,v,5.99),o<-201&&y(0,-220,8.5,"#e4b97b51"),o>-110&&o<-65){w(0,-64,0,-110,5);for(let A of[-1,1])w(A*4,-67,A*23,-86,2.68,A===1?"#ffc26699":"#86ffdd91"),w(A*23,-88,A*5,-106,2.68,A===1?"#ffc26699":"#86ffdd91"),y(A*22,-87,3.39,A===1?"#ffc26670":"#86ffdd70")}c&&(w(0,-109,0,-151,8.32),y(0,-130,6.23,"#ffcc756d")),o>-65&&(y(0,-50,4.35,"#ffdb8368"),y(0,1,3.52,"#eb986057"),w(6,-23,13,-29,2.08));for(let A of Da){if(A>S+2||A<v-12)continue;let I=A===-199?1.94:1.28;g.save(),g.transform(1,.023,.69,1,0,A);for(let C of[-1,1])M(C*4.7*I,0,C*4.59*I,5.86*I,"#1109216e",.72*I),_(C*4.7*I,0,1.94,"#1a0c22c7",.64);M(-8*I,5.85*I,8*I,5.85*I,"#10091e70",.81*I),M(-6.52*I,4.64*I,6.52*I,4.64*I,"#10091e55",.39*I),g.restore()}}for(let A of[-1,1]){let I=h?30:a*.5,C=g.createLinearGradient(A*(I-8),0,A*I,0);C.addColorStop(0,"#120b2700"),C.addColorStop(1,"#120c268f"),g.fillStyle=C,g.fillRect(A*(I-8),v,8*A,l);for(let R=0;R<l*.41;R++){let L=A*(I-1-t()*5),N=v+l*t();if(_(L,N,4+t()*6,"#130c3057",.79),!c)for(let T=0;T<17;T++){let F=t()*Hi,U=t()*6;_(L+Ws(F)*U,N+Vs(F)*U,1.4+2*t(),"#0b0c2245",.62)}}}if(!h&&!c)for(let A=0;A<a*l*.37;A++){let I=A%2===0?-1:1,C=I*a*.51,R=v+l*t(),L=t()**2*M2(15,a*.38),N=C-L*I,T=R+Ws(A)*L,F=["#fd939fa6","#fcb2c1a8","#ffc2d580","#f1588366"];g.fillStyle=F[A%4],g.beginPath(),g.ellipse(N,T,.042+t()*.066,.044,t()*Hi,0,Hi),g.fill()}for(let A=0;A<a*l*.062;A++)_((t()-.5)*a,v+l*t(),2.3+4.6*t(),A%2?"#13213a31":"#ffbf9721",.62)}),d=!h&&(o===-25||o===-175.5)?Ou(new Bt(a,l,a*2,l*2),r,o):new Bt(a,l),p=new vt(d,new dt({map:f,depthWrite:!1,transparent:!0}));p.position.set(r,.008,o),p.rotation.x=-p1*.5,p.renderOrder=-3,s.add(p)}return i}function xp(n,e,t,i){if(!e.length)return;let s=()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296),r=35046,o=t(512,512,c=>{let h=["#7a2d55","#9f385e","#c84e75","#e1738e","#ef8daa","#ffb9c5","#ffe6d5"];function u(f,d,p,g,m){c.fillStyle=h[Math.min(6,Math.max(0,g))],c.beginPath();for(let x=0;x<5;x++){let v=m+x*1.25664;c.moveTo(f,d),c.ellipse(f+p*.43*Vs(v),d+p*.43*Ws(v),p*.567,p*.327,v,0,Hi)}c.fill()}c.lineCap="round";for(let f=0;f<64;f++){let d=s()*Hi;c.beginPath(),c.moveTo(255,302),c.quadraticCurveTo(256+156*Ws(d+.15),304+142*Vs(d),256+206*Ws(d),249+172*Vs(d)),c.strokeStyle=f%2?"#6f3447":"#9d4155",c.lineWidth=1.1+s()*3,c.stroke()}for(let f=0;f<125;f++){let d=s()*Hi,p=d1(s())*190,g=256+Ws(d)*p,m=256+Vs(d)*p,x=Math.round(3.15+(256-m)/77+s()*1.2);for(let v=0;v<27;v++){let S=s()*Hi,M=8+d1(s())*55,b=g+Ws(S)*M,_=m+.68*Vs(S)*M,y=7.3+s()*13.3;u(b,_,y,x-Math.floor(s()*2.67),S),v%3===1&&u(b,_-y*.42,y*.57,x+1,S+.1)}}for(let f=0;f<230;f++){let d=s()*Hi,p=182+s()*65;u(256+Ws(d)*p,256+Vs(d)*p*.925,2.7+s()*7.5,Math.round(4.6-1.7*Vs(d)+s()),d)}}),a=new vn(new Bt(1,1),new dt({map:o,side:Et,alphaTest:.424,clippingPlanes:[i]}),e.length*2),l=new gt;for(let c=0;c<e.length;c++){let[h,u,f,d,p,g]=e[c];for(let m=0;m<2;m++){l.position.set(h,u,f),l.scale.set(d*(m?2.47:2.74),d*(m?1.58:1.66),d),l.rotation.set((m?-1.07:-.26)-s()*.25,g+m*1.58+(s()-.5)*.68,(s()-.5)*.58,"YXZ"),l.updateMatrix(),a.setMatrixAt(c*2+m,l.matrix);let x=(p===-1?.6:p===0?.78:.97)*(.82+s()*.3);a.setColorAt(c*2+m,new Te(x,x*(p===-1?.65:.95),x*(p===-1?.73:1.04)))}}a.frustumCulled=!1,n.add(a),e.length=0}var{PI:pn,sin:g1,cos:S2}=Math,Xs=2299946,so=11873079,ii=16301676,ga=6435386,x1=16309676;function w2(n){for(let e of[-1,1])n.box(Xs,e*.55,.74,0,.143,1.88,.189,0,0,e*.14),n.box(ga,e*.6,.13,0,.286,.271,1.24);n.cyl(so,0,1.516,0,.819,.865,.819,pn/2,0,0);for(let e of[-1,1]){n.cyl(ii,0,1.516,.421*e,.853,.112,.853,pn/2,0,0),n.cyl(Xs,0,1.516,.495*e,.784,.079,.784,pn/2,0,0),n.cyl(x1,0,1.516,.548*e,.732,.064,.732,pn/2,0,0),n.cyl(so,0,1.516,.599*e,.443,.041,.443,pn/2),n.box(ii,0,1.516,.642*e,.338,.338,.05,0,0,pn/4);for(let t=0;t<12;t++){let i=t*pn/6;n.solid("rock",Xs,.644*g1(i),1.516+.644*S2(i),.62*e,.05,.05,.045)}}}function T2(n){n.box(ga,0,.812,0,1.73,.245,2.08);for(let e of[-1,1]){for(let t of[-1,1])n.cyl(Xs,e*.97,.478,t*.62,.481,.182,.481,0,0,pn/2),n.cyl(ii,e*1.07,.478,t*.62,.256,.083,.256,0,0,pn/2);n.box(ga,.74*e,1.304,0,.161,1.04,.18,.16,0,0),n.box(so,1.027*e,1.794,.57,2.217,.178,.177,0,e*.292,.05*e),n.box(ii,2.09*e,1.826,.249,.127,.239,.21),n.box(x1,1.05*e,1.794,-.161,2.29,.032,.043,0,-e*.37)}n.box(ga,0,1.687,0,.97,.408,2.43,.122);for(let e of[-.311,0,.311])n.cyl(Xs,e,1.96,.35,.051,2.89,.049,pn/2+.096),n.solid("rock",ii,e,1.833,1.85,.132,.124,.34);n.box(so,0,1.65,1.19,.53,.53,.1,0,0,pn/4),n.box(ii,0,1.65,1.26,.37,.37,.092,0,0,pn/4)}function A2(n){for(let e of[-.77,.77]){n.box(Xs,e,1.51,0,.337,3.02,.432);for(let t of[.29,1.22,2.54])n.box(ii,e,t,0,.368,.144,.448)}for(let e=0;e<4;e++)n.box(so,(e-1.5)*.459,1.28,.272,.444,2.44,.203);for(let e of[.184,2.39])n.box(ga,0,e,.39,2.21,.26,.18);n.box(ii,0,1.48,.57,2.323,.458,.3),n.box(Xs,0,1.47,.79,.756,.756,.151,0,0,pn/4),n.box(ii,0,1.47,.9,.51,.51,.152,0,0,pn/4),n.box(so,0,1.47,.98,.32,.32,.059,0,0,pn/4)}function y1(n,e,t){let i=a=>{let l=new e;return a(l),l.mesh(n,t)},s=i(a=>{for(let l=-13;l<=13;l++){a.box(l%2?8401209:9189184,l*.567,3.2,0,.561,6.4,.435);for(let c of[1.16,4.92])a.solid("rock",ii,l*.567,c,.413,.065,.075,.094)}for(let l of[.41,1.16,4.92,5.83])a.box(Xs,0,l,.237,15.31,.214,.217);for(let l of[-1,1])a.box(Xs,l*.178,3.21,.226,.323,6.38,.208),a.box(ii,l*2.9,3.091,.301,2.29,2.29,.093,0,0,pn/4),a.box(so,l*2.9,3.091,.355,1.93,1.93,.087,0,0,pn/4),a.box(ii,l*2.9,3.091,.419,1.15,1.15,.104,0,0,pn/4)});s.position.set(0,0,-198.9);let r={};for(let[a,l]of Object.entries({gate:A2,engine:T2,drum:w2}))r[a]=[i(l),i(l)];let o=i(a=>{for(let l of[-1,1])a.cyl(ga,l,1.44,0,.066,2.82,.066),a.box(1474688,l*.86,2.58,0,2.26,.092,2.41,0,0,-l*.386);for(let l of[-.59,.59]){a.box(7815728,l,.384,0,.882,.786,.837);for(let c of[-1,1])a.box(ii,l+c*.264,.386,0,.088,.81,.891)}});return o.position.set(-9.13,0,-115.43),function(l,c){s.visible=l.phase==="yard"&&l.wall,o.visible=l.saved&&["bridge","gengaku"].includes(l.phase);for(let h of Object.values(r))for(let u of h)u.visible=!1;for(let[h,u]of l.targets.entries()){let f=r[u.type][h];f.visible=u.hp>0,f.position.set(u.x,0,u.z),f.rotation.z=u.flash*.35*g1(c*70),f.rotation.y=u.type==="engine"?-.61:0,f.material.color.setScalar(u.flash>.1?2.8:1)}}}var ya=[],{sin:Wi,cos:Vi,max:E2,min:R2,PI:bi}=Math,Hu=bi*2,qs=11347250,_a=7608871,bn=1578798,mn=16035412,Gu=4465467,C2=2563382;function b1(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var Rt=b1(247);function ro(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Vr(i);return s.colorSpace=jt,s.anisotropy=4,s}var I2=`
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
 }`,_p={branch:new rs(.61,1,1,6),box:new lr,cyl:new rs(1,1,1,9),bulb:new ea(1,9,6),rock:new Qo(1,0),roof:new rs(.51,1,1,4),cluster:new Qo(1,1)};for(let[n,e]of Object.entries(_p))e.index&&(_p[n]=e.toNonIndexed());var yp=new Map,xa=new gt,ku=new O,Bu=new O,v1=new et,va=class{constructor(){this.p=[],this.c=[]}solid(e,t,i,s,r,o,a,l,c=0,h=0,u=0,f=!0){let{position:d,normal:p}=_p[e].attributes;yp.has(t)||yp.set(t,new Te(t));let g=yp.get(t);xa.position.set(i,s,r),xa.rotation.set(c,h,u),xa.scale.set(o,a,l),xa.updateMatrix(),v1.getNormalMatrix(xa.matrix);for(let m=0;m<d.count;m++){ku.fromBufferAttribute(d,m).applyMatrix4(xa.matrix),Bu.fromBufferAttribute(p,m).applyMatrix3(v1).normalize();let x=f?.68+.29*Bu.y-.26*Bu.x+.09*Bu.z:1;this.p.push(ku.x,ku.y,ku.z),this.c.push(g.r*x,g.g*(f?x*.91:1),g.b*(f?x*.85+.32:1))}}box(...e){this.solid("box",...e)}cyl(...e){this.solid("cyl",...e)}glow(e,t,i,s,r,o,a){this.solid("box",e,t,i,s,r,o,a,0,0,0,!1)}mesh(e,t){let i=new Pt;i.setAttribute("position",new ot(this.p,3)),i.setAttribute("color",new ot(this.c,3));let s=new vt(i,new dt({vertexColors:!0,clippingPlanes:t?[t]:[]}));return e.add(s),this.p.length=this.c.length=0,s}};function zu(n,e,t,i){for(let s of[-1,1]){let r=e+s*4.7*i;n.cyl(qs,r,3.85*i,t,.35*i,7.7*i,.35*i,0,0,s*.044),n.cyl(bn,r,.69*i,t,.441*i,1.38*i,.441*i),n.cyl(mn,r,1.42*i,t,.449*i,.092*i,.449*i),n.cyl(_a,r,7.24*i,t,.532*i,.237*i,.532*i),n.box(bn,e+s*6.9*i,8.23*i,t,2.24*i,.44*i,1.03*i,0,0,.16*s),n.box(qs,e+s*6.9*i,7.89*i,t,2.24*i,.33*i,.79*i,0,0,.16*s)}n.box(qs,e,6.14*i,t,12.2*i,.397*i,.39*i),n.box(qs,e,7.68*i,t,12.56*i,.61*i,.74*i),n.box(bn,e,8.07*i,t,12.24*i,.45*i,1.04*i),n.box(mn,e,6.765*i,t+.174*i,1.28*i,1.85*i,.09),n.box(bn,e,6.765*i,t+.24*i,1.125*i,1.69*i,.087),n.box(mn,e,6.765*i,t+.32*i,.57*i,.57*i,.074,0,0,bi/4),n.box(_a,e,6.765*i,t+.38*i,.35*i,.35*i,.074,0,0,bi/4)}function vp(n,e,t,i,s=!0){let r=Rt()*2-1,o=(h,u,f,d=Gu)=>{let p=u[0]-h[0],g=u[1]-h[1],m=u[2]-h[2];n.solid("branch",d,h[0]+p*.5,h[1]+g*.5,h[2]+m*.5,f,Math.hypot(p,g,m),f,0,Math.atan2(-m,p),-Math.atan2(Math.hypot(p,m),g))},a=[e-.49*r,i*.47,t+.31*r],l=[e+.61*r,i*.69,t-.29];o([e,-.13,t],a,.449),o(a,l,.288);for(let h=0;h<5;h++){let u=r+.2*h+h*1.2566;o([e,i*.11,t],[e+Wi(u),-.04,t+.83*Vi(u)],.269)}let c=s?[7483727,11089759,14310268,15437742,16758470]:[2041154,2633810,3489892,5130615,5064816];for(let h=0;h<5;h++){let u=h*2.398+r,f=Wi(u),d=Vi(u),p=[e+f*(h%2?1.45:1.86),i*(.612+.039*h),t+d*1.72];o(h%2?l:a,p,.176);let g=[e+f*3.09,i*.819+.4,t+d*3.34];o(p,g,.116);let m=[e+f*4.64+d*.41,i*.818+.66,t+d*4.54-f*.42];if(o(g,m,.073),o(p,[g[0]+1.31*d,i*.809+.15,g[2]-f*1.25],.069),s)for(let x=0;x<4;x++){let v=3.1+.57*x,S=(x%2-.5)*1.62,M=e+f*v+S*d,b=t+d*v-S*f,_=i*.844+(x===3?.02:.64)+.38*Wi(6.1*x+2.35*h);ya.push([M,_,b,1.91-.256*x,0,u]),x!==3&&ya.push([M,_-.68,b,1.28-.14*x,-1,u-.5])}for(let x=0;x<3;x++){let v=1.9+Rt(),S=i*.82+x*.58+Rt()*.51;n.solid(s&&x!==1?"cluster":"rock",c[x+1],e+f*v*.86,S,t+d*v*.91,v*.8,v*.36,v*.79,0,u),s&&ya.push([e+f*v*.9,S+.18,t+d*v*.93,v*1.29,x-1,u])}}for(let h=0;h<21;h++){let u=Rt()*Hu,f=2+2.6*Rt(),d=.46+Rt()*.56,p=i*.86+.83+Rt()*1.89,g=c[1+Math.floor(Rt()*4)];s||n.solid("rock",g,e+Wi(u)*f,p,t+Vi(u)*f,d*.833,d*.62,d*.82),s&&ya.push([e+Wi(u)*f,p,t+Vi(u)*f,d*1.64,1,u])}}function P2(n,e,t,i){for(let s of[.394,.97])n.box(qs,e,s,(t+i)*.5,.214,.16,i-t);for(let s=t;s<=i;s+=3.85)n.box(_a,e,.579,s,.275,1.19,.275),n.box(bn,e,1.18,s,.307,.281,.307),n.solid("rock",mn,e,1.4,s,.186,.25,.186)}function Zl(n,e,t,i,s=1){n.cyl(bn,e,2.44*s,t,.041,4.88*s,.041),n.box(mn,e+.65*s,4.68*s,t,1.75*s,.069,.085),n.box(i,e+.71*s,3.13*s,t,1.28*s,3.01*s,.065);for(let r of[1.79,1.9,4.46])n.box(mn,e+.71*s,r*s,t+.04,1.26*s,.047,.016);n.box(mn,e+.71*s,3.51*s,t+.04,.653*s,.653*s,.024,0,0,bi/4),n.box(i,e+.71*s,3.51*s,t+.067,.382*s,.382*s,.019,0,0,bi/4)}function _1(n,e,t,i=1.62){n.box(bn,e,i*.5,t,.169,i,.169),n.box(bn,e,i,t,.73,.153,.73),n.glow(16760167,e,i+.418,t,.55,.779,.55);for(let s of[-1,1])for(let r of[-1,1])n.box(_a,e+.28*s,i+.42,t+.28*r,.063,.83,.064);n.solid("roof",bn,e,i+.893,t,.703,.268,.703,0,bi/4),n.solid("rock",mn,e,i+1.09,t,.1,.164,.1)}function L2(n=!1){return ro(1024,1024,(e,t,i)=>{e.fillStyle=n?"#372037":"#38324a",e.fillRect(0,0,t,i);let s=n?32:64;for(let r=0;r<i;r+=s)for(let o=r/s%2?-64:0;o<t;o+=n?512:128){let a=Math.floor(Rt()*14),l=n?512:128;e.fillStyle=n?"rgb("+(102+a)+","+(47+a)+","+(53+a)+")":"rgb("+(65+a)+","+(59+a)+","+(80+a)+")",e.fillRect(o+1,r+1,l-1,s-1),e.fillStyle="#ffdfcc14",e.fillRect(o+2,r+1,l-5,1);for(let c=0;c<14;c++)e.fillStyle=Rt()>.54?"#2619310d":"#fff7d709",e.fillRect(o+1+Rt()*l,r+1+Rt()*s,Rt()*l*.42,1+Rt()*6)}for(let r=0;r<195;r++){let o=Rt()*Hu,a=Math.sqrt(Rt())*126;e.fillStyle=["#ffa6b29f","#f78e9f80","#ffcfde85"][r%3],e.beginPath(),e.ellipse((Math.floor(Rt()*5)*206+a*Wi(o)+1024)%1024,(Rt()*1024+a*Vi(o)+1024)%1024,1.1+Rt()*2.4,1+Rt(),o,0,Hu),e.fill()}})}async function M1(n){let e=new vt(new ea(139,48,28),new Ht({uniforms:{dusk:{value:0}},side:ln,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:I2,depthWrite:!1}));e.renderOrder=-5,n.add(e);let t=new jn(new O(0,-.82,-1).normalize(),100),i=new Cn,s=new Cn;n.add(i,s);let r=await new Yr().loadAsync("./assets/stones.8825568751047517.jpg"),o=L2(!0);r.colorSpace=jt,r.anisotropy=8;let a=m1(ro,b1);r.wrapS=r.wrapT=o.wrapS=o.wrapT=ns;let l=ro(128,128,R=>{let L=R.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"#ffe8bf"),L.addColorStop(.2,"#ff994580"),L.addColorStop(1,"#e2431700"),R.fillStyle=L,R.fillRect(0,0,128,128)}),c=new or({map:l,transparent:!0,opacity:.64,blending:dn,depthWrite:!1});function h(R,L,N,T=1.6,F=1){let U=new ss(c);U.position.set(L,T+.42,N+.17),U.scale.setScalar(3.92*F),R.add(U);let B=new vt(new Bt(9*F,11*F),new dt({map:l,transparent:!0,opacity:.38,depthWrite:!1,blending:dn}));B.rotation.x=-bi*.5,B.position.set(L,.017,N),R.add(B)}function u(R,L,N,T,F,U=!1,B=0){let X=(U?o:r).clone();X.repeat.set(T/(U?27:17),F/(U?21:17)),X.needsUpdate=!0;let W=N===-25||N===-175.5?Ou(new Bt(T,F,T*2,F*2),L,N):new Bt(T,F),q=new vt(W,new dt({map:X,color:U?16773087:14870271}));q.rotation.x=-bi*.5,q.position.set(L,B,N),R.add(q),F>12&&a(R,L,N,T,F,U,R===i)}function f(R,L,N,T,F=16107656){let U=new vt(new Wr(T-.071,T,80),new dt({color:F,transparent:!0,opacity:.55,depthWrite:!1}));U.position.set(L,.015,N),U.rotation.x=-bi*.5,R.add(U)}let d=new va;u(i,0,0,135,135);for(let R of[5,5.41,14,14.38,29,29.61,32.6,32.95])f(i,0,0,R);for(let R=0;R<48;R++){let L=Hu*R/48,N=Wi(L)*33.5,T=Vi(L)*33.5;if(R!==24)for(let F of[.44,.92])d.box(qs,N,F,T,4.5,.138,.16,0,L);d.box(bn,N,.62,T,.265,1.35,.265),d.box(mn,N,1.34,T,.308,.15,.308),R%2===1&&vp(d,N*1.14,T*1.14,5+Rt()*4),R%4===0&&R!==24&&Zl(d,N,T,qs),R%6===1&&_1(d,N,T)}for(let R of[-1,1]){Kl(d,R*25,.01,-47,5,10);for(let L=0;L<17;L++)d.solid("rock",3681620,R*(30+Rt()*56),-4,-30-Rt()*50,16,8+19*Rt(),16)}zu(d,0,-34,1.43),zu(d,0,-42,1.24),zu(d,0,-49,1.17),d.mesh(i,t),xp(i,ya,ro,t),u(s,0,-25,43,80),u(s,0,-87.5,65,45),u(s,0,-130,23.98,40,!0),u(s,0,-175.5,57,51),u(s,0,-222,46,42),u(s,0,-248,92,10);let p=new vt(new Bt(245,345),new Ht({uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float time;
     void main(){
     float k=sin(9.2*p.z+sin(p.x*1.91+time*2.)+.53*sin(p.x*3.+p.z*21.));
     float r=sin(p.x*.55+p.z*1.1+time+sin(p.z*5.8));
     float lamp=smoothstep(.68,1.,r)*max(0.,1.-abs(abs(p.x)-13.)*.17);
     vec3 v=mix(vec3(.071,.089,.21),vec3(.242,.225,.412),.27+.17*r+.16*k);
     gl_FragColor=vec4(v+lamp*vec3(1.,.55,.26)*step(.41,k),1.);
   }`}));p.rotation.x=-bi*.5,p.position.set(0,-1.4,-121),s.add(p);let g=[];function m(R){let L=d.mesh(s,t);if(R===-29||R===-173){let N=L.geometry.attributes.position;for(let T=0;T<N.count;T++)N.setY(T,N.getY(T)+io(N.getX(T),N.getZ(T)))}g.push({mesh:L,z:R})}for(let R=0;R<7;R++){let L=7-R*39;for(let N of[-1,1])for(let T=0;T<6;T++){let F=19+Rt()*23;d.solid("rock",3553630,N*(52+Rt()*32),F*.15-9,L+21-T*8,17,F,16)}m(L)}for(let[R,L,N]of[[13,-64,21],[-65,-109,32],[-110,-150,11.6],[-150,-200,28],[-201,-240,22]]){for(let T of[-1,1]){let F=T*N;P2(d,F,L,R);for(let U=R-2;U>=L;U-=7.95)_1(d,F,U),h(s,F,U),N>13&&(vp(d,F+4*T,U+1,5+Rt()*5,U<-106||Rt()>.19),U%2&&Zl(d,F-T*.94,U-3.3,U<-160?5321845:12199478),d.solid("rock",4471119,F+T*2,.2,U-1,2.1,1.77,4.75));if(N!==11.6)for(let U=L;U<R;U+=21)Kl(d,F+T*(12+Rt()*5),-1.4,U,2+Math.floor(3*Rt()),5.35)}m((L+R)*.5)}for(let R of Da){zu(d,0,R,R===-199?1.94:1.28);let L=R===-199?1.94:1.28;for(let N of[-1,1]){let T=4.7*L*N;d.cyl(bn,T,.164,R,.797,.316,.797),d.cyl(mn,T,.327,R,.759,.047,.759);for(let B=0;B<5;B++)d.cyl(B===2?mn:C2,T,2.86+B*.06,R,.497,.053,.497);let F=4.68*N;d.box(bn,F,5.31*L,R,.066,1.56*L,.07),d.solid("bulb",16746838,F,4.92*L,R,.367,.626,.367,0,0,0,!1);for(let B of[-1,1])d.cyl(bn,F,4.92*L+B*.554,R,.223,.104,.223);d.cyl(mn,F,4.92*L-.756,R,.046,.33,.046);let U=new ss(c);U.scale.setScalar(2.98),U.position.set(F,4.92*L,R+.31),s.add(U)}for(let N=-7;N<=7;N++){let T=(5.8-.62*Vi(N*.209))*L;d.box(13014124,N*.748,T,R,.8,.059,.067,0,0,.207*Wi(N*.209)),N%2===0&&d.box(16771022,N*.748,T-.258,R,.124,.534,.043,0,0,N%4?.22:-.31)}if(R!==-12&&R!==-38)for(let N of[-1,1]){let T=15.88*N;Kl(d,T,.01,R,2,6.1),d.box(4731974,N*18,1.46,R,20,3.06,1.63),d.box(bn,N*18,3.06,R,20.43,.39,2.21);for(let F=0;F<6;F++)d.box(10389374,N*(9.1+F*3),3.56,R,2.08,.76,1.44)}m(R)}let x=y1(s,va,t),v=[];for(let R=0;R<4;R++){let[L,N]=_s[R];d.cyl(qs,L,1.229,N,.629,2.46,.629),d.cyl(mn,L,2.5,N,.756,.295,.756),d.cyl(mn,L,.217,N,.756,.387,.756),d.cyl(bn,L,1.29,N,.646,.787,.646);for(let F of[-1,1])d.box(mn,L+.651*F,1.26,N,.082,.537,.537,bi/4);let T=d.mesh(s,t);d.cyl(qs,L,.239,N,.613,.469,.611),d.cyl(mn,L,.193,N,.705,.285,.705);for(let F=0;F<7;F++){let U=F*2.398;d.box(F%2?_a:Gu,L+.77*Wi(U),.223,N+.71*Vi(U),.18,.24,1.046,0,U,.46*F)}v.push({whole:T,damaged:d.mesh(s,t)})}for(let R=-150;R<-110;R+=2.02)for(let L of[-1,1])d.box(15313750,10.89*L,.013,R,.044,.016,1.89),d.box(7025986,11.59*L,-.39,R,1.8,.73,2.09);m(-130);for(let[R,L]of[qe.watch,qe.east,qe.west]){let N=Math.sign(R);d.box(Gu,R+N*4,.74,L-2.7,4.3,1.42,4.32);for(let T of[-1,1])for(let F of[-1,1])d.cyl(Gu,R+N*4+T*1.91,3.42,L-2.7+F*1.85,.17,6.84,.17);d.box(_a,R+N*4,4.48,L-2.7,4.65,.39,4.65),d.solid("roof",bn,R+N*4,7.384,L-2.7,4.1,1.56,4.1,0,bi/4);for(let T of[-1,1])Zl(d,R+4*N+T*1.69,L-.51,R<0?1472630:3166581,1.46);m(L)}let S=f1(s,d,c.clone(),l);m(-202);for(let R of[-37,37,0])Kl(d,R,0,-255,R===0?6:4,R===0?16:10);for(let R=0;R<13;R++){let L=-51+R*8.5;Math.abs(L)>11&&vp(d,L,-245,9+Rt()*5)}m(-244),xp(s,ya,ro,t);for(let R of[9.9,10.32,18,18.5])f(s,0,-220,R);let M=new va,b=new va;Zl(M,5.36,-50,11151159,1.49),Zl(b,5.36,-50,1472886,1.49);let _=M.mesh(s,t),y=b.mesh(s,t);d.box(bn,0,.48,-134,1.78,.893,1.102),d.box(mn,0,.739,-134,1.816,.096,1.149),d.box(11945773,0,1,-134,1.77,.399,1.104);for(let R of[-.687,0,.687])d.box(mn,R,.707,-134,.129,1.076,1.15);let w=d.mesh(s,t),A=new Te(15772595),I=new Te(8484516);function C(R,L,N,T=!1,F=0,U=!1){let B=R?.story&&!T;i.visible=!B,s.visible=!!B,i.rotation.y=T?.32:0;let X=R?.z??0,W=R?.t??0;p.material.uniforms.time.value=W;let q=B?R2(1,E2(0,(-X-24)/154)):0;e.material.uniforms.dusk.value=q,n.fog.color.copy(A).lerp(I,q),n.fog.density=N?.0042:.015,e.position.copy(L.position);let Q=U?.135:.82;if(t.normal.set(-Wi(F),-Q,-Vi(F)).normalize(),t.constant=N||T?300:((R.x||0)*Wi(F)+X*Vi(F)+(U?1.06:4.26))/Math.sqrt(1+Q**2),B){let $=R.siege;x($,W);for(let V=0;V<4;V++)v[V].whole.visible=!$.wrecked[V],v[V].damaged.visible=$.wrecked[V];for(let V of g)V.mesh.visible=V.z>X-(N?120:92)&&V.z<X+(N?55:Vi(F)<.3?84:42);S($,L,W),w.visible=$.phase==="chest",_.visible=!$.gate||$.retaking,y.visible=$.gate&&!$.retaking}}return{update:C,road:s,yard:i}}var{min:w1,max:N2,floor:IR,sin:D2}=Math,bp=n=>w1(1,N2(0,n)),S1=[1.18,1.22,1.12,1.3,1.14,1.18,1.82,1.47,1.21];async function T1(n){let e=globalThis.kasumiData("ARMY"),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),i=new DataView(t),s=i.getUint32(0,!0),{models:r,clips:o,joints:a,height:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),c=s+4,h=new ar(null,a.length*3,l,Vn,_n),u=new Ht({uniforms:{atlas:{value:h},fogTint:{value:new Te(9598611)},fogScale:{value:.018},shoulderDepth:{value:0}},vertexShader:`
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
    }`,side:Et}),f=r.map((A,I)=>A.map(([C,R],L)=>{let N=new Pt,T=new Float32Array(C*3),F=new Float32Array(C*3),U=new Uint8Array(C);for(let q=0;q<C;q++,c+=10){for(let Q=0;Q<3;Q++)T[3*q+Q]=i.getInt16(c+2*Q,!0)/5500,F[3*q+Q]=(i.getUint8(c+6+Q)/255)**2.2;U[q]=i.getUint8(c+9)}N.setIndex(new kt(new Uint16Array(t.slice(c,c+R*2)),1)),c+=R*2,N.setAttribute("position",new kt(T,3)),N.setAttribute("dye",new kt(F,3)),N.setAttribute("joint",new kt(U,1)),N.computeVertexNormals();let B=I>=6?8:528,X=new $n(new Float32Array(B*4),4);X.setUsage(Qr),N.setAttribute("animation",X);let W=new vn(N,u,B);return W.instanceMatrix.setUsage(Qr),W.frustumCulled=!1,W.count=0,n.add(W),W}));if(h.image.data=new Float32Array(t.slice(c)),h.image.data.length!==a.length*12*l)throw Error("Army animation atlas size mismatch");h.needsUpdate=!0;let d=f.flat(),p=new gt,g=new O,m=new ui,x=new Je,v=new In(new O,3);function S(A,I,C=0){u.uniforms.shoulderDepth.value=C>0?C-.18:0;for(let R of d)R.count=0;g.copy(A.position),m.setFromProjectionMatrix(x.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),u.uniforms.fogScale.value=I.density,u.uniforms.fogTint.value.copy(I.color)}function M(A,I,C,R,L,N,T,F=0,U=1,B=0,X=0,W=!1){if(v.center.set(I,C+1.2,R),!W&&!m.intersectsSphere(v))return;let q=g.distanceToSquared(v.center),Q=f[A][W||A>=6||q<260?0:q<770?1:2],$=Q.count++;p.rotation.set(B,L,X,"YXZ"),p.position.set(I,C,R),p.scale.setScalar(S1[A]*U),p.updateMatrix(),Q.setMatrixAt($,p.matrix);let[V,te]=o[N],le=y[F];Q.geometry.attributes.animation.setXYZW($,V+w1(te-1e-4,te*bp(T)),...le)}function b(){for(let A of d)A.visible=A.count>0,A.count&&(A.geometry.attributes.animation.needsUpdate=!0,A.instanceMatrix.needsUpdate=!0)}function _(A,I,C=0){let R=A.kind,L=R===3||R===6?"Guard":"Stand",N=(I*.75+A.id*.17)%1;A.walking&&(L="March",N=A.walk%1),A.action&&(L=A.action.clip,N=A.action.pose),A.stun>0&&(L="Stagger",N=bp(1-A.stun/.4)),A.y>.02&&(L="Airborne",N=.54),A.broken>0&&(L="Broken",N=.5+.08*D2(I*7)),M(R,A.x,A.y+C,A.z,A.angle,L,N,A.flash>0?1:A.frost>0?2:A.action?.warning?3:A.mark>0?4:A.elite?5:0,A.elite?1.18:1)}let y=[[1,1,1],[6,4.4,3],[.45,2.1,4.2],[2.25,1.04,.94],[1.25,1.53,2.4],[2.14,1.54,.72]];function w(A,I){let[C,R]=o[A.clip],L=Math.min(R-1e-4,R*bp(A.u)),N=a.length*12,T=(C+Math.floor(L))*N+12*a.indexOf("WeaponL"),F=h.image.data,U=L-Math.floor(L);function B(W){let q=T+W;return F[q]+U*(F[q+N]-F[q])}function X(W){return .524*B(W)+.554*B(W+1)+.486*B(W+2)+B(W+3)}return p.rotation.set(A.tilt,A.face,A.roll,"YXZ"),p.position.set(A.x,A.ground,A.z),p.scale.setScalar(S1[6]),p.updateMatrix(),I.set(X(0),X(4),X(8)).applyMatrix4(p.matrix)}return{begin:S,add:M,draw:_,end:b,clips:o,shieldPoint:w}}function Vu(n,e){let t=new Qn(16770496,.001);t.castShadow=!0,Object.assign(t.shadow.camera,{left:-2.15,right:2.15,top:2.15,bottom:-2.15,near:.22,far:13.5}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(1024,1024),t.shadow.normalBias=.004,t.shadow.bias=-29e-5,t.shadow.radius=1.54,e.shadowMap.enabled=!0,e.shadowMap.type=Zr,n.add(t,t.target);let i=new O;return function(r,o,a=!1){i.set(.68,.89,.75).normalize().multiplyScalar(5.5).applyQuaternion(r.quaternion),t.target.position.copy(o.position),t.target.position.y+=1.8,t.position.copy(t.target.position).add(i),t.shadow.autoUpdate=!a,t.shadow.intensity=a?0:1}}var U2=`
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

`,F2=`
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
`,O2=`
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
`,k2=new Set(["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","Sode","Obidome","Hanabira","Greaves","Tsuba","GlovePlates","Saya"]),B2=new Set(["SakuraBlade","Naginata","Moonsteel","WaningMoon"]);function A1(n,e,t){let i=n.name==="Portrait"||n.name==="Cornea",s=k2.has(n.name),r=i?"SKIN":n.name==="Hands"?"FINGERS":n.name==="SakuraSilk"?"HAIR":B2.has(n.name)?"BLADE":s?"ARMOR":"ROBE",o=new qr({side:Et,vertexColors:!i,map:i?n.material.map:null});n.castShadow=n.name!=="Cornea",n.receiveShadow=!0,o.customProgramCacheKey=()=>"rose:"+r,o.onBeforeCompile=a=>{a.uniforms.faceState=e,a.uniforms.gaze=t,a.vertexShader=`varying vec3 modelPt; varying vec2 loom;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 modelPt = position; loom = uv;`),a.fragmentShader="#define CONTOUR_"+r+`
varying vec3 modelPt; varying vec2 loom;
uniform vec4 faceState;uniform vec2 gaze;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`),i&&(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",U2)),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",(i?F2:O2)+`
#include <opaque_fragment>`)},n.material=o}function E1(n,e,t){let i=n.clone(!1);i.name=n.name+"_Ink",i.position.set(0,0,0),i.quaternion.identity(),i.scale.setScalar(1),i.castShadow=!1,i.receiveShadow=!1,i.morphTargetInfluences=n.morphTargetInfluences;let s=new dt({side:ln,color:t,depthWrite:!1});return s.customProgramCacheKey=()=>"pen",s.onBeforeCompile=r=>{r.uniforms.nib={value:e},r.vertexShader=`uniform float nib;
`+r.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1").replace("#include <project_vertex>",`
    #include <project_vertex>
    vec3 outward=-normalize(transformedNormal);
    float ink=nib*clamp(1.+.097*(abs(mvPosition.z)-1.25),1.,1.72);
    mvPosition.xy+=outward.xy*ink;
    mvPosition.z-=ink*1.63;
    gl_Position=projectionMatrix*mvPosition;
    `)},i.material=s,n.add(i),i}function R1(n,e){let t=["R","L"].map(S=>{let M=n.getObjectByName("Arm_"+S),b=n.getObjectByName("Forearm_"+S),_=n.getObjectByName("Wrist_"+S);return{upper:M,fore:b,wrist:_,a:b.position.length(),b:_.position.length(),goal:new O,anchor:new O,elbow:new O,end:new O,roll:new yt,first:new yt,second:new yt}}),i=new O,s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O,f=new O,d=49*Math.PI/180,p=Math.hypot(.028,.1),g=new yt,m=new yt,x=new O;function v(S){let{anchor:M,elbow:b,end:_,goal:y,upper:w,fore:A,wrist:I,roll:C,a:R,b:L}=S,N=a.copy(y).sub(M).length();if(N<.001||(a.multiplyScalar(1/N),o.copy(b).sub(M),o.addScaledVector(a,-o.dot(a)),o.lengthSq()<1e-8))return;o.normalize();let T=Math.max(Math.abs(R-L)+.001,Math.min(R+L-6e-4,N)),F=(T*T+R*R-L*L)/(2*T);if(l.copy(a).multiplyScalar(F).addScaledVector(o,Math.sqrt(Math.max(0,R*R-F*F))),c.copy(a).multiplyScalar(T).sub(l),h.set(0,.028,.1).applyQuaternion(C).normalize(),S===t[1]&&c.dot(h)<L*Math.cos(d)){u.copy(y).sub(M).addScaledVector(h,p);let U=u.length(),B=Math.sqrt(L*L+p*p+2*L*p*Math.cos(d));if(U>Math.abs(R-B)+.001&&U<R+B-.001){a.copy(u).divideScalar(U),o.copy(l).addScaledVector(a,-l.dot(a)).normalize();let X=(U*U+R*R-B*B)/(2*U);l.copy(a).multiplyScalar(X).addScaledVector(o,Math.sqrt(Math.max(0,R*R-X*X))),a.copy(u).sub(l).normalize(),f.copy(h).addScaledVector(a,-h.dot(a)).normalize();let W=Math.asin(p*Math.sin(d)/B);c.copy(a).multiplyScalar(Math.cos(W)).addScaledVector(f,-Math.sin(W)),x.copy(a).multiplyScalar(Math.cos(d-W)).addScaledVector(f,Math.sin(d-W)),C.premultiply(g.setFromUnitVectors(h,x))}}g.setFromUnitVectors(x.copy(b).sub(M).normalize(),l.normalize()),m.setFromUnitVectors(x.copy(_).sub(b).normalize(),c.normalize()),S.first.premultiply(g),S.second.premultiply(m),w.quaternion.copy(w.parent.getWorldQuaternion(g).invert()).multiply(S.first),A.quaternion.copy(S.first).invert().multiply(S.second),I.quaternion.copy(S.second).invert().multiply(C)}return function(M,b=1){if(!M||b<.001)return;e.updateWorldMatrix(!0,!1),i.set(0,-M,0).applyMatrix4(e.matrixWorld);let _=t[1];if(_.wrist.updateWorldMatrix(!0,!1),s.set(0,.028,.1).applyMatrix4(_.wrist.matrixWorld),r.copy(i).sub(s).multiplyScalar(b),!(r.lengthSq()<25e-10)){for(let y of t)y.upper.getWorldPosition(y.anchor),y.fore.getWorldPosition(y.elbow),y.wrist.getWorldPosition(y.end),y.upper.getWorldQuaternion(y.first),y.fore.getWorldQuaternion(y.second),y.wrist.getWorldQuaternion(y.roll),y.goal.copy(y.end);_.goal.add(r);for(let y=0;y<4;y++)for(let w of t){let A=x.copy(w.goal).sub(w.anchor).length(),I=.165,C=w.a+w.b-.007;if(!(A>=I&&A<=C)){x.multiplyScalar((Math.max(I,Math.min(C,A))-A)/Math.max(A,1e-6));for(let R of t)R.goal.add(x)}}for(let y of t)v(y)}}}var{smoothstep:C1,clamp:Mp}=Vt,z2=new O(0,1,0),G2=new O(1,0,0),H2=new Je,jl=new yt,Sp=new yt,wp=new O,I1=new O,Mn=new O,Xi=new O,ba=new O,Jl=new O,P1=new O,qn=new O,oo=new O,$l=new yt,L1=new yt,gr=new O,Tp=new O,N1=new O,Ql=new yt,Ap=new yt;function D1(n,e,t){gr.copy(e).normalize().negate(),Tp.crossVectors(gr,t).normalize(),N1.crossVectors(Tp,gr),n.setFromRotationMatrix(H2.makeBasis(Tp,gr,N1))}function U1(n){let e=n.getObjectByName("Hips"),t=[-1,1].map(a=>{let l=a===1?"_L":"_R",c=n.getObjectByName("Thigh"+l),h=n.getObjectByName("Shin"+l),u=n.getObjectByName("Foot"+l);return{sign:a,thigh:c,shin:h,foot:u,top:h.position.length(),bottom:u.position.length(),target:new O,sole:new yt,anchor:new O,weight:0,release:!1}}),i=0,s=0;function r(){i=0,s=0,t.forEach(a=>{a.weight=0,a.release=!1})}function o({index:a,cycle:l,dx:c,dz:h,charge:u,air:f,dt:d,floor:p,ground:g}){if(f>0||[8,12].includes(a)){r();return}let m=a===1,v=Math.hypot(c,h)>.001&&(m||u>0),S=Math.atan2(c,h)-n.rotation.y;if(v){let A=Math.atan2(Math.sin(S-s),Math.cos(S-s));s+=A*(i<.01?1:1-Math.exp(-d*24))}let M=Math.sin(s),b=Math.cos(s),_=v?u>0?1:1-C1(b,.86,.999):0;i+=(_-i)*(1-Math.exp(-d*33)),i<.001&&(i=0);let y=v?i:0,w=0;for(let A of t){let{sign:I,thigh:C,shin:R,foot:L,top:N,bottom:T}=A,F=e.quaternion;if(Jl.copy(C.position).applyQuaternion(F).add(e.position),jl.copy(F).multiply(C.quaternion),Sp.copy(jl).multiply(R.quaternion),P1.copy(R.position).applyQuaternion(jl).add(Jl),qn.copy(L.position).applyQuaternion(Sp).add(P1),$l.copy(Sp).multiply(L.quaternion),y>0){let q=Ax(M,b,l,I,u>0);qn.lerp(oo.set(q.x,q.y,q.z),y),L1.setFromAxisAngle(z2,q.yaw).multiply(Ql.setFromAxisAngle(G2,q.pitch)),$l.slerp(L1,y)}oo.copy(qn).applyQuaternion(n.quaternion).add(n.position);let U=0,B=(l+(I===1?.5:0)+.5)%1-.5;if(v&&Math.abs(B)>Jd(M,u>0)||qn.y>.206||[6,9,11,14].includes(a))A.weight=0,A.release=!1;else if(qn.y<.158&&!A.weight&&!A.release&&(A.anchor.copy(oo),A.weight=1),A.weight){ba.copy(A.anchor).sub(oo),ba.y=0;let q=ba.length(),Q=1-C1(qn.y,.147,.211);(q>.185||A.release)&&(A.release=!0,A.weight=Math.max(0,A.weight-d*11)),ba.applyQuaternion(Ql.copy(n.quaternion).invert()),q>.198&&ba.setLength(.198),qn.addScaledVector(ba,A.weight*Q),A.release&&(qn.y+=.052*Math.sin(A.weight*Math.PI)),U=q*A.weight*Q,A.weight===0&&(A.release=!1)}oo.copy(qn).applyQuaternion(n.quaternion).add(n.position);let W=p?Mp(p(oo.x,oo.z)-g,-.43,.43):0;if(qn.y+=W,A.target.copy(qn),A.sole.copy($l),A.active=y>0||Math.abs(W)>1e-5||U>=4e-5,A.active){Mn.copy(qn).sub(Jl);let q=Math.sqrt(Math.max(.01,(N+T-.009)**2-Mn.x*Mn.x-Mn.z*Mn.z));w=Math.max(w,-Mn.y-q)}}w=Mp(w,0,.342),e.position.y-=w;for(let A of t){if(!A.active&&!w)continue;let{sign:I,thigh:C,shin:R,foot:L,top:N,bottom:T}=A,F=e.quaternion;Jl.copy(C.position).applyQuaternion(F).add(e.position),jl.copy(F).multiply(C.quaternion),qn.copy(A.target),$l.copy(A.sole),Mn.copy(qn).sub(Jl);let U=Mp(Mn.length(),Math.abs(N-T)+.004,N+T-.0015);Mn.normalize();let B=(U*U+N*N-T*T)/(2*U);Xi.set(0,0,1).applyQuaternion(jl),Xi.addScaledVector(Mn,-Xi.dot(Mn)).normalize(),y>0&&(gr.set(I*.232+M*.38,0,1),gr.addScaledVector(Mn,-gr.dot(Mn)).normalize(),Xi.lerp(gr,y)),Xi.lengthSq()<1e-7&&Xi.set(I*.2,0,1),Xi.addScaledVector(Mn,-Xi.dot(Mn)).normalize(),wp.copy(Mn).multiplyScalar(B).addScaledVector(Xi,Math.sqrt(Math.max(0,N*N-B*B))),I1.copy(Mn).multiplyScalar(U).sub(wp),D1(Ql,wp,Xi),D1(Ap,I1,Xi),C.quaternion.copy(F).invert().multiply(Ql),R.quaternion.copy(Ql).invert().multiply(Ap),L.quaternion.copy(Ap).invert().multiply($l)}}return{plant:o,reset:r}}var xr=n=>Math.max(-1,Math.min(1,n)),F1=n=>Math.atan2(Math.sin(n),Math.cos(n));function O1(n){let e=n.filter(a=>/^(Hair_[LR]|Scarf)\d+$/.test(a.name)).map(a=>{let l=Number(a.name.slice(-1)),c=a.name.startsWith("Scarf"),h=c?0:a.name.includes("_L")?1:-1;return{bone:a,speed:(c?20:24)-l*2.5+h*.54,weight:(c?1.29:1)*(.014+.0056*l),x:0,z:0,vx:0,vz:0}}),t=null,i=0,s=0;function r(){t=null,i=s=0;for(let a of e)a.x=a.z=a.vx=a.vz=0}function o(a,l,c,h,u){if(!t||Math.hypot(l-t.x,c-t.z)>2.5){r(),t={x:l,z:c,yaw:h,twist:u};return}if(a>0){let f=Math.cos(h),d=Math.sin(h),p=(l-t.x)/a,g=(c-t.z)/a,m=xr(((p-i)*f-(g-s)*d)/6),x=xr(((p-i)*d+(g-s)*f)/7),v=xr((F1(h-t.yaw)+.46*F1(u-t.twist))/(a*8)),S=xr((p*d+g*f)/9),M=xr(.46*S+x*.81+.18*Math.abs(v)),b=xr(v*.95-m*.76),_=1-Math.exp(-a*10);i+=(p-i)*_,s+=(g-s)*_,t={x:l,z:c,yaw:h,twist:u};let y=Math.ceil(a*160),w=a/y;for(let A of e){let I=A.speed;for(let C=0;C<y;C++)A.vx+=w*I*(I*(M-A.x)-1.29*A.vx),A.vz+=w*I*(I*(b-A.z)-1.29*A.vz),A.x+=A.vx*w,A.z+=A.vz*w}}for(let f of e)f.bone.rotateX(f.weight*xr(f.x)),f.bone.rotateZ(f.weight*xr(f.z))}return{reset:r,apply:o}}function k1(n){let e={};for(let t of["Hips","Spine","Chest","Head","Neck","Thigh_R","Shin_R","Thigh_L","Shin_L","Clavicle_R","Clavicle_L"])e[t]=n.getObjectByName(t);return function({hurt:i=0,impact:s=0,stagger:r=0,proud:o=0,bow:a=0}){if(i>0||r>0||a>0){let l=Vt.clamp(1-i/.89,0,1),h=.24*(Math.sin(Math.pow(l,.63)*Math.PI)*Math.pow(1-l,.55)),u=Math.sin(s),f=Math.cos(s),d=r*.12+a*.54+h*.22;e.Hips.position.y-=d,e.Spine.rotateX(-h*.68*f+.31*r+.37*a),e.Chest.rotateZ(h*u*.58+.12*r),e.Chest.rotateY(h*u*.32-.15*a),e.Chest.rotateX(-h*.46*f+.15*r+.13*a),e.Neck.rotateX(-.55*h*f+.32*a),e.Head.rotateZ(.37*h*u-.095*r),e.Head.rotateX(.21*r+.21*a);for(let p of["R","L"]){let g=p==="R"?1:.68;e["Thigh_"+p].rotateX(-d*1.39*g),e["Shin_"+p].rotateX(d*2.96*g)}}o>0&&(e.Spine.rotateX(-.036*o),e.Chest.rotateY(-.14*o),e.Head.rotateY(.19*o),e.Head.rotateX(-.046*o))}}var V2=new Float64Array(1),HR=new Int32Array(V2.buffer);function Ep(n,e){if(e===Td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===aa||e===Dl){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===aa)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function B1(n){let e=new Map,t=new Map,i=n.clone();return z1(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function z1(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)z1(n.children[i],e.children[i],t)}var Wu=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Xu(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xu(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Os.extractUrlBase(e);o=Os.resolveURL(c,this.path)}else o=Os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===X1){try{o[ut.KHR_BINARY_GLTF]=new Zp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new Lp;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new jp(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new Jp;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new $p;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function W2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Yt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pp=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],On);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ml(h),c.distance=u;break;case"spot":c=new bl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Lp=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,i){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,jt))}return Promise.all(s)}},Np=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Dp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}},Up=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Fp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Op=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},kp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,jt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Bp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},zp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},Gp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],On),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,jt)),Promise.all(s)}},Vp=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Wp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Xp=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qp=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Yp=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Xu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Kp=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Mi.TRIANGLES&&c.mode!==Mi.TRIANGLE_STRIP&&c.mode!==Mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let g=new Je,m=new O,x=new yt,v=new O(1,1,1),S=new vn(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,g.compose(m,x,v));let M=null;for(let b in l)if(b==="_COLOR_0"){let _=l[b];S.instanceColor=new $n(_.array,_.itemSize,_.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let y=S.geometry;M=new Pt,M.name=y.name;for(let w in y.attributes)M.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)M.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)M.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),S.geometry=M}let _=l[b];M.setAttribute(b,new $n(_.array,_.itemSize,_.normalized))}gt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},X1="glTF",ec=12,G1={JSON:1313821514,BIN:5130562},Zp=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==X1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ec,r=new DataView(e,ec),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===G1.JSON){let c=new Uint8Array(e,ec+o,a);this.content=i.decode(c)}else if(l===G1.BIN){let c=ec+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=em[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=em[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Ma[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let g=d.attributes[p],m=l[p];m!==void 0&&(g.normalized=m)}u(d)},a,c,On,f)})})}},Jp=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$p=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},qu=class extends as{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,g=p-c,m=-2*d+3*f,x=d-f,v=1-m,S=x-f+u;for(let M=0;M!==a;M++){let b=o[g+M+a],_=o[g+M+l]*h,y=o[p+M+a],w=o[p+M]*h;r[M]=v*b+S*_+m*y+x*w}return r}},X2=new yt,Qp=class extends qu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return X2.fromArray(r).normalize().toArray(r),r}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},H1={9728:Ft,9729:on,9984:ra,9985:Ih,9986:El,9987:us},V1={33071:li,33648:Go,10497:ns},Rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},em={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q2={CUBICSPLINE:void 0,LINEAR:kr,STEP:Or},Cp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cs})),n.DefaultMaterial}function ao(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function xs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K2(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Z2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j2(n){let e,t=n.extensions&&n.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ip(t.attributes):e=n.indices+":"+Ip(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ip(n.targets[i]);return e}function Ip(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function tm(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function J2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $2=new Je,nm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Yr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return ao(r,a,s),xs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Rp[s.type],a=Ma[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Rp[s.type],c=Ma[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,g,m;if(d&&d!==u){let x=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,S=t.cache.get(v);S||(g=new c(a,x*d,s.count*d/h),S=new zr(g,d/h),t.cache.add(v,S)),m=new rr(S,l,f%d/h,p)}else a===null?g=new c(s.count*l):g=new c(a,f,s.count*l),m=new kt(g,l,p);if(s.sparse!==void 0){let x=Rp.SCALAR,v=Ma[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new v(o[1],S,s.sparse.count*x),_=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=b.length;y<w;y++){let A=b[y];if(m.setX(A,_[y*l]),l>=2&&m.setY(A,_[y*l+1]),l>=3&&m.setZ(A,_[y*l+2]),l>=4&&m.setW(A,_[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=H1[f.magFilter]||on,h.minFilter=H1[f.minFilter]||us,h.wrapS=V1[f.wrapS]||ns,h.wrapT=V1[f.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==on,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=i.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(m){let x=new an(m);x.needsUpdate=!0,d(x)}),t.load(Os.resolveURL(f,r.path),g,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),xs(f,o),f.userData.mimeType=o.mimeType||J2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new $o,Pn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Jo,Pn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Xr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],On),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,jt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let h=r.alphaMode||Cp.OPAQUE;if(h===Cp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Cp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==dt){let u=r.emissiveFactor;a.emissive=new Te().setRGB(u[0],u[1],u[2],On)}return r.emissiveTexture!==void 0&&o!==dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,jt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),xs(u,r),t.associations.set(u,{materials:e}),r.extensions&&ao(s,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return W1(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=j2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=W1(new Pt,c,t),c.mode===Mi.TRIANGLE_STRIP?f=f.then(d=>Ep(d,Dl)):c.mode===Mi.TRIANGLE_FAN&&(f=f.then(d=>Ep(d,aa))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Y2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let g=h[d],m=o[d],x,v=c[d];if(m.mode===Mi.TRIANGLES||m.mode===Mi.TRIANGLE_STRIP||m.mode===Mi.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=S&&M?new ol(g,v):new vt(g,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Mi.LINES)x=new ll(g,v);else if(m.mode===Mi.LINE_STRIP)x=new Hr(g,v);else if(m.mode===Mi.LINE_LOOP)x=new cl(g,v);else if(m.mode===Mi.POINTS)x=new hl(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&Z2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),xs(x,r),m.extensions&&ao(s,x,m),t.assignFinalMaterial(x),u.push(x)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ao(s,u[0],r),u[0];let f=new Cn;r.extensions&&ao(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new rn(Vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Gn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),xs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new al(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],g=d.target,m=g.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],g=u[3],m=u[4],x=[];for(let S=0,M=f.length;S<M;S++){let b=f[S],_=d[S],y=p[S],w=g[S],A=m[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let I=i._createAnimationTracks(b,_,y,w,A);if(I)for(let C=0;C<I.length;C++)x.push(I[C])}let v=new Us(r,void 0,x);return xs(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new jo:c.length>1?h=new Cn:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),xs(h,r),r.extensions&&ao(i,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Cn;i.name&&(r.name=s.createUniqueName(i.name)),xs(r,i),i.extensions&&ao(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(B1(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Pn||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}yr[r.path]===yr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(yr[r.path]){case yr.weights:h=Ls;break;case yr.rotation:h=Ns;break;case yr.translation:case yr.scale:h=cr;break;default:i.itemSize===1?h=Ls:h=cr;break}let u=s.interpolation!==void 0?q2[s.interpolation]:kr,f=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new h(l[d]+"."+yr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=tm(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ns?Qp:qu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q2(n,e,t){let i=e.attributes,s=new Jn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=tm(Ma[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let g=tm(Ma[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new In;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function W1(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=em[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ht.workingColorSpace!==On&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),xs(n,e),Q2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?K2(n,e.targets,t):n})}async function im(n,e=!1){let t=globalThis.kasumiData(e?"AYANO":"MODEL"),{scene:i,animations:s}=await new Wu().parseAsync(t.buffer,"");n.add(i);let r=k1(i),o=e?null:U1(i),a=i.getObjectByName("Hizakura_Skin"),l=i.getObjectByName("Katana"),c=e?null:R1(i,l),h=a.skeleton.bones,u=i.getObjectByName("Portrait"),f=i.getObjectByName("Cornea"),d=i.getObjectByName("SakuraBlade"),p=i.getObjectByName("Naginata"),g={value:new mt},m={value:new Oe},x=a.skeleton.bones.filter($=>$.name.startsWith("Scarf")||$.name.startsWith("Hair_")||$.name.startsWith("Skirt")),v=e?null:O1(x),S=e?nn:[...nn,...nn.map(([$])=>["Nagi_"+$]),["Banner"]];if(e&&i.scale.setScalar(1.09),i.traverse($=>{if(!$.isMesh)return;if($.frustumCulled=!1,!e){A1($,g,m);return}if($===u||$===f){$.material=new dt({map:$.material.map,side:Et}),$.material.customProgramCacheKey=()=>e?"moon":"sakura",$.material.onBeforeCompile=me=>{me.uniforms.faceState=g,me.fragmentShader=`uniform vec4 faceState;
`+me.fragmentShader,me.fragmentShader=me.fragmentShader.replace("#include <map_fragment>",`
          vec2 uvEye = vMapUv;
          vec2 irisPos = vec2((abs(uvEye.x-.5)-.225)/.069,(uvEye.y-.459)/.048);
          float pupilArea = 1.-smoothstep(.63,1.22,length(irisPos));
          float turn = .006*sin(faceState.z*1.89) + .0025*sin(4.13*faceState.z);
          uvEye.x += turn * pupilArea;
          uvEye.y += .0025 * sin(faceState.z*2.35) * pupilArea;
          diffuseColor *= texture2D(map, uvEye);
        `),me.fragmentShader=me.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};return}let V=new qr({vertexColors:!0,side:Et}),te=$.name==="SakuraSilk",le=["Urushi","Kinsai","Kanzashi","Kumihimo","Kote","SakuraBlade","Moonsteel","Gekkou","WaningMoon","Naginata"].includes($.name);V.customProgramCacheKey=()=>te?"hair":le?"lacquer":"cloth",V.onBeforeCompile=me=>{me.vertexShader=`varying vec3 modelPt;
`+me.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
modelPt=position;`),me.fragmentShader=`varying vec3 modelPt;
`+(te?`#define HAIR_LOCK
`:le?`#define LACQUER
`:"")+me.fragmentShader,me.fragmentShader=me.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)},$.material=V}),!e)for(let[$,V,te]of[["Portrait",.00221,5182240],["SakuraSilk",94e-5,6689836],["Kanzashi",.0013,4856094],["Hands",.00194,6625066],["Kosode",.00174,4789546],["Scarlet",.00152,3803931],["Hizakura_Skin",.0038,2493985]]){let le=i.getObjectByName($);le&&E1(le,V,te)}let M=new wl(i),b=S.map(([$])=>{let V=M.clipAction(Us.findByName(s,$));return V.setLoop(pu,1),V.clampWhenFinished=!0,V}),_=-1,y=0,w=0,A=0,I=0,C=!1,R=h.map($=>/^(Hips$|Thigh_|Shin_|Foot_)/.test($.name)),L=h.map($=>$.quaternion.clone()),N=i.getObjectByName("Hips"),T=N.position.clone(),F=h.map($=>$.quaternion.clone()),U=h.map($=>$.quaternion.clone()),B=N.position.clone(),X=!1;function W(){X&&(h.forEach(($,V)=>$.quaternion.copy(U[V])),N.position.copy(B),X=!1)}function q(){o?.reset(),v?.reset(),W(),M.stopAllAction(),_=-1,A=0,I=0,C=!1,y=0}function Q({t:$,x:V,z:te,face:le,air:me,index:ae,u:Pe,direct:Ke=!1,paired:Ne=!1,hurt:Y=0,weapon:be=0,expression:fe=-1,shot:Ie=null,charge:ke=0,win:He=!1,ground:Ze=0,impact:st=0,stagger:it=0,proud:pt=0,bow:bt=0,illustration:tt=!1,duration:G=0,cycle:wt=0,dx:Le=0,dz:_t=0,floor:de=null}){p&&(p.visible=!!be,d.visible=!be);let Mt=tt&&!e?32:ae+(be&&!e?16:0),Ve=_<0,ie=Math.min(.09,Math.max(0,$-A));if(A=$,Mt!==_||!Ke&&ae>1&&Pe<I-.36){y=0,C=_>=0&&Math.floor(_/16)!==Math.floor(Mt/16);let E=_%16>=2&&_%16<6&&Mt===_+1,z=G*(nn[ae]?.[3]??0),j=ae===12&&[6,9,11,14].includes(_%16)?.116:be||C||_%16===12?.078:z>0?Vt.clamp(.83*z,.082,.105):.086;w=_<0||Ke?0:E?Math.min(.042,j):ae===0?_%16>1?.235:.175:ae===1?.163:j,_%16===1&&!Ke&&h.forEach((ge,ee)=>{R[ee]&&ge!==N&&L[ee].copy(ge.quaternion)}),W(),_>=0&&b[_].stop(),h.forEach((ge,ee)=>ge.quaternion.copy(F[ee])),_=Mt;let pe=b[Mt];pe.reset().play(),pe.paused=!0}W(),I=Pe;let D=y;if(y+=ie,b[Mt].time=Pe*b[Mt].getClip().duration,M.update(0),X=!0,h.forEach((E,z)=>U[z].copy(E.quaternion)),B.copy(N.position),y<w){let E=j=>Math.min(1,(1-Vt.smoothstep(y,0,j))/Math.max(1e-8,1-Vt.smoothstep(D,0,j))),z=E(w),oe=E(w*(ae===1?.68:ae===0?.76:.97));h.forEach((j,pe)=>j.quaternion.slerp(L[pe],R[pe]?oe:z)),N.position.lerp(T,oe)}h.forEach((E,z)=>L[z].copy(E.quaternion)),T.copy(N.position);for(let E of x){let z=+E.name.slice(-1)||0,oe=E.name.startsWith("Skirt")||tt?.012:.019;if(E.name.startsWith("Hair_")&&(bt>0||it>0)){let j=[.51,.32,.14,.05,0][z]||0;E.rotateX(-(bt*.94+it*.48)*j)}E.rotateZ(Math.sin($*3.84-.8*z)*oe),E.rotateX(Math.cos($*3.38-.68*z)*oe*.41)}if(r({hurt:Y,impact:st,stagger:it,proud:pt,bow:bt}),Ie?.kind==="bloom"&&ae===11){let E=Vt.smoothstep(Pe,.005,.16)*(1-Vt.smoothstep(Pe,.28,.415));i.getObjectByName("Head").rotateY(.63*E)}if(ke>0&&i.getObjectByName("Spine").rotateZ(.008*Math.min(1,ke*1.3)*Math.sin($*32)),i.position.set(V,.01+Ze+Math.max(0,Math.sin(Math.PI*me/.69))*1.64,te),i.rotation.x=0,i.rotation.y=Ke||Ve||Ne?le:e?i.rotation.y+Math.atan2(Math.sin(le-i.rotation.y),Math.cos(le-i.rotation.y))*(1-Math.exp(-ie*(ae>1?41:19))):Ex(i.rotation.y,le,ie,ae>1,Pe*G,G*(nn[ae]?.[3]??0)),!Ke&&!tt?v?.apply(ie,V,te,i.rotation.y,N.rotation.y):v?.reset(),!Ke&&o&&o.plant({index:ae,cycle:wt,dx:Le,dz:_t,charge:ke,air:me,dt:ie,floor:de,ground:Ze}),c&&!tt){let z=be?1:ae===4||ae===5||ae===10?Vt.smoothstep(Pe,.249,.302)*(1-Vt.smoothstep(Pe,.713,.769)):0,oe=C&&w>0?Vt.smoothstep(y/w,.2,1):1;c(be?.492:.226,z*oe)}if(m.value.set(tt?.031:0,tt?-.002:0),u.morphTargetInfluences){let E=($+1.12)%3.58,z=u.morphTargetInfluences,oe=ae>1?Math.sin(Pe*Math.PI):0;if(z[0]=!Ke||ae===0?Math.exp(-(((E-1.86)/.048)**2)):0,z[1]=fe===1?1:tt&&fe<0?.32:Math.min(1,oe*1.18+ke),z[2]=fe===2?1:oe*(ae===11?.91:ae===10?.56:ae===6?.59:.07),z[3]=fe===3||He?1:tt&&fe<0?.24:0,z[4]=fe===4?1:Math.min(1,Y*1.15+bt+it*.78),Ie){let j=Ie.mix;z[0]*=1-j,Ie.kind==="victory"?(z[1]*=1-j,z[2]*=1-j,z[3]+=(.64-z[3])*j,m.value.x=-.012*j):(z[1]=Math.max(z[1],.76*j),Ie.kind==="draw"&&(z[2]=Math.max(z[2],.16*j)),m.value.x=(Ie.kind==="bloom"?.017:-.007)*j)}for(let j=1;j<=4;j++)z[j]*=1-z[0]*.94;if(f)for(let j=0;j<5;j++)f.morphTargetInfluences[j]=z[j];g.value.set(e?1:0,z[2],$,z[0])}return i.updateMatrixWorld(!0),l}return{hero:i,pose:Q,reset:q}}var lo=[{name:"\u81C9\u90E8",crop:[1091,311,622],span:1.14,x:-.033,y:2.5125,lean:-.292},{name:"\u534A\u8EAB",crop:[1087,470.5,941],span:1.747,x:-.041,y:2.197,lean:-.28},{name:"\u5168\u8EAB",span:3.458,x:.012,y:1.547,lean:-.019}],Si=(n,e,t)=>Math.min(t,Math.max(e,n));function q1(n,e,t){let i=new Fi,s=new Gn(-1,1,1,-1,.05,45),r=Vu(i,n);i.add(new Fs(16774651,9998528,1.7),new Qn(16771801,2.31));let o=new vt(new Bt(2,2),new Ht({uniforms:{aspect:{value:1},view:{value:0}},vertexShader:`varying vec2 st;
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
        }`,depthWrite:!1,depthTest:!1}));return o.frustumCulled=!1,o.renderOrder=-200,i.add(o),function(l,c,h=!1){let{left:u,top:f,width:d,height:p}=l;if(d<1||p<1)return;let g=lo[c.lens],m=g.lean+c.tilt,x=c.coverSpan*c.zoom,v=g.x+c.offsetX+c.panX,S=g.y+c.offsetY+c.panY,M=x*.5,b=M*d/p;s.left=-b,s.right=b,s.top=M,s.bottom=-M,s.position.set(v,S+Math.sin(m)*9,Math.cos(m)*9),s.lookAt(v,S,0),s.updateProjectionMatrix(),o.material.uniforms.aspect.value=d/p,o.material.uniforms.view.value=c.lens===2?1:0,t.hero.visible=!0,t.pose({t:c.time,x:0,z:0,face:c.angle,air:0,index:0,u:c.time/3.4%1,direct:!0,illustration:!0,expression:c.expression}),r(s,t.hero),i.add(t.hero),n.setViewport(u,innerHeight-f-p,d,p),n.setScissor(u,innerHeight-f-p,d,p),n.setScissorTest(!0);try{if(n.render(i,s),h){let _=n.getPixelRatio(),y=document.createElement("canvas");y.width=Math.floor(d*_),y.height=Math.floor(p*_),y.getContext("2d").drawImage(n.domElement,Math.round(u*_),Math.round(f*_),y.width,y.height,0,0,y.width,y.height);let w=document.createElement("a");w.href=y.toDataURL("image/png"),w.download="Kasumi-Hizakura-"+["Face","Portrait","Figure"][c.lens]+".png",w.click()}}finally{e.add(t.hero),n.setScissorTest(!1),n.setViewport(0,0,innerWidth,innerHeight)}}}function Y1(n,e,t,i,s){let r={lens:0,angle:0,zoom:1,tilt:0,coverSpan:lo[0].span,offsetX:0,offsetY:0,panY:0,panX:0,time:0,showSource:!0,overlay:!1,cut:null,magnification:1,rotate:!1,play:!0,expression:-1},o=C=>e.querySelector("#"+C),a=C=>'<svg class="studioIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+C+'"/></svg>',l='<svg class="mon" aria-hidden="true"><use href="#mon"/></svg>';e.innerHTML=`<section class="unscaled">
   <header>
    <div class="sitter">${l}<h2>\u7DCB\u6AFB</h2><span>\u7ACB\u7E6A\u5C0D\u7167</span></div>
    <div class="framing" role="group" aria-label="\u93E1\u4F4D">${lo.map((C,R)=>'<button id="lens'+R+'">'+C.name+"</button>").join("")}</div>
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
   </footer></section>`;let c=o("sourceArt"),h=o("liveFigure"),u=null,f=!1,d=!0,p="",g=c.parentElement,m=!0;function x(C){r.cut=Si(C,0,1);let R=Math.round(r.cut*100);g.style.setProperty("--cut",r.cut*100+"%"),h.setAttribute("aria-valuenow",String(R)),h.setAttribute("aria-valuetext","\u7ACB\u7E6A "+R+"%\uFF0C\u6A21\u578B "+(100-R)+"%")}function v(C){r.overlay!==C&&(C?(m=r.play,r.play=!1):(r.play=m,h.removeAttribute("aria-valuenow"),h.removeAttribute("aria-valuetext")),r.overlay=C,r.showSource=!0,h.setAttribute("role",C?"slider":"group"),h.setAttribute("aria-label",C?"\u539F\u59CB\u7ACB\u7E6A\u8207\u5373\u6642\u6A21\u578B\u5206\u754C":"\u53EF\u65CB\u8F49\u7684\u7DCB\u6AFB\u4E09\u7DAD\u6A21\u578B"),g.classList.toggle("wiping",C))}function S(){d=!0;let C=r.showSource&&r.lens!==2;c.hidden=!C,o("split").querySelector("span").textContent=C?"\u53EA\u770B\u6A21\u578B":"\u7ACB\u7E6A\u5C0D\u7167",o("split").setAttribute("aria-pressed",String(C)),o("wipe").setAttribute("aria-pressed",String(r.overlay)),o("wipe").querySelector("span").textContent=r.overlay?"\u56DE\u5230\u4E26\u6392":"\u540C\u6846\u6BD4\u5C0D",o("spin").setAttribute("aria-pressed",String(r.rotate)),o("breath").textContent=r.play?"\u66AB\u505C":"\u64AD\u653E",h.querySelector("i").hidden=!C,lo.forEach((R,L)=>o("lens"+L).setAttribute("aria-pressed",String(r.lens===L))),o("faceMood").textContent="\u8868\u60C5\u3000"+["\u81EA\u7136","\u51DD\u8996","\u6230\u543C","\u5FAE\u7B11","\u53D7\u50B7"][Math.max(0,r.expression)],p=""}function M(C){C===2&&v(!1),Object.assign(r,{cut:null,magnification:1,lens:C,angle:0,tilt:0,zoom:1,panX:0,panY:0,rotate:!1,time:0,expression:-1}),S()}function b(C,R){o(C).onclick=()=>{t.play("select",.48),R()}}lo.forEach((C,R)=>b("lens"+R,()=>M(R))),b("match",()=>M(r.lens)),b("wipe",()=>{v(!r.overlay),M(Math.min(1,r.lens))}),b("split",()=>{r.overlay&&(v(!1),M(r.lens)),r.lens===2?(r.showSource=!0,M(1)):(r.showSource=!r.showSource,S())}),b("spin",()=>{r.overlay&&(v(!1),r.showSource=!1,M(r.lens)),r.rotate=!r.rotate,S()}),b("breath",()=>{r.play=!r.play,S()}),b("faceMood",()=>{r.expression=r.expression===4?-1:Math.max(0,r.expression)+1,S()}),b("leave",i),b("moves",s),b("saveFigure",()=>{f=!0,t.play("seal",.6,1.28)});let _=new Map;function y(C,R=.5,L=.5){if(r.overlay){r.magnification=Si(r.magnification/C,1,3.6),d=!0,p="";return}let N=r.zoom;r.zoom=Si(N*C,.24,2.16);let T=(N-r.zoom)*r.coverSpan;r.panX=Si(r.panX+T*(R-.5)*h.clientWidth/h.clientHeight,-1.75,1.75),r.panY=Si(r.panY+T*(.5-L),-2.98,1.65),d=!0}function w(){let[C,R]=Array.from(_.values());return C?R?{x:(C.x+R.x)/2,y:(C.y+R.y)/2,length:Math.max(1,Math.hypot(C.x-R.x,C.y-R.y)),alt:!0}:{...C}:null}h.onpointerdown=C=>{if(!(C.button!==0||_.size===2)){if(_.set(C.pointerId,{x:C.clientX,y:C.clientY,alt:C.shiftKey}),u=w(),h.setPointerCapture(C.pointerId),r.overlay&&_.size===1){let R=h.getBoundingClientRect();x((C.clientX-R.left)/R.width)}r.rotate=!1,S()}},h.onpointermove=C=>{if(!u||!_.has(C.pointerId))return;let R=_.get(C.pointerId);R.x=C.clientX,R.y=C.clientY;let L=w();if(r.overlay){if(L.length&&u.length)y(u.length/L.length);else if(!L.length){let U=h.getBoundingClientRect();x((L.x-U.left)/U.width)}u=L;return}let N=L.x-u.x,T=L.y-u.y,F=r.coverSpan*r.zoom/Math.max(1,h.clientHeight);if(u.alt?r.panX=Si(r.panX-N*F,-1.75,1.75):r.angle+=.009*N,r.panY=Si(r.panY+T*F,-2.98,1.65),L.length&&u.length){let U=h.getBoundingClientRect();y(u.length/L.length,(L.x-U.left)/U.width,(L.y-U.top)/U.height)}u=L,d=!0};function A(C){_.delete(C.pointerId),u=w()}h.onpointerup=h.onpointercancel=h.onlostpointercapture=A,h.ondblclick=()=>M(r.lens),h.onwheel=C=>{C.preventDefault();let R=h.getBoundingClientRect();y(Math.exp(C.deltaY*(C.deltaMode===1?.027:.0015)),(C.clientX-R.left)/R.width,(C.clientY-R.top)/R.height)};function I(C,R,L,N,T){if(R&&y(Math.exp(R*T*1.43)),r.overlay){(C||L)&&x((r.cut??.5)+(C+L)*T*.62),N&&y(Math.exp(-N*T*1.4));return}if(C&&(r.rotate&&(r.rotate=!1,S()),r.angle+=C*T*2.48),L||N){let F=.883*T*r.zoom*r.coverSpan;r.panX=Si(r.panX-F*L,-1.75,1.75),r.panY=Si(r.panY+F*N,-2.98,1.65)}d=!0}return S(),{stick:I,hints(C){o("cameraHelp").textContent=C?"\u53F3\u6416\u687F\u65CB\u8F49\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u540C\u6846\u6BD4\u5C0D":navigator.maxTouchPoints>0?"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E",o("wipeHelp").textContent=C?"\u53F3\u6416\u687F\u79FB\u52D5\u5206\u754C\u8207\u7E2E\u653E\u3000\xB7\u3000\u6309\u4E0B\u56DE\u5230\u4E26\u6392":navigator.maxTouchPoints>0?"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u96D9\u6307\u7E2E\u653E":"\u5DE6\u53F3\u62D6\u66F3\u5206\u754C\u3000\xB7\u3000\u4E0A\u4E0B\u9375\u7E2E\u653E"},frame(C){let R=h.getBoundingClientRect(),L=[R.left,R.top,R.width,R.height,devicePixelRatio].join("/");if(p!==L){if(d=!0,r.coverSpan=lo[r.lens].span,r.offsetX=r.offsetY=0,!c.hidden){let[N,T,F]=lo[r.lens].crop,U=Math.max(R.height/F,c.clientWidth/1672)*r.magnification,B=r.overlay?1151:N,X=r.overlay?Math.max(214,T/r.magnification):T,W=Si(c.clientWidth*.5-B*U,c.clientWidth-1672*U,0),q=Si(R.height*.5-X*U,R.height-941*U,0);r.coverSpan*=R.height/(F*U),r.offsetX=-(W+N*U-c.clientWidth*.5)*r.coverSpan/R.height,r.offsetY=(q+T*U-R.height*.5)*r.coverSpan/R.height,r.overlay&&r.cut===null&&x((W+B*U)/c.clientWidth),c.style.backgroundSize=1672*U+"px "+941*U+"px",c.style.backgroundPosition=W+"px "+q+"px"}p=L}!d&&!r.play&&!r.rotate&&!f||(r.play&&(r.time+=C*.68),r.rotate&&(r.angle+=.426*C),n.sitting(R,r,f),f=!1,d=!1)},key(C){let R={Escape:"leave",Space:"breath",Digit1:"lens0",Digit2:"lens1",Digit3:"lens2",KeyP:"saveFigure",KeyR:"match",KeyV:"split",KeyB:"wipe",KeyT:"spin"};if(R[C]){o(R[C]).click();return}if((C==="Equal"||C==="NumpadAdd")&&y(.88),(C==="Minus"||C==="NumpadSubtract")&&y(1/.88),r.overlay){(C==="ArrowLeft"||C==="ArrowRight")&&x((r.cut??.5)+(C==="ArrowLeft"?-.027:.027)),(C==="ArrowUp"||C==="ArrowDown")&&y(C==="ArrowUp"?.9:1/.9),(C==="Home"||C==="End")&&x(C==="Home"?0:1);return}(C==="ArrowLeft"||C==="ArrowRight")&&(r.rotate=!1,r.angle+=C==="ArrowLeft"?-.12:.12,S()),(C==="ArrowUp"||C==="ArrowDown")&&(r.tilt=Si(r.tilt+(C==="ArrowUp"?.05:-.05),-.47,.97),d=!0)}}}var{sin:sm,cos:K1,PI:eT}=Math;function Z1(){let n=[],e=[],t=[],i=new Te(16775898),s=new Te(16487744),r=new Te(12136003);for(let a=0;a<=26;a++){let l=a/26,c=(l-.5)*1.57,h=Math.pow(sm(l*eT),.73),u=.313*K1(c*2),f=sm(c)*1.04;for(let[d,p,g]of[[0,-.21,s],[.059,-.083,r],[.07,.011,s],[.039,.079,i],[0,.167,i],[-.039,.08,i],[-.058,-.07,s]])n.push(f,d*h,u+p*h),e.push(g.r,g.g,g.b);if(a>0)for(let d=0;d<7;d++){let p=(a-1)*7+d,g=(a-1)*7+(d+1)%7;t.push(p,g,p+7,g,g+7,p+7)}}let o=new Pt;return o.setAttribute("position",new ot(n,3)),o.setAttribute("color",new ot(e,3)),o.setIndex(t),[o,new dt({vertexColors:!0,side:Et})]}function j1(){let n=[],e=[],t=[];for(let s=0;s<=30;s++){let r=.747*s/30,o=(1-s/30)**2;for(let a of[3.62,3.828,3.96]){let l=a===3.828?1:.05;n.push(-sm(r)*a,0,K1(r)*a-3.65),e.push(o*l,o*l*.42,o*l*.077)}if(s)for(let a=0;a<2;a++){let l=(s-1)*3+a;t.push(l,l+1,l+3,l+1,l+4,l+3)}}let i=new Pt;return i.setAttribute("position",new ot(n,3)),i.setAttribute("color",new ot(e,3)),i.setIndex(t),[i,new dt({vertexColors:!0,side:Et,transparent:!0,depthWrite:!1,blending:dn,opacity:.75})]}var{sin:wi,cos:Ys,abs:TC,min:Sn,max:ys,hypot:Yu,PI:qi,random:Ks}=Math,tT=2*qi;function nT(n){let e=new Bt(2,2,34,34).rotateX(-qi/2),t=new $n(new Float32Array(720),4);e.setAttribute("params",t);let i=new Ht({uniforms:{graded:{value:0}},vertexShader:`${o1}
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
    }`,side:Et,depthWrite:!1,transparent:!0}),s=new vn(e,i,180),r=new gt,o=new Te;s.setColorAt(0,o),s.frustumCulled=!1,s.count=0,s.renderOrder=2,n.add(s);function a(u,f,d,p,g,m,x,v,S,M){if(s.count>=180)return;let b=s.count++;r.position.set(u,.049+b*2e-4,f),r.rotation.y=d,r.scale.set(p,1,g),r.updateMatrix(),s.setMatrixAt(b,r.matrix),s.setColorAt(b,o.setHex(M)),t.setXYZW(b,m,x,v,S)}function l(u,f,d,p=0,g=0,m=16523573){a(u,f,0,d,d,p,0,.9,g,m)}function c(u,f,d,p,g,m){a(u+wi(d)*p/2,f+Ys(d)*p/2,d,g,p/2,m,2,.85,0,16725042)}function h(u){i.uniforms.graded.value=u.story?1:0,s.count=0;for(let p of u.enemies){let g=p.action;if(!g?.warning)continue;let{x:m,z:x,angle:v,key:S,cone:M,radius:b}=g,_=Sn(1,g.elapsed/g.wind);if(S==="arrow"||S==="rain")l(g.tx,g.tz,b,_*.55);else if(S==="thrust"||S==="knife"||S==="iaido"||S==="charge")c(m,x,v,b,S==="charge"?2.39:S==="iaido"?1.29:.92,_);else if(S==="twins")for(let y of[-qi/4,0,qi/4])c(m,x,v+y,b,1.03,_);else if(S==="storm")for(let[y,w]of[[0,4.2],[6.9,10.3],[13.1,16]])l(m,x,w,_,y/w,15413922);else S==="counter"||S==="guard"||S==="horn"?a(m,x,v,b,b,_,3,.85,u.t*2,S==="counter"?14122751:16749118):S==="quake"?l(m,x,b,_):(a(m,x,v,b,b,_,1,.9,M,16725047),S==="spin"&&l(m,x,2.15,_))}for(let p of u.projectiles)l(p.x,p.z,p.r,.55+.45*p.time/p.duration);let f=u.siege;if(f){(f.phase==="camp"||f.phase==="defend")&&a(...qe.camp,0,4.5,4.5,f.progress,3,1,u.t*2,f.gate?7012323:16768105);for(let p of f.targets)p.hp>0&&a(p.x,p.z,0,2.02,2.02,p.hp/p.maxHp,3,.9,u.t*1.36,16759636);if(f.phase==="fork"&&!f.failed&&a(...f.escort,0,1.95,1.95,1,3,1,u.t*2,7012316),f.phase==="yard")for(let[p,g]of[qe.first,qe.second].entries())f.flames[p]&&a(...g,0,4.12,4.12,f.seals[p],3,1,u.t*2,16760670);if(f.phase==="fork")for(let[p,g]of[[qe.east,f.east],[qe.west,f.west||f.failed||f.rescued]])g||a(...p,0,4,4,1,3,.9,u.t*2,5757951);f.phase==="chest"&&a(0,-134,0,3.2,3.2,1,3,1,u.t*3,16763719)}u.charge&&a(u.x,u.z,0,1.64,1.64,Sn(1,u.charge/.81),3,1,u.t*6,16764506);let d=u.enemies.find(p=>p.id===u.target);d&&a(d.x,d.z,0,1.54,1.54,1,4,1,u.t*4,16770952),s.count>0&&(s.instanceColor.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,t.needsUpdate=!0)}return{render:h,clear(){s.count=0}}}function iT(n,e){let t=[],i=new Wr(.943,1,54),s=new os(1),r=new rs(.049,.096,1,6),o=new Map,a=[],l=new Te;for(let p of[i,s,r]){let g=new vn(p,new dt({transparent:!0,vertexColors:!1,blending:dn,depthWrite:!1,side:Et}),320);g.frustumCulled=!1,g.setColorAt(0,l),g.count=0,g.instanceMatrix.setUsage(Qr),g.instanceColor.setUsage(Qr),o.set(p,g),n.add(g)}let c=new Ht({transparent:!0,depthWrite:!1,side:Et,blending:dn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 col;uniform float opacity;
   void main(){
     float edge=1.-smoothstep(.013,.07,abs(v.y-.894));
     float shape=pow(sin(v.x*3.14159),.38)*pow(v.y,1.38);
     float flash=smoothstep(.65,1.,v.y)*(1.-smoothstep(.9,1.,v.y));
     gl_FragColor=vec4(mix(col,vec3(1.,.89,.72),edge*.78),opacity*(.74*shape+.48*edge+flash*.43));
     #include <colorspace_fragment>
   }`,uniforms:{col:{value:new Te},opacity:{value:1}}});function h(p,g,m,x,v,S,M,b){let _=o.get(p),y=_?a.pop()||new gt:new vt(p,c.clone());return _||(y.material.uniforms.col.value.setHex(g),n.add(y)),y.rotation.set(0,0,0,"XYZ"),y.position.set(m,x+e(m,v),v),y.scale.setScalar(M),t.push({o:y,type:b,r:M,time:S,batch:_,c:g,remain:S}),y}function u(p){let g=[],m=[],x=[];for(let M=0;M<=40;M++){let b=M/40,_=p.w*(b*2-1);for(let y=0;y<=1;y++){let w=y?1:.64+.31*(2*b-1)**2;g.push(w*wi(_),.032*wi(_*2),w*Ys(_)),m.push(b,y)}if(M){let y=M*2;x.push(y-2,y-1,y,y-1,y+1,y)}}let v=new Pt;v.setAttribute("position",new ot(g,3)),v.setAttribute("uv",new ot(m,2)),v.setIndex(x);let S=h(v,p.color,p.x,p.enemy?.47:1.07,p.z,p.enemy?.22:.26,p.r,"slash");S.rotation.order="YXZ",S.rotation.y=p.a,S.rotation.z=p.id===1?.91:p.enemy?.054:p.chain%2?.135:-.139,S.userData.spin=p.chain%2?1:-1}function f(p){if(p.type==="slash"){u(p);return}if(p.type==="ring"){let g=h(i,p.color,p.x,.135,p.z,.39,p.r,"pulse");g.rotation.x=-qi/2}if(p.type==="arrowImpact"&&t.length<119){let g=h(i,16746564,p.x,.145,p.z,.23,p.r,"pulse");g.rotation.x=-qi/2}if(p.type==="impact"||p.type==="burst"){let g=p.count||(p.manual?4:2);for(let m=0;m<g&&t.length<156;m++){let x=new O(Ks()*10-5,Ks()*6-.66,Ks()*10-5),v=h(s,m%3?p.color:16774332,p.x,p.y??1,p.z,.16+Ks()*.19,1,"ember");v.scale.set(.042,.042,.18+Ks()*.48),v.lookAt(x.clone().add(v.position)),v.userData.v=x}}if(p.type==="dash"){let g=h(s,16744110,p.x,.95,p.z,.19,1,"trace");g.rotation.y=p.a,g.scale.set(.16,.8,.5)}if(p.type==="lightning"&&t.length<158){for(let g=0;g<3;g++){let m=h(r,p.color,p.x+(g===1?.41:0),2.1+g*4,p.z,.23+g*.032,1,"thunder");m.rotation.z=g===1?.21:-.2,m.scale.set(1,4.33,1)}h(i,p.color,p.x,.18,p.z,.26,1.31,"pulse").rotation.x=-qi/2}if(p.type==="petalStorm")for(let g=0;g<6;g++){let m=h(i,g%2?16267665:16763732,p.x,1.23,p.z,.51+.038*g,p.r*(1-g*.1),"pulse");m.rotation.order="YXZ",m.rotation.y=g*1.06,m.rotation.x=1.23}if(p.type==="phantoms")for(let g of[-.785,.785])u({x:p.x,z:p.z,a:p.a+g,r:13,w:.11,color:15711743,enemy:!0})}function d(p){for(let g of o.values())g.count=0;for(let g=t.length-1;g>=0;g--){let m=t[g],{o:x,r:v,type:S}=m;if(m.remain-=p,m.remain<=0){m.batch?a.push(x):(n.remove(x),x.material.dispose(),x.geometry.dispose()),t.splice(g,1);continue}let M=m.remain/m.time;if(S==="slash"&&(x.rotation.y+=p*x.userData.spin*2.03,x.scale.setScalar(v*(1.05-.29*M)),x.material.uniforms.opacity.value=M*.87),S==="ember"&&(x.position.addScaledVector(x.userData.v,p),x.userData.v.y-=19*p,x.scale.z*=1-p*3),S==="pulse"&&x.scale.setScalar(v*(1-.92*M*M)),S==="trace"&&(x.position.y+=p*2.1),m.batch&&m.batch.count<320){let b=m.batch;x.updateMatrix(),b.setMatrixAt(b.count,x.matrix),b.setColorAt(b.count++,l.setHex(m.c).multiplyScalar(M*M*.96))}}for(let g of o.values())g.visible=g.count>0,g.count>0&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0)}return{emit:f,update:d}}function sT(n){let e=[],t=new Pt,i=new Float32Array(288),s=new Float32Array(i.length),r=[];for(let l=0;l<32;l++){let c=Math.max(0,1-l/28)**1.35;if(s.set([.12*c,0,.04*c,c,.105*c,.35*c,c,c,c],9*l),l)for(let h=0;h<2;h++){let u=(l-1)*3+h;r.push(u,u+1,u+3,u+3,u+1,u+4)}}t.setIndex(r),t.setAttribute("position",new kt(i,3)),t.setAttribute("color",new kt(s,3));let o=new vt(t,new dt({vertexColors:!0,side:Et,transparent:!0,depthWrite:!1,blending:dn}));n.add(o),o.frustumCulled=!1;function a(l,c,h,u,f){if(h<0||h===6||c<.12||c>.82){e.length=0,o.visible=!1;return}let d=e[0];if(d&&(f<d.time||c<d.u||d.weapon!==u||d.id!==h)&&(e.length=0),f!==e[0]?.time){let g=(u?[1.39,2.774,2.913]:[.66,2.24,2.39]).map(m=>l.localToWorld(new O((u?.293:.169)*(m/(u?2.913:2.39))**2,m,0)));for(e.unshift({pos:g,time:f,u:c,id:h,weapon:u});e.length>2&&e.at(-2).time<=f-7/60;)e.pop()}let p=Sn(28,Math.round(240*(f-e.at(-1).time)));if(p>0)for(let g=0;g<3;g++){let m=new xl(e.map(v=>v.pos[g])),x=0;for(let v=0;v<=p;v++){let S=f-v/240;for(;x+2<e.length&&e[x+1].time>S;)x++;let M=e[x].time,b=Sn(1,(M-S)/(M-e[x+1].time));m.getPoint((x+b)/(e.length-1)).toArray(i,v*9+g*3)}}t.attributes.position.needsUpdate=!0,t.setDrawRange(0,ys(0,p)*12),o.material.opacity=Sn(1,(1-c)*2.4),o.visible=!0}return{trail:a,clear(){e.length=0,o.visible=!1}}}var rT={iaido:15,fan:9,counter:0,spin:6,twins:14,storm:11,series:5};async function J1(){let n=new Mu({antialias:!0,powerPreference:"high-performance",alpha:!1});n.localClippingEnabled=!0;let e=new Fi,t=new rn(49,1,.1,170),i=n.domElement;i.id="battle",document.body.prepend(i);let s={quality:1,shake:1,flash:1},r=Ux(),o;function a(){o?.resize(),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix(),n.setPixelRatio(Sn(1.5,devicePixelRatio,1920/innerWidth)*s.quality),n.setSize(innerWidth,innerHeight)}addEventListener("resize",a),a(),e.fog=new rl(16758431,.018),e.add(new Fs(16774651,9998528,1.7));let l=new Qn(16769479,2.31);l.position.set(-6,10,5),e.add(l);let c=!1,h=(Y,be)=>c?io(Y,be):0,u=await M1(e),f=iT(e,h),d=nT(e),p=sT(e),[g,m,x]=await Promise.all([im(e),im(e,!0),T1(e)]),v=Vu(e,n),S=s1(g.hero),M=$x(),b=e1(e),_,y=(Y,be,fe)=>Y+(be-Y)*fe;m.hero.visible=!1;let w=new O,A=new ui,I=new Je,C=ro(96,96,Y=>{let be=Y.createRadialGradient(48,48,9,48,48,47);be.addColorStop(0,"#160f25b7"),be.addColorStop(.55,"#1b122876"),be.addColorStop(1,"#1b102400"),Y.fillStyle=be,Y.fillRect(0,0,96,96)}),R=new gt;function L(Y,be,fe){let Ie=new vn(Y,be,fe);return Ie.frustumCulled=!1,Ie.count=0,e.add(Ie),Ie}let N=L(new Bt(2.32,1.73).rotateX(-qi/2),new dt({map:C,transparent:!0,depthWrite:!1}),318),T=L(new ml(.077,1.34,5),new dt({color:16763752}),92),F=L(...Z1(),16),U=L(...j1(),16),B=L(new os(1),new dt({color:16757188}),468),X=Array.from({length:468},()=>[Ks()*72-36,Ks()*16,Ks()*69-37]);function W(Y,be,fe,Ie,ke,He,Ze,st=0,it=0,pt=0){R.position.set(be,fe,Ie),R.rotation.set(st,it,pt,"YXZ"),R.scale.set(ke,He,Ze),R.updateMatrix(),Y.setMatrixAt(Y.count++,R.matrix)}function q(Y,be,fe=1){let Ie=h(Y,be),ke=Ie?Math.atan(h(Y,be-.5)-h(Y,be+.5)):0,He=Ie?Math.atan(h(Y+.5,be)-h(Y-.5,be)):0;W(N,Y,Ie+.046,be,fe,1,fe,ke,0,He)}function Q(){for(let Y of[N,T,F,U,B])Y.instanceMatrix.needsUpdate=!0}function $(){b.off(),r.reset(),p.clear(),d.clear(),f.update(99),g.reset(),m.reset(),m.hero.visible=!1,g.hero.visible=!0;for(let Y of[N,T,F,U,B])Y.count=0;x.begin(t,e.fog),x.end(),te=0}function V(Y,be,fe){return w.set(Y,be+h(Y,fe),fe).project(t),{x:(w.x+1)*.5*innerWidth,y:(1-w.y)*.5*innerHeight,behind:w.z>1||w.z<-1}}let te=0;function le(Y){Y.type==="shake"?te=ys(te,Y.strength*s.shake):f.emit(Y)}function me(Y,be){let fe=Y.action,Ie=Y.broken>0?0:fe?rT[fe.key]??0:Y.walking?1:0,ke=nn[Ie][3],He=fe?fe.warning?ke*.89*fe.elapsed/fe.wind:ke+(1-ke)*Sn(1,(fe.elapsed-fe.wind)/fe.recover):0;Ie<2&&(He=Ie===1?Y.walk%1:be%2.8/2.8),m.hero.visible=!0,m.pose({t:be,x:Y.x,z:Y.z,index:Ie,u:He,face:Y.angle,air:0,hurt:Y.flash>0?.59:0,stagger:Sn(1,Y.broken*3),ground:h(Y.x,Y.z)})}function ae(Y,be,fe,Ie){b.off();let{wide:ke,close:He,yaw:Ze=0,zoom:st=1}=fe;c=Y.story;let it=h(Y.x,Y.z),pt=Y.t,bt=Ie?{...Ie,floor:h,ground:h(Ie.x,Ie.z)}:$i(Y,h,it),tt=fe.shot;bt.shot=tt;let G=g.pose(bt);p.trail(G,bt.u,Y.move?.id??-1,bt.weapon,bt.t);let wt=Y.boss,Le=!!fe.shoulder&&!ke;s.shoulder=Le,s.lensName=ke?"\u5168\u666F":Le?"\u8D8A\u80A9":He?"\u8FD1\u666F":"\u6230\u8853";let _t=0;if(Le||r.reset(),Le)_t=r.place(t,fe,Y,it,be,te);else if(ke){let ie=(Y.story?47:72)/Sn(1,t.aspect);t.position.set(Y.story?ys(-4,Sn(4,Y.x)):0,ie,(Y.story?Y.z:0)+ie*.5),t.lookAt(Y.story?ys(-4,Sn(4,Y.x)):0,0,Y.story?Y.z-3:3)}else{let ie=(Ks()-.5)*te,D=(He?.584:1)*st,E=(He?3.54:6.24)*st,z=wt&&Y.target===wt.id&&!He,oe=z?ys(-3.6,Sn(3.6,(wt.x-Y.x)*.36)):0,j=z?ys(-3,Sn(4.5,(wt.z-Y.z)*.43)):0,pe=z?Sn(5,Yu(wt.x-Y.x,wt.z-Y.z)*.24):0,ge=10.04*D+pe-te*.7,ee=He?.42:1.38,se=z?1.485:0;t.position.set(Y.x+oe+ie+wi(Ze)*ge+se*Ys(Ze),it+E+pe*.63+ie,Y.z+Ys(Ze)*ge+j-se*wi(Ze)),t.lookAt(Y.x+oe-wi(Ze)*ee,it+(He?1.39:1.21),Y.z+j-Ys(Ze)*ee)}!ke&&Ie&&(t.position.x+=bt.x-Y.x,t.position.z+=bt.z-Y.z,t.position.y+=bt.ground-it);let de=Le&&tt?S.place(t,tt,be):null,Mt=de?de.yaw:Le?fe.actualYaw:Ze;s.shot=de?tt:null,s.portrait=Le&&fe.portrait,s.aimYaw=Le?Mt:Ze,u.update(Y,t,ke,!1,Mt,Le),t.updateMatrixWorld(),A.setFromProjectionMatrix(I.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),Le&&(_t=-w.set(Y.x,it+1.64,Y.z).applyMatrix4(t.matrixWorldInverse).z),x.begin(t,e.fog,_t);let Ve=0;N.count=T.count=F.count=U.count=B.count=0,q(Y.x,Y.z,1.31),m.hero.visible=!1;for(let ie of Y.enemies){if(A.containsPoint(w.set(ie.x,ie.y+h(ie.x,ie.z)+1.02,ie.z))&&Ve++,de&&de.mix>.34){let D=w.set(ie.x,ie.y+h(ie.x,ie.z)+1.68,ie.z).applyMatrix4(t.matrixWorldInverse);if(-D.z<de.depth+.42&&Math.abs(D.x)<1.33)continue}ie.kind===7?me(ie,pt):x.draw(ie,pt,h(ie.x,ie.z)),q(ie.x,ie.z,ie.kind>=6?1.64:1.06)}if(Y.siege?.phase==="fork"&&!Y.siege.failed){let[ie,D]=Y.siege.escort,E=Y.siege.escortTime>0&&!Y.siege.saved&&!Y.enemies.some(z=>z.squad==="ambush")&&Yu(Y.x-ie,Y.z-D)<10.5;x.add(8,ie,0,D,E?2.24:Math.atan2(Y.x-ie,Y.z-D),E?"March":"Stand",(E?Y.siege.escortTime*1.24:pt*.73)%1),q(ie,D,1.16)}for(let ie of Y.fallen)if(ie.kind!==7){let D=fe.afterTime||0,E=Sn(1,(ie.age+D)/.68);if(E>=1)continue;x.add(ie.kind,ie.x+ie.vx*D,h(ie.x,ie.z)+ys(0,ie.y+ie.vy*D-8.5*D*D)+.13,ie.z+ie.vz*D,ie.a,"Fall",E,0,Sn(1,(1-E)*2.44),-E*.39,E*.29)}x.end(),d.render(Y);for(let ie of Y.projectiles){if(T.count>=90)break;let D=Sn(1,ie.time/ie.duration),E=y(ie.fromX,ie.x,D),z=y(ie.fromZ,ie.z,D),oe=ie.loft?8:1.1,j=y(h(ie.fromX,ie.fromZ)+1.87,h(ie.x,ie.z),D)+wi(qi*D)*oe,pe=Yu(ie.x-ie.fromX,ie.z-ie.fromZ);W(T,E,j,z,1,1.49,1,Math.atan2(pe,-1.87+qi*Ys(qi*D)*oe),Math.atan2(ie.x-ie.fromX,ie.z-ie.fromZ))}for(let ie=0;ie<Y.blades;ie++){let D=pt*3.2+tT*ie/Y.blades,E=Y.x+wi(D)*3.65,z=Y.z+Ys(D)*3.65,oe=it+1.04+.16*wi(4*D),j=Y.blades>9?.711:1;W(F,E,oe,z,j,j,j,.43,D,.19*Ys(D*4)),W(U,E,oe,z,1,1,1,0,D,.11*Ys(D*4))}for(let ie=0;ie<X.length;ie++){let[D,E,z]=X[ie];Y.story&&(z+=Math.floor((Y.z-z+34)/69)*69),W(B,D+wi(pt+ie)*.85,(E+16-pt*1.13%16)%16,z,.043+.01*(ie%4),.014,.088,pt+ie,pt*.69+ie,ie)}return Q(),te*=Math.exp(-14*be),f.update(Y.stop<=0?be:be*.16),v(t,g.hero.visible?g.hero:m.hero,s.quality<.75||t.position.y>24),de&&de.mix>.012&&s.quality>=.75?(_??=pp(n),_.draw(e,t,de)):n.render(e,t),Le&&!o&&!Y.bench&&(o=r1(n,e,g.hero)),o?.paint(Le&&!Y.bench&&!s.portrait&&(!tt||tt.mix<.27),Y.t,Y.hurt>0),Ve}function Pe(Y,be){let fe=Y.execution;c=Y.story;let Ie=Jx(fe,h),{pose:ke,foePose:He,moon:Ze,t:st}=Ie;fe.previous<=0&&(p.clear(),d.clear(),f.update(99),r.reset()),g.hero.visible=!0,m.hero.visible=Ze;let pt=g.pose(ke),bt=Ze?m.pose(He):null;Ie.rival=m.hero;let tt=M(Ie,x,g.hero,pt,bt),G=g.hero.position,wt=Qx(fe,Ie,t,tt,s.shake,!!s.cinema);u.update(Y,t,!1,!1,wt.yaw,!0),x.begin(t,e.fog,0),N.count=T.count=F.count=U.count=B.count=0,Ze||x.add(6,He.x,He.ground,He.z,He.face,He.clip,He.u,st>=fn&&st<fn+.05&&s.flash>.2?1:0,1,He.tilt,He.roll,!0);for(let Le of Y.enemies)Le.id===fe.id||Le.hp<=0||Le.kind===7||-w.set(Le.x,h(Le.x,Le.z)+1.1,Le.z).applyMatrix4(t.matrixWorldInverse).z<wt.depth+1.33||Yu(Le.x-G.x,Le.z-G.z)<2.54||(x.draw(Le,Y.t,h(Le.x,Le.z)),q(Le.x,Le.z,1.18));x.end(),q(G.x,G.z,1.29),q(He.x,He.z,Ze?1.43:1.86),st<.484||st>.779&&st<1.034||st>1.47&&st<2.34?p.trail(pt,ke.u,ke.index,fe.weapon,ke.t):p.clear(),b.render(fe,tt,s.flash),st>=fn&&fe.previous<fn&&(f.emit({type:"ring",x:tt.core.x,z:tt.core.z,r:4.31,color:16746671}),f.emit({type:"burst",x:tt.core.x,y:tt.core.y-Ie.ground,z:tt.core.z,color:16768377,count:28})),f.update(be*(st>=fn&&st<fn+.14?.17:1));for(let Le=0;Le<204;Le++){let[_t,de,Mt]=X[Le],Ve=1+At(1.68,2.24,st),ie=fe.cx+(_t*.3+wi(Le)*.715+st*Ve*1.01+34)%16-8,D=fe.cz+Mt*.22,E=Ie.ground+(de+16-.84*st)%7;W(B,ie,E,D,.04,.012,.079,st*.95+Le,st*.72+Le,Le)}return Q(),v(t,g.hero,s.quality<.75),wt.mix>.01&&s.quality>=.75?(_??=pp(n),_.draw(e,t,wt)):n.render(e,t),o?.paint(!1,Y.t,!1),tt.error}function Ke(Y,be,fe){let{pose:Ie,rival:ke,after:He,camera:Ze,focus:st,progress:it,fall:pt}=wx(be);c=!0,g.hero.visible=!0,m.hero.visible=!He;let bt=g.pose({...Ie,weapon:Y.weapon});He?p.clear():(m.pose(ke),Ie.index===15?p.trail(bt,Ie.u,0,Y.weapon,be):p.clear()),t.position.set(...Ze),t.lookAt(...st),u.update(Y,t,!1,!1,0),t.updateMatrixWorld(),x.begin(t,e.fog),x.end(),N.count=T.count=F.count=U.count=B.count=0,q(Ie.x,Ie.z,1.31),He||q(ke.x,ke.z,1.43),be>=.538&&be-fe<.538&&(f.emit({type:"burst",x:ke.x,z:ke.z,y:1.74,count:53,color:16746683}),f.emit({type:"slash",x:Ie.x,z:Ie.z,w:1.65,r:3.28,a:Ie.face,id:1,chain:5,color:16746941}),f.emit({type:"ring",x:ke.x,z:ke.z,color:16238715,r:3.94})),f.update(be>.5&&be<1.4?fe*.39:fe);for(let tt=0;tt<198;tt++){let[G,wt,Le]=X[tt],_t=Ie.x+(G*.197+wi(tt)*.445+be*.82+21)%14-7,de=(wt+14-be*.91)%7,Mt=-220+Le*.146-2.15;W(B,_t,de,Mt,.041,.017,.09,be+tt,be*.63+tt,tt)}return Q(),v(t,g.hero.visible?g.hero:m.hero,s.quality<.75||t.position.y>24),n.render(e,t),{progress:it,fall:pt}}function Ne(Y,be){c=!1;let fe=Y.subject,Ie=fe===-1?g:m;g.hero.visible=fe===-1,m.hero.visible=fe===7;let ke=g.hero.visible||m.hero.visible,He=Y.radius,Ze=[2.12,2.18,2.01,2.31,2.04,2.11,3.27][fe],st=ke?0:Vt.smoothstep(4.7-He,0,fe===6?1.77:2.4),it=1.5+ys(0,4.7-He)*.356+ys(0,He-5)*.301+(fe===7?.229*Vt.smoothstep(4.75-He,0,2.5):0),pt=2.18+.055*He+ys(0,3.9-He)*.195;if(t.position.set(0,ke?pt:y(pt,Ze+.175,st),He),t.lookAt(0,ke?it:y(it,Ze+(fe===6?.078:-.041),st),0),u.update(null,t,!1,!0),t.updateMatrixWorld(),x.begin(t,e.fog),N.count=0,q(0,0,1.26),ke){let bt=Ie.pose({t:be,x:0,z:0,index:Y.index,u:Y.u,face:Y.angle,air:0,direct:!0,weapon:Y.weapon,expression:Y.expression});Y.playing&&Y.index>=2&&Y.index!==12?p.trail(bt,Y.u,0,Y.weapon,be):p.clear()}else p.clear(),x.add(fe,0,0,0,Y.angle,Y.clip,Y.u,0,1,0,0,!0);x.end(),Q(),v(t,g.hero.visible?g.hero:m.hero,s.quality<.75||t.position.y>24),n.render(e,t)}return{draw:ae,exhibition:Ne,execute:Pe,sitting:q1(n,e,g),finale:Ke,reset:$,event:le,onscreen:V,settings:s,resize:a,canvas:i,info:n.info,clearTrail:p.clear}}var $1={ironBind:[10,.065,1.58,1.03],steelBind:[10,2.067,1.3,1.23],lastEdge:[10,4.045,2.34,1.02],stoneA:[9,0,.283,1.08],stoneB:[9,1.48,.21,.84],stoneC:[9,2.98,.21,.91],boardA:[9,4.48,.27,1.19],boardB:[9,5.98,.27,1.29],boardC:[9,7.48,.29,1.4],coat:[9,8.98,.628,1.38],body:[9,10.48,.653,1.55],buckler:[9,11.98,.64,1.28],vanish:[9,13.394,.41,.82],crystal:[9,15.003,.652,1.01],spark:[9,16.498,.743,.95],flare:[9,19.477,.66,.76],seal:[9,20.981,.356,.77],evolve:[9,21.983,1.3,.97],slice:[8,.091,.396,1.14],silver:[8,1.47,.29,1.16],swing:[8,2.811,.471,1.17],flick:[8,4.262,.335,1.21],wooden:[8,7.069,.57,1.28],lock:[8,9.835,.54,.88],mail:[8,12.59,.34,.89],crack:[8,13.995,.672,1.11],surge:[8,16.899,.979,.96],edge:[8,19.56,.47,.83],map:[6,.332,1.03,.64],pin:[6,1.773,.165,.71],drum:[6,3.578,.95,.96],timber:[6,5.38,1.27,.72],bolt:[6,7.17,.613,.85],doors:[6,9.018,1.88,1],pillar:[6,12.61,1.81,.83],unsheathe:[6,16.245,.83,1.42],ally:[6,19.696,.97,.66],swish:[0,.976,.47,.78],clash:[0,.329,.31,.81],dash:[0,4.156,.46,.64],draw:[0,.01,.63,.77],storm:[0,6.007,1.42,1],blast:[0,7.5,1.44,.94],bell:[0,9.03,1.28,.82],thump:[0,10.489,.69,.9],drawBow:[1,.09,1.26,1.26],loose:[1,1.45,.24,.61],arrowHit:[1,5.961,.27,.63],shield:[1,8.98,.67,.83],shatter:[1,10.475,.77,.81],stepSoft:[1,12.46,.39,1.08],step:[1,13.53,.72,1.21],crush:[1,17.89,1.18,1.33],parry:[1,19.47,1.03,.76],treasure:[1,20.96,2.6,.91],arrow:[2,.286,.69,.9],spear:[2,2.36,.98,.78],danger:[2,3.986,.68,1.35],charge:[2,6.29,1.58,1.38],loss:[2,7.98,.89,1.4],select:[2,9.982,.158,.52],pickup:[2,12.016,.433,1.77],gate:[2,13.45,1.11,.67],order:[2,14.63,1.55,.74],flag:[2,16.14,2.71,.9],rival:[2,2.366,1.25,1],sheathe:[1,19.48,.86,.71],challenge:[2,14.64,1.51,.93]},oT=new Set(["ironBind","steelBind","lastEdge","order","danger","drawBow","challenge","parry","flag","loss","treasure","bell","pickup","select","shatter","drum","unsheathe","doors","ally","pin","seal","evolve","vanish"]),Q1={clash:["clash","mail","silver","lock"],shield:["shield","wooden","lock"],cutAir:["slice","swish","flick"],heavyAir:["swing","dash","swish"],thump:["thump","coat","body","buckler"],walkStone:["stoneA","stoneB","stoneC"],walkWood:["boardA","boardB","boardC"],swish:["swish","slice","swing"]},aT=["swish","clash","spear","stepSoft","thump","shield","rival","arrowHit","cutAir","heavyAir"],ey=(n,e,t)=>Math.max(e,Math.min(t,n));function ty(n){let e,t,i,s,r,o,a="",l=0,c=[],h=0,u=0,f=[],d=new Map,p=new Map;function g(_,y,w=.018){_&&_.gain.setTargetAtTime(y,e.currentTime,w)}function m(){e&&(g(i,n.fx*.9),g(o,n.fx),g(s,n.music*.51),g(r,n.ambient*.71),g(t,n.muted?0:a==="pause"?.3:.83))}function x(){if(!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext({latencyHint:"interactive"});let _=e.createDynamicsCompressor();_.threshold.value=-14,_.knee.value=15,_.ratio.value=5,_.attack.value=.003,t=e.createGain(),t.connect(_).connect(e.destination);function y(){let w=e.createGain();return w.connect(t),w}i=y(),o=y(),s=y(),r=y(),t.gain.value=n.muted?0:.8,m();for(let w of["SFX","WAR","SIGNALS","WIND","ASSAULT","DUEL","SIEGE","RIVER","STEEL","STEPS","FINISH"]){let A=globalThis.kasumiData(w);f.push(e.decodeAudioData(A.buffer).catch(I=>(console.error("Audio decode",I),null)))}e.resume()}async function v(_,y=1,w=1,A=0,I=0){if(!e||n.muted||!$1[_]&&!Q1[_]||a==="test")return;let C=oT.has(_);if(!C&&h>13)return;let R=e.currentTime;if(R-(d.get(_)??-1)<(_==="order"?1:_==="danger"?.35:_==="stepSoft"?.19:C?.09:.073))return;d.set(_,R);let L=Q1[_],N=_;if(L){let le=p.get(_)??0;N=L[le%L.length],p.set(_,le+1)}let[T,F,U,B]=$1[N],X=await f[T];if(!X||n.muted||a==="test")return;let W=e.createBufferSource(),q=e.createGain(),Q=e.createStereoPanner(),$=e.currentTime,V=w*(aT.includes(_)?[.936,1.038,.993,1.099][u++%4]:1),te=B*y*ey(1-I*.031,C?.6:.16,1);W.buffer=X,W.playbackRate.value=V,Q.pan.value=ey(A/11,-.88,.88),q.gain.setValueAtTime(0,$),q.gain.linearRampToValueAtTime(te,$+.003),q.gain.setValueAtTime(te,$+U*.71/V),q.gain.linearRampToValueAtTime(0,$+U/V),W.connect(q).connect(Q).connect(C?o:i),W.onended=()=>h--,h++,W.start($,F,U),_==="loose"&&v("arrow",y*.69,1.44,A,I),_==="shatter"&&(v("gate",.49,1.24,A,I),v("crack",.74,1.08,A,I)),_==="parry"&&v("edge",.61,1.16,A,I),_==="crush"&&(v("surge",.77,.93,A,I),v("flare",.62,.74,A,I)),_==="evolve"&&v("bell",.45,1.29,A,I),_==="vanish"&&v("step",.63,1.25,A,I),_==="walkStone"&&v("stepSoft",.072,1.13,A,I),_==="pillar"&&v("crush",.89,.91,A,I),_==="drum"&&v("timber",.6,1.3,A,I)}async function S(_,y,w){let A=await f[_];if(!A||w!==l)return;let I=e.createBufferSource(),C=e.createGain();I.buffer=A,I.loop=!0,C.gain.value=0,I.connect(C).connect(y),I.start(),g(C,1,.26),c.push({src:I,v:C})}let M="";function b(_){if(a=_,!e||(m(),_==="pause"))return;let y=["battle","duel","dojo","brief","bridge","bridgeDuel"].includes(_)?_:"";if(y!==M){M=y;for(let{src:w,v:A}of c)g(A,0,.16),w.stop(e.currentTime+.91);c=[],l++,y&&(S(y.startsWith("bridge")?7:3,r,l),["brief","dojo"].includes(y)||S(y==="duel"||y==="bridgeDuel"?5:4,s,l))}}return{init:x,scene:b,play:v,update:m}}function Ku(n){let e=n.siege,t=e.phase,i=[["goal","\u4E3B\u7DDA",Hs(n).pos]];return["spear","camp"].includes(t)&&!e.watch&&i.push(["watch","\u6771\u5074\u5F13\u968A",qe.watch]),t==="fork"&&(!e.west&&!e.failed&&i.push(["west",e.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u897F\u5074\u7CE7\u9053",e.escort]),e.east||i.push(["east","\u6771\u5074\u7BAD\u6A13",qe.east]),i.push(["bridge","\u76F4\u653B\u8D64\u6A4B",[0,-107]])),t==="yard"&&(e.flames[0]&&i.push(["first","\u897F\u70FD\u706B",qe.first]),e.flames[1]&&i.push(["second","\u6771\u70FD\u706B",qe.second])),i}function Zu(n,e){let t=n.siege;if(!t?.pin||t.pin==="goal")return e;let i=Ku(n).find(s=>s[0]===t.pin);return!i||!i[2]||$t(n,i[2])<4.38?e:{...e,title:"\u5F15\u8DEF\u3000\u30FB\u3000"+i[1],pos:po(n,i[2]),sub:e.title+"\u3000\xB7\u3000Tab \u6230\u8853\u5716"}}function lT(n){let e=n.siege,t=(h,u)=>[207+h*4.07,512+u*1.98],i=(h,u,f,d)=>{let[p,g]=t(h,u);return'<circle cx="'+p+'" cy="'+g+'" r="'+f+'" fill="'+d+'"/>'},s=(h,u,f,d,p,g)=>'<path d="M'+t(h,u).join(" ")+" L"+t(f,d).join(" ")+'" fill="none" stroke="'+p+'" stroke-width="'+g+'" />',r=[[0,-4,"\u6AFB\u9053",1,e.gate],[13,-29,"\u5F13\u9663",1,e.watch],[0,-50,"\u8ECD\u71DF",-1,e.gate]];n.kind===1&&r.push([-23,-87,"\u7CE7\u9053",-1,e.west],[23,-87,"\u7BAD\u6A13",1,e.east],[0,-129,"\u8D64\u6A4B",1,e.bridgeWin],[-18,-169,"\u897F\u70FD\u706B",-1,!e.flames[0]],[18,-176,"\u6771\u70FD\u706B",1,!e.flames[1]],[0,-195,"\u57CE\u9580",-1,e.region===5],[0,-227,"\u5929\u5B88",1,!1]);let o='<svg viewBox="0 0 414 550" role="img" aria-label="\u971E\u57CE\u8DEF\u7DDA\u8207\u73FE\u5728\u4F4D\u7F6E"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M2 0V6" stroke="#c5a790" stroke-width="1.1" opacity=".28"/></pattern></defs>';o+='<rect x="2" y="2" width="410" height="546" rx="9" fill="#161527a8" stroke="#eec09455"/>',o+='<g opacity="'+(n.kind===1?1:.25)+'"><path d="M44 265 Q95 244 163 262T365 254" stroke-width="63" stroke="#254a61" opacity=".45" fill="none"/>';for(let h=0;h<11;h++)o+='<path d="M42 '+(240+h*5)+' q29 -9 57 0 t62 0 t65 0 t67 0 t78 0" stroke="#a5ddee" opacity=".19" fill="none"/>';for(let[h,u,f]of[[22,-240,-200],[28,-200,-150],[11.5,-150,-110],[32,-110,-65],[21,-65,10]]){let[d,p]=t(-h,u);o+='<rect x="'+d+'" y="'+p+'" width="'+h*8.14+'" height="'+(f-u)*1.98+'" fill="'+(h<20?"#904639":"#3d3545")+'" stroke="#e8bc883b"/>',o+='<rect x="'+d+'" y="'+p+'" width="'+h*8.14+'" height="'+(f-u)*1.98+'" fill="url(#hatch)"/>'}for(let h of[-1,1]){for(let u of[-62,-109,-151,-199])o+=s(7*h,u,26*h,u,"#d7aa7999",4);o+=s(0,-62,23*h,-87,"#f3ca8a86",2.3)+s(23*h,-87,0,-109,"#f3ca8a86",2.3)}o+="</g>"+s(0,2,0,n.kind===1?-226:-50,"#f3ca8aac",2.2);for(let[h,u,f,d,p]of r){let[g,m]=t(h,u),x=h!==0?d*37:d*64,v=p?"#85eac7":"#ffcf91";o+='<path d="M'+g+" "+m+"h"+x+'" stroke="'+v+'" opacity=".78"/>',o+='<rect x="'+(g-6)+'" y="'+(m-6)+'" width="12" height="12" transform="rotate(45 '+g+" "+m+')" fill="'+v+'" stroke="#352135"/>',o+='<text x="'+(g+x+d*5)+'" y="'+(m+5)+'" text-anchor="'+(d<0?"end":"start")+'" fill="'+v+'" font-weight="700" font-size="15">'+f+"</text>"}for(let h of n.enemies)o+=i(h.x,h.z,h.kind>=6?6:2.31,h.kind>=6?"#ff77d5":"#fa6865");for(let h of e.targets)h.hp>0&&(o+=i(h.x,h.z,4.5,"#ffe67f"));let[a,l]=t(n.x,n.z),c=Zu(n,Hs(n)).pos;return c&&(o+='<path d="M'+a+" "+l+" L"+t(...c).join(" ")+'" stroke="#97fadb" stroke-width="2.6" stroke-dasharray="5 3"/>'),o+=i(n.x,n.z,13,"#65ffd96b")+i(n.x,n.z,6,"#ebfff6"),o+='<text x="35" y="41" font-size="15" fill="#e6be8e" text-anchor="middle">\u5317</text><path d="M35 51l-7 22 7-5 7 5z" fill="#ffe8b2"/>',n.kind||(o+='<text x="207" y="237" fill="#fbdda0" text-anchor="middle" font-size="18" letter-spacing="4">\u524D\u54E8\u6230\u3000\uFF0F\u3000\u57CE\u5916\u6AFB\u9053</text>'),o+"</svg>"}function ny(n,e){let t=n.siege,i=Hs(n),s=[["\u6AFB\u9053\u8ECD\u65D7",t.gate?"\u6211\u8ECD\u5DF2\u5207\u65B7\u64DA\u9EDE\u589E\u63F4\u3002":n.kind===0?"\u7834\u58DE\u5169\u5EA7\u8ECD\u9F13\uFF0C\u6E05\u9664\u8ECD\u65D7\u4E0B\u7684\u5B88\u8ECD\u3002":"\u5728\u91D1\u8272\u5708\u5167\u5347\u65D7\uFF0C\u53CD\u653B\u6642\u7559\u610F\u65D7\u9EDE\u3002",t.gate],["\u9AD8\u53F0\u5F13\u5175",t.watch?"\u5B88\u65D7\u6642\u4E0D\u518D\u843D\u7BAD\u3002":t.region>=2?"\u672A\u6E05\u9664\u5F13\u968A\u3002":"\u5F80\u6771\u7A81\u64CA\uFF0C\u963B\u6B62\u5B88\u65D7\u6642\u7684\u7BAD\u96E8\u3002",t.watch]];n.kind===1&&s.push(["\u6771\u8DEF\u7BAD\u6A13",t.east?"\u8D64\u6A4B\u7684\u7BAD\u96E8\u5DF2\u505C\u6B62\u3002":t.region>2?"\u7BAD\u6A13\u4ECD\u5728\uFF0C\u8D64\u6A4B\u6703\u6709\u7BAD\u96E8\u3002":"\u64CA\u7834\u5169\u8F1B\u7BAD\u8ECA\u548C\u5F13\u968A\u53EF\u505C\u6B62\u9F4A\u5C04\u3002",t.east],["\u897F\u5074\u7CE7\u9053",t.west?"\u53D6\u5F97\u5BF6\u7269\uFF0C\u6A4B\u982D\u6709\u88DC\u7D66\u3002":t.failed?"\u88DC\u7D66\u5175\u5DF2\u64A4\u96E2\u3002":t.rescued?"\u8DDF\u8457\u9752\u65D7\u64CA\u9000\u4F0F\u5175\u3002":"\u6551\u63F4\u88DC\u7D66\u5175\uFF0C\u518D\u8B77\u9001\u4ED6\u5230\u6A4B\u982D\u3002",t.west],["\u8D64\u6A4B\u5B88\u5C07",t.bridgeWin?"\u5DF2\u64CA\u7834\u7384\u5CB3\u3002":"\u8A98\u5C0E\u76FE\u649E\u649E\u67F1\uFF0C\u7834\u52E2\u6642\u8FFD\u64CA\u3002",t.bridgeWin],["\u5EAD\u9662\u70FD\u706B","\u5C1A\u6709 "+t.flames.filter(Boolean).length+" \u8655\uFF0C\u6BCF\u8655\u6703\u70BA\u7DBE\u4E43\u62DB\u4F86\u4E00\u6CE2\u63F4\u8ECD\u3002",!t.flames.some(Boolean)]);let r=Qs(n);r&&s.unshift(["\u8ECD\u4EE4 "+r.current+"/"+r.target,r.description+(r.missed?"\u3000\u30FB\u3000\u672A\u5B8C\u6210":"\u3000\u30FB\u3000\u901A\u95DC\u518D\u5F97 2 \u7389"),r.complete]),n.wound&&s.push(["\u4E0A\u6B21\u8CA0\u50B7",n.wound.name+"\u3000\u2212"+n.wound.amount,!1]);let o=n.kind===1?wr[t.challenge][0]:"\u6AFB\u9053\u596A\u65D7",a=n.relics.map(l=>ri[l][0]).concat(n.up.flatMap((l,c)=>l?[(c<4&&n.evolved(c)?Jt[c][3]:Jt[c][1])+" "+l]:[]));return'<div class="mapCard">'+lT(n)+'</div><div class="tactics"><small>\u971E\u57CE\u3000\uFF0F\u3000'+o+"\u3000\uFF0F\u3000"+dc[t.region]+"</small><h2>\u6230\u8853\u5716</h2><h3>"+i.title+"</h3><p>"+i.sub+'</p><div class="pins">'+Ku(n).map(([l,c])=>e("pin-"+l,c,(t.pin||"goal")===l)).join("")+"</div><dl>"+s.map(([l,c,h])=>'<dt class="'+(h?"done":"")+'">'+(h?"\u2713 ":"\u25C7 ")+l+"</dt><dd>"+c+"</dd>").join("")+"</dl><small>\u7576\u524D\u914D\u88DD</small><p>"+a.join("\u3000\xB7\u3000")+"</p>"+e("resume","\u8FD4\u56DE\u6230\u9B25\u3000Tab",!0)+e("pause","\u62DB\u5F0F\u8868")+"</div>"}var iy={charge:"\u7AD9\u5230\u91D1\u8272\u6A4B\u67F1\u524D\uFF0C\u76FE\u649E\u903C\u8FD1\u6642\u5F80\u5074\u9762\u9583\u8EAB",series:"\u9023\u523A\u4E09\u6B21\uFF0C\u7E5E\u5230\u80CC\u5F8C\u518D\u9084\u64CA",quake:"\u96E2\u958B\u7D05\u5708\uFF0C\u6216\u5728\u9707\u5730\u77AC\u9593\u9583\u8EAB",guard:"\u8B77\u885B\u5373\u5C07\u62B5\u9054\uFF0C\u84C4\u529B\u7834\u52E2\u53EF\u6253\u65B7\u865F\u4EE4",counter:"\u53CD\u67B6\u671F\u9593\u5148\u505C\u5200\uFF0C\u7B49\u5979\u6536\u5200\u518D\u8FFD\u64CA",iaido:"\u5200\u9798\u767C\u4EAE\u5F8C\uFF0C\u5411\u7D05\u7DDA\u5169\u5074\u9583\u8EAB",fan:"\u96E2\u958B\u6247\u5F62\u7BC4\u570D\uFF0C\u9760\u8FD1\u6642\u53EF\u7E5E\u5230\u80CC\u5F8C",spin:"\u9000\u96E2\u4E2D\u5FC3\uFF0C\u5F80\u6247\u5F62\u7F3A\u53E3\u79FB\u52D5",twins:"\u8D70\u51FA\u4EA4\u53C9\u7D05\u7DDA\uFF0C\u7559\u610F\u6B63\u4E2D\u7684\u7B2C\u4E09\u5200",storm:"\u7AD9\u9032\u5169\u5708\u7D05\u5149\u4E4B\u9593\u7684\u7A7A\u9699"};function sy(n,e){if(n.bench||n.practice||n.charge>0)return"";if(e?.action?.warning&&iy[e.action.key])return iy[e.action.key];if(n.perfect>0&&n.prior===6)return"\u73FE\u5728\u6309 J\u3000\u30FB\u3000\u5B8C\u7F8E\u53CD\u64CA";if(n.t-n.lastMove<.89){if(n.prior===1)return"J\u3000\u589C\u6AFB\u8FFD\u64CA";if(n.prior===2)return"J\u3000\u56DE\u5929\u5F15\u96F7";if(n.prior===6)return"J\u3000\u5C45\u5408\u53CD\u65AC"}if(n.guardAt!=null&&n.t-n.guardAt<1.64)return"\u76FE\u724C\u64CB\u4E0B\u653B\u64CA\u3000\u30FB\u3000\u9577\u6309 H \u7834\u52E2\uFF0C\u6216\u7E5E\u80CC\u653B\u64CA";if(e)return e.broken>0?"\u67B6\u52E2\u5D29\u89E3\u3000\u30FB\u3000\u9023\u65AC\u547D\u4E2D\u5F8C\u6309 Q \u8FFD\u64CA":e.exposed>0?"\u6575\u5C07\u9732\u51FA\u7834\u7DBB\u3000\u30FB\u3000\u6293\u7DCA\u6642\u9593\u9084\u64CA":"";if(!n.story)return n.t<5?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u547D\u4E2D\u5F8C\u6309 Q \u63A5\u63DB\u6B66\u653B\u64CA":"";let t=n.siege;return n.t<4.6?"\u6309\u4F4F J \u9023\u65AC\u3000\u30FB\u3000\u653E\u958B\u65B9\u5411\u9375\uFF0C\u81EA\u52D5\u7784\u6E96":n.t<8.5?"K \u6311\u7A7A\u63A5 J \u589C\u6AFB\u3000\u30FB\u3000L \u7A81\u9032\u63A5 J \u56DE\u5929":n.t<13&&Qs(n)?"\u8ECD\u4EE4\u3000\u30FB\u3000"+Qs(n).description+"\u3000\uFF0B2 \u935B\u7389":t.phase==="spear"&&n.t<26?"\u69CD\u5175\u9396\u5B9A\u7D05\u7DDA\u5F8C\uFF0C\u671D\u5074\u9762\u6309\u7A7A\u767D\u9375\u9583\u8EAB":t.phase==="camp"&&n.kind===0&&t.targets.some(i=>i.hp>0)?"\u6467\u6BC0\u8ECD\u9F13\u5F8C\u56DE\u5230\u91D1\u5708\uFF0C\u6E05\u9664\u5B88\u8ECD\u4F86\u5347\u65D7":t.phase==="fork"&&!t.rescued&&!t.east&&!t.failed&&n.z>-74?"\u6309 Tab \u6307\u5B9A\u8DEF\u7DDA\u3000\u30FB\u3000\u53EF\u5148\u6551\u63F4\u518D\u53BB\u65B7\u7BAD":t.phase==="yard"&&t.wall?"\u64CA\u7834\u57CE\u9580\u5169\u5074\u7684\u9580\u9582\uFF0C\u7576\u5FC3\u80CC\u5F8C\u4F0F\u5175":""}var Re=n=>document.getElementById(n),{min:Yi,max:vs,floor:wa,ceil:VC,hypot:rm,abs:ju,sin:ry,cos:oy,PI:Sa}=Math,cT=["M6 36L12 30M11 27L16 32M13 29Q32 18 37 5Q23 18 12 31 M18 30L31 23","M10 35Q4 19 28 9L24 5L38 7L34 19L30 13Q11 20 10 35M15 37Q18 26 30 20","M4 34L36 7L29 20ZM8 24L18 13M22 30L33 20","M22 9C4 4 1 31 22 29C40 28 38 10 28 7M36 19C43 39 5 43 5 25M17 20L25 14L26 23Z","M26 4L9 24L19 23L15 38L34 15L23 17Z","M21 5L26 15L37 10L33 21L40 26L28 29L26 39L20 31L10 37L11 26L3 22L14 17ZM21 18L25 22L21 26L17 22Z","M4 22L18 10L16 20L30 10L25 23L38 15M6 33L24 25L22 33L37 25","M6 33L18 21L14 13L34 5L27 27L21 23L10 37ZM26 31L34 36M31 24L39 25M8 15L4 8"],hT=["#ff9fad","#ffdb77","#76e4fb","#e5aff9","#a5e9ff","#ffc06a","#b9f4df","#ffcc82"],tc=n=>[wa(n/60),wa(n%60)].map(e=>String(e).padStart(2,"0")).join(":");function uT(n,e,t=0){let i=Re("map").getContext("2d"),s=150;i.clearRect(0,0,330,330),i.save(),i.translate(165,165);function r(c,h,u,f,d=!0){i.beginPath(),i.arc(c,h,u,0,Math.PI*2),i[d?"fillStyle":"strokeStyle"]=f,i.lineWidth=2,d?i.fill():i.stroke()}r(0,0,s+5,"#efd597bf",!1),r(0,0,s+1,"#130e20e6"),i.beginPath(),i.arc(0,0,s-2,0,Sa*2),i.clip();let o=n.story?4.04:3.91,a=n.story?-n.x*o:0,l=n.story?-n.z*o:0;if(n.story){i.beginPath();for(let u of[1,-1])for(let f=0;f<254;f++){let d=u===1?10-f:f-243;i.lineTo(a+u*pc(d)*o,l+d*o)}i.closePath(),i.fillStyle="#413a51",i.fill(),i.strokeStyle="#b7827d",i.lineWidth=3,i.stroke(),i.fillStyle="#ba6f6288",i.fillRect(a-11.5*o,l-150*o,23*o,40*o),i.lineWidth=2,i.strokeStyle="#ffde9c36",i.setLineDash([6,6]),i.beginPath(),i.moveTo(a,l),i.lineTo(a,l-231*o),i.stroke(),i.setLineDash([]);let c=n.siege;i.beginPath();for(let u of[-1,1])i.moveTo(a,l-65*o),i.lineTo(a+u*23*o,l-87*o),i.lineTo(a,l-108*o);i.strokeStyle="#d8a88599",i.lineWidth=4,i.stroke(),i.fillStyle="#251f35";for(let u of[-62,-109,-151,-199])for(let f of[-1,1])i.fillRect(a+7.4*o*f,l+(u-1)*o,f*22*o,2*o);for(let[u,[f,d]]of _s.entries())c.wrecked[u]||r(a+f*o,l+d*o,5,"#ffcb76");for(let u of c.targets)u.hp>0&&(i.fillStyle="#ffbc5b",i.fillRect(a+u.x*o-7,l+u.z*o-7,14,14));let h=[[qe.camp,c.gate,"\u65D7"],[qe.watch,c.watch,"\u5F13"],[qe.east,c.east,"\u6771"],[c.escort,c.west,c.failed?"\u9000":c.rescued?"\u63F4":"\u897F"],[qe.first,!c.flames[0],"\u706B"],[qe.second,!c.flames[1],"\u706B"],[qe.keep,!1,"\u57CE"]];for(let[[u,f],d,p]of h)u=u*o+a,f=f*o+l,!(ju(f)>s)&&(r(u,f,15,d?"#267c6b":"#a95137"),i.textAlign="center",i.fillStyle="#fff5d7",i.font="900 20px system-ui",i.fillText(p,u,f+7))}else r(0,0,n.practice?68:130,"#383549");for(let c=0;c<12;c++){let h=c*Sa/6;i.strokeStyle="#ffe8a999",i.lineWidth=2,i.beginPath(),i.moveTo(139*ry(h),139*oy(h)),i.lineTo(147*ry(h),147*oy(h)),i.stroke()}for(let c of n.enemies){let h=a+c.x*o,u=l+c.z*o;h*h+u*u<21600&&r(h,u,c.kind>=6?10:n.story?4:2.9,c.kind>=6?"#ff83de":c.kind===2?"#ffad6a":"#ff6369")}if(e?.pos){let[c,h]=e.pos;c=c*o+a,h=h*o+l;let u=vs(1,rm(c,h)/127);i.save(),i.translate(c/u,h/u),i.rotate(Sa/4),i.strokeStyle="#ffdb74",i.lineWidth=4,i.strokeRect(-10,-10,20,20),i.restore()}i.translate(n.x*o+a,n.z*o+l),i.save(),i.rotate(-t),i.fillStyle="#b1ffdf24",i.beginPath(),i.moveTo(0,0),i.arc(0,0,90,-Sa*.72,-Sa*.28),i.closePath(),i.fill(),i.restore(),i.rotate(-n.face+Sa),i.beginPath(),i.moveTo(0,-17),i.lineTo(11,11),i.lineTo(0,6),i.lineTo(-11,11),i.closePath(),i.strokeStyle="#08222c",i.lineWidth=6,i.stroke(),i.fillStyle="#86ffe3",i.fill(),i.restore()}function ay(n,e=i=>i,t=()=>!1){let i=[0,1,2,7,3,4,5,6];Re("skills").innerHTML=i.map(T=>'<div class="slot"><b>'+si[T][0]+'</b><svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="color:'+hT[T]+'"><path d="'+cT[T]+'"/></svg><span>'+si[T][1]+"</span><i></i><em></em></div>").join("");let s=Array.from(Re("skills").children),r=Array.from({length:13},()=>{let T=document.createElement("div");return T.innerHTML="<span></span><i><em></em></i>",Re("tags").append(T),T.hidden=!0,T});function o(T,F){let U=0,B=Re("hud"),X=B.clientWidth,W=B.clientHeight,q=[];function Q(V,te,le,me,ae,Pe=""){if(U>=r.length)return;let Ke=n.onscreen(V,te,le);if(Ke.behind||Ke.x<0||Ke.x>innerWidth||Ke.y<innerHeight*.12||Ke.y>innerHeight*.85||q.some(Y=>ju(Y.x-Ke.x)<(me?95:42)&&ju(Y.y-Ke.y)<(me?34:15)))return;q.push(Ke);let Ne=r[U++];Ne.hidden=!1,Ne.style.transform="translate("+Math.round(Ke.x*X/innerWidth)+"px,"+Math.round(Ke.y*W/innerHeight)+"px) translate(-50%,-100%)",Ne.className=Pe,Ne.firstChild.textContent=me,Ne.lastChild.hidden=ae==null,ae!=null&&(Ne.lastChild.firstChild.style.transform="scaleX("+Yi(1,vs(0,ae))+")")}let $=T.siege;if($){for(let V of $.targets)V.hp>0&&rm(V.x-T.x,V.z-T.z)<29&&Q(V.x,3.43,V.z,V.label,V.hp/V.maxHp,"objective");if($.phase==="fork"&&!$.failed&&$t(T,$.escort)<27&&Q($.escort[0],3.95,$.escort[1],$.saved?"\u88DC\u7D66\u5B8C\u6210":$.rescued?"\u8DDF\u96A8\u88DC\u7D66\u5175":"\u88DC\u7D66\u5175",$.rescued?null:$.medic/100,"ally"),$.phase==="fork"&&T.z>-78&&ju(T.x)<12&&($.east||Q(13,3,-76,"\u6771\u3000\u65B7\u7BAD",null,"objective"),!$.west&&!$.failed&&Q(-13,3,-76,"\u897F\u3000\u6551\u63F4",null,"ally")),$.phase==="yard")for(let[V,[te,le]]of[qe.first,qe.second].entries())$.flames[V]&&Q(te+2.82,4.83,le,"\u70FD\u706B",$.seals[V]||null,"objective")}if(!T.bench)for(let V of T.enemies){if(V.kind>=6||V.hp<=0||rm(V.x-T.x,V.z-T.z)>14)continue;let te=T.target===V.id,le=V.action?.key==="horn";if(!le&&!te&&V.hp===V.maxHp&&V.mark<=0)continue;let me=te?Gt[V.kind][0]:le?"\u865F\u4EE4":V.broken>0?"\u7834\u52E2":V.mark>0?"\u96F7\u5370":V.fire>0?"\u706B\u7A2E":"";Q(V.x,V.y+(V.kind===5?3.85:2.77),V.z,me,V.hp/V.maxHp,te?"locked":V.mark>0?"lightning":"")}for(;U<r.length;)r[U++].hidden=!0}function a(T){let F=T.practice&&n.settings.aids;if(Re("train").hidden=!F,!F)return;let U=Re("train"),B=T.move,X=B?1-B.remain/B.duration:T.charge?Yi(1,T.charge/.81):0,W=B?nn[B.clip][3]:1,q=B?.id===7?"\u84C4\u529B\u7834\u52E2":B?B.relay?T.weapon?"\u8599\u5200\u56DE\u62C9":"\u592A\u5200\u62D4\u65AC":nn[B.clip][1]:"",Q=B?.id===1?"J \u589C\u6AFB":B?.id===2?"J \u56DE\u5929":B?.id===6?"J \u5C45\u5408":B?.id===0?"Q \u63DB\u6B66\u3000\xB7\u3000\u7A7A\u767D\u9375\u53D6\u6D88":"";Re("trainMove").textContent=B?si[B.id][0]+"\u3000"+q:T.charge?"H\u3000\u84C4\u529B":"\u7DF4\u7FD2\u4E2D\u3000\uFF0F\u3000"+lf[T.weapon],Re("trainHit").textContent=(T.lastDamage||0)+"\u3000\u50B7\u5BB3",Re("trainPhase").textContent=B?B.fired?B.id===6?"\u9583\u8EAB\u4E2D":T.lastDamage?"\u547D\u4E2D\u3000\xB7\u3000\u53EF\u53D6\u6D88":"\u6536\u62DB\u3000\xB7\u3000\u53EF\u9583\u8EAB":"\u6E96\u5099\u3000\xB7\u3000"+Math.ceil(vs(0,W-X)*B.duration*60)+" \u5E40":T.charge?X>=1?"\u84C4\u529B\u5B8C\u6210":"\u84C4\u529B\u4E2D":"\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE",Re("trainFollow").textContent=B?Q:T.charge?"\u653E\u958B H \u51FA\u62DB":"X \u91CD\u7F6E\u3000\xB7\u3000T \u96B1\u85CF",U.style.setProperty("--hit",100*W+"%"),U.style.setProperty("--progress",100*X+"%")}let l=Re("reveal"),c=Re("duelCue"),h=c.querySelector(".timer"),u=c.querySelector("span"),f=Re("film"),d=f.querySelector("span"),p=f.querySelector("strong"),g=!1,m=Re("executePrompt"),x=Re("executionFilm"),v=m.querySelector("kbd"),S=m.querySelector("small"),M=m.querySelector("b"),b=x.querySelector("strong"),_=x.querySelector("span"),y=T=>T===6?"\u65B7\u93A7\u30FB\u6AFB\u5D29":"\u8FD4\u6708\u30FB\u4E00\u9583";function w(T){if(Re("hud").classList.toggle("executing",!!T),x.hidden=!T,!T)return;m.hidden=!0;let F=T.age,U=F>=2.36,B=Q=>vs(0,Yi(1,Q));x.dataset.beat=Math.round(F*1e3),x.dataset.kind=T.kind;let X=B(Yi(F/.17,(Ii-F)/.32)),W=B(U?Yi((F-2.36)/.18,(Ii-F)/.31):Yi((F-.12)/.19,(fn-F)/.22));x.style.setProperty("--ink",W),x.style.setProperty("--matte",X);let q=U?Gt[T.kind][0]:y(T.kind);b.textContent!==q&&(b.textContent=q,_.textContent=U?"\u6575\u5C07\u64CA\u7834":"\u79D8\u528D\u8655\u6C7A")}function A(T){if(m.hidden=!T,!T)return;let{enemy:F,broken:U,ready:B,range:X}=T,W=(U?"\u7834\u52E2":"\u6B98\u8840")+"\u3000\uFF0F\u3000"+Gt[F.kind][0],q=B?e("E"):"\u203A",Q=B?"\u8655\u6C7A\u3000"+y(F.kind):"\u9760\u8FD1\u6575\u5C07\u3000"+Math.ceil(X)+" m";v.textContent!==q&&(v.textContent=q),S.textContent!==W&&(S.textContent=W),M.textContent!==Q&&(M.textContent=Q),m.disabled=!B}let I=0;function C(T){let F=n.settings.shot;if(F){I!==F.serial&&(f.hidden=!1,f.dataset.kind=F.kind,I=F.serial,d.textContent=F.kind==="victory"?"\u6575\u5C07\u64CA\u7834":F.kind==="bloom"?"\u5967\u7FA9":"\u6975\u610F",p.textContent=F.kind==="victory"?Gt[F.victim][0]:F.kind==="bloom"?"\u5343\u672C\u6AFB":"\u8FD4\u6AFB\u5C45\u5408",Re("hud").classList.add("onFilm"));let me=Math.min(1,(F.age+.022)/.135),ae=F.mix;f.style.setProperty("--matte",String(ae*me)),f.style.setProperty("--ink",String(Math.min(1,ae*1.46)*me)),Re("hud").classList.toggle("quiet",ae>.27)}else I&&(I=0,f.hidden=!0,Re("hud").classList.remove("onFilm","quiet"));let B=!!n.settings.portrait&&!T.modal,X=!B&&!F?Ua(T,!0):null;if(A(X),l.hidden===B&&(l.hidden=!B,Re("hud").classList.toggle("portraitMode",B)),B){Re("rehearsals").hidden=!(T.practice&&T.trial===0),Re("moonCut").hidden=Re("lastCut").hidden=Re("ultimate").hidden=!g,g&&(Re("ultimate").querySelector("kbd").textContent=e("O"),Re("ultimate").disabled=T.cooldowns[5]>.03);let me=g&&T.practice&&T.trial===0?e("1 \uFF0F 2 \u9078\u64C7\u6575\u5C07\u3000\u3000E \u8FD1\u8EAB\u8655\u6C7A\u3000\u3000Esc \u9078\u55AE"):t()?"\u5DE6\u6416\u687F\u79FB\u52D5\u3000\u3000X \u51FA\u5200\u3000\u3000\u53F3\u6416\u687F\u74B0\u8996":e("WASD \u79FB\u52D5\u3000\u3000J \u8A66\u5200\u3000\u3000\u62D6\u66F3\u74B0\u8996\u3000\u3000G \u56DE\u5230\u8D8A\u80A9");Re("revealHint").textContent!==me&&(Re("revealHint").textContent=me)}let q=n.settings.shoulder&&!F&&!T.bench&&!B&&!T.modal&&n.settings.aids?Pu(T,n.settings.aimYaw):null;if(X&&q?.enemy===X.enemy&&q.state==="open"){c.hidden=!0;return}if(!q){c.hidden=!0;return}let{enemy:Q,state:$,progress:V}=q,te=n.onscreen(Q.x,(Q.y||0)+(Q.kind===6?2.19:Q.kind===7?2.02:Q.kind===5?1.87:1.56),Q.z);if(c.hidden=te.behind||te.x<20||te.x>innerWidth-20||te.y<26||te.y>innerHeight*.86,c.hidden)return;c.style.left=(100*te.x/innerWidth).toFixed(2)+"%",c.style.top=(100*te.y/innerHeight).toFixed(2)+"%",c.dataset.state!==$&&(c.dataset.state=$),h.style.strokeDasharray=(V*100).toFixed(2)+" 100";let le=$==="evade"?e("\u7A7A\u767D\u9375 \u9583\u8EAB"):$==="threat"?Q.action.name:$==="counter"?"\u53CD\u67B6\u3000\u6536\u5200":$==="open"?e("J \u8FFD\u64CA"):"";u.textContent!==le&&(u.textContent=le)}function R(T,F,U,B,X){let W=n0(T)??Zu(T,Hs(T)),q=T.boss;Re("mission").hidden=!W,W&&(Re("task").textContent=W.title,Re("side").textContent=W.sub,Re("order").textContent=n.settings.aids?W.tip||Rr(T):"",Re("capture").hidden=W.progress==null,Re("capture").firstElementChild.style.width=100*(W.progress||0)+"%"),Re("advice").textContent=n.settings.aids?sy(T,q):"",Re("timer").hidden=!!q,Re("time").textContent=tc(T.bench?vs(0,23-B):T.t),Re("wave").textContent=T.course?"\u9023\u651C\u4FEE\u7DF4":W?dc[T.siege.region]:T.practice?"\u5BE6\u6230\u6F14\u7DF4":T.bench?B<3?"\u6E2C\u8A66\u6696\u6A5F":"\u5168\u666F\u81EA\u52D5\u6E2C\u8A66":"\u7B2C "+(1+wa(T.t/30))+" \u9663",Re("hp").textContent=T.hp+" / "+T.cap,Re("weapon").textContent=lf[T.weapon],Re("life").style.width=vs(0,T.hp/T.cap*100)+"%",Re("lv").textContent=T.practice?"\u7D2F\u7A4D\u50B7\u5BB3\u3000"+T.damage:T.bench?"\u56FA\u5B9A\u914D\u88DD":"LV. "+T.level,Re("next").textContent=T.bench?"\u81EA\u52D5\u51FA\u62DB":T.practice?"\u547D\u4E2D "+T.strikes:T.rankAt?"\u5F37\u5316\u6E96\u5099\u4E2D":"\u7D93\u9A57 "+T.xp+" / "+T.threshold,Re("exp").style.width=(T.practice||T.bench?0:Yi(100,T.xp/T.threshold*100))+"%",Re("stats").innerHTML="\u5728\u5834 "+T.enemies.length+" \u4EBA\u3000\uFF0F\u3000"+wa(1e3/U+.5)+" FPS"+(T.bench?"<br>\u8996\u91CE\u5167 "+F+" \u4EBA\u3000\xB7\u3000"+U.toFixed(1)+" ms":""),Re("kills").innerHTML="<b>"+T.kills+"</b>\u64CA\u7834",Re("combo").innerHTML=T.combo>1?"<b>"+T.combo+"</b>\u9023\u64CA":"",Re("banner").textContent=T.message,Re("banner").style.opacity=Yi(1,vs(0,T.notice*3)),Re("hurt").style.opacity=T.hurt*n.settings.flash,Re("shortcut").textContent=T.bench?"":T.practice?"X \u91CD\u7F6E\u3000 T \u63D0\u793A\u3000 Esc \u66AB\u505C":T.story?"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 Tab \u6230\u8853\u5716":"Q \u63DB\u6B66\u3000 F \u9396\u5B9A\u3000 M \u8072\u97F3",Re("buffs").innerHTML=T.up.map((te,le)=>te?"<div>"+Ms(le)+(le<4&&T.evolved(le)?Jt[le][3]:Jt[le][1])+"<b>"+te+"</b></div>":"").join("")+T.relics.map(te=>"<small>"+Ms(te,!0)+ri[te][0]+"</small>").join(""),Re("charge").textContent=T.charge>0?T.charge>=.81?"\u7834\u52E2\u3000\u30FB\u3000\u653E\u958B H":"\u84C4\u529B\u3000"+wa(100*T.charge/.81)+"%":"",Re("bossHud").hidden=!q,q&&(Re("bossName").innerHTML=Gt[q.kind][0]+"<small>"+Math.ceil(q.hp/q.maxHp*100)+"%</small>",Re("bossHealth").style.width=100*q.hp/q.maxHp+"%",Re("stance").style.width=vs(0,100*q.poise/q.maxPoise)+"%",Re("bossAction").textContent=q.broken>0?"\u7834\u52E2\u3000"+q.broken.toFixed(1)+" \u79D2":q.action?.warning?"\u2726\u3000"+q.action.name+"\u3000\u2726":q.exposed>0?"\u7834\u7DBB\u3000\u30FB\u3000\u8FFD\u64CA":q.rage?"\u5F26\u6708\u4E8C\u5F0F":"");for(let te=0;te<s.length;te++){let le=i[te],me=s[te],ae=T.cooldowns[le],Pe=me.lastChild,Ke=e(si[le][0]);me.firstElementChild.textContent!==Ke&&(me.firstElementChild.textContent=Ke),Pe.hidden=ae<=.1||le===0,Pe.textContent=ae.toFixed(1),Pe.previousSibling.style.height=Yi(100,100*ae/si[le][2])+"%",me.classList.toggle("ready",le===5&&ae<=.1||le===0&&T.perfect>0),le===0&&(me.querySelector("span").textContent=T.perfect?"\u5C45\u5408":T.weapon?"\u6A6B\u6383":"\u9023\u65AC")}let Q=n.settings.shoulder&&n.settings.aids&&!T.bench?Fx(T,n.settings.facing):null,$=Re("rear");$.hidden=!Q,Q&&($.dataset.bearing=Q.side,$.classList.toggle("urgent",Q.imminent),$.textContent=Q.side<0?"\u25C0\u3000\u5DE6\u5074\u4F86\u8972":Q.side>0?"\u53F3\u5074\u4F86\u8972\u3000\u25B6":"\u25BC\u3000\u80CC\u5F8C\u4F86\u8972\u3000\u25BC"),uT(T,W,n.settings.facing),a(T);let V=n.settings.shoulder&&!t()?"\u3000B \u63DB\u80A9\u3000G \u56DE\u7738":"";Re("corner").textContent=T.bench?"":e((n.settings.lensName||"\u6230\u8853")+"\u3000C \u8B8A\u66F4"+V+"\u3000V \u5168\u666F\u3000Esc \u66AB\u505C");for(let te of["banner","charge","advice","shortcut",...W?["task","side","order"]:[],...T.practice&&n.settings.aids?["trainMove","trainFollow"]:[]]){let le=Re(te),me=le.textContent,ae=e(me);me!==ae&&(le.textContent=ae)}t()&&T.practice&&(Re("shortcut").textContent="Start \u66AB\u505C\u3000\u30FB\u3000B \u8FD4\u56DE"),Re("tags").hidden=!n.settings.aids,n.settings.aids&&o(T,B),Re("lastWound").textContent=T.wound&&T.t<T.wound.until?T.wound.name+"\u3000\u2212"+T.wound.amount:""}function L(T){let F=Zu(T,Hs(T)),U=Re("waypoint");if(U.hidden=!n.settings.aids||!F?.pos||!!T.boss||$t(T,F.pos)<5.5||T.notice>.22&&$t(T,F.pos)<14,U.hidden)return;let[B,X]=F.pos,W=wa($t(T,F.pos)),q=n.onscreen(B,2.7,X),Q=Re("hud").clientWidth,$=Re("hud").clientHeight,V=q.behind?Q*.5:q.x*Q/innerWidth,te=q.behind?$*.78:q.y*$/innerHeight,le=V<40?"\u25C0":V>Q-40?"\u25B6":te>$*.74?"\u25BC":te<$*.15?"\u25B2":"\u25C6";U.style.left=Yi(Q-68,vs(18,V-24))+"px",U.style.top=Yi($*.746,vs($*.122,te-28))+"px",U.innerHTML=W+" m<i>"+le+"</i>"}function N(T){if(T.type==="damage"||T.type==="impact"&&T.boss&&T.manual){let F=n.onscreen(T.x,T.type==="impact"?3.51:2.83,T.z);if(F.behind||Re("floats").childElementCount>10)return;let U=document.createElement("div");U.className="damage",U.style.color="#"+T.color.toString(16).padStart(6,"0"),U.textContent=T.amount+(T.n?" \xD7 "+T.n:""),U.style.left=F.x/innerWidth*100+2.7+"%",U.style.top=F.y/innerHeight*100+"%",Re("floats").append(U),U.addEventListener("animationend",()=>U.remove())}if(T.type==="order"&&n.settings.aids&&Re("order").animate([{color:"#fff",transform:"translateX(0)"},{color:"#fff0b5",transform:"translateX(6px)",offset:.3},{color:"#8fffd2",transform:"translateX(0)"}],{duration:1600}),T.type==="cutin"&&n.settings.flash){for(let F of Re("cutin").getAnimations())F.cancel();Re("cutin").animate([{opacity:0,transform:"translateX(25%)"},{opacity:1,transform:"translateX(0)",offset:.21},{opacity:1,offset:.62},{opacity:0,transform:"translateX(-12%)"}],{duration:540})}}return{combat:R,marker:L,event:N,frame:C,execution:w}}var nt=n=>document.getElementById(n),om=[["Stand","\u5F85\u6A5F"],["March","\u884C\u8ECD"],["Stagger","\u53D7\u64CA"],["Airborne","\u64CA\u98DB"],["Broken","\u7834\u52E2"],["Fall","\u5012\u5730"],["Cut","\u76F4\u5288"],["Backhand","\u6383\u64CA"],["Thrust","\u7A81\u523A"],["Loose","\u9EDE\u5C04"],["Volley","\u9F4A\u5C04"],["Guard","\u683C\u64CB"],["Bash","\u76FE\u64CA"],["Twin","\u80CC\u523A"],["Raise","\u865F\u4EE4"],["Charge","\u9435\u5C71\u9760"],["Quake","\u5730\u88C2\u9707"]],ly=[[6,7],[8,7],[9,10],[11,12,8],[13,6],[14,6],[15,16,8,11,14]],cy=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function hy(n,e,t,i){let s={index:0,subject:-1,angle:-.29,playing:!0,series:!1,weapon:0,u:0,time:0,t:0,radius:4.92,speed:.45,expression:-1},r=nn,o="",a=0,l={Draw:"draw",Wheel:"dash",Bloom:"blast",Thunder:"storm",Pierce:"dash",Dash:"step",Iaido:"unsheathe",Quake:"crush",Charge:"charge",Bash:"shield",Loose:"loose",Volley:"loose",Thrust:"spear",Raise:"order",Guard:"shield"},c=nt("modal");c.className="dojo",c.hidden=!1,c.innerHTML=`<section>
 <div id="stage">
 <div class="stageTitle"><small id="owner"></small><h2 id="tech"></h2><span id="count"></span></div>
 <div class="look">
 <button id="back">\u8FD4\u56DE\u6A19\u984C\u3000Esc</button><br>
 <select id="subject" aria-label="\u9078\u64C7\u89D2\u8272">${cy([[-1,"\u7DCB\u6AFB"],...Gt.map(([b],_)=>[_,b])])}</select><br>
 <select id="expression" aria-label="\u8868\u60C5">${cy([[-1,"\u81EA\u52D5\u8868\u60C5"],[1,"\u51DD\u8996"],[2,"\u6230\u543C"],[3,"\u5FAE\u7B11"],[4,"\u53D7\u50B7"]])}</select><br>
 <button id="pole">\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200</button><br>
 <button id="toSitting" data-action="atelier">\u7ACB\u7E6A\u5C0D\u7167</button><br><button id="training">\u5BE6\u6230\u7DF4\u7FD2</button><div class="exhibit"><button id="portrait">\u4EBA\u50CF</button><button id="fullShot">\u5168\u8EAB</button><br><button id="photo">\u64F7\u53D6\u756B\u9762\u3000P</button><br><button id="clean">\u96B1\u85CF\u4ECB\u9762\u3000Z</button></div><p id="bio"></p></div>
 <div class="rail"></div>
 <div class="deck"><div><button id="prev" aria-label="\u4E0A\u4E00\u62DB">\u2039</button><button id="playback">\u66AB\u505C</button><button id="next" aria-label="\u4E0B\u4E00\u62DB">\u203A</button><button id="series">\u4E94\u9023\u65AC</button><button id="slow">0.45 \xD7</button><span id="progress"></span></div>
 <div class="scrub"><i id="contact"></i><input aria-label="\u52D5\u756B\u9032\u5EA6" type="range" min="0" max="1000" id="frame"></div>
 <small>\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000\u7A7A\u767D\u9375\u66AB\u505C\u3000\xB7\u3000\u91D1\u7DDA\u70BA\u547D\u4E2D\u6642\u9EDE</small></div></div></section>`,nt("back").onclick=e,nt("training").onclick=t;let h=document.querySelector(".rail");function u(b){s.series=!1,s.index=(b+r.length)%r.length,s.time=0,o="",a=0,n.clearTrail(),s.radius=s.index<2?4.99:s.subject===6?8:s.index===10||s.index===7||s.index===13||s.index===11?7.45:6.64,nt("series").classList.remove("primary"),h.children[s.index].scrollIntoView({block:"nearest"})}function f(){s.subject=+nt("subject").value,s.weapon=0,nt("pole").textContent="\u592A\u5200\u3000\uFF0F\u3000\u8599\u5200";let b=s.subject,_=b===-1||b===7;r=_?nn:[...om.slice(0,2),...ly[b].map(y=>om[y]),...om.slice(2,6)].map(([y,w],A)=>[y,w,A===0?1.4:1,A>=2&&A<ly[b].length+2?.5:0]),nt("series").hidden=!_,nt("pole").hidden=b!==-1,nt("toSitting").hidden=b!==-1,nt("expression").hidden=!_,nt("owner").textContent=(b===-1?"\u7DCB\u6AFB":Gt[b][0])+"\u3000\uFF0F\u3000\u6F14\u6B66\u5834",nt("bio").textContent=_&&b<0?"":Gt[b][5],h.innerHTML=r.map((y,w)=>'<button data-id="'+w+'">'+y[1]+"</button>").join(""),Array.from(h.children).forEach((y,w)=>y.onclick=()=>u(w)),u(0),b===6&&(s.radius=6.73)}nt("subject").onchange=f,nt("pole").onclick=()=>{s.weapon=1-s.weapon,i.play("sheathe",.62,s.weapon?.84:1.13),s.radius=s.weapon?7.24:5.7,n.clearTrail(),nt("pole").textContent=s.weapon?"\u8599\u5200\u3000\xB7\u3000\u5207\u63DB":"\u592A\u5200\u3000\xB7\u3000\u5207\u63DB"},nt("expression").onchange=()=>{s.expression=+nt("expression").value},nt("playback").onclick=()=>{s.playing=!s.playing,nt("playback").textContent=s.playing?"\u66AB\u505C":"\u64AD\u653E"},nt("prev").onclick=()=>u(s.index-1),nt("next").onclick=()=>u(s.index+1),nt("series").onclick=()=>{if(s.series){u(s.index);return}u(2),s.series=!0,s.radius=7.74,nt("series").classList.add("primary"),s.playing||nt("playback").click()},nt("slow").onclick=()=>{s.speed=s.speed===.45?1:s.speed===1?.25:.45,nt("slow").textContent=s.speed+" \xD7"},nt("frame").oninput=b=>{s.playing&&nt("playback").click(),s.time=b.target.value/1e3,n.clearTrail()};let d=nt("stage"),p=!1,g=null;function m(){d.classList.remove("clean")}nt("clean").onclick=()=>{d.classList.toggle("clean"),document.activeElement?.blur()},d.ondblclick=b=>{b.target===d&&m()},nt("portrait").onclick=()=>{u(0),s.radius=s.subject===6?2.92:s.subject===7||s.subject>=0&&s.subject<=5?1.78:1.54,s.angle=-.24,n.clearTrail()},nt("fullShot").onclick=()=>{s.radius=s.subject===6?8.76:s.subject===1||s.subject===3?6.4:s.weapon?7.85:5.5,s.angle=-.29,n.clearTrail()},nt("photo").onclick=()=>{p=!0};function x(){p=!1;let b=["Hizakura","Swordsman","Yari","Archer","Bulwark","Shinobi","Herald","Gengaku","Ayano"][s.subject+1],_=n.canvas.toDataURL("image/png"),y="Kasumi-"+b+"-"+String(s.index+1).padStart(2,"0")+".png",w=document.createElement("div");w.className="photoPanel",w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true");let A=s.subject===-1?"\u7DCB\u6AFB":Gt[s.subject][0];w.innerHTML='<div><img id="shotPreview" alt="\u6F14\u6B66\u5834\u64F7\u53D6\u756B\u9762"><footer><span>'+A+"\u3000\uFF0F\u3000"+r[s.index][1]+"</span><small>"+n.canvas.width+" \xD7 "+n.canvas.height+'</small><a id="saveShot">\u5132\u5B58 PNG</a><button id="closeShot">\u8FD4\u56DE\u3000Esc</button></footer></div>',d.parentElement.appendChild(w),g=w,d.inert=!0,nt("saveShot").href=nt("shotPreview").src=_,nt("saveShot").download=y,nt("closeShot").onclick=v,nt("closeShot").focus(),i.play("seal",.71,1.33)}function v(){g?.remove(),g=null,d.inert=!1}let S=null;d.onpointerdown=b=>{b.target===d&&(S=b.clientX,d.setPointerCapture(b.pointerId))},d.onpointermove=b=>{S!==null&&(s.angle+=(b.clientX-S)*.012,S=b.clientX)},d.onlostpointercapture=()=>{S=null},d.onwheel=b=>{b.target.closest(".rail")||(b.preventDefault(),s.radius=Math.min(11,Math.max(1.18,s.radius+b.deltaY*.006)))},f();function M(b){if(g)return;let _=s.series?1.89:r[s.index][2];s.playing&&(s.time=(s.time+b*s.speed/_)%1,s.t+=b*s.speed);let y=0,w=s.index;if(s.series)for(w=2;w<6&&s.time*_>=y+r[w][2];)y+=r[w][2],w++;w!==s.index&&(n.clearTrail(),s.index=w);let[A,I,C,R]=r[w];s.u=Math.min(1,(s.time*_-y)/C),s.clip=A;let L=s.subject+"-"+A,N=o===L&&s.u>=a?a:0,T=Math.max(.04,R-.102*s.speed/C);if(s.playing&&(A==="Loose"||A==="Volley")&&N<.019&&s.u>=.019&&i.play("drawBow",.47,.92),s.playing&&R&&N<T&&s.u>=T){let F=(s.weapon?.83:1.06)*(.77+.23*s.speed);i.play(l[A]||(s.weapon?"heavyAir":"cutAir"),.59,F)}o=L,a=s.u,nt("tech").textContent=I,nt("count").textContent=s.series?"\u9023\u65AC\u3000"+(w-1)+" / 5":String(w+1).padStart(2,"0")+" \uFF0F "+r.length,nt("contact").hidden=!R,nt("contact").style.left=100*(y+C*R)/_+"%",Array.from(h.children).forEach((F,U)=>F.classList.toggle("primary",w===U)),nt("frame").value=Math.round(s.time*1e3),nt("progress").textContent=(s.time*_).toFixed(2)+" / "+_.toFixed(2)+" s",n.exhibition(s,s.t),p&&x()}return{frame:M,key(b){if(g){(b==="Escape"||b==="KeyP")&&v();return}b==="Escape"&&(d.classList.contains("clean")?m():e()),b==="KeyZ"&&nt("clean").click(),b==="KeyP"&&(p=!0),b==="Space"&&nt("playback").click(),b==="ArrowRight"&&u(s.index+1),b==="ArrowLeft"&&u(s.index-1)}}}var Ai=n=>document.getElementById(n),wn=Ai("modal"),xn=new Mc({getItem:n=>localStorage.getItem(n),setItem:(n,e)=>localStorage.setItem(n,e)}),We=xn.data,Ct=We.settings,gn=ty(Ct),Js=Vm(()=>navigator.getGamepads?.()),Zi="",gy=Fa(We.keys),xy=Fa(We.keys,!0),dm=n=>(Js.active?xy:gy)(n),cm=!1,am=new WeakMap;function pm(){if(cm=Js.active,Ce==="atelier"&&_r?.hints?.(cm),["keys","padGuide","settings","dojo","atelier","home","backup"].includes(Ce))return;let n=document.createTreeWalker(wn,NodeFilter.SHOW_TEXT);for(let e=n.nextNode();e;e=n.nextNode()){am.has(e)||am.set(e,e.nodeValue);let t=am.get(e),i=dm(t);Js.active&&(i=i.replace("\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247","\u5341\u5B57\u9375\u9078\u64C7\u3000\u30FB\u3000A \u78BA\u8A8D").replace("1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316","\u5341\u5B57\u9375\u8207 A \u9078\u64C7\u5F37\u5316").replace("RT \u5341\u5B57\u4E0A \u5341\u5B57\u53F3 \u65BD\u6280","RT \u8207\u5341\u5B57\u9375\u65BD\u6280").replace("\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E","\u53F3\u6416\u687F\u8F49\u5411\u8207\u8ABF\u6574\u93E1\u982D").replace("\u3000\xB7\u3000B \u63DB\u80A9","").replace("G \u56DE\u7738\u3000\xB7\u3000\u505C\u6B65\u62D6\u66F3\u74B0\u8996","\u505C\u6B65\u7528\u53F3\u6416\u687F\u74B0\u8996").replace("\u21B5","A")),e.nodeValue!==i&&(e.nodeValue=i)}}function Aa(n=""){Kt("keys",Gm(We.keys,Zi,n))}function mm(){gy=Fa(We.keys),xy=Fa(We.keys,!0),xn.save()}function yy(){Js.active&&(Js.setActive(!1),pm())}var hm='<svg class="mon"><use href="#mon"/></svg>',Ye=(n,e,t=!1,i=!1)=>'<button data-action="'+n+'" class="'+(t?"primary":"")+'" '+(i?"disabled":"")+">"+e+"</button>",nc=(n,e,t,i=!1)=>Ye(n,"<span>"+e+"</span><small>"+t+"</small>",i),gm=n=>'<div class="kicker">'+hm+" "+n+"</div>",uy=(n,e,t)=>e.map((i,s)=>'<button data-action="'+n+s+'" class="'+(s===t?"active":"")+'">'+i+"</button>").join(""),Bn=new Set,re,Ti,Nt,Ce="loading",_r,Ea=0,um=0,ic=0,sc=16.667,Qu=0,sf=[],rc=0,ac=300,fy="",Ju,vy=0,ef="home",tf=1,ue=ip(),Yn=Fm(),uo=!1,js=!1,oc=!1,rf=Kx(cp);function fT(){return Ct.overShoulder?"shoulder":Ct.nearCamera?"close":"tactical"}function dT(){let n=ue.wide?"shoulder":ue.shoulder?"tactical":ue.close?"shoulder":"close";ue.wide=!1,ue.portrait=!1,ue.reveal=0,ue.cutBack=!1,Ct.overShoulder=ue.shoulder=n==="shoulder",Ct.nearCamera=ue.close=n==="close",ue.target=ue.zoom=1,ue.pitch=0,xn.save(),re.note(ue.shoulder?"\u8D8A\u80A9\u8996\u89D2":ue.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.92)}var Zs=null,pT=si.map(([n])=>n==="Space"?n:"Key"+n);function _y(n){return n.siege?.region===3?n.boss?"bridgeDuel":"bridge":n.boss?"duel":"battle"}function nf(n){fy!==n&&(gn.scene(n),fy=n)}function Kt(n,e="",t=""){let i=Ce;Ce=n,!["upgrade","spoils"].includes(n)&&!(n==="play"&&["upgrade","spoils"].includes(i))&&Bn.clear(),Ai("hud").hidden=!["play","pause","upgrade","spoils","loss","duel"].includes(Ce),wn.hidden=n==="play",wn.className=n+" "+t,wn.innerHTML=e?"<section>"+e+"</section>":"",wn.scrollTop=0,pm(),re&&(re.buffer=null,re.charge=0),n==="play"||n==="duel"?nf(re.bench?"test":re.practice?"dojo":_y(re)):["pause","settings","upgrade","spoils","chart"].includes(n)?nf("pause"):nf(n==="atelier"?"dojo":n)}function Ra(){Nt.reset(),re=null,_r=null;let n=We.checkpoint;Kt("home",`<div class="title">
 <div class="kicker">${hm} SAKURA</div>
 <h1>\u6AFB\u5203<span>\u591C\u8972</span></h1><div class="subtitle">\u5343\u8ECD\u591C\u884C</div></div>
 <nav class="mainMenu">
 ${n?nc("continue","\u7E7C\u7E8C\u6230\u5F79",We.checkpoint.checkpointName,!0):""}
 ${nc("campaign","\u971E\u57CE\u591C\u8972","\u6230\u5F79\u3000"+(n?"":"\u21B5"),!n)}
 ${nc("skirmish","\u6AFB\u9053\u596A\u65D7","\u77ED\u95DC")}
 ${nc("start","\u7121\u76E1\u4E4B\u9663","\u4E09\u767E\u4EBA")}
 ${nc("dojo","\u6F14\u6B66\u5834","\u62DB\u5F0F\u9451\u8CDE")}
 </nav><nav class="utility">${Ye("codex","\u5BF6\u7269\u5716\u9451")}${Ye("practice","\u5BE6\u6230\u7DF4\u7FD2")}${Ye("settings","\u8A2D\u5B9A")}${Ye("test","300 \u4EBA\u6548\u80FD\u6E2C\u8A66")}</nav>
 <button class="homePortrait" data-action="atelier">${hm}\u7ACB\u7E6A\u5C0D\u7167 <i>\u203A</i></button>
 <div class="footer"><span>${xn.available?"\u6700\u9AD8\u64CA\u7834\u3000"+We.best+"\u3000\u3000\u6230\u5F79\u901A\u95DC\u3000"+We.wins:"\u700F\u89BD\u5668\u672A\u958B\u653E\u672C\u6A5F\u5132\u5B58\uFF0C\u672C\u6B21\u9032\u5EA6\u50C5\u4FDD\u7559\u5230\u95DC\u9589\u3002"}</span><b>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u8D8A\u80A9\u8996\u89D2</b></div>`)}function $u(n){tf=n;let e=n===0;Kt("brief",`<div class="copy">
 ${gm(e?"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u524D\u54E8\u6230":"\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0")}
 <h2>${Tr[n]}</h2>
 <div class="meta">${e?"\u7A81\u7834\u69CD\u9663\u3000\u25C6\u3000\u596A\u65D7\u3000\u25C6\u3000\u5B88\u4F4F\u53CD\u653B":"\u653B\u71DF\u3000\u25C6\u3000\u5206\u8DEF\u3000\u25C6\u3000\u8D64\u6A4B\u3000\u25C6\u3000\u5929\u5B88\u6C7A\u6230"}</div>
 <p>${e?"\u7A81\u7834\u5169\u6392\u69CD\u5175\uFF0C\u9032\u5165\u91D1\u8272\u6230\u5708\u5347\u8D77\u8ECD\u65D7\u3002<br>\u5148\u53D6\u6771\u5074\u9AD8\u53F0\uFF0C\u5B88\u65D7\u6642\u5C31\u80FD\u907F\u958B\u7BAD\u96E8\u3002":"\u7A7F\u904E\u6AFB\u9053\uFF0C\u5C07\u8ECD\u65D7\u63D2\u4E0A\u6575\u71DF\u3002<br>\u6771\u8DEF\u53EF\u622A\u65B7\u7BAD\u96E8\uFF0C\u897F\u8DEF\u80FD\u6551\u51FA\u88DC\u7D66\u5175\u3002\u653B\u4E0B\u8D64\u6A4B\uFF0C\u76F4\u53D6\u5929\u5B88\u3002"}</p>
 <fieldset><legend>\u96E3\u5EA6</legend>${uy("difficulty",Pa,We.difficulty)}</fieldset>
 <fieldset><legend>\u51FA\u9663\u5200\u8B5C</legend>${uy("manual",cf.map((t,i)=>i===2&&!We.wins?"\u6727\u6708\u3000\u672A\u89E3\u9396":t[0]),We.manual)}</fieldset>
 <div class="guide">${cf[We.manual][1]} ${We.forge?"\u9AD4\u529B +"+We.forge*5+"\u3002":""}</div>
 <p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u9023\u65AC\u3000\xB7\u3000\u7A7A\u767D\u9375\u9583\u8EAB<br>K \u6311\u7A7A\u3000\xB7\u3000L \u7A81\u9032\u3000\xB7\u3000U I O \u65BD\u6280\u3000\xB7\u3000Tab \u6230\u8853\u5716\u3000\xB7\u3000Esc \u62DB\u5F0F\u8868</p>
 ${!e&&We.checkpoint?"<small>\u62B5\u9054\u65B0\u64DA\u9EDE\u5F8C\uFF0C\u5C07\u66F4\u65B0\u4E0A\u6B21\u6230\u5F79\u7684\u9032\u5EA6\u3002</small>":""}
 <div class="commands">${Ye("march","\u51FA\u9663\u3000\u21B5",!0)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>
 </div><div class="storynote">${e?"\u57CE\u5916\u6AFB\u9053":"\u6708\u4E0B\u971E\u57CE"}<small>\u7DCB\u6AFB\u3000\u30FB\u3000\u592A\u5200\u8207\u8599\u5200</small></div>`)}function dy(){Kt("codex",`<div>${gm("\u7DCB\u6AFB\u3000\uFF0F\u3000\u5BF6\u7269\u5716\u9451")}<h2>\u6230\u5229\u54C1</h2>
 <div class="meta">\u5DF2\u6536\u85CF\u3000${We.found.length} \uFF0F 6\u3000\u3000\u3000\u935B\u7389\u3000${We.ore}\u3000\u3000\u3000\u935B\u934A\u3000${We.forge} \uFF0F 6</div></div>
 <div class="panelGrid">${ri.map(([n,e,t],i)=>"<div>"+Ms(i,!0)+"<h3>"+n+"</h3><strong>"+e+"\u3000\uFF0F\u3000"+(We.found.includes(i)?"\u5DF2\u6536\u85CF":"\u5C1A\u672A\u53D6\u5F97")+"</strong><p>"+t+"</p></div>").join("")}</div>
 <small>\u5BF6\u7269\u6548\u679C\u9650\u7576\u5C40\u3002\u6BCF 3 \u935B\u7389\u53EF\u63D0\u5347\u4E0B\u6B21\u6230\u5F79\u521D\u59CB\u9AD4\u529B 5 \u9EDE\u3002\u596A\u65D7\u53EF\u5F97 1 \u7389\uFF0C\u6230\u5F79\u53EF\u5F97 3 \u7389\u53CA\u5BF6\u7269\u52A0\u6210\u3002</small>
 <p>${["\u4E5D\u5206\u9418\u5167\u7834\u57CE","\u4E09\u6B21\u5B8C\u7F8E\u9583\u907F","\u7184\u6EC5\u5169\u5EA7\u70FD\u706B"].map((n,e)=>(We.medals.includes(e)?"\u2726 ":"\u25C7 ")+n).join("\u3000\u3000 ")}</p>
 <div>${Ye("forge","\u935B\u934A\u9AD4\u529B\u3000\u22123 \u7389",!0,We.ore<3||We.forge>=6)}${Ye("home","\u8FD4\u56DE\u6A19\u984C")}</div>`)}function by(){Kt("practice",'<small>\u7DCB\u6AFB\u3000\uFF0F\u3000\u6F14\u6B66\u5834</small><h2>\u5BE6\u6230\u7DF4\u7FD2</h2><p>\u9AD4\u529B\u6700\u4F4E\u4FDD\u7559 1 \u9EDE\u3002\u9078\u64C7\u5C0D\u624B\uFF0C\u96A8\u6642\u6309 Esc \u91CD\u65B0\u6311\u6230\u3002</p><div class="trials">'+[5,0,1,2,3,4].map(n=>Ye("trial"+n,"<span>"+Ar[n][0]+(n===5&&We.course?We.course===2?"\u3000\u2726 \u6975\u610F":"\u3000\u2713 \u5B8C\u6210":"")+"</span><small>"+Ar[n][1]+"</small>",n===5)).join("")+Ye("finish3","<span>\u8655\u6C7A\u30FB\u7384\u5CB3</span><small>1\u3000\uFF0F\u3000\u7834\u52E2\u6642\u6309 E \u65B7\u93A7</small>")+Ye("finish4","<span>\u8655\u6C7A\u30FB\u7DBE\u4E43</span><small>2\u3000\uFF0F\u3000\u6B98\u8840\u6642\u6309 E \u8FD4\u6708</small>")+"</div><br>"+Ye("dojo","\u62DB\u5F0F\u9451\u8CDE")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function My(){re=null,Nt.reset(),Kt("atelier"),_r=Y1(Nt,wn,gn,Ra,Sy),_r.hints(Js.active)}function Sy(){re=null,Nt.reset(),Kt("dojo"),_r=hy(Nt,Ra,by,gn)}var ji=null,co=null;function lc(n=""){Kt("backup","<small>\u8A2D\u5B9A\u3000\uFF0F\u3000\u9032\u5EA6</small><h2>\u672C\u6A5F\u5B58\u6A94</h2>"+xf(We)+"<p>\u9019\u4EFD\u5099\u4EFD\u5305\u542B\u6230\u5F79\u64DA\u9EDE\u3001\u6536\u85CF\u3001\u935B\u934A\u8207\u64CD\u4F5C\u8A2D\u5B9A\u3002<br>\u79FB\u52D5\u904A\u6232\u6A94\u3001\u6E05\u9664\u700F\u89BD\u5668\u8CC7\u6599\u6216\u66F4\u63DB\u96FB\u8166\u524D\uFF0C\u8ACB\u5148\u532F\u51FA\u3002</p>"+(n?'<p class="controlHint">'+n+"</p>":"")+(ji?'<div class="pending"><small>\u6E96\u5099\u532F\u5165</small>'+xf(ji)+"<p>\u5957\u7528\u6642\u6703\u53D6\u4EE3\u9019\u500B\u700F\u89BD\u5668\u88E1\u7684\u904A\u6232\u9032\u5EA6\u8207\u8A2D\u5B9A\u3002</p>"+Ye("cancelRestore","\u53D6\u6D88",!0)+Ye("applyRestore","\u5957\u7528\u5099\u4EFD")+"</div>":Ye("exportSave","\u532F\u51FA\u5099\u4EFD",!0)+Ye("chooseSave","\u532F\u5165\u5099\u4EFD")+(co?Ye("undoRestore","\u5FA9\u539F\u4E0A\u6B21\u532F\u5165"):"")+Ye("settingsBack","\u8FD4\u56DE\u8A2D\u5B9A")+'<input hidden id="saveFile" type="file" accept=".json,application/json">'));let e=Ai("saveFile");e&&(e.onchange=async()=>{let t=e.files?.[0];if(t)try{let i=t.size<=gf?Jm(await t.text()):null;if(!e.isConnected||Ce!=="backup")return;ji=i,lc(ji?"":"\u7121\u6CD5\u8FA8\u8B58\u9019\u4EFD\u5099\u4EFD\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}catch{e.isConnected&&lc("\u8B80\u53D6\u5931\u6557\uFF0C\u76EE\u524D\u7684\u5B58\u6A94\u4FDD\u6301\u4E0D\u8B8A\u3002")}})}function py(n){$m(xn,n),ji=null,mm(),gn.update(),Object.assign(Nt.settings,Ct),Nt.resize(),lc(xn.available?"\u5DF2\u8F09\u5165\u9032\u5EA6\u3002\u8FD4\u56DE\u6A19\u984C\u5373\u53EF\u7E7C\u7E8C\u3002":"\u700F\u89BD\u5668\u672A\u80FD\u5132\u5B58\u9032\u5EA6\uFF0C\u9019\u6B21\u532F\u5165\u53EA\u5728\u672C\u6B21\u958B\u555F\u671F\u9593\u6709\u6548\u3002")}function lm(){let n=(e,t)=>'<label class="setting">'+t+'<input data-pref="'+e+'" type="range" min="0" max="1" step=".01" value="'+Ct[e]+'"></label>';Kt("settings",'<small>\u6AFB\u5203\u3000\uFF0F\u3000\u7CFB\u7D71</small><h2>\u904A\u6232\u8A2D\u5B9A</h2><div class="config"><div><h3>\u8072\u97F3</h3>'+n("fx","\u62DB\u5F0F\u8207\u63D0\u793A")+n("music","\u80CC\u666F\u97F3\u6A02")+n("ambient","\u74B0\u5883\u8072")+Ye("mute",Ct.muted?"\u958B\u555F\u8072\u97F3":"\u5168\u90E8\u975C\u97F3")+"</div><div><h3>\u756B\u9762</h3>"+n("shake","\u93E1\u982D\u9707\u52D5")+n("flash","\u53D7\u50B7\u9583\u5149")+'<label class="setting">\u8D8A\u80A9\u6230\u9B25\u7279\u5BEB<select data-pref="cinema"><option value="1" '+(Ct.cinema?"selected":"")+'>\u958B\u555F</option><option value="0" '+(Ct.cinema?"":"selected")+'>\u95DC\u9589</option></select></label><label class="setting">\u7E6A\u88FD\u89E3\u6790\u5EA6<select data-pref="quality">'+[[1,"\u6A19\u6E96"],[.8,"\u5E73\u8861"],[.6,"\u6D41\u66A2"]].map(([e,t])=>'<option value="'+e+'" '+(Ct.quality===e?"selected":"")+">"+t+"</option>").join("")+"</select></label><small>\u6A19\u6E96\u6A21\u5F0F\u6700\u9AD8\u7E6A\u88FD\u5BEC\u5EA6 1920 \u50CF\u7D20\u3002</small></div></div>"+Ye("keys","\u9375\u76E4\u914D\u7F6E")+Ye("padGuide","\u624B\u628A\u8AAA\u660E")+(ef==="home"?Ye("backup","\u672C\u6A5F\u5B58\u6A94"):"")+Ye("return","\u5B8C\u6210",!0))}wn.oninput=n=>{let e=n.target.dataset.pref;e&&(Ct[e]=Number(n.target.value),Object.assign(Nt.settings,Ct),e==="quality"&&Nt.resize(),gn.update(),xn.save())};function mT(n){if(n.type==="win"&&Yn.trigger(n,re,ue,Ct.cinema),!((n.type==="cutin"||n.type==="perfectDraw"||n.type==="commanderDown")&&(Yn.trigger(n,re,ue,Ct.cinema)||n.type!=="cutin"||ue.shoulder&&!ue.wide))){if(n.type==="sound"){let e=ue.wide?0:ue.yaw,t=(n.offset||0)*Math.cos(e)-(n.depth||0)*Math.sin(e);gn.play(n.name,n.volume,n.rate,t,n.distance);return}n.type==="acquire"&&(We.found.includes(n.k)||We.found.push(n.k),re.siege||xn.save()),Nt.event(n),Ti.event(n)}}function wy(n){if(gn.init(),Nt.reset(),Yn.clear(),Ti.execution(null),ue.shot=null,ue.afterTime=0,Object.assign(ue,ip(n.introduction||n.sparring||n.finalCut?"shoulder":fT(),n.kind===3)),ue.side=Ct.leftShoulder?-1:1,Zs=null,re=new Du(n,mT),js=!!(n.finalCut&&re.practice&&[3,4].includes(re.trial)),oc=js,js){re.z=.94;let e=re.boss;e.kind===6?(e.broken=8,e.poise=0):(e.hp=Math.floor(e.maxHp*.17),e.rage=!0,e.delay=2.4),re.notice=0}re.story&&!n.load&&We.forge&&(re.extraLife+=We.forge*5,re.hp=re.cap),re.kind===1&&!n.load&&re.note(wr[re.siege.challenge][0]+"\u3000\u30FB\u3000\u57CE\u5916\u6AFB\u9053",2.42),sf=[],ac=300,Qu=0,ic=0,sc=16.667,rf.reset(),um=0,Ea=0,Ai("floats").replaceChildren(),re.modal==="duel"?Ty():Kt("play"),re.bench||gn.play("draw",.72,.97),Nt.settings.facing=0,ue.shoulder&&!ue.wide&&!re.bench&&(re.cameraYaw=ue.yaw),n.introduction&&sp(ue,re,!0),n.sparring&&(re.toggleLock(),re.note(uo?dm("\u91D1\u5708\u4EAE\u8D77\u6309\u7A7A\u767D\u9375\u3000\u30FB\u3000\u518D\u6309 J \u5C45\u5408"):"\u69CD\u9663\u3000\u30FB\u3000\u91D1\u5708\u4EAE\u8D77\u6642\u9583\u8EAB",2.3)),rc=Nt.draw(re,0,ue),Ti.frame(re),Ti.combat(re,rc,sc,0),Ti.marker(re)}function Ki(n,e={}){wy({kind:n,difficulty:n===2?1:We.difficulty,manual:n===1||n===0?We.manual:0,...e})}function Ta(){re&&(re.modal="",Kt("play"),Ea=0)}function Ty(){let n=re.boss,e=n.kind===7,t=Gt[n.kind][0].split("\u30FB");Kt("duel",'<div class="enemyArt"></div><div class="dialog"><div class="kicker">'+t[0]+"</div><h2>"+t[1]+"</h2><small>"+(e?"\u5929\u5B88\u524D\u3000\uFF0F\u3000\u6C7A\u6230":"\u8D64\u6A4B\u3000\uFF0F\u3000\u5B88\u95DC\u5927\u5C07")+"</small><p>"+Gt[n.kind][5]+"</p>"+Ye("resume","\u8FCE\u6230\u3000\u21B5",!0)+"</div>",e?"moon":"")}function cc(){if(Ce!=="play"||re.modal&&Yn.settling)return;let n=Hs(re);Kt("pause","<small>"+Tr[re.kind]+"\u3000\uFF0F\u3000"+Pa[re.difficulty]+"</small><h2>\u66AB\u505C</h2>"+(n?"<em>"+n.title+"\u3000\xB7\u3000"+n.sub+"</em>":"")+'<div class="panelGrid"><div><h3>\u5200\u6CD5</h3><p>WASD \u79FB\u52D5\u3000\xB7\u3000\u6309\u4F4F J \u4E94\u9023\u65AC<br>K \u2192 J \u98DB\u71D5\u63A5\u589C\u6AFB\u3000\xB7\u3000L \u2192 J \u7A7F\u96F2\u63A5\u56DE\u5929<br>\u7A7A\u767D\u9375 \u2192 J \u9583\u907F\u63A5\u5C45\u5408\u3000\xB7\u3000\u6309\u4F4F H \u84C4\u529B\u7834\u52E2<br>U \u82B1\u5D50\u3000\xB7\u3000I \u843D\u96F7\u3000\xB7\u3000O \u5343\u672C\u6AFB</p><strong>\u5373\u5C07\u53D7\u64CA\u6642\u9583\u8EAB\uFF0C\u53EF\u89F8\u767C\u5B8C\u7F8E\u9583\u907F\u3002</strong></div><div><h3>\u6230\u8853</h3><p>Q \u63DB\u6B66\u3000\xB7\u3000\u653B\u64CA\u547D\u4E2D\u5F8C\u5207\u63DB\u53EF\u76F4\u63A5\u63A5\u62DB<br>F \u9396\u5B9A\u6216\u89E3\u9664\u3000\xB7\u3000R \u5207\u63DB\u76EE\u6A19\u3000\xB7\u3000\u9B06\u958B\u65B9\u5411\u9375\u81EA\u52D5\u7784\u6E96<br>C \u8D8A\u80A9\uFF0F\u6230\u8853\uFF0F\u8FD1\u666F\u3000\xB7\u3000V \u5168\u666F\u3000\xB7\u3000B \u63DB\u80A9<br>G \u56DE\u7738\u3000\xB7\u3000\u505C\u6B65\u62D6\u66F3\u74B0\u8996\u3000\xB7\u3000\u91D1\u5708\u4EAE\u8D77\u6642\u9583\u8EAB<br>E \u8655\u6C7A\u7834\u52E2\u6216\u9AD4\u529B\u5269\u5169\u6210\u7684\u6575\u5C07<br>M \u975C\u97F3\u3000\xB7\u3000T \u6230\u9B25\u63D0\u793A<br>\u62D6\u66F3\u6216\u65B9\u5411\u9375\u8F49\u5411\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E\u3000\xB7\u3000N \u671D\u5317<br>1 \uFF0F 2 \uFF0F 3 \u9078\u64C7\u5F37\u5316</p><strong>'+(re.kind===1?wr[re.siege.challenge].join("\u3000\xB7\u3000")+"<br>"+Rr(re,!0):re.practice?Ar[re.trial][1]:re.kind===2?"\u6BCF 30 \u79D2\u6575\u8ECD\u589E\u5F37\uFF0C\u6230\u6557\u5F8C\u91CD\u7F6E\u914D\u88DD\u3002":"\u9760\u8FD1\u8ECD\u65D7\uFF0C\u6E05\u9664\u5708\u5167\u7684\u5B88\u8ECD\u5373\u53EF\u5347\u65D7\u3002")+"</strong></div></div>"+(re.kind===1?"<small>\u6700\u8FD1\u64DA\u9EDE\u3000"+(We.checkpoint?.checkpointName??"\u5C1A\u672A\u62B5\u9054")+"\u3000\uFF0F\u3000"+(xn.available?"\u64DA\u9EDE\u81EA\u52D5\u5132\u5B58":"\u672C\u6B21\u9032\u5EA6\u50C5\u5B58\u65BC\u8A18\u61B6\u9AD4")+"</small><br>":"")+Ye("resume","\u7E7C\u7E8C\u6230\u9B25",!0)+(re.story?Ye("chart","\u6230\u8853\u5716\u3000Tab"):"")+(re.practice?Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("retry","\u91CD\u8A66"):"")+Ye("settings","\u8A2D\u5B9A")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function gT(){let n=re,e=n.modal==="spoils";vy=performance.now()+155;let t=n.offer.map((i,s)=>{let[,r,o]=Jt[i],a=n.up[i],[l,c,h]=ri[i]||[],u=e?We.found.includes(i)?"\u5DF2\u6536\u85CF\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":"\u65B0\u5716\u9451\u3000\u30FB\u3000\u672C\u5C40\u751F\u6548":r0(n,i);return'<button class="card '+(e?"relic":"")+'" data-action="card'+s+'"><small>0'+(s+1)+"\u3000"+(e?c:a?"Lv. "+a+" \u2192 "+(a+1):"\u65B0\u80FD\u529B")+"</small>"+Ms(i,e)+"<strong>"+(e?l:r)+"</strong><em>"+u+"</em><p>"+(e?h:o)+"</p><footer>"+(e?s0(n,i):o0(n,i))+"</footer></button>"}).join("");Kt(n.modal,"<small>\u7DCB\u6AFB\u3000\uFF0F\u3000LV. "+n.level+"</small><h2>"+(e?n.caption:"\u9078\u64C7\u5F37\u5316")+"</h2><small>"+(e?"\u53D6\u5F97\u4E00\u4EF6\u3000\u30FB\u3000\u767B\u9304\u5BF6\u7269\u5716\u9451":"\u672C\u5C40\u751F\u6548\u3000\u30FB\u3000\u53EF\u91CD\u8907\u758A\u52A0")+'</small><div class="cards">'+t+"</div><small>\u6309 1\u30012\u30013 \u6216\u9EDE\u9078\u5361\u7247</small>")}function fm(n){xn.checkpoint(n),gn.play("seal",.49,.93)}function Ay(n){performance.now()<vy||(re.pick(n),re.checkpointDue&&fm(re),Kt("play"),Ea=0)}var ho=0;function Ca(){let n=re;if(xn.result(n),n.kind===1&&n.modal==="win"&&Ce!=="finale"&&Ce!=="debrief"&&Ct.flash>.05){ho=n.lastExecution===7?1.92:0,Nt.reset(),wn.style.setProperty("--shade",0),Kt("finale",'<div class="seal"><small>\u7DCB\u6AFB\u7BC7\u3000\uFF0F\u3000\u7B2C\u4E00\u7AE0</small><h2>\u971E\u57CE\u9677\u843D</h2><p>\u7372\u5F97\u3000\u6727\u6708\u5200\u8B5C</p></div>'+Ye("skip","\u7565\u904E\u3000\u21B5"));let t=wn.querySelector(".seal");We.wins>1&&(t.querySelector("p").textContent="\u6230\u529F\u3000\u30FB\u3000\u64CA\u7834 "+n.kills+" \u4EBA"),t.style.opacity=0,Nt.finale(re,ho,0);return}let e='<div class="resultGrid">'+[["\u6230\u9B25\u6642\u9593",tc(n.t)],["\u64CA\u7834",n.kills],["\u6700\u9AD8\u9023\u64CA",n.best],["\u5B8C\u7F8E\u9583\u907F",n.perfectCount]].map(([t,i])=>"<div><small>"+t+"</small><b>"+i+"</b></div>").join("")+"</div>";if(n.modal==="loss"){let t=n.kind===1&&n.checkpointName&&We.checkpoint;Kt("loss","<small>\u7DCB\u6AFB\u3000\uFF0F\u3000"+Tr[n.kind]+"</small><h2>\u6230\u81F3\u6700\u5F8C\u4E00\u523B</h2><p>\u751F\u5B58 "+tc(n.t)+"\u3000\xB7\u3000\u64CA\u7834 "+n.kills+" \u4EBA\u3000\xB7\u3000\u6700\u9AD8 "+n.best+" \u9023\u64CA</p>"+(n.wound?"<p>\u6700\u5F8C\u4E00\u64CA\u3000"+n.wound.name+"\u3000\u2212"+n.wound.amount+"</p>":"")+(t?Ye("continue","\u5F9E\u300C"+We.checkpoint.checkpointName+"\u300D\u91CD\u8A66",!0):"")+Ye("retry","\u518D\u6B21\u51FA\u9663",!t)+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}else if(n.practice)Kt("practice","<h2>"+(n.lastExecution?"\u8655\u6C7A\u6210\u529F":n.course?n.course.expert?"\u6975\u610F\u7686\u50B3":"\u516D\u8AB2\u7686\u50B3":"\u6F14\u7DF4\u5B8C\u6210")+"</h2>"+(n.course?"<p>\u4E94\u9023\u65AC\u3000\xB7\u3000\u589C\u6AFB\u3000\xB7\u3000\u56DE\u5929\u3000\xB7\u3000\u63DB\u6B66\u3000\xB7\u3000\u7834\u76FE\u3000\xB7\u3000\u5C45\u5408</p>"+Ye("campaign","\u524D\u5F80\u971E\u57CE",!0):"")+"<p>\u7D2F\u7A4D\u50B7\u5BB3 "+n.damage+"\u3000\uFF0F\u3000\u547D\u4E2D "+n.strikes+(n.lastExecution?" \u6B21\u3000\uFF0F\u3000"+(n.lastExecution===6?"\u65B7\u93A7\u30FB\u6AFB\u5D29":"\u8FD4\u6708\u30FB\u4E00\u9583"):" \u6B21\u3000\uFF0F\u3000\u8017\u6642 "+tc(n.t))+"</p>"+Ye("retry","\u518D\u6230",!0)+(js?Ye("otherCut",re.trial===3?"\u6311\u6230\u7DBE\u4E43\u30002":"\u6311\u6230\u7384\u5CB3\u30001"):"")+(uo?Ye("rehearse","\u56DE\u5230\u6F14\u6B66\u5834"):"")+Ye("practice","\u66F4\u63DB\u5C0D\u624B")+Ye("home","\u8FD4\u56DE\u6A19\u984C"));else{let t=n.siege,i=n.kind===1;Kt("victory",'<div class="copy">'+gm("\u6230\u529F\u7D50\u7B97\u3000\uFF0F\u3000"+Tr[n.kind])+"<h2>"+(i?"\u971E\u57CE\u653B\u9677":"\u8ECD\u65D7\u5DF2\u7ACB")+"</h2>"+e+"<p>"+(i?"\u8D64\u6A4B\u5927\u5C07\u8207\u5929\u5B88\u5B88\u5C07\u7686\u5DF2\u64CA\u7834\u3002<br>"+(t.east?"\u6771\u6A13\u5236\u58D3":"\u76F4\u9762\u7BAD\u96E8")+"\u3000\xB7\u3000"+(t.west?"\u6551\u63F4\u6210\u529F":"\u88DC\u7D66\u5175\u64A4\u9000")+"\u3000\xB7\u3000\u7184\u6EC5\u70FD\u706B "+t.flames.filter(s=>!s).length+" \u8655":"\u5DF2\u5207\u65B7\u64DA\u9EDE\u63F4\u8ECD\uFF0C\u6210\u529F\u5B88\u4F4F\u516D\u6CE2\u53CD\u653B\u3002<br>"+(t.watch?"\u6771\u5074\u9AD8\u53F0\u5DF2\u8085\u6E05\u3002":"\u5B88\u8ECD\u5728\u7BAD\u96E8\u4E0B\u5B88\u4F4F\u4E86\u8ECD\u65D7\u3002"))+"</p><em>"+(i?(We.wins===1?"\u89E3\u9396\u300C\u6727\u6708\u5200\u8B5C\u300D\u3000\u30FB\u3000":"")+"\u935B\u7389 +"+vo(n):"\u935B\u7389 +1")+"</em>"+(i?"<br><small>"+Rr(n)+"</small>":"")+'<p>\u53EF\u651C\u5E36\u672C\u5C40\u914D\u88DD\uFF0C\u7E7C\u7E8C\u6311\u6230\u4E09\u767E\u4EBA\u7121\u76E1\u4E4B\u9663\u3002</p><div class="commands">'+(i?Ye("carry","\u8F49\u5165\u7121\u76E1",!0):Ye("campaign","\u9032\u653B\u971E\u57CE",!0)+Ye("carry","\u8F49\u5165\u7121\u76E1"))+Ye("report","\u6230\u9B25\u7D00\u9304")+Ye("home","\u8FD4\u56DE\u6A19\u984C")+"</div></div>")}}function xT(){let n=sf.slice().sort((o,a)=>o-a),e=n.reduce((o,a)=>o+a,0),t=n.slice(-Math.ceil(n.length*.01)),i=1e3*n.length/e,s=1e3*t.length/t.reduce((o,a)=>o+a,0),r=n[Math.floor(.95*n.length)];Ju={width:Nt.canvas.width,height:Nt.canvas.height,frames:n.length,duration:e/1e3,visible:ac,active:re.enemies.length,fps:i,low:s,p95:r,kills:re.kills,long:n.filter(o=>o>33.33).length},Kt("result","<small>300 \u4EBA\u540C\u5834\u3000\uFF0F\u3000\u5168\u666F\u81EA\u52D5\u6230\u9B25</small><h2>\u6548\u80FD\u6E2C\u8A66\u7D50\u679C</h2><p>"+Ju.width+" \xD7 "+Ju.height+"\u3000\xB7\u3000"+n.length+" \u5E40\u3000\xB7\u3000"+(e/1e3).toFixed(1)+" \u79D2<br>\u8996\u91CE\u5167\u6575\u5175\u6700\u5C11 "+ac+" \u4EBA\u3000\uFF0F\u3000\u540C\u5834 "+re.enemies.length+" \u4EBA</p><h2>"+i.toFixed(1)+" FPS</h2><p>\u6700\u6162 1% \u5E73\u5747\u3000"+s.toFixed(1)+" FPS\u3000\uFF0F\u3000P95 \u5E40\u6642\u9593\u3000"+r.toFixed(1)+" ms<br>\u8D85\u904E 33.3 ms\u3000"+Ju.long+" \u5E40\u3000\xB7\u3000\u64CA\u7834 "+re.kills+" \u4EBA</p>"+Ye("campaign","\u6230\u5F79\u51FA\u9663",!0)+Ye("test","\u91CD\u65B0\u6E2C\u8A66")+Ye("home","\u8FD4\u56DE\u6A19\u984C"))}function vr(n){if(n)if(n!=="test"&&n!=="mute"&&n!=="resume"&&(gn.init(),gn.play("select",.56)),n==="report"&&(Ce==="victory"||Ce==="loss"))Kt("debrief",a0(re,Ye));else if(n==="closeReport"&&Ce==="debrief")Ca();else if(n==="skip"&&Ce==="finale")Ca();else if(n==="home")Ra();else if(n==="campaign")$u(1);else if(n==="skirmish")$u(0);else if(n==="march")Ki(tf);else if(n==="start")Ki(2);else if(n==="retry")Ki(re.kind,{trial:re.trial,finalCut:js});else if(n==="continue"&&We.checkpoint)wy({load:We.checkpoint,kind:1});else if(n==="test")Ki(3);else if(n==="carry")Ki(2,{carry:re.snapshot()});else if(n==="resume")Ta();else if(n==="chart"&&re?.story)Kt("chart",ny(re,Ye)),gn.play("map",1.45);else if(n==="pause"&&re)Ce="play",cc();else if(n.startsWith("pin-")&&re?.story){let e=n.slice(4),t=Ku(re).find(([i])=>i===e);t&&(re.siege.pin=e,Ta(),gn.play("pin"),re.note("\u5F15\u8DEF\u3000\u30FB\u3000"+t[1]))}else if(n==="dojo")Sy();else if(n==="atelier")My();else if(n==="finish3"||n==="finish4")hc(n==="finish3"?3:4);else if(n==="otherCut"&&js)hc(re.trial===3?4:3);else if(n==="rehearse"&&uo)Ki(4,{trial:0,introduction:!0});else if(n==="practice")by();else if(n==="codex")dy();else if(n==="forge"&&We.ore>=3&&We.forge<6)We.forge++,We.ore-=3,xn.save(),gn.play("shatter"),dy();else if(n==="settings")ef=Ce,lm();else if(n==="keys")Zi="",Aa();else if(n==="padGuide")Zi="",Kt("padGuide",Hm());else if(n==="settingsBack")Zi="",ji=co=null,lm();else if(n==="backup"&&ef==="home")ji=co=null,lc();else if(n==="exportSave"&&Ce==="backup")Qm(We);else if(n==="chooseSave"&&Ce==="backup")Ai("saveFile")?.click();else if(n==="cancelRestore")ji=null,lc();else if(n==="applyRestore"&&Ce==="backup"&&ji)co=structuredClone(We),py(ji);else if(n==="undoRestore"&&Ce==="backup"&&co){let e=co;co=null,py(e)}else if(n==="defaultKeys")Zi="",We.keys=yc(),mm(),Aa("\u5DF2\u9084\u539F\u9810\u8A2D\u6309\u9375\u3002");else if(n.startsWith("bind-"))Zi=n.slice(5),Aa();else if(n==="mute")Ct.muted=!Ct.muted,gn.update(),xn.save(),lm();else if(n==="return")ef==="pause"?(Ce="play",cc()):Ra();else if(n.startsWith("difficulty"))We.difficulty=+n.at(-1),xn.save(),$u(tf);else if(n.startsWith("manual")){if(n==="manual2"&&!We.wins){wn.querySelector(".guide").textContent="\u9996\u6B21\u653B\u9677\u971E\u57CE\u5F8C\uFF0C\u5373\u53EF\u89E3\u9396\u6727\u6708\u5200\u8B5C\u3002";return}We.manual=+n.at(-1),xn.save(),$u(tf)}else n.startsWith("card")?Ay(+n.at(-1)):n.startsWith("trial")&&Ki(4,{trial:+n.at(-1)})}wn.onclick=n=>vr(n.target.closest("button")?.dataset.action);function Ey(){Ce!=="play"||!uo&&!ue.portrait||!re.practice||re.trial!==0||Ki(4,{trial:1,sparring:!0})}Ai("sparring").onclick=Ey;function Ry(){return Ce==="practice"?js||!!wn.querySelector(".trials"):Ce==="play"&&re?.practice&&!re.execution&&(uo||js)}function hc(n){Ry()&&Ki(4,{trial:n,finalCut:!0})}Ai("lastCut").onclick=()=>hc(3);Ai("moonCut").onclick=()=>hc(4);function Cy(){if(!(Ce!=="play"||re.modal||re.execution||re.bench)){if(!Nm(re)){re.note("\u9760\u8FD1\u7834\u52E2\u6216\u9AD4\u529B\u5269\u5169\u6210\u4EE5\u4E0B\u7684\u6575\u5C07",1.3);return}oc=!1,Bn.clear(),Yn.clear(),Zs=null,ue.shot=null,ue.portrait=!1,ue.cutBack=!0,ue.pass=ue.manual=0,rf.reset(),Nt.clearTrail(),Ai("executePrompt").blur(),Ti.execution(re.execution)}}Ai("executePrompt").onclick=Cy;Ai("ultimate").onclick=()=>{Ce==="play"&&re.practice&&re.trial===0&&ue.portrait&&(Ai("ultimate").blur(),re.press(5))};function Iy(n){if(n.metaKey||n.ctrlKey||n.altKey||Ce==="loading")return;if(n.fromPad||yy(),Ce==="keys"&&Zi){if(n.preventDefault(),n.repeat)return;if(n.code==="Escape"){Zi="",Aa();return}if(!zm(We.keys,Zi,n.code)){Aa("\u6B64\u9375\u4FDD\u7559\u7D66\u7CFB\u7D71\u6216\u9078\u55AE\u3002\u8ACB\u6539\u7528\u5B57\u6BCD\u3001\u65B9\u5411\u9375\u3001Shift \u6216\u6A19\u9EDE\u3002");return}let i=xc.find(([s])=>s===Zi)[1];Zi="",mm(),Aa("\u5DF2\u66F4\u65B0\u300C"+i+"\u300D\u6309\u9375\u3002");return}let e=Ce==="play"&&!n.fromPad?pf(We.keys,n.code):n.code;if(Ce==="play"&&/^(?:Arrow|Space|Shift)/.test(n.code)&&n.preventDefault(),Ce==="dojo"||Ce==="atelier"){if(n.target.tagName==="SELECT"&&!["Escape","KeyP","KeyZ"].includes(e)||((["Space","ArrowRight","ArrowLeft"].includes(e)||Ce==="atelier"&&e.startsWith("Arrow"))&&n.preventDefault(),Ce==="atelier"&&(n.ctrlKey||n.metaKey))||Ce==="atelier"&&e==="Enter"&&n.target.tagName==="BUTTON")return;(!n.repeat||Ce==="atelier"&&e.startsWith("Arrow"))&&_r.key(e);return}if(n.repeat)return;if(Ce==="play"&&re.execution&&e!=="Escape"){n.preventDefault(),e==="Enter"&&(re.execution.skip=!0);return}if(/^Digit[12]$/.test(e)&&Ry()){n.preventDefault(),hc(e==="Digit1"?3:4);return}if(Ce==="play"&&re.modal&&Yn.settling){["Escape","Enter","Space"].includes(e)&&(n.preventDefault(),Yn.clear());return}if(Ce==="finale"){["Escape","Enter","Space"].includes(e)&&(n.preventDefault(),Ca());return}if(e==="Tab"&&re?.story&&["play","pause","chart"].includes(Ce)){n.preventDefault(),Ce==="chart"?Ta():vr("chart");return}if(e==="Escape"){Ce==="backup"&&ji?vr("cancelRestore"):["keys","padGuide","backup"].includes(Ce)?vr("settingsBack"):Ce==="debrief"?Ca():Ce==="pause"||Ce==="chart"?Ta():Ce==="play"?cc():Ce==="settings"?vr("return"):Ce==="duel"?Ta():["upgrade","spoils","home"].includes(Ce)||Ra();return}if(e==="Enter"&&n.target.tagName!=="BUTTON"){n.preventDefault(),Ce==="play"?Ey():Ce==="home"?vr(We.checkpoint?"continue":"campaign"):Ce==="brief"?vr("march"):Ce==="duel"||Ce==="pause"?Ta():Ce==="loss"&&vr(re.kind===1&&re.checkpointName?"continue":"retry");return}if((Ce==="upgrade"||Ce==="spoils")&&/^Digit[123]$/.test(e)){Ay(+e.at(-1)-1);return}if(Ce!=="play"||re.bench)return;if(e==="KeyE"){Cy();return}if(e==="Space"&&n.preventDefault(),!n.fromPad&&e&&Bn.add(e),["Space","KeyF","KeyR","KeyN","KeyB"].includes(e)&&Yn.release(),e==="KeyM"&&(Ct.muted=!Ct.muted,gn.update(),xn.save(),re.note(Ct.muted?"\u8072\u97F3\u95DC\u9589":"\u8072\u97F3\u958B\u555F")),e==="KeyG"&&ue.shoulder&&!ue.wide&&sp(ue,re),["KeyV","KeyC","KeyF","KeyR","KeyN","KeyX"].includes(e)&&(ue.portrait&&(ue.cutBack=!0),ue.portrait=!1,(e==="KeyF"||e==="KeyR")&&(ue.manual=0)),e==="KeyV"&&(ue.wide=!ue.wide,re.note(ue.wide?"\u6230\u5834\u5168\u666F":ue.shoulder?"\u8D8A\u80A9\u8996\u89D2":ue.close?"\u8FD1\u666F":"\u6230\u8853\u8996\u89D2",.86)),e==="KeyB"&&ue.shoulder&&!ue.wide&&(ue.side*=-1,Ct.leftShoulder=ue.side<0,xn.save(),re.note(ue.side<0?"\u5DE6\u80A9\u8996\u89D2":"\u53F3\u80A9\u8996\u89D2",.79)),e==="KeyN"&&(ue.zoom=ue.target=1,ue.yaw=0,ue.wide=!1,ue.pitch=0,ue.manual=.8,re.note("\u8996\u89D2\u91CD\u7F6E\u3000\u30FB\u3000\u671D\u5317")),e==="KeyT"&&(Ct.aids=!Ct.aids,Nt.settings.aids=Ct.aids,xn.save(),re.note(Ct.aids?"\u6230\u9B25\u63D0\u793A\u958B\u555F":"\u6230\u9B25\u63D0\u793A\u95DC\u9589")),e==="KeyX"&&re.practice){let i=re.course?.index;Ki(4,{trial:re.trial,finalCut:js}),i&&ka(re,i);return}e==="KeyC"&&dT(),e==="KeyF"&&(re.cameraYaw=ue.shoulder&&!ue.wide?ue.yaw:void 0,re.toggleLock()),e==="KeyR"&&re.cycleLock(),e==="KeyQ"&&re.swap();let t=pT.indexOf(e);t>=0&&re.press(t)}addEventListener("keydown",Iy);addEventListener("pointerdown",yy,{capture:!0});addEventListener("keyup",n=>{let e=pf(We.keys,n.code);Bn.delete(e),Ce==="play"&&e==="KeyH"&&re.release(7)});function my(n){n==="KeyV"&&Ce==="play"&&Ua(re)&&(n="KeyE"),Iy({code:n,fromPad:!0,target:wn,preventDefault(){}})}function yT(n){let e=Js.read({panel:wn,mode:Ce,bench:re?.bench,story:re?.story,action:my,cancel:()=>my("Escape"),pause:cc,release:()=>re?.release(7),portrait:(...t)=>_r?.stick?.(...t),look:(t,i)=>{ue.wide||re?.execution||(Iu(ue,t,i*1.52),ue.shoulder||(ue.target=Math.max(.724,Math.min(1.475,ue.target+i))))}},n);return cm!==Js.active&&pm(),e}addEventListener("blur",()=>{Bn.clear(),Ce==="play"&&cc()});function Py(n){requestAnimationFrame(Py);let e=Ea?Math.max(.01,n-Ea):16.67,t=Math.min(.08,e*.001);Ea=n;let i=yT(t);if(Ce==="dojo"||Ce==="atelier"){_r.frame(t);return}if(Ce==="finale"){ho+=t,Sx(gn,ho,ho-t);let{progress:u,fall:f}=Nt.finale(re,ho,t),d=wn.querySelector(".seal");d.style.opacity=u,d.style.transform="translateY("+Math.round(21*(1-u))+"px)",wn.style.setProperty("--shade",f*.83),ho>=Tu&&Ca();return}if(Ce!=="play")return;let s=re;if(s.execution){let u=s.execution;if(Dm(s,u.skip?Ii:t)){let f=Nt.execute(s,t);Ti.execution(u);return}Ti.execution(null),ue.yaw=u.heading-Math.PI,ue.pitch=ue.pass=ue.manual=0,ue.shot=null,ue.cutBack=!0,Bn.clear(),rf.reset(),Nt.clearTrail(),s.step(cp,{cameraYaw:ue.shoulder&&!ue.wide?ue.yaw:void 0}),s.checkpointDue&&fm(s)}if(sc+=.075*(e-sc),s.bench&&(ic+=e*.001,ic>=3&&(Qu?sf.push(e):Qu=n,ac=Math.min(ac,rc)),ic>=23&&sf.length)){xT(),Qu=0;return}if(!ue.wide){let u=Number(Bn.has("ArrowRight"))-Number(Bn.has("ArrowLeft")),f=Number(Bn.has("ArrowDown"))-Number(Bn.has("ArrowUp"));(u||f)&&Iu(ue,u*t*2.73,f*t*.95)}Lx(ue,s,t),ue.zoom+=(ue.target-ue.zoom)*(1-Math.exp(-t*13));let r=Number(Bn.has("KeyD"))-Number(Bn.has("KeyA"))+i.x,o=Number(Bn.has("KeyS"))-Number(Bn.has("KeyW"))+i.z,a=ue.wide?0:ue.yaw;Nt.settings.facing=a;let l={x:r*Math.cos(a)+o*Math.sin(a),z:o*Math.cos(a)-r*Math.sin(a),slash:Bn.has("KeyJ")||i.held,cameraYaw:ue.shoulder&&!ue.wide?a:void 0};rp(ue,s,l);let c=Yn.step(t,s,ue,Ct.cinema);if(uo&&s.practice&&s.trial===1&&!s.perfectCount&&Ct.aids&&Ct.cinema&&ue.shoulder&&!ue.wide&&!s.move&&!Yn.shot){let u=Pu(s,ue.actualYaw);u?.state==="evade"?c=.48:u?.state==="threat"&&u.progress<.42&&(c=.74)}oc&&(l.x||l.z||l.slash||s.buffer||s.charge||s.move)&&(oc=!1);let h=Yn.pose(s,rf.advance(s,oc?0:t*c,l,fm));ue.shot=Yn.shot,ue.afterTime=s.modal?Yn.afterTime:0,ue.portrait&&rp(ue,s,l),!s.modal&&!s.bench&&!s.practice&&nf(_y(s)),rc=Nt.draw(s,t,ue,h),Ti.frame(s),s.siege&&Ti.marker(s),(n-um>66||s.modal)&&(Ti.combat(s,rc,sc,ic,Ce),um=n),!(s.modal&&Yn.settling)&&(s.modal==="upgrade"||s.modal==="spoils"?gT():s.modal==="duel"?Ty():(s.modal==="loss"||s.modal==="win")&&Ca())}J1().then(n=>{Nt=n,Object.assign(n.settings,Ct),Nt.resize(),Ti=ay(Nt,dm,()=>Js.active);let e=Nt.canvas;if(e.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("pointerdown",t=>{Ce!=="play"||re.bench||re.execution||ue.wide||(Zs={id:t.pointerId,x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{Ce==="play"&&Zs?.id===t.pointerId&&(Iu(ue,(t.clientX-Zs.x)*(ue.shoulder?.0048:.007),(t.clientY-Zs.y)*.0031),Zs.x=t.clientX,Zs.y=t.clientY)}),e.addEventListener("lostpointercapture",()=>{Zs=null}),e.addEventListener("wheel",t=>{Ce!=="play"||re.bench||re.execution||(t.preventDefault(),ue.wide=!1,ue.target=Math.max(.724,Math.min(1.475,ue.target+t.deltaY*97e-5)))},{passive:!1}),location.hash==="#atelier")My();else if(location.hash==="#shoulder"||!location.hash&&uo){Ki(4,{trial:0,introduction:!0});let t=()=>{gn.init(),removeEventListener("keydown",t),removeEventListener("pointerdown",t)};addEventListener("keydown",t),addEventListener("pointerdown",t),re.notice=0}else Ra();requestAnimationFrame(Py)}).catch(n=>{console.error(n),wn.textContent="\u8F09\u5165\u5931\u6557\u3002\u8ACB\u5728\u5DF2\u555F\u7528 WebGL 2 \u7684\u684C\u9762 Chrome \u91CD\u65B0\u958B\u555F\u3002"});})();
