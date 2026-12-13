const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('LINE-Flex-Check.html','utf8'), scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
class E {
 constructor(){this._text='';this.children=[];this.value='';}
 set textContent(v){this._text=v;this.children=[];}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('');}
 append(...x){this.children.push(...x);}
 replaceChildren(){this.children=[];}
 focus(){this.focused=true;}
}
const ids=Object.fromEntries(['input','status','issues','check','demo-ok','demo-bad','clear'].map(k=>[k,new E()]));
const document={getElementById:k=>ids[k],createElement:()=>new E(),createTextNode:textContent=>({textContent})};
vm.runInNewContext(scripts.map(s=>s[1]).join('\n'),{document,TextEncoder,URL});
ids['demo-ok'].onclick();
assert.match(ids.status.textContent,/ไม่พบข้อผิดพลาด/);
ids['demo-bad'].onclick();
assert.equal(ids.issues.children.length,4);
assert.match(ids.issues.textContent,/\.body\.contents\[1\]\.action/);
ids.input.value='{"type":}';ids.check.onclick();
assert.match(ids.issues.textContent,/รูปแบบ JSON ไม่ถูกต้อง/);
ids.clear.onclick();
assert.equal(ids.input.value,'');
assert.equal(ids.issues.children.length,0);
assert.equal(ids.input.focused,true);
console.log('UI event simulation: examples, parse failure, and clear passed');
