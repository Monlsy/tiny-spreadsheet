import z from'node:fs';
const{MAKEFUN_INPUT_DIR:f='/input',MAKEFUN_OUTPUT_DIR:g='/output'}=process.env;
const i=v=>typeof v==='string'&&v[0]==='#';
const DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!';
const j=x=>Number.isFinite(x)?x:NU,k=v=>i(v)?v:Math.trunc(v),nn=t=>k(N2(ev(t)));
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_]\w*)|(<>|[<>]=|[-+*/^&=<>%(),]))/g;
function m(s){let q=[];for(let w of s.trim().matchAll(R)){let k=1;while(k<5&&w[k]===undefined)k++;k=k>4?4:k-1;q.push([k,[+w[1],w[2]?.slice(1,-1).replaceAll('""','"'),w[3]?.replaceAll('$',''),w[4]?.toUpperCase(),w[5]][k]]);}return q;}
function n(s){let q=m(s),p=0;
const O=v=>p<q.length&&q[p][0]===4&&q[p][1]===v;
const X=v=>{if(!O(v))throw 0;p++;};
const Y=()=>{let t=q[p++];if(t===undefined)throw 0;
if(t[0]===0||t[0]===1)return[0,t[1]];
if(t[0]===2){let v=t[1].split(':'),a=v[0],b=v[1]||a;return[2,a.charCodeAt(0)-64,+a.slice(1),b.charCodeAt(0)-64,+b.slice(1)];}
if(t[0]===3){if(O('(')){p++;let a=[];for(;!O(')');O(',')&&p++)a.push(E(1));X(')');return[4,t[1],a];}return[0,t[1]==='TRUE'?true:t[1]==='FALSE'?false:NM];}
if(t[0]===4&&t[1]==='('){let z=E(1);X(')');return z;}
throw 0;};
const U=()=>{if(O('-')){p++;return[5,'-',[0,0],U()];}if(O('+')){p++;return U();}let a=Y();for(;O('%');p++)a=[5,'/',a,[0,100]];return a;};
const E=mi=>{let a=U();for(let t=q[p];t&&t[0]===4&&PR[t[1]]>=mi;){let o=t[1];p++;a=[5,o,a,E(PR[o]+1)];t=q[p];}return a;};
let T=E(1);if(p<q.length)throw 0;return T;}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N2=v=>{if(i(v))return v;if(typeof v!=='string')return+v;let m=v.match(NR);return m===null?VL:(m[2]?+m[1]/100:+m[1]);};
const T3=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B2=v=>typeof v==='boolean'?v:i(v)?v:v===null?false:typeof v==='number'?v!==0:(/^true$/i.test(v)?true:/^false$/i.test(v)?false:VL);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cv=(a,b)=>{let x=rk(a)-rk(b);if(x)return x;if(rk(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
let G;
const S=new Set();
const cv2=(c,r)=>{let x=G[r*32+c];if(!x||!x[4])return x?x[6]:null;if(S.has(x))return CI;if(x[6]===undefined){S.add(x);if((x[6]=ev(x[5]))===null)x[6]=0;S.delete(x);}return x[6];};
const rc=t=>t[0]===2?t:null;
const cs=y=>{let o=[];for(let r=y[2];r<=y[4];r++)for(let c=y[1];c<=y[3];c++)o.push(cv2(c,r));return o;};
const nb=a=>{let o=[];for(let t of a){let y=rc(t);if(y!==null){for(let x of S)if(x[1]>=y[1]&&x[1]<=y[3]&&x[2]>=y[2]&&x[2]<=y[4])return CI;for(let v of cs(y)){if(i(v))return v;if(typeof v==='number')o.push(v);}}else{let v=N2(ev(t));if(i(v))return v;o.push(v);}}return o;};
const lk=(v,ls,t)=>{let f=-1;for(let x in ls){let z=ls[x];if(z===null||i(z)||rk(z)-rk(v))continue;let o=cv(z,v);if(t===0){if(o===0)return+x;}else if(t===1?o<=0:o>=0)f=+x;else break;}return f;};
const sd=(a,lf)=>{let t=T3(ev(a[0]));if(i(t))return t;let y=nn(a[1]||[0,1]);if(i(y))return y;return y<0?VL:lf?t.slice(0,y):y===0?'':t.slice(-y);};
const pt=(a,x)=>{let y=nn(a[0]);if(i(y))return y;if(y<61||y>2958465)return NU;let d=new Date((y-25569)*864e5);return d[['getUTCFullYear','getUTCMonth','getUTCDate'][x]]()+(x===1);};
const A2=f=>a=>{let x=nb(a);return i(x)?x:f(x);};
const FN={
SUM:A2(x=>j(x.reduce((a,b)=>a+b,0))),
AVERAGE:A2(x=>x.length?j(x.reduce((a,b)=>a+b,0)/x.length):DV),
MIN:A2(x=>x.length?Math.min(...x):0),
MAX:A2(x=>x.length?Math.max(...x):0),
COUNT:a=>{let y=0;for(let t of a){let z=rc(t);if(z!==null){for(let v of cs(z))if(typeof v==='number')y++;}else{let v=ev(t);if(v!==null&&!i(N2(v)))y++;}}return y;},
IF:a=>{let c=B2(ev(a[0]));if(i(c))return c;return c?ev(a[1]):ev(a[2]||[0,false]);},
VLOOKUP:a=>{let v=ev(a[0]);if(i(v))return v;if(v===null)return NA;let y=rc(a[1]);if(y===null)return VL;let c=nn(a[2]);if(i(c))return c;let ap=B2(ev(a[3]||[0,true]));if(i(ap))return ap;if(c<1)return VL;if(c>y[3]-y[1]+1)return RF;let z=lk(v,cs([2,y[1],y[2],y[1],y[4]]),ap?1:0);return z<0?NA:cv2(y[1]+c-1,y[2]+z);},
INDEX:a=>{let y=rc(a[0]);if(y===null)return VL;let rw=nn(a[1]);if(i(rw))return rw;let cl=nn(a[2]||[0,1]);if(i(cl))return cl;if(a.length<3&&y[2]===y[4]&&y[3]>y[1]){cl=rw;rw=1;}if(rw<1||cl<1)return VL;if(rw>y[4]-y[2]+1||cl>y[3]-y[1]+1)return RF;return cv2(y[1]+cl-1,y[2]+rw-1);},
MATCH:a=>{let v=ev(a[0]);if(i(v))return v;if(v===null)return NA;let y=rc(a[1]);if(y===null)return VL;let t=nn(a[2]||[0,1]);if(i(t))return t;t=Math.sign(t);if(y[2]-y[4]&&y[1]-y[3])return NA;let z=lk(v,cs(y),t);return z<0?NA:z+1;},
CONCAT:a=>{let s2='';for(let t of a){let y=rc(t);for(let v of y!==null?cs(y):[ev(t)]){let x=T3(v);if(i(x))return x;s2+=x;}}return s2;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{let t=T3(ev(a[0]));return i(t)?t:t.length;},
DATE:a=>{let y=a.map(nn);let e=y.find(i);if(e)return e;if(y[0]<1900||y[0]>9999)return NU;let s2=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;return s2<61||s2>2958465?NU:s2;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const bn=(op,a,b)=>{if(op==='&'){let s2=T3(a),t=T3(b);return i(s2)?s2:i(t)?t:s2+t;}if(PR[op]===1){if(i(a))return a;if(i(b))return b;let nz=(v,o)=>v===null?[0,'',false][rk(o)]:v;a=nz(a,b);b=nz(b,a);let o=cv(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}let x=N2(a);if(i(x))return x;let y=N2(b);if(i(y))return y;if(op==='^'&&x===0)return y===0?NU:y<0?DV:0;let r=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:Math.pow(x,y);if(op==='/'&&y===0)return DV;return Number.isNaN(r)?NU:j(r);};
const ev=t=>t[0]===0?t[1]:t[0]===2?t[1]-t[3]||t[2]-t[4]?VL:cv2(t[1],t[2]):t[0]===4?(FN[t[1]]||(()=>NM))(t[2]):bn(t[1],ev(t[2]),ev(t[3]));
const s=x=>x[0]==="'"?x.slice(1):x==='TRUE'?true:x==='FALSE'?false:x==+x?+x:x;
const u=v=>i(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v+'';
function w(text){G=[];for(let line of text.trim().split('\n')){let[r,c]=line.split('\t'),f=c[0]==='=',t;if(f){try{t=n(c.slice(1));}catch{t=[0,VL];}}let x=[r,r.charCodeAt(0)-64,+r.slice(1),c,f,t,f?undefined:s(c)];G[x[2]*32+x[1]]=x;}let o='';for(let x of G)if(x&&x[4])o+=x[0]+'\t'+u(cv2(x[1],x[2]))+'\n';return o;}
for(let id of z.readdirSync(f)){z.mkdirSync(g+'/'+id,{recursive:true});z.writeFileSync(g+'/'+id+'/values.txt',w(z.readFileSync(f+'/'+id+'/workbook.txt','utf8')));}
