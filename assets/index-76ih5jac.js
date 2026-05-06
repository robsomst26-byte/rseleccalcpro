(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const h of a)if(h.type==="childList")for(const f of h.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function n(a){const h={};return a.integrity&&(h.integrity=a.integrity),a.referrerPolicy&&(h.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?h.credentials="include":a.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function s(a){if(a.ep)return;a.ep=!0;const h=n(a);fetch(a.href,h)}})();const Gs=()=>{};var Gi={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kr=function(i){const t=[];let n=0;for(let s=0;s<i.length;s++){let a=i.charCodeAt(s);a<128?t[n++]=a:a<2048?(t[n++]=a>>6|192,t[n++]=a&63|128):(a&64512)===55296&&s+1<i.length&&(i.charCodeAt(s+1)&64512)===56320?(a=65536+((a&1023)<<10)+(i.charCodeAt(++s)&1023),t[n++]=a>>18|240,t[n++]=a>>12&63|128,t[n++]=a>>6&63|128,t[n++]=a&63|128):(t[n++]=a>>12|224,t[n++]=a>>6&63|128,t[n++]=a&63|128)}return t},Ws=function(i){const t=[];let n=0,s=0;for(;n<i.length;){const a=i[n++];if(a<128)t[s++]=String.fromCharCode(a);else if(a>191&&a<224){const h=i[n++];t[s++]=String.fromCharCode((a&31)<<6|h&63)}else if(a>239&&a<365){const h=i[n++],f=i[n++],y=i[n++],b=((a&7)<<18|(h&63)<<12|(f&63)<<6|y&63)-65536;t[s++]=String.fromCharCode(55296+(b>>10)),t[s++]=String.fromCharCode(56320+(b&1023))}else{const h=i[n++],f=i[n++];t[s++]=String.fromCharCode((a&15)<<12|(h&63)<<6|f&63)}}return t.join("")},Dr={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(i,t){if(!Array.isArray(i))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let a=0;a<i.length;a+=3){const h=i[a],f=a+1<i.length,y=f?i[a+1]:0,b=a+2<i.length,S=b?i[a+2]:0,A=h>>2,I=(h&3)<<4|y>>4;let T=(y&15)<<2|S>>6,O=S&63;b||(O=64,f||(T=64)),s.push(n[A],n[I],n[T],n[O])}return s.join("")},encodeString(i,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(i):this.encodeByteArray(kr(i),t)},decodeString(i,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(i):Ws(this.decodeStringToByteArray(i,t))},decodeStringToByteArray(i,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let a=0;a<i.length;){const h=n[i.charAt(a++)],y=a<i.length?n[i.charAt(a)]:0;++a;const S=a<i.length?n[i.charAt(a)]:64;++a;const I=a<i.length?n[i.charAt(a)]:64;if(++a,h==null||y==null||S==null||I==null)throw new zs;const T=h<<2|y>>4;if(s.push(T),S!==64){const O=y<<4&240|S>>2;if(s.push(O),I!==64){const C=S<<6&192|I;s.push(C)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let i=0;i<this.ENCODED_VALS.length;i++)this.byteToCharMap_[i]=this.ENCODED_VALS.charAt(i),this.charToByteMap_[this.byteToCharMap_[i]]=i,this.byteToCharMapWebSafe_[i]=this.ENCODED_VALS_WEBSAFE.charAt(i),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]]=i,i>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)]=i,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)]=i)}}};class zs extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Ks=function(i){const t=kr(i);return Dr.encodeByteArray(t,!0)},Or=function(i){return Ks(i).replace(/\./g,"")},Lr=function(i){try{return Dr.decodeString(i,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xs(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Js=()=>Xs().__FIREBASE_DEFAULTS__,Ys=()=>{if(typeof process>"u"||typeof Gi>"u")return;const i=Gi.__FIREBASE_DEFAULTS__;if(i)return JSON.parse(i)},Qs=()=>{if(typeof document>"u")return;let i;try{i=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=i&&Lr(i[1]);return t&&JSON.parse(t)},Zs=()=>{try{return Gs()||Js()||Ys()||Qs()}catch(i){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${i}`);return}},to=i=>{var t;return(t=Zs())===null||t===void 0?void 0:t[`_${i}`]};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mr(i){try{return(i.startsWith("http://")||i.startsWith("https://")?new URL(i).hostname:i).endsWith(".cloudworkstations.dev")}catch{return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ht(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function eo(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ht())}function no(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function io(){const i=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof i=="object"&&i.id!==void 0}function ro(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function so(){try{return typeof indexedDB=="object"}catch{return!1}}function oo(){return new Promise((i,t)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",a=self.indexedDB.open(s);a.onsuccess=()=>{a.result.close(),n||self.indexedDB.deleteDatabase(s),i(!0)},a.onupgradeneeded=()=>{n=!1},a.onerror=()=>{var h;t(((h=a.error)===null||h===void 0?void 0:h.message)||"")}}catch(n){t(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ao="FirebaseError";class St extends Error{constructor(t,n,s){super(n),this.code=t,this.customData=s,this.name=ao,Object.setPrototypeOf(this,St.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ge.prototype.create)}}class ge{constructor(t,n,s){this.service=t,this.serviceName=n,this.errors=s}create(t,...n){const s=n[0]||{},a=`${this.service}/${t}`,h=this.errors[t],f=h?lo(h,s):"Error",y=`${this.serviceName}: ${f} (${a}).`;return new St(a,y,s)}}function lo(i,t){return i.replace(ho,(n,s)=>{const a=t[s];return a!=null?String(a):`<${s}?>`})}const ho=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ur(i){const t=[];for(const[n,s]of Object.entries(i))Array.isArray(s)?s.forEach(a=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(a))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return t.length?"&"+t.join("&"):""}function co(i,t){const n=new uo(i,t);return n.subscribe.bind(n)}class uo{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(s=>{this.error(s)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,s){let a;if(t===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");fo(t,["next","error","complete"])?a=t:a={next:t,error:n,complete:s},a.next===void 0&&(a.next=An),a.error===void 0&&(a.error=An),a.complete===void 0&&(a.complete=An);const h=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?a.error(this.finalError):a.complete()}catch{}}),this.observers.push(a),h}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function fo(i,t){if(typeof i!="object"||i===null)return!1;for(const n of t)if(n in i&&typeof i[n]=="function")return!0;return!1}function An(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(i){return i&&i._delegate?i._delegate:i}class qt{constructor(t,n,s){this.name=t,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U;(function(i){i[i.DEBUG=0]="DEBUG",i[i.VERBOSE=1]="VERBOSE",i[i.INFO=2]="INFO",i[i.WARN=3]="WARN",i[i.ERROR=4]="ERROR",i[i.SILENT=5]="SILENT"})(U||(U={}));const po={debug:U.DEBUG,verbose:U.VERBOSE,info:U.INFO,warn:U.WARN,error:U.ERROR,silent:U.SILENT},go=U.INFO,mo={[U.DEBUG]:"log",[U.VERBOSE]:"log",[U.INFO]:"info",[U.WARN]:"warn",[U.ERROR]:"error"},vo=(i,t,...n)=>{if(t<i.logLevel)return;const s=new Date().toISOString(),a=mo[t];if(a)console[a](`[${s}]  ${i.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Fn{constructor(t){this.name=t,this._logLevel=go,this._logHandler=vo,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in U))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?po[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,U.DEBUG,...t),this._logHandler(this,U.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,U.VERBOSE,...t),this._logHandler(this,U.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,U.INFO,...t),this._logHandler(this,U.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,U.WARN,...t),this._logHandler(this,U.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,U.ERROR,...t),this._logHandler(this,U.ERROR,...t)}}const yo=(i,t)=>t.some(n=>i instanceof n);let Wi,zi;function _o(){return Wi||(Wi=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function bo(){return zi||(zi=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const xr=new WeakMap,Dn=new WeakMap,Fr=new WeakMap,In=new WeakMap,Vn=new WeakMap;function wo(i){const t=new Promise((n,s)=>{const a=()=>{i.removeEventListener("success",h),i.removeEventListener("error",f)},h=()=>{n(bt(i.result)),a()},f=()=>{s(i.error),a()};i.addEventListener("success",h),i.addEventListener("error",f)});return t.then(n=>{n instanceof IDBCursor&&xr.set(n,i)}).catch(()=>{}),Vn.set(t,i),t}function So(i){if(Dn.has(i))return;const t=new Promise((n,s)=>{const a=()=>{i.removeEventListener("complete",h),i.removeEventListener("error",f),i.removeEventListener("abort",f)},h=()=>{n(),a()},f=()=>{s(i.error||new DOMException("AbortError","AbortError")),a()};i.addEventListener("complete",h),i.addEventListener("error",f),i.addEventListener("abort",f)});Dn.set(i,t)}let On={get(i,t,n){if(i instanceof IDBTransaction){if(t==="done")return Dn.get(i);if(t==="objectStoreNames")return i.objectStoreNames||Fr.get(i);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return bt(i[t])},set(i,t,n){return i[t]=n,!0},has(i,t){return i instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in i}};function Eo(i){On=i(On)}function Ao(i){return i===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const s=i.call(Tn(this),t,...n);return Fr.set(s,t.sort?t.sort():[t]),bt(s)}:bo().includes(i)?function(...t){return i.apply(Tn(this),t),bt(xr.get(this))}:function(...t){return bt(i.apply(Tn(this),t))}}function Io(i){return typeof i=="function"?Ao(i):(i instanceof IDBTransaction&&So(i),yo(i,_o())?new Proxy(i,On):i)}function bt(i){if(i instanceof IDBRequest)return wo(i);if(In.has(i))return In.get(i);const t=Io(i);return t!==i&&(In.set(i,t),Vn.set(t,i)),t}const Tn=i=>Vn.get(i);function To(i,t,{blocked:n,upgrade:s,blocking:a,terminated:h}={}){const f=indexedDB.open(i,t),y=bt(f);return s&&f.addEventListener("upgradeneeded",b=>{s(bt(f.result),b.oldVersion,b.newVersion,bt(f.transaction),b)}),n&&f.addEventListener("blocked",b=>n(b.oldVersion,b.newVersion,b)),y.then(b=>{h&&b.addEventListener("close",()=>h()),a&&b.addEventListener("versionchange",S=>a(S.oldVersion,S.newVersion,S))}).catch(()=>{}),y}const Co=["get","getKey","getAll","getAllKeys","count"],Po=["put","add","delete","clear"],Cn=new Map;function Ki(i,t){if(!(i instanceof IDBDatabase&&!(t in i)&&typeof t=="string"))return;if(Cn.get(t))return Cn.get(t);const n=t.replace(/FromIndex$/,""),s=t!==n,a=Po.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(a||Co.includes(n)))return;const h=async function(f,...y){const b=this.transaction(f,a?"readwrite":"readonly");let S=b.store;return s&&(S=S.index(y.shift())),(await Promise.all([S[n](...y),a&&b.done]))[0]};return Cn.set(t,h),h}Eo(i=>({...i,get:(t,n,s)=>Ki(t,n)||i.get(t,n,s),has:(t,n)=>!!Ki(t,n)||i.has(t,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class No{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ro(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Ro(i){const t=i.getComponent();return(t==null?void 0:t.type)==="VERSION"}const Ln="@firebase/app",Xi="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pt=new Fn("@firebase/app"),ko="@firebase/app-compat",Do="@firebase/analytics-compat",Oo="@firebase/analytics",Lo="@firebase/app-check-compat",Mo="@firebase/app-check",Uo="@firebase/auth",xo="@firebase/auth-compat",Fo="@firebase/database",Vo="@firebase/data-connect",jo="@firebase/database-compat",Bo="@firebase/functions",Ho="@firebase/functions-compat",$o="@firebase/installations",qo="@firebase/installations-compat",Go="@firebase/messaging",Wo="@firebase/messaging-compat",zo="@firebase/performance",Ko="@firebase/performance-compat",Xo="@firebase/remote-config",Jo="@firebase/remote-config-compat",Yo="@firebase/storage",Qo="@firebase/storage-compat",Zo="@firebase/firestore",ta="@firebase/ai",ea="@firebase/firestore-compat",na="firebase",ia="11.10.0",ra={[Ln]:"fire-core",[ko]:"fire-core-compat",[Oo]:"fire-analytics",[Do]:"fire-analytics-compat",[Mo]:"fire-app-check",[Lo]:"fire-app-check-compat",[Uo]:"fire-auth",[xo]:"fire-auth-compat",[Fo]:"fire-rtdb",[Vo]:"fire-data-connect",[jo]:"fire-rtdb-compat",[Bo]:"fire-fn",[Ho]:"fire-fn-compat",[$o]:"fire-iid",[qo]:"fire-iid-compat",[Go]:"fire-fcm",[Wo]:"fire-fcm-compat",[zo]:"fire-perf",[Ko]:"fire-perf-compat",[Xo]:"fire-rc",[Jo]:"fire-rc-compat",[Yo]:"fire-gcs",[Qo]:"fire-gcs-compat",[Zo]:"fire-fst",[ea]:"fire-fst-compat",[ta]:"fire-vertex","fire-js":"fire-js",[na]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sa=new Map,oa=new Map,Ji=new Map;function Yi(i,t){try{i.container.addComponent(t)}catch(n){pt.debug(`Component ${t.name} failed to register with FirebaseApp ${i.name}`,n)}}function Gt(i){const t=i.name;if(Ji.has(t))return pt.debug(`There were multiple attempts to register component ${t}.`),!1;Ji.set(t,i);for(const n of sa.values())Yi(n,i);for(const n of oa.values())Yi(n,i);return!0}function Pt(i){return i==null?!1:i.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aa={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},jn=new ge("app","Firebase",aa);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ke=ia;function wt(i,t,n){var s;let a=(s=ra[i])!==null&&s!==void 0?s:i;n&&(a+=`-${n}`);const h=a.match(/\s|\//),f=t.match(/\s|\//);if(h||f){const y=[`Unable to register library "${a}" with version "${t}":`];h&&y.push(`library name "${a}" contains illegal characters (whitespace or "/")`),h&&f&&y.push("and"),f&&y.push(`version name "${t}" contains illegal characters (whitespace or "/")`),pt.warn(y.join(" "));return}Gt(new qt(`${a}-version`,()=>({library:a,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const la="firebase-heartbeat-database",ha=1,pe="firebase-heartbeat-store";let Pn=null;function Vr(){return Pn||(Pn=To(la,ha,{upgrade:(i,t)=>{switch(t){case 0:try{i.createObjectStore(pe)}catch(n){console.warn(n)}}}}).catch(i=>{throw jn.create("idb-open",{originalErrorMessage:i.message})})),Pn}async function ca(i){try{const n=(await Vr()).transaction(pe),s=await n.objectStore(pe).get(jr(i));return await n.done,s}catch(t){if(t instanceof St)pt.warn(t.message);else{const n=jn.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});pt.warn(n.message)}}}async function Qi(i,t){try{const s=(await Vr()).transaction(pe,"readwrite");await s.objectStore(pe).put(t,jr(i)),await s.done}catch(n){if(n instanceof St)pt.warn(n.message);else{const s=jn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});pt.warn(s.message)}}}function jr(i){return`${i.name}!${i.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ua=1024,da=30;class fa{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new ga(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var t,n;try{const a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),h=Zi();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===h||this._heartbeatsCache.heartbeats.some(f=>f.date===h))return;if(this._heartbeatsCache.heartbeats.push({date:h,agent:a}),this._heartbeatsCache.heartbeats.length>da){const f=ma(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(f,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){pt.warn(s)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Zi(),{heartbeatsToSend:s,unsentEntries:a}=pa(this._heartbeatsCache.heartbeats),h=Or(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,a.length>0?(this._heartbeatsCache.heartbeats=a,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),h}catch(n){return pt.warn(n),""}}}function Zi(){return new Date().toISOString().substring(0,10)}function pa(i,t=ua){const n=[];let s=i.slice();for(const a of i){const h=n.find(f=>f.agent===a.agent);if(h){if(h.dates.push(a.date),tr(n)>t){h.dates.pop();break}}else if(n.push({agent:a.agent,dates:[a.date]}),tr(n)>t){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class ga{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return so()?oo().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await ca(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const a=await this.read();return Qi(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:a.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const a=await this.read();return Qi(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:a.lastSentHeartbeatDate,heartbeats:[...a.heartbeats,...t.heartbeats]})}else return}}function tr(i){return Or(JSON.stringify({version:2,heartbeats:i})).length}function ma(i){if(i.length===0)return-1;let t=0,n=i[0].date;for(let s=1;s<i.length;s++)i[s].date<n&&(n=i[s].date,t=s);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function va(i){Gt(new qt("platform-logger",t=>new No(t),"PRIVATE")),Gt(new qt("heartbeat",t=>new fa(t),"PRIVATE")),wt(Ln,Xi,i),wt(Ln,Xi,"esm2017"),wt("fire-js","")}va("");function Br(i,t){var n={};for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&t.indexOf(s)<0&&(n[s]=i[s]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var a=0,s=Object.getOwnPropertySymbols(i);a<s.length;a++)t.indexOf(s[a])<0&&Object.prototype.propertyIsEnumerable.call(i,s[a])&&(n[s[a]]=i[s[a]]);return n}function Hr(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const ya=Hr,$r=new ge("auth","Firebase",Hr());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const je=new Fn("@firebase/auth");function _a(i,...t){je.logLevel<=U.WARN&&je.warn(`Auth (${Ke}): ${i}`,...t)}function xe(i,...t){je.logLevel<=U.ERROR&&je.error(`Auth (${Ke}): ${i}`,...t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function er(i,...t){throw Bn(i,...t)}function qr(i,...t){return Bn(i,...t)}function Gr(i,t,n){const s=Object.assign(Object.assign({},ya()),{[t]:n});return new ge("auth","Firebase",s).create(t,{appName:i.name})}function Fe(i){return Gr(i,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Bn(i,...t){if(typeof i!="string"){const n=t[0],s=[...t.slice(1)];return s[0]&&(s[0].appName=i.name),i._errorFactory.create(n,...s)}return $r.create(i,...t)}function R(i,t,...n){if(!i)throw Bn(t,...n)}function he(i){const t="INTERNAL ASSERTION FAILED: "+i;throw xe(t),new Error(t)}function Be(i,t){i||he(t)}function ba(){return nr()==="http:"||nr()==="https:"}function nr(){var i;return typeof self<"u"&&((i=self.location)===null||i===void 0?void 0:i.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wa(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(ba()||io()||"connection"in navigator)?navigator.onLine:!0}function Sa(){if(typeof navigator>"u")return null;const i=navigator;return i.languages&&i.languages[0]||i.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class me{constructor(t,n){this.shortDelay=t,this.longDelay=n,Be(n>t,"Short delay should be less than long delay!"),this.isMobile=eo()||ro()}get(){return wa()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ea(i,t){Be(i.emulator,"Emulator should always be set here");const{url:n}=i.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wr{static initialize(t,n,s){this.fetchImpl=t,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;he("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;he("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;he("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Aa={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ia=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ta=new me(3e4,6e4);function zr(i,t){return i.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:i.tenantId}):t}async function Xe(i,t,n,s,a={}){return Kr(i,a,async()=>{let h={},f={};s&&(t==="GET"?f=s:h={body:JSON.stringify(s)});const y=Ur(Object.assign({key:i.config.apiKey},f)).slice(1),b=await i._getAdditionalHeaders();b["Content-Type"]="application/json",i.languageCode&&(b["X-Firebase-Locale"]=i.languageCode);const S=Object.assign({method:t,headers:b},h);return no()||(S.referrerPolicy="no-referrer"),i.emulatorConfig&&Mr(i.emulatorConfig.host)&&(S.credentials="include"),Wr.fetch()(await Xr(i,i.config.apiHost,n,y),S)})}async function Kr(i,t,n){i._canInitEmulator=!1;const s=Object.assign(Object.assign({},Aa),t);try{const a=new Ca(i),h=await Promise.race([n(),a.promise]);a.clearNetworkTimeout();const f=await h.json();if("needConfirmation"in f)throw Le(i,"account-exists-with-different-credential",f);if(h.ok&&!("errorMessage"in f))return f;{const y=h.ok?f.errorMessage:f.error.message,[b,S]=y.split(" : ");if(b==="FEDERATED_USER_ID_ALREADY_LINKED")throw Le(i,"credential-already-in-use",f);if(b==="EMAIL_EXISTS")throw Le(i,"email-already-in-use",f);if(b==="USER_DISABLED")throw Le(i,"user-disabled",f);const A=s[b]||b.toLowerCase().replace(/[_\s]+/g,"-");if(S)throw Gr(i,A,S);er(i,A)}}catch(a){if(a instanceof St)throw a;er(i,"network-request-failed",{message:String(a)})}}async function Xr(i,t,n,s){const a=`${t}${n}?${s}`,h=i,f=h.config.emulator?Ea(i.config,a):`${i.config.apiScheme}://${a}`;return Ia.includes(n)&&(await h._persistenceManagerAvailable,h._getPersistenceType()==="COOKIE")?h._getPersistence()._getFinalTarget(f).toString():f}class Ca{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(qr(this.auth,"network-request-failed")),Ta.get())})}}function Le(i,t,n){const s={appName:i.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const a=qr(i,t,s);return a.customData._tokenResponse=n,a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pa(i,t){return Xe(i,"POST","/v1/accounts:delete",t)}async function He(i,t){return Xe(i,"POST","/v1/accounts:lookup",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(i){if(i)try{const t=new Date(Number(i));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function Na(i,t=!1){const n=ze(i),s=await n.getIdToken(t),a=Jr(s);R(a&&a.exp&&a.auth_time&&a.iat,n.auth,"internal-error");const h=typeof a.firebase=="object"?a.firebase:void 0,f=h==null?void 0:h.sign_in_provider;return{claims:a,token:s,authTime:ce(Nn(a.auth_time)),issuedAtTime:ce(Nn(a.iat)),expirationTime:ce(Nn(a.exp)),signInProvider:f||null,signInSecondFactor:(h==null?void 0:h.sign_in_second_factor)||null}}function Nn(i){return Number(i)*1e3}function Jr(i){const[t,n,s]=i.split(".");if(t===void 0||n===void 0||s===void 0)return xe("JWT malformed, contained fewer than 3 sections"),null;try{const a=Lr(n);return a?JSON.parse(a):(xe("Failed to decode base64 JWT payload"),null)}catch(a){return xe("Caught error parsing JWT payload as JSON",a==null?void 0:a.toString()),null}}function ir(i){const t=Jr(i);return R(t,"internal-error"),R(typeof t.exp<"u","internal-error"),R(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mn(i,t,n=!1){if(n)return t;try{return await t}catch(s){throw s instanceof St&&Ra(s)&&i.auth.currentUser===i&&await i.auth.signOut(),s}}function Ra({code:i}){return i==="auth/user-disabled"||i==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ka{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(t){var n;if(t){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const a=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,a)}}schedule(t=!1){if(!this.isRunning)return;const n=this.getInterval(t);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(t){(t==null?void 0:t.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Un{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=ce(this.lastLoginAt),this.creationTime=ce(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $e(i){var t;const n=i.auth,s=await i.getIdToken(),a=await Mn(i,He(n,{idToken:s}));R(a==null?void 0:a.users.length,n,"internal-error");const h=a.users[0];i._notifyReloadListener(h);const f=!((t=h.providerUserInfo)===null||t===void 0)&&t.length?Yr(h.providerUserInfo):[],y=Oa(i.providerData,f),b=i.isAnonymous,S=!(i.email&&h.passwordHash)&&!(y!=null&&y.length),A=b?S:!1,I={uid:h.localId,displayName:h.displayName||null,photoURL:h.photoUrl||null,email:h.email||null,emailVerified:h.emailVerified||!1,phoneNumber:h.phoneNumber||null,tenantId:h.tenantId||null,providerData:y,metadata:new Un(h.createdAt,h.lastLoginAt),isAnonymous:A};Object.assign(i,I)}async function Da(i){const t=ze(i);await $e(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Oa(i,t){return[...i.filter(s=>!t.some(a=>a.providerId===s.providerId)),...t]}function Yr(i){return i.map(t=>{var{providerId:n}=t,s=Br(t,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function La(i,t){const n=await Kr(i,{},async()=>{const s=Ur({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:a,apiKey:h}=i.config,f=await Xr(i,a,"/v1/token",`key=${h}`),y=await i._getAdditionalHeaders();y["Content-Type"]="application/x-www-form-urlencoded";const b={method:"POST",headers:y,body:s};return i.emulatorConfig&&Mr(i.emulatorConfig.host)&&(b.credentials="include"),Wr.fetch()(f,b)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Ma(i,t){return Xe(i,"POST","/v2/accounts:revokeToken",zr(i,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bt{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){R(t.idToken,"internal-error"),R(typeof t.idToken<"u","internal-error"),R(typeof t.refreshToken<"u","internal-error");const n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):ir(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){R(t.length!==0,"internal-error");const n=ir(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(R(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){const{accessToken:s,refreshToken:a,expiresIn:h}=await La(t,n);this.updateTokensAndExpiration(s,a,Number(h))}updateTokensAndExpiration(t,n,s){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(t,n){const{refreshToken:s,accessToken:a,expirationTime:h}=n,f=new Bt;return s&&(R(typeof s=="string","internal-error",{appName:t}),f.refreshToken=s),a&&(R(typeof a=="string","internal-error",{appName:t}),f.accessToken=a),h&&(R(typeof h=="number","internal-error",{appName:t}),f.expirationTime=h),f}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new Bt,this.toJSON())}_performRefresh(){return he("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _t(i,t){R(typeof i=="string"||typeof i>"u","internal-error",{appName:t})}class at{constructor(t){var{uid:n,auth:s,stsTokenManager:a}=t,h=Br(t,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new ka(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=a,this.accessToken=a.accessToken,this.displayName=h.displayName||null,this.email=h.email||null,this.emailVerified=h.emailVerified||!1,this.phoneNumber=h.phoneNumber||null,this.photoURL=h.photoURL||null,this.isAnonymous=h.isAnonymous||!1,this.tenantId=h.tenantId||null,this.providerData=h.providerData?[...h.providerData]:[],this.metadata=new Un(h.createdAt||void 0,h.lastLoginAt||void 0)}async getIdToken(t){const n=await Mn(this,this.stsTokenManager.getToken(this.auth,t));return R(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(t){return Na(this,t)}reload(){return Da(this)}_assign(t){this!==t&&(R(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>Object.assign({},n)),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){const n=new at(Object.assign(Object.assign({},this),{auth:t,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(t){R(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let s=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),s=!0),n&&await $e(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Pt(this.auth.app))return Promise.reject(Fe(this.auth));const t=await this.getIdToken();return await Mn(this,Pa(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>Object.assign({},t)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){var s,a,h,f,y,b,S,A;const I=(s=n.displayName)!==null&&s!==void 0?s:void 0,T=(a=n.email)!==null&&a!==void 0?a:void 0,O=(h=n.phoneNumber)!==null&&h!==void 0?h:void 0,C=(f=n.photoURL)!==null&&f!==void 0?f:void 0,L=(y=n.tenantId)!==null&&y!==void 0?y:void 0,M=(b=n._redirectEventId)!==null&&b!==void 0?b:void 0,J=(S=n.createdAt)!==null&&S!==void 0?S:void 0,H=(A=n.lastLoginAt)!==null&&A!==void 0?A:void 0,{uid:B,emailVerified:Q,isAnonymous:At,providerData:Y,stsTokenManager:m}=n;R(B&&m,t,"internal-error");const c=Bt.fromJSON(this.name,m);R(typeof B=="string",t,"internal-error"),_t(I,t.name),_t(T,t.name),R(typeof Q=="boolean",t,"internal-error"),R(typeof At=="boolean",t,"internal-error"),_t(O,t.name),_t(C,t.name),_t(L,t.name),_t(M,t.name),_t(J,t.name),_t(H,t.name);const d=new at({uid:B,auth:t,email:T,emailVerified:Q,displayName:I,isAnonymous:At,photoURL:C,phoneNumber:O,tenantId:L,stsTokenManager:c,createdAt:J,lastLoginAt:H});return Y&&Array.isArray(Y)&&(d.providerData=Y.map(p=>Object.assign({},p))),M&&(d._redirectEventId=M),d}static async _fromIdTokenResponse(t,n,s=!1){const a=new Bt;a.updateFromServerResponse(n);const h=new at({uid:n.localId,auth:t,stsTokenManager:a,isAnonymous:s});return await $e(h),h}static async _fromGetAccountInfoResponse(t,n,s){const a=n.users[0];R(a.localId!==void 0,"internal-error");const h=a.providerUserInfo!==void 0?Yr(a.providerUserInfo):[],f=!(a.email&&a.passwordHash)&&!(h!=null&&h.length),y=new Bt;y.updateFromIdToken(s);const b=new at({uid:a.localId,auth:t,stsTokenManager:y,isAnonymous:f}),S={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:h,metadata:new Un(a.createdAt,a.lastLoginAt),isAnonymous:!(a.email&&a.passwordHash)&&!(h!=null&&h.length)};return Object.assign(b,S),b}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rr=new Map;function Rt(i){Be(i instanceof Function,"Expected a class definition");let t=rr.get(i);return t?(Be(t instanceof i,"Instance stored in cache mismatched with class"),t):(t=new i,rr.set(i,t),t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qr{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){const n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}}Qr.type="NONE";const sr=Qr;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rn(i,t,n){return`firebase:${i}:${t}:${n}`}class Ht{constructor(t,n,s){this.persistence=t,this.auth=n,this.userKey=s;const{config:a,name:h}=this.auth;this.fullUserKey=Rn(this.userKey,a.apiKey,h),this.fullPersistenceKey=Rn("persistence",a.apiKey,h),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){const t=await this.persistence._get(this.fullUserKey);if(!t)return null;if(typeof t=="string"){const n=await He(this.auth,{idToken:t}).catch(()=>{});return n?at._fromGetAccountInfoResponse(this.auth,n,t):null}return at._fromJSON(this.auth,t)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(t,n,s="authUser"){if(!n.length)return new Ht(Rt(sr),t,s);const a=(await Promise.all(n.map(async S=>{if(await S._isAvailable())return S}))).filter(S=>S);let h=a[0]||Rt(sr);const f=Rn(s,t.config.apiKey,t.name);let y=null;for(const S of n)try{const A=await S._get(f);if(A){let I;if(typeof A=="string"){const T=await He(t,{idToken:A}).catch(()=>{});if(!T)break;I=await at._fromGetAccountInfoResponse(t,T,A)}else I=at._fromJSON(t,A);S!==h&&(y=I),h=S;break}}catch{}const b=a.filter(S=>S._shouldAllowMigration);return!h._shouldAllowMigration||!b.length?new Ht(h,t,s):(h=b[0],y&&await h._set(f,y.toJSON()),await Promise.all(n.map(async S=>{if(S!==h)try{await S._remove(f)}catch{}})),new Ht(h,t,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function or(i){const t=i.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(Va(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(Ua(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(Ba(t))return"Blackberry";if(Ha(t))return"Webos";if(xa(t))return"Safari";if((t.includes("chrome/")||Fa(t))&&!t.includes("edge/"))return"Chrome";if(ja(t))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=i.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Ua(i=ht()){return/firefox\//i.test(i)}function xa(i=ht()){const t=i.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function Fa(i=ht()){return/crios\//i.test(i)}function Va(i=ht()){return/iemobile/i.test(i)}function ja(i=ht()){return/android/i.test(i)}function Ba(i=ht()){return/blackberry/i.test(i)}function Ha(i=ht()){return/webos/i.test(i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zr(i,t=[]){let n;switch(i){case"Browser":n=or(ht());break;case"Worker":n=`${or(ht())}-${i}`;break;default:n=i}const s=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${Ke}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $a{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){const s=h=>new Promise((f,y)=>{try{const b=t(h);f(b)}catch(b){y(b)}});s.onAbort=n,this.queue.push(s);const a=this.queue.length-1;return()=>{this.queue[a]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const n=[];try{for(const s of this.queue)await s(t),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const a of n)try{a()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qa(i,t={}){return Xe(i,"GET","/v2/passwordPolicy",zr(i,t))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ga=6;class Wa{constructor(t){var n,s,a,h;const f=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=f.minPasswordLength)!==null&&n!==void 0?n:Ga,f.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=f.maxPasswordLength),f.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=f.containsLowercaseCharacter),f.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=f.containsUppercaseCharacter),f.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=f.containsNumericCharacter),f.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=f.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(a=(s=t.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&a!==void 0?a:"",this.forceUpgradeOnSignin=(h=t.forceUpgradeOnSignin)!==null&&h!==void 0?h:!1,this.schemaVersion=t.schemaVersion}validatePassword(t){var n,s,a,h,f,y;const b={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,b),this.validatePasswordCharacterOptions(t,b),b.isValid&&(b.isValid=(n=b.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),b.isValid&&(b.isValid=(s=b.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),b.isValid&&(b.isValid=(a=b.containsLowercaseLetter)!==null&&a!==void 0?a:!0),b.isValid&&(b.isValid=(h=b.containsUppercaseLetter)!==null&&h!==void 0?h:!0),b.isValid&&(b.isValid=(f=b.containsNumericCharacter)!==null&&f!==void 0?f:!0),b.isValid&&(b.isValid=(y=b.containsNonAlphanumericCharacter)!==null&&y!==void 0?y:!0),b}validatePasswordLengthOptions(t,n){const s=this.customStrengthOptions.minPasswordLength,a=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=t.length>=s),a&&(n.meetsMaxPasswordLength=t.length<=a)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let a=0;a<t.length;a++)s=t.charAt(a),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(t,n,s,a,h){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=a)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class za{constructor(t,n,s,a){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=a,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ar(this),this.idTokenSubscription=new ar(this),this.beforeStateQueue=new $a(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=$r,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=a.sdkClientVersion,this._persistenceManagerAvailable=new Promise(h=>this._resolvePersistenceManagerAvailable=h)}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=Rt(n)),this._initializationPromise=this.queue(async()=>{var s,a,h;if(!this._deleted&&(this.persistenceManager=await Ht.create(this,t),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((a=this._popupRedirectResolver)===null||a===void 0)&&a._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((h=this.currentUser)===null||h===void 0?void 0:h.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){this._currentUser._assign(t),await this.currentUser.getIdToken();return}await this._updateCurrentUser(t,!0)}}async initializeCurrentUserFromIdToken(t){try{const n=await He(this,{idToken:t}),s=await at._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){var n;if(Pt(this.app)){const f=this.app.settings.authIdToken;return f?new Promise(y=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(f).then(y,y))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let a=s,h=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const f=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,y=a==null?void 0:a._redirectEventId,b=await this.tryRedirectSignIn(t);(!f||f===y)&&(b!=null&&b.user)&&(a=b.user,h=!0)}if(!a)return this.directlySetCurrentUser(null);if(!a._redirectEventId){if(h)try{await this.beforeStateQueue.runMiddleware(a)}catch(f){a=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(f))}return a?this.reloadAndSetCurrentUserOrClear(a):this.directlySetCurrentUser(null)}return R(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===a._redirectEventId?this.directlySetCurrentUser(a):this.reloadAndSetCurrentUserOrClear(a)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t){try{await $e(t)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(t)}useDeviceLanguage(){this.languageCode=Sa()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if(Pt(this.app))return Promise.reject(Fe(this));const n=t?ze(t):null;return n&&R(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&R(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{await this.directlySetCurrentUser(t),this.notifyAuthListeners()})}async signOut(){return Pt(this.app)?Promise.reject(Fe(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return Pt(this.app)?Promise.reject(Fe(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Rt(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await qa(this),n=new Wa(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(t){this._errorFactory=new ge("auth","Firebase",t())}onAuthStateChanged(t,n,s){return this.registerStateListener(this.authStateSubscription,t,n,s)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,s){return this.registerStateListener(this.idTokenSubscription,t,n,s)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{const s=this.onAuthStateChanged(()=>{s(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Ma(this,s)}}toJSON(){var t;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(t=this._currentUser)===null||t===void 0?void 0:t.toJSON()}}async _setRedirectUser(t,n){const s=await this.getOrInitRedirectPersistenceManager(n);return t===null?s.removeCurrentUser():s.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const n=t&&Rt(t)||this._popupRedirectResolver;R(n,this,"argument-error"),this.redirectPersistenceManager=await Ht.create(this,[Rt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===t?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===t?this.redirectUser:null}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(t=this.currentUser)===null||t===void 0?void 0:t.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,s,a){if(this._deleted)return()=>{};const h=typeof n=="function"?n:n.next.bind(n);let f=!1;const y=this._isInitialized?Promise.resolve():this._initializationPromise;if(R(y,this,"internal-error"),y.then(()=>{f||h(this.currentUser)}),typeof n=="function"){const b=t.addObserver(n,s,a);return()=>{f=!0,b()}}else{const b=t.addObserver(n);return()=>{f=!0,b()}}}async directlySetCurrentUser(t){this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,t?await this.assertedPersistence.setCurrentUser(t):await this.assertedPersistence.removeCurrentUser()}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return R(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=Zr(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var t;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((t=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const a=await this._getAppCheckToken();return a&&(n["X-Firebase-AppCheck"]=a),n}async _getAppCheckToken(){var t;if(Pt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getToken());return n!=null&&n.error&&_a(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Ka(i){return ze(i)}class ar{constructor(t){this.auth=t,this.observer=null,this.addObserver=co(n=>this.observer=n)}get next(){return R(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function Xa(i,t){const n=(t==null?void 0:t.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Rt);t!=null&&t.errorMap&&i._updateErrorMap(t.errorMap),i._initializeWithPersistence(s,t==null?void 0:t.popupRedirectResolver)}new me(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new me(2e3,1e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new me(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new me(5e3,15e3);var lr="@firebase/auth",hr="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ja{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){var t;return this.assertAuthConfigured(),((t=this.auth.currentUser)===null||t===void 0?void 0:t.uid)||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const n=this.auth.onIdTokenChanged(s=>{t((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){R(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ya(i){switch(i){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Qa(i){Gt(new qt("auth",(t,{options:n})=>{const s=t.getProvider("app").getImmediate(),a=t.getProvider("heartbeat"),h=t.getProvider("app-check-internal"),{apiKey:f,authDomain:y}=s.options;R(f&&!f.includes(":"),"invalid-api-key",{appName:s.name});const b={apiKey:f,authDomain:y,clientPlatform:i,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Zr(i)},S=new za(s,a,h,b);return Xa(S,n),S},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,s)=>{t.getProvider("auth-internal").initialize()})),Gt(new qt("auth-internal",t=>{const n=Ka(t.getProvider("auth").getImmediate());return(s=>new Ja(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),wt(lr,hr,Ya(i)),wt(lr,hr,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Za=300;to("authIdTokenMaxAge");Qa("Browser");var cr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Hn;(function(){var i;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(m,c){function d(){}d.prototype=c.prototype,m.D=c.prototype,m.prototype=new d,m.prototype.constructor=m,m.C=function(p,g,_){for(var u=Array(arguments.length-2),ct=2;ct<arguments.length;ct++)u[ct-2]=arguments[ct];return c.prototype[g].apply(p,u)}}function n(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(s,n),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function a(m,c,d){d||(d=0);var p=Array(16);if(typeof c=="string")for(var g=0;16>g;++g)p[g]=c.charCodeAt(d++)|c.charCodeAt(d++)<<8|c.charCodeAt(d++)<<16|c.charCodeAt(d++)<<24;else for(g=0;16>g;++g)p[g]=c[d++]|c[d++]<<8|c[d++]<<16|c[d++]<<24;c=m.g[0],d=m.g[1],g=m.g[2];var _=m.g[3],u=c+(_^d&(g^_))+p[0]+3614090360&4294967295;c=d+(u<<7&4294967295|u>>>25),u=_+(g^c&(d^g))+p[1]+3905402710&4294967295,_=c+(u<<12&4294967295|u>>>20),u=g+(d^_&(c^d))+p[2]+606105819&4294967295,g=_+(u<<17&4294967295|u>>>15),u=d+(c^g&(_^c))+p[3]+3250441966&4294967295,d=g+(u<<22&4294967295|u>>>10),u=c+(_^d&(g^_))+p[4]+4118548399&4294967295,c=d+(u<<7&4294967295|u>>>25),u=_+(g^c&(d^g))+p[5]+1200080426&4294967295,_=c+(u<<12&4294967295|u>>>20),u=g+(d^_&(c^d))+p[6]+2821735955&4294967295,g=_+(u<<17&4294967295|u>>>15),u=d+(c^g&(_^c))+p[7]+4249261313&4294967295,d=g+(u<<22&4294967295|u>>>10),u=c+(_^d&(g^_))+p[8]+1770035416&4294967295,c=d+(u<<7&4294967295|u>>>25),u=_+(g^c&(d^g))+p[9]+2336552879&4294967295,_=c+(u<<12&4294967295|u>>>20),u=g+(d^_&(c^d))+p[10]+4294925233&4294967295,g=_+(u<<17&4294967295|u>>>15),u=d+(c^g&(_^c))+p[11]+2304563134&4294967295,d=g+(u<<22&4294967295|u>>>10),u=c+(_^d&(g^_))+p[12]+1804603682&4294967295,c=d+(u<<7&4294967295|u>>>25),u=_+(g^c&(d^g))+p[13]+4254626195&4294967295,_=c+(u<<12&4294967295|u>>>20),u=g+(d^_&(c^d))+p[14]+2792965006&4294967295,g=_+(u<<17&4294967295|u>>>15),u=d+(c^g&(_^c))+p[15]+1236535329&4294967295,d=g+(u<<22&4294967295|u>>>10),u=c+(g^_&(d^g))+p[1]+4129170786&4294967295,c=d+(u<<5&4294967295|u>>>27),u=_+(d^g&(c^d))+p[6]+3225465664&4294967295,_=c+(u<<9&4294967295|u>>>23),u=g+(c^d&(_^c))+p[11]+643717713&4294967295,g=_+(u<<14&4294967295|u>>>18),u=d+(_^c&(g^_))+p[0]+3921069994&4294967295,d=g+(u<<20&4294967295|u>>>12),u=c+(g^_&(d^g))+p[5]+3593408605&4294967295,c=d+(u<<5&4294967295|u>>>27),u=_+(d^g&(c^d))+p[10]+38016083&4294967295,_=c+(u<<9&4294967295|u>>>23),u=g+(c^d&(_^c))+p[15]+3634488961&4294967295,g=_+(u<<14&4294967295|u>>>18),u=d+(_^c&(g^_))+p[4]+3889429448&4294967295,d=g+(u<<20&4294967295|u>>>12),u=c+(g^_&(d^g))+p[9]+568446438&4294967295,c=d+(u<<5&4294967295|u>>>27),u=_+(d^g&(c^d))+p[14]+3275163606&4294967295,_=c+(u<<9&4294967295|u>>>23),u=g+(c^d&(_^c))+p[3]+4107603335&4294967295,g=_+(u<<14&4294967295|u>>>18),u=d+(_^c&(g^_))+p[8]+1163531501&4294967295,d=g+(u<<20&4294967295|u>>>12),u=c+(g^_&(d^g))+p[13]+2850285829&4294967295,c=d+(u<<5&4294967295|u>>>27),u=_+(d^g&(c^d))+p[2]+4243563512&4294967295,_=c+(u<<9&4294967295|u>>>23),u=g+(c^d&(_^c))+p[7]+1735328473&4294967295,g=_+(u<<14&4294967295|u>>>18),u=d+(_^c&(g^_))+p[12]+2368359562&4294967295,d=g+(u<<20&4294967295|u>>>12),u=c+(d^g^_)+p[5]+4294588738&4294967295,c=d+(u<<4&4294967295|u>>>28),u=_+(c^d^g)+p[8]+2272392833&4294967295,_=c+(u<<11&4294967295|u>>>21),u=g+(_^c^d)+p[11]+1839030562&4294967295,g=_+(u<<16&4294967295|u>>>16),u=d+(g^_^c)+p[14]+4259657740&4294967295,d=g+(u<<23&4294967295|u>>>9),u=c+(d^g^_)+p[1]+2763975236&4294967295,c=d+(u<<4&4294967295|u>>>28),u=_+(c^d^g)+p[4]+1272893353&4294967295,_=c+(u<<11&4294967295|u>>>21),u=g+(_^c^d)+p[7]+4139469664&4294967295,g=_+(u<<16&4294967295|u>>>16),u=d+(g^_^c)+p[10]+3200236656&4294967295,d=g+(u<<23&4294967295|u>>>9),u=c+(d^g^_)+p[13]+681279174&4294967295,c=d+(u<<4&4294967295|u>>>28),u=_+(c^d^g)+p[0]+3936430074&4294967295,_=c+(u<<11&4294967295|u>>>21),u=g+(_^c^d)+p[3]+3572445317&4294967295,g=_+(u<<16&4294967295|u>>>16),u=d+(g^_^c)+p[6]+76029189&4294967295,d=g+(u<<23&4294967295|u>>>9),u=c+(d^g^_)+p[9]+3654602809&4294967295,c=d+(u<<4&4294967295|u>>>28),u=_+(c^d^g)+p[12]+3873151461&4294967295,_=c+(u<<11&4294967295|u>>>21),u=g+(_^c^d)+p[15]+530742520&4294967295,g=_+(u<<16&4294967295|u>>>16),u=d+(g^_^c)+p[2]+3299628645&4294967295,d=g+(u<<23&4294967295|u>>>9),u=c+(g^(d|~_))+p[0]+4096336452&4294967295,c=d+(u<<6&4294967295|u>>>26),u=_+(d^(c|~g))+p[7]+1126891415&4294967295,_=c+(u<<10&4294967295|u>>>22),u=g+(c^(_|~d))+p[14]+2878612391&4294967295,g=_+(u<<15&4294967295|u>>>17),u=d+(_^(g|~c))+p[5]+4237533241&4294967295,d=g+(u<<21&4294967295|u>>>11),u=c+(g^(d|~_))+p[12]+1700485571&4294967295,c=d+(u<<6&4294967295|u>>>26),u=_+(d^(c|~g))+p[3]+2399980690&4294967295,_=c+(u<<10&4294967295|u>>>22),u=g+(c^(_|~d))+p[10]+4293915773&4294967295,g=_+(u<<15&4294967295|u>>>17),u=d+(_^(g|~c))+p[1]+2240044497&4294967295,d=g+(u<<21&4294967295|u>>>11),u=c+(g^(d|~_))+p[8]+1873313359&4294967295,c=d+(u<<6&4294967295|u>>>26),u=_+(d^(c|~g))+p[15]+4264355552&4294967295,_=c+(u<<10&4294967295|u>>>22),u=g+(c^(_|~d))+p[6]+2734768916&4294967295,g=_+(u<<15&4294967295|u>>>17),u=d+(_^(g|~c))+p[13]+1309151649&4294967295,d=g+(u<<21&4294967295|u>>>11),u=c+(g^(d|~_))+p[4]+4149444226&4294967295,c=d+(u<<6&4294967295|u>>>26),u=_+(d^(c|~g))+p[11]+3174756917&4294967295,_=c+(u<<10&4294967295|u>>>22),u=g+(c^(_|~d))+p[2]+718787259&4294967295,g=_+(u<<15&4294967295|u>>>17),u=d+(_^(g|~c))+p[9]+3951481745&4294967295,m.g[0]=m.g[0]+c&4294967295,m.g[1]=m.g[1]+(g+(u<<21&4294967295|u>>>11))&4294967295,m.g[2]=m.g[2]+g&4294967295,m.g[3]=m.g[3]+_&4294967295}s.prototype.u=function(m,c){c===void 0&&(c=m.length);for(var d=c-this.blockSize,p=this.B,g=this.h,_=0;_<c;){if(g==0)for(;_<=d;)a(this,m,_),_+=this.blockSize;if(typeof m=="string"){for(;_<c;)if(p[g++]=m.charCodeAt(_++),g==this.blockSize){a(this,p),g=0;break}}else for(;_<c;)if(p[g++]=m[_++],g==this.blockSize){a(this,p),g=0;break}}this.h=g,this.o+=c},s.prototype.v=function(){var m=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);m[0]=128;for(var c=1;c<m.length-8;++c)m[c]=0;var d=8*this.o;for(c=m.length-8;c<m.length;++c)m[c]=d&255,d/=256;for(this.u(m),m=Array(16),c=d=0;4>c;++c)for(var p=0;32>p;p+=8)m[d++]=this.g[c]>>>p&255;return m};function h(m,c){var d=y;return Object.prototype.hasOwnProperty.call(d,m)?d[m]:d[m]=c(m)}function f(m,c){this.h=c;for(var d=[],p=!0,g=m.length-1;0<=g;g--){var _=m[g]|0;p&&_==c||(d[g]=_,p=!1)}this.g=d}var y={};function b(m){return-128<=m&&128>m?h(m,function(c){return new f([c|0],0>c?-1:0)}):new f([m|0],0>m?-1:0)}function S(m){if(isNaN(m)||!isFinite(m))return I;if(0>m)return M(S(-m));for(var c=[],d=1,p=0;m>=d;p++)c[p]=m/d|0,d*=4294967296;return new f(c,0)}function A(m,c){if(m.length==0)throw Error("number format error: empty string");if(c=c||10,2>c||36<c)throw Error("radix out of range: "+c);if(m.charAt(0)=="-")return M(A(m.substring(1),c));if(0<=m.indexOf("-"))throw Error('number format error: interior "-" character');for(var d=S(Math.pow(c,8)),p=I,g=0;g<m.length;g+=8){var _=Math.min(8,m.length-g),u=parseInt(m.substring(g,g+_),c);8>_?(_=S(Math.pow(c,_)),p=p.j(_).add(S(u))):(p=p.j(d),p=p.add(S(u)))}return p}var I=b(0),T=b(1),O=b(16777216);i=f.prototype,i.m=function(){if(L(this))return-M(this).m();for(var m=0,c=1,d=0;d<this.g.length;d++){var p=this.i(d);m+=(0<=p?p:4294967296+p)*c,c*=4294967296}return m},i.toString=function(m){if(m=m||10,2>m||36<m)throw Error("radix out of range: "+m);if(C(this))return"0";if(L(this))return"-"+M(this).toString(m);for(var c=S(Math.pow(m,6)),d=this,p="";;){var g=Q(d,c).g;d=J(d,g.j(c));var _=((0<d.g.length?d.g[0]:d.h)>>>0).toString(m);if(d=g,C(d))return _+p;for(;6>_.length;)_="0"+_;p=_+p}},i.i=function(m){return 0>m?0:m<this.g.length?this.g[m]:this.h};function C(m){if(m.h!=0)return!1;for(var c=0;c<m.g.length;c++)if(m.g[c]!=0)return!1;return!0}function L(m){return m.h==-1}i.l=function(m){return m=J(this,m),L(m)?-1:C(m)?0:1};function M(m){for(var c=m.g.length,d=[],p=0;p<c;p++)d[p]=~m.g[p];return new f(d,~m.h).add(T)}i.abs=function(){return L(this)?M(this):this},i.add=function(m){for(var c=Math.max(this.g.length,m.g.length),d=[],p=0,g=0;g<=c;g++){var _=p+(this.i(g)&65535)+(m.i(g)&65535),u=(_>>>16)+(this.i(g)>>>16)+(m.i(g)>>>16);p=u>>>16,_&=65535,u&=65535,d[g]=u<<16|_}return new f(d,d[d.length-1]&-2147483648?-1:0)};function J(m,c){return m.add(M(c))}i.j=function(m){if(C(this)||C(m))return I;if(L(this))return L(m)?M(this).j(M(m)):M(M(this).j(m));if(L(m))return M(this.j(M(m)));if(0>this.l(O)&&0>m.l(O))return S(this.m()*m.m());for(var c=this.g.length+m.g.length,d=[],p=0;p<2*c;p++)d[p]=0;for(p=0;p<this.g.length;p++)for(var g=0;g<m.g.length;g++){var _=this.i(p)>>>16,u=this.i(p)&65535,ct=m.i(g)>>>16,Wt=m.i(g)&65535;d[2*p+2*g]+=u*Wt,H(d,2*p+2*g),d[2*p+2*g+1]+=_*Wt,H(d,2*p+2*g+1),d[2*p+2*g+1]+=u*ct,H(d,2*p+2*g+1),d[2*p+2*g+2]+=_*ct,H(d,2*p+2*g+2)}for(p=0;p<c;p++)d[p]=d[2*p+1]<<16|d[2*p];for(p=c;p<2*c;p++)d[p]=0;return new f(d,0)};function H(m,c){for(;(m[c]&65535)!=m[c];)m[c+1]+=m[c]>>>16,m[c]&=65535,c++}function B(m,c){this.g=m,this.h=c}function Q(m,c){if(C(c))throw Error("division by zero");if(C(m))return new B(I,I);if(L(m))return c=Q(M(m),c),new B(M(c.g),M(c.h));if(L(c))return c=Q(m,M(c)),new B(M(c.g),c.h);if(30<m.g.length){if(L(m)||L(c))throw Error("slowDivide_ only works with positive integers.");for(var d=T,p=c;0>=p.l(m);)d=At(d),p=At(p);var g=Y(d,1),_=Y(p,1);for(p=Y(p,2),d=Y(d,2);!C(p);){var u=_.add(p);0>=u.l(m)&&(g=g.add(d),_=u),p=Y(p,1),d=Y(d,1)}return c=J(m,g.j(c)),new B(g,c)}for(g=I;0<=m.l(c);){for(d=Math.max(1,Math.floor(m.m()/c.m())),p=Math.ceil(Math.log(d)/Math.LN2),p=48>=p?1:Math.pow(2,p-48),_=S(d),u=_.j(c);L(u)||0<u.l(m);)d-=p,_=S(d),u=_.j(c);C(_)&&(_=T),g=g.add(_),m=J(m,u)}return new B(g,m)}i.A=function(m){return Q(this,m).h},i.and=function(m){for(var c=Math.max(this.g.length,m.g.length),d=[],p=0;p<c;p++)d[p]=this.i(p)&m.i(p);return new f(d,this.h&m.h)},i.or=function(m){for(var c=Math.max(this.g.length,m.g.length),d=[],p=0;p<c;p++)d[p]=this.i(p)|m.i(p);return new f(d,this.h|m.h)},i.xor=function(m){for(var c=Math.max(this.g.length,m.g.length),d=[],p=0;p<c;p++)d[p]=this.i(p)^m.i(p);return new f(d,this.h^m.h)};function At(m){for(var c=m.g.length+1,d=[],p=0;p<c;p++)d[p]=m.i(p)<<1|m.i(p-1)>>>31;return new f(d,m.h)}function Y(m,c){var d=c>>5;c%=32;for(var p=m.g.length-d,g=[],_=0;_<p;_++)g[_]=0<c?m.i(_+d)>>>c|m.i(_+d+1)<<32-c:m.i(_+d);return new f(g,m.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,f.prototype.add=f.prototype.add,f.prototype.multiply=f.prototype.j,f.prototype.modulo=f.prototype.A,f.prototype.compare=f.prototype.l,f.prototype.toNumber=f.prototype.m,f.prototype.toString=f.prototype.toString,f.prototype.getBits=f.prototype.i,f.fromNumber=S,f.fromString=A,Hn=f}).apply(typeof cr<"u"?cr:typeof self<"u"?self:typeof window<"u"?window:{});var Me=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};(function(){var i,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(e,r,o){return e==Array.prototype||e==Object.prototype||(e[r]=o.value),e};function n(e){e=[typeof globalThis=="object"&&globalThis,e,typeof window=="object"&&window,typeof self=="object"&&self,typeof Me=="object"&&Me];for(var r=0;r<e.length;++r){var o=e[r];if(o&&o.Math==Math)return o}throw Error("Cannot find global object")}var s=n(this);function a(e,r){if(r)t:{var o=s;e=e.split(".");for(var l=0;l<e.length-1;l++){var v=e[l];if(!(v in o))break t;o=o[v]}e=e[e.length-1],l=o[e],r=r(l),r!=l&&r!=null&&t(o,e,{configurable:!0,writable:!0,value:r})}}function h(e,r){e instanceof String&&(e+="");var o=0,l=!1,v={next:function(){if(!l&&o<e.length){var w=o++;return{value:r(w,e[w]),done:!1}}return l=!0,{done:!0,value:void 0}}};return v[Symbol.iterator]=function(){return v},v}a("Array.prototype.values",function(e){return e||function(){return h(this,function(r,o){return o})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var f=f||{},y=this||self;function b(e){var r=typeof e;return r=r!="object"?r:e?Array.isArray(e)?"array":r:"null",r=="array"||r=="object"&&typeof e.length=="number"}function S(e){var r=typeof e;return r=="object"&&e!=null||r=="function"}function A(e,r,o){return e.call.apply(e.bind,arguments)}function I(e,r,o){if(!e)throw Error();if(2<arguments.length){var l=Array.prototype.slice.call(arguments,2);return function(){var v=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(v,l),e.apply(r,v)}}return function(){return e.apply(r,arguments)}}function T(e,r,o){return T=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?A:I,T.apply(null,arguments)}function O(e,r){var o=Array.prototype.slice.call(arguments,1);return function(){var l=o.slice();return l.push.apply(l,arguments),e.apply(this,l)}}function C(e,r){function o(){}o.prototype=r.prototype,e.aa=r.prototype,e.prototype=new o,e.prototype.constructor=e,e.Qb=function(l,v,w){for(var E=Array(arguments.length-2),x=2;x<arguments.length;x++)E[x-2]=arguments[x];return r.prototype[v].apply(l,E)}}function L(e){const r=e.length;if(0<r){const o=Array(r);for(let l=0;l<r;l++)o[l]=e[l];return o}return[]}function M(e,r){for(let o=1;o<arguments.length;o++){const l=arguments[o];if(b(l)){const v=e.length||0,w=l.length||0;e.length=v+w;for(let E=0;E<w;E++)e[v+E]=l[E]}else e.push(l)}}class J{constructor(r,o){this.i=r,this.j=o,this.h=0,this.g=null}get(){let r;return 0<this.h?(this.h--,r=this.g,this.g=r.next,r.next=null):r=this.i(),r}}function H(e){return/^[\s\xa0]*$/.test(e)}function B(){var e=y.navigator;return e&&(e=e.userAgent)?e:""}function Q(e){return Q[" "](e),e}Q[" "]=function(){};var At=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function Y(e,r,o){for(const l in e)r.call(o,e[l],l,e)}function m(e,r){for(const o in e)r.call(void 0,e[o],o,e)}function c(e){const r={};for(const o in e)r[o]=e[o];return r}const d="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function p(e,r){let o,l;for(let v=1;v<arguments.length;v++){l=arguments[v];for(o in l)e[o]=l[o];for(let w=0;w<d.length;w++)o=d[w],Object.prototype.hasOwnProperty.call(l,o)&&(e[o]=l[o])}}function g(e){var r=1;e=e.split(":");const o=[];for(;0<r&&e.length;)o.push(e.shift()),r--;return e.length&&o.push(e.join(":")),o}function _(e){y.setTimeout(()=>{throw e},0)}function u(){var e=Ye;let r=null;return e.g&&(r=e.g,e.g=e.g.next,e.g||(e.h=null),r.next=null),r}class ct{constructor(){this.h=this.g=null}add(r,o){const l=Wt.get();l.set(r,o),this.h?this.h.next=l:this.g=l,this.h=l}}var Wt=new J(()=>new ls,e=>e.reset());class ls{constructor(){this.next=this.g=this.h=null}set(r,o){this.h=r,this.g=o,this.next=null}reset(){this.next=this.g=this.h=null}}let zt,Kt=!1,Ye=new ct,zn=()=>{const e=y.Promise.resolve(void 0);zt=()=>{e.then(hs)}};var hs=()=>{for(var e;e=u();){try{e.h.call(e.g)}catch(o){_(o)}var r=Wt;r.j(e),100>r.h&&(r.h++,e.next=r.g,r.g=e)}Kt=!1};function gt(){this.s=this.s,this.C=this.C}gt.prototype.s=!1,gt.prototype.ma=function(){this.s||(this.s=!0,this.N())},gt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function q(e,r){this.type=e,this.g=this.target=r,this.defaultPrevented=!1}q.prototype.h=function(){this.defaultPrevented=!0};var cs=(function(){if(!y.addEventListener||!Object.defineProperty)return!1;var e=!1,r=Object.defineProperty({},"passive",{get:function(){e=!0}});try{const o=()=>{};y.addEventListener("test",o,r),y.removeEventListener("test",o,r)}catch{}return e})();function Xt(e,r){if(q.call(this,e?e.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,e){var o=this.type=e.type,l=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:null;if(this.target=e.target||e.srcElement,this.g=r,r=e.relatedTarget){if(At){t:{try{Q(r.nodeName);var v=!0;break t}catch{}v=!1}v||(r=null)}}else o=="mouseover"?r=e.fromElement:o=="mouseout"&&(r=e.toElement);this.relatedTarget=r,l?(this.clientX=l.clientX!==void 0?l.clientX:l.pageX,this.clientY=l.clientY!==void 0?l.clientY:l.pageY,this.screenX=l.screenX||0,this.screenY=l.screenY||0):(this.clientX=e.clientX!==void 0?e.clientX:e.pageX,this.clientY=e.clientY!==void 0?e.clientY:e.pageY,this.screenX=e.screenX||0,this.screenY=e.screenY||0),this.button=e.button,this.key=e.key||"",this.ctrlKey=e.ctrlKey,this.altKey=e.altKey,this.shiftKey=e.shiftKey,this.metaKey=e.metaKey,this.pointerId=e.pointerId||0,this.pointerType=typeof e.pointerType=="string"?e.pointerType:us[e.pointerType]||"",this.state=e.state,this.i=e,e.defaultPrevented&&Xt.aa.h.call(this)}}C(Xt,q);var us={2:"touch",3:"pen",4:"mouse"};Xt.prototype.h=function(){Xt.aa.h.call(this);var e=this.i;e.preventDefault?e.preventDefault():e.returnValue=!1};var ye="closure_listenable_"+(1e6*Math.random()|0),ds=0;function fs(e,r,o,l,v){this.listener=e,this.proxy=null,this.src=r,this.type=o,this.capture=!!l,this.ha=v,this.key=++ds,this.da=this.fa=!1}function _e(e){e.da=!0,e.listener=null,e.proxy=null,e.src=null,e.ha=null}function be(e){this.src=e,this.g={},this.h=0}be.prototype.add=function(e,r,o,l,v){var w=e.toString();e=this.g[w],e||(e=this.g[w]=[],this.h++);var E=Ze(e,r,l,v);return-1<E?(r=e[E],o||(r.fa=!1)):(r=new fs(r,this.src,w,!!l,v),r.fa=o,e.push(r)),r};function Qe(e,r){var o=r.type;if(o in e.g){var l=e.g[o],v=Array.prototype.indexOf.call(l,r,void 0),w;(w=0<=v)&&Array.prototype.splice.call(l,v,1),w&&(_e(r),e.g[o].length==0&&(delete e.g[o],e.h--))}}function Ze(e,r,o,l){for(var v=0;v<e.length;++v){var w=e[v];if(!w.da&&w.listener==r&&w.capture==!!o&&w.ha==l)return v}return-1}var tn="closure_lm_"+(1e6*Math.random()|0),en={};function Kn(e,r,o,l,v){if(Array.isArray(r)){for(var w=0;w<r.length;w++)Kn(e,r[w],o,l,v);return null}return o=Yn(o),e&&e[ye]?e.K(r,o,S(l)?!!l.capture:!1,v):ps(e,r,o,!1,l,v)}function ps(e,r,o,l,v,w){if(!r)throw Error("Invalid event type");var E=S(v)?!!v.capture:!!v,x=rn(e);if(x||(e[tn]=x=new be(e)),o=x.add(r,o,l,E,w),o.proxy)return o;if(l=gs(),o.proxy=l,l.src=e,l.listener=o,e.addEventListener)cs||(v=E),v===void 0&&(v=!1),e.addEventListener(r.toString(),l,v);else if(e.attachEvent)e.attachEvent(Jn(r.toString()),l);else if(e.addListener&&e.removeListener)e.addListener(l);else throw Error("addEventListener and attachEvent are unavailable.");return o}function gs(){function e(o){return r.call(e.src,e.listener,o)}const r=ms;return e}function Xn(e,r,o,l,v){if(Array.isArray(r))for(var w=0;w<r.length;w++)Xn(e,r[w],o,l,v);else l=S(l)?!!l.capture:!!l,o=Yn(o),e&&e[ye]?(e=e.i,r=String(r).toString(),r in e.g&&(w=e.g[r],o=Ze(w,o,l,v),-1<o&&(_e(w[o]),Array.prototype.splice.call(w,o,1),w.length==0&&(delete e.g[r],e.h--)))):e&&(e=rn(e))&&(r=e.g[r.toString()],e=-1,r&&(e=Ze(r,o,l,v)),(o=-1<e?r[e]:null)&&nn(o))}function nn(e){if(typeof e!="number"&&e&&!e.da){var r=e.src;if(r&&r[ye])Qe(r.i,e);else{var o=e.type,l=e.proxy;r.removeEventListener?r.removeEventListener(o,l,e.capture):r.detachEvent?r.detachEvent(Jn(o),l):r.addListener&&r.removeListener&&r.removeListener(l),(o=rn(r))?(Qe(o,e),o.h==0&&(o.src=null,r[tn]=null)):_e(e)}}}function Jn(e){return e in en?en[e]:en[e]="on"+e}function ms(e,r){if(e.da)e=!0;else{r=new Xt(r,this);var o=e.listener,l=e.ha||e.src;e.fa&&nn(e),e=o.call(l,r)}return e}function rn(e){return e=e[tn],e instanceof be?e:null}var sn="__closure_events_fn_"+(1e9*Math.random()>>>0);function Yn(e){return typeof e=="function"?e:(e[sn]||(e[sn]=function(r){return e.handleEvent(r)}),e[sn])}function G(){gt.call(this),this.i=new be(this),this.M=this,this.F=null}C(G,gt),G.prototype[ye]=!0,G.prototype.removeEventListener=function(e,r,o,l){Xn(this,e,r,o,l)};function K(e,r){var o,l=e.F;if(l)for(o=[];l;l=l.F)o.push(l);if(e=e.M,l=r.type||r,typeof r=="string")r=new q(r,e);else if(r instanceof q)r.target=r.target||e;else{var v=r;r=new q(l,e),p(r,v)}if(v=!0,o)for(var w=o.length-1;0<=w;w--){var E=r.g=o[w];v=we(E,l,!0,r)&&v}if(E=r.g=e,v=we(E,l,!0,r)&&v,v=we(E,l,!1,r)&&v,o)for(w=0;w<o.length;w++)E=r.g=o[w],v=we(E,l,!1,r)&&v}G.prototype.N=function(){if(G.aa.N.call(this),this.i){var e=this.i,r;for(r in e.g){for(var o=e.g[r],l=0;l<o.length;l++)_e(o[l]);delete e.g[r],e.h--}}this.F=null},G.prototype.K=function(e,r,o,l){return this.i.add(String(e),r,!1,o,l)},G.prototype.L=function(e,r,o,l){return this.i.add(String(e),r,!0,o,l)};function we(e,r,o,l){if(r=e.i.g[String(r)],!r)return!0;r=r.concat();for(var v=!0,w=0;w<r.length;++w){var E=r[w];if(E&&!E.da&&E.capture==o){var x=E.listener,$=E.ha||E.src;E.fa&&Qe(e.i,E),v=x.call($,l)!==!1&&v}}return v&&!l.defaultPrevented}function Qn(e,r,o){if(typeof e=="function")o&&(e=T(e,o));else if(e&&typeof e.handleEvent=="function")e=T(e.handleEvent,e);else throw Error("Invalid listener argument");return 2147483647<Number(r)?-1:y.setTimeout(e,r||0)}function Zn(e){e.g=Qn(()=>{e.g=null,e.i&&(e.i=!1,Zn(e))},e.l);const r=e.h;e.h=null,e.m.apply(null,r)}class vs extends gt{constructor(r,o){super(),this.m=r,this.l=o,this.h=null,this.i=!1,this.g=null}j(r){this.h=arguments,this.g?this.i=!0:Zn(this)}N(){super.N(),this.g&&(y.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Jt(e){gt.call(this),this.h=e,this.g={}}C(Jt,gt);var ti=[];function ei(e){Y(e.g,function(r,o){this.g.hasOwnProperty(o)&&nn(r)},e),e.g={}}Jt.prototype.N=function(){Jt.aa.N.call(this),ei(this)},Jt.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var on=y.JSON.stringify,ys=y.JSON.parse,_s=class{stringify(e){return y.JSON.stringify(e,void 0)}parse(e){return y.JSON.parse(e,void 0)}};function an(){}an.prototype.h=null;function ni(e){return e.h||(e.h=e.i())}function bs(){}var Yt={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ln(){q.call(this,"d")}C(ln,q);function hn(){q.call(this,"c")}C(hn,q);var Ut={},ii=null;function cn(){return ii=ii||new G}Ut.La="serverreachability";function ri(e){q.call(this,Ut.La,e)}C(ri,q);function Qt(e){const r=cn();K(r,new ri(r))}Ut.STAT_EVENT="statevent";function si(e,r){q.call(this,Ut.STAT_EVENT,e),this.stat=r}C(si,q);function X(e){const r=cn();K(r,new si(r,e))}Ut.Ma="timingevent";function oi(e,r){q.call(this,Ut.Ma,e),this.size=r}C(oi,q);function Zt(e,r){if(typeof e!="function")throw Error("Fn must not be null and must be a function");return y.setTimeout(function(){e()},r)}function te(){this.g=!0}te.prototype.xa=function(){this.g=!1};function ws(e,r,o,l,v,w){e.info(function(){if(e.g)if(w)for(var E="",x=w.split("&"),$=0;$<x.length;$++){var N=x[$].split("=");if(1<N.length){var W=N[0];N=N[1];var z=W.split("_");E=2<=z.length&&z[1]=="type"?E+(W+"="+N+"&"):E+(W+"=redacted&")}}else E=null;else E=w;return"XMLHTTP REQ ("+l+") [attempt "+v+"]: "+r+`
`+o+`
`+E})}function Ss(e,r,o,l,v,w,E){e.info(function(){return"XMLHTTP RESP ("+l+") [ attempt "+v+"]: "+r+`
`+o+`
`+w+" "+E})}function xt(e,r,o,l){e.info(function(){return"XMLHTTP TEXT ("+r+"): "+As(e,o)+(l?" "+l:"")})}function Es(e,r){e.info(function(){return"TIMEOUT: "+r})}te.prototype.info=function(){};function As(e,r){if(!e.g)return r;if(!r)return null;try{var o=JSON.parse(r);if(o){for(e=0;e<o.length;e++)if(Array.isArray(o[e])){var l=o[e];if(!(2>l.length)){var v=l[1];if(Array.isArray(v)&&!(1>v.length)){var w=v[0];if(w!="noop"&&w!="stop"&&w!="close")for(var E=1;E<v.length;E++)v[E]=""}}}}return on(o)}catch{return r}}var un={NO_ERROR:0,TIMEOUT:8},Is={},dn;function Se(){}C(Se,an),Se.prototype.g=function(){return new XMLHttpRequest},Se.prototype.i=function(){return{}},dn=new Se;function mt(e,r,o,l){this.j=e,this.i=r,this.l=o,this.R=l||1,this.U=new Jt(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ai}function ai(){this.i=null,this.g="",this.h=!1}var li={},fn={};function pn(e,r,o){e.L=1,e.v=Te(ut(r)),e.m=o,e.P=!0,hi(e,null)}function hi(e,r){e.F=Date.now(),Ee(e),e.A=ut(e.v);var o=e.A,l=e.R;Array.isArray(l)||(l=[String(l)]),Ei(o.i,"t",l),e.C=0,o=e.j.J,e.h=new ai,e.g=Bi(e.j,o?r:null,!e.m),0<e.O&&(e.M=new vs(T(e.Y,e,e.g),e.O)),r=e.U,o=e.g,l=e.ca;var v="readystatechange";Array.isArray(v)||(v&&(ti[0]=v.toString()),v=ti);for(var w=0;w<v.length;w++){var E=Kn(o,v[w],l||r.handleEvent,!1,r.h||r);if(!E)break;r.g[E.key]=E}r=e.H?c(e.H):{},e.m?(e.u||(e.u="POST"),r["Content-Type"]="application/x-www-form-urlencoded",e.g.ea(e.A,e.u,e.m,r)):(e.u="GET",e.g.ea(e.A,e.u,null,r)),Qt(),ws(e.i,e.u,e.A,e.l,e.R,e.m)}mt.prototype.ca=function(e){e=e.target;const r=this.M;r&&dt(e)==3?r.j():this.Y(e)},mt.prototype.Y=function(e){try{if(e==this.g)t:{const z=dt(this.g);var r=this.g.Ba();const jt=this.g.Z();if(!(3>z)&&(z!=3||this.g&&(this.h.h||this.g.oa()||Ri(this.g)))){this.J||z!=4||r==7||(r==8||0>=jt?Qt(3):Qt(2)),gn(this);var o=this.g.Z();this.X=o;e:if(ci(this)){var l=Ri(this.g);e="";var v=l.length,w=dt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){It(this),ee(this);var E="";break e}this.h.i=new y.TextDecoder}for(r=0;r<v;r++)this.h.h=!0,e+=this.h.i.decode(l[r],{stream:!(w&&r==v-1)});l.length=0,this.h.g+=e,this.C=0,E=this.h.g}else E=this.g.oa();if(this.o=o==200,Ss(this.i,this.u,this.A,this.l,this.R,z,o),this.o){if(this.T&&!this.K){e:{if(this.g){var x,$=this.g;if((x=$.g?$.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!H(x)){var N=x;break e}}N=null}if(o=N)xt(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,mn(this,o);else{this.o=!1,this.s=3,X(12),It(this),ee(this);break t}}if(this.P){o=!0;let et;for(;!this.J&&this.C<E.length;)if(et=Ts(this,E),et==fn){z==4&&(this.s=4,X(14),o=!1),xt(this.i,this.l,null,"[Incomplete Response]");break}else if(et==li){this.s=4,X(15),xt(this.i,this.l,E,"[Invalid Chunk]"),o=!1;break}else xt(this.i,this.l,et,null),mn(this,et);if(ci(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),z!=4||E.length!=0||this.h.h||(this.s=1,X(16),o=!1),this.o=this.o&&o,!o)xt(this.i,this.l,E,"[Invalid Chunked Response]"),It(this),ee(this);else if(0<E.length&&!this.W){this.W=!0;var W=this.j;W.g==this&&W.ba&&!W.M&&(W.j.info("Great, no buffering proxy detected. Bytes received: "+E.length),Sn(W),W.M=!0,X(11))}}else xt(this.i,this.l,E,null),mn(this,E);z==4&&It(this),this.o&&!this.J&&(z==4?xi(this.j,this):(this.o=!1,Ee(this)))}else $s(this.g),o==400&&0<E.indexOf("Unknown SID")?(this.s=3,X(12)):(this.s=0,X(13)),It(this),ee(this)}}}catch{}finally{}};function ci(e){return e.g?e.u=="GET"&&e.L!=2&&e.j.Ca:!1}function Ts(e,r){var o=e.C,l=r.indexOf(`
`,o);return l==-1?fn:(o=Number(r.substring(o,l)),isNaN(o)?li:(l+=1,l+o>r.length?fn:(r=r.slice(l,l+o),e.C=l+o,r)))}mt.prototype.cancel=function(){this.J=!0,It(this)};function Ee(e){e.S=Date.now()+e.I,ui(e,e.I)}function ui(e,r){if(e.B!=null)throw Error("WatchDog timer not null");e.B=Zt(T(e.ba,e),r)}function gn(e){e.B&&(y.clearTimeout(e.B),e.B=null)}mt.prototype.ba=function(){this.B=null;const e=Date.now();0<=e-this.S?(Es(this.i,this.A),this.L!=2&&(Qt(),X(17)),It(this),this.s=2,ee(this)):ui(this,this.S-e)};function ee(e){e.j.G==0||e.J||xi(e.j,e)}function It(e){gn(e);var r=e.M;r&&typeof r.ma=="function"&&r.ma(),e.M=null,ei(e.U),e.g&&(r=e.g,e.g=null,r.abort(),r.ma())}function mn(e,r){try{var o=e.j;if(o.G!=0&&(o.g==e||vn(o.h,e))){if(!e.K&&vn(o.h,e)&&o.G==3){try{var l=o.Da.g.parse(r)}catch{l=null}if(Array.isArray(l)&&l.length==3){var v=l;if(v[0]==0){t:if(!o.u){if(o.g)if(o.g.F+3e3<e.F)De(o),Re(o);else break t;wn(o),X(18)}}else o.za=v[1],0<o.za-o.T&&37500>v[2]&&o.F&&o.v==0&&!o.C&&(o.C=Zt(T(o.Za,o),6e3));if(1>=pi(o.h)&&o.ca){try{o.ca()}catch{}o.ca=void 0}}else Ct(o,11)}else if((e.K||o.g==e)&&De(o),!H(r))for(v=o.Da.g.parse(r),r=0;r<v.length;r++){let N=v[r];if(o.T=N[0],N=N[1],o.G==2)if(N[0]=="c"){o.K=N[1],o.ia=N[2];const W=N[3];W!=null&&(o.la=W,o.j.info("VER="+o.la));const z=N[4];z!=null&&(o.Aa=z,o.j.info("SVER="+o.Aa));const jt=N[5];jt!=null&&typeof jt=="number"&&0<jt&&(l=1.5*jt,o.L=l,o.j.info("backChannelRequestTimeoutMs_="+l)),l=o;const et=e.g;if(et){const Oe=et.g?et.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Oe){var w=l.h;w.g||Oe.indexOf("spdy")==-1&&Oe.indexOf("quic")==-1&&Oe.indexOf("h2")==-1||(w.j=w.l,w.g=new Set,w.h&&(yn(w,w.h),w.h=null))}if(l.D){const En=et.g?et.g.getResponseHeader("X-HTTP-Session-Id"):null;En&&(l.ya=En,F(l.I,l.D,En))}}o.G=3,o.l&&o.l.ua(),o.ba&&(o.R=Date.now()-e.F,o.j.info("Handshake RTT: "+o.R+"ms")),l=o;var E=e;if(l.qa=ji(l,l.J?l.ia:null,l.W),E.K){gi(l.h,E);var x=E,$=l.L;$&&(x.I=$),x.B&&(gn(x),Ee(x)),l.g=E}else Mi(l);0<o.i.length&&ke(o)}else N[0]!="stop"&&N[0]!="close"||Ct(o,7);else o.G==3&&(N[0]=="stop"||N[0]=="close"?N[0]=="stop"?Ct(o,7):bn(o):N[0]!="noop"&&o.l&&o.l.ta(N),o.v=0)}}Qt(4)}catch{}}var Cs=class{constructor(e,r){this.g=e,this.map=r}};function di(e){this.l=e||10,y.PerformanceNavigationTiming?(e=y.performance.getEntriesByType("navigation"),e=0<e.length&&(e[0].nextHopProtocol=="hq"||e[0].nextHopProtocol=="h2")):e=!!(y.chrome&&y.chrome.loadTimes&&y.chrome.loadTimes()&&y.chrome.loadTimes().wasFetchedViaSpdy),this.j=e?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function fi(e){return e.h?!0:e.g?e.g.size>=e.j:!1}function pi(e){return e.h?1:e.g?e.g.size:0}function vn(e,r){return e.h?e.h==r:e.g?e.g.has(r):!1}function yn(e,r){e.g?e.g.add(r):e.h=r}function gi(e,r){e.h&&e.h==r?e.h=null:e.g&&e.g.has(r)&&e.g.delete(r)}di.prototype.cancel=function(){if(this.i=mi(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const e of this.g.values())e.cancel();this.g.clear()}};function mi(e){if(e.h!=null)return e.i.concat(e.h.D);if(e.g!=null&&e.g.size!==0){let r=e.i;for(const o of e.g.values())r=r.concat(o.D);return r}return L(e.i)}function Ps(e){if(e.V&&typeof e.V=="function")return e.V();if(typeof Map<"u"&&e instanceof Map||typeof Set<"u"&&e instanceof Set)return Array.from(e.values());if(typeof e=="string")return e.split("");if(b(e)){for(var r=[],o=e.length,l=0;l<o;l++)r.push(e[l]);return r}r=[],o=0;for(l in e)r[o++]=e[l];return r}function Ns(e){if(e.na&&typeof e.na=="function")return e.na();if(!e.V||typeof e.V!="function"){if(typeof Map<"u"&&e instanceof Map)return Array.from(e.keys());if(!(typeof Set<"u"&&e instanceof Set)){if(b(e)||typeof e=="string"){var r=[];e=e.length;for(var o=0;o<e;o++)r.push(o);return r}r=[],o=0;for(const l in e)r[o++]=l;return r}}}function vi(e,r){if(e.forEach&&typeof e.forEach=="function")e.forEach(r,void 0);else if(b(e)||typeof e=="string")Array.prototype.forEach.call(e,r,void 0);else for(var o=Ns(e),l=Ps(e),v=l.length,w=0;w<v;w++)r.call(void 0,l[w],o&&o[w],e)}var yi=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Rs(e,r){if(e){e=e.split("&");for(var o=0;o<e.length;o++){var l=e[o].indexOf("="),v=null;if(0<=l){var w=e[o].substring(0,l);v=e[o].substring(l+1)}else w=e[o];r(w,v?decodeURIComponent(v.replace(/\+/g," ")):"")}}}function Tt(e){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,e instanceof Tt){this.h=e.h,Ae(this,e.j),this.o=e.o,this.g=e.g,Ie(this,e.s),this.l=e.l;var r=e.i,o=new re;o.i=r.i,r.g&&(o.g=new Map(r.g),o.h=r.h),_i(this,o),this.m=e.m}else e&&(r=String(e).match(yi))?(this.h=!1,Ae(this,r[1]||"",!0),this.o=ne(r[2]||""),this.g=ne(r[3]||"",!0),Ie(this,r[4]),this.l=ne(r[5]||"",!0),_i(this,r[6]||"",!0),this.m=ne(r[7]||"")):(this.h=!1,this.i=new re(null,this.h))}Tt.prototype.toString=function(){var e=[],r=this.j;r&&e.push(ie(r,bi,!0),":");var o=this.g;return(o||r=="file")&&(e.push("//"),(r=this.o)&&e.push(ie(r,bi,!0),"@"),e.push(encodeURIComponent(String(o)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o=this.s,o!=null&&e.push(":",String(o))),(o=this.l)&&(this.g&&o.charAt(0)!="/"&&e.push("/"),e.push(ie(o,o.charAt(0)=="/"?Os:Ds,!0))),(o=this.i.toString())&&e.push("?",o),(o=this.m)&&e.push("#",ie(o,Ms)),e.join("")};function ut(e){return new Tt(e)}function Ae(e,r,o){e.j=o?ne(r,!0):r,e.j&&(e.j=e.j.replace(/:$/,""))}function Ie(e,r){if(r){if(r=Number(r),isNaN(r)||0>r)throw Error("Bad port number "+r);e.s=r}else e.s=null}function _i(e,r,o){r instanceof re?(e.i=r,Us(e.i,e.h)):(o||(r=ie(r,Ls)),e.i=new re(r,e.h))}function F(e,r,o){e.i.set(r,o)}function Te(e){return F(e,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),e}function ne(e,r){return e?r?decodeURI(e.replace(/%25/g,"%2525")):decodeURIComponent(e):""}function ie(e,r,o){return typeof e=="string"?(e=encodeURI(e).replace(r,ks),o&&(e=e.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),e):null}function ks(e){return e=e.charCodeAt(0),"%"+(e>>4&15).toString(16)+(e&15).toString(16)}var bi=/[#\/\?@]/g,Ds=/[#\?:]/g,Os=/[#\?]/g,Ls=/[#\?@]/g,Ms=/#/g;function re(e,r){this.h=this.g=null,this.i=e||null,this.j=!!r}function vt(e){e.g||(e.g=new Map,e.h=0,e.i&&Rs(e.i,function(r,o){e.add(decodeURIComponent(r.replace(/\+/g," ")),o)}))}i=re.prototype,i.add=function(e,r){vt(this),this.i=null,e=Ft(this,e);var o=this.g.get(e);return o||this.g.set(e,o=[]),o.push(r),this.h+=1,this};function wi(e,r){vt(e),r=Ft(e,r),e.g.has(r)&&(e.i=null,e.h-=e.g.get(r).length,e.g.delete(r))}function Si(e,r){return vt(e),r=Ft(e,r),e.g.has(r)}i.forEach=function(e,r){vt(this),this.g.forEach(function(o,l){o.forEach(function(v){e.call(r,v,l,this)},this)},this)},i.na=function(){vt(this);const e=Array.from(this.g.values()),r=Array.from(this.g.keys()),o=[];for(let l=0;l<r.length;l++){const v=e[l];for(let w=0;w<v.length;w++)o.push(r[l])}return o},i.V=function(e){vt(this);let r=[];if(typeof e=="string")Si(this,e)&&(r=r.concat(this.g.get(Ft(this,e))));else{e=Array.from(this.g.values());for(let o=0;o<e.length;o++)r=r.concat(e[o])}return r},i.set=function(e,r){return vt(this),this.i=null,e=Ft(this,e),Si(this,e)&&(this.h-=this.g.get(e).length),this.g.set(e,[r]),this.h+=1,this},i.get=function(e,r){return e?(e=this.V(e),0<e.length?String(e[0]):r):r};function Ei(e,r,o){wi(e,r),0<o.length&&(e.i=null,e.g.set(Ft(e,r),L(o)),e.h+=o.length)}i.toString=function(){if(this.i)return this.i;if(!this.g)return"";const e=[],r=Array.from(this.g.keys());for(var o=0;o<r.length;o++){var l=r[o];const w=encodeURIComponent(String(l)),E=this.V(l);for(l=0;l<E.length;l++){var v=w;E[l]!==""&&(v+="="+encodeURIComponent(String(E[l]))),e.push(v)}}return this.i=e.join("&")};function Ft(e,r){return r=String(r),e.j&&(r=r.toLowerCase()),r}function Us(e,r){r&&!e.j&&(vt(e),e.i=null,e.g.forEach(function(o,l){var v=l.toLowerCase();l!=v&&(wi(this,l),Ei(this,v,o))},e)),e.j=r}function xs(e,r){const o=new te;if(y.Image){const l=new Image;l.onload=O(yt,o,"TestLoadImage: loaded",!0,r,l),l.onerror=O(yt,o,"TestLoadImage: error",!1,r,l),l.onabort=O(yt,o,"TestLoadImage: abort",!1,r,l),l.ontimeout=O(yt,o,"TestLoadImage: timeout",!1,r,l),y.setTimeout(function(){l.ontimeout&&l.ontimeout()},1e4),l.src=e}else r(!1)}function Fs(e,r){const o=new te,l=new AbortController,v=setTimeout(()=>{l.abort(),yt(o,"TestPingServer: timeout",!1,r)},1e4);fetch(e,{signal:l.signal}).then(w=>{clearTimeout(v),w.ok?yt(o,"TestPingServer: ok",!0,r):yt(o,"TestPingServer: server error",!1,r)}).catch(()=>{clearTimeout(v),yt(o,"TestPingServer: error",!1,r)})}function yt(e,r,o,l,v){try{v&&(v.onload=null,v.onerror=null,v.onabort=null,v.ontimeout=null),l(o)}catch{}}function Vs(){this.g=new _s}function js(e,r,o){const l=o||"";try{vi(e,function(v,w){let E=v;S(v)&&(E=on(v)),r.push(l+w+"="+encodeURIComponent(E))})}catch(v){throw r.push(l+"type="+encodeURIComponent("_badmap")),v}}function Ce(e){this.l=e.Ub||null,this.j=e.eb||!1}C(Ce,an),Ce.prototype.g=function(){return new Pe(this.l,this.j)},Ce.prototype.i=(function(e){return function(){return e}})({});function Pe(e,r){G.call(this),this.D=e,this.o=r,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(Pe,G),i=Pe.prototype,i.open=function(e,r){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=e,this.A=r,this.readyState=1,oe(this)},i.send=function(e){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const r={headers:this.u,method:this.B,credentials:this.m,cache:void 0};e&&(r.body=e),(this.D||y).fetch(new Request(this.A,r)).then(this.Sa.bind(this),this.ga.bind(this))},i.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,se(this)),this.readyState=0},i.Sa=function(e){if(this.g&&(this.l=e,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=e.headers,this.readyState=2,oe(this)),this.g&&(this.readyState=3,oe(this),this.g)))if(this.responseType==="arraybuffer")e.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof y.ReadableStream<"u"&&"body"in e){if(this.j=e.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ai(this)}else e.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ai(e){e.j.read().then(e.Pa.bind(e)).catch(e.ga.bind(e))}i.Pa=function(e){if(this.g){if(this.o&&e.value)this.response.push(e.value);else if(!this.o){var r=e.value?e.value:new Uint8Array(0);(r=this.v.decode(r,{stream:!e.done}))&&(this.response=this.responseText+=r)}e.done?se(this):oe(this),this.readyState==3&&Ai(this)}},i.Ra=function(e){this.g&&(this.response=this.responseText=e,se(this))},i.Qa=function(e){this.g&&(this.response=e,se(this))},i.ga=function(){this.g&&se(this)};function se(e){e.readyState=4,e.l=null,e.j=null,e.v=null,oe(e)}i.setRequestHeader=function(e,r){this.u.append(e,r)},i.getResponseHeader=function(e){return this.h&&this.h.get(e.toLowerCase())||""},i.getAllResponseHeaders=function(){if(!this.h)return"";const e=[],r=this.h.entries();for(var o=r.next();!o.done;)o=o.value,e.push(o[0]+": "+o[1]),o=r.next();return e.join(`\r
`)};function oe(e){e.onreadystatechange&&e.onreadystatechange.call(e)}Object.defineProperty(Pe.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(e){this.m=e?"include":"same-origin"}});function Ii(e){let r="";return Y(e,function(o,l){r+=l,r+=":",r+=o,r+=`\r
`}),r}function _n(e,r,o){t:{for(l in o){var l=!1;break t}l=!0}l||(o=Ii(o),typeof e=="string"?o!=null&&encodeURIComponent(String(o)):F(e,r,o))}function V(e){G.call(this),this.headers=new Map,this.o=e||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(V,G);var Bs=/^https?$/i,Hs=["POST","PUT"];i=V.prototype,i.Ha=function(e){this.J=e},i.ea=function(e,r,o,l){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+e);r=r?r.toUpperCase():"GET",this.D=e,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():dn.g(),this.v=this.o?ni(this.o):ni(dn),this.g.onreadystatechange=T(this.Ea,this);try{this.B=!0,this.g.open(r,String(e),!0),this.B=!1}catch(w){Ti(this,w);return}if(e=o||"",o=new Map(this.headers),l)if(Object.getPrototypeOf(l)===Object.prototype)for(var v in l)o.set(v,l[v]);else if(typeof l.keys=="function"&&typeof l.get=="function")for(const w of l.keys())o.set(w,l.get(w));else throw Error("Unknown input type for opt_headers: "+String(l));l=Array.from(o.keys()).find(w=>w.toLowerCase()=="content-type"),v=y.FormData&&e instanceof y.FormData,!(0<=Array.prototype.indexOf.call(Hs,r,void 0))||l||v||o.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[w,E]of o)this.g.setRequestHeader(w,E);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ni(this),this.u=!0,this.g.send(e),this.u=!1}catch(w){Ti(this,w)}};function Ti(e,r){e.h=!1,e.g&&(e.j=!0,e.g.abort(),e.j=!1),e.l=r,e.m=5,Ci(e),Ne(e)}function Ci(e){e.A||(e.A=!0,K(e,"complete"),K(e,"error"))}i.abort=function(e){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=e||7,K(this,"complete"),K(this,"abort"),Ne(this))},i.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ne(this,!0)),V.aa.N.call(this)},i.Ea=function(){this.s||(this.B||this.u||this.j?Pi(this):this.bb())},i.bb=function(){Pi(this)};function Pi(e){if(e.h&&typeof f<"u"&&(!e.v[1]||dt(e)!=4||e.Z()!=2)){if(e.u&&dt(e)==4)Qn(e.Ea,0,e);else if(K(e,"readystatechange"),dt(e)==4){e.h=!1;try{const E=e.Z();t:switch(E){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var r=!0;break t;default:r=!1}var o;if(!(o=r)){var l;if(l=E===0){var v=String(e.D).match(yi)[1]||null;!v&&y.self&&y.self.location&&(v=y.self.location.protocol.slice(0,-1)),l=!Bs.test(v?v.toLowerCase():"")}o=l}if(o)K(e,"complete"),K(e,"success");else{e.m=6;try{var w=2<dt(e)?e.g.statusText:""}catch{w=""}e.l=w+" ["+e.Z()+"]",Ci(e)}}finally{Ne(e)}}}}function Ne(e,r){if(e.g){Ni(e);const o=e.g,l=e.v[0]?()=>{}:null;e.g=null,e.v=null,r||K(e,"ready");try{o.onreadystatechange=l}catch{}}}function Ni(e){e.I&&(y.clearTimeout(e.I),e.I=null)}i.isActive=function(){return!!this.g};function dt(e){return e.g?e.g.readyState:0}i.Z=function(){try{return 2<dt(this)?this.g.status:-1}catch{return-1}},i.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},i.Oa=function(e){if(this.g){var r=this.g.responseText;return e&&r.indexOf(e)==0&&(r=r.substring(e.length)),ys(r)}};function Ri(e){try{if(!e.g)return null;if("response"in e.g)return e.g.response;switch(e.H){case"":case"text":return e.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in e.g)return e.g.mozResponseArrayBuffer}return null}catch{return null}}function $s(e){const r={};e=(e.g&&2<=dt(e)&&e.g.getAllResponseHeaders()||"").split(`\r
`);for(let l=0;l<e.length;l++){if(H(e[l]))continue;var o=g(e[l]);const v=o[0];if(o=o[1],typeof o!="string")continue;o=o.trim();const w=r[v]||[];r[v]=w,w.push(o)}m(r,function(l){return l.join(", ")})}i.Ba=function(){return this.m},i.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ae(e,r,o){return o&&o.internalChannelParams&&o.internalChannelParams[e]||r}function ki(e){this.Aa=0,this.i=[],this.j=new te,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ae("failFast",!1,e),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ae("baseRetryDelayMs",5e3,e),this.cb=ae("retryDelaySeedMs",1e4,e),this.Wa=ae("forwardChannelMaxRetries",2,e),this.wa=ae("forwardChannelRequestTimeoutMs",2e4,e),this.pa=e&&e.xmlHttpFactory||void 0,this.Xa=e&&e.Tb||void 0,this.Ca=e&&e.useFetchStreams||!1,this.L=void 0,this.J=e&&e.supportsCrossDomainXhr||!1,this.K="",this.h=new di(e&&e.concurrentRequestLimit),this.Da=new Vs,this.P=e&&e.fastHandshake||!1,this.O=e&&e.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=e&&e.Rb||!1,e&&e.xa&&this.j.xa(),e&&e.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&e&&e.detectBufferingProxy||!1,this.ja=void 0,e&&e.longPollingTimeout&&0<e.longPollingTimeout&&(this.ja=e.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}i=ki.prototype,i.la=8,i.G=1,i.connect=function(e,r,o,l){X(0),this.W=e,this.H=r||{},o&&l!==void 0&&(this.H.OSID=o,this.H.OAID=l),this.F=this.X,this.I=ji(this,null,this.W),ke(this)};function bn(e){if(Di(e),e.G==3){var r=e.U++,o=ut(e.I);if(F(o,"SID",e.K),F(o,"RID",r),F(o,"TYPE","terminate"),le(e,o),r=new mt(e,e.j,r),r.L=2,r.v=Te(ut(o)),o=!1,y.navigator&&y.navigator.sendBeacon)try{o=y.navigator.sendBeacon(r.v.toString(),"")}catch{}!o&&y.Image&&(new Image().src=r.v,o=!0),o||(r.g=Bi(r.j,null),r.g.ea(r.v)),r.F=Date.now(),Ee(r)}Vi(e)}function Re(e){e.g&&(Sn(e),e.g.cancel(),e.g=null)}function Di(e){Re(e),e.u&&(y.clearTimeout(e.u),e.u=null),De(e),e.h.cancel(),e.s&&(typeof e.s=="number"&&y.clearTimeout(e.s),e.s=null)}function ke(e){if(!fi(e.h)&&!e.s){e.s=!0;var r=e.Ga;zt||zn(),Kt||(zt(),Kt=!0),Ye.add(r,e),e.B=0}}function qs(e,r){return pi(e.h)>=e.h.j-(e.s?1:0)?!1:e.s?(e.i=r.D.concat(e.i),!0):e.G==1||e.G==2||e.B>=(e.Va?0:e.Wa)?!1:(e.s=Zt(T(e.Ga,e,r),Fi(e,e.B)),e.B++,!0)}i.Ga=function(e){if(this.s)if(this.s=null,this.G==1){if(!e){this.U=Math.floor(1e5*Math.random()),e=this.U++;const v=new mt(this,this.j,e);let w=this.o;if(this.S&&(w?(w=c(w),p(w,this.S)):w=this.S),this.m!==null||this.O||(v.H=w,w=null),this.P)t:{for(var r=0,o=0;o<this.i.length;o++){e:{var l=this.i[o];if("__data__"in l.map&&(l=l.map.__data__,typeof l=="string")){l=l.length;break e}l=void 0}if(l===void 0)break;if(r+=l,4096<r){r=o;break t}if(r===4096||o===this.i.length-1){r=o+1;break t}}r=1e3}else r=1e3;r=Li(this,v,r),o=ut(this.I),F(o,"RID",e),F(o,"CVER",22),this.D&&F(o,"X-HTTP-Session-Id",this.D),le(this,o),w&&(this.O?r="headers="+encodeURIComponent(String(Ii(w)))+"&"+r:this.m&&_n(o,this.m,w)),yn(this.h,v),this.Ua&&F(o,"TYPE","init"),this.P?(F(o,"$req",r),F(o,"SID","null"),v.T=!0,pn(v,o,null)):pn(v,o,r),this.G=2}}else this.G==3&&(e?Oi(this,e):this.i.length==0||fi(this.h)||Oi(this))};function Oi(e,r){var o;r?o=r.l:o=e.U++;const l=ut(e.I);F(l,"SID",e.K),F(l,"RID",o),F(l,"AID",e.T),le(e,l),e.m&&e.o&&_n(l,e.m,e.o),o=new mt(e,e.j,o,e.B+1),e.m===null&&(o.H=e.o),r&&(e.i=r.D.concat(e.i)),r=Li(e,o,1e3),o.I=Math.round(.5*e.wa)+Math.round(.5*e.wa*Math.random()),yn(e.h,o),pn(o,l,r)}function le(e,r){e.H&&Y(e.H,function(o,l){F(r,l,o)}),e.l&&vi({},function(o,l){F(r,l,o)})}function Li(e,r,o){o=Math.min(e.i.length,o);var l=e.l?T(e.l.Na,e.l,e):null;t:{var v=e.i;let w=-1;for(;;){const E=["count="+o];w==-1?0<o?(w=v[0].g,E.push("ofs="+w)):w=0:E.push("ofs="+w);let x=!0;for(let $=0;$<o;$++){let N=v[$].g;const W=v[$].map;if(N-=w,0>N)w=Math.max(0,v[$].g-100),x=!1;else try{js(W,E,"req"+N+"_")}catch{l&&l(W)}}if(x){l=E.join("&");break t}}}return e=e.i.splice(0,o),r.D=e,l}function Mi(e){if(!e.g&&!e.u){e.Y=1;var r=e.Fa;zt||zn(),Kt||(zt(),Kt=!0),Ye.add(r,e),e.v=0}}function wn(e){return e.g||e.u||3<=e.v?!1:(e.Y++,e.u=Zt(T(e.Fa,e),Fi(e,e.v)),e.v++,!0)}i.Fa=function(){if(this.u=null,Ui(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var e=2*this.R;this.j.info("BP detection timer enabled: "+e),this.A=Zt(T(this.ab,this),e)}},i.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,X(10),Re(this),Ui(this))};function Sn(e){e.A!=null&&(y.clearTimeout(e.A),e.A=null)}function Ui(e){e.g=new mt(e,e.j,"rpc",e.Y),e.m===null&&(e.g.H=e.o),e.g.O=0;var r=ut(e.qa);F(r,"RID","rpc"),F(r,"SID",e.K),F(r,"AID",e.T),F(r,"CI",e.F?"0":"1"),!e.F&&e.ja&&F(r,"TO",e.ja),F(r,"TYPE","xmlhttp"),le(e,r),e.m&&e.o&&_n(r,e.m,e.o),e.L&&(e.g.I=e.L);var o=e.g;e=e.ia,o.L=1,o.v=Te(ut(r)),o.m=null,o.P=!0,hi(o,e)}i.Za=function(){this.C!=null&&(this.C=null,Re(this),wn(this),X(19))};function De(e){e.C!=null&&(y.clearTimeout(e.C),e.C=null)}function xi(e,r){var o=null;if(e.g==r){De(e),Sn(e),e.g=null;var l=2}else if(vn(e.h,r))o=r.D,gi(e.h,r),l=1;else return;if(e.G!=0){if(r.o)if(l==1){o=r.m?r.m.length:0,r=Date.now()-r.F;var v=e.B;l=cn(),K(l,new oi(l,o)),ke(e)}else Mi(e);else if(v=r.s,v==3||v==0&&0<r.X||!(l==1&&qs(e,r)||l==2&&wn(e)))switch(o&&0<o.length&&(r=e.h,r.i=r.i.concat(o)),v){case 1:Ct(e,5);break;case 4:Ct(e,10);break;case 3:Ct(e,6);break;default:Ct(e,2)}}}function Fi(e,r){let o=e.Ta+Math.floor(Math.random()*e.cb);return e.isActive()||(o*=2),o*r}function Ct(e,r){if(e.j.info("Error code "+r),r==2){var o=T(e.fb,e),l=e.Xa;const v=!l;l=new Tt(l||"//www.google.com/images/cleardot.gif"),y.location&&y.location.protocol=="http"||Ae(l,"https"),Te(l),v?xs(l.toString(),o):Fs(l.toString(),o)}else X(2);e.G=0,e.l&&e.l.sa(r),Vi(e),Di(e)}i.fb=function(e){e?(this.j.info("Successfully pinged google.com"),X(2)):(this.j.info("Failed to ping google.com"),X(1))};function Vi(e){if(e.G=0,e.ka=[],e.l){const r=mi(e.h);(r.length!=0||e.i.length!=0)&&(M(e.ka,r),M(e.ka,e.i),e.h.i.length=0,L(e.i),e.i.length=0),e.l.ra()}}function ji(e,r,o){var l=o instanceof Tt?ut(o):new Tt(o);if(l.g!="")r&&(l.g=r+"."+l.g),Ie(l,l.s);else{var v=y.location;l=v.protocol,r=r?r+"."+v.hostname:v.hostname,v=+v.port;var w=new Tt(null);l&&Ae(w,l),r&&(w.g=r),v&&Ie(w,v),o&&(w.l=o),l=w}return o=e.D,r=e.ya,o&&r&&F(l,o,r),F(l,"VER",e.la),le(e,l),l}function Bi(e,r,o){if(r&&!e.J)throw Error("Can't create secondary domain capable XhrIo object.");return r=e.Ca&&!e.pa?new V(new Ce({eb:o})):new V(e.pa),r.Ha(e.J),r}i.isActive=function(){return!!this.l&&this.l.isActive(this)};function Hi(){}i=Hi.prototype,i.ua=function(){},i.ta=function(){},i.sa=function(){},i.ra=function(){},i.isActive=function(){return!0},i.Na=function(){};function tt(e,r){G.call(this),this.g=new ki(r),this.l=e,this.h=r&&r.messageUrlParams||null,e=r&&r.messageHeaders||null,r&&r.clientProtocolHeaderRequired&&(e?e["X-Client-Protocol"]="webchannel":e={"X-Client-Protocol":"webchannel"}),this.g.o=e,e=r&&r.initMessageHeaders||null,r&&r.messageContentType&&(e?e["X-WebChannel-Content-Type"]=r.messageContentType:e={"X-WebChannel-Content-Type":r.messageContentType}),r&&r.va&&(e?e["X-WebChannel-Client-Profile"]=r.va:e={"X-WebChannel-Client-Profile":r.va}),this.g.S=e,(e=r&&r.Sb)&&!H(e)&&(this.g.m=e),this.v=r&&r.supportsCrossDomainXhr||!1,this.u=r&&r.sendRawJson||!1,(r=r&&r.httpSessionIdParam)&&!H(r)&&(this.g.D=r,e=this.h,e!==null&&r in e&&(e=this.h,r in e&&delete e[r])),this.j=new Vt(this)}C(tt,G),tt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},tt.prototype.close=function(){bn(this.g)},tt.prototype.o=function(e){var r=this.g;if(typeof e=="string"){var o={};o.__data__=e,e=o}else this.u&&(o={},o.__data__=on(e),e=o);r.i.push(new Cs(r.Ya++,e)),r.G==3&&ke(r)},tt.prototype.N=function(){this.g.l=null,delete this.j,bn(this.g),delete this.g,tt.aa.N.call(this)};function $i(e){ln.call(this),e.__headers__&&(this.headers=e.__headers__,this.statusCode=e.__status__,delete e.__headers__,delete e.__status__);var r=e.__sm__;if(r){t:{for(const o in r){e=o;break t}e=void 0}(this.i=e)&&(e=this.i,r=r!==null&&e in r?r[e]:void 0),this.data=r}else this.data=e}C($i,ln);function qi(){hn.call(this),this.status=1}C(qi,hn);function Vt(e){this.g=e}C(Vt,Hi),Vt.prototype.ua=function(){K(this.g,"a")},Vt.prototype.ta=function(e){K(this.g,new $i(e))},Vt.prototype.sa=function(e){K(this.g,new qi)},Vt.prototype.ra=function(){K(this.g,"b")},tt.prototype.send=tt.prototype.o,tt.prototype.open=tt.prototype.m,tt.prototype.close=tt.prototype.close,un.NO_ERROR=0,un.TIMEOUT=8,un.HTTP_ERROR=6,Is.COMPLETE="complete",bs.EventType=Yt,Yt.OPEN="a",Yt.CLOSE="b",Yt.ERROR="c",Yt.MESSAGE="d",G.prototype.listen=G.prototype.K,V.prototype.listenOnce=V.prototype.L,V.prototype.getLastError=V.prototype.Ka,V.prototype.getLastErrorCode=V.prototype.Ba,V.prototype.getStatus=V.prototype.Z,V.prototype.getResponseJson=V.prototype.Oa,V.prototype.getResponseText=V.prototype.oa,V.prototype.send=V.prototype.ea,V.prototype.setWithCredentials=V.prototype.Ha}).apply(typeof Me<"u"?Me:typeof self<"u"?self:typeof window<"u"?window:{});const ur="@firebase/firestore",dr="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}Z.UNAUTHENTICATED=new Z(null),Z.GOOGLE_CREDENTIALS=new Z("google-credentials-uid"),Z.FIRST_PARTY=new Z("first-party-uid"),Z.MOCK_USER=new Z("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Je="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qe=new Fn("@firebase/firestore");function it(i,...t){if(qe.logLevel<=U.DEBUG){const n=t.map(es);qe.debug(`Firestore (${Je}): ${i}`,...n)}}function ts(i,...t){if(qe.logLevel<=U.ERROR){const n=t.map(es);qe.error(`Firestore (${Je}): ${i}`,...n)}}function es(i){if(typeof i=="string")return i;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(n){return JSON.stringify(n)})(i)}catch{return i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ge(i,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,ns(i,s,n)}function ns(i,t,n){let s=`FIRESTORE (${Je}) INTERNAL ASSERTION FAILED: ${t} (ID: ${i.toString(16)})`;if(n!==void 0)try{s+=" CONTEXT: "+JSON.stringify(n)}catch{s+=" CONTEXT: "+n}throw ts(s),new Error(s)}function ue(i,t,n,s){let a="Unexpected state";typeof n=="string"?a=n:s=n,i||ns(t,a,s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k={CANCELLED:"cancelled",INVALID_ARGUMENT:"invalid-argument",FAILED_PRECONDITION:"failed-precondition"};class D extends St{constructor(t,n){super(t,n),this.code=t,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class de{constructor(){this.promise=new Promise(((t,n)=>{this.resolve=t,this.reject=n}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tl{constructor(t,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class el{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,n){t.enqueueRetryable((()=>n(Z.UNAUTHENTICATED)))}shutdown(){}}class nl{constructor(t){this.t=t,this.currentUser=Z.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,n){ue(this.o===void 0,42304);let s=this.i;const a=b=>this.i!==s?(s=this.i,n(b)):Promise.resolve();let h=new de;this.o=()=>{this.i++,this.currentUser=this.u(),h.resolve(),h=new de,t.enqueueRetryable((()=>a(this.currentUser)))};const f=()=>{const b=h;t.enqueueRetryable((async()=>{await b.promise,await a(this.currentUser)}))},y=b=>{it("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=b,this.o&&(this.auth.addAuthTokenListener(this.o),f())};this.t.onInit((b=>y(b))),setTimeout((()=>{if(!this.auth){const b=this.t.getImmediate({optional:!0});b?y(b):(it("FirebaseAuthCredentialsProvider","Auth not yet detected"),h.resolve(),h=new de)}}),0),f()}getToken(){const t=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then((s=>this.i!==t?(it("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ue(typeof s.accessToken=="string",31837,{l:s}),new tl(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const t=this.auth&&this.auth.getUid();return ue(t===null||typeof t=="string",2055,{h:t}),new Z(t)}}class il{constructor(t,n,s){this.P=t,this.T=n,this.I=s,this.type="FirstParty",this.user=Z.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const t=this.R();return t&&this.A.set("Authorization",t),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class rl{constructor(t,n,s){this.P=t,this.T=n,this.I=s}getToken(){return Promise.resolve(new il(this.P,this.T,this.I))}start(t,n){t.enqueueRetryable((()=>n(Z.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class fr{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class sl{constructor(t,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Pt(t)&&t.settings.appCheckToken&&(this.p=t.settings.appCheckToken)}start(t,n){ue(this.o===void 0,3512);const s=h=>{h.error!=null&&it("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${h.error.message}`);const f=h.token!==this.m;return this.m=h.token,it("FirebaseAppCheckTokenProvider",`Received ${f?"new":"existing"} token.`),f?n(h.token):Promise.resolve()};this.o=h=>{t.enqueueRetryable((()=>s(h)))};const a=h=>{it("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=h,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((h=>a(h))),setTimeout((()=>{if(!this.appCheck){const h=this.V.getImmediate({optional:!0});h?a(h):it("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new fr(this.p));const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then((n=>n?(ue(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new fr(n.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ol(i){const t=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(i);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(n);else for(let s=0;s<i;s++)n[s]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function al(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ll{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const a=ol(40);for(let h=0;h<a.length;++h)s.length<20&&a[h]<n&&(s+=t.charAt(a[h]%62))}return s}}function rt(i,t){return i<t?-1:i>t?1:0}function hl(i,t){let n=0;for(;n<i.length&&n<t.length;){const s=i.codePointAt(n),a=t.codePointAt(n);if(s!==a){if(s<128&&a<128)return rt(s,a);{const h=al(),f=cl(h.encode(pr(i,n)),h.encode(pr(t,n)));return f!==0?f:rt(s,a)}}n+=s>65535?2:1}return rt(i.length,t.length)}function pr(i,t){return i.codePointAt(t)>65535?i.substring(t,t+2):i.substring(t,t+1)}function cl(i,t){for(let n=0;n<i.length&&n<t.length;++n)if(i[n]!==t[n])return rt(i[n],t[n]);return rt(i.length,t.length)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gr="__name__";class st{constructor(t,n,s){n===void 0?n=0:n>t.length&&Ge(637,{offset:n,range:t.length}),s===void 0?s=t.length-n:s>t.length-n&&Ge(1746,{length:s,range:t.length-n}),this.segments=t,this.offset=n,this.len=s}get length(){return this.len}isEqual(t){return st.comparator(this,t)===0}child(t){const n=this.segments.slice(this.offset,this.limit());return t instanceof st?t.forEach((s=>{n.push(s)})):n.push(t),this.construct(n)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}forEach(t){for(let n=this.offset,s=this.limit();n<s;n++)t(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,n){const s=Math.min(t.length,n.length);for(let a=0;a<s;a++){const h=st.compareSegments(t.get(a),n.get(a));if(h!==0)return h}return rt(t.length,n.length)}static compareSegments(t,n){const s=st.isNumericId(t),a=st.isNumericId(n);return s&&!a?-1:!s&&a?1:s&&a?st.extractNumericId(t).compare(st.extractNumericId(n)):hl(t,n)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return Hn.fromString(t.substring(4,t.length-2))}}class nt extends st{construct(t,n,s){return new nt(t,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const n=[];for(const s of t){if(s.indexOf("//")>=0)throw new D(k.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter((a=>a.length>0)))}return new nt(n)}static emptyPath(){return new nt([])}}const ul=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Nt extends st{construct(t,n,s){return new Nt(t,n,s)}static isValidIdentifier(t){return ul.test(t)}canonicalString(){return this.toArray().map((t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Nt.isValidIdentifier(t)||(t="`"+t+"`"),t))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===gr}static keyField(){return new Nt([gr])}static fromServerFormat(t){const n=[];let s="",a=0;const h=()=>{if(s.length===0)throw new D(k.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let f=!1;for(;a<t.length;){const y=t[a];if(y==="\\"){if(a+1===t.length)throw new D(k.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const b=t[a+1];if(b!=="\\"&&b!=="."&&b!=="`")throw new D(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);s+=b,a+=2}else y==="`"?(f=!f,a++):y!=="."||f?(s+=y,a++):(h(),a++)}if(h(),f)throw new D(k.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new Nt(n)}static emptyPath(){return new Nt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt{constructor(t){this.path=t}static fromPath(t){return new kt(nt.fromString(t))}static fromName(t){return new kt(nt.fromString(t).popFirst(5))}static empty(){return new kt(nt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&nt.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,n){return nt.comparator(t.path,n.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new kt(new nt(t.slice()))}}function dl(i,t,n,s){if(t===!0&&s===!0)throw new D(k.INVALID_ARGUMENT,`${i} and ${n} cannot be used together.`)}function fl(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j(i,t){const n={typeString:i};return t&&(n.value=t),n}function ve(i,t){if(!fl(i))throw new D(k.INVALID_ARGUMENT,"JSON must be an object");let n;for(const s in t)if(t[s]){const a=t[s].typeString,h="value"in t[s]?{value:t[s].value}:void 0;if(!(s in i)){n=`JSON missing required field: '${s}'`;break}const f=i[s];if(a&&typeof f!==a){n=`JSON field '${s}' must be a ${a}.`;break}if(h!==void 0&&f!==h.value){n=`Expected '${s}' field to equal '${h.value}'`;break}}if(n)throw new D(k.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mr=-62135596800,vr=1e6;class ot{static now(){return ot.fromMillis(Date.now())}static fromDate(t){return ot.fromMillis(t.getTime())}static fromMillis(t){const n=Math.floor(t/1e3),s=Math.floor((t-1e3*n)*vr);return new ot(n,s)}constructor(t,n){if(this.seconds=t,this.nanoseconds=n,n<0)throw new D(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new D(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(t<mr)throw new D(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new D(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/vr}_compareTo(t){return this.seconds===t.seconds?rt(this.nanoseconds,t.nanoseconds):rt(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ot._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(ve(t,ot._jsonSchema))return new ot(t.seconds,t.nanoseconds)}valueOf(){const t=this.seconds-mr;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ot._jsonSchemaVersion="firestore/timestamp/1.0",ot._jsonSchema={type:j("string",ot._jsonSchemaVersion),seconds:j("number"),nanoseconds:j("number")};function pl(i){return i.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gl extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mt{constructor(t){this.binaryString=t}static fromBase64String(t){const n=(function(a){try{return atob(a)}catch(h){throw typeof DOMException<"u"&&h instanceof DOMException?new gl("Invalid base64 string: "+h):h}})(t);return new Mt(n)}static fromUint8Array(t){const n=(function(a){let h="";for(let f=0;f<a.length;++f)h+=String.fromCharCode(a[f]);return h})(t);return new Mt(n)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(n){return btoa(n)})(this.binaryString)}toUint8Array(){return(function(n){const s=new Uint8Array(n.length);for(let a=0;a<n.length;a++)s[a]=n.charCodeAt(a);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return rt(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}Mt.EMPTY_BYTE_STRING=new Mt("");const yr="(default)";class We{constructor(t,n){this.projectId=t,this.database=n||yr}static empty(){return new We("","")}get isDefaultDatabase(){return this.database===yr}isEqual(t){return t instanceof We&&t.projectId===this.projectId&&t.database===this.database}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ml{constructor(t,n=null,s=[],a=[],h=null,f="F",y=null,b=null){this.path=t,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=a,this.limit=h,this.limitType=f,this.startAt=y,this.endAt=b,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function vl(i){return new ml(i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _r,P;(P=_r||(_r={}))[P.OK=0]="OK",P[P.CANCELLED=1]="CANCELLED",P[P.UNKNOWN=2]="UNKNOWN",P[P.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",P[P.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",P[P.NOT_FOUND=5]="NOT_FOUND",P[P.ALREADY_EXISTS=6]="ALREADY_EXISTS",P[P.PERMISSION_DENIED=7]="PERMISSION_DENIED",P[P.UNAUTHENTICATED=16]="UNAUTHENTICATED",P[P.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",P[P.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",P[P.ABORTED=10]="ABORTED",P[P.OUT_OF_RANGE=11]="OUT_OF_RANGE",P[P.UNIMPLEMENTED=12]="UNIMPLEMENTED",P[P.INTERNAL=13]="INTERNAL",P[P.UNAVAILABLE=14]="UNAVAILABLE",P[P.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Hn([4294967295,4294967295],0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yl=41943040;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _l=1048576;function kn(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bl{constructor(t,n,s=1e3,a=1.5,h=6e4){this.Fi=t,this.timerId=n,this.d_=s,this.E_=a,this.A_=h,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(t){this.cancel();const n=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),a=Math.max(0,n-s);a>0&&it("ExponentialBackoff",`Backing off for ${a} ms (base delay: ${this.R_} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,a,(()=>(this.m_=Date.now(),t()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $n{constructor(t,n,s,a,h){this.asyncQueue=t,this.timerId=n,this.targetTimeMs=s,this.op=a,this.removalCallback=h,this.deferred=new de,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((f=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(t,n,s,a,h){const f=Date.now()+s,y=new $n(t,n,f,a,h);return y.start(s),y}start(t){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new D(k.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((t=>this.deferred.resolve(t)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}var br,wr;(wr=br||(br={})).Fa="default",wr.Cache="cache";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wl(i){const t={};return i.timeoutSeconds!==void 0&&(t.timeoutSeconds=i.timeoutSeconds),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sr=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sl="firestore.googleapis.com",Er=!0;class Ar{constructor(t){var n,s;if(t.host===void 0){if(t.ssl!==void 0)throw new D(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Sl,this.ssl=Er}else this.host=t.host,this.ssl=(n=t.ssl)!==null&&n!==void 0?n:Er;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=yl;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<_l)throw new D(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}dl("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=wl((s=t.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(h){if(h.timeoutSeconds!==void 0){if(isNaN(h.timeoutSeconds))throw new D(k.INVALID_ARGUMENT,`invalid long polling timeout: ${h.timeoutSeconds} (must not be NaN)`);if(h.timeoutSeconds<5)throw new D(k.INVALID_ARGUMENT,`invalid long polling timeout: ${h.timeoutSeconds} (minimum allowed value is 5)`);if(h.timeoutSeconds>30)throw new D(k.INVALID_ARGUMENT,`invalid long polling timeout: ${h.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(s,a){return s.timeoutSeconds===a.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class El{constructor(t,n,s,a){this._authCredentials=t,this._appCheckCredentials=n,this._databaseId=s,this._app=a,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ar({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new D(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new D(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ar(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new el;switch(s.type){case"firstParty":return new rl(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new D(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(n){const s=Sr.get(n);s&&(it("ComponentProvider","Removing Datastore"),Sr.delete(n),s.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(t,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=t}withConverter(t){return new qn(this.firestore,t,this._query)}}class lt{constructor(t,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Gn(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new lt(this.firestore,t,this._key)}toJSON(){return{type:lt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,n,s){if(ve(n,lt._jsonSchema))return new lt(t,s||null,new kt(nt.fromString(n.referencePath)))}}lt._jsonSchemaVersion="firestore/documentReference/1.0",lt._jsonSchema={type:j("string",lt._jsonSchemaVersion),referencePath:j("string")};class Gn extends qn{constructor(t,n,s){super(t,n,vl(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new lt(this.firestore,null,new kt(t))}withConverter(t){return new Gn(this.firestore,t,this._path)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ir="AsyncQueue";class Tr{constructor(t=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new bl(this,"async_queue_retry"),this.oc=()=>{const s=kn();s&&it(Ir,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=t;const n=kn();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.ac(),this.uc(t)}enterRestrictedMode(t){if(!this.Xu){this.Xu=!0,this.rc=t||!1;const n=kn();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.oc)}}enqueue(t){if(this.ac(),this.Xu)return new Promise((()=>{}));const n=new de;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(t().then(n.resolve,n.reject),n.promise))).then((()=>n.promise))}enqueueRetryable(t){this.enqueueAndForget((()=>(this.Zu.push(t),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(t){if(!pl(t))throw t;it(Ir,"Operation failed with retryable error: "+t)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(t){const n=this._c.then((()=>(this.nc=!0,t().catch((s=>{throw this.tc=s,this.nc=!1,ts("INTERNAL UNHANDLED ERROR: ",Cr(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=n,n}enqueueAfterDelay(t,n,s){this.ac(),this.sc.indexOf(t)>-1&&(n=0);const a=$n.createAndSchedule(this,t,n,s,(h=>this.lc(h)));return this.ec.push(a),a}ac(){this.tc&&Ge(47125,{hc:Cr(this.tc)})}verifyOperationInProgress(){}async Pc(){let t;do t=this._c,await t;while(t!==this._c)}Tc(t){for(const n of this.ec)if(n.timerId===t)return!0;return!1}Ic(t){return this.Pc().then((()=>{this.ec.sort(((n,s)=>n.targetTimeMs-s.targetTimeMs));for(const n of this.ec)if(n.skipDelay(),t!=="all"&&n.timerId===t)break;return this.Pc()}))}dc(t){this.sc.push(t)}lc(t){const n=this.ec.indexOf(t);this.ec.splice(n,1)}}function Cr(i){let t=i.message||"";return i.stack&&(t=i.stack.includes(i.message)?i.stack:i.message+`
`+i.stack),t}class Al extends El{constructor(t,n,s,a){super(t,n,s,a),this.type="firestore",this._queue=new Tr,this._persistenceKey=(a==null?void 0:a.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const t=this._firestoreClient.terminate();this._queue=new Tr(t),this._firestoreClient=void 0,await t}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(t){this._byteString=t}static fromBase64String(t){try{return new ft(Mt.fromBase64String(t))}catch(n){throw new D(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(t){return new ft(Mt.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}toJSON(){return{type:ft._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(t){if(ve(t,ft._jsonSchema))return ft.fromBase64String(t.bytes)}}ft._jsonSchemaVersion="firestore/bytes/1.0",ft._jsonSchema={type:j("string",ft._jsonSchemaVersion),bytes:j("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(...t){for(let n=0;n<t.length;++n)if(t[n].length===0)throw new D(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Nt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot{constructor(t,n){if(!isFinite(t)||t<-90||t>90)throw new D(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(n)||n<-180||n>180)throw new D(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=t,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return rt(this._lat,t._lat)||rt(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Ot._jsonSchemaVersion}}static fromJSON(t){if(ve(t,Ot._jsonSchema))return new Ot(t.latitude,t.longitude)}}Ot._jsonSchemaVersion="firestore/geoPoint/1.0",Ot._jsonSchema={type:j("string",Ot._jsonSchemaVersion),latitude:j("number"),longitude:j("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lt{constructor(t){this._values=(t||[]).map((n=>n))}toArray(){return this._values.map((t=>t))}isEqual(t){return(function(s,a){if(s.length!==a.length)return!1;for(let h=0;h<s.length;++h)if(s[h]!==a[h])return!1;return!0})(this._values,t._values)}toJSON(){return{type:Lt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(ve(t,Lt._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every((n=>typeof n=="number")))return new Lt(t.vectorValues);throw new D(k.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Lt._jsonSchemaVersion="firestore/vectorValue/1.0",Lt._jsonSchema={type:j("string",Lt._jsonSchemaVersion),vectorValues:j("object")};const Il=new RegExp("[~\\*/\\[\\]]");function Tl(i,t,n){if(t.search(Il)>=0)throw Pr(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,i);try{return new is(...t.split("."))._internalPath}catch{throw Pr(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,i)}}function Pr(i,t,n,s,a){let h=`Function ${t}() called with invalid data`;h+=". ";let f="";return new D(k.INVALID_ARGUMENT,h+i+f)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rs{constructor(t,n,s,a,h){this._firestore=t,this._userDataWriter=n,this._key=s,this._document=a,this._converter=h}get id(){return this._key.path.lastSegment()}get ref(){return new lt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const t=new Cl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){const n=this._document.data.field(ss("DocumentSnapshot.get",t));if(n!==null)return this._userDataWriter.convertValue(n)}}}class Cl extends rs{data(){return super.data()}}function ss(i,t){return typeof t=="string"?Tl(i,t):t instanceof is?t._internalPath:t._delegate._internalPath}class Ue{constructor(t,n){this.hasPendingWrites=t,this.fromCache=n}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}}class $t extends rs{constructor(t,n,s,a,h,f){super(t,n,s,a,f),this._firestore=t,this._firestoreImpl=t,this.metadata=h}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){const n=new Ve(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,n={}){if(this._document){const s=this._document.data.field(ss("DocumentSnapshot.get",t));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new D(k.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const t=this._document,n={};return n.type=$t._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}$t._jsonSchemaVersion="firestore/documentSnapshot/1.0",$t._jsonSchema={type:j("string",$t._jsonSchemaVersion),bundleSource:j("string","DocumentSnapshot"),bundleName:j("string"),bundle:j("string")};class Ve extends $t{data(t={}){return super.data(t)}}class fe{constructor(t,n,s,a){this._firestore=t,this._userDataWriter=n,this._snapshot=a,this.metadata=new Ue(a.hasPendingWrites,a.fromCache),this.query=s}get docs(){const t=[];return this.forEach((n=>t.push(n))),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,n){this._snapshot.docs.forEach((s=>{t.call(n,new Ve(this._firestore,this._userDataWriter,s.key,s,new Ue(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(t={}){const n=!!t.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new D(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=(function(a,h){if(a._snapshot.oldDocs.isEmpty()){let f=0;return a._snapshot.docChanges.map((y=>{const b=new Ve(a._firestore,a._userDataWriter,y.doc.key,y.doc,new Ue(a._snapshot.mutatedKeys.has(y.doc.key),a._snapshot.fromCache),a.query.converter);return y.doc,{type:"added",doc:b,oldIndex:-1,newIndex:f++}}))}{let f=a._snapshot.oldDocs;return a._snapshot.docChanges.filter((y=>h||y.type!==3)).map((y=>{const b=new Ve(a._firestore,a._userDataWriter,y.doc.key,y.doc,new Ue(a._snapshot.mutatedKeys.has(y.doc.key),a._snapshot.fromCache),a.query.converter);let S=-1,A=-1;return y.type!==0&&(S=f.indexOf(y.doc.key),f=f.delete(y.doc.key)),y.type!==1&&(f=f.add(y.doc),A=f.indexOf(y.doc.key)),{type:Pl(y.type),doc:b,oldIndex:S,newIndex:A}}))}})(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new D(k.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const t={};t.type=fe._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=ll.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],s=[],a=[];return this.docs.forEach((h=>{h._document!==null&&(n.push(h._document),s.push(this._userDataWriter.convertObjectMap(h._document.data.value.mapValue.fields,"previous")),a.push(h.ref.path))})),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}}function Pl(i){switch(i){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Ge(61501,{type:i})}}fe._jsonSchemaVersion="firestore/querySnapshot/1.0",fe._jsonSchema={type:j("string",fe._jsonSchemaVersion),bundleSource:j("string","QuerySnapshot"),bundleName:j("string"),bundle:j("string")};(function(t,n=!0){(function(a){Je=a})(Ke),Gt(new qt("firestore",((s,{instanceIdentifier:a,options:h})=>{const f=s.getProvider("app").getImmediate(),y=new Al(new nl(s.getProvider("auth-internal")),new sl(f,s.getProvider("app-check-internal")),(function(S,A){if(!Object.prototype.hasOwnProperty.apply(S.options,["projectId"]))throw new D(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new We(S.options.projectId,A)})(f,a),f);return h=Object.assign({useFetchStreams:n},h),y._setSettings(h),y}),"PUBLIC").setMultipleInstances(!0)),wt(ur,dr,t),wt(ur,dr,"esm2017")})();var Nl="firebase",Rl="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wt(Nl,Rl,"app");const kl=!0,xn=new Set;function Dl(i){return xn.add(i),i(Wn()),()=>xn.delete(i)}function Ol(){const i=Wn();xn.forEach(t=>t(i))}let os=null,as=null;function Wn(){return{uid:os,email:as,subscriptionActive:!0,demo:kl}}function Ll(){{os=null,as=null,Ol();return}}async function Ml(){}async function Ul(){}function xl(){return Wn()}function Nr(i){return i==="3"?"380":"220"}function Fl({power:i,unit:t,voltage:n,phases:s,pf:a,eff:h}){const f=parseFloat(String(i)),y=parseFloat(String(n)),b=parseFloat(String(a)),S=parseFloat(String(h));if(!f||!y||Number.isNaN(b)||Number.isNaN(S))return null;const A=f*(t==="cv"?735.5:t==="hp"?745.7:1e3);return{current:s==="3"?A/(Math.sqrt(3)*y*b*S):A/(y*b*S),watts:Math.round(A)}}function Vl({power:i,unit:t,voltage:n,type:s,pf:a}){const h=parseFloat(String(i)),f=parseFloat(String(n)),y=parseFloat(String(a))||1;if(!h||!f)return null;let b=h*(t==="w"?1:1e3),S;return s==="dc"?S=b/f:s==="1"?S=(t==="kva"?h*1e3:b/y)/f:S=(t==="kva"?h*1e3:b/y)/(Math.sqrt(3)*f),{current:S}}function jl({system:i,material:t,current:n,dist:s,section:a,voltage:h}){const f=parseFloat(String(n)),y=parseFloat(String(s)),b=parseFloat(String(a)),S=parseFloat(String(h));if(!f||!y||!b||!S)return null;const T=(i==="tri"?1.732:2)*(t==="copper"?.0172:.028)*y*f/b,O=T/S*100;return{vDrop:T,vPerc:O,alertOver4:O>4}}function Bl({kva:i,volt:t,zPct:n,dist:s,section:a,mat:h,mPower:f,mUnit:y}){const b=parseFloat(String(i)),S=parseFloat(String(t)),A=parseFloat(String(n));if(!b||!S||!A)return{error:"Dados do transformador são obrigatórios."};const I=parseFloat(String(s))||0,T=parseFloat(String(a))||0,O=b*1e3/(Math.sqrt(3)*S),C=O/(A/100);let L=C;if(I>0&&T>0){const B=(h==="cu"?.0172:.028)*I/T,Q=S/Math.sqrt(3)/C;L=S/Math.sqrt(3)/(Q+B)}let M=null;const J=parseFloat(String(f));return!Number.isNaN(J)&&J>0&&(M=J*(y==="cv"?735.5:y==="hp"?745.7:1e3)/(Math.sqrt(3)*S*.85*.9)*4/1e3),{iNomTrafo:O,iccTrafoKa:C/1e3,iccPanelKa:L/1e3,motorContribKa:M}}function Hl({powerKw:i,currPf:t,targetPf:n}){const s=parseFloat(String(i)),a=parseFloat(String(t)),h=parseFloat(String(n));return!s||!a||!h?null:a<=0||a>1||h<=0||h>1?{error:"FP deve estar entre 0 e 1."}:{kvar:s*(Math.tan(Math.acos(a))-Math.tan(Math.acos(h)))}}function $l({ia:i,ib:t,ic:n}){const s=parseFloat(String(i))||0,a=parseFloat(String(t))||0,h=parseFloat(String(n))||0;return{neutralA:Math.sqrt(s**2+a**2+h**2-(s*a+a*h+h*s))}}const ql={tcj:1/.052,tck:1/.041,tct:1/.043};function Gl({type:i,value:t,cableLen:n,cableSect:s,cableRho:a}){const h=parseFloat(String(t));if(Number.isNaN(h))return{error:"Informe o valor lido do sinal."};const f=parseFloat(String(n))||0,y=parseFloat(String(s))||.5,b=parseFloat(String(a))||.0172;let S=0,A=0,I="",T="°C",O="";if(i==="pt100"||i==="pt1000"||i.startsWith("ntc")||i==="ptcmotor"){f>0&&y>0&&(A=b*2*f/y);const L=h-A;if(i==="pt100"||i==="pt1000")S=(L/(i==="pt100"?100:1e3)-1)/.003851,O=S.toFixed(1);else if(i==="ntc10k"||i==="ntc5k"||i==="ntc100k"){const H=i==="ntc10k"?1e4:i==="ntc5k"?5e3:1e5;L>0?(S=1/(1/298.15+1/3950*Math.log(L/H))-273.15,O=S.toFixed(1)):(O="0.0",I="Erro: Resistência inválida")}else i==="ptcmotor"&&(T="",L<250?(I="Estado: NORMAL (Frio)",O="OK"):L<1650?(I="Estado: ALERTA (Aquecendo)",O="ALERTA"):(I="Estado: TRIP / FALHA (Quente)",O="TRIP"))}else if(i.startsWith("tc")){const L=ql[i];S=h*L,O=S.toFixed(1)}const C=(A>0?`Compensação de cabo: -${A.toFixed(3)} Ω. `:"")+I;return{display:O,unit:T,cableInfo:C}}const Dt=i=>String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Et(i,t){return`<section class="panel"><h2 class="panel__title">${Dt(i)}</h2>${t}</section>`}function Wl(i){i.innerHTML=Et("Motores & cargas (CV / HP / kW)",`
    <div class="grid2">
      <label class="field">Potência <input type="text" id="m-power" placeholder="Ex: 10" inputmode="decimal" /></label>
      <label class="field">Unidade
        <select id="m-unit"><option value="cv">CV</option><option value="hp">HP</option><option value="kw">kW</option></select>
      </label>
      <label class="field">Tensão (V) <input type="text" id="m-volt" inputmode="decimal" /></label>
      <label class="field">Sistema
        <select id="m-phases"><option value="3">Trifásico</option><option value="1">Mono / bifásico</option></select>
      </label>
      <label class="field">cos φ <input type="text" id="m-pf" value="0.85" inputmode="decimal" /></label>
      <label class="field">Rendimento η <input type="text" id="m-eff" value="0.90" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="m-run">Calcular</button>
    <div id="m-out" class="results"></div>
    <p class="hint">In = P / (√3·V·cosφ·η) em trifásico; mono sem √3.</p>
  `);const t=i.querySelector("#m-phases"),n=i.querySelector("#m-volt");t.addEventListener("change",()=>{n.value=Nr(t.value)}),n.value=Nr("3"),i.querySelector("#m-run").addEventListener("click",()=>{const s=Fl({power:i.querySelector("#m-power").value,unit:i.querySelector("#m-unit").value,voltage:n.value,phases:t.value,pf:i.querySelector("#m-pf").value,eff:i.querySelector("#m-eff").value}),a=i.querySelector("#m-out");if(!s){a.innerHTML='<p class="warn">Preencha os campos numéricos.</p>';return}a.innerHTML=`<div class="result-grid">
      <div class="tile tile--accent"><span class="tile__label">Corrente In</span><strong>${s.current.toFixed(2)} A</strong></div>
      <div class="tile"><span class="tile__label">Potência ativa</span><strong>${s.watts} W</strong></div>
    </div>`})}function zl(i){i.innerHTML=Et("Corrente geral / gerador",`
    <div class="grid2">
      <label class="field">Potência <input type="text" id="g-power" inputmode="decimal" /></label>
      <label class="field">Unidade
        <select id="g-unit"><option value="kw">kW</option><option value="kva">kVA</option><option value="w">W</option></select>
      </label>
      <label class="field">Tensão (V) <input type="text" id="g-volt" inputmode="decimal" /></label>
      <label class="field">Tipo
        <select id="g-type"><option value="3">CA trifásico</option><option value="1">CA monofásico</option><option value="dc">CC</option></select>
      </label>
      <label class="field">FP (se aplicável) <input type="text" id="g-pf" value="1" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="g-run">Calcular</button>
    <div id="g-out" class="results"></div>
  `),i.querySelector("#g-run").addEventListener("click",()=>{const t=Vl({power:i.querySelector("#g-power").value,unit:i.querySelector("#g-unit").value,voltage:i.querySelector("#g-volt").value,type:i.querySelector("#g-type").value,pf:i.querySelector("#g-pf").value}),n=i.querySelector("#g-out");if(!t){n.innerHTML='<p class="warn">Dados insuficientes.</p>';return}n.innerHTML=`<div class="tile tile--accent"><span class="tile__label">Corrente estimada</span><strong>${t.current.toFixed(3)} A</strong></div>`})}function Kl(i){i.innerHTML=Et("Curto-circuito (Icc)",`
    <div class="grid2">
      <label class="field">kVA trafo <input type="text" id="s-kva" inputmode="decimal" /></label>
      <label class="field">Tensão sec. (V) <input type="text" id="s-volt" inputmode="decimal" /></label>
      <label class="field">Z% trafo <input type="text" id="s-z" placeholder="Ex: 4" inputmode="decimal" /></label>
      <label class="field">Dist. cabo (m) <input type="text" id="s-dist" inputmode="decimal" /></label>
      <label class="field">Seção (mm²) <input type="text" id="s-sect" inputmode="decimal" /></label>
      <label class="field">Material <select id="s-mat"><option value="cu">Cobre</option><option value="al">Alumínio</option></select></label>
      <label class="field">Motor aux. (opc.) <input type="text" id="s-mp" inputmode="decimal" /></label>
      <label class="field">Unid. motor <select id="s-mu"><option value="cv">CV</option><option value="hp">HP</option><option value="kw">kW</option></select></label>
    </div>
    <button type="button" class="btn btn--primary" id="s-run">Calcular</button>
    <div id="s-out" class="results"></div>
  `),i.querySelector("#s-run").addEventListener("click",()=>{const t=i.querySelector("#s-out"),n=Bl({kva:i.querySelector("#s-kva").value,volt:i.querySelector("#s-volt").value,zPct:i.querySelector("#s-z").value,dist:i.querySelector("#s-dist").value,section:i.querySelector("#s-sect").value,mat:i.querySelector("#s-mat").value,mPower:i.querySelector("#s-mp").value,mUnit:i.querySelector("#s-mu").value});if(n.error){t.innerHTML=`<p class="warn">${Dt(n.error)}</p>`;return}t.innerHTML=`<ul class="kv">
      <li><span>I nominal trafo</span><b>${(n.iNomTrafo/1e3).toFixed(2)} kA</b></li>
      <li><span>Icc trafo</span><b>${n.iccTrafoKa.toFixed(2)} kA</b></li>
      <li><span>Icc no painel (estim.)</span><b>${n.iccPanelKa.toFixed(2)} kA</b></li>
      ${n.motorContribKa!=null?`<li><span>Contrib. motor</span><b>${n.motorContribKa.toFixed(2)} kA</b></li>`:""}
    </ul>`})}function Xl(i){i.innerHTML=Et("Queda de tensão",`
    <div class="grid2">
      <label class="field">Sistema <select id="d-sys"><option value="tri">Trifásico</option><option value="bi">Bifásico/mono</option></select></label>
      <label class="field">Material <select id="d-mat"><option value="copper">Cobre</option><option value="aluminum">Alumínio</option></select></label>
      <label class="field">Corrente (A) <input type="text" id="d-i" inputmode="decimal" /></label>
      <label class="field">Distância (m) <input type="text" id="d-l" inputmode="decimal" /></label>
      <label class="field">Seção (mm²) <input type="text" id="d-s" inputmode="decimal" /></label>
      <label class="field">Tensão sistema (V) <input type="text" id="d-v" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="d-run">Calcular</button>
    <div id="d-out" class="results"></div>
  `),i.querySelector("#d-run").addEventListener("click",()=>{const t=jl({system:i.querySelector("#d-sys").value==="tri"?"tri":"bi",material:i.querySelector("#d-mat").value==="copper"?"copper":"aluminum",current:i.querySelector("#d-i").value,dist:i.querySelector("#d-l").value,section:i.querySelector("#d-s").value,voltage:i.querySelector("#d-v").value}),n=i.querySelector("#d-out");if(!t){n.innerHTML='<p class="warn">Preencha todos os campos.</p>';return}n.innerHTML=`<div class="tile ${t.alertOver4?"tile--warn":"tile--accent"}">
      <span class="tile__label">ΔV e %</span>
      <strong>${t.vDrop.toFixed(2)} V (${t.vPerc.toFixed(2)}%)</strong>
      ${t.alertOver4?'<p class="warn">Acima de 4% — revise seção ou distância.</p>':""}
    </div>`})}function Jl(i){i.innerHTML=Et("Fator de potência (kVAr)",`
    <div class="grid2">
      <label class="field">Potência ativa (kW) <input type="text" id="p-p" inputmode="decimal" /></label>
      <label class="field">FP atual <input type="text" id="p-c" placeholder="0.82" inputmode="decimal" /></label>
      <label class="field">FP desejado <input type="text" id="p-t" placeholder="0.92" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="p-run">Calcular</button>
    <div id="p-out" class="results"></div>
  `),i.querySelector("#p-run").addEventListener("click",()=>{const t=Hl({powerKw:i.querySelector("#p-p").value,currPf:i.querySelector("#p-c").value,targetPf:i.querySelector("#p-t").value}),n=i.querySelector("#p-out");if(!t){n.innerHTML='<p class="warn">Verifique os valores (FP entre 0 e 1).</p>';return}if(t.error){n.innerHTML=`<p class="warn">${Dt(t.error)}</p>`;return}n.innerHTML=`<div class="tile tile--accent"><span class="tile__label">Potência reativa</span><strong>${t.kvar.toFixed(2)} kVAr</strong></div>`})}function Yl(i){i.innerHTML=Et("Desbalanço no neutro",`
    <div class="grid3">
      <label class="field">Ia (A) <input type="text" id="n-a" inputmode="decimal" /></label>
      <label class="field">Ib (A) <input type="text" id="n-b" inputmode="decimal" /></label>
      <label class="field">Ic (A) <input type="text" id="n-c" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="n-run">Calcular</button>
    <div id="n-out" class="results"></div>
  `),i.querySelector("#n-run").addEventListener("click",()=>{const t=$l({ia:i.querySelector("#n-a").value,ib:i.querySelector("#n-b").value,ic:i.querySelector("#n-c").value}),n=i.querySelector("#n-out");n.innerHTML=`<div class="tile tile--accent"><span class="tile__label">Corrente de neutro (estim.)</span><strong>${t.neutralA.toFixed(2)} A</strong></div>`})}function Ql(i){i.innerHTML=Et("Sinais analógicos (temperatura)",`
    <label class="field">Sensor
      <select id="a-type">
        <option value="pt100">PT100</option>
        <option value="pt1000">PT1000</option>
        <option value="ntc10k">NTC 10k</option>
        <option value="tcj">Termopar J (mV)</option>
        <option value="ptcmotor">PTC motor (Ω)</option>
      </select>
    </label>
    <div class="grid2">
      <label class="field"><span id="a-lbl-text">Valor</span> <input type="text" id="a-v" inputmode="decimal" /></label>
      <label class="field">Comp. cabo: comprimento (m) <input type="text" id="a-len" value="0" inputmode="decimal" /></label>
      <label class="field">Seção (mm²) <input type="text" id="a-sect" value="0.5" inputmode="decimal" /></label>
      <label class="field">ρ cabo <input type="text" id="a-rho" value="0.0172" inputmode="decimal" /></label>
    </div>
    <button type="button" class="btn btn--primary" id="a-run">Calcular</button>
    <div id="a-out" class="results"></div>
  `);const t=i.querySelector("#a-type"),n=i.querySelector("#a-lbl-text"),s=()=>{const a=t.value;n.textContent=a.startsWith("tc")?"Sinal (mV)":"Resistência (Ω)"};t.addEventListener("change",s),s(),i.querySelector("#a-run").addEventListener("click",()=>{const a=Gl({type:t.value,value:i.querySelector("#a-v").value,cableLen:i.querySelector("#a-len").value,cableSect:i.querySelector("#a-sect").value,cableRho:i.querySelector("#a-rho").value}),h=i.querySelector("#a-out");if(a.error){h.innerHTML=`<p class="warn">${Dt(a.error)}</p>`;return}h.innerHTML=`<div class="tile tile--accent"><span class="tile__label">Resultado</span><strong>${Dt(a.display)} ${Dt(a.unit)}</strong><p class="hint">${Dt(a.cableInfo)}</p></div>`})}function Zl(i){i.innerHTML=Et("Anotações e utilitários",'<p class="hint">No app Android completo: SRW01, WEG, Rockwell, inversores e senhas locais. Na web, use os módulos de cálculo ao lado.</p>')}const Rr={motor:Wl,gencurr:zl,short:Kl,drop:Xl,pf:Jl,neutral:Yl,analog:Ql,notes:Zl};function th(i,t){(Rr[i]||Rr.motor)(t)}async function eh(){}const nh=[{id:"motor",label:"Motores & cargas",icon:"⚡"},{id:"gencurr",label:"Corrente geral",icon:"∿"},{id:"short",label:"Curto-circuito (Icc)",icon:"⚠"},{id:"drop",label:"Queda de tensão",icon:"📉"},{id:"pf",label:"Fator de potência",icon:"◻"},{id:"neutral",label:"Neutro",icon:"⑂"},{id:"analog",label:"Sinais analógicos",icon:"〰"},{id:"notes",label:"Anotações (resumo)",icon:"📋"}];function ih(){return(window.location.hash||"#/motor").replace(/^#\/?/,"").split("/")[0]||"motor"}function rh(i){window.location.hash=`#/${i}`}function sh(i){i.innerHTML=`
    <div class="layout">
      <header class="topbar">
        <button type="button" class="menu-toggle" aria-label="Abrir menu" id="nav-toggle">☰</button>
        <div class="brand">
          <span class="brand__zap">⚡</span>
          <div>
            <div class="brand__title">ElecCalc <strong>PRO</strong></div>
            <div class="brand__sub">RS Automações e Tecnologia</div>
          </div>
        </div>
        <div class="auth-slot" id="auth-slot"></div>
      </header>

      <div class="layout__body">
        <aside class="sidebar" id="sidebar" aria-label="Módulos">
          <p class="sidebar__section">Módulos técnicos</p>
          <nav class="nav" id="main-nav"></nav>
          <div class="sidebar__foot">v5.1 • RS Automações e Tecnologia</div>
        </aside>

        <div class="main-column">
          <!-- Google AdSense / banner mobile 320×50 — cole o script após aprovação na AdSense -->
          <div class="ad-slot ad-slot--banner" data-ad-slot="banner-top" role="complementary" aria-label="Publicidade">
            <span class="ad-slot__label">Banner 320×50 (mobile) / leader responsivo</span>
          </div>

          <main class="content" id="main-content"></main>

          <div class="ad-row">
            <div class="ad-slot ad-slot--medium-rectangle" data-ad-size="300x250" aria-label="Publicidade">
              <span class="ad-slot__label">Retângulo médio 300×250</span>
            </div>
            <div class="ad-slot ad-slot--large-mobile-banner" data-ad-size="320x100" aria-label="Publicidade">
              <span class="ad-slot__label">Banner grande mobile 320×100</span>
            </div>
          </div>
        </div>
      </div>

      <div class="overlay" id="paywall" hidden>
        <div class="modal">
          <h2>Assinatura ElecCalc PRO</h2>
          <p>Após o pagamento aprovado no Mercado Pago, o acesso é liberado automaticamente para esta conta Google (mesmo e-mail / UID).</p>
          <p class="hint">Use o mesmo login Google antes de pagar, para o sistema associar o pagamento ao seu usuário.</p>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" id="btn-pay">Pagar com Mercado Pago</button>
            <button type="button" class="btn btn--ghost" id="btn-pay-close">Depois</button>
          </div>
        </div>
      </div>

      <div class="overlay" id="login-gate" hidden>
        <div class="modal">
          <h2>Entrar com Google</h2>
          <p>Calculadoras para tecnólogos e técnicos em elétrica e automação industrial.</p>
          <button type="button" class="btn btn--primary" id="btn-login">Continuar com Google</button>
          <p class="hint" id="demo-hint"></p>
        </div>
      </div>
    </div>
  `;const t=i.querySelector("#main-nav");nh.forEach(A=>{const I=document.createElement("button");I.type="button",I.className="nav__btn",I.dataset.route=A.id,I.innerHTML=`<span class="nav__ic">${A.icon}</span> ${A.label}`,I.addEventListener("click",()=>{rh(A.id),y()}),t.appendChild(I)});const n=i.querySelector("#main-content"),s=i.querySelector("#paywall"),a=i.querySelector("#login-gate"),h=i.querySelector("#auth-slot"),f=i.querySelector("#sidebar");function y(){f.classList.remove("sidebar--open")}i.querySelector("#nav-toggle").addEventListener("click",()=>{f.classList.toggle("sidebar--open")});function b(){const A=ih();t.querySelectorAll(".nav__btn").forEach(I=>{I.classList.toggle("nav__btn--active",I.dataset.route===A)}),th(A,n)}window.addEventListener("hashchange",b);function S(){const A=xl(),I=i.querySelector("#demo-hint");if(I.textContent=A.demo?"Modo demonstração: Firebase não configurado — todos os módulos liberados para teste local.":"",A.demo){a.hidden=!0,s.hidden=!0,h.innerHTML='<span class="pill pill--demo">Demo local</span>';return}if(!A.uid){a.hidden=!1,s.hidden=!0,h.innerHTML="";return}a.hidden=!0,h.innerHTML=`
      <span class="auth-email">${oh(A.email||"")}</span>
      <button type="button" class="btn btn--small btn--ghost" id="btn-out">Sair</button>
    `,h.querySelector("#btn-out").addEventListener("click",()=>Ul()),s.hidden=!!A.subscriptionActive}i.querySelector("#btn-login").addEventListener("click",()=>Ml()),i.querySelector("#btn-pay").addEventListener("click",()=>eh()),i.querySelector("#btn-pay-close").addEventListener("click",()=>{s.hidden=!0}),Dl(()=>{S(),b()}),b(),S()}function oh(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ah=document.getElementById("app");sh(ah);Ll();
//# sourceMappingURL=index-76ih5jAc.js.map
