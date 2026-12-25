"use strict";
const pow10=n=>10n**BigInt(n), abs=n=>n<0n?-n:n, digits=n=>abs(n).toString().length;
class Dec {
 constructor(n,e=0){if(!Number.isInteger(e)||Math.abs(e)>10020)throw Error("range");if(n===0n)e=0;else while(n%10n===0n){n/=10n;e++}this.n=n;this.e=e}
 static from(s){const m=String(s).match(/^([+-]?)(\d*)(?:\.(\d*))?(?:[Ee]([+-]?\d+))?$/);if(!m||!(m[2]||(m[3]||"")))throw Error("number");return new Dec(BigInt((m[1]||"")+(m[2]||"0")+(m[3]||"")),Number(m[4]||0)-(m[3]||"").length)}
 round(p=11){const cut=digits(this.n)-p;if(cut<=0)return this;const d=pow10(cut),a=abs(this.n);return new Dec((a/d+(a%d*2n>=d?1n:0n))*(this.n<0n?-1n:1n),this.e+cut)}
 add(b,p=11){const e=Math.min(this.e,b.e);return new Dec(this.n*pow10(this.e-e)+b.n*pow10(b.e-e),e).round(p)}
 neg(){return new Dec(-this.n,this.e)}
 sub(b,p=11){return this.add(b.neg(),p)}
 mul(b,p=11){return new Dec(this.n*b.n,this.e+b.e).round(p)}
 div(b,p=11){if(b.n===0n)throw Error("division by zero");const shift=Math.max(0,p+digits(b.n)-digits(this.n)+2);const a=abs(this.n)*pow10(shift),d=abs(b.n);return new Dec((a/d)*(this.n*b.n<0n?-1n:1n),this.e-b.e-shift).round(p)}
 number(){return Number(this.scientific())}
 scientific(){const s=abs(this.n).toString();return (this.n<0n?"-":"")+s[0]+(s.length>1?"."+s.slice(1):"")+"E"+(this.e+s.length-1)}
 format(max=13){if(!this.n)return "0";const s=abs(this.n).toString(),neg=this.n<0n?"-":"",pos=s.length+this.e;const len=neg.length+(pos>=s.length?pos:pos>0?s.length+1:2-pos+s.length);if(len>max)return this.scientific();return neg+(pos>=s.length?s+"0".repeat(pos-s.length):pos>0?s.slice(0,pos)+"."+s.slice(pos):"0."+"0".repeat(-pos)+s)}
 power(b){const exponent=b.number();if(!Number.isFinite(exponent)||Math.abs(exponent)>10000||(!this.n&&exponent<=0))throw Error("power");if(Number.isInteger(exponent)){let n=Math.abs(exponent),x=this,y=Dec.from("1");while(n){if(n%2)y=y.mul(x,19);n=Math.floor(n/2);if(n)x=x.mul(x,19)}return (exponent<0?Dec.from("1").div(y,19):y).round()}if(this.n<=0n)throw Error("power");const y=Math.pow(this.number(),exponent);if(!Number.isFinite(y)||!y)throw Error("power");return Dec.from(String(y)).round()}
 sqrt(){if(this.n<0n)throw Error("sqrt");if(!this.n)return this;let x=Number(this.scientific().split("E")[0]),e=this.e+digits(this.n)-1;if(e%2){x*=10;e--}return Dec.from(String(Math.sqrt(x))).mul(new Dec(1n,e/2))}
}
function evaluate(input){let s=input,i=0,depth=0;for(const c of s){if(c==="(")depth++;if(c===")"&&--depth<0)throw Error("parentheses")}if(depth>0)s+=")".repeat(depth);
 function atom(){if(s[i]==="√"){i++;return atom().sqrt()}if(s[i]==="-"){i++;return atom().neg()}if(s[i]==="("){i++;const x=add();if(s[i++]!==")")throw Error("parentheses");return x}const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);if(!m)throw Error("incomplete");i+=m[0].length;return Dec.from(m[0])}
 function power(){const a=atom();if(s[i]!=="^")return a;i++;return a.power(power())}
 function mul(){let a=power();while(s[i]==="×"||s[i]==="÷"){const op=s[i++],b=power();a=op==="×"?a.mul(b):a.div(b)}return a}
 function add(){let a=mul();while(s[i]==="+"||s[i]==="−"){const op=s[i++],b=mul();a=op==="+"?a.add(b):a.sub(b)}return a}
 const v=add().round();if(i!==s.length)throw Error("incomplete");return {expression:s,result:v.format()}}
class Calc{
 constructor(){this.input="";this.caret=0;this.display="0";this.memory=null;this.after=false;this.error=false;this.history=[];this.undo=[]}
 snapshot(){return {input:this.input,caret:this.caret,display:this.display,memory:this.memory,after:this.after,error:this.error}}
 reset(){this.input="";this.caret=0;this.display="0";this.after=false;this.error=false}
 begin(op=false){if(this.error)this.reset();if(this.after){const v=this.display;this.reset();if(op){this.input=v;this.caret=v.length;this.display=v}}}
 update(){const m=this.input.slice(0,this.caret).match(/-?\d+(?:\.\d*)?(?:[Ee][+-]?\d+)?$/);if(m)this.display=m[0];else if(!this.input||this.input==="-")this.display="0";else if(this.display==="Error")this.display="0";this.error=false}
 range(){let a=this.caret,b=a;while(a>0&&/[\d.]/.test(this.input[a-1]))a--;while(b<this.input.length&&/[\d.]/.test(this.input[b]))b++;return a<b?[a,b]:null}
 insert(t){if(this.input.length+t.length>300)return;this.input=this.input.slice(0,this.caret)+t+this.input.slice(this.caret);this.caret+=t.length;this.update()}
 recall(item){this.push();this.input=item.expression;this.caret=this.input.length;this.display=item.result;this.after=false;this.error=false}
 push(){this.undo.push(this.snapshot());if(this.undo.length>20)this.undo.shift()}
 key(k){if(k==="◀"||k==="▶"){this.caret=Math.min(this.input.length,Math.max(0,this.caret+(k==="◀"?-1:1)));return ""}if(k==="UNDO"){const v=this.undo.pop();if(v)Object.assign(this,v);return ""}
 const prev=JSON.stringify(this.snapshot());const save=this.snapshot();let cue=k;
 if(k==="C")this.reset();
 else if(k==="MC"){this.memory=null;cue="MC"}
 else if(k==="M"){if(!this.error){if(this.memory===null){this.memory=this.display;cue="store"}else{this.begin();const r=this.range();if(r){this.input=this.input.slice(0,r[0])+this.memory+this.input.slice(r[1]);this.caret=r[0]+this.memory.length;this.update()}else{if(this.input[this.caret-1]===")")this.insert("×");this.insert(this.memory)}cue="recall"}}}
 else if(k==="DEL"){if(this.after){this.input=this.display;this.caret=this.input.length;this.after=false}if(this.caret>0){this.input=this.input.slice(0,this.caret-1)+this.input.slice(this.caret);this.caret--;this.update()}}
 else if(k==="="){if(this.input&&!this.after){try{if(/[+−×÷^(.√-]$/.test(this.input))throw Error("incomplete");const item=evaluate(this.input);this.history.push(item);if(this.history.length>100)this.history.shift();this.display=item.result;this.input="";this.caret=0;this.after=true;this.error=false;cue="result"}catch(e){this.error=true;this.display="Error";cue="error"}}}
 else if(k==="±"){this.begin(true);const r=this.range();if(r){const a=r[0];if(a>0&&this.input[a-1]==="-"){this.input=this.input.slice(0,a-1)+this.input.slice(a);this.caret--}else{this.input=this.input.slice(0,a)+"-"+this.input.slice(a);this.caret++}this.update()}else this.insert("-")}
 else if(k==="%" ){this.begin(true);const r=this.range();if(r){const v=Dec.from(this.input.slice(...r)).div(Dec.from("100")).format();this.input=this.input.slice(0,r[0])+v+this.input.slice(r[1]);this.caret=r[0]+v.length;this.update()}}
 else if(/^[+−×÷^]$/.test(k)){this.begin(true);const c=this.input[this.caret-1];if(c&&/[+−×÷^]/.test(c)){this.input=this.input.slice(0,this.caret-1)+k+this.input.slice(this.caret)}else if(c&&/[\d)]/.test(c))this.insert(k)}
 else if(k==="("||k==="√"){this.begin();if(/[\d)]/.test(this.input[this.caret-1]||""))this.insert("×");this.insert(k)}
 else if(k===")"){this.begin(true);const left=this.input.slice(0,this.caret);if((left.match(/\(/g)||[]).length>(left.match(/\)/g)||[]).length&&/[\d)]$/.test(left))this.insert(k)}
 else if(/^[\d.]$/.test(k)){this.begin();const r=this.range();const value=r?this.input.slice(...r):"";if(!(k==="."&&value.includes("."))&&!(k!=="."&&(value.match(/\d/g)||[]).length>=11)){if(!r&&this.input[this.caret-1]===")")this.insert("×");if(!r&&k===".")this.insert("0");this.insert(k)}}
 if(JSON.stringify(this.snapshot())!==prev){this.undo.push(save);if(this.undo.length>20)this.undo.shift()}return cue}
}
