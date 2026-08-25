import{c as r}from"./index-Qv2ZdEMF.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],o=r("send",t),s=/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,a=/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{3,4}/g;function n(e){return e!=null&&e.trim()?s.test(e)?{ok:!1,reason:"Email addresses cannot be shared in platform messages."}:(s.lastIndex=0,a.test(e)?{ok:!1,reason:"Phone numbers cannot be shared in platform messages."}:(a.lastIndex=0,{ok:!0})):{ok:!1,reason:"Message cannot be empty."}}export{o as S,n as v};
