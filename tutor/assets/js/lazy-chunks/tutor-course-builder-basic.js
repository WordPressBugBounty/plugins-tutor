"use strict";(self["rspackChunktutor"]=self["rspackChunktutor"]||[]).push([[639],{79017(e,t,r){/* import */var n=r(41594);/* import */var a=/*#__PURE__*/r.n(n);const o={display:"none"};function i(e){let{id:t,value:r}=e;return a().createElement("div",{id:t,style:o},r)}function l(e){let{id:t,announcement:r,ariaLiveType:n="assertive"}=e;// Hide element visually but keep it readable by screen readers
const o={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return a().createElement("div",{id:t,style:o,role:"status","aria-live":n,"aria-atomic":true},r)}function s(){const[e,t]=(0,n.useState)("");const r=(0,n.useCallback)(e=>{if(e!=null){t(e)}},[]);return{announce:r,announcement:e}}//# sourceMappingURL=accessibility.esm.js.map
r.d(t,{},{Aw:i,L4:l,bO:s})},7697(e,t,r){/* import */var n=r(41594);/* import */var a=/*#__PURE__*/r.n(n);/* import */var o=r(75206);/* import */var i=r(37893);/* import */var l=r(79017);const s=/*#__PURE__*/(0,n.createContext)(null);function d(e){const t=(0,n.useContext)(s);(0,n.useEffect)(()=>{if(!t){throw new Error("useDndMonitor must be used within a children of <DndContext>")}const r=t(e);return r},[e,t])}function c(){const[e]=(0,n.useState)(()=>new Set);const t=(0,n.useCallback)(t=>{e.add(t);return()=>e.delete(t)},[e]);const r=(0,n.useCallback)(t=>{let{type:r,event:n}=t;e.forEach(e=>{var t;return(t=e[r])==null?void 0:t.call(e,n)})},[e]);return[r,t]}const u={draggable:"\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  "};const p={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:r}=e;if(r){return"Draggable item "+t.id+" was moved over droppable area "+r.id+"."}return"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:r}=e;if(r){return"Draggable item "+t.id+" was dropped over droppable area "+r.id}return"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function f(e){let{announcements:t=p,container:r,hiddenTextDescribedById:s,screenReaderInstructions:c=u}=e;const{announce:f,announcement:v}=(0,l/* .useAnnouncement */.bO)();const h=(0,i/* .useUniqueId */.YG)("DndLiveRegion");const[g,m]=(0,n.useState)(false);(0,n.useEffect)(()=>{m(true)},[]);d((0,n.useMemo)(()=>({onDragStart(e){let{active:r}=e;f(t.onDragStart({active:r}))},onDragMove(e){let{active:r,over:n}=e;if(t.onDragMove){f(t.onDragMove({active:r,over:n}))}},onDragOver(e){let{active:r,over:n}=e;f(t.onDragOver({active:r,over:n}))},onDragEnd(e){let{active:r,over:n}=e;f(t.onDragEnd({active:r,over:n}))},onDragCancel(e){let{active:r,over:n}=e;f(t.onDragCancel({active:r,over:n}))}}),[f,t]));if(!g){return null}const b=a().createElement(a().Fragment,null,a().createElement(l/* .HiddenText */.Aw,{id:s,value:c.draggable}),a().createElement(l/* .LiveRegion */.L4,{id:h,announcement:v}));return r?(0,o.createPortal)(b,r):b}var v;(function(e){e["DragStart"]="dragStart";e["DragMove"]="dragMove";e["DragEnd"]="dragEnd";e["DragCancel"]="dragCancel";e["DragOver"]="dragOver";e["RegisterDroppable"]="registerDroppable";e["SetDroppableDisabled"]="setDroppableDisabled";e["UnregisterDroppable"]="unregisterDroppable"})(v||(v={}));function h(){}function g(e,t){return(0,n.useMemo)(()=>({sensor:e,options:t!=null?t:{}}),[e,t])}function m(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++){t[r]=arguments[r]}return(0,n.useMemo)(()=>[...t].filter(e=>e!=null),[...t])}const b=/*#__PURE__*/Object.freeze({x:0,y:0});/**
 * Returns the distance between two points
 */function _(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function y(e,t){const r=(0,i/* .getEventCoordinates */.e_)(e);if(!r){return"0 0"}const n={x:(r.x-t.left)/t.width*100,y:(r.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}/**
 * Sort collisions from smallest to greatest value
 */function w(e,t){let{data:{value:r}}=e;let{data:{value:n}}=t;return r-n}/**
 * Sort collisions from greatest to smallest value
 */function x(e,t){let{data:{value:r}}=e;let{data:{value:n}}=t;return n-r}/**
 * Returns the coordinates of the corners of a given rectangle:
 * [TopLeft {x, y}, TopRight {x, y}, BottomLeft {x, y}, BottomRight {x, y}]
 */function A(e){let{left:t,top:r,height:n,width:a}=e;return[{x:t,y:r},{x:t+a,y:r},{x:t,y:r+n},{x:t+a,y:r+n}]}function Y(e,t){if(!e||e.length===0){return null}const[r]=e;return t?r[t]:r}/**
 * Returns the coordinates of the center of a given ClientRect
 */function k(e,t,r){if(t===void 0){t=e.left}if(r===void 0){r=e.top}return{x:t+e.width*.5,y:r+e.height*.5}}/**
 * Returns the closest rectangles from an array of rectangles to the center of a given
 * rectangle.
 */const I=e=>{let{collisionRect:t,droppableRects:r,droppableContainers:n}=e;const a=k(t,t.left,t.top);const o=[];for(const e of n){const{id:t}=e;const n=r.get(t);if(n){const r=_(k(n),a);o.push({id:t,data:{droppableContainer:e,value:r}})}}return o.sort(w)};/**
 * Returns the closest rectangles from an array of rectangles to the corners of
 * another rectangle.
 */const D=e=>{let{collisionRect:t,droppableRects:r,droppableContainers:n}=e;const a=A(t);const o=[];for(const e of n){const{id:t}=e;const n=r.get(t);if(n){const r=A(n);const i=a.reduce((e,t,n)=>{return e+_(r[n],t)},0);const l=Number((i/4).toFixed(4));o.push({id:t,data:{droppableContainer:e,value:l}})}}return o.sort(w)};/**
 * Returns the intersecting rectangle area between two rectangles
 */function C(e,t){const r=Math.max(t.top,e.top);const n=Math.max(t.left,e.left);const a=Math.min(t.left+t.width,e.left+e.width);const o=Math.min(t.top+t.height,e.top+e.height);const i=a-n;const l=o-r;if(n<a&&r<o){const r=t.width*t.height;const n=e.width*e.height;const a=i*l;const o=a/(r+n-a);return Number(o.toFixed(4))}// Rectangles do not overlap, or overlap has an area of zero (edge/corner overlap)
return 0}/**
 * Returns the rectangles that has the greatest intersection area with a given
 * rectangle in an array of rectangles.
 */const S=e=>{let{collisionRect:t,droppableRects:r,droppableContainers:n}=e;const a=[];for(const e of n){const{id:n}=e;const o=r.get(n);if(o){const r=C(o,t);if(r>0){a.push({id:n,data:{droppableContainer:e,value:r}})}}}return a.sort(x)};/**
 * Check if a given point is contained within a bounding rectangle
 */function M(e,t){const{top:r,left:n,bottom:a,right:o}=t;return r<=e.y&&e.y<=a&&n<=e.x&&e.x<=o}/**
 * Returns the rectangles that the pointer is hovering over
 */const E=e=>{let{droppableContainers:t,droppableRects:r,pointerCoordinates:n}=e;if(!n){return[]}const a=[];for(const e of t){const{id:t}=e;const o=r.get(t);if(o&&M(n,o)){/* There may be more than a single rectangle intersecting
       * with the pointer coordinates. In order to sort the
       * colliding rectangles, we measure the distance between
       * the pointer and the corners of the intersecting rectangle
       */const r=A(o);const i=r.reduce((e,t)=>{return e+_(n,t)},0);const l=Number((i/4).toFixed(4));a.push({id:t,data:{droppableContainer:e,value:l}})}}return a.sort(w)};function T(e,t,r){return{...e,scaleX:t&&r?t.width/r.width:1,scaleY:t&&r?t.height/r.height:1}}function H(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:b}function F(e){return function t(t){for(var r=arguments.length,n=new Array(r>1?r-1:0),a=1;a<r;a++){n[a-1]=arguments[a]}return n.reduce((t,r)=>({...t,top:t.top+e*r.y,bottom:t.bottom+e*r.y,left:t.left+e*r.x,right:t.right+e*r.x}),{...t})}}const O=/*#__PURE__*/F(1);function N(e){if(e.startsWith("matrix3d(")){const t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){const t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function K(e,t,r){const n=N(t);if(!n){return e}const{scaleX:a,scaleY:o,x:i,y:l}=n;const s=e.left-i-(1-a)*parseFloat(r);const d=e.top-l-(1-o)*parseFloat(r.slice(r.indexOf(" ")+1));const c=a?e.width/a:e.width;const u=o?e.height/o:e.height;return{width:c,height:u,top:d,right:s+c,bottom:d+u,left:s}}const P={ignoreTransform:false};/**
 * Returns the bounding client rect of an element relative to the viewport.
 */function W(e,t){if(t===void 0){t=P}let r=e.getBoundingClientRect();if(t.ignoreTransform){const{transform:t,transformOrigin:n}=(0,i/* .getWindow */.zk)(e).getComputedStyle(e);if(t){r=K(r,t,n)}}const{top:n,left:a,width:o,height:l,bottom:s,right:d}=r;return{top:n,left:a,width:o,height:l,bottom:s,right:d}}/**
 * Returns the bounding client rect of an element relative to the viewport.
 *
 * @remarks
 * The ClientRect returned by this method does not take into account transforms
 * applied to the element it measures.
 *
 */function L(e){return W(e,{ignoreTransform:true})}function R(e){const t=e.innerWidth;const r=e.innerHeight;return{top:0,left:0,right:t,bottom:r,width:t,height:r}}function B(e,t){if(t===void 0){t=(0,i/* .getWindow */.zk)(e).getComputedStyle(e)}return t.position==="fixed"}function z(e,t){if(t===void 0){t=(0,i/* .getWindow */.zk)(e).getComputedStyle(e)}const r=/(auto|scroll|overlay)/;const n=["overflow","overflowX","overflowY"];return n.some(e=>{const n=t[e];return typeof n==="string"?r.test(n):false})}function U(e,t){const r=[];function n(a){if(t!=null&&r.length>=t){return r}if(!a){return r}if((0,i/* .isDocument */.wz)(a)&&a.scrollingElement!=null&&!r.includes(a.scrollingElement)){r.push(a.scrollingElement);return r}if(!(0,i/* .isHTMLElement */.sb)(a)||(0,i/* .isSVGElement */.xZ)(a)){return r}if(r.includes(a)){return r}const o=(0,i/* .getWindow */.zk)(e).getComputedStyle(a);if(a!==e){if(z(a,o)){r.push(a)}}if(B(a,o)){return r}return n(a.parentNode)}if(!e){return r}return n(e)}function j(e){const[t]=U(e,1);return t!=null?t:null}function q(e){if(!i/* .canUseDOM */.Sw||!e){return null}if((0,i/* .isWindow */.l6)(e)){return e}if(!(0,i/* .isNode */.Ll)(e)){return null}if((0,i/* .isDocument */.wz)(e)||e===(0,i/* .getOwnerDocument */.TW)(e).scrollingElement){return window}if((0,i/* .isHTMLElement */.sb)(e)){return e}return null}function V(e){if((0,i/* .isWindow */.l6)(e)){return e.scrollX}return e.scrollLeft}function G(e){if((0,i/* .isWindow */.l6)(e)){return e.scrollY}return e.scrollTop}function Q(e){return{x:V(e),y:G(e)}}var $;(function(e){e[e["Forward"]=1]="Forward";e[e["Backward"]=-1]="Backward"})($||($={}));function Z(e){if(!i/* .canUseDOM */.Sw||!e){return false}return e===document.scrollingElement}function X(e){const t={x:0,y:0};const r=Z(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth};const n={x:e.scrollWidth-r.width,y:e.scrollHeight-r.height};const a=e.scrollTop<=t.y;const o=e.scrollLeft<=t.x;const i=e.scrollTop>=n.y;const l=e.scrollLeft>=n.x;return{isTop:a,isLeft:o,isBottom:i,isRight:l,maxScroll:n,minScroll:t}}const J={x:.2,y:.2};function ee(e,t,r,n,a){let{top:o,left:i,right:l,bottom:s}=r;if(n===void 0){n=10}if(a===void 0){a=J}const{isTop:d,isBottom:c,isLeft:u,isRight:p}=X(e);const f={x:0,y:0};const v={x:0,y:0};const h={height:t.height*a.y,width:t.width*a.x};if(!d&&o<=t.top+h.height){// Scroll Up
f.y=$.Backward;v.y=n*Math.abs((t.top+h.height-o)/h.height)}else if(!c&&s>=t.bottom-h.height){// Scroll Down
f.y=$.Forward;v.y=n*Math.abs((t.bottom-h.height-s)/h.height)}if(!p&&l>=t.right-h.width){// Scroll Right
f.x=$.Forward;v.x=n*Math.abs((t.right-h.width-l)/h.width)}else if(!u&&i<=t.left+h.width){// Scroll Left
f.x=$.Backward;v.x=n*Math.abs((t.left+h.width-i)/h.width)}return{direction:f,speed:v}}function et(e){if(e===document.scrollingElement){const{innerWidth:e,innerHeight:t}=window;return{top:0,left:0,right:e,bottom:t,width:e,height:t}}const{top:t,left:r,right:n,bottom:a}=e.getBoundingClientRect();return{top:t,left:r,right:n,bottom:a,width:e.clientWidth,height:e.clientHeight}}function er(e){return e.reduce((e,t)=>{return(0,i/* .add */.WQ)(e,Q(t))},b)}function en(e){return e.reduce((e,t)=>{return e+V(t)},0)}function ea(e){return e.reduce((e,t)=>{return e+G(t)},0)}function eo(e,t){if(t===void 0){t=W}if(!e){return}const{top:r,left:n,bottom:a,right:o}=t(e);const i=j(e);if(!i){return}if(a<=0||o<=0||r>=window.innerHeight||n>=window.innerWidth){e.scrollIntoView({block:"center",inline:"center"})}}const ei=[["x",["left","right"],en],["y",["top","bottom"],ea]];class el{constructor(e,t){this.rect=void 0;this.width=void 0;this.height=void 0;this.top=void 0;this.bottom=void 0;this.right=void 0;this.left=void 0;const r=U(t);const n=er(r);this.rect={...e};this.width=e.width;this.height=e.height;for(const[e,t,a]of ei){for(const o of t){Object.defineProperty(this,o,{get:()=>{const t=a(r);const i=n[e]-t;return this.rect[o]+i},enumerable:true})}}Object.defineProperty(this,"rect",{enumerable:false})}}class es{constructor(e){this.target=void 0;this.listeners=[];this.removeAll=()=>{this.listeners.forEach(e=>{var t;return(t=this.target)==null?void 0:t.removeEventListener(...e)})};this.target=e}add(e,t,r){var n;(n=this.target)==null?void 0:n.addEventListener(e,t,r);this.listeners.push([e,t,r])}}function ed(e){// If the `event.target` element is removed from the document events will still be targeted
// at it, and hence won't always bubble up to the window or document anymore.
// If there is any risk of an element being removed while it is being dragged,
// the best practice is to attach the event listeners directly to the target.
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget
const{EventTarget:t}=(0,i/* .getWindow */.zk)(e);return e instanceof t?e:(0,i/* .getOwnerDocument */.TW)(e)}function ec(e,t){const r=Math.abs(e.x);const n=Math.abs(e.y);if(typeof t==="number"){return Math.sqrt(r**2+n**2)>t}if("x"in t&&"y"in t){return r>t.x&&n>t.y}if("x"in t){return r>t.x}if("y"in t){return n>t.y}return false}var eu;(function(e){e["Click"]="click";e["DragStart"]="dragstart";e["Keydown"]="keydown";e["ContextMenu"]="contextmenu";e["Resize"]="resize";e["SelectionChange"]="selectionchange";e["VisibilityChange"]="visibilitychange"})(eu||(eu={}));function ep(e){e.preventDefault()}function ef(e){e.stopPropagation()}var ev;(function(e){e["Space"]="Space";e["Down"]="ArrowDown";e["Right"]="ArrowRight";e["Left"]="ArrowLeft";e["Up"]="ArrowUp";e["Esc"]="Escape";e["Enter"]="Enter";e["Tab"]="Tab"})(ev||(ev={}));const eh={start:[ev.Space,ev.Enter],cancel:[ev.Esc],end:[ev.Space,ev.Enter,ev.Tab]};const eg=(e,t)=>{let{currentCoordinates:r}=t;switch(e.code){case ev.Right:return{...r,x:r.x+25};case ev.Left:return{...r,x:r.x-25};case ev.Down:return{...r,y:r.y+25};case ev.Up:return{...r,y:r.y-25}}return undefined};class em{constructor(e){this.props=void 0;this.autoScrollEnabled=false;this.referenceCoordinates=void 0;this.listeners=void 0;this.windowListeners=void 0;this.props=e;const{event:{target:t}}=e;this.props=e;this.listeners=new es((0,i/* .getOwnerDocument */.TW)(t));this.windowListeners=new es((0,i/* .getWindow */.zk)(t));this.handleKeyDown=this.handleKeyDown.bind(this);this.handleCancel=this.handleCancel.bind(this);this.attach()}attach(){this.handleStart();this.windowListeners.add(eu.Resize,this.handleCancel);this.windowListeners.add(eu.VisibilityChange,this.handleCancel);setTimeout(()=>this.listeners.add(eu.Keydown,this.handleKeyDown))}handleStart(){const{activeNode:e,onStart:t}=this.props;const r=e.node.current;if(r){eo(r)}t(b)}handleKeyDown(e){if((0,i/* .isKeyboardEvent */.kx)(e)){const{active:t,context:r,options:n}=this.props;const{keyboardCodes:a=eh,coordinateGetter:o=eg,scrollBehavior:l="smooth"}=n;const{code:s}=e;if(a.end.includes(s)){this.handleEnd(e);return}if(a.cancel.includes(s)){this.handleCancel(e);return}const{collisionRect:d}=r.current;const c=d?{x:d.left,y:d.top}:b;if(!this.referenceCoordinates){this.referenceCoordinates=c}const u=o(e,{active:t,context:r.current,currentCoordinates:c});if(u){const t=(0,i/* .subtract */.Re)(u,c);const n={x:0,y:0};const{scrollableAncestors:a}=r.current;for(const r of a){const a=e.code;const{isTop:o,isRight:i,isLeft:s,isBottom:d,maxScroll:c,minScroll:p}=X(r);const f=et(r);const v={x:Math.min(a===ev.Right?f.right-f.width/2:f.right,Math.max(a===ev.Right?f.left:f.left+f.width/2,u.x)),y:Math.min(a===ev.Down?f.bottom-f.height/2:f.bottom,Math.max(a===ev.Down?f.top:f.top+f.height/2,u.y))};const h=a===ev.Right&&!i||a===ev.Left&&!s;const g=a===ev.Down&&!d||a===ev.Up&&!o;if(h&&v.x!==u.x){const e=r.scrollLeft+t.x;const o=a===ev.Right&&e<=c.x||a===ev.Left&&e>=p.x;if(o&&!t.y){// We don't need to update coordinates, the scroll adjustment alone will trigger
// logic to auto-detect the new container we are over
r.scrollTo({left:e,behavior:l});return}if(o){n.x=r.scrollLeft-e}else{n.x=a===ev.Right?r.scrollLeft-c.x:r.scrollLeft-p.x}if(n.x){r.scrollBy({left:-n.x,behavior:l})}break}else if(g&&v.y!==u.y){const e=r.scrollTop+t.y;const o=a===ev.Down&&e<=c.y||a===ev.Up&&e>=p.y;if(o&&!t.x){// We don't need to update coordinates, the scroll adjustment alone will trigger
// logic to auto-detect the new container we are over
r.scrollTo({top:e,behavior:l});return}if(o){n.y=r.scrollTop-e}else{n.y=a===ev.Down?r.scrollTop-c.y:r.scrollTop-p.y}if(n.y){r.scrollBy({top:-n.y,behavior:l})}break}}this.handleMove(e,(0,i/* .add */.WQ)((0,i/* .subtract */.Re)(u,this.referenceCoordinates),n))}}}handleMove(e,t){const{onMove:r}=this.props;e.preventDefault();r(t)}handleEnd(e){const{onEnd:t}=this.props;e.preventDefault();this.detach();t()}handleCancel(e){const{onCancel:t}=this.props;e.preventDefault();this.detach();t()}detach(){this.listeners.removeAll();this.windowListeners.removeAll()}}em.activators=[{eventName:"onKeyDown",handler:(e,t,r)=>{let{keyboardCodes:n=eh,onActivation:a}=t;let{active:o}=r;const{code:i}=e.nativeEvent;if(n.start.includes(i)){const t=o.activatorNode.current;if(t&&e.target!==t){return false}e.preventDefault();a==null?void 0:a({event:e.nativeEvent});return true}return false}}];function eb(e){return Boolean(e&&"distance"in e)}function e_(e){return Boolean(e&&"delay"in e)}class ey{constructor(e,t,r){var n;if(r===void 0){r=ed(e.event.target)}this.props=void 0;this.events=void 0;this.autoScrollEnabled=true;this.document=void 0;this.activated=false;this.initialCoordinates=void 0;this.timeoutId=null;this.listeners=void 0;this.documentListeners=void 0;this.windowListeners=void 0;this.props=e;this.events=t;const{event:a}=e;const{target:o}=a;this.props=e;this.events=t;this.document=(0,i/* .getOwnerDocument */.TW)(o);this.documentListeners=new es(this.document);this.listeners=new es(r);this.windowListeners=new es((0,i/* .getWindow */.zk)(o));this.initialCoordinates=(n=(0,i/* .getEventCoordinates */.e_)(a))!=null?n:b;this.handleStart=this.handleStart.bind(this);this.handleMove=this.handleMove.bind(this);this.handleEnd=this.handleEnd.bind(this);this.handleCancel=this.handleCancel.bind(this);this.handleKeydown=this.handleKeydown.bind(this);this.removeTextSelection=this.removeTextSelection.bind(this);this.attach()}attach(){const{events:e,props:{options:{activationConstraint:t,bypassActivationConstraint:r}}}=this;this.listeners.add(e.move.name,this.handleMove,{passive:false});this.listeners.add(e.end.name,this.handleEnd);if(e.cancel){this.listeners.add(e.cancel.name,this.handleCancel)}this.windowListeners.add(eu.Resize,this.handleCancel);this.windowListeners.add(eu.DragStart,ep);this.windowListeners.add(eu.VisibilityChange,this.handleCancel);this.windowListeners.add(eu.ContextMenu,ep);this.documentListeners.add(eu.Keydown,this.handleKeydown);if(t){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options})){return this.handleStart()}if(e_(t)){this.timeoutId=setTimeout(this.handleStart,t.delay);this.handlePending(t);return}if(eb(t)){this.handlePending(t);return}}this.handleStart()}detach(){this.listeners.removeAll();this.windowListeners.removeAll();// Wait until the next event loop before removing document listeners
// This is necessary because we listen for `click` and `selection` events on the document
setTimeout(this.documentListeners.removeAll,50);if(this.timeoutId!==null){clearTimeout(this.timeoutId);this.timeoutId=null}}handlePending(e,t){const{active:r,onPending:n}=this.props;n(r,e,this.initialCoordinates,t)}handleStart(){const{initialCoordinates:e}=this;const{onStart:t}=this.props;if(e){this.activated=true;// Stop propagation of click events once activation constraints are met
this.documentListeners.add(eu.Click,ef,{capture:true});// Remove any text selection from the document
this.removeTextSelection();// Prevent further text selection while dragging
this.documentListeners.add(eu.SelectionChange,this.removeTextSelection);t(e)}}handleMove(e){var t;const{activated:r,initialCoordinates:n,props:a}=this;const{onMove:o,options:{activationConstraint:l}}=a;if(!n){return}const s=(t=(0,i/* .getEventCoordinates */.e_)(e))!=null?t:b;const d=(0,i/* .subtract */.Re)(n,s);// Constraint validation
if(!r&&l){if(eb(l)){if(l.tolerance!=null&&ec(d,l.tolerance)){return this.handleCancel()}if(ec(d,l.distance)){return this.handleStart()}}if(e_(l)){if(ec(d,l.tolerance)){return this.handleCancel()}}this.handlePending(l,d);return}if(e.cancelable){e.preventDefault()}o(s)}handleEnd(){const{onAbort:e,onEnd:t}=this.props;this.detach();if(!this.activated){e(this.props.active)}t()}handleCancel(){const{onAbort:e,onCancel:t}=this.props;this.detach();if(!this.activated){e(this.props.active)}t()}handleKeydown(e){if(e.code===ev.Esc){this.handleCancel()}}removeTextSelection(){var e;(e=this.document.getSelection())==null?void 0:e.removeAllRanges()}}const ew={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}};class ex extends ey{constructor(e){const{event:t}=e;// Pointer events stop firing if the target is unmounted while dragging
// Therefore we attach listeners to the owner document instead
const r=(0,i/* .getOwnerDocument */.TW)(t.target);super(e,ew,r)}}ex.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:r}=e;let{onActivation:n}=t;if(!r.isPrimary||r.button!==0){return false}n==null?void 0:n({event:r});return true}}];const eA={move:{name:"mousemove"},end:{name:"mouseup"}};var eY;(function(e){e[e["RightClick"]=2]="RightClick"})(eY||(eY={}));class ek extends ey{constructor(e){super(e,eA,(0,i/* .getOwnerDocument */.TW)(e.event.target))}}ek.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:r}=e;let{onActivation:n}=t;if(r.button===eY.RightClick){return false}n==null?void 0:n({event:r});return true}}];const eI={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}};class eD extends ey{constructor(e){super(e,eI)}static setup(){// Adding a non-capture and non-passive `touchmove` listener in order
// to force `event.preventDefault()` calls to work in dynamically added
// touchmove event handlers. This is required for iOS Safari.
window.addEventListener(eI.move.name,e,{capture:false,passive:false});return function t(){window.removeEventListener(eI.move.name,e)};// We create a new handler because the teardown function of another sensor
// could remove our event listener if we use a referentially equal listener.
function e(){}}}eD.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:r}=e;let{onActivation:n}=t;const{touches:a}=r;if(a.length>1){return false}n==null?void 0:n({event:r});return true}}];var eC;(function(e){e[e["Pointer"]=0]="Pointer";e[e["DraggableRect"]=1]="DraggableRect"})(eC||(eC={}));var eS;(function(e){e[e["TreeOrder"]=0]="TreeOrder";e[e["ReversedTreeOrder"]=1]="ReversedTreeOrder"})(eS||(eS={}));function eM(e){let{acceleration:t,activator:r=eC.Pointer,canScroll:a,draggingRect:o,enabled:l,interval:s=5,order:d=eS.TreeOrder,pointerCoordinates:c,scrollableAncestors:u,scrollableAncestorRects:p,delta:f,threshold:v}=e;const h=eT({delta:f,disabled:!l});const[g,m]=(0,i/* .useInterval */.$$)();const b=(0,n.useRef)({x:0,y:0});const _=(0,n.useRef)({x:0,y:0});const y=(0,n.useMemo)(()=>{switch(r){case eC.Pointer:return c?{top:c.y,bottom:c.y,left:c.x,right:c.x}:null;case eC.DraggableRect:return o}},[r,o,c]);const w=(0,n.useRef)(null);const x=(0,n.useCallback)(()=>{const e=w.current;if(!e){return}const t=b.current.x*_.current.x;const r=b.current.y*_.current.y;e.scrollBy(t,r)},[]);const A=(0,n.useMemo)(()=>d===eS.TreeOrder?[...u].reverse():u,[d,u]);(0,n.useEffect)(()=>{if(!l||!u.length||!y){m();return}for(const e of A){if((a==null?void 0:a(e))===false){continue}const r=u.indexOf(e);const n=p[r];if(!n){continue}const{direction:o,speed:i}=ee(e,n,y,t,v);for(const e of["x","y"]){if(!h[e][o[e]]){i[e]=0;o[e]=0}}if(i.x>0||i.y>0){m();w.current=e;g(x,s);b.current=i;_.current=o;return}}b.current={x:0,y:0};_.current={x:0,y:0};m()},[t,x,a,m,l,s,JSON.stringify(y),JSON.stringify(h),g,u,A,p,JSON.stringify(v)])}const eE={x:{[$.Backward]:false,[$.Forward]:false},y:{[$.Backward]:false,[$.Forward]:false}};function eT(e){let{delta:t,disabled:r}=e;const n=(0,i/* .usePrevious */.ZC)(t);return(0,i/* .useLazyMemo */.KG)(e=>{if(r||!n||!e){// Reset scroll intent tracking when auto-scrolling is disabled
return eE}const a={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};// Keep track of the user intent to scroll in each direction for both axis
return{x:{[$.Backward]:e.x[$.Backward]||a.x===-1,[$.Forward]:e.x[$.Forward]||a.x===1},y:{[$.Backward]:e.y[$.Backward]||a.y===-1,[$.Forward]:e.y[$.Forward]||a.y===1}}},[r,t,n])}function eH(e,t){const r=t!=null?e.get(t):undefined;const n=r?r.node.current:null;return(0,i/* .useLazyMemo */.KG)(e=>{var r;if(t==null){return null}// In some cases, the draggable node can unmount while dragging
// This is the case for virtualized lists. In those situations,
// we fall back to the last known value for that node.
return(r=n!=null?n:e)!=null?r:null},[n,t])}function eF(e,t){return(0,n.useMemo)(()=>e.reduce((e,r)=>{const{sensor:n}=r;const a=n.activators.map(e=>({eventName:e.eventName,handler:t(e.handler,r)}));return[...e,...a]},[]),[e,t])}var eO;(function(e){e[e["Always"]=0]="Always";e[e["BeforeDragging"]=1]="BeforeDragging";e[e["WhileDragging"]=2]="WhileDragging"})(eO||(eO={}));var eN;(function(e){e["Optimized"]="optimized"})(eN||(eN={}));const eK=/*#__PURE__*/new Map;function eP(e,t){let{dragging:r,dependencies:a,config:o}=t;const[l,s]=(0,n.useState)(null);const{frequency:d,measure:c,strategy:u}=o;const p=(0,n.useRef)(e);const f=b();const v=(0,i/* .useLatestValue */.YN)(f);const h=(0,n.useCallback)(function(e){if(e===void 0){e=[]}if(v.current){return}s(t=>{if(t===null){return e}return t.concat(e.filter(e=>!t.includes(e)))})},[v]);const g=(0,n.useRef)(null);const m=(0,i/* .useLazyMemo */.KG)(t=>{if(f&&!r){return eK}if(!t||t===eK||p.current!==e||l!=null){const t=new Map;for(let r of e){if(!r){continue}if(l&&l.length>0&&!l.includes(r.id)&&r.rect.current){// This container does not need to be re-measured
t.set(r.id,r.rect.current);continue}const e=r.node.current;const n=e?new el(c(e),e):null;r.rect.current=n;if(n){t.set(r.id,n)}}return t}return t},[e,l,r,f,c]);(0,n.useEffect)(()=>{p.current=e},[e]);(0,n.useEffect)(()=>{if(f){return}h()},[r,f]);(0,n.useEffect)(()=>{if(l&&l.length>0){s(null)}},[JSON.stringify(l)]);(0,n.useEffect)(()=>{if(f||typeof d!=="number"||g.current!==null){return}g.current=setTimeout(()=>{h();g.current=null},d)},[d,f,h,...a]);return{droppableRects:m,measureDroppableContainers:h,measuringScheduled:l!=null};function b(){switch(u){case eO.Always:return false;case eO.BeforeDragging:return r;default:return!r}}}function eW(e,t){return(0,i/* .useLazyMemo */.KG)(r=>{if(!e){return null}if(r){return r}return typeof t==="function"?t(e):e},[t,e])}function eL(e,t){return eW(e,t)}/**
 * Returns a new MutationObserver instance.
 * If `MutationObserver` is undefined in the execution environment, returns `undefined`.
 */function eR(e){let{callback:t,disabled:r}=e;const a=(0,i/* .useEvent */._q)(t);const o=(0,n.useMemo)(()=>{if(r||typeof window==="undefined"||typeof window.MutationObserver==="undefined"){return undefined}const{MutationObserver:e}=window;return new e(a)},[a,r]);(0,n.useEffect)(()=>{return()=>o==null?void 0:o.disconnect()},[o]);return o}/**
 * Returns a new ResizeObserver instance bound to the `onResize` callback.
 * If `ResizeObserver` is undefined in the execution environment, returns `undefined`.
 */function eB(e){let{callback:t,disabled:r}=e;const a=(0,i/* .useEvent */._q)(t);const o=(0,n.useMemo)(()=>{if(r||typeof window==="undefined"||typeof window.ResizeObserver==="undefined"){return undefined}const{ResizeObserver:e}=window;return new e(a)},[r]);(0,n.useEffect)(()=>{return()=>o==null?void 0:o.disconnect()},[o]);return o}function ez(e){return new el(W(e),e)}function eU(e,t,r){if(t===void 0){t=ez}const[a,o]=(0,n.useState)(null);function l(){o(n=>{if(!e){return null}if(e.isConnected===false){var a;// Fall back to last rect we measured if the element is
// no longer connected to the DOM.
return(a=n!=null?n:r)!=null?a:null}const o=t(e);if(JSON.stringify(n)===JSON.stringify(o)){return n}return o})}const s=eR({callback(t){if(!e){return}for(const r of t){const{type:t,target:n}=r;if(t==="childList"&&n instanceof HTMLElement&&n.contains(e)){l();break}}}});const d=eB({callback:l});(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{l();if(e){d==null?void 0:d.observe(e);s==null?void 0:s.observe(document.body,{childList:true,subtree:true})}else{d==null?void 0:d.disconnect();s==null?void 0:s.disconnect()}},[e]);return a}function ej(e){const t=eW(e);return H(e,t)}const eq=[];function eV(e){const t=(0,n.useRef)(e);const r=(0,i/* .useLazyMemo */.KG)(r=>{if(!e){return eq}if(r&&r!==eq&&e&&t.current&&e.parentNode===t.current.parentNode){return r}return U(e)},[e]);(0,n.useEffect)(()=>{t.current=e},[e]);return r}function eG(e){const[t,r]=(0,n.useState)(null);const a=(0,n.useRef)(e);// To-do: Throttle the handleScroll callback
const o=(0,n.useCallback)(e=>{const t=q(e.target);if(!t){return}r(e=>{if(!e){return null}e.set(t,Q(t));return new Map(e)})},[]);(0,n.useEffect)(()=>{const t=a.current;if(e!==t){n(t);const i=e.map(e=>{const t=q(e);if(t){t.addEventListener("scroll",o,{passive:true});return[t,Q(t)]}return null}).filter(e=>e!=null);r(i.length?new Map(i):null);a.current=e}return()=>{n(e);n(t)};function n(e){e.forEach(e=>{const t=q(e);t==null?void 0:t.removeEventListener("scroll",o)})}},[o,e]);return(0,n.useMemo)(()=>{if(e.length){return t?Array.from(t.values()).reduce((e,t)=>(0,i/* .add */.WQ)(e,t),b):er(e)}return b},[e,t])}function eQ(e,t){if(t===void 0){t=[]}const r=(0,n.useRef)(null);(0,n.useEffect)(()=>{r.current=null},t);(0,n.useEffect)(()=>{const t=e!==b;if(t&&!r.current){r.current=e}if(!t&&r.current){r.current=null}},[e]);return r.current?(0,i/* .subtract */.Re)(e,r.current):b}function e$(e){(0,n.useEffect)(()=>{if(!i/* .canUseDOM */.Sw){return}const t=e.map(e=>{let{sensor:t}=e;return t.setup==null?void 0:t.setup()});return()=>{for(const e of t){e==null?void 0:e()}}},// eslint-disable-next-line react-hooks/exhaustive-deps
e.map(e=>{let{sensor:t}=e;return t}))}function eZ(e,t){return(0,n.useMemo)(()=>{return e.reduce((e,r)=>{let{eventName:n,handler:a}=r;e[n]=e=>{a(e,t)};return e},{})},[e,t])}function eX(e){return(0,n.useMemo)(()=>e?R(e):null,[e])}const eJ=[];function e0(e,t){if(t===void 0){t=W}const[r]=e;const a=eX(r?(0,i/* .getWindow */.zk)(r):null);const[o,l]=(0,n.useState)(eJ);function s(){l(()=>{if(!e.length){return eJ}return e.map(e=>Z(e)?a:new el(t(e),e))})}const d=eB({callback:s});(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{d==null?void 0:d.disconnect();s();e.forEach(e=>d==null?void 0:d.observe(e))},[e]);return o}function e1(e){if(!e){return null}if(e.children.length>1){return e}const t=e.children[0];return(0,i/* .isHTMLElement */.sb)(t)?t:e}function e2(e){let{measure:t}=e;const[r,a]=(0,n.useState)(null);const o=(0,n.useCallback)(e=>{for(const{target:r}of e){if((0,i/* .isHTMLElement */.sb)(r)){a(e=>{const n=t(r);return e?{...e,width:n.width,height:n.height}:n});break}}},[t]);const l=eB({callback:o});const s=(0,n.useCallback)(e=>{const r=e1(e);l==null?void 0:l.disconnect();if(r){l==null?void 0:l.observe(r)}a(r?t(r):null)},[t,l]);const[d,c]=(0,i/* .useNodeRef */.lk)(s);return(0,n.useMemo)(()=>({nodeRef:d,rect:r,setRef:c}),[r,d,c])}const e4=[{sensor:ex,options:{}},{sensor:em,options:{}}];const e6={current:{}};const e5={draggable:{measure:L},droppable:{measure:L,strategy:eO.WhileDragging,frequency:eN.Optimized},dragOverlay:{measure:W}};class e3 extends Map{get(e){var t;return e!=null?(t=super.get(e))!=null?t:undefined:undefined}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(e=>{let{disabled:t}=e;return!t})}getNodeFor(e){var t,r;return(t=(r=this.get(e))==null?void 0:r.node.current)!=null?t:undefined}}const e8={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:/*#__PURE__*/new Map,droppableRects:/*#__PURE__*/new Map,droppableContainers:/*#__PURE__*/new e3,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:h},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:e5,measureDroppableContainers:h,windowRect:null,measuringScheduled:false};const e7={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:h,draggableNodes:/*#__PURE__*/new Map,over:null,measureDroppableContainers:h};const e9=/*#__PURE__*/(0,n.createContext)(e7);const te=/*#__PURE__*/(0,n.createContext)(e8);function tt(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new e3}}}function tr(e,t){switch(t.type){case v.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case v.DragMove:if(e.draggable.active==null){return e}return{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case v.DragEnd:case v.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case v.RegisterDroppable:{const{element:r}=t;const{id:n}=r;const a=new e3(e.droppable.containers);a.set(n,r);return{...e,droppable:{...e.droppable,containers:a}}}case v.SetDroppableDisabled:{const{id:r,key:n,disabled:a}=t;const o=e.droppable.containers.get(r);if(!o||n!==o.key){return e}const i=new e3(e.droppable.containers);i.set(r,{...o,disabled:a});return{...e,droppable:{...e.droppable,containers:i}}}case v.UnregisterDroppable:{const{id:r,key:n}=t;const a=e.droppable.containers.get(r);if(!a||n!==a.key){return e}const o=new e3(e.droppable.containers);o.delete(r);return{...e,droppable:{...e.droppable,containers:o}}}default:{return e}}}function tn(e){let{disabled:t}=e;const{active:r,activatorEvent:a,draggableNodes:o}=(0,n.useContext)(e9);const l=(0,i/* .usePrevious */.ZC)(a);const s=(0,i/* .usePrevious */.ZC)(r==null?void 0:r.id);// Restore keyboard focus on the activator node
(0,n.useEffect)(()=>{if(t){return}if(!a&&l&&s!=null){if(!(0,i/* .isKeyboardEvent */.kx)(l)){return}if(document.activeElement===l.target){// No need to restore focus
return}const e=o.get(s);if(!e){return}const{activatorNode:t,node:r}=e;if(!t.current&&!r.current){return}requestAnimationFrame(()=>{for(const e of[t.current,r.current]){if(!e){continue}const t=(0,i/* .findFirstFocusableNode */.ag)(e);if(t){t.focus();break}}})}},[a,t,o,s,l]);return null}function ta(e,t){let{transform:r,...n}=t;return e!=null&&e.length?e.reduce((e,t)=>{return t({transform:e,...n})},r):r}function to(e){return(0,n.useMemo)(()=>({draggable:{...e5.draggable,...e==null?void 0:e.draggable},droppable:{...e5.droppable,...e==null?void 0:e.droppable},dragOverlay:{...e5.dragOverlay,...e==null?void 0:e.dragOverlay}}),[e==null?void 0:e.draggable,e==null?void 0:e.droppable,e==null?void 0:e.dragOverlay])}function ti(e){let{activeNode:t,measure:r,initialRect:a,config:o=true}=e;const l=(0,n.useRef)(false);const{x:s,y:d}=typeof o==="boolean"?{x:o,y:o}:o;(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{const e=!s&&!d;if(e||!t){l.current=false;return}if(l.current||!a){// Return early if layout shift scroll compensation was already attempted
// or if there is no initialRect to compare to.
return}// Get the most up to date node ref for the active draggable
const n=t==null?void 0:t.node.current;if(!n||n.isConnected===false){// Return early if there is no attached node ref or if the node is
// disconnected from the document.
return}const o=r(n);const i=H(o,a);if(!s){i.x=0}if(!d){i.y=0}// Only perform layout shift scroll compensation once
l.current=true;if(Math.abs(i.x)>0||Math.abs(i.y)>0){const e=j(n);if(e){e.scrollBy({top:i.y,left:i.x})}}},[t,s,d,a,r])}const tl=/*#__PURE__*/(0,n.createContext)({...b,scaleX:1,scaleY:1});var ts;(function(e){e[e["Uninitialized"]=0]="Uninitialized";e[e["Initializing"]=1]="Initializing";e[e["Initialized"]=2]="Initialized"})(ts||(ts={}));const td=/*#__PURE__*/(0,n.memo)(function e(e){var t,r,l,d;let{id:u,accessibility:p,autoScroll:h=true,children:g,sensors:m=e4,collisionDetection:b=S,measuring:_,modifiers:y,...w}=e;const x=(0,n.useReducer)(tr,undefined,tt);const[A,k]=x;const[I,D]=c();const[C,M]=(0,n.useState)(ts.Uninitialized);const E=C===ts.Initialized;const{draggable:{active:H,nodes:F,translate:N},droppable:{containers:K}}=A;const P=H!=null?F.get(H):null;const W=(0,n.useRef)({initial:null,translated:null});const L=(0,n.useMemo)(()=>{var e;return H!=null?{id:H,// It's possible for the active node to unmount while dragging
data:(e=P==null?void 0:P.data)!=null?e:e6,rect:W}:null},[H,P]);const R=(0,n.useRef)(null);const[B,z]=(0,n.useState)(null);const[U,j]=(0,n.useState)(null);const q=(0,i/* .useLatestValue */.YN)(w,Object.values(w));const V=(0,i/* .useUniqueId */.YG)("DndDescribedBy",u);const G=(0,n.useMemo)(()=>K.getEnabled(),[K]);const Q=to(_);const{droppableRects:$,measureDroppableContainers:Z,measuringScheduled:X}=eP(G,{dragging:E,dependencies:[N.x,N.y],config:Q.droppable});const J=eH(F,H);const ee=(0,n.useMemo)(()=>U?(0,i/* .getEventCoordinates */.e_)(U):null,[U]);const et=eK();const er=eL(J,Q.draggable.measure);ti({activeNode:H!=null?F.get(H):null,config:et.layoutShiftCompensation,initialRect:er,measure:Q.draggable.measure});const en=eU(J,Q.draggable.measure,er);const ea=eU(J?J.parentElement:null);const eo=(0,n.useRef)({activatorEvent:null,active:null,activeNode:J,collisionRect:null,collisions:null,droppableRects:$,draggableNodes:F,draggingNode:null,draggingNodeRect:null,droppableContainers:K,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null});const ei=K.getNodeFor((t=eo.current.over)==null?void 0:t.id);const el=e2({measure:Q.dragOverlay.measure});// Use the rect of the drag overlay if it is mounted
const es=(r=el.nodeRef.current)!=null?r:J;const ed=E?(l=el.rect)!=null?l:en:null;const ec=Boolean(el.nodeRef.current&&el.rect);// The delta between the previous and new position of the draggable node
// is only relevant when there is no drag overlay
const eu=ej(ec?null:en);// Get the window rect of the dragging node
const ep=eX(es?(0,i/* .getWindow */.zk)(es):null);// Get scrollable ancestors of the dragging node
const ef=eV(E?ei!=null?ei:J:null);const ev=e0(ef);// Apply modifiers
const eh=ta(y,{transform:{x:N.x-eu.x,y:N.y-eu.y,scaleX:1,scaleY:1},activatorEvent:U,active:L,activeNodeRect:en,containerNodeRect:ea,draggingNodeRect:ed,over:eo.current.over,overlayNodeRect:el.rect,scrollableAncestors:ef,scrollableAncestorRects:ev,windowRect:ep});const eg=ee?(0,i/* .add */.WQ)(ee,N):null;const em=eG(ef);// Represents the scroll delta since dragging was initiated
const eb=eQ(em);// Represents the scroll delta since the last time the active node rect was measured
const e_=eQ(em,[en]);const ey=(0,i/* .add */.WQ)(eh,eb);const ew=ed?O(ed,eh):null;const ex=L&&ew?b({active:L,collisionRect:ew,droppableRects:$,droppableContainers:G,pointerCoordinates:eg}):null;const eA=Y(ex,"id");const[eY,ek]=(0,n.useState)(null);// When there is no drag overlay used, we need to account for the
// window scroll delta
const eI=ec?eh:(0,i/* .add */.WQ)(eh,e_);const eD=T(eI,(d=eY==null?void 0:eY.rect)!=null?d:null,en);const eC=(0,n.useRef)(null);const eS=(0,n.useCallback)((e,t)=>{let{sensor:r,options:n}=t;if(R.current==null){return}const a=F.get(R.current);if(!a){return}const i=e.nativeEvent;const l=new r({active:R.current,activeNode:a,event:i,options:n,// Sensors need to be instantiated with refs for arguments that change over time
// otherwise they are frozen in time with the stale arguments
context:eo,onAbort(e){const t=F.get(e);if(!t){return}const{onDragAbort:r}=q.current;const n={id:e};r==null?void 0:r(n);I({type:"onDragAbort",event:n})},onPending(e,t,r,n){const a=F.get(e);if(!a){return}const{onDragPending:o}=q.current;const i={id:e,constraint:t,initialCoordinates:r,offset:n};o==null?void 0:o(i);I({type:"onDragPending",event:i})},onStart(e){const t=R.current;if(t==null){return}const r=F.get(t);if(!r){return}const{onDragStart:n}=q.current;const a={activatorEvent:i,active:{id:t,data:r.data,rect:W}};(0,o.unstable_batchedUpdates)(()=>{n==null?void 0:n(a);M(ts.Initializing);k({type:v.DragStart,initialCoordinates:e,active:t});I({type:"onDragStart",event:a});z(eC.current);j(i)})},onMove(e){k({type:v.DragMove,coordinates:e})},onEnd:s(v.DragEnd),onCancel:s(v.DragCancel)});eC.current=l;function s(e){return async function t(){const{active:t,collisions:r,over:n,scrollAdjustedTranslate:a}=eo.current;let l=null;if(t&&a){const{cancelDrop:o}=q.current;l={activatorEvent:i,active:t,collisions:r,delta:a,over:n};if(e===v.DragEnd&&typeof o==="function"){const t=await Promise.resolve(o(l));if(t){e=v.DragCancel}}}R.current=null;(0,o.unstable_batchedUpdates)(()=>{k({type:e});M(ts.Uninitialized);ek(null);z(null);j(null);eC.current=null;const t=e===v.DragEnd?"onDragEnd":"onDragCancel";if(l){const e=q.current[t];e==null?void 0:e(l);I({type:t,event:l})}})}}},[F]);const eE=(0,n.useCallback)((e,t)=>{return(r,n)=>{const a=r.nativeEvent;const o=F.get(n);if(R.current!==null||// No active draggable
!o||// Event has already been captured
a.dndKit||a.defaultPrevented){return}const i={active:o};const l=e(r,t.options,i);if(l===true){a.dndKit={capturedBy:t.sensor};R.current=n;eS(r,t)}}},[F,eS]);const eT=eF(m,eE);e$(m);(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{if(en&&C===ts.Initializing){M(ts.Initialized)}},[en,C]);(0,n.useEffect)(()=>{const{onDragMove:e}=q.current;const{active:t,activatorEvent:r,collisions:n,over:a}=eo.current;if(!t||!r){return}const i={active:t,activatorEvent:r,collisions:n,delta:{x:ey.x,y:ey.y},over:a};(0,o.unstable_batchedUpdates)(()=>{e==null?void 0:e(i);I({type:"onDragMove",event:i})})},[ey.x,ey.y]);(0,n.useEffect)(()=>{const{active:e,activatorEvent:t,collisions:r,droppableContainers:n,scrollAdjustedTranslate:a}=eo.current;if(!e||R.current==null||!t||!a){return}const{onDragOver:i}=q.current;const l=n.get(eA);const s=l&&l.rect.current?{id:l.id,rect:l.rect.current,data:l.data,disabled:l.disabled}:null;const d={active:e,activatorEvent:t,collisions:r,delta:{x:a.x,y:a.y},over:s};(0,o.unstable_batchedUpdates)(()=>{ek(s);i==null?void 0:i(d);I({type:"onDragOver",event:d})})},[eA]);(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{eo.current={activatorEvent:U,active:L,activeNode:J,collisionRect:ew,collisions:ex,droppableRects:$,draggableNodes:F,draggingNode:es,draggingNodeRect:ed,droppableContainers:K,over:eY,scrollableAncestors:ef,scrollAdjustedTranslate:ey};W.current={initial:ed,translated:ew}},[L,J,ex,ew,F,es,ed,$,K,eY,ef,ey]);eM({...et,delta:N,draggingRect:ew,pointerCoordinates:eg,scrollableAncestors:ef,scrollableAncestorRects:ev});const eO=(0,n.useMemo)(()=>{const e={active:L,activeNode:J,activeNodeRect:en,activatorEvent:U,collisions:ex,containerNodeRect:ea,dragOverlay:el,draggableNodes:F,droppableContainers:K,droppableRects:$,over:eY,measureDroppableContainers:Z,scrollableAncestors:ef,scrollableAncestorRects:ev,measuringConfiguration:Q,measuringScheduled:X,windowRect:ep};return e},[L,J,en,U,ex,ea,el,F,K,$,eY,Z,ef,ev,Q,X,ep]);const eN=(0,n.useMemo)(()=>{const e={activatorEvent:U,activators:eT,active:L,activeNodeRect:en,ariaDescribedById:{draggable:V},dispatch:k,draggableNodes:F,over:eY,measureDroppableContainers:Z};return e},[U,eT,L,en,k,V,F,eY,Z]);return a().createElement(s.Provider,{value:D},a().createElement(e9.Provider,{value:eN},a().createElement(te.Provider,{value:eO},a().createElement(tl.Provider,{value:eD},g)),a().createElement(tn,{disabled:(p==null?void 0:p.restoreFocus)===false})),a().createElement(f,{...p,hiddenTextDescribedById:V}));function eK(){const e=(B==null?void 0:B.autoScrollEnabled)===false;const t=typeof h==="object"?h.enabled===false:h===false;const r=E&&!e&&!t;if(typeof h==="object"){return{...h,enabled:r}}return{enabled:r}}});const tc=/*#__PURE__*/(0,n.createContext)(null);const tu="button";const tp="Draggable";function tf(e){let{id:t,data:r,disabled:a=false,attributes:o}=e;const l=(0,i/* .useUniqueId */.YG)(tp);const{activators:s,activatorEvent:d,active:c,activeNodeRect:u,ariaDescribedById:p,draggableNodes:f,over:v}=(0,n.useContext)(e9);const{role:h=tu,roleDescription:g="draggable",tabIndex:m=0}=o!=null?o:{};const b=(c==null?void 0:c.id)===t;const _=(0,n.useContext)(b?tl:tc);const[y,w]=(0,i/* .useNodeRef */.lk)();const[x,A]=(0,i/* .useNodeRef */.lk)();const Y=eZ(s,t);const k=(0,i/* .useLatestValue */.YN)(r);(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{f.set(t,{id:t,key:l,node:y,activatorNode:x,data:k});return()=>{const e=f.get(t);if(e&&e.key===l){f.delete(t)}}},[f,t]);const I=(0,n.useMemo)(()=>({role:h,tabIndex:m,"aria-disabled":a,"aria-pressed":b&&h===tu?true:undefined,"aria-roledescription":g,"aria-describedby":p.draggable}),[a,h,m,b,g,p.draggable]);return{active:c,activatorEvent:d,activeNodeRect:u,attributes:I,isDragging:b,listeners:a?undefined:Y,node:y,over:v,setNodeRef:w,setActivatorNodeRef:A,transform:_}}function tv(){return(0,n.useContext)(te)}const th="Droppable";const tg={timeout:25};function tm(e){let{data:t,disabled:r=false,id:a,resizeObserverConfig:o}=e;const l=(0,i/* .useUniqueId */.YG)(th);const{active:s,dispatch:d,over:c,measureDroppableContainers:u}=(0,n.useContext)(e9);const p=(0,n.useRef)({disabled:r});const f=(0,n.useRef)(false);const h=(0,n.useRef)(null);const g=(0,n.useRef)(null);const{disabled:m,updateMeasurementsFor:b,timeout:_}={...tg,...o};const y=(0,i/* .useLatestValue */.YN)(b!=null?b:a);const w=(0,n.useCallback)(()=>{if(!f.current){// ResizeObserver invokes the `handleResize` callback as soon as `observe` is called,
// assuming the element is rendered and displayed.
f.current=true;return}if(g.current!=null){clearTimeout(g.current)}g.current=setTimeout(()=>{u(Array.isArray(y.current)?y.current:[y.current]);g.current=null},_)},[_]);const x=eB({callback:w,disabled:m||!s});const A=(0,n.useCallback)((e,t)=>{if(!x){return}if(t){x.unobserve(t);f.current=false}if(e){x.observe(e)}},[x]);const[Y,k]=(0,i/* .useNodeRef */.lk)(A);const I=(0,i/* .useLatestValue */.YN)(t);(0,n.useEffect)(()=>{if(!x||!Y.current){return}x.disconnect();f.current=false;x.observe(Y.current)},[Y,x]);(0,n.useEffect)(()=>{d({type:v.RegisterDroppable,element:{id:a,key:l,disabled:r,node:Y,rect:h,data:I}});return()=>d({type:v.UnregisterDroppable,key:l,id:a})},[a]);(0,n.useEffect)(()=>{if(r!==p.current.disabled){d({type:v.SetDroppableDisabled,id:a,key:l,disabled:r});p.current.disabled=r}},[a,l,r,d]);return{active:s,rect:h,isOver:(c==null?void 0:c.id)===a,node:Y,over:c,setNodeRef:k}}function tb(e){let{animation:t,children:r}=e;const[o,l]=(0,n.useState)(null);const[s,d]=(0,n.useState)(null);const c=(0,i/* .usePrevious */.ZC)(r);if(!r&&!o&&c){l(c)}(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{if(!s){return}const e=o==null?void 0:o.key;const r=o==null?void 0:o.props.id;if(e==null||r==null){l(null);return}Promise.resolve(t(r,s)).then(()=>{l(null)})},[t,o,s]);return a().createElement(a().Fragment,null,r,o?(0,n.cloneElement)(o,{ref:d}):null)}const t_={x:0,y:0,scaleX:1,scaleY:1};function ty(e){let{children:t}=e;return a().createElement(e9.Provider,{value:e7},a().createElement(tl.Provider,{value:t_},t))}const tw={position:"fixed",touchAction:"none"};const tx=e=>{const t=(0,i/* .isKeyboardEvent */.kx)(e);return t?"transform 250ms ease":undefined};const tA=/*#__PURE__*/(0,n.forwardRef)((e,t)=>{let{as:r,activatorEvent:n,adjustScale:o,children:l,className:s,rect:d,style:c,transform:u,transition:p=tx}=e;if(!d){return null}const f=o?u:{...u,scaleX:1,scaleY:1};const v={...tw,width:d.width,height:d.height,top:d.top,left:d.left,transform:i/* .CSS.Transform.toString */.Ks.Transform.toString(f),transformOrigin:o&&n?y(n,d):undefined,transition:typeof p==="function"?p(n):p,...c};return a().createElement(r,{className:s,style:v,ref:t},l)});const tY=e=>t=>{let{active:r,dragOverlay:n}=t;const a={};const{styles:o,className:i}=e;if(o!=null&&o.active){for(const[e,t]of Object.entries(o.active)){if(t===undefined){continue}a[e]=r.node.style.getPropertyValue(e);r.node.style.setProperty(e,t)}}if(o!=null&&o.dragOverlay){for(const[e,t]of Object.entries(o.dragOverlay)){if(t===undefined){continue}n.node.style.setProperty(e,t)}}if(i!=null&&i.active){r.node.classList.add(i.active)}if(i!=null&&i.dragOverlay){n.node.classList.add(i.dragOverlay)}return function e(){for(const[e,t]of Object.entries(a)){r.node.style.setProperty(e,t)}if(i!=null&&i.active){r.node.classList.remove(i.active)}}};const tk=e=>{let{transform:{initial:t,final:r}}=e;return[{transform:i/* .CSS.Transform.toString */.Ks.Transform.toString(t)},{transform:i/* .CSS.Transform.toString */.Ks.Transform.toString(r)}]};const tI={duration:250,easing:"ease",keyframes:tk,sideEffects:/*#__PURE__*/tY({styles:{active:{opacity:"0"}}})};function tD(e){let{config:t,draggableNodes:r,droppableContainers:n,measuringConfiguration:a}=e;return(0,i/* .useEvent */._q)((e,o)=>{if(t===null){return}const l=r.get(e);if(!l){return}const s=l.node.current;if(!s){return}const d=e1(o);if(!d){return}const{transform:c}=(0,i/* .getWindow */.zk)(o).getComputedStyle(o);const u=N(c);if(!u){return}const p=typeof t==="function"?t:tC(t);eo(s,a.draggable.measure);return p({active:{id:e,data:l.data,node:s,rect:a.draggable.measure(s)},draggableNodes:r,dragOverlay:{node:o,rect:a.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:a,transform:u})})}function tC(e){const{duration:t,easing:r,sideEffects:n,keyframes:a}={...tI,...e};return e=>{let{active:o,dragOverlay:i,transform:l,...s}=e;if(!t){// Do not animate if animation duration is zero.
return}const d={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top};const c={scaleX:l.scaleX!==1?o.rect.width*l.scaleX/i.rect.width:1,scaleY:l.scaleY!==1?o.rect.height*l.scaleY/i.rect.height:1};const u={x:l.x-d.x,y:l.y-d.y,...c};const p=a({...s,active:o,dragOverlay:i,transform:{initial:l,final:u}});const[f]=p;const v=p[p.length-1];if(JSON.stringify(f)===JSON.stringify(v)){// The start and end keyframes are the same, infer that there is no animation needed.
return}const h=n==null?void 0:n({active:o,dragOverlay:i,...s});const g=i.node.animate(p,{duration:t,easing:r,fill:"forwards"});return new Promise(e=>{g.onfinish=()=>{h==null?void 0:h();e()}})}}let tS=0;function tM(e){return(0,n.useMemo)(()=>{if(e==null){return}tS++;return tS},[e])}const tE=/*#__PURE__*/(a()).memo(e=>{let{adjustScale:t=false,children:r,dropAnimation:o,style:i,transition:l,modifiers:s,wrapperElement:d="div",className:c,zIndex:u=999}=e;const{activatorEvent:p,active:f,activeNodeRect:v,containerNodeRect:h,draggableNodes:g,droppableContainers:m,dragOverlay:b,over:_,measuringConfiguration:y,scrollableAncestors:w,scrollableAncestorRects:x,windowRect:A}=tv();const Y=(0,n.useContext)(tl);const k=tM(f==null?void 0:f.id);const I=ta(s,{activatorEvent:p,active:f,activeNodeRect:v,containerNodeRect:h,draggingNodeRect:b.rect,over:_,overlayNodeRect:b.rect,scrollableAncestors:w,scrollableAncestorRects:x,transform:Y,windowRect:A});const D=eW(v);const C=tD({config:o,draggableNodes:g,droppableContainers:m,measuringConfiguration:y});// We need to wait for the active node to be measured before connecting the drag overlay ref
// otherwise collisions can be computed against a mispositioned drag overlay
const S=D?b.setRef:undefined;return a().createElement(ty,null,a().createElement(tb,{animation:C},f&&k?a().createElement(tA,{key:k,id:f.id,ref:S,as:d,activatorEvent:p,adjustScale:t,className:c,transition:l,rect:D,style:{zIndex:u,...i},transform:I},r):null))});//# sourceMappingURL=core.esm.js.map
r.d(t,{AN:()=>ex,FR:()=>m,Hd:()=>tE,MS:()=>g,Mp:()=>td,PM:()=>tf,Pf:()=>eO,Sj:()=>W,Vy:()=>Y,fF:()=>tv,fp:()=>I,sl:()=>U,uN:()=>em,vL:()=>ev},{y$:D,zM:tm})},97313(e,t,r){/* import */var n=r(37893);function a(e){return t=>{let{transform:r}=t;return{...r,x:Math.ceil(r.x/e)*e,y:Math.ceil(r.y/e)*e}}}const o=e=>{let{transform:t}=e;return{...t,y:0}};function i(e,t,r){const n={...e};if(t.top+e.y<=r.top){n.y=r.top-t.top}else if(t.bottom+e.y>=r.top+r.height){n.y=r.top+r.height-t.bottom}if(t.left+e.x<=r.left){n.x=r.left-t.left}else if(t.right+e.x>=r.left+r.width){n.x=r.left+r.width-t.right}return n}const l=e=>{let{containerNodeRect:t,draggingNodeRect:r,transform:n}=e;if(!r||!t){return n}return i(n,r,t)};const s=e=>{let{draggingNodeRect:t,transform:r,scrollableAncestorRects:n}=e;const a=n[0];if(!t||!a){return r}return i(r,t,a)};const d=e=>{let{transform:t}=e;return{...t,x:0}};const c=e=>{let{transform:t,draggingNodeRect:r,windowRect:n}=e;if(!r||!n){return t}return i(t,r,n)};const u=e=>{let{activatorEvent:t,draggingNodeRect:r,transform:n}=e;if(r&&t){const e=getEventCoordinates(t);if(!e){return n}const a=e.x-r.left;const o=e.y-r.top;return{...n,x:n.x+a-r.width/2,y:n.y+o-r.height/2}}return n};//# sourceMappingURL=modifiers.esm.js.map
r.d(t,{},{Q_:c})},905(e,t,r){/* import */var n=r(41594);/* import */var a=/*#__PURE__*/r.n(n);/* import */var o=r(7697);/* import */var i=r(37893);/**
 * Move an array item to a different position. Returns a new array with the item moved to the new position.
 */function l(e,t,r){const n=e.slice();n.splice(r<0?n.length+r:r,0,n.splice(t,1)[0]);return n}/**
 * Swap an array item to a different position. Returns a new array with the item swapped to the new position.
 */function s(e,t,r){const n=e.slice();n[t]=e[r];n[r]=e[t];return n}function d(e,t){return e.reduce((e,r,n)=>{const a=t.get(r);if(a){e[n]=a}return e},Array(e.length))}function c(e){return e!==null&&e>=0}function u(e,t){if(e===t){return true}if(e.length!==t.length){return false}for(let r=0;r<e.length;r++){if(e[r]!==t[r]){return false}}return true}function p(e){if(typeof e==="boolean"){return{draggable:e,droppable:e}}return e}// To-do: We should be calculating scale transformation
const f=/* unused pure expression or super */null&&{scaleX:1,scaleY:1};const v=e=>{var t;let{rects:r,activeNodeRect:n,activeIndex:a,overIndex:o,index:i}=e;const l=(t=r[a])!=null?t:n;if(!l){return null}const s=h(r,i,a);if(i===a){const e=r[o];if(!e){return null}return{x:a<o?e.left+e.width-(l.left+l.width):e.left-l.left,y:0,...f}}if(i>a&&i<=o){return{x:-l.width-s,y:0,...f}}if(i<a&&i>=o){return{x:l.width+s,y:0,...f}}return{x:0,y:0,...f}};function h(e,t,r){const n=e[t];const a=e[t-1];const o=e[t+1];if(!n||!a&&!o){return 0}if(r<t){return a?n.left-(a.left+a.width):o.left-(n.left+n.width)}return o?o.left-(n.left+n.width):n.left-(a.left+a.width)}const g=e=>{let{rects:t,activeIndex:r,overIndex:n,index:a}=e;const o=l(t,n,r);const i=t[a];const s=o[a];if(!s||!i){return null}return{x:s.left-i.left,y:s.top-i.top,scaleX:s.width/i.width,scaleY:s.height/i.height}};const m=e=>{let{activeIndex:t,index:r,rects:n,overIndex:a}=e;let o;let i;if(r===t){o=n[r];i=n[a]}if(r===a){o=n[r];i=n[t]}if(!i||!o){return null}return{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};// To-do: We should be calculating scale transformation
const b={scaleX:1,scaleY:1};const _=e=>{var t;let{activeIndex:r,activeNodeRect:n,index:a,rects:o,overIndex:i}=e;const l=(t=o[r])!=null?t:n;if(!l){return null}if(a===r){const e=o[i];if(!e){return null}return{x:0,y:r<i?e.top+e.height-(l.top+l.height):e.top-l.top,...b}}const s=y(o,a,r);if(a>r&&a<=i){return{x:0,y:-l.height-s,...b}}if(a<r&&a>=i){return{x:0,y:l.height+s,...b}}return{x:0,y:0,...b}};function y(e,t,r){const n=e[t];const a=e[t-1];const o=e[t+1];if(!n){return 0}if(r<t){return a?n.top-(a.top+a.height):o?o.top-(n.top+n.height):0}return o?o.top-(n.top+n.height):a?n.top-(a.top+a.height):0}const w="Sortable";const x=/*#__PURE__*/(a()).createContext({activeIndex:-1,containerId:w,disableTransforms:false,items:[],overIndex:-1,useDragOverlay:false,sortedRects:[],strategy:g,disabled:{draggable:false,droppable:false}});function A(e){let{children:t,id:r,items:l,strategy:s=g,disabled:c=false}=e;const{active:f,dragOverlay:v,droppableRects:h,over:m,measureDroppableContainers:b}=(0,o/* .useDndContext */.fF)();const _=(0,i/* .useUniqueId */.YG)(w,r);const y=Boolean(v.rect!==null);const A=(0,n.useMemo)(()=>l.map(e=>typeof e==="object"&&"id"in e?e.id:e),[l]);const Y=f!=null;const k=f?A.indexOf(f.id):-1;const I=m?A.indexOf(m.id):-1;const D=(0,n.useRef)(A);const C=!u(A,D.current);const S=I!==-1&&k===-1||C;const M=p(c);(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{if(C&&Y){b(A)}},[C,A,Y,b]);(0,n.useEffect)(()=>{D.current=A},[A]);const E=(0,n.useMemo)(()=>({activeIndex:k,containerId:_,disabled:M,disableTransforms:S,items:A,overIndex:I,useDragOverlay:y,sortedRects:d(A,h),strategy:s}),[k,_,M.draggable,M.droppable,S,A,I,h,y,s]);return a().createElement(x.Provider,{value:E},t)}const Y=e=>{let{id:t,items:r,activeIndex:n,overIndex:a}=e;return l(r,n,a).indexOf(t)};const k=e=>{let{containerId:t,isSorting:r,wasDragging:n,index:a,items:o,newIndex:i,previousItems:l,previousContainerId:s,transition:d}=e;if(!d||!n){return false}if(l!==o&&a===i){return false}if(r){return true}return i!==a&&t===s};const I={duration:200,easing:"ease"};const D="transform";const C=/*#__PURE__*/i/* .CSS.Transition.toString */.Ks.Transition.toString({property:D,duration:0,easing:"linear"});const S={roleDescription:"sortable"};/*
 * When the index of an item changes while sorting,
 * we need to temporarily disable the transforms
 */function M(e){let{disabled:t,index:r,node:a,rect:l}=e;const[s,d]=(0,n.useState)(null);const c=(0,n.useRef)(r);(0,i/* .useIsomorphicLayoutEffect */.Es)(()=>{if(!t&&r!==c.current&&a.current){const e=l.current;if(e){const t=(0,o/* .getClientRect */.Sj)(a.current,{ignoreTransform:true});const r={x:e.left-t.left,y:e.top-t.top,scaleX:e.width/t.width,scaleY:e.height/t.height};if(r.x||r.y){d(r)}}}if(r!==c.current){c.current=r}},[t,r,a,l]);(0,n.useEffect)(()=>{if(s){d(null)}},[s]);return s}function E(e){let{animateLayoutChanges:t=k,attributes:r,disabled:a,data:l,getNewIndex:s=Y,id:d,strategy:u,resizeObserverConfig:p,transition:f=I}=e;const{items:v,containerId:h,activeIndex:g,disabled:m,disableTransforms:b,sortedRects:_,overIndex:y,useDragOverlay:w,strategy:A}=(0,n.useContext)(x);const E=T(a,m);const H=v.indexOf(d);const F=(0,n.useMemo)(()=>({sortable:{containerId:h,index:H,items:v},...l}),[h,l,H,v]);const O=(0,n.useMemo)(()=>v.slice(v.indexOf(d)),[v,d]);const{rect:N,node:K,isOver:P,setNodeRef:W}=(0,o/* .useDroppable */.zM)({id:d,data:F,disabled:E.droppable,resizeObserverConfig:{updateMeasurementsFor:O,...p}});const{active:L,activatorEvent:R,activeNodeRect:B,attributes:z,setNodeRef:U,listeners:j,isDragging:q,over:V,setActivatorNodeRef:G,transform:Q}=(0,o/* .useDraggable */.PM)({id:d,data:F,attributes:{...S,...r},disabled:E.draggable});const $=(0,i/* .useCombinedRefs */.jn)(W,U);const Z=Boolean(L);const X=Z&&!b&&c(g)&&c(y);const J=!w&&q;const ee=J&&X?Q:null;const et=u!=null?u:A;const er=X?ee!=null?ee:et({rects:_,activeNodeRect:B,activeIndex:g,overIndex:y,index:H}):null;const en=c(g)&&c(y)?s({id:d,items:v,activeIndex:g,overIndex:y}):H;const ea=L==null?void 0:L.id;const eo=(0,n.useRef)({activeId:ea,items:v,newIndex:en,containerId:h});const ei=v!==eo.current.items;const el=t({active:L,containerId:h,isDragging:q,isSorting:Z,id:d,index:H,items:v,newIndex:eo.current.newIndex,previousItems:eo.current.items,previousContainerId:eo.current.containerId,transition:f,wasDragging:eo.current.activeId!=null});const es=M({disabled:!el,index:H,node:K,rect:N});(0,n.useEffect)(()=>{if(Z&&eo.current.newIndex!==en){eo.current.newIndex=en}if(h!==eo.current.containerId){eo.current.containerId=h}if(v!==eo.current.items){eo.current.items=v}},[Z,en,h,v]);(0,n.useEffect)(()=>{if(ea===eo.current.activeId){return}if(ea!=null&&eo.current.activeId==null){eo.current.activeId=ea;return}const e=setTimeout(()=>{eo.current.activeId=ea},50);return()=>clearTimeout(e)},[ea]);return{active:L,activeIndex:g,attributes:z,data:F,rect:N,index:H,newIndex:en,items:v,isOver:P,isSorting:Z,isDragging:q,listeners:j,node:K,overIndex:y,over:V,setNodeRef:$,setActivatorNodeRef:G,setDroppableNodeRef:W,setDraggableNodeRef:U,transform:es!=null?es:er,transition:ed()};function ed(){if(es||// Or to prevent items jumping to back to their "new" position when items change
ei&&eo.current.newIndex===H){return C}if(J&&!(0,i/* .isKeyboardEvent */.kx)(R)||!f){return undefined}if(Z||el){return i/* .CSS.Transition.toString */.Ks.Transition.toString({...f,property:D})}return undefined}}function T(e,t){var r,n;if(typeof e==="boolean"){return{draggable:e,// Backwards compatibility
droppable:false}}return{draggable:(r=e==null?void 0:e.draggable)!=null?r:t.draggable,droppable:(n=e==null?void 0:e.droppable)!=null?n:t.droppable}}function H(e){if(!e){return false}const t=e.data.current;if(t&&"sortable"in t&&typeof t.sortable==="object"&&"containerId"in t.sortable&&"items"in t.sortable&&"index"in t.sortable){return true}return false}const F=[o/* .KeyboardCode.Down */.vL.Down,o/* .KeyboardCode.Right */.vL.Right,o/* .KeyboardCode.Up */.vL.Up,o/* .KeyboardCode.Left */.vL.Left];const O=(e,t)=>{let{context:{active:r,collisionRect:n,droppableRects:a,droppableContainers:l,over:s,scrollableAncestors:d}}=t;if(F.includes(e.code)){e.preventDefault();if(!r||!n){return}const t=[];l.getEnabled().forEach(r=>{if(!r||r!=null&&r.disabled){return}const i=a.get(r.id);if(!i){return}switch(e.code){case o/* .KeyboardCode.Down */.vL.Down:if(n.top<i.top){t.push(r)}break;case o/* .KeyboardCode.Up */.vL.Up:if(n.top>i.top){t.push(r)}break;case o/* .KeyboardCode.Left */.vL.Left:if(n.left>i.left){t.push(r)}break;case o/* .KeyboardCode.Right */.vL.Right:if(n.left<i.left){t.push(r)}break}});const c=(0,o/* .closestCorners */.y$)({active:r,collisionRect:n,droppableRects:a,droppableContainers:t,pointerCoordinates:null});let u=(0,o/* .getFirstCollision */.Vy)(c,"id");if(u===(s==null?void 0:s.id)&&c.length>1){u=c[1].id}if(u!=null){const e=l.get(r.id);const t=l.get(u);const s=t?a.get(t.id):null;const c=t==null?void 0:t.node.current;if(c&&s&&e&&t){const r=(0,o/* .getScrollableAncestors */.sl)(c);const a=r.some((e,t)=>d[t]!==e);const l=N(e,t);const u=K(e,t);const p=a||!l?{x:0,y:0}:{x:u?n.width-s.width:0,y:u?n.height-s.height:0};const f={x:s.left,y:s.top};const v=p.x&&p.y?f:(0,i/* .subtract */.Re)(f,p);return v}}}return undefined};function N(e,t){if(!H(e)||!H(t)){return false}return e.data.current.sortable.containerId===t.data.current.sortable.containerId}function K(e,t){if(!H(e)||!H(t)){return false}if(!N(e,t)){return false}return e.data.current.sortable.index<t.data.current.sortable.index}//# sourceMappingURL=sortable.esm.js.map
r.d(t,{},{JR:O,_G:_,gB:A,gl:E,uU:k})},37893(e,t,r){/* import */var n=r(41594);function a(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++){t[r]=arguments[r]}return(0,n.useMemo)(()=>e=>{t.forEach(t=>t(e))},t)}// https://github.com/facebook/react/blob/master/packages/shared/ExecutionEnvironment.js
const o=typeof window!=="undefined"&&typeof window.document!=="undefined"&&typeof window.document.createElement!=="undefined";function i(e){const t=Object.prototype.toString.call(e);return t==="[object Window]"||// In Electron context the Window object serializes to [object global]
t==="[object global]"}function l(e){return"nodeType"in e}function s(e){var t,r;if(!e){return window}if(i(e)){return e}if(!l(e)){return window}return(t=(r=e.ownerDocument)==null?void 0:r.defaultView)!=null?t:window}function d(e){const{Document:t}=s(e);return e instanceof t}function c(e){if(i(e)){return false}return e instanceof s(e).HTMLElement}function u(e){return e instanceof s(e).SVGElement}function p(e){if(!e){return document}if(i(e)){return e.document}if(!l(e)){return document}if(d(e)){return e}if(c(e)||u(e)){return e.ownerDocument}return document}/**
 * A hook that resolves to useEffect on the server and useLayoutEffect on the client
 * @param callback {function} Callback function that is invoked when the dependencies of the hook change
 */const f=o?n.useLayoutEffect:n.useEffect;function v(e){const t=(0,n.useRef)(e);f(()=>{t.current=e});return(0,n.useCallback)(function(){for(var e=arguments.length,r=new Array(e),n=0;n<e;n++){r[n]=arguments[n]}return t.current==null?void 0:t.current(...r)},[])}function h(){const e=(0,n.useRef)(null);const t=(0,n.useCallback)((t,r)=>{e.current=setInterval(t,r)},[]);const r=(0,n.useCallback)(()=>{if(e.current!==null){clearInterval(e.current);e.current=null}},[]);return[t,r]}function g(e,t){if(t===void 0){t=[e]}const r=(0,n.useRef)(e);f(()=>{if(r.current!==e){r.current=e}},t);return r}function m(e,t){const r=(0,n.useRef)();return(0,n.useMemo)(()=>{const t=e(r.current);r.current=t;return t},[...t])}function b(e){const t=v(e);const r=(0,n.useRef)(null);const a=(0,n.useCallback)(e=>{if(e!==r.current){t==null?void 0:t(e,r.current)}r.current=e},[]);return[r,a]}function _(e){const t=(0,n.useRef)();(0,n.useEffect)(()=>{t.current=e},[e]);return t.current}let y={};function w(e,t){return(0,n.useMemo)(()=>{if(t){return t}const r=y[e]==null?0:y[e]+1;y[e]=r;return e+"-"+r},[e,t])}function x(e){return function(t){for(var r=arguments.length,n=new Array(r>1?r-1:0),a=1;a<r;a++){n[a-1]=arguments[a]}return n.reduce((t,r)=>{const n=Object.entries(r);for(const[r,a]of n){const n=t[r];if(n!=null){t[r]=n+e*a}}return t},{...t})}}const A=/*#__PURE__*/x(1);const Y=/*#__PURE__*/x(-1);function k(e){return"clientX"in e&&"clientY"in e}function I(e){if(!e){return false}const{KeyboardEvent:t}=s(e.target);return t&&e instanceof t}function D(e){if(!e){return false}const{TouchEvent:t}=s(e.target);return t&&e instanceof t}/**
 * Returns the normalized x and y coordinates for mouse and touch events.
 */function C(e){if(D(e)){if(e.touches&&e.touches.length){const{clientX:t,clientY:r}=e.touches[0];return{x:t,y:r}}else if(e.changedTouches&&e.changedTouches.length){const{clientX:t,clientY:r}=e.changedTouches[0];return{x:t,y:r}}}if(k(e)){return{x:e.clientX,y:e.clientY}}return null}const S=/*#__PURE__*/Object.freeze({Translate:{toString(e){if(!e){return}const{x:t,y:r}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(r?Math.round(r):0)+"px, 0)"}},Scale:{toString(e){if(!e){return}const{scaleX:t,scaleY:r}=e;return"scaleX("+t+") scaleY("+r+")"}},Transform:{toString(e){if(!e){return}return[S.Translate.toString(e),S.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:r,easing:n}=e;return t+" "+r+"ms "+n}}});const M="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function E(e){if(e.matches(M)){return e}return e.querySelector(M)}//# sourceMappingURL=utilities.esm.js.map
r.d(t,{},{$$:h,Es:f,KG:m,Ks:S,Ll:l,Re:Y,Sw:o,TW:p,WQ:A,YG:w,YN:g,ZC:_,_q:v,ag:E,e_:C,jn:a,kx:I,l6:i,lk:b,sb:c,wz:d,xZ:u,zk:s})},46975(e,t,r){/* import */var n=r(91211);/* import */var a=/*#__PURE__*/r.n(n);/* import */var o=r(69668);/* import */var i=/*#__PURE__*/r.n(o);// Imports
var l=i()(a());// Module
l.push([e.id,`/* Variables declaration */
.rdp-root {
  --rdp-accent-color: blue; /* The accent color used for selected days and UI elements. */
  --rdp-accent-background-color: #f0f0ff; /* The accent background color used for selected days and UI elements. */

  --rdp-day-height: 44px; /* The height of the day cells. */
  --rdp-day-width: 44px; /* The width of the day cells. */

  --rdp-day_button-border-radius: 100%; /* The border radius of the day cells. */
  --rdp-day_button-border: 2px solid transparent; /* The border of the day cells. */
  --rdp-day_button-height: 42px; /* The height of the day cells. */
  --rdp-day_button-width: 42px; /* The width of the day cells. */

  --rdp-selected-border: 2px solid var(--rdp-accent-color); /* The border of the selected days. */
  --rdp-disabled-opacity: 0.5; /* The opacity of the disabled days. */
  --rdp-outside-opacity: 0.75; /* The opacity of the days outside the current month. */
  --rdp-today-color: var(--rdp-accent-color); /* The color of the today's date. */

  --rdp-dropdown-gap: 0.5rem; /* The gap between the dropdowns used in the month captons. */

  --rdp-months-gap: 2rem; /* The gap between the months in the multi-month view. */

  --rdp-nav_button-disabled-opacity: 0.5; /* The opacity of the disabled navigation buttons. */
  --rdp-nav_button-height: 2.25rem; /* The height of the navigation buttons. */
  --rdp-nav_button-width: 2.25rem; /* The width of the navigation buttons. */
  --rdp-nav-height: 2.75rem; /* The height of the navigation bar. */

  --rdp-range_middle-background-color: var(--rdp-accent-background-color); /* The color of the background for days in the middle of a range. */
  --rdp-range_middle-color: inherit; /* The color of the range text. */

  --rdp-range_start-color: white; /* The color of the range text. */
  --rdp-range_start-background: linear-gradient(
    var(--rdp-gradient-direction),
    transparent 50%,
    var(--rdp-range_middle-background-color) 50%
  ); /* Used for the background of the start of the selected range. */
  --rdp-range_start-date-background-color: var(--rdp-accent-color); /* The background color of the date when at the start of the selected range. */

  --rdp-range_end-background: linear-gradient(
    var(--rdp-gradient-direction),
    var(--rdp-range_middle-background-color) 50%,
    transparent 50%
  ); /* Used for the background of the end of the selected range. */
  --rdp-range_end-color: white; /* The color of the range text. */
  --rdp-range_end-date-background-color: var(--rdp-accent-color); /* The background color of the date when at the end of the selected range. */

  --rdp-week_number-border-radius: 100%; /* The border radius of the week number. */
  --rdp-week_number-border: 2px solid transparent; /* The border of the week number. */

  --rdp-week_number-height: var(--rdp-day-height); /* The height of the week number cells. */
  --rdp-week_number-opacity: 0.75; /* The opacity of the week number. */
  --rdp-week_number-width: var(--rdp-day-width); /* The width of the week number cells. */
  --rdp-weeknumber-text-align: center; /* The text alignment of the weekday cells. */

  --rdp-weekday-opacity: 0.75; /* The opacity of the weekday. */
  --rdp-weekday-padding: 0.5rem 0rem; /* The padding of the weekday. */
  --rdp-weekday-text-align: center; /* The text alignment of the weekday cells. */

  --rdp-gradient-direction: 90deg;

  --rdp-animation_duration: 0.3s;
  --rdp-animation_timing: cubic-bezier(0.4, 0, 0.2, 1);
}

.rdp-root[dir="rtl"] {
  --rdp-gradient-direction: -90deg;
}

.rdp-root[data-broadcast-calendar="true"] {
  --rdp-outside-opacity: unset;
}

/* Root of the component. */
.rdp-root {
  position: relative; /* Required to position the navigation toolbar. */
  box-sizing: border-box;
}

.rdp-root * {
  box-sizing: border-box;
}

.rdp-day {
  width: var(--rdp-day-width);
  height: var(--rdp-day-height);
  text-align: center;
}

.rdp-day_button {
  background: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  font: inherit;
  color: inherit;
  justify-content: center;
  align-items: center;
  display: flex;

  width: var(--rdp-day_button-width);
  height: var(--rdp-day_button-height);
  border: var(--rdp-day_button-border);
  border-radius: var(--rdp-day_button-border-radius);
}

.rdp-day_button:disabled {
  cursor: revert;
}

.rdp-caption_label {
  z-index: 1;

  position: relative;
  display: inline-flex;
  align-items: center;

  white-space: nowrap;
  border: 0;
}

.rdp-dropdown:focus-visible ~ .rdp-caption_label {
  outline: 5px auto Highlight;
  /* biome-ignore lint/suspicious/noDuplicateProperties: backward compatibility */
  outline: 5px auto -webkit-focus-ring-color;
}

.rdp-button_next,
.rdp-button_previous {
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  font: inherit;
  color: inherit;
  -moz-appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  appearance: none;

  width: var(--rdp-nav_button-width);
  height: var(--rdp-nav_button-height);
}

.rdp-button_next:disabled,
.rdp-button_next[aria-disabled="true"],
.rdp-button_previous:disabled,
.rdp-button_previous[aria-disabled="true"] {
  cursor: revert;

  opacity: var(--rdp-nav_button-disabled-opacity);
}

.rdp-chevron {
  display: inline-block;
  fill: var(--rdp-accent-color);
}

.rdp-root[dir="rtl"] .rdp-nav .rdp-chevron {
  transform: rotate(180deg);
  transform-origin: 50%;
}

.rdp-dropdowns {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--rdp-dropdown-gap);
}
.rdp-dropdown {
  z-index: 2;

  /* Reset */
  opacity: 0;
  appearance: none;
  position: absolute;
  inset-block-start: 0;
  inset-block-end: 0;
  inset-inline-start: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  cursor: inherit;
  border: none;
  line-height: inherit;
}

.rdp-dropdown_root {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.rdp-dropdown_root[data-disabled="true"] .rdp-chevron {
  opacity: var(--rdp-disabled-opacity);
}

.rdp-month_caption {
  display: flex;
  align-content: center;
  height: var(--rdp-nav-height);
  font-weight: bold;
  font-size: large;
}

.rdp-root[data-nav-layout="around"] .rdp-month,
.rdp-root[data-nav-layout="after"] .rdp-month {
  position: relative;
}

.rdp-root[data-nav-layout="around"] .rdp-month_caption {
  justify-content: center;
  margin-inline-start: var(--rdp-nav_button-width);
  margin-inline-end: var(--rdp-nav_button-width);
  position: relative;
}

.rdp-root[data-nav-layout="around"] .rdp-button_previous {
  position: absolute;
  inset-inline-start: 0;
  top: 0;
  height: var(--rdp-nav-height);
  display: inline-flex;
}

.rdp-root[data-nav-layout="around"] .rdp-button_next {
  position: absolute;
  inset-inline-end: 0;
  top: 0;
  height: var(--rdp-nav-height);
  display: inline-flex;
  justify-content: center;
}

.rdp-months {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: var(--rdp-months-gap);
  max-width: fit-content;
}

.rdp-month_grid {
  border-collapse: collapse;
}

.rdp-nav {
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;

  display: flex;
  align-items: center;

  height: var(--rdp-nav-height);
}

.rdp-weekday {
  opacity: var(--rdp-weekday-opacity);
  padding: var(--rdp-weekday-padding);
  font-weight: 500;
  font-size: smaller;
  text-align: var(--rdp-weekday-text-align);
  text-transform: var(--rdp-weekday-text-transform);
}

.rdp-week_number {
  opacity: var(--rdp-week_number-opacity);
  font-weight: 400;
  font-size: small;
  height: var(--rdp-week_number-height);
  width: var(--rdp-week_number-width);
  border: var(--rdp-week_number-border);
  border-radius: var(--rdp-week_number-border-radius);
  text-align: var(--rdp-weeknumber-text-align);
}

/* DAY MODIFIERS */
.rdp-today:not(.rdp-outside) {
  color: var(--rdp-today-color);
}

.rdp-selected {
  font-weight: bold;
  font-size: large;
}

.rdp-selected .rdp-day_button {
  border: var(--rdp-selected-border);
}

.rdp-outside {
  opacity: var(--rdp-outside-opacity);
}

.rdp-disabled:not(.rdp-selected) {
  opacity: var(--rdp-disabled-opacity);
}

.rdp-hidden {
  visibility: hidden;
  color: var(--rdp-range_start-color);
}

.rdp-range_start {
  background: var(--rdp-range_start-background);
}

.rdp-range_start .rdp-day_button {
  background-color: var(--rdp-range_start-date-background-color);
  color: var(--rdp-range_start-color);
}

.rdp-range_middle {
  background-color: var(--rdp-range_middle-background-color);
}

.rdp-range_middle .rdp-day_button {
  border: unset;
  border-radius: unset;
  color: var(--rdp-range_middle-color);
}

.rdp-range_end {
  background: var(--rdp-range_end-background);
  color: var(--rdp-range_end-color);
}

.rdp-range_end .rdp-day_button {
  color: var(--rdp-range_start-color);
  background-color: var(--rdp-range_end-date-background-color);
}

.rdp-range_start.rdp-range_end {
  background: revert;
}

.rdp-focusable {
  cursor: pointer;
}

@keyframes rdp-slide_in_left {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}

@keyframes rdp-slide_in_right {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(0);
  }
}

@keyframes rdp-slide_out_left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

@keyframes rdp-slide_out_right {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(100%);
  }
}

.rdp-weeks_before_enter {
  animation: rdp-slide_in_left var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-weeks_before_exit {
  animation: rdp-slide_out_left var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-weeks_after_enter {
  animation: rdp-slide_in_right var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-weeks_after_exit {
  animation: rdp-slide_out_right var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-root[dir="rtl"] .rdp-weeks_after_enter {
  animation: rdp-slide_in_left var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-root[dir="rtl"] .rdp-weeks_before_exit {
  animation: rdp-slide_out_right var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-root[dir="rtl"] .rdp-weeks_before_enter {
  animation: rdp-slide_in_right var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-root[dir="rtl"] .rdp-weeks_after_exit {
  animation: rdp-slide_out_left var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

@keyframes rdp-fade_in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes rdp-fade_out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.rdp-caption_after_enter {
  animation: rdp-fade_in var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-caption_after_exit {
  animation: rdp-fade_out var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-caption_before_enter {
  animation: rdp-fade_in var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}

.rdp-caption_before_exit {
  animation: rdp-fade_out var(--rdp-animation_duration)
    var(--rdp-animation_timing) forwards;
}
`,""]);// Exports
/* export default */const s=l;r.d(t,{},{A:s})},69668(e){/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/e.exports=function(e){var t=[];// return the list of modules as css string
t.toString=function t(){return this.map(function(t){var r="";var n=typeof t[5]!=="undefined";if(t[4]){r+="@supports (".concat(t[4],") {")}if(t[2]){r+="@media ".concat(t[2]," {")}if(n){r+="@layer".concat(t[5].length>0?" ".concat(t[5]):""," {")}r+=e(t);if(n){r+="}"}if(t[2]){r+="}"}if(t[4]){r+="}"}return r}).join("")};// import a list of modules into the list
t.i=function e(e,r,n,a,o){if(typeof e==="string"){e=[[null,e,undefined]]}var i={};if(n){for(var l=0;l<this.length;l++){var s=this[l][0];if(s!=null){i[s]=true}}}for(var d=0;d<e.length;d++){var c=[].concat(e[d]);if(n&&i[c[0]]){continue}if(typeof o!=="undefined"){if(typeof c[5]==="undefined"){c[5]=o}else{c[1]="@layer".concat(c[5].length>0?" ".concat(c[5]):""," {").concat(c[1],"}");c[5]=o}}if(r){if(!c[2]){c[2]=r}else{c[1]="@media ".concat(c[2]," {").concat(c[1],"}");c[2]=r}}if(a){if(!c[4]){c[4]="".concat(a)}else{c[1]="@supports (".concat(c[4],") {").concat(c[1],"}");c[4]=a}}t.push(c)}};return t}},91211(e){e.exports=function(e){return e[1]}},55042(e,t,r){t.__esModule=true;t["default"]=h;var n=i(r(65734));var a=i(r(19340));var o=i(r(32108));function i(e){return e&&e.__esModule?e:{"default":e}}var l=/^#[a-fA-F0-9]{6}$/;var s=/^#[a-fA-F0-9]{8}$/;var d=/^#[a-fA-F0-9]{3}$/;var c=/^#[a-fA-F0-9]{4}$/;var u=/^rgb\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*\)$/i;var p=/^rgb(?:a)?\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;var f=/^hsl\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*\)$/i;var v=/^hsl(?:a)?\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;/**
 * Returns an RgbColor or RgbaColor object. This utility function is only useful
 * if want to extract a color component. With the color util `toColorString` you
 * can convert a RgbColor or RgbaColor object back to a string.
 *
 * @example
 * // Assigns `{ red: 255, green: 0, blue: 0 }` to color1
 * const color1 = parseToRgb('rgb(255, 0, 0)');
 * // Assigns `{ red: 92, green: 102, blue: 112, alpha: 0.75 }` to color2
 * const color2 = parseToRgb('hsla(210, 10%, 40%, 0.75)');
 */function h(e){if(typeof e!=="string"){throw new o["default"](3)}var t=(0,a["default"])(e);if(t.match(l)){return{red:parseInt(""+t[1]+t[2],16),green:parseInt(""+t[3]+t[4],16),blue:parseInt(""+t[5]+t[6],16)}}if(t.match(s)){var r=parseFloat((parseInt(""+t[7]+t[8],16)/255).toFixed(2));return{red:parseInt(""+t[1]+t[2],16),green:parseInt(""+t[3]+t[4],16),blue:parseInt(""+t[5]+t[6],16),alpha:r}}if(t.match(d)){return{red:parseInt(""+t[1]+t[1],16),green:parseInt(""+t[2]+t[2],16),blue:parseInt(""+t[3]+t[3],16)}}if(t.match(c)){var i=parseFloat((parseInt(""+t[4]+t[4],16)/255).toFixed(2));return{red:parseInt(""+t[1]+t[1],16),green:parseInt(""+t[2]+t[2],16),blue:parseInt(""+t[3]+t[3],16),alpha:i}}var h=u.exec(t);if(h){return{red:parseInt(""+h[1],10),green:parseInt(""+h[2],10),blue:parseInt(""+h[3],10)}}var g=p.exec(t.substring(0,50));if(g){return{red:parseInt(""+g[1],10),green:parseInt(""+g[2],10),blue:parseInt(""+g[3],10),alpha:parseFloat(""+g[4])>1?parseFloat(""+g[4])/100:parseFloat(""+g[4])}}var m=f.exec(t);if(m){var b=parseInt(""+m[1],10);var _=parseInt(""+m[2],10)/100;var y=parseInt(""+m[3],10)/100;var w="rgb("+(0,n["default"])(b,_,y)+")";var x=u.exec(w);if(!x){throw new o["default"](4,t,w)}return{red:parseInt(""+x[1],10),green:parseInt(""+x[2],10),blue:parseInt(""+x[3],10)}}var A=v.exec(t.substring(0,50));if(A){var Y=parseInt(""+A[1],10);var k=parseInt(""+A[2],10)/100;var I=parseInt(""+A[3],10)/100;var D="rgb("+(0,n["default"])(Y,k,I)+")";var C=u.exec(D);if(!C){throw new o["default"](4,t,D)}return{red:parseInt(""+C[1],10),green:parseInt(""+C[2],10),blue:parseInt(""+C[3],10),alpha:parseFloat(""+A[4])>1?parseFloat(""+A[4])/100:parseFloat(""+A[4])}}throw new o["default"](5)}e.exports=t["default"]},63292(e,t,r){t.__esModule=true;t["default"]=l;var n=i(r(155));var a=i(r(92590));var o=i(r(32108));function i(e){return e&&e.__esModule?e:{"default":e}}/**
 * Returns a string value for the color. The returned result is the smallest possible hex notation.
 *
 * @example
 * // Styles as object usage
 * const styles = {
 *   background: rgb(255, 205, 100),
 *   background: rgb({ red: 255, green: 205, blue: 100 }),
 * }
 *
 * // styled-components usage
 * const div = styled.div`
 *   background: ${rgb(255, 205, 100)};
 *   background: ${rgb({ red: 255, green: 205, blue: 100 })};
 * `
 *
 * // CSS in JS Output
 *
 * element {
 *   background: "#ffcd64";
 *   background: "#ffcd64";
 * }
 */function l(e,t,r){if(typeof e==="number"&&typeof t==="number"&&typeof r==="number"){return(0,n["default"])("#"+(0,a["default"])(e)+(0,a["default"])(t)+(0,a["default"])(r))}else if(typeof e==="object"&&t===undefined&&r===undefined){return(0,n["default"])("#"+(0,a["default"])(e.red)+(0,a["default"])(e.green)+(0,a["default"])(e.blue))}throw new o["default"](6)}e.exports=t["default"]},18853(e,t,r){t.__esModule=true;t["default"]=l;var n=i(r(55042));var a=i(r(63292));var o=i(r(32108));function i(e){return e&&e.__esModule?e:{"default":e}}/**
 * Returns a string value for the color. The returned result is the smallest possible rgba or hex notation.
 *
 * Can also be used to fade a color by passing a hex value or named CSS color along with an alpha value.
 *
 * @example
 * // Styles as object usage
 * const styles = {
 *   background: rgba(255, 205, 100, 0.7),
 *   background: rgba({ red: 255, green: 205, blue: 100, alpha: 0.7 }),
 *   background: rgba(255, 205, 100, 1),
 *   background: rgba('#ffffff', 0.4),
 *   background: rgba('black', 0.7),
 * }
 *
 * // styled-components usage
 * const div = styled.div`
 *   background: ${rgba(255, 205, 100, 0.7)};
 *   background: ${rgba({ red: 255, green: 205, blue: 100, alpha: 0.7 })};
 *   background: ${rgba(255, 205, 100, 1)};
 *   background: ${rgba('#ffffff', 0.4)};
 *   background: ${rgba('black', 0.7)};
 * `
 *
 * // CSS in JS Output
 *
 * element {
 *   background: "rgba(255,205,100,0.7)";
 *   background: "rgba(255,205,100,0.7)";
 *   background: "#ffcd64";
 *   background: "rgba(255,255,255,0.4)";
 *   background: "rgba(0,0,0,0.7)";
 * }
 */function l(e,t,r,i){if(typeof e==="string"&&typeof t==="number"){var l=(0,n["default"])(e);return"rgba("+l.red+","+l.green+","+l.blue+","+t+")"}else if(typeof e==="number"&&typeof t==="number"&&typeof r==="number"&&typeof i==="number"){return i>=1?(0,a["default"])(e,t,r):"rgba("+e+","+t+","+r+","+i+")"}else if(typeof e==="object"&&t===undefined&&r===undefined&&i===undefined){return e.alpha>=1?(0,a["default"])(e.red,e.green,e.blue):"rgba("+e.red+","+e.green+","+e.blue+","+e.alpha+")"}throw new o["default"](7)}e.exports=t["default"]},32108(e,t){t.__esModule=true;t["default"]=void 0;function r(e){if(e===void 0){throw new ReferenceError("this hasn't been initialised - super() hasn't been called")}return e}function n(e,t){e.prototype=Object.create(t.prototype);e.prototype.constructor=e;s(e,t)}function a(e){var t=typeof Map==="function"?new Map:undefined;a=function e(e){if(e===null||!l(e))return e;if(typeof e!=="function"){throw new TypeError("Super expression must either be null or a function")}if(typeof t!=="undefined"){if(t.has(e))return t.get(e);t.set(e,r)}function r(){return o(e,arguments,d(this).constructor)}r.prototype=Object.create(e.prototype,{constructor:{value:r,enumerable:false,writable:true,configurable:true}});return s(r,e)};return a(e)}function o(e,t,r){if(i())return Reflect.construct.apply(null,arguments);var n=[null];n.push.apply(n,t);var a=new(e.bind.apply(e,n));return r&&s(a,r.prototype),a}function i(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(i=function t(){return!!e})()}function l(e){try{return Function.toString.call(e).indexOf("[native code]")!==-1}catch(t){return typeof e==="function"}}function s(e,t){s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function e(e,t){e.__proto__=t;return e};return s(e,t)}function d(e){d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function e(e){return e.__proto__||Object.getPrototypeOf(e)};return d(e)}// based on https://github.com/styled-components/styled-components/blob/fcf6f3804c57a14dd7984dfab7bc06ee2edca044/src/utils/error.js
/**
 * Parse errors.md and turn it into a simple hash of code: message
 * @private
 */var c=/* unused pure expression or super */null&&{"1":"Passed invalid arguments to hsl, please pass multiple numbers e.g. hsl(360, 0.75, 0.4) or an object e.g. rgb({ hue: 255, saturation: 0.4, lightness: 0.75 }).\n\n","2":"Passed invalid arguments to hsla, please pass multiple numbers e.g. hsla(360, 0.75, 0.4, 0.7) or an object e.g. rgb({ hue: 255, saturation: 0.4, lightness: 0.75, alpha: 0.7 }).\n\n","3":"Passed an incorrect argument to a color function, please pass a string representation of a color.\n\n","4":"Couldn't generate valid rgb string from %s, it returned %s.\n\n","5":"Couldn't parse the color string. Please provide the color as a string in hex, rgb, rgba, hsl or hsla notation.\n\n","6":"Passed invalid arguments to rgb, please pass multiple numbers e.g. rgb(255, 205, 100) or an object e.g. rgb({ red: 255, green: 205, blue: 100 }).\n\n","7":"Passed invalid arguments to rgba, please pass multiple numbers e.g. rgb(255, 205, 100, 0.75) or an object e.g. rgb({ red: 255, green: 205, blue: 100, alpha: 0.75 }).\n\n","8":"Passed invalid argument to toColorString, please pass a RgbColor, RgbaColor, HslColor or HslaColor object.\n\n","9":"Please provide a number of steps to the modularScale helper.\n\n","10":"Please pass a number or one of the predefined scales to the modularScale helper as the ratio.\n\n","11":'Invalid value passed as base to modularScale, expected number or em string but got "%s"\n\n',"12":'Expected a string ending in "px" or a number passed as the first argument to %s(), got "%s" instead.\n\n',"13":'Expected a string ending in "px" or a number passed as the second argument to %s(), got "%s" instead.\n\n',"14":'Passed invalid pixel value ("%s") to %s(), please pass a value like "12px" or 12.\n\n',"15":'Passed invalid base value ("%s") to %s(), please pass a value like "12px" or 12.\n\n',"16":"You must provide a template to this method.\n\n","17":"You passed an unsupported selector state to this method.\n\n","18":"minScreen and maxScreen must be provided as stringified numbers with the same units.\n\n","19":"fromSize and toSize must be provided as stringified numbers with the same units.\n\n","20":"expects either an array of objects or a single object with the properties prop, fromSize, and toSize.\n\n","21":"expects the objects in the first argument array to have the properties `prop`, `fromSize`, and `toSize`.\n\n","22":"expects the first argument object to have the properties `prop`, `fromSize`, and `toSize`.\n\n","23":"fontFace expects a name of a font-family.\n\n","24":"fontFace expects either the path to the font file(s) or a name of a local copy.\n\n","25":"fontFace expects localFonts to be an array.\n\n","26":"fontFace expects fileFormats to be an array.\n\n","27":"radialGradient requries at least 2 color-stops to properly render.\n\n","28":"Please supply a filename to retinaImage() as the first argument.\n\n","29":"Passed invalid argument to triangle, please pass correct pointingDirection e.g. 'right'.\n\n","30":"Passed an invalid value to `height` or `width`. Please provide a pixel based unit.\n\n","31":"The animation shorthand only takes 8 arguments. See the specification for more information: http://mdn.io/animation\n\n","32":"To pass multiple animations please supply them in arrays, e.g. animation(['rotate', '2s'], ['move', '1s'])\nTo pass a single animation please supply them in simple values, e.g. animation('rotate', '2s')\n\n","33":"The animation shorthand arrays can only have 8 elements. See the specification for more information: http://mdn.io/animation\n\n","34":"borderRadius expects a radius value as a string or number as the second argument.\n\n","35":'borderRadius expects one of "top", "bottom", "left" or "right" as the first argument.\n\n',"36":"Property must be a string value.\n\n","37":"Syntax Error at %s.\n\n","38":"Formula contains a function that needs parentheses at %s.\n\n","39":"Formula is missing closing parenthesis at %s.\n\n","40":"Formula has too many closing parentheses at %s.\n\n","41":"All values in a formula must have the same unit or be unitless.\n\n","42":"Please provide a number of steps to the modularScale helper.\n\n","43":"Please pass a number or one of the predefined scales to the modularScale helper as the ratio.\n\n","44":"Invalid value passed as base to modularScale, expected number or em/rem string but got %s.\n\n","45":"Passed invalid argument to hslToColorString, please pass a HslColor or HslaColor object.\n\n","46":"Passed invalid argument to rgbToColorString, please pass a RgbColor or RgbaColor object.\n\n","47":"minScreen and maxScreen must be provided as stringified numbers with the same units.\n\n","48":"fromSize and toSize must be provided as stringified numbers with the same units.\n\n","49":"Expects either an array of objects or a single object with the properties prop, fromSize, and toSize.\n\n","50":"Expects the objects in the first argument array to have the properties prop, fromSize, and toSize.\n\n","51":"Expects the first argument object to have the properties prop, fromSize, and toSize.\n\n","52":"fontFace expects either the path to the font file(s) or a name of a local copy.\n\n","53":"fontFace expects localFonts to be an array.\n\n","54":"fontFace expects fileFormats to be an array.\n\n","55":"fontFace expects a name of a font-family.\n\n","56":"linearGradient requries at least 2 color-stops to properly render.\n\n","57":"radialGradient requries at least 2 color-stops to properly render.\n\n","58":"Please supply a filename to retinaImage() as the first argument.\n\n","59":"Passed invalid argument to triangle, please pass correct pointingDirection e.g. 'right'.\n\n","60":"Passed an invalid value to `height` or `width`. Please provide a pixel based unit.\n\n","61":"Property must be a string value.\n\n","62":"borderRadius expects a radius value as a string or number as the second argument.\n\n","63":'borderRadius expects one of "top", "bottom", "left" or "right" as the first argument.\n\n',"64":"The animation shorthand only takes 8 arguments. See the specification for more information: http://mdn.io/animation.\n\n","65":"To pass multiple animations please supply them in arrays, e.g. animation(['rotate', '2s'], ['move', '1s'])\\nTo pass a single animation please supply them in simple values, e.g. animation('rotate', '2s').\n\n","66":"The animation shorthand arrays can only have 8 elements. See the specification for more information: http://mdn.io/animation.\n\n","67":"You must provide a template to this method.\n\n","68":"You passed an unsupported selector state to this method.\n\n","69":'Expected a string ending in "px" or a number passed as the first argument to %s(), got %s instead.\n\n',"70":'Expected a string ending in "px" or a number passed as the second argument to %s(), got %s instead.\n\n',"71":'Passed invalid pixel value %s to %s(), please pass a value like "12px" or 12.\n\n',"72":'Passed invalid base value %s to %s(), please pass a value like "12px" or 12.\n\n',"73":"Please provide a valid CSS variable.\n\n","74":"CSS variable not found and no default was provided.\n\n","75":"important requires a valid style object, got a %s instead.\n\n","76":"fromSize and toSize must be provided as stringified numbers with the same units as minScreen and maxScreen.\n\n","77":'remToPx expects a value in "rem" but you provided it in "%s".\n\n',"78":'base must be set in "px" or "%" but you set it in "%s".\n'};/**
 * super basic version of sprintf
 * @private
 */function u(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++){t[r]=arguments[r]}var n=t[0];var a=[];var o;for(o=1;o<t.length;o+=1){a.push(t[o])}a.forEach(function(e){n=n.replace(/%[a-z]/,e)});return n}/**
 * Create an error file out of errors.md for development and a simple web link to the full errors
 * in production mode.
 * @private
 */var p=t["default"]=/*#__PURE__*/function(e){n(t,e);function t(t){var n;if(true){n=e.call(this,"An error occurred. See https://github.com/styled-components/polished/blob/main/src/internalHelpers/errors.md#"+t+" for more information.")||this}else{var a,o,i}return r(n)}return t}(/*#__PURE__*/a(Error));e.exports=t["default"]},65734(e,t){t.__esModule=true;t["default"]=void 0;function r(e){return Math.round(e*255)}function n(e,t,n){return r(e)+","+r(t)+","+r(n)}function a(e,t,r,a){if(a===void 0){a=n}if(t===0){// achromatic
return a(r,r,r)}// formulae from https://en.wikipedia.org/wiki/HSL_and_HSV
var o=(e%360+360)%360/60;var i=(1-Math.abs(2*r-1))*t;var l=i*(1-Math.abs(o%2-1));var s=0;var d=0;var c=0;if(o>=0&&o<1){s=i;d=l}else if(o>=1&&o<2){s=l;d=i}else if(o>=2&&o<3){d=i;c=l}else if(o>=3&&o<4){d=l;c=i}else if(o>=4&&o<5){s=l;c=i}else if(o>=5&&o<6){s=i;c=l}var u=r-i/2;var p=s+u;var f=d+u;var v=c+u;return a(p,f,v)}var o=t["default"]=a;e.exports=t["default"]},19340(e,t){t.__esModule=true;t["default"]=void 0;var r={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"00ffff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000",blanchedalmond:"ffebcd",blue:"0000ff",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"00ffff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkgrey:"a9a9a9",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkslategrey:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dimgrey:"696969",dodgerblue:"1e90ff",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"ff00ff",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",grey:"808080",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgray:"d3d3d3",lightgreen:"90ee90",lightgrey:"d3d3d3",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslategray:"789",lightslategrey:"789",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"0f0",limegreen:"32cd32",linen:"faf0e6",magenta:"f0f",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370db",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"db7093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",rebeccapurple:"639",red:"f00",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",slategrey:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",wheat:"f5deb3",white:"fff",whitesmoke:"f5f5f5",yellow:"ff0",yellowgreen:"9acd32"};/**
 * Checks if a string is a CSS named color and returns its equivalent hex value, otherwise returns the original color.
 * @private
 */function n(e){if(typeof e!=="string")return e;var t=e.toLowerCase();return r[t]?"#"+r[t]:e}var a=t["default"]=n;e.exports=t["default"]},92590(e,t){t.__esModule=true;t["default"]=void 0;function r(e){var t=e.toString(16);return t.length===1?"0"+t:t}var n=t["default"]=r;e.exports=t["default"]},155(e,t){t.__esModule=true;t["default"]=void 0;/**
 * Reduces hex values if possible e.g. #ff8866 to #f86
 * @private
 */var r=function e(e){if(e.length===7&&e[1]===e[2]&&e[3]===e[4]&&e[5]===e[6]){return"#"+e[1]+e[3]+e[5]}return e};var n=t["default"]=r;e.exports=t["default"]},50337(e,t,r){/* import */var n=r(45703);/* import */var a=/*#__PURE__*/r.n(n);/* import */var o=r(15588);/* import */var i=/*#__PURE__*/r.n(o);/* import */var l=r(56040);/* import */var s=/*#__PURE__*/r.n(l);/* import */var d=r(14735);/* import */var c=/*#__PURE__*/r.n(d);/* import */var u=r(4003);/* import */var p=/*#__PURE__*/r.n(u);/* import */var f=r(27888);/* import */var v=/*#__PURE__*/r.n(f);/* import */var h=r(46975);var g={};g.styleTagTransform=v();g.setAttributes=c();g.insert=s().bind(null,"head");g.domAPI=i();g.insertStyleElement=p();var m=a()(h/* ["default"] */.A,g);/* unused export default */var b=h/* ["default"] */.A&&h/* ["default"].locals */.A.locals?h/* ["default"].locals */.A.locals:undefined},45703(e){var t=[];function r(e){var r=-1;for(var n=0;n<t.length;n++){if(t[n].identifier===e){r=n;break}}return r}function n(e,n){var o={};var i=[];for(var l=0;l<e.length;l++){var s=e[l];var d=n.base?s[0]+n.base:s[0];var c=o[d]||0;var u="".concat(d," ").concat(c);o[d]=c+1;var p=r(u);var f={css:s[1],media:s[2],sourceMap:s[3],supports:s[4],layer:s[5]};if(p!==-1){t[p].references++;t[p].updater(f)}else{var v=a(f,n);n.byIndex=l;t.splice(l,0,{identifier:u,updater:v,references:1})}i.push(u)}return i}function a(e,t){var r=t.domAPI(t);r.update(e);var n=function t(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap&&t.supports===e.supports&&t.layer===e.layer){return}r.update(e=t)}else{r.remove()}};return n}e.exports=function(e,a){a=a||{};e=e||[];var o=n(e,a);return function e(e){e=e||[];for(var i=0;i<o.length;i++){var l=o[i];var s=r(l);t[s].references--}var d=n(e,a);for(var c=0;c<o.length;c++){var u=o[c];var p=r(u);if(t[p].references===0){t[p].updater();t.splice(p,1)}}o=d}}},56040(e){var t={};/* istanbul ignore next  */function r(e){if(typeof t[e]==="undefined"){var r=document.querySelector(e);// Special case to return head of iframe instead of iframe itself
if(window.HTMLIFrameElement&&r instanceof window.HTMLIFrameElement){try{// This will throw an exception if access to iframe is blocked
// due to cross-origin restrictions
r=r.contentDocument.head}catch(e){// istanbul ignore next
r=null}}t[e]=r}return t[e]}/* istanbul ignore next  */function n(e,t){var n=r(e);if(!n){throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.")}n.appendChild(t)}e.exports=n},4003(e){/* istanbul ignore next  */function t(e){var t=document.createElement("style");e.setAttributes(t,e.attributes);e.insert(t,e.options);return t}e.exports=t},14735(e,t,r){/* istanbul ignore next  */function n(e){var t=true?r.nc:0;if(t){e.setAttribute("nonce",t)}}e.exports=n},15588(e){/* istanbul ignore next  */function t(e,t,r){var n="";if(r.supports){n+="@supports (".concat(r.supports,") {")}if(r.media){n+="@media ".concat(r.media," {")}var a=typeof r.layer!=="undefined";if(a){n+="@layer".concat(r.layer.length>0?" ".concat(r.layer):""," {")}n+=r.css;if(a){n+="}"}if(r.media){n+="}"}if(r.supports){n+="}"}var o=r.sourceMap;if(o&&typeof btoa!=="undefined"){n+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")}// For old IE
/* istanbul ignore if  */t.styleTagTransform(n,e,t.options)}function r(e){// istanbul ignore if
if(e.parentNode===null){return false}e.parentNode.removeChild(e)}/* istanbul ignore next  */function n(e){if(typeof document==="undefined"){return{update:function e(){},remove:function e(){}}}var n=e.insertStyleElement(e);return{update:function r(r){t(n,e,r)},remove:function e(){r(n)}}}e.exports=n},27888(e){/* istanbul ignore next  */function t(e,t){if(t.styleSheet){t.styleSheet.cssText=e}else{while(t.firstChild){t.removeChild(t.firstChild)}t.appendChild(document.createTextNode(e))}}e.exports=t},13190(e,t,r){e.exports=r.p+"js/images/3d-d74232c4.png"},22286(e,t,r){e.exports=r.p+"js/images/black-and-white-a1d197c0.png"},43623(e,t,r){e.exports=r.p+"js/images/concept-ad427b25.png"},71801(e,t,r){e.exports=r.p+"js/images/dreamy-72eab497.png"},64613(e,t,r){e.exports=r.p+"js/images/filmic-91db8802.png"},36265(e,t,r){e.exports=r.p+"js/images/illustration-19074f05.png"},47035(e,t,r){e.exports=r.p+"js/images/neon-bfde2ac7.png"},50861(e,t,r){e.exports=r.p+"js/images/none-2088b52b.jpg"},92895(e,t,r){e.exports=r.p+"js/images/painting-db63dd8a.png"},47719(e,t,r){e.exports=r.p+"js/images/photo-7d69e05e.png"},26371(e,t,r){e.exports=r.p+"js/images/retro-bcc8eda3.png"},8031(e,t,r){e.exports=r.p+"js/images/sketch-319bbedf.png"},67290(e,t,r){e.exports=r.p+"js/images/generate-image-2x-7d387dcf.webp"},34837(e,t,r){e.exports=r.p+"js/images/generate-image-3e5f50a6.webp"},17898(e,t,r){// EXPORTS
r.d(t,{A:()=>/* binding */M});// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread.js
var n=r(73229);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread_props.js
var a=r(65880);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js
var o=r(52639);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/contexts/CourseBuilderSlotContext.tsx
var i=r(79100);// EXTERNAL MODULE: external "React"
var l=r(41594);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_define_property.js
var s=r(61755);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Alert.tsx
var d=r(47918);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/ComponentErrorBoundary.tsx
class c extends l.Component{static getDerivedStateFromError(e){return{hasError:true,error:e}}componentDidCatch(e,t){var r,n;// eslint-disable-next-line no-console
console.error("Error rendering ".concat(this.props.componentName,":"),e,t);(r=(n=this.props).onError)===null||r===void 0?void 0:r.call(n,e,t)}render(){var e=this.props,t=e.children,r=e.fallback,n=e.showError;var a=this.state,i=a.hasError,l=a.error;if(i){if(r){return r}return n?/*#__PURE__*/(0,o/* .jsxs */.FD)(d/* ["default"] */.A,{type:"danger",children:["Error rendering ",this.props.componentName,": ",(l===null||l===void 0?void 0:l.message)||(l===null||l===void 0?void 0:l.toString())]}):null}return t}constructor(...e){super(...e),(0,s._)(this,"state",{hasError:false,error:null})}}(0,s._)(c,"defaultProps",{showError:true,componentName:"Component"});/* export default */const u=c;// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/ContentRenderer.tsx
var p=e=>{var t=e.component;return/*#__PURE__*/(0,o/* .jsx */.Y)(u,{componentName:"content",children:t})};/* export default */const f=p;// EXTERNAL MODULE: ./node_modules/.pnpm/react-hook-form@7.91.0_@types+react@18.3.1_react@18.3.1/node_modules/react-hook-form/dist/index.esm.mjs
var v=r(4688);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormCheckbox.tsx
var h=r(95377);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormDateInput.tsx
var g=r(26036);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormFileUploader.tsx
var m=r(46062);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormImageInput.tsx
var b=r(75031);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormInput.tsx
var _=r(91224);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormRadioGroup.tsx
var y=r(33552);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormSelectInput.tsx
var w=r(99864);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormSwitch.tsx
var x=r(9694);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormTextareaInput.tsx
var A=r(74054);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormTimeInput.tsx
var Y=r(87797);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormVideoInput.tsx + 2 modules
var k=r(32608);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormWPEditor.tsx
var I=r(15004);// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/FieldRenderer.tsx
var D=e=>{var t=e.name,r=e.label,i=e.buttonText,l=e.helpText,s=e.infoText,c=e.placeholder,p=e.type,f=e.options,D=e.defaultValue,C=e.rules,S=e.form;// eslint-disable-next-line @typescript-eslint/no-explicit-any
var M=e=>{var v=(()=>{switch(p){case"text":return/*#__PURE__*/(0,o/* .jsx */.Y)(_/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,placeholder:c,helpText:l}));case"number":return/*#__PURE__*/(0,o/* .jsx */.Y)(_/* ["default"] */.A,(0,a._)((0,n._)({},e),{type:"number",label:r,placeholder:c,helpText:l}));case"password":return/*#__PURE__*/(0,o/* .jsx */.Y)(_/* ["default"] */.A,(0,a._)((0,n._)({},e),{type:"password",label:r,placeholder:c,helpText:l}));case"textarea":return/*#__PURE__*/(0,o/* .jsx */.Y)(A/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,placeholder:c,helpText:l}));case"select":return/*#__PURE__*/(0,o/* .jsx */.Y)(w/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,options:f||[],placeholder:c,helpText:l}));case"radio":return/*#__PURE__*/(0,o/* .jsx */.Y)(y/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,options:f||[]}));case"checkbox":return/*#__PURE__*/(0,o/* .jsx */.Y)(h/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r}));case"switch":return/*#__PURE__*/(0,o/* .jsx */.Y)(x/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,helpText:l}));case"date":return/*#__PURE__*/(0,o/* .jsx */.Y)(g/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,placeholder:c,helpText:l}));case"time":return/*#__PURE__*/(0,o/* .jsx */.Y)(Y/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,placeholder:c,helpText:l}));case"image":return/*#__PURE__*/(0,o/* .jsx */.Y)(b/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,buttonText:i,helpText:l,infoText:s}));case"video":return/*#__PURE__*/(0,o/* .jsx */.Y)(k/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,buttonText:i,helpText:l,infoText:s}));case"uploader":return/*#__PURE__*/(0,o/* .jsx */.Y)(m/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,buttonText:i,helpText:l}));case"WPEditor":return/*#__PURE__*/(0,o/* .jsx */.Y)(I/* ["default"] */.A,(0,a._)((0,n._)({},e),{label:r,placeholder:c,helpText:l}));default:return/*#__PURE__*/(0,o/* .jsxs */.FD)(d/* ["default"] */.A,{type:"danger",children:["Unsupported field type: ",p]})}})();return/*#__PURE__*/(0,o/* .jsx */.Y)(u,{componentName:"field ".concat(t),onError:(e,r)=>{// eslint-disable-next-line no-console
console.warn("Field ".concat(t," failed to render:"),{error:e,errorInfo:r})},children:v})};return/*#__PURE__*/(0,o/* .jsx */.Y)(v/* .Controller */.xI,{name:t,control:S.control,defaultValue:D!==null&&D!==void 0?D:"",rules:C,render:e=>M(e)})};/* export default */const C=D;// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/CourseBuilderSlot.tsx
var S=e=>{var t=e.section,r=e.namePrefix,l=e.form;var s=(0,i/* .useCourseBuilderSlot */._)(),d=s.fields,c=s.contents;var u=()=>{var e=t.split(".");// eslint-disable-next-line @typescript-eslint/no-explicit-any
var r=d;for(var n of e){if(!r[n])return[];r=r[n]}return Array.isArray(r)?r:[]};var p=()=>{var e=t.split(".");// eslint-disable-next-line @typescript-eslint/no-explicit-any
var r=c;for(var n of e){if(!r[n])return[];r=r[n]}return Array.isArray(r)?r:[]};return/*#__PURE__*/(0,o/* .jsxs */.FD)(o/* .Fragment */.FK,{children:[u().map(e=>/*#__PURE__*/(0,o/* .jsx */.Y)(C,(0,a._)((0,n._)({form:l},e),{name:r?"".concat(r).concat(e.name):e.name}),e.name)),p().map((e,t)=>{var r=e.component;return/*#__PURE__*/(0,o/* .jsx */.Y)(f,{component:r},t)})]})};/* export default */const M=S},45934(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(52639);/* import */var i=r(4688);/* import */var l=r(36612);/* import */var s=r(42771);/* import */var d=r(12470);/* import */var c=r(25074);/* import */var u=r(46225);/* import */var p=r(19393);/* import */var f=r(13448);/* import */var v=r(59189);/* import */var h=r(73755);/* import */var g=r(23931);/* import */var m=r(43414);var b=e=>{var t=e.styleModifier;var r=(0,m/* .useCourseNavigator */._)(),b=r.steps,_=r.setSteps;var w=(0,l/* .useNavigate */.Zp)();var x=(0,h/* .useCurrentPath */.G)(g/* ["default"] */.A);var A=(0,i/* .useFormContext */.xW)();var Y=b.findIndex(e=>e.path===x);var k=Math.max(-1,Y-1);var I=Math.min(b.length,Y+1);var D=b[k];var C=b[I];var S=A.watch("post_title");var M=()=>{_(e=>{return e.map((e,t)=>{if(t===Y){return(0,a._)((0,n._)({},e),{isActive:false})}if(t===k){return(0,a._)((0,n._)({},e),{isActive:true})}return e})});w(D.path)};var E=()=>{_(e=>{return e.map((e,t)=>{if(t===Y){return(0,a._)((0,n._)({},e),{isActive:false})}if(t===I){return(0,a._)((0,n._)({},e),{isActive:true})}return e})});w(C.path)};return/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:[y.wrapper,t],children:[/*#__PURE__*/(0,o/* .jsx */.Y)(v/* ["default"] */.A,{when:Y>0,children:/*#__PURE__*/(0,o/* .jsx */.Y)(c/* ["default"] */.A,{variant:"tertiary",iconPosition:"right",size:"small",onClick:M,buttonCss:/*#__PURE__*/(0,s/* .css */.AH)("padding:",f/* .spacing["4"] */.YK["4"],";svg{color:",f/* .colorTokens.icon["default"] */.I6.icon["default"],";}"),disabled:k<0,children:/*#__PURE__*/(0,o/* .jsx */.Y)(u/* ["default"] */.A,{name:!p/* .isRTL */.V8?"chevronLeft":"chevronRight",height:24,width:24})})}),/*#__PURE__*/(0,o/* .jsx */.Y)(v/* ["default"] */.A,{when:Y<b.length-1&&S,children:/*#__PURE__*/(0,o/* .jsx */.Y)(c/* ["default"] */.A,{variant:"tertiary",icon:/*#__PURE__*/(0,o/* .jsx */.Y)(u/* ["default"] */.A,{name:!p/* .isRTL */.V8?"chevronRight":"chevronLeft",height:24,width:24}),iconPosition:"right",size:"small",onClick:E,buttonCss:/*#__PURE__*/(0,s/* .css */.AH)("padding:",f/* .spacing["4"] */.YK["4"]," ",f/* .spacing["4"] */.YK["4"]," ",f/* .spacing["4"] */.YK["4"]," ",f/* .spacing["12"] */.YK["12"],";svg{color:",f/* .colorTokens.icon["default"] */.I6.icon["default"],";}"),disabled:!S||I>=b.length,children:(0,d.__)("Next","tutor")})})]})};/* export default */const _=b;var y={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;display:flex;justify-content:end;height:32px;align-items:center;gap:",f/* .spacing["16"] */.YK["16"],";")};r.d(t,{},{A:_})},82621(e,t,r){// ESM COMPAT FLAG
r.r(t);// EXPORTS
r.d(t,{"default":()=>/* binding */rH});// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_async_to_generator.js
var n=r(17190);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread.js
var a=r(73229);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread_props.js
var o=r(65880);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_sliced_to_array.js
var i=r(86686);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_tagged_template_literal.js
var l=r(87385);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js
var s=r(52639);// EXTERNAL MODULE: external "React"
var d=r(41594);var c=/*#__PURE__*/r.n(d);// EXTERNAL MODULE: ./node_modules/.pnpm/react-hook-form@7.91.0_@types+react@18.3.1_react@18.3.1/node_modules/react-hook-form/dist/index.esm.mjs
var u=r(4688);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/dist/emotion-react.browser.esm.js
var p=r(42771);// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
var f=r(92965);// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useIsFetching.js
var v=r(93908);// EXTERNAL MODULE: external "wp.i18n"
var h=r(12470);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Button.tsx
var g=r(25074);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/SVGIcon.tsx
var m=r(46225);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/styles.ts
var b=r(13448);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/typography.ts
var _=r(81547);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/style-utils.ts
var y=r(52874);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/util.ts + 4 modules
var w=r(77794);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormFieldWrapper.tsx
var x=r(42263);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormEditableAlias.tsx
var A=e=>{var t=e.field,r=e.fieldState,n=e.label,l=n===void 0?"":n,c=e.baseURL,u=e.onChange;var p=t.value,f=p===void 0?"":p;var v="".concat(c,"/").concat(f);var b=(0,i._)((0,d.useState)(false),2),_=b[0],y=b[1];var A=(0,i._)((0,d.useState)(v),2),k=A[0],I=A[1];var D="".concat(c,"/");var C=(0,i._)((0,d.useState)(f),2),S=C[0],M=C[1];(0,d.useEffect)(()=>{if(c){I("".concat(c,"/").concat(f))}if(f){M(f)}},[c,f]);return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{field:t,fieldState:r,children:e=>{return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:Y.aliasWrapper,children:[l&&/*#__PURE__*/(0,s/* .jsxs */.FD)("label",{css:Y.label,children:[l,": "]}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:Y.linkWrapper,children:!_?/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("a",{"data-testid":"course-slug",href:k,target:"_blank",css:Y.link,title:k,rel:"noreferrer",children:k}),/*#__PURE__*/(0,s/* .jsx */.Y)("button",{css:Y.iconWrapper,type:"button",onClick:()=>y(e=>!e),children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"edit",width:24,height:24,style:Y.editIcon})})]}):/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("span",{css:Y.prefix,title:D,children:D}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:Y.editWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},e),{className:"tutor-input-field",css:Y.editable,type:"text",value:S,onChange:e=>M(e.target.value),autoComplete:"off"})),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"secondary",isOutlined:true,size:"small",buttonCss:Y.saveBtn,onClick:()=>{y(false);t.onChange((0,w/* .convertToSlug */.qz)(S.replace(c,"")));u===null||u===void 0?void 0:u((0,w/* .convertToSlug */.qz)(S.replace(c,"")))},children:(0,h.__)("Save","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{buttonContentCss:Y.cancelButton,variant:"text",size:"small",onClick:()=>{y(false);M(f)},children:(0,h.__)("Cancel","tutor")})]})]})})]})}})};var Y={aliasWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;min-height:32px;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{flex-direction:column;gap:",b/* .spacing["4"] */.YK["4"],";align-items:flex-start;}"),label:/*#__PURE__*/(0,p/* .css */.AH)("flex-shrink:0;",_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";margin:0px;"),linkWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;width:fit-content;font-size:",b/* .fontSize["14"] */.J["14"],";",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{gap:",b/* .spacing["4"] */.YK["4"],";flex-wrap:wrap;}"),link:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";text-decoration:none;",y/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),"    max-width:fit-content;word-break:break-all;"),iconWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,"    margin-left:",b/* .spacing["8"] */.YK["8"],";height:24px;width:24px;background-color:",b/* .colorTokens.background.white */.I6.background.white,";border-radius:",b/* .borderRadius["4"] */.Vq["4"],";:focus{",y/* .styleUtils.inputFocus */.x.inputFocus,"}"),editIcon:/*#__PURE__*/(0,p/* .css */.AH)("color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";:hover{color:",b/* .colorTokens.icon.brand */.I6.icon.brand,";}"),prefix:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),"    color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";",y/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),"    word-break:break-all;max-width:fit-content;"),editWrapper:/*#__PURE__*/(0,p/* .css */.AH)("margin-left:",b/* .spacing["2"] */.YK["2"],";display:flex;align-items:center;width:fit-content;"),editable:/*#__PURE__*/(0,p/* .css */.AH)("&.tutor-input-field{",_/* .typography.caption */.I.caption(),"      background:",b/* .colorTokens.background.white */.I6.background.white,";width:208px;height:32px;border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["12"] */.YK["12"],";border-radius:",b/* .borderRadius.input */.Vq.input,";margin-right:",b/* .spacing["8"] */.YK["8"],";outline:none;&:focus{border-color:",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";box-shadow:none;outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}}"),saveBtn:/*#__PURE__*/(0,p/* .css */.AH)("flex-shrink:0;margin-right:",b/* .spacing["8"] */.YK["8"],";"),cancelButton:/*#__PURE__*/(0,p/* .css */.AH)("color:",b/* .colorTokens.text.brand */.I6.text.brand,";")};/* export default */const k=A;// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormInput.tsx
var I=r(91224);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormWPEditor.tsx
var D=r(15004);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/config.ts
var C=r(74412);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/constants.ts
var S=r(19393);// EXTERNAL MODULE: ./assets/src/js/v3/shared/controls/Show.tsx
var M=r(59189);// EXTERNAL MODULE: ./assets/src/js/v3/shared/services/course.ts
var E=r(68677);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/validation.ts
var T=r(18528);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js
var H=r(90929);// EXTERNAL MODULE: ./node_modules/.pnpm/immer@10.2.0/node_modules/immer/dist/immer.mjs
var F=r(78595);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/CheckBox.tsx
var O=r(81253);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/LoadingSpinner.tsx
var N=r(56705);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hoc/withVisibilityControl.tsx
var K=r(57587);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useDebounce.ts
var P=r(44486);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useFormWithGlobalError.ts
var W=r(34092);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useIsScrolling.ts
var L=r(43642);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/usePortalPopover.tsx
var R=r(84206);// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useQuery.js
var B=r(37586);// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useMutation.js
var z=r(32047);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Toast.tsx
var U=r(40925);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/api.ts
var j=r(77239);// EXTERNAL MODULE: ./assets/core/ts/utils/endpoints.ts
var q=r(94812);// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/category.ts
var V=e=>{return j/* .wpAuthApiInstance.get */.v.get(q/* ["default"].CATEGORIES */.A.CATEGORIES,e?{params:{per_page:100,search:e}}:{params:{per_page:100}})};var G=e=>{return(0,B/* .useQuery */.I)({queryKey:["CategoryList",e],queryFn:()=>V(e).then(e=>e.data)})};var Q=e=>{return j/* .wpAuthApiInstance.post */.v.post(q/* ["default"].CATEGORIES */.A.CATEGORIES,e)};var $=()=>{var e=(0,f/* .useQueryClient */.jE)();var t=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:Q,onSuccess:()=>{e.invalidateQueries({queryKey:["CategoryList"]})},onError:e=>{// @TODO: Need to add proper type definition for wp rest api errors
t({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(e)})}})};// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useAnimation.tsx
var Z=r(31569);// EXTERNAL MODULE: ./assets/src/js/v3/shared/molecules/Popover.tsx
var X=r(21678);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormMultiLevelSelect.tsx
function J(){var e=(0,l._)(["\n      transform: rotate(180deg);\n    "]);J=function t(){return e};return e}var ee=e=>{var t=e.label,r=e.field,n=e.fieldState,l=e.disabled,c=e.loading,u=e.placeholder,p=e.helpText,f=e.isInlineLabel,v=e.clearable,b=e.listItemsLabel,_=e.optionsWrapperStyle;var y;var A=(0,d.useRef)(null);var Y=(0,i._)((0,d.useState)(false),2),k=Y[0],I=Y[1];var D=(0,i._)((0,d.useState)(""),2),C=D[0],S=D[1];var E=(0,P/* .useDebounce */.d)(C,300);var T=G(E);var H=(0,w/* .generateTree */.ww)((y=T.data)!==null&&y!==void 0?y:[]);(0,d.useEffect)(()=>{if(!k){S("")}},[k]);return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{label:t,field:r,fieldState:n,disabled:l||H.length===0,loading:c,placeholder:u,helpText:p,isInlineLabel:f,children:e=>{var t,n;return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:en.inputWrapper,ref:A,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},e),{type:"text",onClick:e=>{e.stopPropagation();I(true)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();I(true)}if(e.key==="Tab"){I(false)}},autoComplete:"off",readOnly:true,disabled:l||H.length===0,value:r.value?(n=T.data)===null||n===void 0?void 0:(t=n.find(e=>e.id===r.value))===null||t===void 0?void 0:t.name:"",placeholder:u})),/*#__PURE__*/(0,s/* .jsx */.Y)("button",{tabIndex:-1,type:"button",disabled:l||H.length===0,"aria-label":(0,h.__)("Toggle options","tutor"),css:en.toggleIcon(k),onClick:()=>{I(e=>!e)},children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"chevronDown",width:20,height:20})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(X/* ["default"] */.A,{triggerRef:A,isOpen:k,closePopover:()=>I(false),dependencies:[H.length],animationType:Z/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:en.categoryWrapper,children:[!!b&&/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:en.listItemLabel,children:b}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:en.searchInput,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:en.searchIcon,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"search",width:24,height:24})}),/*#__PURE__*/(0,s/* .jsx */.Y)("input",{type:"text",placeholder:(0,h.__)("Search","tutor"),value:C,onChange:e=>{S(e.target.value)}})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:H.length>0,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:en.notFound,children:(0,h.__)("No categories found.","tutor")}),children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:[en.options,_],children:H.map(e=>/*#__PURE__*/(0,s/* .jsx */.Y)(er,{option:e,onChange:e=>{r.onChange(e);I(false)}},e.id))})}),v&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:en.clearButton,children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"text",onClick:()=>{r.onChange(null);I(false)},children:(0,h.__)("Clear selection","tutor")})})]})})]})}})};/* export default */const et=ee;var er=e=>{var t=e.option,r=e.onChange,n=e.level,a=n===void 0?0:n;var o=t.children.length>0;var i=()=>{if(!o){return null}return t.children.map(e=>{return/*#__PURE__*/(0,s/* .jsx */.Y)(er,{option:e,onChange:r,level:a+1},e.id)})};return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:en.branchItem(a),children:[/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",onClick:()=>r(t.id),title:t.name,children:(0,w/* .decodeHtmlEntities */.jT)(t.name)}),i()]})};var en={categoryWrapper:/*#__PURE__*/(0,p/* .css */.AH)("background-color:",b/* .colorTokens.background.white */.I6.background.white,";box-shadow:",b/* .shadow.popover */.r7.popover,";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";border:1px solid ",b/* .colorTokens.stroke.border */.I6.stroke.border,";padding:",b/* .spacing["8"] */.YK["8"]," 0;min-width:275px;"),options:/*#__PURE__*/(0,p/* .css */.AH)("max-height:455px;",y/* .styleUtils.overflowYAuto */.x.overflowYAuto,";"),notFound:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;",_/* .typography.caption */.I.caption("regular"),";padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["16"] */.YK["16"],";color:",b/* .colorTokens.text.hints */.I6.text.hints,";"),searchInput:/*#__PURE__*/(0,p/* .css */.AH)("position:sticky;top:0;padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["16"] */.YK["16"],";input{",_/* .typography.body */.I.body("regular"),";width:100%;border-radius:",b/* .borderRadius["6"] */.Vq["6"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";padding:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["32"] */.YK["32"],";color:",b/* .colorTokens.text.title */.I6.text.title,";appearance:textfield;:focus{",y/* .styleUtils.inputFocus */.x.inputFocus,";}}"),searchIcon:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;left:",b/* .spacing["24"] */.YK["24"],";top:50%;transform:translateY(-50%);color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";display:flex;"),branchItem:e=>/*#__PURE__*/(0,p/* .css */.AH)("position:relative;z-index:",b/* .zIndex.positive */.fE.positive,";button{",y/* .styleUtils.resetButton */.x.resetButton,";",_/* .typography.body */.I.body("regular"),";",y/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),";color:",b/* .colorTokens.text.title */.I6.text.title,";padding-left:calc(",b/* .spacing["24"] */.YK["24"]," + ",b/* .spacing["24"] */.YK["24"]," * ",e,");line-height:",b/* .lineHeight["36"] */.K_["36"],";padding-right:",b/* .spacing["16"] */.YK["16"],";width:100%;&:hover,&:focus,&:active{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";color:",b/* .colorTokens.text.title */.I6.text.title,";}}"),toggleIcon:e=>/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";position:absolute;top:",b/* .spacing["4"] */.YK["4"],";right:",b/* .spacing["4"] */.YK["4"],";display:flex;align-items:center;transition:transform 0.3s ease-in-out;color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";padding:",b/* .spacing["6"] */.YK["6"],";&:focus,&:active,&:hover{background:none;color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";}",e&&(0,p/* .css */.AH)(J())),inputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("position:relative;input:read-only{background-color:inherit;}"),clearButton:/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["24"] */.YK["24"],";box-shadow:",b/* .shadow.dividerTop */.r7.dividerTop,";& > button{padding:0;}"),listItemLabel:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";font-weight:",b/* .fontWeight.medium */.Wy.medium,";background-color:",b/* .colorTokens.background.white */.I6.background.white,";color:",b/* .colorTokens.text.hints */.I6.text.hints,";padding:",b/* .spacing["10"] */.YK["10"]," ",b/* .spacing["16"] */.YK["16"],";"),radioLabel:/*#__PURE__*/(0,p/* .css */.AH)("line-height:",b/* .lineHeight["32"] */.K_["32"],";padding-left:",b/* .spacing["2"] */.YK["2"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormCategoriesInput.tsx
function ea(){var e=(0,l._)(["\n      &:before {\n        content: '';\n        position: absolute;\n        height: 1px;\n        width: 10px;\n        left: -10px;\n        top: ",";\n\n        background-color: ",";\n        z-index: ",";\n      }\n    "]);ea=function t(){return e};return e}function eo(){var e=(0,l._)(["\n      box-shadow: ",";\n    "]);eo=function t(){return e};return e}var ei=e=>{var t=e.label,r=e.field,n=e.fieldState,l=e.disabled,c=e.loading,p=e.placeholder,f=e.helpText,v=e.optionsWrapperStyle;var b;var _=(0,W/* .useFormWithGlobalError */.p)({shouldFocusError:true});var y=_.watch("search");var A=(0,P/* .useDebounce */.d)(y,300);var Y=G(A);var k=$();var D=(0,i._)((0,d.useState)(false),2),C=D[0],S=D[1];var E=(0,i._)((0,d.useState)(false),2),T=E[0],H=E[1];var O=(0,L/* .useIsScrolling */.$)(),K=O.ref,B=O.isScrolling;(0,d.useEffect)(()=>{if(!Y.isLoading&&(Y.data||[]).length>0){H(true)}},[Y.isLoading,Y.data]);(0,d.useEffect)(()=>{if(C){var e=setTimeout(()=>{_.setFocus("name")},250);return()=>{clearTimeout(e)}}// eslint-disable-next-line react-hooks/exhaustive-deps
},[C]);var z=(0,R/* .usePortalPopover */.tP)({isOpen:C}),U=z.triggerRef,j=z.position,q=z.popoverRef;var V=(0,w/* .generateTree */.ww)((b=Y.data)!==null&&b!==void 0?b:[]);var Q=()=>{S(false);_.reset({name:"",parent:null,search:y})};var Z=e=>{if(e.name){k.mutate((0,a._)({name:e.name},e.parent&&{parent:e.parent}));Q()}};return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{label:t,field:r,fieldState:n,loading:c,placeholder:p,helpText:f,children:()=>{return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:[ec.options,v],children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ec.categoryListWrapper,ref:K,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!l&&(T||A),children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"search",control:_.control,render:e=>/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ec.searchInput,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ec.searchIcon,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"search",width:24,height:24})}),/*#__PURE__*/(0,s/* .jsx */.Y)("input",{type:"text",placeholder:(0,h.__)("Search","tutor"),value:y,disabled:l||c,onChange:t=>{e.field.onChange(t.target.value)}})]})})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!Y.isLoading&&!c,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)(N/* .LoadingSection */.YE,{}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:V.length>0,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("span",{css:ec.notFound,children:(0,h.__)("No categories found.","tutor")}),children:V.map((e,t)=>/*#__PURE__*/(0,s/* .jsx */.Y)(ed,{disabled:l,option:e,value:r.value||[],isLastChild:t===V.length-1,onChange:e=>{r.onChange((0,F/* .produce */.jM)(r.value||[],t=>{if(Array.isArray(t)){return t.includes(e)?t.filter(t=>t!==e):[...t,e]}return[e]}))}},e.id))})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!l,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{ref:U,css:ec.addButtonWrapper({isActive:B,hasCategories:Y.isLoading||V.length>0}),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{disabled:l||c,type:"button",css:ec.addNewButton,onClick:()=>S(true),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{width:24,height:24,name:"plus"})," ",(0,h.__)("Add","tutor")]})})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(R/* .Portal */.ZL,{isOpen:C,onClickOutside:Q,onEscape:Q,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ec.categoryFormWrapper,style:{left:j.left,top:j.top},ref:q,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"name",control:_.control,rules:{required:(0,h.__)("Category name is required","tutor")},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{placeholder:(0,h.__)("Category name","tutor"),selectOnFocus:true}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"parent",control:_.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(et,(0,o._)((0,a._)({},e),{placeholder:(0,h.__)("Select parent","tutor"),clearable:!!e.field.value}))}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ec.categoryFormButtons,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"text",size:"small",onClick:Q,children:(0,h.__)("Cancel","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"secondary",size:"small",loading:k.isPending,onClick:_.handleSubmit(Z),children:(0,h.__)("Ok","tutor")})]})]})})]})}})};/* export default */const el=(0,K/* .withVisibilityControl */.M)(ei);var es=e=>{return e.children.reduce((e,t)=>e+es(t),e.children.length)};var ed=e=>{var t=e.option,r=e.value,n=e.onChange,a=e.isLastChild,o=e.disabled;var i=es(t);var l=i>0;var d=(0,w/* .getCategoryLeftBarHeight */.oj)(a,i);var c=()=>{if(!l){return null}return t.children.map((e,a)=>{return/*#__PURE__*/(0,s/* .jsx */.Y)(ed,{option:e,value:r,onChange:n,isLastChild:a===t.children.length-1,disabled:o},e.id)})};return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ec.branchItem({leftBarHeight:d,hasParent:t.parent!==0}),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(O/* ["default"] */.A,{checked:Array.isArray(r)?r.includes(t.id):r===t.id,label:(0,w/* .decodeHtmlEntities */.jT)(t.name),onChange:()=>{n(t.id)},labelCss:ec.checkboxLabel,disabled:o}),c()]})};var ec={options:/*#__PURE__*/(0,p/* .css */.AH)("border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius["8"] */.Vq["8"],";padding:",b/* .spacing["8"] */.YK["8"]," 0;background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";"),categoryListWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.overflowYAuto */.x.overflowYAuto,";max-height:208px;"),notFound:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;",_/* .typography.caption */.I.caption("regular"),";padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["16"] */.YK["16"],";color:",b/* .colorTokens.text.hints */.I6.text.hints,";"),searchInput:/*#__PURE__*/(0,p/* .css */.AH)("position:sticky;top:0;padding:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["16"] */.YK["16"],";background-color:",b/* .colorTokens.background.white */.I6.background.white,";z-index:",b/* .zIndex.dropdown */.fE.dropdown,";input{",_/* .typography.body */.I.body("regular"),";width:100%;border-radius:",b/* .borderRadius["6"] */.Vq["6"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";padding:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["32"] */.YK["32"],";color:",b/* .colorTokens.text.title */.I6.text.title,";appearance:textfield;:focus{",y/* .styleUtils.inputFocus */.x.inputFocus,";}}"),searchIcon:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;left:",b/* .spacing["24"] */.YK["24"],";top:50%;transform:translateY(-50%);color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";display:flex;"),checkboxLabel:/*#__PURE__*/(0,p/* .css */.AH)("line-height:1.88rem !important;span:last-of-type{",y/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),"}"),branchItem:e=>{var t=e.leftBarHeight,r=e.hasParent;return/*#__PURE__*/(0,p/* .css */.AH)("line-height:",b/* .spacing["32"] */.YK["32"],";position:relative;z-index:",b/* .zIndex.positive */.fE.positive,";margin-inline:",b/* .spacing["20"] */.YK["20"]," ",b/* .spacing["16"] */.YK["16"],";&:after{content:'';position:absolute;height:",t,";width:1px;left:9px;top:25px;background-color:",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";z-index:",b/* .zIndex.level */.fE.level,";}",r&&(0,p/* .css */.AH)(ea(),b/* .spacing["16"] */.YK["16"],b/* .colorTokens.stroke.divider */.I6.stroke.divider,b/* .zIndex.level */.fE.level))},addNewButton:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";",_/* .typography.small */.I.small("medium"),";color:",b/* .colorTokens.brand.blue */.I6.brand.blue,";padding:0 ",b/* .spacing["8"] */.YK["8"],";display:flex;align-items:center;border-radius:",b/* .borderRadius["2"] */.Vq["2"],";&:focus,&:active,&:hover{background:none;color:",b/* .colorTokens.brand.blue */.I6.brand.blue,";}&:focus-visible{outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}&:disabled{color:",b/* .colorTokens.text.disable */.I6.text.disable,";}"),categoryFormWrapper:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;background-color:",b/* .colorTokens.background.white */.I6.background.white,";box-shadow:",b/* .shadow.popover */.r7.popover,";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";border:1px solid ",b/* .colorTokens.stroke.border */.I6.stroke.border,";padding:",b/* .spacing["16"] */.YK["16"],";min-width:306px;display:flex;flex-direction:column;gap:",b/* .spacing["12"] */.YK["12"],";"),categoryFormButtons:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;justify-content:end;gap:",b/* .spacing["8"] */.YK["8"],";"),addButtonWrapper:e=>{var t=e.isActive,r=t===void 0?false:t,n=e.hasCategories,a=n===void 0?false:n;return/*#__PURE__*/(0,p/* .css */.AH)("transition:box-shadow 0.3s ease-in-out;padding-inline:",b/* .spacing["8"] */.YK["8"],";padding-block:",a?b/* .spacing["4"] */.YK["4"]:"0px",";",r&&(0,p/* .css */.AH)(eo(),b/* .shadow.scrollable */.r7.scrollable))}};// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormImageInput.tsx
var eu=r(75031);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormSelectInput.tsx
var ep=r(99864);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_without_properties.js + 1 modules
var ef=r(7084);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useSelectKeyboardNavigation.ts
var ev=r(27630);// CONCATENATED MODULE: ./assets/src/js/v3/public/images/profile-photo.png
const eh=r.p+"js/images/profile-photo-92d02228.png";// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormSelectUser.tsx
function eg(){var e=(0,l._)(["\n      border-color: ",";\n      cursor: pointer;\n    "]);eg=function t(){return e};return e}function em(){var e=(0,l._)(["\n      transform: rotate(180deg);\n    "]);em=function t(){return e};return e}var eb={id:0,name:(0,h.__)("Click to select user","tutor"),email:"example@example.com",avatar_url:"https://gravatar.com/avatar"};var e_=C/* .tutorConfig.current_user */.P.current_user;var ey=e=>{var t=e.field,r=e.fieldState,n=e.options,l=e.onChange,c=l===void 0?w/* .noop */.lQ:l,u=e.handleSearchOnChange,p=e.isMultiSelect,f=p===void 0?false:p,v=e.label,g=e.placeholder,b=g===void 0?"":g,_=e.disabled,y=e.readOnly,A=e.loading,Y=e.isSearchable,k=Y===void 0?false:Y,I=e.helpText,D=e.emptyStateText,C=D===void 0?(0,h.__)("No user selected","tutor"):D,E=e.isInstructorMode,T=E===void 0?false:E,H=e.postAuthor;var F;var O;var N=(F=t.value)!==null&&F!==void 0?F:f?[]:eb;var K=Array.isArray(N)?N.map(e=>String(e.id)):[String(N.id)];var W=(O=e_.roles)===null||O===void 0?void 0:O.includes(S/* .TutorRoles.ADMINISTRATOR */.gt.ADMINISTRATOR);var L=String(e_.data.id)===String((H===null||H===void 0?void 0:H.ID)||"");var R=(0,d.useRef)(null);var B=(0,i._)((0,d.useState)(false),2),z=B[0],U=B[1];var j=(0,i._)((0,d.useState)(""),2),q=j[0],V=j[1];var G=(0,P/* .useDebounce */.d)(q);var Q=n.filter(e=>{var t,r;var n=((t=e.name)===null||t===void 0?void 0:t.toLowerCase().includes(q.toLowerCase()))||((r=e.email)===null||r===void 0?void 0:r.toLowerCase().includes(q.toLowerCase()));var a=!K.includes(String(e.id));return n&&a})||[];(0,d.useEffect)(()=>{if(u){u(G)}else{// Handle local filter
}},[G,u]);var $=(0,ev/* .useSelectKeyboardNavigation */.v)({options:Q.map(e=>({label:e.name,value:e})),isOpen:z,onSelect:e=>{et(e.value)},onClose:()=>{U(false);V("")},selectedValue:Array.isArray(N)?null:N}),J=$.activeIndex,ee=$.setActiveIndex;var et=e=>{var r=T?(0,o._)((0,a._)({},e),{isRemoveAble:true}):e;var n=Array.isArray(N)?[...N,r]:r;t.onChange(n);V("");c(n);U(false)};var er=e=>{if(Array.isArray(N)){var r=N.filter(t=>t.id!==e);t.onChange(r);c(r)}};var en=(0,d.useRef)(null);(0,d.useEffect)(()=>{if(z&&J>=0&&en.current){en.current.scrollIntoView({block:"nearest",behavior:"smooth"})}},[z,J]);return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{fieldState:r,field:t,label:v,disabled:_,readOnly:y,loading:A,helpText:I,children:e=>{var r=e.css,n=(0,ef._)(e,["css"]);return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ex.mainWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{ref:R,children:[!f&&!Array.isArray(N)&&/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{type:"button",css:ex.instructorItem({isDefaultItem:true}),onClick:()=>U(e=>!e),disabled:y||_||Q.length===0,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ex.instructorInfo,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("img",{src:N.avatar_url?N.avatar_url:eh,alt:N.name,css:ex.instructorAvatar}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorName,children:N.name}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorEmail,children:N.email})]})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!A,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.toggleIcon({isOpen:z}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"chevronDown",width:20,height:20})})})]}),f&&/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ex.inputWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.leftIcon,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"search",width:24,height:24})}),/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},n),{onClick:e=>{e.stopPropagation();U(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();U(e=>!e)}if(e.key==="Tab"){U(false)}},className:"tutor-input-field",css:[r,ex.input],autoComplete:"off",readOnly:y||!k,placeholder:b,value:q,onChange:e=>{V(e.target.value)}}))]})]}),f&&Array.isArray(N)&&(N.length>0?/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorList,children:N.map(e=>/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ex.instructorItem({isDefaultItem:false}),children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ex.instructorInfo,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("img",{src:e.avatar_url?e.avatar_url:eh,alt:e.name,css:ex.instructorAvatar}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorName,children:e.name}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorEmail,children:e.email})]})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:T,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",onClick:()=>er(e.id),css:ex.instructorDeleteButton,"data-instructor-delete-button":true,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"cross",width:32,height:32})}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:W||L||e.isRemoveAble,children:/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",onClick:()=>er(e.id),css:ex.instructorDeleteButton,"data-instructor-delete-button":true,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"cross",width:32,height:32})})})})]},e.id))}):/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.emptyState,children:/*#__PURE__*/(0,s/* .jsx */.Y)("p",{children:C})})),/*#__PURE__*/(0,s/* .jsx */.Y)(X/* ["default"] */.A,{triggerRef:R,isOpen:z,dependencies:[Q.length],animationType:Z/* .AnimationType.slideDown */.J6.slideDown,closePopover:()=>{U(false);V("")},children:/*#__PURE__*/(0,s/* .jsxs */.FD)("ul",{css:[ex.options],children:[!f&&/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:ex.inputWrapperListItem,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:[ex.inputWrapper,ex.portalInputWrapper],children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.leftIcon,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"search",width:24,height:24})}),/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},n),{autoFocus:true,className:"tutor-input-field",css:[r,ex.input],autoComplete:"off",readOnly:y||!k,placeholder:b,value:q,onChange:e=>{V(e.target.value)}}))]})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:Q.length>0,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:ex.noUserFound,children:/*#__PURE__*/(0,s/* .jsx */.Y)("p",{children:(0,h.__)("No user found","tutor")})}),children:Q.map((e,r)=>/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:ex.optionItem,"data-active":J===r,onMouseOver:()=>ee(r),onMouseLeave:()=>r!==J&&ee(-1),ref:J===r?en:null,onFocus:()=>ee(r),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{type:"button",css:ex.label,onClick:()=>{var r=T?(0,o._)((0,a._)({},e),{isRemoveAble:true}):e;var n=Array.isArray(N)?[...N,r]:r;t.onChange(n);V("");c(n);U(false)},"aria-selected":J===r,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("img",{src:e.avatar_url?e.avatar_url:eh,alt:e.name,css:ex.instructorAvatar}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorName,children:e.name}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ex.instructorEmail,children:e.email})]})]})},String(e.id)))})]})})]})}})};/* export default */const ew=(0,K/* .withVisibilityControl */.M)(ey);var ex={mainWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;"),inputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;display:flex;justify-content:space-between;align-items:center;position:relative;"),portalInputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["8"] */.YK["8"],";"),inputWrapperListItem:/*#__PURE__*/(0,p/* .css */.AH)("position:sticky;top:0px;padding:0px;background-color:inherit;"),leftIcon:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;left:",b/* .spacing["12"] */.YK["12"],";top:50%;transform:translateY(-50%);color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";display:flex;"),input:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.body */.I.body(),";width:100%;padding-right:",b/* .spacing["32"] */.YK["32"],";padding-left:",b/* .spacing["36"] */.YK["36"],";",y/* .styleUtils.textEllipsis */.x.textEllipsis,";border-color:transparent;:focus{outline:none;box-shadow:none;}&.tutor-input-field{padding-right:",b/* .spacing["32"] */.YK["32"],";padding-left:",b/* .spacing["36"] */.YK["36"],";}"),instructorList:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["8"] */.YK["8"],";margin-top:",b/* .spacing["8"] */.YK["8"],";"),instructorItem:e=>{var t=e.isDefaultItem,r=t===void 0?false:t;return/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";position:relative;width:100%;display:flex;align-items:center;justify-content:space-between;padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["12"] */.YK["12"],";border:1px solid transparent;border-radius:",b/* .borderRadius.input */.Vq.input,";background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";&:hover,&:focus,&:active{background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";}&:focus{outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}",r&&(0,p/* .css */.AH)(eg(),b/* .colorTokens.stroke["default"] */.I6.stroke["default"]),"    &:hover{border-color:",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";[data-instructor-delete-button]{opacity:1;}}",b/* .Breakpoint.smallTablet */.EA.smallTablet,"{[data-instructor-delete-button]{opacity:1;}}")},instructorInfo:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;gap:",b/* .spacing["10"] */.YK["10"],";"),instructorAvatar:/*#__PURE__*/(0,p/* .css */.AH)("height:40px;width:40px;border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius.circle */.Vq.circle,";"),instructorName:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";display:flex;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";"),instructorEmail:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.small */.I.small(),";color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";"),optionsWrapper:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;width:100%;"),instructorDeleteButton:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.crossButton */.x.crossButton,";color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";opacity:0;transition:none;&:hover,&:focus,&:active{background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";}&:focus{box-shadow:",b/* .shadow.focus */.r7.focus,";}:focus-visible{opacity:1;}"),options:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.ulReset */.x.ulReset,";z-index:",b/* .zIndex.dropdown */.fE.dropdown,";background-color:",b/* .colorTokens.background.white */.I6.background.white,";list-style-type:none;box-shadow:",b/* .shadow.popover */.r7.popover,";margin:",b/* .spacing["4"] */.YK["4"]," 0;max-height:400px;border:1px solid ",b/* .colorTokens.stroke.border */.I6.stroke.border,";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";",y/* .styleUtils.overflowYAuto */.x.overflowYAuto,";scrollbar-gutter:auto;min-width:200px;"),optionItem:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.body */.I.body(),";min-height:36px;height:100%;width:100%;display:flex;align-items:center;transition:background-color 0.3s ease-in-out;cursor:pointer;&[data-active='true']{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}"),label:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";width:100%;height:100%;display:flex;gap:",b/* .spacing["8"] */.YK["8"],";padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["12"] */.YK["12"],";text-align:left;line-height:",b/* .lineHeight["24"] */.K_["24"],";word-break:break-all;cursor:pointer;&:hover,&:focus,&:active{background:none;}&:focus-visible{outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:-2px;border-radius:",b/* .borderRadius["6"] */.Vq["6"],";}"),optionsContainer:/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;overflow:hidden auto;min-width:16px;min-height:16px;max-width:calc(100% - 32px);max-height:calc(100% - 32px);"),toggleIcon:e=>{var t=e.isOpen,r=t===void 0?false:t;return/*#__PURE__*/(0,p/* .css */.AH)("position:absolute;top:0;bottom:0;right:",b/* .spacing["8"] */.YK["8"],";",y/* .styleUtils.flexCenter */.x.flexCenter(),";color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";transition:transform 0.3s ease-in-out;",r&&(0,p/* .css */.AH)(em()))},noUserFound:/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["8"] */.YK["8"],";text-align:center;"),emptyState:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.flexCenter */.x.flexCenter(),";",_/* .typography.caption */.I.caption(),";margin-top:",b/* .spacing["8"] */.YK["8"],";padding:",b/* .spacing["8"] */.YK["8"],";background-color:",b/* .colorTokens.background.white */.I6.background.white,";border:1px solid ",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";border-radius:",b/* .borderRadius["4"] */.Vq["4"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Chip.tsx
function eA(){var e=(0,l._)(["\n      cursor: inherit;\n    "]);eA=function t(){return e};return e}function eY(){var e=(0,l._)(["\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      gap: ",";\n      padding: "," "," "," ",";\n    "]);eY=function t(){return e};return e}var ek=e=>{var t=e.label,r=e.onClick,n=r===void 0?w/* .noop */.lQ:r,a=e.showIcon,o=a===void 0?true:a,i=e.icon,l=i===void 0?/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"cross",width:20,height:20}):i,d=e.isClickable;if(d){return/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{type:"button",css:eD.wrapper({hasIcon:o,isClickable:true}),onClick:n,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eD.label,children:t}),o&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eD.iconWrapper,"data-icon-wrapper":true,children:l})]})}return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:eD.wrapper({hasIcon:o,isClickable:false}),children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eD.label,children:t}),o&&/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",css:eD.iconWrapper,onClick:n,"data-icon-wrapper":true,children:l})]})};/* export default */const eI=ek;var eD={wrapper:e=>{var t=e.hasIcon,r=t===void 0?false:t,n=e.isClickable;return/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";background-color:#e4e5e7;border-radius:",b/* .borderRadius["24"] */.Vq["24"],";padding:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["8"] */.YK["8"],";min-height:24px;transition:background-color 0.3s ease;",!n&&(0,p/* .css */.AH)(eA())," ",r&&(0,p/* .css */.AH)(eY(),b/* .spacing["2"] */.YK["2"],b/* .spacing["4"] */.YK["4"],b/* .spacing["8"] */.YK["8"],b/* .spacing["4"] */.YK["4"],b/* .spacing["12"] */.YK["12"]),":hover{[data-icon-wrapper]{> svg{color:",b/* .colorTokens.icon.hover */.I6.icon.hover,";}}}")},label:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption()),iconWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";border-radius:",b/* .borderRadius.circle */.Vq.circle,";transition:background-color 0.3s ease;height:20px;width:20px;text-align:center;&:focus,&:active,&:hover{background:none;}svg{color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";transition:color 0.3s ease;}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/tags.ts
var eC=e=>{return j/* .wpAuthApiInstance.get */.v.get(q/* ["default"].TAGS */.A.TAGS,{params:e})};var eS=e=>{return(0,B/* .useQuery */.I)({queryKey:["TagList",e],queryFn:()=>eC(e).then(e=>e.data)})};var eM=e=>{return j/* .wpAuthApiInstance.post */.v.post(q/* ["default"].TAGS */.A.TAGS,e)};var eE=()=>{var e=(0,f/* .useQueryClient */.jE)();var t=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:eM,onSuccess:()=>{e.invalidateQueries({queryKey:["TagList"]})},onError:e=>{// @TODO: Need to add proper type definition for wp rest api errors
t({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(e)})}})};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormTagsInput.tsx
function eT(){var e=(0,l._)(["\n      min-width: 200px;\n    "]);eT=function t(){return e};return e}var eH=e=>{var t=e.field,r=e.fieldState,l=e.label,c=e.placeholder,u=c===void 0?"":c,p=e.disabled,f=e.readOnly,v=e.loading,g=e.helpText,b=e.removeOptionsMinWidth,_=b===void 0?false:b;var y,A;var Y=(y=t.value)!==null&&y!==void 0?y:[];var k=(0,i._)((0,d.useState)(""),2),I=k[0],D=k[1];var C=(0,P/* .useDebounce */.d)(I);var S=(0,d.useRef)(null);var E=(0,i._)((0,d.useState)(false),2),T=E[0],H=E[1];var F=eS({search:C});var N=eE();var K=(A=F.data)!==null&&A!==void 0?A:[];var W=(e,r)=>{if(e){t.onChange([...Y,r])}else{t.onChange(Y.filter(e=>e.id!==r.id))}};var L=()=>(0,n._)(function*(){if(I.length){var e=yield N.mutateAsync({name:I});t.onChange([...Y,e.data]);H(false);D("")}})();return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{fieldState:r,field:t,label:l,disabled:p,readOnly:f,loading:v,helpText:g,children:e=>{var t;var r=e.css,n=(0,ef._)(e,["css"]);return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:eO.mainWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eO.inputWrapper,ref:S,children:/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},n),{css:[r,eO.input],onClick:e=>{e.stopPropagation();H(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();H(e=>!e)}if(e.key==="Tab"){H(false)}},autoComplete:"off",readOnly:f,placeholder:u,value:I,onChange:e=>{D(e.target.value)}}))}),Y.length>0&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eO.tagsWrapper,children:Y.map(e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eI,{label:(0,w/* .decodeHtmlEntities */.jT)(e.name),onClick:()=>W(false,e)},e.id))}),/*#__PURE__*/(0,s/* .jsx */.Y)(X/* ["default"] */.A,{triggerRef:S,isOpen:T,closePopover:()=>H(false),dependencies:[(t=F.data)===null||t===void 0?void 0:t.length],animationType:Z/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("ul",{css:[eO.options(_)],children:[I.length>0&&/*#__PURE__*/(0,s/* .jsx */.Y)("li",{children:/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{type:"button",css:eO.addTag,onClick:L,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"plus",width:24,height:24}),/*#__PURE__*/(0,s/* .jsx */.Y)("strong",{children:(0,h.__)("Add","tutor")})," ",I]})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:K.length>0,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:eO.notTag,children:(0,h.__)("No tag created yet.","tutor")}),children:K.map(e=>/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:eO.optionItem,children:/*#__PURE__*/(0,s/* .jsx */.Y)(O/* ["default"] */.A,{label:(0,w/* .decodeHtmlEntities */.jT)(e.name),checked:!!Y.find(t=>t.id===e.id),onChange:t=>W(t,e)})},String(e.id)))})]})})]})}})};/* export default */const eF=(0,K/* .withVisibilityControl */.M)(eH);var eO={mainWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;"),notTag:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";min-height:80px;display:flex;justify-content:center;align-items:center;color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";"),inputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;display:flex;justify-content:space-between;align-items:center;position:relative;"),input:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.body */.I.body(),";width:100%;",y/* .styleUtils.textEllipsis */.x.textEllipsis,";:focus{outline:none;box-shadow:",b/* .shadow.focus */.r7.focus,";}"),tagsWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-wrap:wrap;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";margin-top:",b/* .spacing["8"] */.YK["8"],";"),options:e=>/*#__PURE__*/(0,p/* .css */.AH)("z-index:",b/* .zIndex.dropdown */.fE.dropdown,";background-color:",b/* .colorTokens.background.white */.I6.background.white,";list-style-type:none;box-shadow:",b/* .shadow.popover */.r7.popover,";padding:",b/* .spacing["4"] */.YK["4"]," 0;margin:0;max-height:400px;border:1px solid ",b/* .colorTokens.stroke.border */.I6.stroke.border,";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";",y/* .styleUtils.overflowYAuto */.x.overflowYAuto,";scrollbar-gutter:auto;",!e&&(0,p/* .css */.AH)(eT())),optionItem:/*#__PURE__*/(0,p/* .css */.AH)("min-height:40px;height:100%;width:100%;display:flex;align-items:center;padding:",b/* .spacing["8"] */.YK["8"],";transition:background-color 0.3s ease-in-out;label{width:100%;}&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}"),addTag:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";",_/* .typography.body */.I.body(),"    line-height:",b/* .lineHeight["24"] */.K_["24"],";display:flex;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";width:100%;padding:",b/* .spacing["8"] */.YK["8"],";&:focus,&:active,&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";color:",b/* .colorTokens.text.primary */.I6.text.primary,";}")};// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormVideoInput.tsx + 2 modules
var eN=r(32608);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/modals/ConfirmationModal.tsx
var eK=r(56949);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/modals/Modal.tsx
var eP=r(17944);// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/users.ts
var eW=e=>{return j/* .wpAjaxInstance.get */.b.get(q/* ["default"].USERS_LIST */.A.USERS_LIST,{params:{filter:{search:e,role:[S/* .TutorRoles.ADMINISTRATOR */.gt.ADMINISTRATOR,S/* .TutorRoles.TUTOR_INSTRUCTOR */.gt.TUTOR_INSTRUCTOR]}}})};var eL=e=>{return(0,B/* .useQuery */.I)({queryKey:["UserList",e],queryFn:()=>eW(e).then(e=>e.data.results.map(e=>({id:e.id,name:e.display_name,email:e.user_email,avatar_url:e.avatar_url})))})};var eR=e=>{return j/* .wpAjaxInstance.get */.b.get(q/* ["default"].TUTOR_INSTRUCTOR_SEARCH */.A.TUTOR_INSTRUCTOR_SEARCH,{params:{course_id:e}}).then(e=>e.data)};var eB=(e,t)=>{return(0,B/* .useQuery */.I)({queryKey:["InstructorList",e],queryFn:()=>eR(e).then(e=>{return e.map(e=>({id:e.id,name:e.display_name,email:e.user_email,avatar_url:e.avatar_url}))}),enabled:t})};// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
var ez=r(51581);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
var eU=r(9067);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMilliseconds.js
/**
 * The {@link addMilliseconds} function options.
 *//**
 * @name addMilliseconds
 * @category Millisecond Helpers
 * @summary Add the specified number of milliseconds to the given date.
 *
 * @description
 * Add the specified number of milliseconds to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param amount - The amount of milliseconds to be added.
 * @param options - The options object
 *
 * @returns The new date with the milliseconds added
 *
 * @example
 * // Add 750 milliseconds to 10 July 2014 12:45:30.000:
 * const result = addMilliseconds(new Date(2014, 6, 10, 12, 45, 30, 0), 750)
 * //=> Thu Jul 10 2014 12:45:30.750
 */function ej(e,t,r){return(0,ez/* .constructFrom */.w)(r?.in||e,+(0,eU/* .toDate */.a)(e)+t)}// Fallback for modularized imports:
/* export default */const eq=/* unused pure expression or super */null&&ej;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js
var eV=r(42881);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addHours.js
/**
 * The {@link addHours} function options.
 *//**
 * @name addHours
 * @category Hour Helpers
 * @summary Add the specified number of hours to the given date.
 *
 * @description
 * Add the specified number of hours to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param amount - The amount of hours to be added
 * @param options - An object with options
 *
 * @returns The new date with the hours added
 *
 * @example
 * // Add 2 hours to 10 July 2014 23:00:00:
 * const result = addHours(new Date(2014, 6, 10, 23, 0), 2)
 * //=> Fri Jul 11 2014 01:00:00
 */function eG(e,t,r){return ej(e,t*eV/* .millisecondsInHour */.s0,r)}// Fallback for modularized imports:
/* export default */const eQ=/* unused pure expression or super */null&&eG;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js
var e$=r(65814);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isBefore.js
var eZ=r(25365);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseISO.js
var eX=r(85606);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
var eJ=r(46779);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMinute.js
/**
 * The {@link startOfMinute} function options.
 *//**
 * @name startOfMinute
 * @category Minute Helpers
 * @summary Return the start of a minute for the given date.
 *
 * @description
 * Return the start of a minute for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The start of a minute
 *
 * @example
 * // The start of a minute for 1 December 2014 22:15:45.400:
 * const result = startOfMinute(new Date(2014, 11, 1, 22, 15, 45, 400))
 * //=> Mon Dec 01 2014 22:15:00
 */function e0(e,t){const r=(0,eU/* .toDate */.a)(e,t?.in);r.setSeconds(0,0);return r}// Fallback for modularized imports:
/* export default */const e1=/* unused pure expression or super */null&&e0;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMinute.js
/**
 * @name isSameMinute
 * @category Minute Helpers
 * @summary Are the given dates in the same minute (and hour and day)?
 *
 * @description
 * Are the given dates in the same minute (and hour and day)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 *
 * @returns The dates are in the same minute (and hour and day)
 *
 * @example
 * // Are 4 September 2014 06:30:00 and 4 September 2014 06:30:15 in the same minute?
 * const result = isSameMinute(
 *   new Date(2014, 8, 4, 6, 30),
 *   new Date(2014, 8, 4, 6, 30, 15)
 * )
 * //=> true
 *
 * @example
 * // Are 4 September 2014 06:30:00 and 5 September 2014 06:30:00 in the same minute?
 * const result = isSameMinute(
 *   new Date(2014, 8, 4, 6, 30),
 *   new Date(2014, 8, 5, 6, 30)
 * )
 * //=> false
 */function e2(e,t){return+e0(e)===+e0(t)}// Fallback for modularized imports:
/* export default */const e4=/* unused pure expression or super */null&&e2;// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/ImageInput.tsx
var e6=r(12427);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/ProBadge.tsx
var e5=r(84492);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormCheckbox.tsx
var e3=r(95377);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormDateInput.tsx
var e8=r(26036);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormSwitch.tsx
var e7=r(9694);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormTimeInput.tsx
var e9=r(87797);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/utils/utils.ts
var te=r(60297);// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/ScheduleOptions.tsx
var tt=!!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var tr=(0,te/* .getCourseId */.p)();var tn=()=>{var e,t,r,n,l,c,p,f;var b=(0,u/* .useFormContext */.xW)();var _=(0,u/* .useWatch */.FH)({name:"post_date"});var x=(e=(0,u/* .useWatch */.FH)({name:"schedule_date"}))!==null&&e!==void 0?e:"";var A=(t=(0,u/* .useWatch */.FH)({name:"schedule_time"}))!==null&&t!==void 0?t:(0,H/* .format */.GP)(eG(new Date,1),S/* .DateFormats.hoursMinutes */.UA.hoursMinutes);var Y=(r=(0,u/* .useWatch */.FH)({name:"isScheduleEnabled"}))!==null&&r!==void 0?r:false;var k=(n=(0,u/* .useWatch */.FH)({name:"showScheduleForm"}))!==null&&n!==void 0?n:false;var I=(l=(0,u/* .useWatch */.FH)({name:"enable_coming_soon"}))!==null&&l!==void 0?l:false;var D=(c=(0,u/* .useWatch */.FH)({name:"course_enrollment_period"}))!==null&&c!==void 0?c:false;var E=(p=(0,u/* .useWatch */.FH)({name:"enrollment_starts_date"}))!==null&&p!==void 0?p:"";var F=(f=(0,u/* .useWatch */.FH)({name:"enrollment_starts_time"}))!==null&&f!==void 0?f:"";var O=(0,u/* .useWatch */.FH)({name:"coming_soon_thumbnail"});var N=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",tr]});var K=(0,i._)((0,d.useState)(x&&A&&(0,e$/* .isValid */.f)(new Date("".concat(x," ").concat(A)))?(0,H/* .format */.GP)(new Date("".concat(x," ").concat(A)),S/* .DateFormats.yearMonthDayHourMinuteSecond24H */.UA.yearMonthDayHourMinuteSecond24H):""),2),P=K[0],W=K[1];var L=new Date("".concat(E," ").concat(F));var R=()=>{b.setValue("schedule_date","",{shouldDirty:true});b.setValue("schedule_time","",{shouldDirty:true});b.setValue("showScheduleForm",true,{shouldDirty:true})};var B=()=>{var e=(0,eZ/* .isBefore */.Y)(new Date(_),new Date);b.setValue("schedule_date",e&&P?(0,H/* .format */.GP)((0,eX/* .parseISO */.H)(P),S/* .DateFormats.yearMonthDay */.UA.yearMonthDay):"",{shouldDirty:true});b.setValue("schedule_time",e&&P?(0,H/* .format */.GP)((0,eX/* .parseISO */.H)(P),S/* .DateFormats.hoursMinutes */.UA.hoursMinutes):"",{shouldDirty:true})};var z=()=>{if(!x||!A){return}b.setValue("showScheduleForm",false,{shouldDirty:true});W((0,H/* .format */.GP)(new Date("".concat(x," ").concat(A)),S/* .DateFormats.yearMonthDayHourMinuteSecond24H */.UA.yearMonthDayHourMinuteSecond24H))};(0,d.useEffect)(()=>{if(Y&&k){b.setFocus("schedule_date")}// eslint-disable-next-line react-hooks/exhaustive-deps
},[k,Y]);return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.scheduleOptions,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"isScheduleEnabled",control:b.control,rules:{deps:["enrollment_starts_date","enrollment_starts_time"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e7/* ["default"] */.A,(0,o._)((0,a._)({},e),{loading:!!N,label:(0,h.__)("Schedule","tutor"),onChange:e=>{if(!e&&x&&A){b.setValue("showScheduleForm",false,{shouldDirty:true})}}}))}),Y&&k&&/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.formWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:y/* .styleUtils.dateAndTimeWrapper */.x.dateAndTimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"schedule_date",control:b.control,rules:{required:(0,h.__)("Schedule date is required.","tutor"),validate:{invalidDateRule:T/* .invalidDateRule */.Kh,futureDate:e=>{if((0,eZ/* .isBefore */.Y)(new Date("".concat(e," +T00:00:00")),(0,eJ/* .startOfDay */.o)(new Date))){return(0,h.__)("Schedule date should be in the future.","tutor")}return true},isBeforeEnrollmentStartDate:e=>{if(D&&(0,eZ/* .isBefore */.Y)(L,new Date("".concat(e," ").concat(A)))){return(0,h.__)("Schedule date should be before enrollment start date.","tutor")}return true}},deps:["enrollment_starts_date","enrollment_starts_time","schedule_time"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e8/* ["default"] */.A,(0,o._)((0,a._)({},e),{isClearable:false,placeholder:(0,h.__)("Select date","tutor"),disabledBefore:(0,H/* .format */.GP)(new Date,S/* .DateFormats.yearMonthDay */.UA.yearMonthDay),onChange:()=>{b.setFocus("schedule_time")},dateFormat:S/* .DateFormats.monthDayYear */.UA.monthDayYear}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"schedule_time",control:b.control,rules:{required:(0,h.__)("Schedule time is required.","tutor"),validate:{invalidTimeRule:T/* .invalidTimeRule */.XA,futureDate:e=>{if((0,eZ/* .isBefore */.Y)(new Date("".concat(x," ").concat(e)),new Date)){return(0,h.__)("Schedule time should be in the future.","tutor")}return true},isBeforeEnrollmentStartDate:e=>{if(D&&(0,eZ/* .isBefore */.Y)(L,new Date("".concat(x," ").concat(e)))){return(0,h.__)("Schedule time should be before enrollment start date.","tutor")}return true}},deps:["schedule_date","enrollment_starts_date","enrollment_starts_time"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e9/* ["default"] */.A,(0,o._)((0,a._)({},e),{interval:60,isClearable:false,placeholder:"hh:mm A"}))})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enable_coming_soon",control:b.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[(0,h.__)("Show coming soon in course list & details page","tutor"),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!tt,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{"data-pro-badge":true,children:/*#__PURE__*/(0,s/* .jsx */.Y)(e5/* ["default"] */.A,{content:(0,h.__)("Pro","tutor"),size:"small"})})})]}),disabled:!tt,labelCss:to.checkboxStartAlign}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:tt,children:/*#__PURE__*/(0,s/* .jsxs */.FD)(M/* ["default"] */.A,{when:I,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"coming_soon_thumbnail",control:b.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eu/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Coming Soon Thumbnail","tutor"),buttonText:(0,h.__)("Upload Thumbnail","tutor"),infoText:/* translators: %s is the maximum allowed upload file size (e.g., "2MB") */(0,h.sprintf)((0,h.__)("JPEG, PNG, GIF, and WebP formats, up to %s","tutor"),(0,w/* .formatBytes */.z3)(Number((C/* .tutorConfig */.P===null||C/* .tutorConfig */.P===void 0?void 0:C/* .tutorConfig.max_upload_size */.P.max_upload_size)||0)))}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enable_curriculum_preview",control:b.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Preview Course Curriculum","tutor")}))})]})}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.scheduleButtonsWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"tertiary",size:"small",onClick:B,disabled:!x&&!A||(0,e$/* .isValid */.f)(new Date("".concat(x," ").concat(A)))&&e2(new Date("".concat(x," ").concat(A)),new Date(P)),children:(0,h.__)("Cancel","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"secondary",size:"small",onClick:b.handleSubmit(z),disabled:!x||!A,children:(0,h.__)("Ok","tutor")})]})]}),Y&&!k&&/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.scheduleInfoWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.scheduledFor,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:to.scheduleLabel,children:!I?(0,h.__)("Scheduled for","tutor"):(0,h.__)("Scheduled with coming soon","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:to.scheduleInfoButtons,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",css:y/* .styleUtils.actionButton */.x.actionButton,onClick:R,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"delete",width:24,height:24})}),/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",css:y/* .styleUtils.actionButton */.x.actionButton,onClick:()=>{b.setValue("showScheduleForm",true,{shouldDirty:true})},children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"edit",width:24,height:24})})]})]}),/*#__PURE__*/(0,s/* .jsxs */.FD)(M/* ["default"] */.A,{when:x&&A&&(0,e$/* .isValid */.f)(new Date("".concat(x," ").concat(A))),children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:to.scheduleInfo,children:/* translators: %1$s is the date and %2$s is the time */(0,h.sprintf)((0,h.__)("%1$s at %2$s","tutor"),(0,H/* .format */.GP)((0,eX/* .parseISO */.H)(x),S/* .DateFormats.monthDayYear */.UA.monthDayYear),A)}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:O===null||O===void 0?void 0:O.url,children:/*#__PURE__*/(0,s/* .jsx */.Y)(e6/* ["default"] */.A,{value:O,uploadHandler:w/* .noop */.lQ,clearHandler:w/* .noop */.lQ,disabled:true})})]})]})]})};/* export default */const ta=(0,K/* .withVisibilityControl */.M)(tn);var to={scheduleOptions:/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["12"] */.YK["12"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius["8"] */.Vq["8"],";gap:",b/* .spacing["8"] */.YK["8"],";background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";"),formWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["8"] */.YK["8"],";margin-top:",b/* .spacing["16"] */.YK["16"],";"),scheduleButtonsWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;gap:",b/* .spacing["12"] */.YK["12"],";margin-top:",b/* .spacing["8"] */.YK["8"],";button{width:100%;span{justify-content:center;}}"),scheduleInfoWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["8"] */.YK["8"],";margin-top:",b/* .spacing["12"] */.YK["12"],";"),scheduledFor:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;"),scheduleLabel:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";"),scheduleInfoButtons:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;gap:",b/* .spacing["8"] */.YK["8"],";"),scheduleInfo:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";background-color:",b/* .colorTokens.background.status.processing */.I6.background.status.processing,";padding:",b/* .spacing["8"] */.YK["8"],";border-radius:",b/* .borderRadius["4"] */.Vq["4"],";text-align:center;"),checkboxStartAlign:/*#__PURE__*/(0,p/* .css */.AH)("span:first-of-type{gap:",b/* .spacing["4"] */.YK["4"],";align-self:flex-start;margin-top:",b/* .spacing["4"] */.YK["4"],";}[data-pro-badge]{display:inline-flex;vertical-align:middle;padding-left:",b/* .spacing["4"] */.YK["4"],";}")};// EXTERNAL MODULE: ./node_modules/.pnpm/react-router@6.30.6_react@18.3.1/node_modules/react-router/dist/index.js
var ti=r(36612);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormInputWithContent.tsx
var tl=r(6977);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormRadioGroup.tsx
var ts=r(33552);// EXTERNAL MODULE: external "ReactDOM"
var td=r(75206);// EXTERNAL MODULE: ./node_modules/.pnpm/@dnd-kit+core@6.3.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@dnd-kit/core/dist/core.esm.js
var tc=r(7697);// EXTERNAL MODULE: ./node_modules/.pnpm/@dnd-kit+modifiers@9.0.0_@dnd-kit+core@6.3.1_react-dom@18.3.1_react@18.3.1__react@18.3.1__react@18.3.1/node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js
var tu=r(97313);// EXTERNAL MODULE: ./node_modules/.pnpm/@dnd-kit+sortable@10.0.0_@dnd-kit+core@6.3.1_react-dom@18.3.1_react@18.3.1__react@18.3.1__react@18.3.1/node_modules/@dnd-kit/sortable/dist/sortable.esm.js
var tp=r(905);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/modals/ModalWrapper.tsx
var tf=r(37547);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormInputWithPresets.tsx
var tv=r(15402);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/subscription/OfferSalePrice.tsx
var th=C/* .tutorConfig.tutor_currency */.P.tutor_currency;function tg(){var e=(0,u/* .useFormContext */.xW)();var t=e.watch("offer_sale_price");var r=e.watch("regular_price");var n=!!e.watch("schedule_sale_price");return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tm.wrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"offer_sale_price",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e7/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Offer sale price","tutor")}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tm.inputWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"sale_price",rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(e&&r&&Number(e)>=Number(r)){return(0,h.__)("Sale price should be less than regular price","tutor")}if(e&&r&&Number(e)<=0){return(0,h.__)("Sale price should be greater than 0","tutor")}return undefined}}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(tl/* ["default"] */.A,(0,o._)((0,a._)({},e),{type:"number",label:(0,h.__)("Sale Price","tutor"),content:(th===null||th===void 0?void 0:th.symbol)||"$",selectOnFocus:true,contentCss:y/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"schedule_sale_price",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Schedule the sale price","tutor")}))}),/*#__PURE__*/(0,s/* .jsxs */.FD)(M/* ["default"] */.A,{when:n,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tm.datetimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("label",{children:(0,h.__)("Sale starts from","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:y/* .styleUtils.dateAndTimeWrapper */.x.dateAndTimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"sale_price_from_date",control:e.control,rules:{required:(0,h.__)("Schedule date is required","tutor")},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e8/* ["default"] */.A,(0,o._)((0,a._)({},e),{isClearable:false,placeholder:"yyyy-mm-dd",disabledBefore:new Date().toISOString()}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"sale_price_from_time",control:e.control,rules:{required:(0,h.__)("Schedule time is required","tutor")},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e9/* ["default"] */.A,(0,o._)((0,a._)({},e),{interval:60,isClearable:false,placeholder:"hh:mm A"}))})]})]}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tm.datetimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("label",{children:(0,h.__)("Sale ends to","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:y/* .styleUtils.dateAndTimeWrapper */.x.dateAndTimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"sale_price_to_date",control:e.control,rules:{required:(0,h.__)("Schedule date is required","tutor"),validate:{checkEndDate:t=>{var r=e.watch("sale_price_from_date");var n=t;if(r&&n){return new Date(r)>new Date(n)?(0,h.__)("Sales End date should be greater than start date","tutor"):undefined}return undefined}},deps:["sale_price_from_date"]},render:t=>/*#__PURE__*/(0,s/* .jsx */.Y)(e8/* ["default"] */.A,(0,o._)((0,a._)({},t),{isClearable:false,placeholder:"yyyy-mm-dd",disabledBefore:e.watch("sale_price_from_date")||undefined}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"sale_price_to_time",control:e.control,rules:{required:(0,h.__)("Schedule time is required","tutor"),validate:{checkEndTime:t=>{var r=e.watch("sale_price_from_date");var n=e.watch("sale_price_from_time");var a=e.watch("sale_price_to_date");var o=t;if(r&&a&&n&&o){return new Date("".concat(r," ").concat(n))>new Date("".concat(a," ").concat(o))?(0,h.__)("Sales End time should be greater than start time","tutor"):undefined}return undefined}},deps:["sale_price_from_date","sale_price_from_time","sale_price_to_date"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e9/* ["default"] */.A,(0,o._)((0,a._)({},e),{interval:60,isClearable:false,placeholder:"hh:mm A"}))})]})]})]})]})})]})}var tm={wrapper:/*#__PURE__*/(0,p/* .css */.AH)("background-color:",b/* .colorTokens.background.white */.I6.background.white,";padding:",b/* .spacing["12"] */.YK["12"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius["8"] */.Vq["8"],";display:flex;flex-direction:column;gap:",b/* .spacing["20"] */.YK["20"],";"),inputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["12"] */.YK["12"],";padding:",b/* .spacing["4"] */.YK["4"],";margin:-",b/* .spacing["4"] */.YK["4"],";"),datetimeWrapper:/*#__PURE__*/(0,p/* .css */.AH)("label{",_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.title */.I6.text.title,";}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/subscription.ts
var tb=[3,6,9,12];var t_={untilCancelled:(0,h.__)("Until cancelled","tutor"),noRenewal:(0,h.__)("No Renewal","tutor")};var ty={id:"0",payment_type:"recurring",plan_type:"course",assign_id:"0",plan_name:"",plan_order:"0",recurring_value:"1",recurring_interval:"month",is_featured:false,is_enabled:true,regular_price:"0",sale_price:"0",sale_price_from_date:"",sale_price_from_time:"",sale_price_to_date:"",sale_price_to_time:"",recurring_limit:(0,h.__)("Until cancelled","tutor"),do_not_provide_certificate:false,enrollment_fee:"0",trial_value:"1",trial_interval:"day",charge_enrollment_fee:false,enable_free_trial:false,offer_sale_price:false,schedule_sale_price:false};var tw=e=>{var t,r,n,a,o,i,l,s,d,c,u;var p=()=>{if(e.recurring_limit==="0"){return t_.untilCancelled}if(e.recurring_limit==="-1"){return t_.noRenewal}return e.recurring_limit||""};return{id:e.id,payment_type:(t=e.payment_type)!==null&&t!==void 0?t:"recurring",plan_type:(r=e.plan_type)!==null&&r!==void 0?r:"course",assign_id:e.assign_id,plan_name:(n=e.plan_name)!==null&&n!==void 0?n:"",plan_order:(a=e.plan_order)!==null&&a!==void 0?a:"0",recurring_value:(o=e.recurring_value)!==null&&o!==void 0?o:"0",recurring_interval:(i=e.recurring_interval)!==null&&i!==void 0?i:"month",is_featured:!!Number(e.is_featured),is_enabled:!!Number(e.is_enabled),regular_price:(l=e.regular_price)!==null&&l!==void 0?l:"0",recurring_limit:p(),enrollment_fee:(s=e.enrollment_fee)!==null&&s!==void 0?s:"0",trial_value:(d=e.trial_value)!==null&&d!==void 0?d:"0",trial_interval:(c=e.trial_interval)!==null&&c!==void 0?c:"day",sale_price:(u=e.sale_price)!==null&&u!==void 0?u:"0",charge_enrollment_fee:!!Number(e.enrollment_fee),enable_free_trial:!!Number(e.trial_value),offer_sale_price:!!Number(e.sale_price),schedule_sale_price:!!e.sale_price_from,do_not_provide_certificate:!Number(e.provide_certificate),sale_price_from_date:e.sale_price_from?(0,H/* .format */.GP)((0,w/* .convertGMTtoLocalDate */.g1)(e.sale_price_from),S/* .DateFormats.yearMonthDay */.UA.yearMonthDay):"",sale_price_from_time:e.sale_price_from?(0,H/* .format */.GP)((0,w/* .convertGMTtoLocalDate */.g1)(e.sale_price_from),S/* .DateFormats.hoursMinutes */.UA.hoursMinutes):"",sale_price_to_date:e.sale_price_to?(0,H/* .format */.GP)((0,w/* .convertGMTtoLocalDate */.g1)(e.sale_price_to),S/* .DateFormats.yearMonthDay */.UA.yearMonthDay):"",sale_price_to_time:e.sale_price_to?(0,H/* .format */.GP)((0,w/* .convertGMTtoLocalDate */.g1)(e.sale_price_to),S/* .DateFormats.hoursMinutes */.UA.hoursMinutes):""}};var tx=e=>{var t=()=>{if(e.recurring_limit===t_.untilCancelled){return"0"}if(e.recurring_limit===t_.noRenewal){return"-1"}return e.recurring_limit};return(0,o._)((0,a._)((0,o._)((0,a._)((0,o._)((0,a._)((0,o._)((0,a._)({},e.id&&String(e.id)!=="0"&&{id:e.id}),{payment_type:e.payment_type,plan_type:e.plan_type,assign_id:e.assign_id,plan_name:e.plan_name}),e.id&&String(e.id)==="0"&&{plan_order:e.plan_order},e.payment_type==="recurring"&&{recurring_value:e.recurring_value,recurring_interval:e.recurring_interval}),{regular_price:e.regular_price,recurring_limit:t(),is_featured:e.is_featured?"1":"0",is_enabled:e.is_enabled?"1":"0"}),e.charge_enrollment_fee&&{enrollment_fee:e.enrollment_fee},e.enable_free_trial&&{trial_value:e.trial_value,trial_interval:e.trial_interval}),{sale_price:e.offer_sale_price?e.sale_price:"0"}),e.schedule_sale_price&&{sale_price_from:(0,w/* .convertToGMT */.dn)(new Date("".concat(e.sale_price_from_date," ").concat(e.sale_price_from_time))),sale_price_to:(0,w/* .convertToGMT */.dn)(new Date("".concat(e.sale_price_to_date," ").concat(e.sale_price_to_time)))}),{provide_certificate:e.do_not_provide_certificate?"0":"1"})};var tA=e=>{return j/* .wpAjaxInstance.post */.b.post(q/* ["default"].GET_SUBSCRIPTIONS_LIST */.A.GET_SUBSCRIPTIONS_LIST,{object_id:e})};var tY=e=>{return(0,B/* .useQuery */.I)({queryKey:["SubscriptionsList",e],queryFn:()=>tA(e).then(e=>e.data)})};var tk=(e,t)=>{return j/* .wpAjaxInstance.post */.b.post(q/* ["default"].SAVE_SUBSCRIPTION */.A.SAVE_SUBSCRIPTION,(0,a._)({object_id:e},t.id&&{id:t.id},t))};var tI=e=>{var t=(0,f/* .useQueryClient */.jE)();var r=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:t=>tk(e,t),onSuccess:n=>{if(n.status_code===200||n.status_code===201){r({message:n.message,type:"success"});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:e=>{r({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(e)})}})};var tD=(e,t)=>{return j/* .wpAjaxInstance.post */.b.post(q/* ["default"].DELETE_SUBSCRIPTION */.A.DELETE_SUBSCRIPTION,{object_id:e,id:t})};var tC=e=>{var t=(0,f/* .useQueryClient */.jE)();var r=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:t=>tD(e,t),onSuccess:(n,a)=>{if(n.status_code===200){r({message:n.message,type:"success"});t.setQueryData(["SubscriptionsList",e],e=>{return e.filter(e=>e.id!==String(a))})}},onError:e=>{r({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(e)})}})};var tS=(e,t)=>{return j/* .wpAjaxInstance.post */.b.post(q/* ["default"].DUPLICATE_SUBSCRIPTION */.A.DUPLICATE_SUBSCRIPTION,{object_id:e,id:t})};var tM=e=>{var t=(0,f/* .useQueryClient */.jE)();var r=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:t=>tS(e,t),onSuccess:n=>{if(n.data){r({message:n.message,type:"success"});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:e=>{r({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(e)})}})};var tE=(e,t)=>{return j/* .wpAjaxInstance.post */.b.post(q/* ["default"].SORT_SUBSCRIPTION */.A.SORT_SUBSCRIPTION,{object_id:e,plan_ids:t})};var tT=e=>{var t=(0,f/* .useQueryClient */.jE)();var r=(0,U/* .useToast */.d)().showToast;return(0,z/* .useMutation */.n)({mutationFn:t=>tE(e,t),onSuccess:(r,n)=>{if(r.status_code===200){t.setQueryData(["SubscriptionsList",e],e=>{var t=n.map(e=>String(e));return e.sort((e,r)=>t.indexOf(e.id)-t.indexOf(r.id))});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:n=>{r({type:"danger",message:(0,w/* .convertToErrorMessage */.EL)(n)});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}})};var tH=()=>{return wpAjaxInstance.get(endpoints.GET_MEMBERSHIP_PLANS).then(e=>e.data)};var tF=()=>{return useQuery({queryKey:["MembershipPlans"],queryFn:tH})};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/subscription/SubscriptionItem.tsx
var tO=250;// this is hack to fix layout shifting while animating.
var tN=C/* .tutorConfig.tutor_currency */.P.tutor_currency;function tK(){var e=(0,u/* .useFormContext */.xW)();(0,d.useEffect)(()=>{var t=setTimeout(()=>{e.setFocus("plan_name")},tO);return()=>{clearTimeout(t)};// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);var t=e.watch("charge_enrollment_fee");// @TODO: Will be added after confirmation
// const enableTrial = form.watch(`subscriptions.${index}.enable_free_trial` as `subscriptions.0.enable_free_trial`);
var r=Object.values(t_);var n=[...tb.map(e=>({/* translators: %s: number of times. */label:(0,h.sprintf)((0,h.__)("%s times","tutor"),e.toString()),value:String(e)})),...r.map(e=>({label:e,value:e}))];return/*#__PURE__*/(0,s/* .jsx */.Y)("form",{css:tP.subscription,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:y/* .styleUtils.display.flex */.x.display.flex("column"),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tP.subscriptionContent,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"plan_name",rules:(0,T/* .requiredRule */.WN)(),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{placeholder:(0,h.__)("Enter plan name","tutor"),label:(0,h.__)("Plan Name","tutor")}))}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:tP.inputGroup,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"regular_price",rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(Number(e)<=0){return(0,h.__)("Price must be greater than 0","tutor")}}}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(tl/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Price","tutor"),content:(tN===null||tN===void 0?void 0:tN.symbol)||"$",placeholder:(0,h.__)("Plan price","tutor"),selectOnFocus:true,contentCss:y/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle,type:"number"}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"recurring_value",rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(Number(e)<1){return(0,h.__)("This value must be equal to or greater than 1","tutor")}}}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Billing Interval","tutor"),placeholder:(0,h.__)("12","tutor"),selectOnFocus:true,type:"number"}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"recurring_interval",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{children:" "}),options:[{label:(0,h.__)("Day(s)","tutor"),value:"day"},{label:(0,h.__)("Week(s)","tutor"),value:"week"},{label:(0,h.__)("Month(s)","tutor"),value:"month"},{label:(0,h.__)("Year(s)","tutor"),value:"year"}],removeOptionsMinWidth:true}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"recurring_limit",rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(r.includes(e)){return true}if(Number(e)<=0){return(0,h.__)("Renew plan must be greater than 0","tutor")}return true}}),render:e=>{var t;return/*#__PURE__*/(0,s/* .jsx */.Y)(tv/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Billing Cycles","tutor"),placeholder:(0,h.__)("Select or type times to renewing the plan","tutor"),content:!r.includes((t=e.field.value)!==null&&t!==void 0?t:"")&&(0,h.__)("Times","tutor"),contentPosition:"right",type:"number",presetOptions:n,selectOnFocus:true}))}})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"charge_enrollment_fee",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Charge enrollment fee","tutor")}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t,children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"enrollment_fee",rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(Number(e)<=0){return(0,h.__)("Enrollment fee must be greater than 0","tutor")}return true}}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(tl/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Enrollment fee","tutor"),content:(tN===null||tN===void 0?void 0:tN.symbol)||"$",placeholder:(0,h.__)("Enter enrollment fee","tutor"),selectOnFocus:true,contentCss:y/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle,type:"number"}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"do_not_provide_certificate",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Do not provide certificate","tutor")}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{control:e.control,name:"is_featured",render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Mark as featured","tutor")}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(tg,{})]})})})}var tP={trialWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:",b/* .spacing["8"] */.YK["8"],";"),subscription:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius.card */.Vq.card,";overflow:hidden;transition:border-color 0.3s ease;"),subscriptionContent:/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["16"] */.YK["16"],";display:flex;flex-direction:column;gap:",b/* .spacing["12"] */.YK["12"],";"),inputGroup:/*#__PURE__*/(0,p/* .css */.AH)("display:grid;grid-template-columns:1fr 0.7fr 1fr 1fr;align-items:start;gap:",b/* .spacing["8"] */.YK["8"],";",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{grid-template-columns:1fr;}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/modals/SubscriptionModal.tsx
function tW(e){var t=e.courseId,r=e.isBundle,i=r===void 0?false:r,l=e.icon,d=e.closeModal,c=e.subscription;var p=(0,W/* .useFormWithGlobalError */.p)({defaultValues:c||ty,mode:"onChange"});var f=tI(t);var v=p.formState.isDirty;var b=c.isSaved;var _=e=>(0,n._)(function*(){var r=tx((0,o._)((0,a._)({},e),{id:e.isSaved?e.id:"0",assign_id:String(t),plan_type:i?"bundle":"course"}));var n=yield f.mutateAsync(r);if(n.status_code===200||n.status_code===201){d({action:"CONFIRM"})}})();return/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .FormProvider */.Op,(0,o._)((0,a._)({},p),{children:/*#__PURE__*/(0,s/* .jsx */.Y)(tf/* ["default"] */.A,{onClose:()=>d({action:"CLOSE"}),icon:v?/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"warning",width:24,height:24}):l,title:v?S/* .CURRENT_VIEWPORT.isAboveMobile */.vN.isAboveMobile?(0,h.__)("Unsaved Changes","tutor"):"":(0,h.__)("Subscription Plan","tutor"),subtitle:c.isSaved?(0,h.__)("Update plan","tutor"):(0,h.__)("Create plan","tutor"),maxWidth:1218,actions:v&&/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"text",size:"small",onClick:()=>b?p.reset():d({action:"CLOSE"}),children:b?(0,h.__)("Discard Changes","tutor"):(0,h.__)("Cancel","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{"data-testid":"save-subscription",loading:f.isPending,variant:"primary",size:"small",onClick:p.handleSubmit(_),children:b?(0,h.__)("Update","tutor"):(0,h.__)("Save","tutor")})]}),children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:tL.wrapper,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:tL.container,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:tL.content,children:/*#__PURE__*/(0,s/* .jsx */.Y)(tK,{},c.id)})})})})}))}var tL={wrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;height:100%;"),container:/*#__PURE__*/(0,p/* .css */.AH)("max-width:640px;width:100%;padding-block:",b/* .spacing["40"] */.YK["40"],";margin-inline:auto;display:flex;flex-direction:column;gap:",b/* .spacing["32"] */.YK["32"],";",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding-block:",b/* .spacing["24"] */.YK["24"],";padding-inline:",b/* .spacing["8"] */.YK["8"],";}"),content:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["16"] */.YK["16"],";")};// EXTERNAL MODULE: ./node_modules/.pnpm/@dnd-kit+utilities@3.2.2_react@18.3.1/node_modules/@dnd-kit/utilities/dist/utilities.esm.js
var tR=r(37893);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Switch.tsx
var tB=r(80546);// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/TutorBadge.tsx
var tz={default:{background:b/* .colorTokens.background.status.drip */.I6.background.status.drip,foreground:b/* .colorTokens.text.status.primary */.I6.text.status.primary,border:b/* .colorTokens.stroke.neutral */.I6.stroke.neutral},secondary:{background:b/* .colorTokens.background.status.cancelled */.I6.background.status.cancelled,foreground:b/* .colorTokens.text.status.cancelled */.I6.text.status.cancelled,border:b/* .colorTokens.stroke.status.cancelled */.I6.stroke.status.cancelled},critical:{background:b/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail,foreground:b/* .colorTokens.text.status.failed */.I6.text.status.failed,border:b/* .colorTokens.stroke.status.fail */.I6.stroke.status.fail},warning:{background:b/* .colorTokens.background.status.warning */.I6.background.status.warning,foreground:b/* .colorTokens.text.status.pending */.I6.text.status.pending,border:b/* .colorTokens.stroke.status.warning */.I6.stroke.status.warning},success:{background:b/* .colorTokens.background.status.success */.I6.background.status.success,foreground:b/* .colorTokens.text.status.completed */.I6.text.status.completed,border:b/* .colorTokens.stroke.status.success */.I6.stroke.status.success},outline:{background:b/* .colorTokens.background.white */.I6.background.white,foreground:b/* .colorTokens.text.status.cancelled */.I6.text.status.cancelled,border:b/* .colorTokens.stroke.status.cancelled */.I6.stroke.status.cancelled}};var tU=/*#__PURE__*/(c()).forwardRef((e,t)=>{var r=e.className,n=e.children,a=e.variant,o=a===void 0?"default":a;return/*#__PURE__*/(0,s/* .jsx */.Y)("div",{ref:t,className:r,css:tj.badge(o),children:n})});tU.displayName="TutorBadge";var tj={badge:e=>/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.small */.I.small("medium"),";display:inline-flex;align-items:center;border-radius:",b/* .borderRadius["30"] */.Vq["30"],";padding:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["8"] */.YK["8"],";max-height:24px;",y/* .styleUtils.textEllipsis */.x.textEllipsis,";border:1px solid ",tz[e].border,";background-color:",tz[e].background,";color:",tz[e].foreground,";")};// EXTERNAL MODULE: ./assets/src/js/v3/shared/molecules/ThreeDots.tsx
var tq=r(98005);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/dndkit.ts
var tV=r(66317);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/subscription/PreviewItem.tsx
function tG(){var e=(0,l._)(["\n        overflow: hidden;\n        text-overflow: ellipsis;\n        max-width: 100%;\n        min-width: 0;\n      "]);tG=function t(){return e};return e}function tQ(){var e=(0,l._)(["\n          overflow: unset;\n          text-overflow: unset;\n          animation: marquee-slide ","s ease-out forwards;\n          will-change: transform;\n\n          @keyframes marquee-slide {\n            0% {\n              transform: translateX(0);\n            }\n            100% {\n              transform: translateX(-","px);\n            }\n          }\n        "]);tQ=function t(){return e};return e}function t$(){var e=(0,l._)(["\n      border-radius: ",";\n      box-shadow: ",";\n\n      [data-grabber] {\n        cursor: grabbing;\n      }\n    "]);t$=function t(){return e};return e}function tZ(){var e=(0,l._)(["\n      overflow: hidden;\n      text-overflow: ellipsis;\n      max-width: 100%;\n      min-width: 0;\n    "]);tZ=function t(){return e};return e}var tX=60;var tJ=(e,t)=>{switch(e){case"hour":return t>1?(0,h.__)("Hours","tutor"):(0,h.__)("Hour","tutor");case"day":return t>1?(0,h.__)("Days","tutor"):(0,h.__)("Day","tutor");case"week":return t>1?(0,h.__)("Weeks","tutor"):(0,h.__)("Week","tutor");case"month":return t>1?(0,h.__)("Months","tutor"):(0,h.__)("Month","tutor");case"year":return t>1?(0,h.__)("Years","tutor"):(0,h.__)("Year","tutor");case"until_cancellation":return(0,h.__)("Until Cancellation","tutor")}};var t0=e=>{var t=e.subscription,r=e.courseId,l=e.isBundle,c=e.isOverlay;var u;var p;var f=(0,i._)((0,d.useState)(false),2),v=f[0],g=f[1];var _=(0,i._)((0,d.useState)(0),2),y=_[0],w=_[1];var x=(0,i._)((0,d.useState)(0),2),A=x[0],Y=x[1];var k=(0,eP/* .useModal */.h)(),I=k.showModal,D=k.updateModal,C=k.closeModal;var S=tI(r);var E=tC(r);var T=tM(r);var H=(0,d.useRef)(null);var F=(0,d.useRef)(null);var O=(0,tp/* .useSortable */.gl)({id:t.id||"",animateLayoutChanges:tV/* .animateLayoutChanges */.J}),K=O.attributes,P=O.listeners,W=O.setNodeRef,L=O.transform,R=O.transition,B=O.isDragging;var z={transform:tR/* .CSS.Transform.toString */.Ks.Transform.toString(L),transition:R,opacity:B?.3:undefined,background:B?b/* .colorTokens.stroke.hover */.I6.stroke.hover:undefined};var U=(0,d.useMemo)(()=>{var e="".concat(t.recurring_limit.toString().padStart(2,"0")," ").concat((0,h.__)("Billing Cycles","tutor"));if(t.recurring_limit===t_.untilCancelled){e=(0,h.__)("Until Cancellation","tutor")}if(t.recurring_limit===t_.noRenewal){e=(0,h.__)("No Renewal","tutor")}return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:"•"}),/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:e})]})},[t.recurring_limit]);var j=(0,d.useMemo)(()=>/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t.payment_type==="recurring",fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:(0,h.__)("Lifetime","tutor")}),children:/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t.recurring_limit!==t_.noRenewal,fallback:"".concat(t.recurring_value.toString().padStart(2,"0")," ").concat(tJ(t.recurring_interval,Number(t.recurring_value))),children:(0,h.sprintf)((0,h.__)("Renew every %1$s %2$s","tutor"),t.recurring_value.toString().padStart(2,"0"),tJ(t.recurring_interval,Number(t.recurring_value)))})})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t.payment_type!=="onetime",children:U})]}),[t.payment_type,t.recurring_limit,t.recurring_interval,t.recurring_value,U]);var q=(0,d.useCallback)(e=>{var r=tx(t);S.mutate((0,o._)((0,a._)({},r),{is_enabled:e?"1":"0"}))},[t,S]);var V=(0,d.useCallback)(()=>{var e=(0,o._)((0,a._)({},t),{isSaved:true});I({component:tW,props:{icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"dollarRecurring",width:24,height:24}),subscription:e,courseId:r,isBundle:l}});g(false)},[t,I,r,l]);var G=(0,d.useCallback)(()=>(0,n._)(function*(){D("subscription-delete-modal",{isLoading:true});var e=yield E.mutateAsync(Number(t.id));if(e.status_code===200){C()}})(),[D,E,t.id,C]);var Q=(0,d.useCallback)(()=>(0,n._)(function*(){var e=yield T.mutateAsync(Number(t.id));if(e.data){g(false)}})(),[T,t.id]);var $=(0,d.useCallback)(e=>{if(e.key==="Enter"||e.key===" "){V()}},[V]);var Z=(0,d.useCallback)(()=>{g(false);I({id:"subscription-delete-modal",component:eK/* ["default"] */.A,props:{title:(0,h.sprintf)((0,h.__)('Delete "%s"',"tutor"),t.plan_name),description:(0,h.__)("Are you sure you want to delete this plan? This cannot be undone.","tutor"),onConfirm:G,confirmButtonVariant:"danger"}})},[I,t.plan_name,G]);(0,d.useEffect)(()=>{var e=H.current;var t=F.current;if(!e||!t){return}var r=t.scrollWidth>e.clientWidth;if(r){var n=t.scrollWidth-e.clientWidth;Y(n);w(n/tX)}},[t.plan_name,t.payment_type,t.recurring_value,t.recurring_interval,t.recurring_limit]);return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{"data-testid":"subscription-preview-item",css:t1.wrapper({isActionButtonVisible:v||S.isPending,isOverlay:c,marqueeDuration:y,marqueeDistance:A}),style:z,ref:W,"aria-label":(0,h.__)("Subscription plan item","tutor"),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,(0,o._)((0,a._)({},P,K),{"data-grabber":true,name:"threeDotsVerticalDouble",width:20,height:20})),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:t1.item,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:t1.header,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("p",{css:t1.title,onClick:V,onKeyDown:$,tabIndex:0,"aria-label":(0,h.__)("Edit subscription plan","tutor"),children:[/*#__PURE__*/(0,s/* .jsx */.Y)("span",{"data-plan-name":true,title:t.plan_name,children:t.plan_name}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:t.is_featured,children:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{style:t1.featuredIcon,name:"starFill",height:16,width:16})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!t.is_enabled,children:/*#__PURE__*/(0,s/* .jsx */.Y)(tU,{css:t1.badge,variant:"secondary",title:(0,h.__)("Inactive","tutor"),children:(0,h.__)("Inactive","tutor")})})]}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:t1.actionButtons,"data-action-buttons":true,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(tB/* ["default"] */.A,{checked:t.is_enabled,onChange:q,loading:S.isPending,size:"small"}),/*#__PURE__*/(0,s/* .jsxs */.FD)(tq/* ["default"] */.A,{isOpen:v,closePopover:()=>g(false),onClick:()=>g(!v),dotsOrientation:"vertical",size:"small",arrow:true,"data-three-dot":true,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(tq/* ["default"].Option */.A.Option,{icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"edit",width:16,height:16}),text:(0,h.__)("Edit","tutor"),"data-testid":"edit-subscription",onClick:V}),/*#__PURE__*/(0,s/* .jsx */.Y)(tq/* ["default"].Option */.A.Option,{icon:T.isPending?/*#__PURE__*/(0,s/* .jsx */.Y)(N/* ["default"] */.Ay,{size:16}):/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"duplicate",width:16,height:16}),text:(0,h.__)("Duplicate","tutor"),onClick:Q}),/*#__PURE__*/(0,s/* .jsx */.Y)(tq/* ["default"].Option */.A.Option,{icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"delete",width:16,height:16}),text:(0,h.__)("Delete","tutor"),isTrash:true,onClick:Z})]})]})]}),/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:t1.information,ref:H,"aria-label":(0,h.__)("Subscription plan details","tutor"),title:(u=(p=H.current)===null||p===void 0?void 0:p.textContent)!==null&&u!==void 0?u:undefined,children:/*#__PURE__*/(0,s/* .jsx */.Y)("span",{css:t1.marqueeSlide,ref:F,"data-marquee-content":true,children:/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:j})})})]})]})};var t1={wrapper:e=>{var t=e.isActionButtonVisible,r=t===void 0?false:t,n=e.isOverlay,a=n===void 0?false:n,o=e.marqueeDuration,i=o===void 0?0:o,l=e.marqueeDistance,s=l===void 0?0:l;return/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),";gap:",b/* .spacing["4"] */.YK["4"],";background-color:",b/* .colorTokens.background.white */.I6.background.white,";padding:",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["12"] */.YK["12"]," ",b/* .spacing["8"] */.YK["8"]," ",b/* .spacing["4"] */.YK["4"],";min-width:0;[data-grabber]{align-self:flex-start;margin-top:",b/* .spacing["2"] */.YK["2"],";color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";flex-shrink:0;cursor:grab;&:focus-visible{border-radius:",b/* .borderRadius["4"] */.Vq["4"],";outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";}}[data-three-dot]{height:20px;width:20px;svg{height:24px;width:24px;flex-shrink:0;}}[data-action-buttons]{opacity:",r?1:0,";background-color:inherit;}[data-marquee-content]{",s>0&&(0,p/* .css */.AH)(tG()),"}&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";[data-action-buttons]{opacity:1;}[data-marquee-content]{",s>0&&(0,p/* .css */.AH)(tQ(),i,s),"}}&:not(:last-of-type){border-bottom:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";}&:focus-within{[data-action-buttons]{opacity:1;}}",a&&(0,p/* .css */.AH)(t$(),b/* .borderRadius.card */.Vq.card,b/* .shadow.drag */.r7.drag))},item:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;min-height:48px;",y/* .styleUtils.display.flex */.x.display.flex("column"),";justify-content:center;gap:",b/* .spacing["4"] */.YK["4"],";min-width:0;"),header:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),";justify-content:space-between;gap:",b/* .spacing["8"] */.YK["8"],";min-width:0;"),title:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption("medium"),";color:",b/* .colorTokens.text.primary */.I6.text.primary,";display:flex;align-items:center;cursor:pointer;[data-plan-name]{",y/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),";}&:focus-visible{border-radius:",b/* .borderRadius["4"] */.Vq["4"],";outline:2px solid ",b/* .colorTokens.stroke.brand */.I6.stroke.brand,";}"),information:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;max-width:100%;min-width:0;",_/* .typography.small */.I.small(),";color:",b/* .colorTokens.text.hints */.I6.text.hints,";display:flex;align-items:center;flex-grow:1;overflow:hidden;position:relative;white-space:nowrap;"),marqueeContent:e=>{var t=e.shouldEllipsis,r=t===void 0?false:t;return/*#__PURE__*/(0,p/* .css */.AH)("display:inline-block;white-space:nowrap;vertical-align:middle;min-width:100%;span{margin-right:",b/* .spacing["4"] */.YK["4"],";white-space:nowrap;&:last-child{margin-right:0;}}",r&&(0,p/* .css */.AH)(tZ()))},marqueeSlide:/*#__PURE__*/(0,p/* .css */.AH)("display:inline-block;white-space:nowrap;vertical-align:middle;min-width:100%;span{margin-right:",b/* .spacing["4"] */.YK["4"],";white-space:nowrap;&:last-child{margin-right:0;}}"),featuredIcon:/*#__PURE__*/(0,p/* .css */.AH)("flex-shrink:0;color:",b/* .colorTokens.icon.brand */.I6.icon.brand,";"),actionButtons:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),";height:100%;align-items:center;gap:",b/* .spacing["8"] */.YK["8"],";"),badge:/*#__PURE__*/(0,p/* .css */.AH)("flex-shrink:0;margin-left:",b/* .spacing["8"] */.YK["8"],";font-size:",b/* .fontSize["11"] */.J["11"],";padding:0 ",b/* .spacing["6"] */.YK["6"],";")};// EXTERNAL MODULE: ./assets/src/js/v3/shared/controls/For.tsx
var t2=r(3013);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/subscription/SubscriptionPreview.tsx
function t4(){var e=(0,l._)(["\n      border: none;\n    "]);t4=function t(){return e};return e}var t6=e=>{var t=e.courseId,r=e.isBundle,l=r===void 0?false:r;var c=tY(t);var p=tT(t);var f=(0,eP/* .useModal */.h)().showModal;var v=(0,i._)((0,d.useState)(null),2),b=v[0],_=v[1];var y=(0,tc/* .useSensors */.FR)((0,tc/* .useSensor */.MS)(tc/* .PointerSensor */.AN,{activationConstraint:{distance:10}}),(0,tc/* .useSensor */.MS)(tc/* .KeyboardSensor */.uN,{coordinateGetter:tp/* .sortableKeyboardCoordinates */.JR}));var x=(0,W/* .useFormWithGlobalError */.p)({defaultValues:{subscriptions:[]},mode:"onChange"});var A=(0,u/* .useFieldArray */.jz)({control:x.control,name:"subscriptions",keyName:"_id"}),Y=A.move,k=A.fields;var I=c.data;(0,d.useEffect)(()=>{if(!I){return}if(k.length===0){return x.reset({subscriptions:I.map(e=>(0,o._)((0,a._)({},tw(e)),{isSaved:true}))})}var e=I.map(e=>{var t=k.find(t=>t.id===e.id);if(t){return(0,a._)({},t,(0,o._)((0,a._)({},tw(e)),{isSaved:true}))}return(0,o._)((0,a._)({},tw(e)),{isSaved:true})});x.reset({subscriptions:e});// eslint-disable-next-line react-hooks/exhaustive-deps
},[I,c.isLoading]);if(c.isLoading){return/*#__PURE__*/(0,s/* .jsx */.Y)(N/* .LoadingSection */.YE,{})}if(!c.data){return null}return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:t3.outer,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:k.length>0,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:t3.header,children:(0,h.__)("Subscriptions","tutor")})}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:t3.inner({hasSubscriptions:k.length>0}),children:[/*#__PURE__*/(0,s/* .jsxs */.FD)(tc/* .DndContext */.Mp,{sensors:y,collisionDetection:tc/* .closestCenter */.fp,measuring:tV/* .droppableMeasuringStrategy */.s,modifiers:[tu/* .restrictToWindowEdges */.Q_],onDragStart:e=>{_(e.active.id)},onDragEnd:e=>(0,n._)(function*(){var t=e.active,r=e.over;if(!r){_(null);return}if(t.id!==r.id){var n=k.findIndex(e=>e.id===t.id);var a=k.findIndex(e=>e.id===r.id);var o=(0,w/* .moveTo */.tw)(k,n,a);Y(n,a);p.mutateAsync(o.map(e=>Number(e.id)))}_(null)})(),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(tp/* .SortableContext */.gB,{items:k,strategy:tp/* .verticalListSortingStrategy */._G,children:/*#__PURE__*/(0,s/* .jsx */.Y)(t2/* ["default"] */.A,{each:k,children:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(t0,{subscription:e,courseId:t,isBundle:l},e.id)})}),/*#__PURE__*/(0,td.createPortal)(/*#__PURE__*/(0,s/* .jsx */.Y)(tc/* .DragOverlay */.Hd,{children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:b,children:e=>{var r=k.find(t=>t.id===e);if(!r){return null}return/*#__PURE__*/(0,s/* .jsx */.Y)(t0,{subscription:r,courseId:t,isBundle:l,isOverlay:true},e)}})}),document.body)]}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:t3.emptyState({hasSubscriptions:k.length>0}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{"data-testid":"add-subscription",variant:"secondary",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"dollarRecurring",width:24,height:24}),onClick:()=>{f({component:tW,props:{title:(0,h.__)("Manage Subscription Plans","tutor"),icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"dollarRecurring",width:24,height:24}),subscription:(0,o._)((0,a._)({},ty),{plan_order:String(k.length+1),isSaved:false}),courseId:t,isBundle:l}})},children:(0,h.__)("Add Subscription","tutor")})})]})]})};/* export default */const t5=t6;var t3={outer:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;display:flex;flex-direction:column;gap:",b/* .spacing["8"] */.YK["8"],";"),inner:e=>{var t=e.hasSubscriptions;return/*#__PURE__*/(0,p/* .css */.AH)("background:",b/* .colorTokens.background.white */.I6.background.white,";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius.card */.Vq.card,";width:100%;overflow:hidden;",!t&&(0,p/* .css */.AH)(t4()))},header:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;",_/* .typography.body */.I.body(),";color:",b/* .colorTokens.text.title */.I6.text.title,";"),emptyState:e=>{var t=e.hasSubscriptions;return/*#__PURE__*/(0,p/* .css */.AH)("padding:",t?"".concat(b/* .spacing["8"] */.YK["8"]," ").concat(b/* .spacing["12"] */.YK["12"]):0,";width:100%;& > button{width:100%;}")}};// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/types.ts
var t8=r(49842);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/config/route-configs.ts + 1 modules
var t7=r(17755);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/services/course.ts
var t9=r(23334);// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/CoursePricing.tsx
var re=(0,te/* .getCourseId */.p)();var rt=()=>{var e,t,r,n;var i=(0,u/* .useFormContext */.xW)();var l=(0,f/* .useQueryClient */.jE)();var c=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",re]});var p=(0,ti/* .useNavigate */.Zp)();var g=(0,ti/* .useLocation */.zy)().state;var m=(0,u/* .useWatch */.FH)({control:i.control,name:"course_price_type"});var b=(0,u/* .useWatch */.FH)({control:i.control,name:"course_product_id"});var _=(0,u/* .useWatch */.FH)({control:i.control,name:"course_selling_option"});var x=(0,u/* .useWatch */.FH)({control:i.control,name:"is_public_course"});var A=l.getQueryData(["CourseDetails",re]);var Y=C/* .tutorConfig.tutor_currency */.P.tutor_currency;var k=!!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var I=!!((e=C/* .tutorConfig.settings */.P.settings)===null||e===void 0?void 0:e.enable_tax);var D=!!((t=C/* .tutorConfig.settings */.P.settings)===null||t===void 0?void 0:t.enable_individual_tax_control);var E=!!((r=C/* .tutorConfig.settings */.P.settings)===null||r===void 0?void 0:r.is_tax_included_in_price);var H=(n=C/* .tutorConfig.settings */.P.settings)===null||n===void 0?void 0:n.monetize_by;// prettier-ignore
var F=(0,h.__)("You have unchecked the Tax Collection option. Please review your pricing, as your tax settings currently indicate that prices are inclusive of tax.","tutor");var O=["wc","tutor","edd"].includes(H||"")?[{label:(0,h.__)("Free","tutor"),value:"free"},{label:(0,h.__)("Paid","tutor"),value:"paid"}]:[{label:(0,h.__)("Free","tutor"),value:"free"}];var N=[{label:(0,h.__)("One-time purchase only","tutor"),value:"one_time"},{label:(0,h.__)("Subscription only","tutor"),value:"subscription"},{label:(0,h.__)("Subscription & one-time purchase","tutor"),value:"both"},{label:(0,h.__)("Membership only","tutor"),value:"membership"},{label:(0,h.__)("All","tutor"),value:"all"}];var K=(0,t9/* .useGetWcProductsQuery */.Wn)(H,re?String(re):"");var P=(0,t9/* .useWcProductDetailsQuery */.b8)(b,String(re),m,k?H:undefined);var W=e=>{var t;if(!e||!e.length){return[]}var r=(A||{}).course_pricing;var n=(r===null||r===void 0?void 0:r.product_id)&&r.product_id!=="0"&&r.product_name?{label:r.product_name||"",value:String(r.product_id)}:null;var a=(t=e.map(e=>{var t=e.post_title,r=e.ID;return{label:t,value:String(r)}}))!==null&&t!==void 0?t:[];var o=[n,...a].filter(t8/* .isDefined */.O9);var i=Array.from(new Map(o.map(e=>[e.value,e])).values());return i};(0,d.useEffect)(()=>{if(K.isSuccess&&K.data){var e=(A||{}).course_pricing;if(H==="wc"&&(e===null||e===void 0?void 0:e.product_id)&&e.product_id!=="0"&&!W(K.data).find(t=>{var r=t.value;return String(r)===String(e.product_id)})){i.setValue("course_product_id","",{shouldValidate:true})}}// eslint-disable-next-line react-hooks/exhaustive-deps
},[K.data]);(0,d.useEffect)(()=>{if(!C/* .tutorConfig.edd_products */.P.edd_products||!C/* .tutorConfig.edd_products.length */.P.edd_products.length){return}var e=(A||{}).course_pricing;if(H==="edd"&&(e===null||e===void 0?void 0:e.product_id)&&e.product_id!=="0"&&!C/* .tutorConfig.edd_products.find */.P.edd_products.find(t=>{var r=t.ID;return String(r)===String(e.product_id)})){i.setValue("course_product_id","",{shouldValidate:true})}// eslint-disable-next-line react-hooks/exhaustive-deps
},[C/* .tutorConfig.edd_products */.P.edd_products]);(0,d.useEffect)(()=>{if(H!=="wc"){return}if(P.isSuccess&&P.data){if(g===null||g===void 0?void 0:g.isError){p(t7/* .CourseBuilderRouteConfigs.CourseBasics.buildLink */.P.CourseBasics.buildLink(),{state:{isError:false}});return}i.setValue("course_price",P.data.regular_price||"0",{shouldValidate:true});i.setValue("course_sale_price",P.data.sale_price||"0",{shouldValidate:true});return}var e=i.formState.dirtyFields.course_price;var t=i.formState.dirtyFields.course_sale_price;if(!e){i.setValue("course_price","0")}if(!t){i.setValue("course_sale_price","0")}// eslint-disable-next-line react-hooks/exhaustive-deps
},[P.data]);return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_price_type",control:i.control,rules:{validate:e=>{if(e==="paid"&&x){return(0,h.__)("Public courses cannot be paid.","tutor")}return true},deps:["is_public_course"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ts/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Pricing Model","tutor"),options:O,wrapperCss:rn.priceRadioGroup,onSelect:e=>{if(e.value==="paid"&&x){i.setError("course_price_type",{type:"validate",message:(0,h.__)("Public courses cannot be paid.","tutor")});i.setValue("course_price_type","free")}}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:(0,w/* .isAddonEnabled */.GR)(S/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION)&&H==="tutor"&&m==="paid",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_selling_option",control:i.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Purchase Options","tutor"),options:N}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:m==="paid"&&H==="wc",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_product_id",control:i.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Select product","tutor"),placeholder:(0,h.__)("Select a product","tutor"),options:[{label:(0,h.__)("Select a product","tutor"),value:"-1"},...W(K.data)],helpText:k?(0,h.__)("You can select an existing WooCommerce product, alternatively, a new WooCommerce product will be created for you.","tutor"):(0,h.__)("You can select an existing WooCommerce product.","tutor"),isSearchable:true,loading:K.isLoading&&!e.field.value,isClearable:true}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:m==="paid"&&H==="edd",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_product_id",control:i.control,rules:(0,a._)({},(0,T/* .requiredRule */.WN)()),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Select product","tutor"),placeholder:(0,h.__)("Select a product","tutor"),options:C/* .tutorConfig.edd_products */.P.edd_products?C/* .tutorConfig.edd_products.map */.P.edd_products.map(e=>({label:e.post_title,value:String(e.ID)})):[],helpText:(0,h.__)("Sell your product, process by EDD","tutor"),isSearchable:true,loading:!!c&&!e.field.value}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:m==="paid"&&!["subscription","membership"].includes(_)&&(H==="tutor"||k&&H==="wc"&&b!=="-1"),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rn.coursePriceWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_price",control:i.control,rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:e=>{if(Number(e)<=0){return(0,h.__)("Price must be greater than 0","tutor")}return true}}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(tl/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Regular Price","tutor"),content:(Y===null||Y===void 0?void 0:Y.symbol)||"$",placeholder:(0,h.__)("0","tutor"),type:"number",loading:!!c&&!e.field.value,selectOnFocus:true,contentCss:y/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_sale_price",control:i.control,rules:{validate:e=>{if(!e){return true}var t=i.getValues("course_price");if(Number(e)>=Number(t)){return(0,h.__)("Sale price must be less than regular price","tutor")}return true}},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(tl/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Sale Price","tutor"),content:(Y===null||Y===void 0?void 0:Y.symbol)||"$",placeholder:(0,h.__)("0","tutor"),type:"number",loading:!!c&&!e.field.value,selectOnFocus:true,contentCss:y/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle}))})]})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:(0,w/* .isAddonEnabled */.GR)(S/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION)&&H==="tutor"&&m==="paid",children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!["one_time","membership"].includes(_),children:/*#__PURE__*/(0,s/* .jsx */.Y)(t5,{courseId:re})})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:m==="paid"&&H==="tutor"&&I&&D&&_!=="membership",children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rn.taxWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("label",{children:(0,h.__)("Tax Collection","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rn.checkboxWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:["one_time","both","all"].includes(_),children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"tax_on_single",control:i.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Charge tax on one-time purchase ","tutor"),helpText:E&&!e.field.value?F:""}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:(0,w/* .isAddonEnabled */.GR)(S/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION)&&["subscription","both","all"].includes(_),children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"tax_on_subscription",control:i.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Charge tax on subscription","tutor"),helpText:E&&!e.field.value?F:""}))})})]})]})})]})};/* export default */const rr=(0,K/* .withVisibilityControl */.M)(rt);var rn={priceRadioGroup:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;gap:",b/* .spacing["36"] */.YK["36"],";"),coursePriceWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:flex-start;gap:",b/* .spacing["16"] */.YK["16"],";"),taxWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),"    gap:",b/* .spacing["4"] */.YK["4"],";label{",_/* .typography.body */.I.body(),"      color:",b/* .colorTokens.text.title */.I6.text.title,";}"),checkboxWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),"    gap:",b/* .spacing["4"] */.YK["4"],";"),taxAlert:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),"    gap:",b/* .spacing["8"] */.YK["8"],";margin-top:",b/* .spacing["8"] */.YK["8"],";padding:",b/* .spacing["12"] */.YK["12"],";background-color:",b/* .colorTokens.color.warning["40"] */.I6.color.warning["40"],";border:1px solid ",b/* .colorTokens.color.warning["50"] */.I6.color.warning["50"],";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";"),alertTitle:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex(),"    gap:",b/* .spacing["4"] */.YK["4"],";align-items:center;",_/* .typography.caption */.I.caption("medium"),";color:",b/* .colorTokens.color.warning["100"] */.I6.color.warning["100"],";svg{color:",b/* .colorTokens.design.warning */.I6.design.warning,";flex-shrink:0;}"),alertDescription:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),"    color:",b/* .colorTokens.color.warning["100"] */.I6.color.warning["100"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/CourseBasicSidebar.tsx
var ra=(0,te/* .getCourseId */.p)();var ro=()=>{var e,t,r,l;var c=(0,u/* .useFormContext */.xW)();var p=(0,f/* .useQueryClient */.jE)();var g=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",ra]});var b=(0,i._)((0,d.useState)(""),2),_=b[0],y=b[1];var x=(0,eP/* .useModal */.h)().showModal;var A=p.getQueryData(["CourseDetails",ra]);var Y=C/* .tutorConfig.current_user */.P.current_user;var k=(0,w/* .isAddonEnabled */.GR)(S/* .Addons.TUTOR_MULTI_INSTRUCTORS */.oW.TUTOR_MULTI_INSTRUCTORS);var D=!!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var E=((e=C/* .tutorConfig.settings */.P.settings)===null||e===void 0?void 0:e.chatgpt_enable)==="on";var T=((t=C/* .tutorConfig.settings */.P.settings)===null||t===void 0?void 0:t.instructor_can_change_course_author)!=="off";var F=((r=C/* .tutorConfig.settings */.P.settings)===null||r===void 0?void 0:r.instructor_can_manage_co_instructors)!=="off";var O=String(Y.data.id)===String((A===null||A===void 0?void 0:A.post_author.ID)||"");var N=Y.roles.includes(S/* .TutorRoles.ADMINISTRATOR */.gt.ADMINISTRATOR);var K=((A===null||A===void 0?void 0:A.course_instructors)||[]).find(e=>String(e.id)===String(Y.data.id));var P=(0,w/* .isAddonEnabled */.GR)(S/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION)&&((l=C/* .tutorConfig.settings */.P.settings)===null||l===void 0?void 0:l.membership_only_mode);var W=c.watch("post_author");var L=D&&k&&(N||K&&F);var R=N||O&&T;var B=(0,u/* .useWatch */.FH)({control:c.control,name:"visibility"});var z=[{label:(0,h.__)("Public","tutor"),value:"publish"},{label:(0,h.__)("Password Protected","tutor"),value:"password_protected"},{label:(0,h.__)("Private","tutor"),value:"private"}];var U=eL(_);var j=eB(String(ra),k);var q=((A===null||A===void 0?void 0:A.course_instructors)||[]).map(e=>({id:e.id,name:e.display_name,email:e.user_email,avatar_url:e.avatar_url}));var V=[...q,...j.data||[]].filter(e=>String(e.id)!==String(W===null||W===void 0?void 0:W.id));var G=()=>(0,n._)(function*(){var e=A===null||A===void 0?void 0:A.post_author;var t={id:Number(e===null||e===void 0?void 0:e.ID),name:e===null||e===void 0?void 0:e.display_name,email:e===null||e===void 0?void 0:e.user_email,avatar_url:e===null||e===void 0?void 0:e.tutor_profile_photo_url};var r=(yield x({component:eK/* ["default"] */.A,props:{title:(0,h.__)("Are you sure?","tutor"),description:(0,h.__)("Changing the course author will assign all the updates and course data to the selected author.","tutor"),confirmButtonText:(0,h.__)("Yes, change author","tutor")}})).action;if(r!=="CONFIRM"){c.setValue("post_author",t);return}t.isRemoveAble=String(e===null||e===void 0?void 0:e.ID)!==String(Y.data.id);var n=c.getValues("course_instructors");var a=!!n.find(t=>String(t.id)===String(e===null||e===void 0?void 0:e.ID));var o=a?n:[...n,t];c.setValue("course_instructors",o)})();return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rl.sidebar,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rl.statusAndDate,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"visibility",control:c.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Visibility","tutor"),placeholder:(0,h.__)("Select visibility status","tutor"),options:z,leftIcon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"eye",width:32,height:32}),loading:!!g&&!e.field.value,onChange:()=>{c.setValue("post_password","")}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:A===null||A===void 0?void 0:A.post_modified,children:e=>/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:rl.updatedOn,children:/* translators: %s is the last updated date */(0,h.sprintf)((0,h.__)("Last updated on %s","tutor"),(0,H/* .format */.GP)(new Date(e),S/* .DateFormats.dayMonthYear */.UA.dayMonthYear)||"")})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:B==="password_protected",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"post_password",control:c.control,rules:{required:(0,h.__)("Password is required","tutor")},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Password","tutor"),placeholder:(0,h.__)("Enter password","tutor"),type:"password",isPassword:true,loading:!!g&&!e.field.value}))})}),/*#__PURE__*/(0,s/* .jsx */.Y)(ta,{visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.SCHEDULING_OPTIONS */.qP.COURSE_BUILDER.BASICS.SCHEDULING_OPTIONS}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"thumbnail",control:c.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eu/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Featured Image","tutor"),buttonText:(0,h.__)("Upload Thumbnail","tutor"),infoText:(0,h.sprintf)((0,h.__)("JPEG, PNG, GIF, and WebP formats, up to %s","tutor"),(0,w/* .formatBytes */.z3)(Number((C/* .tutorConfig */.P===null||C/* .tutorConfig */.P===void 0?void 0:C/* .tutorConfig.max_upload_size */.P.max_upload_size)||0))),generateWithAi:!D||E,loading:!!g&&!e.field.value,visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.FEATURED_IMAGE */.qP.COURSE_BUILDER.BASICS.FEATURED_IMAGE}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"video",control:c.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eN/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Intro Video","tutor"),buttonText:(0,h.__)("Upload Video","tutor"),infoText:(0,h.sprintf)((0,h.__)("MP4, and WebM formats, up to %s","tutor"),(0,w/* .formatBytes */.z3)(Number((C/* .tutorConfig */.P===null||C/* .tutorConfig */.P===void 0?void 0:C/* .tutorConfig.max_upload_size */.P.max_upload_size)||0))),loading:!!g&&!e.field.value,visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.INTRO_VIDEO */.qP.COURSE_BUILDER.BASICS.INTRO_VIDEO}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!P,children:/*#__PURE__*/(0,s/* .jsx */.Y)(rr,{visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.PRICING_OPTIONS */.qP.COURSE_BUILDER.BASICS.PRICING_OPTIONS})}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_categories",control:c.control,defaultValue:[],render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(el,(0,o._)((0,a._)({},e),{label:(0,h.__)("Categories","tutor"),visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.CATEGORIES */.qP.COURSE_BUILDER.BASICS.CATEGORIES}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_tags",control:c.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eF,(0,o._)((0,a._)({},e),{label:(0,h.__)("Tags","tutor"),placeholder:(0,h.__)("Add tags","tutor"),visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.TAGS */.qP.COURSE_BUILDER.BASICS.TAGS}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"post_author",control:c.control,render:e=>{var t;var r;return/*#__PURE__*/(0,s/* .jsx */.Y)(ew,(0,o._)((0,a._)({},e),{label:(0,h.__)("Author","tutor"),options:(t=(r=U.data)===null||r===void 0?void 0:r.map(e=>({id:e.id,name:e.name||"",email:e.email||"",avatar_url:e.avatar_url||""})))!==null&&t!==void 0?t:[],placeholder:(0,h.__)("Search to add author","tutor"),isSearchable:true,disabled:!R,loading:U.isLoading,onChange:G,handleSearchOnChange:e=>{y(e)},visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.AUTHOR */.qP.COURSE_BUILDER.BASICS.AUTHOR}))}}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:L,children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_instructors",control:c.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ew,(0,o._)((0,a._)({},e),{label:(0,h.__)("Instructors","tutor"),options:V,placeholder:(0,h.__)("Search to add instructor","tutor"),isSearchable:true,isMultiSelect:true,loading:j.isLoading&&!e.field.value,emptyStateText:(0,h.__)("No instructors added.","tutor"),isInstructorMode:true,visibilityKey:S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.INSTRUCTORS */.qP.COURSE_BUILDER.BASICS.INSTRUCTORS,postAuthor:A===null||A===void 0?void 0:A.post_author}))})})]})};/* export default */const ri=ro;var rl={sidebar:/*#__PURE__*/(0,p/* .css */.AH)("border-left:1px solid ",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";min-height:calc(100vh - ",b/* .headerHeight */.$A,"px);padding-left:",b/* .spacing["32"] */.YK["32"],";padding-block:",b/* .spacing["24"] */.YK["24"],";display:flex;flex-direction:column;gap:",b/* .spacing["16"] */.YK["16"],";",b/* .Breakpoint.smallTablet */.EA.smallTablet,"{border-left:none;border-top:1px solid ",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";padding-block:",b/* .spacing["16"] */.YK["16"],";padding-left:0;}"),statusAndDate:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["4"] */.YK["4"],";"),updatedOn:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.hints */.I6.text.hints,";"),priceRadioGroup:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;gap:",b/* .spacing["36"] */.YK["36"],";"),coursePriceWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:flex-start;gap:",b/* .spacing["16"] */.YK["16"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormMultiSelectInput.tsx
function rs(){var e=(0,l._)(["\n      min-width: 200px;\n    "]);rs=function t(){return e};return e}var rd=e=>{var t=e.field,r=e.fieldState,n=e.label,l=e.placeholder,c=l===void 0?"":l,u=e.disabled,p=e.readOnly,f=e.loading,v=e.helpText,g=e.removeOptionsMinWidth,m=g===void 0?false:g,b=e.options;var _=t.value||[];var y=b.filter(e=>_.includes(e.value));var w=(0,i._)((0,d.useState)(""),2),A=w[0],Y=w[1];var k=(0,P/* .useDebounce */.d)(A);var I=b.filter(e=>e.label.toLowerCase().includes(k.toLowerCase()));var D=(0,i._)((0,d.useState)(false),2),C=D[0],S=D[1];var E=(0,d.useRef)(null);var T=(e,r)=>{if(e){t.onChange([..._,r])}else{t.onChange(_.filter(e=>e!==r))}};return/*#__PURE__*/(0,s/* .jsx */.Y)(x/* ["default"] */.A,{fieldState:r,field:t,label:n,disabled:u,readOnly:p,loading:f,helpText:v,children:e=>{var t=e.css,r=(0,ef._)(e,["css"]);return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:ru.mainWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ru.inputWrapper,ref:E,children:/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,o._)((0,a._)({},r),{css:[t,ru.input],onClick:()=>S(true),autoComplete:"off",readOnly:p,placeholder:c,value:A,onChange:e=>{Y(e.target.value)}}))}),_.length>0&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ru.selectedOptionsWrapper,children:y.map(e=>/*#__PURE__*/(0,s/* .jsx */.Y)(eI,{label:e.label,onClick:()=>T(false,e.value)},e.value))}),/*#__PURE__*/(0,s/* .jsx */.Y)(X/* ["default"] */.A,{triggerRef:E,isOpen:C,closePopover:()=>S(false),animationType:Z/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,s/* .jsx */.Y)("ul",{css:[ru.options(m)],children:/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:I.length>0,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:ru.notTag,children:(0,h.__)("No option available.","tutor")}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(t2/* ["default"] */.A,{each:I,children:e=>/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:ru.optionItem,children:/*#__PURE__*/(0,s/* .jsx */.Y)(O/* ["default"] */.A,{label:e.label,checked:!!_.find(t=>t===e.value),onChange:t=>T(t,e.value)})},e.value)})})})})]})}})};/* export default */const rc=rd;var ru={mainWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;"),notTag:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";min-height:80px;display:flex;justify-content:center;align-items:center;color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";"),inputWrapper:/*#__PURE__*/(0,p/* .css */.AH)("width:100%;display:flex;justify-content:space-between;align-items:center;position:relative;"),input:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.body */.I.body(),";width:100%;",y/* .styleUtils.textEllipsis */.x.textEllipsis,";:focus{outline:none;box-shadow:",b/* .shadow.focus */.r7.focus,";}"),selectedOptionsWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-wrap:wrap;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";margin-top:",b/* .spacing["8"] */.YK["8"],";"),options:e=>/*#__PURE__*/(0,p/* .css */.AH)("z-index:",b/* .zIndex.dropdown */.fE.dropdown,";background-color:",b/* .colorTokens.background.white */.I6.background.white,";list-style-type:none;box-shadow:",b/* .shadow.popover */.r7.popover,";padding:",b/* .spacing["4"] */.YK["4"]," 0;margin:0;max-height:400px;border-radius:",b/* .borderRadius["6"] */.Vq["6"],";",y/* .styleUtils.overflowYAuto */.x.overflowYAuto,";",!e&&(0,p/* .css */.AH)(rs())),optionItem:/*#__PURE__*/(0,p/* .css */.AH)("min-height:40px;height:100%;width:100%;display:flex;align-items:center;padding:",b/* .spacing["8"] */.YK["8"],";transition:background-color 0.3s ease-in-out;label{width:100%;}&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}"),addTag:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.resetButton */.x.resetButton,";",_/* .typography.body */.I.body(),"    line-height:",b/* .lineHeight["24"] */.K_["24"],";display:flex;align-items:center;gap:",b/* .spacing["4"] */.YK["4"],";width:100%;padding:",b/* .spacing["8"] */.YK["8"],";&:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}")};// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useVisibilityControl.tsx
var rp=r(78988);// EXTERNAL MODULE: ./assets/src/js/v3/shared/molecules/Tabs.tsx
var rf=r(88893);// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/ContentDripSettings.tsx
var rv=()=>{var e=(0,u/* .useFormContext */.xW)();var t=[{label:(0,h.__)("Schedule course content by date","tutor"),value:"unlock_by_date"},{label:(0,h.__)("Content available after X days from enrollment","tutor"),value:"specific_days"},{label:(0,h.__)("Course content available sequentially","tutor"),value:"unlock_sequentially"},{label:(0,h.__)("Course content unlocked after finishing prerequisites","tutor"),value:"after_finishing_prerequisites",labelCss:/*#__PURE__*/(0,p/* .css */.AH)("align-items:start;span{top:3px;}")},{label:(0,h.__)("None","tutor"),value:""}];if(!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url){return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rg.dripNoProWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"crown",width:72,height:72}),/*#__PURE__*/(0,s/* .jsx */.Y)("h6",{css:_/* .typography.body */.I.body("medium"),children:(0,h.__)("Content Drip is a pro feature","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:rg.dripNoProDescription,children:(0,h.__)("You can schedule your course content using  content drip options","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"crown",width:24,height:24}),onClick:()=>{window.open(C/* ["default"].TUTOR_PRICING_PAGE */.A.TUTOR_PRICING_PAGE,"_blank","noopener")},children:(0,h.__)("Get Tutor LMS Pro","tutor")})]})}if(!(0,w/* .isAddonEnabled */.GR)(S/* .Addons.CONTENT_DRIP */.oW.CONTENT_DRIP)){return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rg.dripNoProWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"contentDrip",width:72,height:72,style:rg.dripIcon}),/*#__PURE__*/(0,s/* .jsx */.Y)("h6",{css:_/* .typography.body */.I.body("medium"),children:(0,h.__)("Activate the “Content Drip” addon to use this feature.","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:rg.dripNoProDescription,children:(0,h.__)("Control when students can access lessons and quizzes using the Content Drip feature.","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"secondary",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"linkExternal",width:24,height:24}),onClick:()=>{window.open(C/* ["default"].TUTOR_ADDONS_PAGE */.A.TUTOR_ADDONS_PAGE,"_blank","noopener")},children:(0,h.__)("Enable Content Drip Addon","tutor")})]})}return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rg.dripWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("h6",{css:rg.dripTitle,children:(0,h.__)("Content Drip Type","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:rg.dripSubTitle,children:(0,h.__)("You can schedule your course content using one of the following Content Drip options","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"contentDripType",control:e.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ts/* ["default"] */.A,(0,o._)((0,a._)({},e),{options:t,wrapperCss:rg.radioWrapper}))})]})};/* export default */const rh=rv;var rg={dripWrapper:/*#__PURE__*/(0,p/* .css */.AH)("background-color:",b/* .colorTokens.background.white */.I6.background.white,";padding:",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["24"] */.YK["24"]," ",b/* .spacing["32"] */.YK["32"]," ",b/* .spacing["32"] */.YK["32"],";min-height:400px;",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding:",b/* .spacing["16"] */.YK["16"],";}"),dripTitle:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.body */.I.body("medium"),";margin-bottom:",b/* .spacing["4"] */.YK["4"],";"),dripSubTitle:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.small */.I.small(),";color:",b/* .colorTokens.text.hints */.I6.text.hints,";margin-bottom:",b/* .spacing["16"] */.YK["16"],";"),radioWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["8"] */.YK["8"],";"),dripNoProWrapper:/*#__PURE__*/(0,p/* .css */.AH)("min-height:400px;background:",b/* .colorTokens.background.white */.I6.background.white,";display:flex;flex-direction:column;align-items:center;justify-content:center;gap:",b/* .spacing["4"] */.YK["4"],";padding:",b/* .spacing["24"] */.YK["24"],";text-align:center;"),dripNoProDescription:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.subdued */.I6.text.subdued,";max-width:320px;margin:0 auto ",b/* .spacing["12"] */.YK["12"],";"),dripIcon:/*#__PURE__*/(0,p/* .css */.AH)("color:",b/* .colorTokens.icon.brand */.I6.icon.brand,";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/EnrollmentSettings.tsx
function rm(){var e=(0,l._)(["\n      padding-bottom: ",";\n    "]);rm=function t(){return e};return e}var rb=(0,te/* .getCourseId */.p)();var r_=()=>{var e,t;var r=!!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var n=(0,u/* .useFormContext */.xW)();var l=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",rb]});var c=(0,u/* .useWatch */.FH)({control:n.control,name:"course_enrollment_period"});var p=(0,u/* .useWatch */.FH)({control:n.control,name:"enrollment_starts_date"});var f=(0,u/* .useWatch */.FH)({control:n.control,name:"enrollment_starts_time"});var m=(0,u/* .useWatch */.FH)({control:n.control,name:"enrollment_ends_date"});var b=(0,u/* .useWatch */.FH)({control:n.control,name:"isScheduleEnabled"});var _=(0,u/* .useWatch */.FH)({control:n.control,name:"schedule_date"});var x=(0,u/* .useWatch */.FH)({control:n.control,name:"schedule_time"});var A=(0,i._)((0,d.useState)(false),2),Y=A[0],k=A[1];var D=(0,w/* .isAddonEnabled */.GR)(S/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION)&&((e=C/* .tutorConfig.settings */.P.settings)===null||e===void 0?void 0:e.membership_only_mode);var E=(0,w/* .isAddonEnabled */.GR)(S/* .Addons.ENROLLMENT */.oW.ENROLLMENT);var H=new Date("".concat(_," ").concat(x));return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rw.wrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"maximum_students",control:n.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Maximum Student","tutor"),helpText:(0,h.__)("Number of students that can enrol in this course. Set 0 for no limits.","tutor"),placeholder:"0",type:"number",isClearable:true,selectOnFocus:true,loading:!!l&&!e.field.value}))}),/*#__PURE__*/(0,s/* .jsxs */.FD)(M/* ["default"] */.A,{when:r&&E,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!D&&((t=C/* .tutorConfig.settings */.P.settings)===null||t===void 0?void 0:t.enrollment_expiry_enabled)==="on",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enrollment_expiry",control:n.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Enrollment Expiration","tutor"),helpText:(0,h.__)("Student's enrollment will be removed after this number of days. Set 0 for lifetime enrollment.","tutor"),placeholder:"0",type:"number",isClearable:true,selectOnFocus:true,loading:!!l&&!e.field.value}))})}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rw.enrollmentPeriod({isEnabled:c}),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_enrollment_period",control:n.control,rules:{deps:["schedule_date","schedule_time",...p?["enrollment_starts_date"]:[],...f?["enrollment_starts_time"]:[],"enrollment_ends_date","enrollment_ends_time"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e7/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Course Enrollment Period","tutor"),loading:!!l&&!e.field.value,onChange:e=>{if(!e){n.clearErrors(["enrollment_starts_date","enrollment_starts_time","enrollment_ends_date","enrollment_ends_time"])}}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:c,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rw.enrollmentDateWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rw.enrollmentDate,children:[/*#__PURE__*/(0,s/* .jsx */.Y)("label",{htmlFor:"enrollment_starts_at",children:(0,h.__)("Start Date","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{id:"enrollment_starts_at",css:y/* .styleUtils.dateAndTimeWrapper */.x.dateAndTimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enrollment_starts_date",control:n.control,rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:{invalidDate:T/* .invalidDateRule */.Kh,isAfterScheduleDate:e=>{if(b&&H&&(0,eZ/* .isBefore */.Y)((0,eJ/* .startOfDay */.o)(new Date(e)),(0,eJ/* .startOfDay */.o)(new Date(_)))){return(0,h.__)("Start date should be after the schedule date","tutor")}}},deps:["schedule_date","schedule_time","enrollment_starts_time","enrollment_ends_date","enrollment_ends_time"]}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e8/* ["default"] */.A,(0,o._)((0,a._)({},e),{loading:!!l&&!e.field.value,placeholder:(0,h.__)("Start Date","tutor"),dateFormat:S/* .DateFormats.monthDayYear */.UA.monthDayYear}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enrollment_starts_time",control:n.control,rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:{invalidTime:T/* .invalidTimeRule */.XA,isAfterScheduleTime:e=>{if(b&&H&&(0,eZ/* .isBefore */.Y)(new Date("".concat(p," ").concat(e)),H)){return(0,h.__)("Start time should be after the schedule time","tutor")}}},deps:["schedule_date","schedule_time","enrollment_starts_date","enrollment_ends_date"]}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e9/* ["default"] */.A,(0,o._)((0,a._)({},e),{loading:!!l&&!e.field.value,placeholder:(0,h.__)("hh:mm a","tutor")}))})]})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:Y||m,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"secondary",size:"small",onClick:()=>k(true),disabled:!!l||!p||!f,children:(0,h.__)("Add End Date","tutor")})}),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rw.enrollmentDate,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("label",{htmlFor:"enrollment_ends_at",children:[/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:(0,h.__)("End Date","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{variant:"text",size:"small",onClick:()=>{k(false);n.setValue("enrollment_ends_date","");n.setValue("enrollment_ends_time","")},css:rw.removeButton,children:(0,h.__)("Remove","tutor")})]}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{id:"enrollment_ends_at",css:y/* .styleUtils.dateAndTimeWrapper */.x.dateAndTimeWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enrollment_ends_date",control:n.control,rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:{invalidDate:T/* .invalidDateRule */.Kh,checkEndDate:e=>{if((0,eZ/* .isBefore */.Y)((0,eJ/* .startOfDay */.o)(new Date(e)),(0,eJ/* .startOfDay */.o)(new Date(p)))){return(0,h.__)("End date should be after the start date","tutor")}}},deps:["enrollment_starts_date","enrollment_starts_time","enrollment_ends_time"]}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e8/* ["default"] */.A,(0,o._)((0,a._)({},e),{loading:!!l&&!e.field.value,placeholder:(0,h.__)("End Date","tutor"),disabledBefore:p,dateFormat:S/* .DateFormats.monthDayYear */.UA.monthDayYear}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enrollment_ends_time",control:n.control,rules:(0,o._)((0,a._)({},(0,T/* .requiredRule */.WN)()),{validate:{invalidTime:T/* .invalidTimeRule */.XA,checkEndTime:e=>{if(p&&m&&f&&!(0,eZ/* .isBefore */.Y)(new Date("".concat(p," ").concat(f)),new Date("".concat(m," ").concat(e)))){return(0,h.__)("End time should be after the start time","tutor")}}},deps:["enrollment_starts_date","enrollment_starts_time","enrollment_ends_date"]}),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e9/* ["default"] */.A,(0,o._)((0,a._)({},e),{loading:!!l&&!e.field.value,placeholder:(0,h.__)("hh:mm a","tutor")}))})]})]})})]})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"pause_enrollment",control:n.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Pause Enrollment","tutor"),description:(0,h.__)("If you pause enrolment, students will no longer be able to enroll in the course.","tutor")}))})]})]})};/* export default */const ry=r_;var rw={wrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["16"] */.YK["16"],";background-color:",b/* .colorTokens.background.white */.I6.background.white,";padding:",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["24"] */.YK["24"]," ",b/* .spacing["32"] */.YK["32"]," ",b/* .spacing["32"] */.YK["32"],";min-height:400px;",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding:",b/* .spacing["16"] */.YK["16"],";}"),enrollmentPeriod:e=>{var t=e.isEnabled,r=t===void 0?false:t;return/*#__PURE__*/(0,p/* .css */.AH)("padding:",b/* .spacing["12"] */.YK["12"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius["8"] */.Vq["8"],";background-color:",b/* .colorTokens.bg.white */.I6.bg.white,";",r&&(0,p/* .css */.AH)(rm(),b/* .spacing["16"] */.YK["16"]))},enrollmentDateWrapper:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["8"] */.YK["8"],";margin-top:",b/* .spacing["16"] */.YK["16"],";"),enrollmentDate:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["4"] */.YK["4"],";label{",y/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;justify-content:space-between;",_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.title */.I6.text.title,";}"),removeButton:/*#__PURE__*/(0,p/* .css */.AH)("margin-left:auto;padding:0;")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/components/course-basic/CourseSettings.tsx
var rx=(0,te/* .getCourseId */.p)();var rA=()=>{var e,t;var r=(0,u/* .useFormContext */.xW)();var n=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",rx]});var l=(0,rp/* ["default"] */.A)(S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.OPTIONS.GENERAL */.qP.COURSE_BUILDER.BASICS.OPTIONS.GENERAL);var c=(0,rp/* ["default"] */.A)(S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.OPTIONS.CONTENT_DRIP */.qP.COURSE_BUILDER.BASICS.OPTIONS.CONTENT_DRIP);var f=(0,rp/* ["default"] */.A)(S/* .VisibilityControlKeys.COURSE_BUILDER.BASICS.OPTIONS.ENROLLMENT */.qP.COURSE_BUILDER.BASICS.OPTIONS.ENROLLMENT);var g=r.watch("contentDripType");var y=r.watch("enable_tutor_bp");var x=r.watch("course_price_type")==="paid";var A=[l&&{label:(0,h.__)("General","tutor"),value:"general",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"settings",width:24,height:24})},c&&{label:(0,h.__)("Content Drip","tutor"),value:"content_drip",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"contentDrip",width:24,height:24}),activeBadge:!!g},f&&{label:(0,h.__)("Enrollment","tutor"),value:"enrollment",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"update",width:24,height:24})},(0,w/* .isAddonEnabled */.GR)(S/* .Addons.BUDDYPRESS */.oW.BUDDYPRESS)&&{label:(0,h.__)("BuddyPress","tutor"),value:"buddyPress",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(m/* ["default"] */.A,{name:"buddyPress",width:24,height:24}),activeBadge:y}].filter(Boolean);var Y=(0,i._)((0,d.useState)(((e=A[0])===null||e===void 0?void 0:e.value)||"general"),2),k=Y[0],I=Y[1];if(!A.length){return null}var D=S/* .CURRENT_VIEWPORT.isAboveSmallMobile */.vN.isAboveSmallMobile?A:A.map(e=>(0,o._)((0,a._)({},e),{label:k===e.value?e.label:""}));var E=(C/* .tutorConfig.difficulty_levels */.P.difficulty_levels||[]).map(e=>({label:e.label,value:e.value}));return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,s/* .jsx */.Y)("label",{css:_/* .typography.caption */.I.caption(),children:(0,h.__)("Options","tutor")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{"data-testid":"course-settings",css:rk.courseSettings,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(rf/* ["default"] */.A,{tabList:D,activeTab:k,onChange:I,orientation:!S/* .CURRENT_VIEWPORT.isAboveSmallMobile */.vN.isAboveSmallMobile?"horizontal":"vertical",wrapperCss:/*#__PURE__*/(0,p/* .css */.AH)("button{min-width:auto;}")}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:/*#__PURE__*/(0,p/* .css */.AH)({borderLeft:"1px solid ".concat(b/* .colorTokens.stroke.divider */.I6.stroke.divider)}),children:[k==="general"&&/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rk.settingsOptions,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"course_level",control:r.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(ep/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Difficulty Level","tutor"),placeholder:(0,h.__)("Select Difficulty Level","tutor"),helpText:(0,h.__)("Course difficulty level","tutor"),options:E,isClearable:false,loading:!!n&&!e.field.value}))}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rk.courseAndQna,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"is_public_course",control:r.control,rules:{validate:e=>{if(e&&x){return(0,h.__)("Paid courses cannot be public.","tutor")}return true},deps:["course_price_type"]},render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e7/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Public Course","tutor"),helpText:(0,h.__)("Make This Course Public. No Enrollment Required.","tutor"),loading:!!n&&!e.field.value,onChange:e=>{if(x&&e){r.setValue("is_public_course",false);r.setError("is_public_course",{type:"validate",message:(0,h.__)("Paid courses cannot be public.","tutor")})}}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:((t=C/* .tutorConfig.settings */.P.settings)===null||t===void 0?void 0:t.enable_q_and_a_on_course)==="on",children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enable_qna",control:r.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e7/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Q&A","tutor"),helpText:(0,h.__)("Enable Q&A section for your course","tutor"),loading:!!n&&!e.field.value}))})})]})]}),k==="content_drip"&&/*#__PURE__*/(0,s/* .jsx */.Y)(rh,{}),k==="enrollment"&&/*#__PURE__*/(0,s/* .jsx */.Y)(ry,{}),k==="buddyPress"&&/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rk.settingsOptions,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"enable_tutor_bp",control:r.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(e3/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Enable BuddyPress group activity feeds","tutor")}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"bp_attached_group_ids",control:r.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(rc,(0,o._)((0,a._)({},e),{label:(0,h.__)("BuddyPress Groups","tutor"),helpText:(0,h.__)("Assign this course to BuddyPress Groups","tutor"),placeholder:(0,h.__)("Search BuddyPress Groups","tutor"),options:(C/* .tutorConfig.bp_groups */.P.bp_groups||[]).map(e=>({label:e.name,value:String(e.id)})),loading:!!n&&!e.field.value}))})]})]})]})]})};/* export default */const rY=rA;var rk={courseSettings:/*#__PURE__*/(0,p/* .css */.AH)("display:grid;grid-template-columns:200px 1fr;margin-top:",b/* .spacing["12"] */.YK["12"],";border:1px solid ",b/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",b/* .borderRadius["6"] */.Vq["6"],";background-color:",b/* .colorTokens.background["default"] */.I6.background["default"],";overflow:hidden;",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{grid-template-columns:1fr;}"),settingsOptions:/*#__PURE__*/(0,p/* .css */.AH)("min-height:400px;display:flex;flex-direction:column;gap:",b/* .spacing["12"] */.YK["12"],";padding:",b/* .spacing["16"] */.YK["16"]," ",b/* .spacing["32"] */.YK["32"]," ",b/* .spacing["48"] */.YK["48"]," ",b/* .spacing["32"] */.YK["32"],";background-color:",b/* .colorTokens.background.white */.I6.background.white,";",b/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding:",b/* .spacing["16"] */.YK["16"],";}"),courseAndQna:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["32"] */.YK["32"],";margin-top:",b/* .spacing["12"] */.YK["12"],";")};// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/components/CourseBuilderSlot.tsx + 3 modules
var rI=r(17898);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/components/layouts/Navigator.tsx
var rD=r(45934);// EXTERNAL MODULE: ./assets/src/js/v3/entries/course-builder/contexts/CourseBuilderSlotContext.tsx
var rC=r(79100);// CONCATENATED MODULE: ./assets/src/js/v3/entries/course-builder/pages/CourseBasic.tsx
function rS(){var e=(0,l._)(["\n      z-index: ",";\n    "]);rS=function t(){return e};return e}var rM=(0,te/* .getCourseId */.p)();var rE=false;var rT=()=>{var e;var t=(0,rC/* .useCourseBuilderSlot */._)().fields;var r=(0,u/* .useFormContext */.xW)();var l=(0,f/* .useQueryClient */.jE)();var c=(0,v/* .useIsFetching */.C)({queryKey:["CourseDetails",rM]});var p=(0,t9/* .useUpdateCourseMutation */.VD)();var g=(0,E/* .useUnlinkPageBuilderMutation */.gr)();var m=(0,i._)((0,d.useState)(false),2),b=m[0],_=m[1];var y=l.getQueryData(["CourseDetails",rM]);var x=!!C/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var A=((e=C/* .tutorConfig.settings */.P.settings)===null||e===void 0?void 0:e.chatgpt_enable)==="on";var Y=r.watch("post_status");var H=r.watch("editor_used");return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rF.wrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rF.mainForm({isWpEditorFullScreen:b}),children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rF.fieldsWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:rF.titleAndSlug,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"post_title",control:r.control,rules:(0,a._)({},(0,T/* .requiredRule */.WN)(),(0,T/* .maxLimitRule */.wA)(255)),render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(I/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Title","tutor"),placeholder:(0,h.__)("ex. Learn Photoshop CS6 from scratch","tutor"),isClearable:true,generateWithAi:!x||A,loading:!!c&&!e.field.value,onChange:e=>{if(Y==="draft"&&!rE){r.setValue("post_name",(0,w/* .convertToSlug */.qz)(String(e)),{shouldValidate:true,shouldDirty:true})}}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"post_name",control:r.control,render:e=>{var t;return/*#__PURE__*/(0,s/* .jsx */.Y)(k,(0,o._)((0,a._)({},e),{label:(0,h.__)("Course URL","tutor"),baseURL:"".concat(C/* .tutorConfig.home_url */.P.home_url,"/").concat((t=C/* .tutorConfig.settings */.P.settings)===null||t===void 0?void 0:t.course_permalink_base),onChange:()=>{rE=true}}))}})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(u/* .Controller */.xI,{name:"post_content",control:r.control,render:e=>/*#__PURE__*/(0,s/* .jsx */.Y)(D/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,h.__)("Description","tutor"),loading:!!c&&!e.field.value,max_height:280,generateWithAi:!x||A,hasCustomEditorSupport:true,editorUsed:H,editors:y===null||y===void 0?void 0:y.editors,onCustomEditorButtonClick:()=>(0,n._)(function*(){yield r.handleSubmit(e=>{var n=(0,t9/* .convertCourseDataToPayload */.Qw)(e,(0,w/* .findSlotFields */.DE)({fields:t.Basic},{fields:t.Additional}));return p.mutateAsync((0,o._)((0,a._)({course_id:rM},n),{post_status:(0,w/* .determinePostStatus */.q9)(r.getValues("post_status"),r.getValues("visibility"))}))})()})(),onBackToWPEditorClick:e=>(0,n._)(function*(){return g.mutateAsync({courseId:rM,builder:e}).then(e=>{r.setValue("editor_used",{name:"classic",label:(0,h.__)("Classic Editor","tutor"),link:""});r.setValue("post_content",e.data.post_content);return e})})(),onFullScreenChange:e=>{_(e)}}))}),/*#__PURE__*/(0,s/* .jsx */.Y)(rI/* ["default"] */.A,{section:"Basic.after_description",form:r}),/*#__PURE__*/(0,s/* .jsx */.Y)(rY,{}),/*#__PURE__*/(0,s/* .jsx */.Y)(rI/* ["default"] */.A,{section:"Basic.after_settings",form:r})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:S/* .CURRENT_VIEWPORT.isAboveTablet */.vN.isAboveTablet,children:/*#__PURE__*/(0,s/* .jsx */.Y)(rD/* ["default"] */.A,{styleModifier:rF.navigator})})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(ri,{}),/*#__PURE__*/(0,s/* .jsx */.Y)(M/* ["default"] */.A,{when:!S/* .CURRENT_VIEWPORT.isAboveTablet */.vN.isAboveTablet,children:/*#__PURE__*/(0,s/* .jsx */.Y)(rD/* ["default"] */.A,{styleModifier:rF.navigator})})]})};/* export default */const rH=rT;var rF={wrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:grid;grid-template-columns:1fr 338px;gap:",b/* .spacing["32"] */.YK["32"],";width:100%;",b/* .Breakpoint.smallTablet */.EA.smallTablet,"{grid-template-columns:1fr;gap:0;}"),mainForm:e=>{var t=e.isWpEditorFullScreen;return/*#__PURE__*/(0,p/* .css */.AH)("padding-block:",b/* .spacing["32"] */.YK["32"]," ",b/* .spacing["24"] */.YK["24"],";align-self:start;top:",b/* .headerHeight */.$A,"px;position:sticky;",t&&(0,p/* .css */.AH)(rS(),b/* .zIndex.header */.fE.header+1)," ",b/* .Breakpoint.smallTablet */.EA.smallTablet,"{padding-top:",b/* .spacing["16"] */.YK["16"],";position:unset;}")},fieldsWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["24"] */.YK["24"],";"),titleAndSlug:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;flex-direction:column;gap:",b/* .spacing["8"] */.YK["8"],";"),sidebar:/*#__PURE__*/(0,p/* .css */.AH)("border-left:1px solid ",b/* .colorTokens.stroke.divider */.I6.stroke.divider,";min-height:calc(100vh - ",b/* .headerHeight */.$A,"px);padding-left:",b/* .spacing["32"] */.YK["32"],";padding-block:",b/* .spacing["24"] */.YK["24"],";display:flex;flex-direction:column;gap:",b/* .spacing["16"] */.YK["16"],";"),priceRadioGroup:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:center;gap:",b/* .spacing["36"] */.YK["36"],";"),coursePriceWrapper:/*#__PURE__*/(0,p/* .css */.AH)("display:flex;align-items:flex-start;gap:",b/* .spacing["16"] */.YK["16"],";"),navigator:/*#__PURE__*/(0,p/* .css */.AH)("margin-top:",b/* .spacing["40"] */.YK["40"],";",b/* .Breakpoint.smallTablet */.EA.smallTablet,"{margin-top:0;}"),statusAndDate:/*#__PURE__*/(0,p/* .css */.AH)(y/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",b/* .spacing["4"] */.YK["4"],";"),updatedOn:/*#__PURE__*/(0,p/* .css */.AH)(_/* .typography.caption */.I.caption(),";color:",b/* .colorTokens.text.hints */.I6.text.hints,";")}},81253(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(87385);/* import */var i=r(52639);/* import */var l=r(41594);/* import */var s=/*#__PURE__*/r.n(l);/* import */var d=r(42771);/* import */var c=r(13448);/* import */var u=r(81547);/* import */var p=r(77794);function f(){var e=(0,o._)(["\n      cursor: not-allowed;\n    "]);f=function t(){return e};return e}function v(){var e=(0,o._)(["\n      color: ",";\n    "]);v=function t(){return e};return e}function h(){var e=(0,o._)(["\n        margin-right: ",";\n      "]);h=function t(){return e};return e}function g(){var e=(0,o._)(["\n        background-color: ",";\n      "]);g=function t(){return e};return e}function m(){var e=(0,o._)(["\n      & + span::before {\n        background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='2' fill='none'%3E%3Crect width='10' height='1.5' y='.25' fill='%23fff' rx='.75'/%3E%3C/svg%3E\");\n        background-repeat: no-repeat;\n        background-size: 10px;\n        background-position: center center;\n        background-color: ",";\n        border: 0.5px solid ",";\n      }\n    "]);m=function t(){return e};return e}function b(){var e=(0,o._)(["\n      & + span {\n        cursor: not-allowed;\n\n        &::before {\n          border-color: ",";\n        }\n      }\n    "]);b=function t(){return e};return e}var _=/*#__PURE__*/(s()).forwardRef((e,t)=>{var r=e.id,o=r===void 0?(0,p/* .nanoid */.Ak)():r,l=e.name,d=e.labelCss,c=e.inputCss,u=e.label,f=u===void 0?"":u,v=e.checked,h=e.value,g=e.disabled,m=g===void 0?false:g,b=e.onChange,_=e.onBlur,w=e.isIndeterminate,x=w===void 0?false:w;var A=e=>{b===null||b===void 0?void 0:b(!x?e.target.checked:true,e)};var Y=e=>{if(typeof e==="string"){return e}if(typeof e==="number"||typeof e==="boolean"||e===null){return String(e)}if(e===undefined){return""}if(/*#__PURE__*/(s()).isValidElement(e)){var t;var r=(t=e.props)===null||t===void 0?void 0:t.children;if(typeof r==="string"){return r}if(Array.isArray(r)){return r.map(e=>typeof e==="string"?e:"").filter(Boolean).join(" ")}}return""};return/*#__PURE__*/(0,i/* .jsxs */.FD)("label",{htmlFor:o,css:[y.container({disabled:m}),d],children:[/*#__PURE__*/(0,i/* .jsx */.Y)("input",(0,a._)((0,n._)({},e),{ref:t,id:o,name:l,type:"checkbox",value:h,checked:!!v,disabled:m,"aria-invalid":e["aria-invalid"],onChange:A,onBlur:_,css:[c,y.checkbox({label:!!f,isIndeterminate:x,disabled:m})]})),/*#__PURE__*/(0,i/* .jsx */.Y)("span",{}),/*#__PURE__*/(0,i/* .jsx */.Y)("span",{css:[y.label({isDisabled:m}),d],title:Y(f),children:f})]})});var y={container:e=>{var t=e.disabled,r=t===void 0?false:t;return/*#__PURE__*/(0,d/* .css */.AH)("position:relative;display:flex;align-items:center;cursor:pointer;user-select:none;color:",c/* .colorTokens.text.title */.I6.text.title,";",r&&(0,d/* .css */.AH)(f()))},label:e=>{var t=e.isDisabled,r=t===void 0?false:t;return/*#__PURE__*/(0,d/* .css */.AH)(u/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.title */.I6.text.title,";",r&&(0,d/* .css */.AH)(v(),c/* .colorTokens.text.disable */.I6.text.disable))},checkbox:e=>{var t=e.label,r=e.isIndeterminate,n=e.disabled;return/*#__PURE__*/(0,d/* .css */.AH)("position:absolute;display:none !important;opacity:0 !important;height:0;width:0;& + span{position:relative;cursor:pointer;display:inline-flex;align-items:center;",t&&(0,d/* .css */.AH)(h(),c/* .spacing["10"] */.YK["10"]),"}& + span::before{content:'';background-color:",c/* .colorTokens.background.white */.I6.background.white,";border:1px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:3px;width:20px;height:20px;}&:checked + span::before{background-image:url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOSIgdmlld0JveD0iMCAwIDEyIDkiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wLjE2NTM0NCA0Ljg5OTQ2QzAuMTEzMjM1IDQuODQ0OTcgMC4wNzE3MzQ2IDQuNzgxMTUgMC4wNDI5ODg3IDQuNzExM0MtMC4wMTQzMjk2IDQuNTU1NjQgLTAuMDE0MzI5NiA0LjM4NDQ5IDAuMDQyOTg4NyA0LjIyODg0QzAuMDcxMTU0OSA0LjE1ODY4IDAuMTEyNzIzIDQuMDk0NzUgMC4xNjUzNDQgNC4wNDA2OEwxLjAzMzgyIDMuMjAzNkMxLjA4NDkzIDMuMTQzNCAxLjE0ODkgMy4wOTU1NyAxLjIyMDk2IDMuMDYzNjlDMS4yOTAzMiAzLjAzMjEzIDEuMzY1NTQgMy4wMTU2OSAxLjQ0MTY3IDMuMDE1NDRDMS41MjQxOCAzLjAxMzgzIDEuNjA2MDUgMy4wMzAyOSAxLjY4MTU5IDMuMDYzNjlDMS43NTYyNiAzLjA5NzA3IDEuODIzODYgMy4xNDQ1NyAxLjg4MDcxIDMuMjAzNkw0LjUwMDU1IDUuODQyNjhMMTAuMTI0MSAwLjE4ODIwNUMxMC4xNzk0IDAuMTI5NTQ0IDEwLjI0NTQgMC4wODIwNTQyIDEwLjMxODQgMC4wNDgyOTA4QzEwLjM5NDEgMC4wMTU0NjYxIDEwLjQ3NTkgLTAuMDAwOTcyMDU3IDEwLjU1ODMgNC40NDIyOGUtMDVDMTAuNjM1NyAwLjAwMDQ3NTMxOCAxMC43MTIxIDAuMDE3NDc5NSAxMC43ODI0IDAuMDQ5OTI0MkMxMC44NTI3IDAuMDgyMzY4OSAxMC45MTU0IDAuMTI5NTA5IDEwLjk2NjIgMC4xODgyMDVMMTEuODM0NyAxLjAzNzM0QzExLjg4NzMgMS4wOTE0MiAxMS45Mjg4IDEuMTU1MzQgMTEuOTU3IDEuMjI1NUMxMi4wMTQzIDEuMzgxMTYgMTIuMDE0MyAxLjU1MjMxIDExLjk1NyAxLjcwNzk2QzExLjkyODMgMS43Nzc4MSAxMS44ODY4IDEuODQxNjMgMTEuODM0NyAxLjg5NjEzTDQuOTIyOCA4LjgwOTgyQzQuODcxMjkgOC44NzAyMSA0LjgwNzQ3IDguOTE4NzUgNC43MzU2NiA4Ljk1MjE1QzQuNTgyMDIgOS4wMTU5NSA0LjQwOTQ5IDkuMDE1OTUgNC4yNTU4NCA4Ljk1MjE1QzQuMTg0MDQgOC45MTg3NSA0LjEyMDIyIDguODcwMjEgNC4wNjg3MSA4LjgwOTgyTDAuMTY1MzQ0IDQuODk5NDZaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K');background-repeat:no-repeat;background-size:10px 10px;background-position:center center;border-color:transparent;background-color:",c/* .colorTokens.icon.brand */.I6.icon.brand,";border-radius:",c/* .borderRadius["4"] */.Vq["4"],";",n&&(0,d/* .css */.AH)(g(),c/* .colorTokens.icon.disable["default"] */.I6.icon.disable["default"]),"}",r&&(0,d/* .css */.AH)(m(),c/* .colorTokens.brand.blue */.I6.brand.blue,c/* .colorTokens.stroke.white */.I6.stroke.white)," ",n&&(0,d/* .css */.AH)(b(),c/* .colorTokens.stroke.disable */.I6.stroke.disable),"    &:focus-visible{& + span{border-radius:",c/* .borderRadius["2"] */.Vq["2"],";outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}}")}};/* export default */const w=_;r.d(t,{},{A:w})},12427(e,t,r){/* import */var n=r(87385);/* import */var a=r(52639);/* import */var o=r(42771);/* import */var i=r(12470);/* import */var l=r(18853);/* import */var s=/*#__PURE__*/r.n(l);/* import */var d=r(25074);/* import */var c=r(46225);/* import */var u=r(13448);/* import */var p=r(81547);/* import */var f=r(59189);/* import */var v=r(56705);function h(){var e=(0,n._)(["\n      width: 168px;\n    "]);h=function t(){return e};return e}function g(){var e=(0,n._)(["\n      width: 168px;\n    "]);g=function t(){return e};return e}var m={large:"regular",regular:"small",small:"small"};var b=e=>{var t=e.buttonText,r=t===void 0?(0,i.__)("Upload Media","tutor"):t,n=e.infoText,l=e.size,s=l===void 0?"regular":l,p=e.value,h=e.uploadHandler,g=e.clearHandler,b=e.emptyImageCss,_=e.previewImageCss,w=e.overlayCss,x=e.replaceButtonText,A=e.loading,Y=e.disabled,k=Y===void 0?false:Y,I=e.isClearAble,D=I===void 0?true:I;return/*#__PURE__*/(0,a/* .jsx */.Y)(f/* ["default"] */.A,{when:!A,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:y.emptyMedia({size:s,isDisabled:k}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(v/* .LoadingOverlay */.p8,{})}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(f/* ["default"] */.A,{when:p===null||p===void 0?void 0:p.url,fallback:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{"aria-disabled":k,css:[y.emptyMedia({size:s,isDisabled:k}),b],onClick:e=>{e.stopPropagation();if(k){return}h()},onKeyDown:e=>{if(!k&&e.key==="Enter"){e.preventDefault();h()}},children:[/*#__PURE__*/(0,a/* .jsx */.Y)(c/* ["default"] */.A,{name:"addImage",width:32,height:32}),/*#__PURE__*/(0,a/* .jsx */.Y)(d/* ["default"] */.A,{disabled:k,size:m[s],variant:"secondary",buttonContentCss:y.buttonText,"data-testid":"upload-media",children:r}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* ["default"] */.A,{when:n,children:/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:y.infoTexts,children:n})})]}),children:e=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[y.previewWrapper({size:s,isDisabled:k}),_],"data-testid":"media-preview",children:[/*#__PURE__*/(0,a/* .jsx */.Y)("img",{src:e,alt:p===null||p===void 0?void 0:p.title,css:y.imagePreview}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[y.hoverPreview,w],"data-hover-buttons-wrapper":true,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(d/* ["default"] */.A,{disabled:k,variant:"secondary",size:m[s],buttonCss:/*#__PURE__*/(0,o/* .css */.AH)("margin-top:",D&&u/* .spacing["16"] */.YK["16"],";"),onClick:e=>{e.stopPropagation();h()},"data-testid":"replace-media",children:x||(0,i.__)("Replace Image","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* ["default"] */.A,{when:D,children:/*#__PURE__*/(0,a/* .jsx */.Y)(d/* ["default"] */.A,{disabled:k,variant:"text",size:m[s],onClick:e=>{e.stopPropagation();g()},"data-testid":"clear-media",children:(0,i.__)("Remove","tutor")})})]})]})}})})};/* export default */const _=b;var y={emptyMedia:e=>{var t=e.size,r=e.isDisabled;return/*#__PURE__*/(0,o/* .css */.AH)("width:100%;height:168px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:",u/* .spacing["8"] */.YK["8"],";border:1px dashed ",u/* .colorTokens.stroke.border */.I6.stroke.border,";border-radius:",u/* .borderRadius["8"] */.Vq["8"],";background-color:",u/* .colorTokens.bg.white */.I6.bg.white,";overflow:hidden;cursor:",r?"not-allowed":"pointer",";",t==="small"&&(0,o/* .css */.AH)(h()),"    svg{color:",u/* .colorTokens.icon["default"] */.I6.icon["default"],";}&:hover svg{color:",!r&&u/* .colorTokens.brand.blue */.I6.brand.blue,";}")},buttonText:/*#__PURE__*/(0,o/* .css */.AH)("color:",u/* .colorTokens.text.brand */.I6.text.brand,";"),infoTexts:/*#__PURE__*/(0,o/* .css */.AH)(p/* .typography.tiny */.I.tiny(),";color:",u/* .colorTokens.text.subdued */.I6.text.subdued,";text-align:center;"),previewWrapper:e=>{var t=e.size,r=e.isDisabled;return/*#__PURE__*/(0,o/* .css */.AH)("width:100%;height:168px;border:1px solid ",u/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",u/* .borderRadius["8"] */.Vq["8"],";overflow:hidden;position:relative;background-color:",u/* .colorTokens.bg.white */.I6.bg.white,";",t==="small"&&(0,o/* .css */.AH)(g()),"    &:hover{[data-hover-buttons-wrapper]{display:",r?"none":"flex",";opacity:",r?0:1,";}}")},imagePreview:/*#__PURE__*/(0,o/* .css */.AH)("height:100%;width:100%;object-fit:contain;"),hoverPreview:/*#__PURE__*/(0,o/* .css */.AH)("display:flex;flex-direction:column;justify-content:center;align-items:center;gap:",u/* .spacing["8"] */.YK["8"],";opacity:0;position:absolute;inset:0;background-color:",s()(u/* .colorTokens.color.black.main */.I6.color.black.main,.6),";button:first-of-type{box-shadow:",u/* .shadow.button */.r7.button,";}button:last-of-type:not(:only-of-type){color:",u/* .colorTokens.text.white */.I6.text.white,";box-shadow:none;}")};r.d(t,{},{A:_})},84492(e,t,r){/* import */var n=r(87385);/* import */var a=r(52639);/* import */var o=r(42771);/* import */var i=r(13448);/* import */var l=r(59189);/* import */var s=r(49842);/* import */var d=r(46225);function c(){var e=(0,n._)(["\n      height: ",";\n      display: inline-flex;\n      border-radius: ",";\n      align-items: center;\n      gap: ",";\n      overflow: hidden;\n      background: linear-gradient(88.9deg, #d65702 6.26%, #e5803c 91.4%);\n    "]);c=function t(){return e};return e}function u(){var e=(0,n._)(["\n        padding: 0;\n        padding-inline: ",";\n        margin: 0;\n      "]);u=function t(){return e};return e}function p(){var e=(0,n._)(["\n      display: inline-flex;\n      position: static;\n      transform: none;\n      padding: ",";\n      color: ",";\n      margin-right: ",";\n      font-size: ",";\n      line-height: ",";\n\n      ","\n    "]);p=function t(){return e};return e}function f(){var e=(0,n._)(["\n      position: static;\n      transform: none;\n      display: inline-flex;\n    "]);f=function t(){return e};return e}var v=e=>{var t=e.children,r=e.content,n=e.size,o=n===void 0?"regular":n,i=e.textOnly;var c=(0,s/* .isDefined */.O9)(t);var u=!c&&!(0,s/* .isDefined */.O9)(r);var p=/*#__PURE__*/(0,a/* .jsx */.Y)(d/* ["default"] */.A,{name:o==="tiny"?"crownRoundedSmall":"crownRounded",width:c?o==="tiny"?g[o].iconSize:16:g[o].iconSize,height:c?undefined:g[o].iconSize});return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:m.wrapper({hasChildren:c,iconOnly:u,size:o}),children:[t,/*#__PURE__*/(0,a/* .jsx */.Y)(l/* ["default"] */.A,{when:!c&&!i&&!u,children:p}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:m.content({hasChildren:c,iconOnly:u,size:o,textOnly:i}),children:c||u?p:r})]})};/* export default */const h=v;var g={tiny:{borderRadius:i/* .spacing["10"] */.YK["10"],height:i/* .spacing["10"] */.YK["10"],gap:i/* .spacing["2"] */.YK["2"],iconSize:10,fontSize:"0.5rem",lineHeight:"0.625rem"},small:{borderRadius:i/* .spacing["16"] */.YK["16"],height:i/* .spacing["16"] */.YK["16"],gap:i/* .spacing["4"] */.YK["4"],iconSize:16,fontSize:i/* .fontSize["10"] */.J["10"],lineHeight:i/* .lineHeight["16"] */.K_["16"]},regular:{borderRadius:"22px",height:"22px",gap:"5px",iconSize:22,fontSize:i/* .fontSize["14"] */.J["14"],lineHeight:i/* .lineHeight["18"] */.K_["18"]},large:{borderRadius:"26px",height:"26px",gap:i/* .spacing["6"] */.YK["6"],iconSize:26,fontSize:i/* .fontSize["16"] */.J["16"],lineHeight:i/* .lineHeight["26"] */.K_["26"]}};var m={wrapper:e=>{var t=e.hasChildren,r=e.iconOnly,n=e.size,a=n===void 0?"regular":n;return/*#__PURE__*/(0,o/* .css */.AH)("position:relative;svg{flex-shrink:0;}",!t&&!r&&(0,o/* .css */.AH)(c(),g[a].height,g[a].borderRadius,g[a].gap))},content:e=>{var t=e.hasChildren,r=e.iconOnly,n=e.size,a=n===void 0?"regular":n,l=e.textOnly;return/*#__PURE__*/(0,o/* .css */.AH)("position:absolute;top:0;right:0;display:flex;flex-shrink:0;transform:translateX(50%) translateY(-50%);",!t&&!r&&(0,o/* .css */.AH)(p(),i/* .spacing["2"] */.YK["2"],i/* .colorTokens.icon.white */.I6.icon.white,g[a].gap,g[a].fontSize,g[a].lineHeight,l&&(0,o/* .css */.AH)(u(),i/* .spacing["6"] */.YK["6"]))," ",r&&(0,o/* .css */.AH)(f()))}};r.d(t,{},{A:h})},19897(e,t,r){/* import */var n=r(87385);/* import */var a=r(52639);/* import */var o=r(41594);/* import */var i=/*#__PURE__*/r.n(o);/* import */var l=r(42771);/* import */var s=r(13448);/* import */var d=r(81547);/* import */var c=r(52874);/* import */var u=r(77794);function p(){var e=(0,n._)(["\n      color: ",";\n    "]);p=function t(){return e};return e}function f(){var e=(0,n._)(["\n        margin-right: ",";\n      "]);f=function t(){return e};return e}var v=/*#__PURE__*/(i()).forwardRef((e,t)=>{var r=e.name,n=e.checked,o=e.readOnly,i=e.disabled,l=i===void 0?false:i,s=e.labelCss,d=e.label,c=e.icon,p=e.value,f=e.onChange,v=e.onBlur,g=e.description;var m=(0,u/* .nanoid */.Ak)();return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:h.wrapper,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("label",{htmlFor:m,css:[h.container(l),s],children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",{ref:t,id:m,name:r,type:"radio",checked:n,readOnly:o,value:p,disabled:l,onChange:f,onBlur:v,css:[h.radio(d)]}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{}),c,d]}),g&&/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:h.description,children:g})]})});var h={wrapper:/*#__PURE__*/(0,l/* .css */.AH)(c/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",s/* .spacing["8"] */.YK["8"],";"),container:e=>/*#__PURE__*/(0,l/* .css */.AH)(d/* .typography.caption */.I.caption(),";display:flex;align-items:center;cursor:pointer;user-select:none;",e&&(0,l/* .css */.AH)(p(),s/* .colorTokens.text.disable */.I6.text.disable)),radio:function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"";return/*#__PURE__*/(0,l/* .css */.AH)("position:absolute;opacity:0;height:0;width:0;cursor:pointer;& + span{position:relative;cursor:pointer;height:18px;width:18px;background-color:",s/* .colorTokens.background.white */.I6.background.white,";border:2px solid ",s/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:100%;",e&&(0,l/* .css */.AH)(f(),s/* .spacing["10"] */.YK["10"]),"}& + span::before{content:'';position:absolute;left:3px;top:3px;background-color:",s/* .colorTokens.background.white */.I6.background.white,";width:8px;height:8px;border-radius:100%;}&:checked + span{border-color:",s/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";}&:checked + span::before{background-color:",s/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";}&:focus-visible{& + span{outline:2px solid ",s/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}}")},description:/*#__PURE__*/(0,l/* .css */.AH)(d/* .typography.small */.I.small(),";color:",s/* .colorTokens.text.hints */.I6.text.hints,";padding-left:30px;")};/* export default */const g=v;r.d(t,{},{A:g})},94361(e,t,r){/* import */var n=r(52639);/* import */var a=r(41594);/* import */var o=/*#__PURE__*/r.n(a);/* import */var i=r(42771);/* import */var l=r(13448);/* import */var s=r(78931);var d=/*#__PURE__*/(o()).forwardRef((e,t)=>{var r=e.className,a=e.variant;return/*#__PURE__*/(0,n/* .jsx */.Y)("div",{className:r,ref:t,css:u({variant:a})})});d.displayName="Separator";var c={horizontal:/*#__PURE__*/(0,i/* .css */.AH)("height:1px;width:100%;"),vertical:/*#__PURE__*/(0,i/* .css */.AH)("height:100%;width:1px;"),base:/*#__PURE__*/(0,i/* .css */.AH)("flex-shrink:0;background-color:",l/* .colorTokens.stroke.divider */.I6.stroke.divider,";")};var u=(0,s/* .createVariation */.s)({variants:{variant:{horizontal:c.horizontal,vertical:c.vertical}},defaultVariants:{variant:"horizontal"}},c.base);r.d(t,{},{w:d})},54184(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(86686);/* import */var i=r(87385);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(42771);/* import */var c=r(74412);/* import */var u=r(19393);/* import */var p=r(13448);/* import */var f=r(52874);/* import */var v=r(77794);function h(){var e=(0,i._)(["\n        ","\n      "]);h=function t(){return e};return e}function g(){var e=(0,i._)(["\n        border-top-right-radius: ",";\n      "]);g=function t(){return e};return e}function m(){var e=(0,i._)(["\n          ","\n        "]);m=function t(){return e};return e}function b(){var e=(0,i._)(["\n      .mce-tinymce.mce-container {\n        border: ",";\n        border-radius: ",";\n\n        ","\n      }\n    "]);b=function t(){return e};return e}var _=!!c/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;// Without getDefaultSettings function editor does not initiate
if(!window.wp.editor.getDefaultSettings){window.wp.editor.getDefaultSettings=()=>({})}function y(e,t,r,n,a,o,i,l,s,d,u,p,f){var v=p!==null&&p!==void 0?p:n?"bold italic underline | image | ".concat(_?"codesample":""):"formatselect bold italic underline | bullist numlist | blockquote | alignleft aligncenter alignright | link unlink | wp_more ".concat(_?" codesample":""," | wp_adv");var h=f!==null&&f!==void 0?f:"strikethrough hr | forecolor pastetext removeformat | charmap | outdent indent | undo redo | wp_help | fullscreen";v=u?v:v.replaceAll(" | "," ");return{tinymce:{wpautop:true,menubar:false,autoresize_min_height:s||200,autoresize_max_height:d||500,wp_autoresize_on:true,browser_spellcheck:!l,convert_urls:false,end_container_on_empty_block:true,entities:"38,amp,60,lt,62,gt",entity_encoding:"raw",fix_list_elements:true,indent:false,relative_urls:0,remove_script_host:0,plugins:"charmap,colorpicker,hr,lists,image,media,paste,tabfocus,textcolor,fullscreen,wordpress,wpautoresize,wpeditimage,wpemoji,wpgallery,wplink,wpdialogs,wptextpattern,wpview".concat(_?",codesample":""),skin:"light",skin_url:"".concat(c/* .tutorConfig.site_url */.P.site_url,"/wp-content/plugins/tutor/assets/lib/tinymce/light"),submit_patch:true,link_context_toolbar:false,theme:"modern",toolbar:!l,toolbar1:v,toolbar2:n?false:h,content_css:"".concat(c/* .tutorConfig.site_url */.P.site_url,"/wp-includes/css/dashicons.min.css,").concat(c/* .tutorConfig.site_url */.P.site_url,"/wp-includes/js/tinymce/skins/wordpress/wp-content.css,").concat(c/* .tutorConfig.site_url */.P.site_url,"/wp-content/plugins/tutor/assets/lib/tinymce/light/content.min.css"),statusbar:!l,branding:false,// eslint-disable-next-line @typescript-eslint/no-explicit-any
setup:n=>{n.on("init",()=>{if(e&&!l){n.getBody().focus()}if(l){n.setMode("readonly");var t=n.contentDocument.querySelector(".mce-content-body");t.style.backgroundColor="transparent";setTimeout(()=>{var e=t.scrollHeight;if(e){n.iframeElement.style.height="".concat(e,"px")}},500)}});n.on("change keyup paste",()=>{t(n.getContent())});n.on("focus",()=>{r(true)});n.on("blur",()=>r(false));n.on("FullscreenStateChanged",e=>{var t=document.getElementById("tutor-course-builder");var r=document.getElementById("tutor-course-bundle-builder-root");var n=t||r;if(n){if(e.state){n.style.position="relative";n.style.zIndex="100000"}else{n.removeAttribute("style")}}i===null||i===void 0?void 0:i(e.state)})},wp_keep_scroll_position:false,wpeditimage_html5_captions:true},mediaButtons:!a&&!n&&!l,drag_drop_upload:true,quicktags:o||n||l?false:{buttons:["strong","em","block","del","ins","img","ul","ol","li","code","more","close"]}}}var w=e=>{var t=e.value,r=t===void 0?"":t,i=e.onChange,d=e.isMinimal,c=e.hideMediaButtons,p=e.hideQuickTags,f=e.autoFocus,h=f===void 0?false:f,g=e.onFullScreenChange,m=e.readonly,b=m===void 0?false:m,_=e.min_height,w=e.max_height,x=e.toolbar1,Y=e.toolbar2;var k=(0,s.useRef)(null);var I=(0,s.useRef)((0,v/* .nanoid */.Ak)()),D=I.current;var C=(0,o._)((0,s.useState)(h),2),S=C[0],M=C[1];var E=e=>{var t=e.target;i(t.value)};var T=(0,s.useCallback)(e=>{var t=window.tinymce;if(!t||S){return}var r=window.tinymce.get(D);if(r){if(e!==r.getContent()){r.setContent(e)}}},[D,S]);(0,s.useEffect)(()=>{T(r);// eslint-disable-next-line react-hooks/exhaustive-deps
},[r]);(0,s.useEffect)(()=>{var e=k.current;if(typeof window.wp!=="undefined"&&window.wp.editor){var t=y(S,i,M,d,c,p,g,b,_,w,u/* .CURRENT_VIEWPORT.isAboveMobile */.vN.isAboveMobile,x,Y);// When rendered inside an iframe (e.g., via createPortal),
// wp.editor.initialize() fails because it uses document.getElementById()
// which only searches the parent document. Additionally, standard TinyMCE
// mode creates a content iframe internally using parent document DOM APIs,
// causing editor.getBody() to return undefined in cross-document contexts.
// Using inline mode with the `target` option avoids both issues:
// TinyMCE renders directly into the target element without a content iframe.
var o=e&&e.ownerDocument!==document;if(o){var l,s;var f=window.tinymce.get(D);if(f){f.remove()}// TinyMCE inline mode requires a block-level element (not textarea).
// Create a div in the iframe's document to serve as the inline editor target.
var v=e.ownerDocument;var h=v.createElement("div");h.id=D;h.innerHTML=r;// Hide textarea and transfer its id to the div (TinyMCE uses element id for registration)
e.removeAttribute("id");e.style.display="none";(l=e.parentNode)===null||l===void 0?void 0:l.insertBefore(h,e.nextSibling);// Filter out plugins that require TinyMCE's content iframe (unavailable in inline mode)
var m=["wpautoresize","fullscreen","tabfocus"];var A=(s=t.tinymce.plugins)===null||s===void 0?void 0:s.split(",").map(e=>e.trim()).filter(e=>!m.includes(e)).join(",");window.tinymce.init((0,a._)((0,n._)({},t.tinymce),{target:h,inline:true,plugins:A,// Simplified setup: inline mode has no iframeElement or contentDocument
// eslint-disable-next-line @typescript-eslint/no-explicit-any
setup:e=>{e.on("init",()=>{if(b){e.setMode("readonly")}var t=e.getBody();if(t){t.style.backgroundColor="transparent"}if(S&&!b){t===null||t===void 0?void 0:t.focus()}});e.on("change keyup paste",()=>{i(e.getContent())});e.on("focus",()=>M(true));e.on("blur",()=>M(false))}}));return()=>{var t=window.tinymce.get(D);if(t){t.remove()}h.remove();// Restore textarea
if(e){e.id=D;e.style.display=""}}}window.wp.editor.remove(D);window.wp.editor.initialize(D,t);e===null||e===void 0?void 0:e.addEventListener("change",E);e===null||e===void 0?void 0:e.addEventListener("input",E);return()=>{window.wp.editor.remove(D);e===null||e===void 0?void 0:e.removeEventListener("change",E);e===null||e===void 0?void 0:e.removeEventListener("input",E)}}// eslint-disable-next-line react-hooks/exhaustive-deps
},[b]);return/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:A.wrapper({hideQuickTags:p,isMinimal:d,isFocused:S,isReadOnly:b}),children:/*#__PURE__*/(0,l/* .jsx */.Y)("textarea",{"data-testid":"tutor-tinymce",ref:k,id:D,defaultValue:r})})};/* export default */const x=w;var A={wrapper:e=>{var t=e.hideQuickTags,r=e.isMinimal,n=e.isFocused,a=e.isReadOnly;return/*#__PURE__*/(0,d/* .css */.AH)("flex:1;.wp-editor-tools{z-index:auto;}.wp-editor-container{border-top-left-radius:",p/* .borderRadius["6"] */.Vq["6"],";border-bottom-left-radius:",p/* .borderRadius["6"] */.Vq["6"],";border-bottom-right-radius:",p/* .borderRadius["6"] */.Vq["6"],";",n&&!a&&(0,d/* .css */.AH)(h(),f/* .styleUtils.inputFocus */.x.inputFocus),":focus-within{",!a&&f/* .styleUtils.inputFocus */.x.inputFocus,"}}.wp-switch-editor{height:auto;border:1px solid #dcdcde;border-radius:0px;border-top-left-radius:",p/* .borderRadius["4"] */.Vq["4"],";border-top-right-radius:",p/* .borderRadius["4"] */.Vq["4"],";top:2px;padding:3px 8px 4px;font-size:13px;color:#646970;&:focus,&:active,&:hover{background:#f0f0f1;color:#646970;}}.mce-btn button{&:focus,&:active,&:hover{background:none;color:#50575e;}}.mce-toolbar-grp,.quicktags-toolbar{border-top-left-radius:",p/* .borderRadius["6"] */.Vq["6"],";",(t||r)&&(0,d/* .css */.AH)(g(),p/* .borderRadius["6"] */.Vq["6"]),"}.mce-top-part::before{display:none;}.mce-statusbar{border-bottom-left-radius:",p/* .borderRadius["6"] */.Vq["6"],";border-bottom-right-radius:",p/* .borderRadius["6"] */.Vq["6"],";}.mce-tinymce{box-shadow:none;background-color:transparent;}.mce-edit-area{background-color:unset;}",(t||r)&&(0,d/* .css */.AH)(b(),!a?"1px solid ".concat(p/* .colorTokens.stroke["default"] */.I6.stroke["default"]):"none",p/* .borderRadius["6"] */.Vq["6"],n&&!a&&(0,d/* .css */.AH)(m(),f/* .styleUtils.inputFocus */.x.inputFocus)),"    textarea{visibility:visible !important;width:100%;resize:none;border:none;outline:none;padding:",p/* .spacing["10"] */.YK["10"],";}")}};r.d(t,{},{A:x})},95377(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(52639);/* import */var l=r(42771);/* import */var s=r(81253);/* import */var d=r(46225);/* import */var c=r(90453);/* import */var u=r(13448);/* import */var p=r(81547);/* import */var f=r(42263);var v=e=>{var t=e.field,r=e.fieldState,l=e.disabled,u=e.value,p=e.onChange,v=e.label,h=e.description,m=e.helpText,b=e.isHidden,_=e.labelCss;return/*#__PURE__*/(0,i/* .jsx */.Y)(f/* ["default"] */.A,{field:t,fieldState:r,isHidden:b,children:e=>{var r=e.css,f=(0,o._)(e,["css"]);return/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:g.wrapper,children:[/*#__PURE__*/(0,i/* .jsx */.Y)(s/* ["default"] */.A,(0,a._)((0,n._)({},t,f),{inputCss:r,labelCss:_,value:u,disabled:l,checked:t.value,label:v,onChange:()=>{t.onChange(!t.value);if(p){p(!t.value)}}})),m&&/*#__PURE__*/(0,i/* .jsx */.Y)(c/* ["default"] */.A,{content:m,placement:"top",allowHTML:true,children:/*#__PURE__*/(0,i/* .jsx */.Y)(d/* ["default"] */.A,{name:"info",width:20,height:20})})]}),h&&/*#__PURE__*/(0,i/* .jsx */.Y)("p",{css:g.description,children:h})]})}})};/* export default */const h=v;var g={wrapper:/*#__PURE__*/(0,l/* .css */.AH)("display:flex;align-items:center;gap:",u/* .spacing["6"] */.YK["6"],";& > div{display:flex;color:",u/* .colorTokens.icon["default"] */.I6.icon["default"],";}"),description:/*#__PURE__*/(0,l/* .css */.AH)(p/* .typography.small */.I.small(),"    color:",u/* .colorTokens.text.hints */.I6.text.hints,";padding-left:30px;margin-top:",u/* .spacing["6"] */.YK["6"],";")};r.d(t,{},{A:h})},26036(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(86686);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(40304);/* import */var c=r(42771);/* import */var u=r(12470);/* import */var p=r(65814);/* import */var f=r(90929);/* import */var v=r(25074);/* import */var h=r(46225);/* import */var g=r(19393);/* import */var m=r(13448);/* import */var b=r(81547);/* import */var _=r(84206);/* import */var y=r(87752);/* import */var w=r(52874);/* import */var x=r(42263);/* import */var A=r(50337);// Create DayPicker formatters based on WordPress locale
var Y=()=>{if(typeof window==="undefined"||!window.wp||!window.wp.date){return}var e=wp.date.format;return{formatMonthDropdown:t=>e("F",t),formatMonthCaption:t=>e("F",t),formatCaption:t=>e("F",t),formatWeekdayName:t=>e("D",t)}};var k=e=>{if(!e)return undefined;return(0,p/* .isValid */.f)(new Date(e))?new Date(e.length===10?e+"T00:00:00":e):undefined};var I=e=>{var t=e.label,r=e.field,c=e.fieldState,p=e.disabled,m=e.disabledBefore,b=e.disabledAfter,A=e.loading,I=e.placeholder,D=e.helpText,S=e.isClearable,M=S===void 0?true:S,E=e.onChange,T=e.dateFormat,H=T===void 0?g/* .DateFormats.monthDayYear */.UA.monthDayYear:T;var F=(0,y/* .usePrefersReducedMotion */.j)();var O=(0,s.useRef)(null);var N=(0,i._)((0,s.useState)(false),2),K=N[0],P=N[1];var W=k(r.value);var L=typeof window!=="undefined"&&window.wp&&window.wp.date;var R=W?L?window.wp.date.format("F j, Y",W):(0,f/* .format */.GP)(W,H):"";var B=(0,_/* .usePortalPopover */.tP)({isOpen:K,placement:_/* .POPOVER_PLACEMENTS.BOTTOM_LEFT */.zA.BOTTOM_LEFT}),z=B.triggerRef,U=B.position,j=B.popoverRef;var q=()=>{var e;P(false);(e=O.current)===null||e===void 0?void 0:e.focus()};var V=k(m);var G=k(b);return/*#__PURE__*/(0,l/* .jsx */.Y)(x/* ["default"] */.A,{label:t,field:r,fieldState:c,disabled:p,loading:A,placeholder:I,helpText:D,children:e=>{var t=e.css,i=(0,o._)(e,["css"]);return/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:C.wrapper,ref:z,children:[/*#__PURE__*/(0,l/* .jsx */.Y)("input",(0,a._)((0,n._)({},i),{css:[t,C.input],title:R,ref:e=>{r.ref(e);// @ts-ignore
O.current=e},type:"text",value:R,onClick:e=>{e.stopPropagation();P(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();P(e=>!e)}},autoComplete:"off","data-input":true})),/*#__PURE__*/(0,l/* .jsx */.Y)(h/* ["default"] */.A,{name:"calendarLine",width:30,height:32,style:C.icon}),M&&r.value&&/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{isIconOnly:true,"aria-label":(0,u.__)("Clear","tutor"),size:"small",variant:"text",buttonCss:w/* .styleUtils.inputClearButton */.x.inputClearButton,onClick:()=>{r.onChange("")},icon:/*#__PURE__*/(0,l/* .jsx */.Y)(h/* ["default"] */.A,{name:"times",width:12,height:12})})]}),/*#__PURE__*/(0,l/* .jsx */.Y)(_/* .Portal */.ZL,{isOpen:K,onClickOutside:q,onEscape:q,children:/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:C.pickerWrapper,style:{left:U.left,top:U.top},ref:j,children:/*#__PURE__*/(0,l/* .jsx */.Y)(d/* .DayPicker */.h,{dir:g/* .isRTL */.V8?"rtl":"ltr",animate:!F,mode:"single",formatters:Y(),disabled:[!!V&&{before:V},!!G&&{after:G}],selected:W,onSelect:e=>{if(e){var t=(0,f/* .format */.GP)(e,g/* .DateFormats.yearMonthDay */.UA.yearMonthDay);r.onChange(t);q();if(E){E(t)}}},showOutsideDays:true,captionLayout:"dropdown",autoFocus:true,defaultMonth:W||new Date,startMonth:V||new Date(new Date().getFullYear()-10,0),endMonth:G||new Date(new Date().getFullYear()+10,11),weekStartsOn:L?window.wp.date.getSettings().l10n.startOfWeek:0})})})]})}})};/* export default */const D=I;var C={wrapper:/*#__PURE__*/(0,c/* .css */.AH)("position:relative;&:hover,&:focus-within{& > button{opacity:1;}}"),input:/*#__PURE__*/(0,c/* .css */.AH)("&[data-input]{padding-left:",m/* .spacing["40"] */.YK["40"],";}"),icon:/*#__PURE__*/(0,c/* .css */.AH)("position:absolute;top:50%;left:",m/* .spacing["8"] */.YK["8"],";transform:translateY(-50%);color:",m/* .colorTokens.icon["default"] */.I6.icon["default"],";"),pickerWrapper:/*#__PURE__*/(0,c/* .css */.AH)(b/* .typography.body */.I.body("regular"),";position:absolute;background-color:",m/* .colorTokens.background.white */.I6.background.white,";box-shadow:",m/* .shadow.popover */.r7.popover,";border-radius:",m/* .borderRadius["6"] */.Vq["6"],";.rdp-root{--rdp-day-height:40px;--rdp-day-width:40px;--rdp-day_button-height:40px;--rdp-day_button-width:40px;--rdp-nav-height:40px;--rdp-today-color:",m/* .colorTokens.text.title */.I6.text.title,";--rdp-caption-font-size:",m/* .fontSize["18"] */.J["18"],";--rdp-accent-color:",m/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";--rdp-background-color:",m/* .colorTokens.background.hover */.I6.background.hover,";--rdp-accent-color-dark:",m/* .colorTokens.action.primary.active */.I6.action.primary.active,";--rdp-background-color-dark:",m/* .colorTokens.action.primary.hover */.I6.action.primary.hover,";--rdp-selected-color:",m/* .colorTokens.text.white */.I6.text.white,";--rdp-day_button-border-radius:",m/* .borderRadius.circle */.Vq.circle,";--rdp-outside-opacity:0.5;--rdp-disabled-opacity:0.25;}.rdp-months{margin:",m/* .spacing["16"] */.YK["16"],";}.rdp-month_grid{margin:0px;}.rdp-day{padding:0px;}.rdp-nav{--rdp-accent-color:",m/* .colorTokens.text.primary */.I6.text.primary,";button{border-radius:",m/* .borderRadius.circle */.Vq.circle,";&:hover,&:focus,&:active{background-color:",m/* .colorTokens.background.hover */.I6.background.hover,";color:",m/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible:not(:disabled){--rdp-accent-color:",m/* .colorTokens.text.white */.I6.text.white,";background-color:",m/* .colorTokens.background.brand */.I6.background.brand,";}}}.rdp-dropdown_root{.rdp-caption_label{padding:",m/* .spacing["8"] */.YK["8"],";}}.rdp-today{.rdp-day_button{font-weight:",m/* .fontWeight.bold */.Wy.bold,";}}.rdp-selected{color:var(--rdp-selected-color);background-color:var(--rdp-accent-color);border-radius:",m/* .borderRadius.circle */.Vq.circle,";font-weight:",m/* .fontWeight.regular */.Wy.regular,";.rdp-day_button{&:hover,&:focus,&:active{background-color:var(--rdp-accent-color);color:",m/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible{outline:2px solid var(--rdp-accent-color);outline-offset:2px;}&:not(.rdp-outside){color:var(--rdp-selected-color);}}}.rdp-day_button{&:hover,&:focus,&:active{background-color:var(--rdp-background-color);color:",m/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible:not([disabled]){color:var(--rdp-selected-color);opacity:1;background-color:var(--rdp-accent-color);}}")};r.d(t,{},{A:D})},46062(e,t,r){/* import */var n=r(86686);/* import */var a=r(87385);/* import */var o=r(52639);/* import */var i=r(42771);/* import */var l=r(12470);/* import */var s=r(25074);/* import */var d=r(46225);/* import */var c=r(42263);/* import */var u=r(13448);/* import */var p=r(81547);/* import */var f=r(3013);/* import */var v=r(59189);/* import */var h=r(57587);/* import */var g=r(75532);/* import */var m=r(52874);function b(){var e=(0,a._)(["\n      background-color: ",";\n      padding: "," 0 "," ",";\n      border: 1px solid ",";\n      border-radius: ",";\n      gap: ",";\n    "]);b=function t(){return e};return e}function _(){var e=(0,a._)(["\n      margin-right: ",";\n    "]);_=function t(){return e};return e}var y={iso:["iso"],dwg:["dwg"],pdf:["pdf"],doc:["doc","docx"],csv:["csv"],xls:["xls","xlsx"],ppt:["ppt","pptx"],zip:["zip"],archive:["rar","7z","tar","gz"],txt:["txt"],rtf:["rtf"],text:["log"],jpg:["jpg"],png:["png"],image:["jpeg","gif","webp","avif"],mp3:["mp3"],fla:["fla"],audio:["ogg","wav","wma"],mp4:["mp4"],avi:["avi"],ai:["ai"],videoFile:["mkv","mpeg","flv","mov","wmv"],svg:["svg"],css:["css"],javascript:["js"],xml:["xml"],html:["html"],exe:["exe"],psd:["psd"],jsonFile:["json"],dbf:["dbf"]};var w=e=>{for(var t of Object.entries(y)){var r=(0,n._)(t,2),a=r[0],o=r[1];if(o.includes(e)){return a}}return"file"};var x=e=>{var t=e.field,r=e.fieldState,n=e.label,a=e.helpText,i=e.buttonText,u=i===void 0?(0,l.__)("Upload Media","tutor"):i,p=e.selectMultiple,h=p===void 0?false:p,b=e.onChange,_=e.maxFileSize,y=e.maxFiles;var x=t.value;var A=(0,g/* ["default"] */.A)({options:{multiple:h,maxFiles:y,maxFileSize:_},onChange:e=>{t.onChange(e);if(b){b(e)}},initialFiles:x?Array.isArray(x)?x:[x]:[]}),k=A.openMediaLibrary,I=A.resetFiles;var D=()=>{k()};var C=e=>{I();if(h){var r=(Array.isArray(x)?x:x?[x]:[]).filter(t=>t.id!==e);t.onChange(r.length>0?r:null);if(b){b(r.length>0?r:null)}}else{t.onChange(null);if(b){b(null)}}};return/*#__PURE__*/(0,o/* .jsx */.Y)(c/* ["default"] */.A,{label:n,field:t,fieldState:r,helpText:a,children:()=>{return/*#__PURE__*/(0,o/* .jsx */.Y)(v/* ["default"] */.A,{when:x,fallback:/*#__PURE__*/(0,o/* .jsx */.Y)(s/* ["default"] */.A,{buttonCss:Y.uploadButton,icon:/*#__PURE__*/(0,o/* .jsx */.Y)(d/* ["default"] */.A,{name:"attach",height:24,width:24}),variant:"secondary",onClick:D,children:u}),children:e=>/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:Y.wrapper({hasFiles:Array.isArray(e)?e.length>0:e!==null}),children:[/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:Y.attachmentsWrapper,children:/*#__PURE__*/(0,o/* .jsx */.Y)(f/* ["default"] */.A,{each:Array.isArray(e)?e:[e],children:e=>/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:Y.attachmentCardWrapper,children:[/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:Y.attachmentCard,children:[/*#__PURE__*/(0,o/* .jsx */.Y)(d/* ["default"] */.A,{style:Y.fileIcon,name:w(e.ext||"file"),height:40,width:40}),/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:Y.attachmentCardBody,children:[/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:Y.attachmentCardTitle,children:[/*#__PURE__*/(0,o/* .jsx */.Y)("div",{title:e.title,css:m/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),children:e.title}),/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:Y.fileExtension,children:".".concat(e.ext)})]}),/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:Y.attachmentCardSubtitle,children:/*#__PURE__*/(0,o/* .jsx */.Y)("span",{children:"".concat((0,l.__)("Size","tutor"),": ").concat(e.size)})})]})]}),/*#__PURE__*/(0,o/* .jsx */.Y)("button",{type:"button",css:Y.removeButton,onClick:()=>{C(e.id)},children:/*#__PURE__*/(0,o/* .jsx */.Y)(d/* ["default"] */.A,{name:"cross",height:24,width:24})})]},e.id)})}),/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:Y.uploadButtonWrapper({hasFiles:Array.isArray(e)?e.length>0:e!==null}),children:/*#__PURE__*/(0,o/* .jsx */.Y)(s/* ["default"] */.A,{buttonCss:Y.uploadButton,icon:/*#__PURE__*/(0,o/* .jsx */.Y)(d/* ["default"] */.A,{name:"attach",height:24,width:24}),variant:"secondary",onClick:D,"data-testid":"upload-media",children:u})})]})})}})};/* export default */const A=(0,h/* .withVisibilityControl */.M)(x);var Y={wrapper:e=>{var t=e.hasFiles;return/*#__PURE__*/(0,i/* .css */.AH)("display:flex;flex-direction:column;position:relative;",t&&(0,i/* .css */.AH)(b(),u/* .colorTokens.background.white */.I6.background.white,u/* .spacing["16"] */.YK["16"],u/* .spacing["16"] */.YK["16"],u/* .spacing["16"] */.YK["16"],u/* .colorTokens.stroke["default"] */.I6.stroke["default"],u/* .borderRadius.card */.Vq.card,u/* .spacing["8"] */.YK["8"]))},attachmentsWrapper:/*#__PURE__*/(0,i/* .css */.AH)("max-height:260px;padding-right:",u/* .spacing["16"] */.YK["16"],";",m/* .styleUtils.overflowYAuto */.x.overflowYAuto,";"),attachmentCardWrapper:/*#__PURE__*/(0,i/* .css */.AH)(m/* .styleUtils.display.flex */.x.display.flex(),";justify-content:space-between;align-items:center;gap:",u/* .spacing["20"] */.YK["20"],";padding:",u/* .spacing["4"] */.YK["4"]," ",u/* .spacing["12"] */.YK["12"]," ",u/* .spacing["4"] */.YK["4"]," 0;border-radius:",u/* .borderRadius["6"] */.Vq["6"],";button{opacity:0;}&:hover,&:focus-within{background:",u/* .colorTokens.background.hover */.I6.background.hover,";button{opacity:1;}}",u/* .Breakpoint.smallTablet */.EA.smallTablet,"{button{opacity:1;}}"),attachmentCard:/*#__PURE__*/(0,i/* .css */.AH)(m/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",u/* .spacing["8"] */.YK["8"],";overflow:hidden;"),attachmentCardBody:/*#__PURE__*/(0,i/* .css */.AH)(m/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",u/* .spacing["4"] */.YK["4"],";"),attachmentCardTitle:/*#__PURE__*/(0,i/* .css */.AH)(m/* .styleUtils.display.flex */.x.display.flex(),";",p/* .typography.caption */.I.caption("medium"),"    word-break:break-all;"),fileExtension:/*#__PURE__*/(0,i/* .css */.AH)("flex-shrink:0;"),attachmentCardSubtitle:/*#__PURE__*/(0,i/* .css */.AH)(p/* .typography.tiny */.I.tiny("regular")," ",m/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",u/* .spacing["8"] */.YK["8"],";color:",u/* .colorTokens.text.hints */.I6.text.hints,";svg{color:",u/* .colorTokens.icon["default"] */.I6.icon["default"],";}"),uploadButtonWrapper:e=>{var t=e.hasFiles;return/*#__PURE__*/(0,i/* .css */.AH)(t&&(0,i/* .css */.AH)(_(),u/* .spacing["16"] */.YK["16"]))},uploadButton:/*#__PURE__*/(0,i/* .css */.AH)("width:100%;"),fileIcon:/*#__PURE__*/(0,i/* .css */.AH)("flex-shrink:0;color:",u/* .colorTokens.icon["default"] */.I6.icon["default"],";"),removeButton:/*#__PURE__*/(0,i/* .css */.AH)(m/* .styleUtils.crossButton */.x.crossButton,";background:none;transition:none;flex-shrink:0;")};r.d(t,{},{A:A})},75031(e,t,r){/* import */var n=r(52639);/* import */var a=r(12470);/* import */var o=r(12427);/* import */var i=r(46225);/* import */var l=r(76023);/* import */var s=r(17944);/* import */var d=r(19448);/* import */var c=r(3311);/* import */var u=r(74412);/* import */var p=r(57587);/* import */var f=r(75532);/* import */var v=r(34837);/* import */var h=r(67290);/* import */var g=r(42263);var m;var b,_;var y=!!u/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var w=(b=u/* .tutorConfig.settings */.P.settings)===null||b===void 0?void 0:b.chatgpt_key_exist;var x=(m=(_=u/* .tutorConfig.settings */.P.settings)===null||_===void 0?void 0:_.has_image_connector)!==null&&m!==void 0?m:w;var A=e=>{var t=e.field,r=e.fieldState,u=e.label,p=e.size,m=e.helpText,b=e.buttonText,_=b===void 0?(0,a.__)("Upload Media","tutor"):b,w=e.infoText,A=e.onChange,Y=e.generateWithAi,k=Y===void 0?false:Y,I=e.previewImageCss,D=e.loading,C=e.onClickAiButton;var S;var M=(0,s/* .useModal */.h)().showModal;var E=(0,f/* ["default"] */.A)({options:{type:"image",multiple:false},onChange:e=>{if(e&&!Array.isArray(e)){var r=e.id,n=e.url,a=e.title;t.onChange({id:r,url:n,title:a});if(A){A({id:r,url:n,title:a})}}},initialFiles:t.value}),T=E.openMediaLibrary,H=E.resetFiles;var F=(S=t.value)!==null&&S!==void 0?S:null;var O=()=>{T()};var N=()=>{H();t.onChange(null);if(A){A(null)}};var K=()=>{if(!y){M({component:d/* ["default"] */.A,props:{image:v,image2x:h}})}else if(!x){M({component:c/* ["default"] */.A,props:{image:v,image2x:h,isImage:true}})}else{M({component:l/* ["default"] */.A,isMagicAi:true,props:{title:(0,a.__)("AI Studio","tutor"),icon:/*#__PURE__*/(0,n/* .jsx */.Y)(i/* ["default"] */.A,{name:"magicAiColorize",width:24,height:24}),field:t,fieldState:r}});C===null||C===void 0?void 0:C()}};return/*#__PURE__*/(0,n/* .jsx */.Y)(g/* ["default"] */.A,{label:u,field:t,fieldState:r,helpText:m,onClickAiButton:K,generateWithAi:k,children:()=>{return/*#__PURE__*/(0,n/* .jsx */.Y)("div",{children:/*#__PURE__*/(0,n/* .jsx */.Y)(o/* ["default"] */.A,{size:p,value:F,uploadHandler:O,clearHandler:N,buttonText:_,infoText:w,previewImageCss:I,loading:D})})}})};/* export default */const Y=(0,p/* .withVisibilityControl */.M)(A);r.d(t,{},{A:Y})},89665(e,t,r){/* import */var n=r(87385);/* import */var a=r(52639);/* import */var o=r(42771);/* import */var i=r(13448);/* import */var l=r(81547);/* import */var s=r(52874);/* import */var d=r(42263);function c(){var e=(0,n._)(["\n        img {\n          border-color: ",";\n        }\n      "]);c=function t(){return e};return e}function u(){var e=(0,n._)(["\n        outline-color: ",";\n      "]);u=function t(){return e};return e}var p=e=>{var t=e.field,r=e.fieldState,n=e.label,o=e.options,i=o===void 0?[]:o,l=e.disabled;return/*#__PURE__*/(0,a/* .jsx */.Y)(d/* ["default"] */.A,{field:t,fieldState:r,label:n,disabled:l,children:()=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:v.wrapper,children:i.map((e,r)=>/*#__PURE__*/(0,a/* .jsxs */.FD)("button",{type:"button",css:v.item(t.value===e.value),onClick:()=>{t.onChange(e.value)},disabled:l,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("img",{src:e.image,alt:e.label,width:64,height:64}),/*#__PURE__*/(0,a/* .jsx */.Y)("p",{children:e.label})]},r))})}})};/* export default */const f=p;var v={wrapper:/*#__PURE__*/(0,o/* .css */.AH)("display:grid;grid-template-columns:repeat(4,minmax(64px,1fr));gap:",i/* .spacing["12"] */.YK["12"],";margin-top:",i/* .spacing["4"] */.YK["4"],";"),item:e=>/*#__PURE__*/(0,o/* .css */.AH)(s/* .styleUtils.resetButton */.x.resetButton,";display:flex;flex-direction:column;gap:",i/* .spacing["4"] */.YK["4"],";align-items:center;width:100%;cursor:pointer;input{appearance:none;}p{",l/* .typography.small */.I.small(),";width:100%;",s/* .styleUtils.textEllipsis */.x.textEllipsis,";color:",i/* .colorTokens.text.subdued */.I6.text.subdued,";text-align:center;}&:hover,&:focus-visible{",!e&&(0,o/* .css */.AH)(c(),i/* .colorTokens.stroke.hover */.I6.stroke.hover),"}img{border-radius:",i/* .borderRadius["6"] */.Vq["6"],";border:2px solid ",i/* .colorTokens.stroke.border */.I6.stroke.border,";outline:2px solid transparent;outline-offset:2px;transition:border-color 0.3s ease;",e&&(0,o/* .css */.AH)(u(),i/* .colorTokens.stroke.magicAi */.I6.stroke.magicAi),"}")};r.d(t,{},{A:f})},6977(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(87385);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(42771);/* import */var c=r(13448);/* import */var u=r(81547);/* import */var p=r(57587);/* import */var f=r(52874);/* import */var v=r(42263);function h(){var e=(0,i._)(["\n      border: 1px solid ",";\n      border-radius: ",";\n      box-shadow: ",";\n      background-color: ",";\n    "]);h=function t(){return e};return e}function g(){var e=(0,i._)(["\n      border-color: ",";\n      background-color: ",";\n    "]);g=function t(){return e};return e}function m(){var e=(0,i._)(["\n        border-color: ",";\n      "]);m=function t(){return e};return e}function b(){var e=(0,i._)(["\n          padding-",": ",";\n        "]);b=function t(){return e};return e}function _(){var e=(0,i._)(["\n            padding-",": ",";\n          "]);_=function t(){return e};return e}function y(){var e=(0,i._)(["\n          font-size: ",";\n          font-weight: ",";\n          height: 34px;\n          ",";\n        "]);y=function t(){return e};return e}function w(){var e=(0,i._)(["\n            padding-",": ",";\n          "]);w=function t(){return e};return e}function x(){var e=(0,i._)(["\n          font-size: ",";\n          height: 32px;\n          ",";\n        "]);x=function t(){return e};return e}function A(){var e=(0,i._)(["\n      ","\n    "]);A=function t(){return e};return e}function Y(){var e=(0,i._)(["\n      min-width: 32px;\n      height: 32px;\n      padding-inline: ",";\n    "]);Y=function t(){return e};return e}function k(){var e=(0,i._)(["\n      border-right: 1px solid ",";\n    "]);k=function t(){return e};return e}function I(){var e=(0,i._)(["\n      ","\n    "]);I=function t(){return e};return e}function D(){var e=(0,i._)(["\n      height: 32px;\n      min-width: 32px;\n      padding-inline: ",";\n    "]);D=function t(){return e};return e}function C(){var e=(0,i._)(["\n      border-left: 1px solid ",";\n    "]);C=function t(){return e};return e}var S=e=>{var t=e.label,r=e.content,i=e.contentPosition,d=i===void 0?"left":i,c=e.showVerticalBar,u=c===void 0?true:c,p=e.size,f=p===void 0?"regular":p,h=e.type,g=h===void 0?"text":h,m=e.field,b=e.fieldState,_=e.disabled,y=e.readOnly,w=e.loading,x=e.placeholder,A=e.helpText,Y=e.onChange,k=e.onKeyDown,I=e.isHidden,D=e.wrapperCss,C=e.contentCss,S=e.formFieldWrapperCss,M=e.inputContainerCss,T=e.removeBorder,H=T===void 0?false:T,F=e.selectOnFocus,O=F===void 0?false:F,N=e.isInlineLabel,K=N===void 0?false:N;var P=(0,s.useRef)(null);return/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{label:t,field:m,fieldState:b,disabled:_,readOnly:y,loading:w,placeholder:x,helpText:A,isHidden:I,removeBorder:H,isInlineLabel:K,wrapperCss:S,inputContainerCss:M,children:e=>{var t;var i=e.css,s=(0,o._)(e,["css"]);return/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:[E.inputWrapper(!!b.error,H),D],children:[d==="left"&&/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:[E.inputLeftContent(u,f),C],children:r}),/*#__PURE__*/(0,l/* .jsx */.Y)("input",(0,a._)((0,n._)({},m,s),{type:"text",value:(t=m.value)!==null&&t!==void 0?t:"",onChange:e=>{var t=g==="number"?e.target.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1"):e.target.value;m.onChange(t);if(Y){Y(t)}},onKeyDown:e=>k===null||k===void 0?void 0:k(e.key),css:[i,E.input(d,u,f)],autoComplete:"off",ref:e=>{m.ref(e);// @ts-ignore
P.current=e;// this is not ideal but it is the only way to set ref to the input element
},onFocus:()=>{if(!O||!P.current){return}P.current.select()},"data-input":true})),d==="right"&&/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:[E.inputRightContent(u,f),C],children:r})]})}})};/* export default */const M=(0,p/* .withVisibilityControl */.M)(S);var E={inputWrapper:(e,t)=>/*#__PURE__*/(0,d/* .css */.AH)("display:flex;align-items:center;",!t&&(0,d/* .css */.AH)(h(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"],c/* .borderRadius["6"] */.Vq["6"],c/* .shadow.input */.r7.input,c/* .colorTokens.background.white */.I6.background.white)," ",e&&(0,d/* .css */.AH)(g(),c/* .colorTokens.stroke.danger */.I6.stroke.danger,c/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail),";&:focus-within{",f/* .styleUtils.inputFocus */.x.inputFocus,";",e&&(0,d/* .css */.AH)(m(),c/* .colorTokens.stroke.danger */.I6.stroke.danger),"}"),input:(e,t,r)=>/*#__PURE__*/(0,d/* .css */.AH)("&.tutor-input-field:not(textarea){",u/* .typography.body */.I.body(),";border:none;box-shadow:none;background-color:transparent;padding-",e,":0;",t&&(0,d/* .css */.AH)(b(),e,c/* .spacing["10"] */.YK["10"]),";",r==="large"&&(0,d/* .css */.AH)(y(),c/* .fontSize["24"] */.J["24"],c/* .fontWeight.medium */.Wy.medium,t&&(0,d/* .css */.AH)(_(),e,c/* .spacing["12"] */.YK["12"]))," ",r==="small"&&(0,d/* .css */.AH)(x(),c/* .fontSize["16"] */.J["16"],t&&(0,d/* .css */.AH)(w(),e,c/* .spacing["4"] */.YK["4"])),"  \n      &:focus{box-shadow:none;outline:none;}}"),inputLeftContent:(e,t)=>/*#__PURE__*/(0,d/* .css */.AH)(u/* .typography.small */.I.small()," ",f/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",c/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",c/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,d/* .css */.AH)(A(),u/* .typography.body */.I.body())," ",t==="small"&&(0,d/* .css */.AH)(Y(),c/* .spacing["4"] */.YK["4"])," ",e&&(0,d/* .css */.AH)(k(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"])),inputRightContent:(e,t)=>/*#__PURE__*/(0,d/* .css */.AH)(u/* .typography.small */.I.small()," ",f/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",c/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",c/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,d/* .css */.AH)(I(),u/* .typography.body */.I.body())," ",t==="small"&&(0,d/* .css */.AH)(D(),c/* .spacing["4"] */.YK["4"])," ",e&&(0,d/* .css */.AH)(C(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"]))};r.d(t,{},{A:M})},15402(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(86686);/* import */var l=r(87385);/* import */var s=r(52639);/* import */var d=r(41594);/* import */var c=r(42771);/* import */var u=r(46225);/* import */var p=r(13448);/* import */var f=r(81547);/* import */var v=r(59189);/* import */var h=r(31569);/* import */var g=r(21678);/* import */var m=r(52874);/* import */var b=r(42263);function _(){var e=(0,l._)(["\n      border: 1px solid ",";\n      border-radius: ",";\n      box-shadow: ",";\n      background-color: ",";\n    "]);_=function t(){return e};return e}function y(){var e=(0,l._)(["\n      border-color: ",";\n      background-color: ",";\n    "]);y=function t(){return e};return e}function w(){var e=(0,l._)(["\n        border-color: ",";\n      "]);w=function t(){return e};return e}function x(){var e=(0,l._)(["\n          padding-",": ",";\n        "]);x=function t(){return e};return e}function A(){var e=(0,l._)(["\n              padding-",": ",";\n            "]);A=function t(){return e};return e}function Y(){var e=(0,l._)(["\n        font-size: ",";\n        font-weight: ",";\n        height: 34px;\n        ",";\n      "]);Y=function t(){return e};return e}function k(){var e=(0,l._)(["\n          padding-",": ",";\n        "]);k=function t(){return e};return e}function I(){var e=(0,l._)(["\n        height: 32px;\n        ",";\n      "]);I=function t(){return e};return e}function D(){var e=(0,l._)(["\n      min-width: 200px;\n    "]);D=function t(){return e};return e}function C(){var e=(0,l._)(["\n      background-color: ",";\n      position: relative;\n\n      &::before {\n        content: '';\n        position: absolute;\n        top: 0;\n        left: 0;\n        width: 3px;\n        height: 100%;\n        background-color: ",";\n        border-radius: 0 "," "," 0;\n      }\n    "]);C=function t(){return e};return e}function S(){var e=(0,l._)(["\n      ","\n    "]);S=function t(){return e};return e}function M(){var e=(0,l._)(["\n      min-width: 40px;\n      height: 32px;\n      padding-inline: ",";\n    "]);M=function t(){return e};return e}function E(){var e=(0,l._)(["\n      border-right: 1px solid ",";\n    "]);E=function t(){return e};return e}function T(){var e=(0,l._)(["\n      ","\n    "]);T=function t(){return e};return e}function H(){var e=(0,l._)(["\n      min-width: 40px;\n      height: 32px;\n      padding-inline: ",";\n    "]);H=function t(){return e};return e}function F(){var e=(0,l._)(["\n      border-left: 1px solid ",";\n    "]);F=function t(){return e};return e}var O=e=>{var t=e.field,r=e.fieldState,l=e.content,c=e.contentPosition,p=c===void 0?"left":c,f=e.showVerticalBar,m=f===void 0?true:f,_=e.type,y=_===void 0?"text":_,w=e.size,x=w===void 0?"regular":w,A=e.label,Y=e.placeholder,k=Y===void 0?"":Y,I=e.disabled,D=e.readOnly,C=e.loading,S=e.helpText,M=e.removeOptionsMinWidth,E=M===void 0?true:M,T=e.onChange,H=e.presetOptions,F=H===void 0?[]:H,O=e.selectOnFocus,N=O===void 0?false:O,P=e.wrapperCss,W=e.contentCss,L=e.formFieldWrapperCss,R=e.removeBorder,B=R===void 0?false:R;var z;var U=(z=t.value)!==null&&z!==void 0?z:"";var j=(0,d.useRef)(null);var q=(0,d.useRef)(null);var V=(0,i._)((0,d.useState)(false),2),G=V[0],Q=V[1];return/*#__PURE__*/(0,s/* .jsx */.Y)(b/* ["default"] */.A,{fieldState:r,field:t,label:A,disabled:I,readOnly:D,loading:C,helpText:S,removeBorder:B,wrapperCss:L,placeholder:k,children:e=>{var i=e.css,d=(0,o._)(e,["css"]);return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:[K.inputWrapper(!!r.error,B),P],ref:q,children:[l&&p==="left"&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:[K.inputLeftContent(m,x),W],children:l}),/*#__PURE__*/(0,s/* .jsx */.Y)("input",(0,a._)((0,n._)({},d),{css:[i,K.input(p,m,x)],onClick:()=>Q(true),autoComplete:"off",readOnly:D,ref:e=>{t.ref(e);// @ts-ignore
j.current=e;// this is not ideal but it is the only way to set ref to the input element
},onFocus:()=>{if(!N||!j.current){return}j.current.select()},value:U,onChange:e=>{var r=y==="number"?e.target.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1"):e.target.value;t.onChange(r);if(T){T(r)}},"data-input":true})),l&&p==="right"&&/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:K.inputRightContent(m,x),children:l})]}),/*#__PURE__*/(0,s/* .jsx */.Y)(v/* ["default"] */.A,{when:F.length>0,children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{triggerRef:q,isOpen:G,closePopover:()=>Q(false),animationType:h/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,s/* .jsx */.Y)("ul",{css:[K.options(E)],children:F.map(e=>/*#__PURE__*/(0,s/* .jsx */.Y)("li",{css:K.optionItem({isSelected:e.value===t.value}),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("button",{type:"button",css:K.label,onClick:()=>{t.onChange(e.value);T===null||T===void 0?void 0:T(e.value);Q(false)},children:[/*#__PURE__*/(0,s/* .jsx */.Y)(v/* ["default"] */.A,{when:e.icon,children:/*#__PURE__*/(0,s/* .jsx */.Y)(u/* ["default"] */.A,{name:e.icon,width:32,height:32})}),/*#__PURE__*/(0,s/* .jsx */.Y)("span",{children:e.label})]})},String(e.value)))})})})]})}})};/* export default */const N=O;var K={mainWrapper:/*#__PURE__*/(0,c/* .css */.AH)("width:100%;"),inputWrapper:(e,t)=>/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;",!t&&(0,c/* .css */.AH)(_(),p/* .colorTokens.stroke["default"] */.I6.stroke["default"],p/* .borderRadius["6"] */.Vq["6"],p/* .shadow.input */.r7.input,p/* .colorTokens.background.white */.I6.background.white)," ",e&&(0,c/* .css */.AH)(y(),p/* .colorTokens.stroke.danger */.I6.stroke.danger,p/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail),";&:focus-within{",m/* .styleUtils.inputFocus */.x.inputFocus,";",e&&(0,c/* .css */.AH)(w(),p/* .colorTokens.stroke.danger */.I6.stroke.danger),"}"),input:(e,t,r)=>/*#__PURE__*/(0,c/* .css */.AH)("&.tutor-input-field:not(textarea){",f/* .typography.body */.I.body(),";border:none;box-shadow:none;background-color:transparent;","padding-".concat(e),":0;",t&&(0,c/* .css */.AH)(x(),e,p/* .spacing["10"] */.YK["10"]),";",r==="large"&&(0,c/* .css */.AH)(Y(),p/* .fontSize["24"] */.J["24"],p/* .fontWeight.medium */.Wy.medium,t&&(0,c/* .css */.AH)(A(),e,p/* .spacing["12"] */.YK["12"]))," ",r==="small"&&(0,c/* .css */.AH)(I(),t&&(0,c/* .css */.AH)(k(),e,p/* .spacing["4"] */.YK["4"])),"      &:focus{box-shadow:none;outline:none;}}"),label:/*#__PURE__*/(0,c/* .css */.AH)(m/* .styleUtils.resetButton */.x.resetButton,";width:100%;height:100%;display:flex;align-items:center;gap:",p/* .spacing["8"] */.YK["8"],";margin:0 ",p/* .spacing["12"] */.YK["12"],";padding:",p/* .spacing["6"] */.YK["6"]," 0;text-align:left;line-height:",p/* .lineHeight["24"] */.K_["24"],";word-break:break-all;cursor:pointer;span{flex-shrink:0;}"),options:e=>/*#__PURE__*/(0,c/* .css */.AH)("z-index:",p/* .zIndex.dropdown */.fE.dropdown,";background-color:",p/* .colorTokens.background.white */.I6.background.white,";list-style-type:none;box-shadow:",p/* .shadow.popover */.r7.popover,";padding:",p/* .spacing["4"] */.YK["4"]," 0;margin:0;max-height:500px;border-radius:",p/* .borderRadius["6"] */.Vq["6"],";",m/* .styleUtils.overflowYAuto */.x.overflowYAuto,";",!e&&(0,c/* .css */.AH)(D())),optionItem:e=>{var t=e.isSelected,r=t===void 0?false:t;return/*#__PURE__*/(0,c/* .css */.AH)(f/* .typography.body */.I.body(),";min-height:36px;height:100%;width:100%;display:flex;align-items:center;transition:background-color 0.3s ease-in-out;cursor:pointer;&:hover{background-color:",p/* .colorTokens.background.hover */.I6.background.hover,";}",r&&(0,c/* .css */.AH)(C(),p/* .colorTokens.background.active */.I6.background.active,p/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],p/* .borderRadius["6"] */.Vq["6"],p/* .borderRadius["6"] */.Vq["6"]))},inputLeftContent:(e,t)=>/*#__PURE__*/(0,c/* .css */.AH)(f/* .typography.small */.I.small()," ",m/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",p/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",p/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,c/* .css */.AH)(S(),f/* .typography.body */.I.body())," ",t==="small"&&(0,c/* .css */.AH)(M(),p/* .spacing["6"] */.YK["6"])," ",e&&(0,c/* .css */.AH)(E(),p/* .colorTokens.stroke["default"] */.I6.stroke["default"])),inputRightContent:(e,t)=>/*#__PURE__*/(0,c/* .css */.AH)(f/* .typography.small */.I.small()," ",m/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",p/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",p/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,c/* .css */.AH)(T(),f/* .typography.body */.I.body())," ",t==="small"&&(0,c/* .css */.AH)(H(),p/* .spacing["6"] */.YK["6"])," ",e&&(0,c/* .css */.AH)(F(),p/* .colorTokens.stroke["default"] */.I6.stroke["default"]))};r.d(t,{},{A:N})},33552(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(52639);/* import */var l=r(42771);/* import */var s=r(19897);/* import */var d=r(13448);/* import */var c=r(81547);/* import */var u=r(42263);var p=e=>{var t=e.field,r=e.fieldState,l=e.label,d=e.options,c=d===void 0?[]:d,p=e.disabled,f=e.wrapperCss,h=e.onSelect,g=e.onSelectRender;return/*#__PURE__*/(0,i/* .jsx */.Y)(u/* ["default"] */.A,{field:t,fieldState:r,label:l,disabled:p,children:e=>{var r=e.css,l=(0,o._)(e,["css"]);return/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:f,children:c.map((e,o)=>/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,i/* .jsx */.Y)(s/* ["default"] */.A,(0,a._)((0,n._)({},l),{inputCss:r,value:e.value,label:e.label,disabled:e.disabled||p,labelCss:e.labelCss,checked:t.value===e.value,description:e.description,onChange:()=>{t.onChange(e.value);if(h){h(e)}}})),g&&t.value===e.value&&g(e),e.legend&&/*#__PURE__*/(0,i/* .jsx */.Y)("span",{css:v.radioLegend,children:e.legend})]},o))})}})};/* export default */const f=p;var v={radioLegend:/*#__PURE__*/(0,l/* .css */.AH)("margin-left:",d/* .spacing["28"] */.YK["28"],";",c/* .typography.body */.I.body(),";color:",d/* .colorTokens.text.subdued */.I6.text.subdued,";")};r.d(t,{},{A:f})},15314(e,t,r){/* import */var n=r(86686);/* import */var a=r(87385);/* import */var o=r(52639);/* import */var i=r(41594);/* import */var l=r(42771);/* import */var s=r(13448);/* import */var d=r(81547);/* import */var c=r(44486);/* import */var u=r(52874);/* import */var p=r(77794);/* import */var f=r(42263);function v(){var e=(0,a._)(["\n      border: 1px solid ",";\n      border-radius: ",";\n      padding: "," "," "," ",";\n    "]);v=function t(){return e};return e}function h(){var e=(0,a._)(["\n      background: ",";\n    "]);h=function t(){return e};return e}function g(e,t,r,n){if(!t.current){return 0}var a=t.current.getBoundingClientRect();var o=a.width;var i=e-a.left;var l=Math.max(0,Math.min(i,o));var s=l/o*100;var d=Math.floor(r+s/100*(n-r));return d}var m=e=>{var t=e.field,r=e.fieldState,a=e.label,l=e.min,s=l===void 0?0:l,d=e.max,u=d===void 0?100:d,v=e.isMagicAi,h=v===void 0?false:v,m=e.hasBorder,b=m===void 0?false:m;var y;var w=(0,i.useRef)(null);var x=(0,n._)((0,i.useState)((y=t.value)!==null&&y!==void 0?y:0),2),A=x[0],Y=x[1];var k=(0,i.useRef)(null);var I=(0,i.useRef)(null);var D=(0,c/* .useDebounce */.d)(A);(0,i.useEffect)(()=>{t.onChange(D);// eslint-disable-next-line react-hooks/exhaustive-deps
},[D,t.onChange]);(0,i.useEffect)(()=>{var e=false;var t=t=>{if(t.target!==I.current){return}e=true;document.body.style.userSelect="none"};var r=t=>{if(!e||!k.current){return}Y(g(t.clientX,k,s,u))};var n=()=>{e=false;document.body.style.userSelect="auto"};window.addEventListener("mousedown",t);window.addEventListener("mousemove",r);window.addEventListener("mouseup",n);return()=>{window.removeEventListener("mousedown",t);window.removeEventListener("mousemove",r);window.removeEventListener("mouseup",n)}},[s,u]);var C=(0,i.useMemo)(()=>{return Math.floor((A-s)/(u-s)*100)},[A,s,u]);return/*#__PURE__*/(0,o/* .jsx */.Y)(f/* ["default"] */.A,{field:t,fieldState:r,label:a,isMagicAi:h,children:()=>/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:_.wrapper(b),children:[/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:_.track,ref:k,onKeyDown:p/* .noop */.lQ,onClick:e=>{Y(g(e.clientX,k,s,u))},children:[/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:_.fill,style:{width:"".concat(C,"%")}}),/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:_.thumb(h),style:{left:"".concat(C,"%")},ref:I})]}),/*#__PURE__*/(0,o/* .jsx */.Y)("input",{type:"text",css:_.input,value:String(A),onChange:e=>{Y(Number(e.target.value))},ref:w,onFocus:()=>{var e;(e=w.current)===null||e===void 0?void 0:e.select()}})]})})};/* export default */const b=m;var _={wrapper:e=>/*#__PURE__*/(0,l/* .css */.AH)("display:grid;grid-template-columns:1fr 45px;gap:",s/* .spacing["20"] */.YK["20"],";align-items:center;",e&&(0,l/* .css */.AH)(v(),s/* .colorTokens.stroke.disable */.I6.stroke.disable,s/* .borderRadius["6"] */.Vq["6"],s/* .spacing["12"] */.YK["12"],s/* .spacing["10"] */.YK["10"],s/* .spacing["12"] */.YK["12"],s/* .spacing["16"] */.YK["16"])),track:/*#__PURE__*/(0,l/* .css */.AH)("position:relative;height:4px;background-color:",s/* .colorTokens.bg.gray20 */.I6.bg.gray20,";border-radius:",s/* .borderRadius["50"] */.Vq["50"],";width:100%;flex-shrink:0;cursor:pointer;"),fill:/*#__PURE__*/(0,l/* .css */.AH)("position:absolute;left:0;top:0;height:100%;background:",s/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1,";width:50%;border-radius:",s/* .borderRadius["50"] */.Vq["50"],";"),thumb:e=>/*#__PURE__*/(0,l/* .css */.AH)("position:absolute;top:50%;transform:translate(-50%,-50%);width:20px;height:20px;border-radius:",s/* .borderRadius.circle */.Vq.circle,";&::before{content:'';position:absolute;top:50%;left:50%;width:8px;height:8px;transform:translate(-50%,-50%);border-radius:",s/* .borderRadius.circle */.Vq.circle,";background-color:",s/* .colorTokens.background.white */.I6.background.white,";cursor:pointer;}",e&&(0,l/* .css */.AH)(h(),s/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1)),input:/*#__PURE__*/(0,l/* .css */.AH)(d/* .typography.caption */.I.caption("medium"),";height:32px;border:1px solid ",s/* .colorTokens.stroke.border */.I6.stroke.border,";border-radius:",s/* .borderRadius["6"] */.Vq["6"],";text-align:center;color:",s/* .colorTokens.text.primary */.I6.text.primary,";&:focus-visible{",u/* .styleUtils.inputFocus */.x.inputFocus,";}")};r.d(t,{},{A:b})},87797(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(86686);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(42771);/* import */var c=r(12470);/* import */var u=r(59203);/* import */var p=r(33769);/* import */var f=r(51903);/* import */var v=r(90929);/* import */var h=r(25074);/* import */var g=r(46225);/* import */var m=r(19393);/* import */var b=r(13448);/* import */var _=r(81547);/* import */var y=r(31569);/* import */var w=r(27630);/* import */var x=r(21678);/* import */var A=r(52874);/* import */var Y=r(42263);var k=e=>{var t=e.label,r=e.field,d=e.fieldState,b=e.interval,_=b===void 0?30:b,k=e.disabled,I=e.loading,C=e.placeholder,S=e.helpText,M=e.isClearable,E=M===void 0?true:M;var T=(0,i._)((0,s.useState)(false),2),H=T[0],F=T[1];var O=(0,s.useRef)(null);var N=(0,s.useRef)(null);var K=(0,s.useMemo)(()=>{var e=(0,u/* .setMinutes */.g)((0,p/* .setHours */.a)(new Date,0),0);var t=(0,u/* .setMinutes */.g)((0,p/* .setHours */.a)(new Date,23),59);var r=(0,f/* .eachMinuteOfInterval */.G)({start:e,end:t},{step:_});return r.map(e=>(0,v/* .format */.GP)(e,m/* .DateFormats.hoursMinutes */.UA.hoursMinutes))},[_]);var P=(0,w/* .useSelectKeyboardNavigation */.v)({options:K.map(e=>({label:e,value:e})),isOpen:H,selectedValue:r.value,onSelect:e=>{r.onChange(e.value);F(false)},onClose:()=>F(false)}),W=P.activeIndex,L=P.setActiveIndex;(0,s.useEffect)(()=>{if(H&&W>=0&&N.current){N.current.scrollIntoView({block:"nearest",behavior:"smooth"})}},[H,W]);return/*#__PURE__*/(0,l/* .jsx */.Y)(Y/* ["default"] */.A,{label:t,field:r,fieldState:d,disabled:k,loading:I,placeholder:C,helpText:S,children:e=>{var t;var i=e.css,s=(0,o._)(e,["css"]);return/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:D.wrapper,ref:O,children:[/*#__PURE__*/(0,l/* .jsx */.Y)("input",(0,a._)((0,n._)({},s),{ref:r.ref,css:[i,D.input],type:"text",onClick:e=>{e.stopPropagation();F(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();F(e=>!e)}if(e.key==="Tab"){F(false)}},value:(t=r.value)!==null&&t!==void 0?t:"",onChange:e=>{var t=e.target.value;r.onChange(t)},autoComplete:"off","data-input":true})),/*#__PURE__*/(0,l/* .jsx */.Y)(g/* ["default"] */.A,{name:"clock",width:32,height:32,style:D.icon}),E&&r.value&&/*#__PURE__*/(0,l/* .jsx */.Y)(h/* ["default"] */.A,{isIconOnly:true,"aria-label":(0,c.__)("Clear","tutor"),size:"small",variant:"text",buttonCss:A/* .styleUtils.inputClearButton */.x.inputClearButton,onClick:()=>r.onChange(""),icon:/*#__PURE__*/(0,l/* .jsx */.Y)(g/* ["default"] */.A,{name:"times",width:12,height:12})})]}),/*#__PURE__*/(0,l/* .jsx */.Y)(x/* ["default"] */.A,{triggerRef:O,isOpen:H,closePopover:()=>F(false),animationType:y/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,l/* .jsx */.Y)("ul",{css:D.list,children:K.map((e,t)=>{return/*#__PURE__*/(0,l/* .jsx */.Y)("li",{css:D.listItem,ref:W===t?N:null,"data-active":W===t,children:/*#__PURE__*/(0,l/* .jsx */.Y)("button",{type:"button",css:D.itemButton,onClick:()=>{r.onChange(e);F(false)},onMouseOver:()=>L(t),onMouseLeave:()=>t!==W&&L(-1),onFocus:()=>L(t),children:e})},t)})})})]})}})};/* export default */const I=k;var D={wrapper:/*#__PURE__*/(0,d/* .css */.AH)("position:relative;&:hover,&:focus-within{& > button{opacity:1;}}"),input:/*#__PURE__*/(0,d/* .css */.AH)("&[data-input]{padding-left:",b/* .spacing["40"] */.YK["40"],";}"),icon:/*#__PURE__*/(0,d/* .css */.AH)("position:absolute;top:50%;left:",b/* .spacing["8"] */.YK["8"],";transform:translateY(-50%);color:",b/* .colorTokens.icon["default"] */.I6.icon["default"],";"),list:/*#__PURE__*/(0,d/* .css */.AH)("height:380px;list-style:none;padding:0;margin:0;",A/* .styleUtils.overflowYAuto */.x.overflowYAuto,";"),listItem:/*#__PURE__*/(0,d/* .css */.AH)("width:100%;height:40px;cursor:pointer;display:flex;align-items:center;transition:background-color 0.3s ease-in-out;&[data-active='true']{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}:hover{background-color:",b/* .colorTokens.background.hover */.I6.background.hover,";}"),itemButton:/*#__PURE__*/(0,d/* .css */.AH)(A/* .styleUtils.resetButton */.x.resetButton,";",_/* .typography.body */.I.body(),";margin:",b/* .spacing["4"] */.YK["4"]," ",b/* .spacing["12"] */.YK["12"],";width:100%;height:100%;&:focus,&:active,&:hover{background:none;color:",b/* .colorTokens.text.primary */.I6.text.primary,";}")};r.d(t,{},{A:I})},32608(e,t,r){// EXPORTS
r.d(t,{A:()=>/* binding */et});// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_async_to_generator.js
var n=r(17190);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread.js
var a=r(73229);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread_props.js
var o=r(65880);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_sliced_to_array.js
var i=r(86686);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_tagged_template_literal.js
var l=r(87385);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js
var s=r(52639);// EXTERNAL MODULE: external "React"
var d=r(41594);// EXTERNAL MODULE: ./node_modules/.pnpm/react-hook-form@7.91.0_@types+react@18.3.1_react@18.3.1/node_modules/react-hook-form/dist/index.esm.mjs
var c=r(4688);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/dist/emotion-react.browser.esm.js
var u=r(42771);// EXTERNAL MODULE: external "wp.i18n"
var p=r(12470);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Button.tsx
var f=r(25074);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/ImageInput.tsx
var v=r(12427);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/LoadingSpinner.tsx
var h=r(56705);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/SVGIcon.tsx
var g=r(46225);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/config.ts
var m=r(74412);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/constants.ts
var b=r(19393);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/styles.ts
var _=r(13448);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/typography.ts
var y=r(81547);// EXTERNAL MODULE: ./assets/src/js/v3/shared/controls/Show.tsx
var w=r(59189);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hoc/withVisibilityControl.tsx
var x=r(57587);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useAnimation.tsx
var A=r(31569);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useFormWithGlobalError.ts
var Y=r(34092);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/usePortalPopover.tsx
var k=r(84206);// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useWpMedia.ts
var I=r(75532);// EXTERNAL MODULE: ./assets/src/js/v3/shared/molecules/Popover.tsx
var D=r(21678);// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useMutation.js
var C=r(32047);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/api.ts
var S=r(77239);// EXTERNAL MODULE: ./assets/core/ts/utils/endpoints.ts
var M=r(94812);// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/video.ts
var E=e=>{return S/* .wpAjaxInstance.post */.b.post(M/* ["default"].TUTOR_YOUTUBE_VIDEO_DURATION */.A.TUTOR_YOUTUBE_VIDEO_DURATION,{video_id:e})};var T=()=>{return(0,C/* .useMutation */.n)({mutationFn:E})};// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/style-utils.ts
var H=r(52874);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/util.ts + 4 modules
var F=r(77794);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/validation.ts
var O=r(18528);// CONCATENATED MODULE: ./assets/src/js/v3/shared/utils/video.ts
function N(e){return(0,n._)(function*(){var t=e.match(b/* .VideoRegex.VIMEO */.j8.VIMEO);var r=t?t[5]:null;if(!r){return null}var n="https://vimeo.com/api/v2/video/".concat(r,".json");try{var a;var o=yield fetch(n);if(!o.ok){throw new Error((0,p.__)("Failed to fetch the video data","tutor"))}var i=yield o.json();var l=Number((a=i[0])===null||a===void 0?void 0:a.duration);return Number.isFinite(l)?l:null}catch(e){// eslint-disable-next-line no-console
console.error("Error fetching video duration:",e);return null}})()}var K=e=>(0,n._)(function*(){var t=document.createElement("video");t.src=e;t.preload="metadata";return new Promise(e=>{t.onloadedmetadata=()=>{e(t.duration);t.remove()};t.onerror=()=>{e(null);t.remove()}})})();var P=e=>{var t=e.match(/PT(\d+H)?(\d+M)?(\d+S)?/);if(!t){return 0}var r=t[1]?Number(t[1].replace("H","")):0;var n=t[2]?Number(t[2].replace("M","")):0;var a=t[3]?Number(t[3].replace("S","")):0;return r*3600+n*60+a};/**
 * Generates a thumbnail from different video sources
 * @param {string} source - Video source type ('youtube', 'vimeo', 'external_url', 'html5')
 * @param {string} url - Video URL
 * @returns {Promise<string>} - Base64 encoded thumbnail image
 */var W=(e,t)=>(0,n._)(function*(){if(e==="youtube"){var r=t.match(b/* .VideoRegex.YOUTUBE */.j8.YOUTUBE);var n=r&&r[7].length===11?r[7]:"";return"https://img.youtube.com/vi/".concat(n,"/maxresdefault.jpg")}if(e==="vimeo"){try{var a;var o=t.match(b/* .VideoRegex.VIMEO */.j8.VIMEO);var i=o?o[5]:null;if(!i){throw new Error("Invalid Vimeo URL")}var l=yield fetch("https://vimeo.com/api/v2/video/".concat(i,".json"));if(!l.ok){throw new Error("Failed to fetch Vimeo video data")}var s=yield l.json();var d=(a=s[0])===null||a===void 0?void 0:a.thumbnail_large;if(!d){throw new Error("Vimeo thumbnail not found")}return d}catch(e){throw new Error("Failed to get Vimeo thumbnail. Error: ".concat(e))}}if(e==="external_url"||e==="html5"){return new Promise((e,r)=>{try{// Create video element
    var n=document.createElement("video");n.muted=true;n.style.cssText="position: fixed; left: 0; top: 0; width: 1px; height: 1px; object-fit: contain; z-index: -1;";n.crossOrigin="Anonymous";// Create canvas element
    var a=document.createElement("canvas");// Track loading states
    var o=false;var i=false;var l=false;var s=false;var d=()=>{n.src="";n.remove();a.remove();clearTimeout(u)};var c=()=>{if(o&&i&&l&&s){try{a.height=n.videoHeight;a.width=n.videoWidth;var t=a.getContext("2d");if(!t){throw new Error((0,p.__)("Failed to get canvas context","tutor"))}t.drawImage(n,0,0);var c=a.toDataURL("image/png");d();e(c)}catch(e){d();var u=e instanceof Error?e.message:(0,p.__)("Unknown error occurred","tutor");r(new Error("Thumbnail generation failed: ".concat(u)))}}};// Setup event listeners
    n.addEventListener("loadedmetadata",()=>{o=true;if(!n.currentTime||n.currentTime<2){n.currentTime=2;// Take snapshot at 2 seconds
    }});n.addEventListener("loadeddata",()=>{i=true;c()});n.addEventListener("suspend",()=>{l=true;c()});n.addEventListener("seeked",()=>{s=true;c()});n.addEventListener("error",e=>{d();r(new Error("Video loading failed: ".concat(e.message)))});// Set timeout
    // 30 seconds is a reasonable maximum time to wait for video metadata and frame capture
    var u=setTimeout(()=>{d();r(new Error((0,p.__)("Thumbnail generation timed out","tutor")))},3e4);// Add elements to DOM
    document.body.appendChild(n);document.body.appendChild(a);// Start loading the video
    n.src=t}catch(e){var f=e instanceof Error?e.message:"Unknown error occurred";r(new Error("Thumbnail generation failed: ".concat(f)))}})}throw new Error((0,p.__)("Unsupported video source","tutor"))})();// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormFieldWrapper.tsx
var L=r(42263);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormSelectInput.tsx
var R=r(99864);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/fields/FormTextareaInput.tsx
var B=r(74054);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormVideoInput.tsx
function z(){var e=(0,l._)(["\n      background-color: ",";\n    "]);z=function t(){return e};return e}function U(){var e=(0,l._)(["\n      ",";\n    "]);U=function t(){return e};return e}var j=m/* .tutorConfig.supported_video_sources */.P.supported_video_sources||[];var q=j.filter(e=>e.value!=="html5");var V=j.map(e=>e.value);var G=["vimeo","youtube","html5"];var Q={youtube:(0,p.__)("Paste YouTube Video URL","tutor"),vimeo:(0,p.__)("Paste Vimeo Video URL","tutor"),external_url:(0,p.__)("Paste External Video URL","tutor"),shortcode:(0,p.__)("Paste Video Shortcode","tutor"),embedded:(0,p.__)("Paste Embedded Video Code","tutor")};var $={youtube:"youtube",vimeo:"vimeo",shortcode:"shortcode",embedded:"coding"};var Z=(e,t)=>{var r={source:"",source_video_id:"",poster:"",poster_url:"",source_html5:"",source_external_url:"",source_shortcode:"",source_youtube:"",source_vimeo:"",source_embedded:""};return e?(0,a._)({},e,t):(0,a._)({},r,t)};var X={youtube:e=>{var t=e.match(b/* .VideoRegex.YOUTUBE */.j8.YOUTUBE);return t&&t[7].length===11?t[7]:null},vimeo:e=>{var t=e.match(b/* .VideoRegex.VIMEO */.j8.VIMEO);return(t===null||t===void 0?void 0:t[5])||null},shortcode:e=>{return e.match(b/* .VideoRegex.SHORTCODE */.j8.SHORTCODE)?e:null},url:e=>{return e.match(b/* .VideoRegex.EXTERNAL_URL */.j8.EXTERNAL_URL)?e:null}};var J=e=>{var t=e.source,r=e.url,a=e.getYouTubeVideoDurationMutation;return(0,n._)(function*(){try{var e=0;switch(t){case"vimeo":var n;e=(n=yield N(r))!==null&&n!==void 0?n:0;break;case"html5":case"external_url":var o;e=(o=yield K(r))!==null&&o!==void 0?o:0;break;case"youtube":{var i=X.youtube(r);if(i){var l=yield a.mutateAsync(i);e=P(l.data.duration)}break}}if(e){var s=(0,F/* .covertSecondsToHMS */.uu)(Math.floor(e));return s}return null}catch(e){// eslint-disable-next-line no-console
console.error("Error getting video duration:",e);return null}})()};var ee=e=>{var t=e.field,r=e.fieldState,l=e.label,b=e.helpText,_=e.buttonText,y=_===void 0?(0,p.__)("Upload Media","tutor"):_,x=e.infoText,C=e.onChange,S=e.supportedFormats,M=e.loading,E=e.onGetDuration;var z,U,ee;var et=(0,Y/* .useFormWithGlobalError */.p)({defaultValues:{videoSource:((z=q[0])===null||z===void 0?void 0:z.value)||"",videoUrl:""}});var en=T();var ea=(0,i._)((0,d.useState)(false),2),eo=ea[0],ei=ea[1];var el=(0,i._)((0,d.useState)({hours:0,minutes:0,seconds:0}),2),es=el[0],ed=el[1];var ec=(0,i._)((0,d.useState)(""),2),eu=ec[0],ep=ec[1];var ef=(0,i._)((0,d.useState)(false),2),ev=ef[0],eh=ef[1];var eg=(0,d.useRef)(null);var em=e=>(0,n._)(function*(){var r,n;if(!e){return}var a=Array.isArray(e)?e[0]:e;var o={source:"html5",source_video_id:a.id.toString(),source_html5:a.url};t.onChange(Z((r=t.value)!==null&&r!==void 0?r:null,o));C===null||C===void 0?void 0:C(Z((n=t.value)!==null&&n!==void 0?n:null,o));try{ei(true);eA();var i=yield W("external_url",a.url);var l=yield K(a.url);if(!l){return}ed((0,F/* .covertSecondsToHMS */.uu)(Math.floor(l)));if(E){E((0,F/* .covertSecondsToHMS */.uu)(Math.floor(l)))}if(i){ep(i)}}finally{ei(false)}})();var eb=(0,I/* ["default"] */.A)({options:{type:(S===null||S===void 0?void 0:S.length)?S.map(e=>"video/".concat(e)).join(","):"video"},onChange:em}),e_=eb.openMediaLibrary,ey=eb.resetFiles;var ew=(0,I/* ["default"] */.A)({options:{type:"image"},onChange:e=>{var r,n;if(!e){return}var a=Array.isArray(e)?e[0]:e;var o={poster:a.id.toString(),poster_url:a.url};t.onChange(Z((r=t.value)!==null&&r!==void 0?r:null,o));C===null||C===void 0?void 0:C(Z((n=t.value)!==null&&n!==void 0?n:null,o))},initialFiles:((U=t.value)===null||U===void 0?void 0:U.poster)?{id:Number(t.value.poster),url:t.value.poster_url,title:""}:null}),ex=ew.openMediaLibrary,eA=ew.resetFiles;var eY=et.watch("videoSource")||"";var ek=t.value;(0,d.useEffect)(()=>{var e;if(!ek){return}if(!ek.source){var r,n;et.setValue("videoSource",(r=q[0])===null||r===void 0?void 0:r.value);et.setValue("videoUrl",ek["source_".concat((n=q[0])===null||n===void 0?void 0:n.value)]||"");return}var a=V.includes(ek.source);if(!a){t.onChange(Z(ek,{source:""}));return}et.setValue("videoSource",ek.source);et.setValue("videoUrl",ek["source_".concat(ek.source)]||"");if(!ek.poster_url&&G.includes(ek.source)){var o=ek.source;ei(true);W(o,ek["source_".concat(o)]||"").then(e=>{ei(false);ep(e)}).finally(()=>{ei(false)})}if(Object.values(es).some(e=>e>0)){return}if(ek.source==="vimeo"){N(ek["source_vimeo"]||"").then(e=>{if(!e){return}ed((0,F/* .covertSecondsToHMS */.uu)(Math.floor(e)));if(E){E((0,F/* .covertSecondsToHMS */.uu)(Math.floor(e)))}})}if(["external_url","html5"].includes(ek.source)){K(ek["source_".concat(ek.source)]||"").then(e=>{if(!e){return}ed((0,F/* .covertSecondsToHMS */.uu)(Math.floor(e)));if(E){E((0,F/* .covertSecondsToHMS */.uu)(Math.floor(e)))}})}if(ek.source==="youtube"&&((e=m/* .tutorConfig.settings */.P.settings)===null||e===void 0?void 0:e.youtube_api_key_exist)){var i;var l=(i=X.youtube(ek["source_youtube"]||""))!==null&&i!==void 0?i:"";en.mutateAsync(l).then(e=>{var t=e.data.duration;if(!t){return}var r=P(t);ed((0,F/* .covertSecondsToHMS */.uu)(Math.floor(r)));if(E){E((0,F/* .covertSecondsToHMS */.uu)(Math.floor(r)))}})}// eslint-disable-next-line react-hooks/exhaustive-deps
},[ek]);if(!V.length){return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.emptyMediaWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:l,children:/*#__PURE__*/(0,s/* .jsx */.Y)("label",{children:l})}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.emptyMedia({hasVideoSource:false}),children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("p",{css:er.warningText,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"info",height:20,width:20}),(0,p.__)("No video source selected","tutor")]}),/*#__PURE__*/(0,s/* .jsx */.Y)(f/* ["default"] */.A,{buttonCss:er.selectFromSettingsButton,variant:"secondary",size:"small",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"linkExternal",height:24,width:24}),onClick:()=>{window.open(m/* ["default"].VIDEO_SOURCES_SETTINGS_URL */.A.VIDEO_SOURCES_SETTINGS_URL,"_blank","noopener")},children:(0,p.__)("Select from settings","tutor")})]})]})}var eI=e=>{if(e==="video"){e_();return}ex()};var eD=e=>{var r=e==="video"?{source:"",source_video_id:"",poster:"",poster_url:""}:{poster:"",poster_url:""};var n=Z(ek!==null&&ek!==void 0?ek:null,r);if(e==="video"){ey()}else{eA()}t.onChange(n);ep("");ed({hours:0,minutes:0,seconds:0});if(C){C(n)}};var eC=()=>{if(!(ek===null||ek===void 0?void 0:ek.source)||!V.includes(ek.source)){return false}var e=ek===null||ek===void 0?void 0:ek.source;var t="source_".concat(e);return ek&&ek[t]!==""};var eS=e=>(0,n._)(function*(){ei(true);try{var r=e.videoSource,n=e.videoUrl;var a={source:r,["source_".concat(r)]:n};t.onChange(Z(ek!==null&&ek!==void 0?ek:null,a));C===null||C===void 0?void 0:C(Z(ek!==null&&ek!==void 0?ek:null,a));eh(false);var o=(0,i._)((yield Promise.all([J({source:r,url:n,getYouTubeVideoDurationMutation:en}),G.includes(r)?W(r,n):null])),2),l=o[0],s=o[1];if(l){ed(l);E===null||E===void 0?void 0:E(l)}if(s){ep(s)}}finally{ei(false)}})();var eM=e=>{var t=e.trim();if(eY==="embedded")return true;if(eY==="shortcode"){return X.shortcode(t)?true:(0,p.__)("Invalid Shortcode","tutor")}if(!X.url(t)){return(0,p.__)("Invalid URL","tutor")}if(eY==="youtube"&&!X.youtube(t)){return(0,p.__)("Invalid YouTube URL","tutor")}if(eY==="vimeo"&&!X.vimeo(t)){return(0,p.__)("Invalid Vimeo URL","tutor")}return true};return/*#__PURE__*/(0,s/* .jsxs */.FD)(s/* .Fragment */.FK,{children:[/*#__PURE__*/(0,s/* .jsx */.Y)(L/* ["default"] */.A,{label:l,field:t,fieldState:r,helpText:b,children:()=>{return/*#__PURE__*/(0,s/* .jsx */.Y)("div",{ref:eg,children:/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:!M,fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:er.emptyMedia({hasVideoSource:true}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(h/* .LoadingOverlay */.p8,{})}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:eC(),fallback:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.emptyMedia({hasVideoSource:true}),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:V.includes("html5"),children:/*#__PURE__*/(0,s/* .jsx */.Y)(f/* ["default"] */.A,{"data-testid":"upload-media",size:"small",variant:"secondary",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"monitorPlay",height:24,width:24}),onClick:()=>{eI("video")},children:y})}),/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:V.filter(e=>e!=="html5").length>0,children:/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:!V.includes("html5"),fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("button",{"data-testid":"add-from-url",type:"button",css:er.urlButton,onClick:()=>{eh(e=>!e)},children:(0,p.__)("Add from URL","tutor")}),children:/*#__PURE__*/(0,s/* .jsx */.Y)(f/* ["default"] */.A,{"data-testid":"add-from-url",size:"small",variant:"secondary",icon:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"plusSquareBrand",height:24,width:24}),onClick:()=>{eh(e=>!e)},children:(0,p.__)("Add from URL","tutor")})})}),/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:V.includes("html5"),children:/*#__PURE__*/(0,s/* .jsx */.Y)("p",{css:er.infoTexts,children:x})})]}),children:()=>{var e;return/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.previewWrapper,"data-testid":"media-preview",children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.videoInfoWrapper,children:[/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.videoInfoCard,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:$[ek===null||ek===void 0?void 0:ek.source]||"video",height:36,width:36}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:er.videoInfo,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:er.videoInfoTitle,children:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:H/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),children:G.includes((ek===null||ek===void 0?void 0:ek.source)||"")?ek===null||ek===void 0?void 0:ek["source_".concat(ek.source)]:(e=j.find(e=>e.value===(ek===null||ek===void 0?void 0:ek.source)))===null||e===void 0?void 0:e.label})})})]}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.actionButtons,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:eY!=="html5",children:/*#__PURE__*/(0,s/* .jsx */.Y)("button",{type:"button",css:H/* .styleUtils.actionButton */.x.actionButton,onClick:()=>{eh(true)},children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"edit",height:24,width:24})})}),/*#__PURE__*/(0,s/* .jsx */.Y)("button",{"data-testid":"remove-video",type:"button",css:H/* .styleUtils.actionButton */.x.actionButton,onClick:()=>{eD("video")},children:/*#__PURE__*/(0,s/* .jsx */.Y)(g/* ["default"] */.A,{name:"cross",height:24,width:24})})]})]}),/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:er.imagePreview({hasImageInput:G.includes((ek===null||ek===void 0?void 0:ek.source)||"")}),children:/*#__PURE__*/(0,s/* .jsxs */.FD)(w/* ["default"] */.A,{when:G.includes((ek===null||ek===void 0?void 0:ek.source)||""),fallback:/*#__PURE__*/(0,s/* .jsx */.Y)("div",{css:er.urlData,children:et.watch("videoUrl")}),children:[/*#__PURE__*/(0,s/* .jsx */.Y)(v/* ["default"] */.A,{value:ek?{id:Number(ek.poster)||0,url:ek.poster_url||eu,title:""}:null,loading:eo,isClearAble:!!(ek===null||ek===void 0?void 0:ek.poster),disabled:["vimeo","youtube"].includes((ek===null||ek===void 0?void 0:ek.source)||""),uploadHandler:()=>eI("poster"),clearHandler:()=>eD("poster"),buttonText:(0,p.__)("Upload Thumbnail","tutor"),infoText:(0,p.__)("Upload a thumbnail image for your video","tutor"),emptyImageCss:er.thumbImage,previewImageCss:er.thumbImage,overlayCss:er.thumbImage,replaceButtonText:(0,p.__)("Replace Thumbnail","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(w/* ["default"] */.A,{when:es.hours>0||es.minutes>0||es.seconds>0,children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.duration,children:[es.hours>0&&"".concat(es.hours,"h")," ",es.minutes,"m ",es.seconds,"s"]})})]})})]})}})})})}}),/*#__PURE__*/(0,s/* .jsx */.Y)(D/* ["default"] */.A,{triggerRef:eg,isOpen:ev,placement:k/* .POPOVER_PLACEMENTS.MIDDLE */.zA.MIDDLE,animationType:A/* .AnimationType.fadeIn */.J6.fadeIn,closePopover:()=>eh(false),positionModifier:{top:17,left:0},maxWidth:"".concat(((ee=eg.current)===null||ee===void 0?void 0:ee.offsetWidth)||300,"px"),children:/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.popoverContent,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(c/* .Controller */.xI,{control:et.control,name:"videoSource",rules:(0,a._)({},(0,O/* .requiredRule */.WN)()),render:e=>{return/*#__PURE__*/(0,s/* .jsx */.Y)(R/* ["default"] */.A,(0,o._)((0,a._)({},e),{options:q,disabled:j.length<=1,placeholder:(0,p.__)("Select source","tutor"),hideCaret:j.length<=1}))}}),/*#__PURE__*/(0,s/* .jsx */.Y)(c/* .Controller */.xI,{control:et.control,name:"videoUrl",rules:(0,o._)((0,a._)({},(0,O/* .requiredRule */.WN)()),{validate:eM}),render:e=>{return/*#__PURE__*/(0,s/* .jsx */.Y)(B/* ["default"] */.A,(0,o._)((0,a._)({},e),{inputCss:/*#__PURE__*/(0,u/* .css */.AH)("border-style:dashed;"),rows:2,placeholder:Q[eY]||(0,p.__)("Paste Here","tutor")}))}}),/*#__PURE__*/(0,s/* .jsxs */.FD)("div",{css:er.popoverButtonWrapper,children:[/*#__PURE__*/(0,s/* .jsx */.Y)(f/* ["default"] */.A,{variant:"text",size:"small",onClick:()=>{eh(false)},children:(0,p.__)("Cancel","tutor")}),/*#__PURE__*/(0,s/* .jsx */.Y)(f/* ["default"] */.A,{"data-testid":"submit-url",variant:"secondary",size:"small",onClick:et.handleSubmit(eS),children:(0,p.__)("Ok","tutor")})]})]})})]})};/* export default */const et=(0,x/* .withVisibilityControl */.M)(ee);var er={emptyMediaWrapper:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",_/* .spacing["4"] */.YK["4"],";label{",y/* .typography.caption */.I.caption(),";color:",_/* .colorTokens.text.title */.I6.text.title,";}"),emptyMedia:e=>{var t=e.hasVideoSource,r=t===void 0?false:t;return/*#__PURE__*/(0,u/* .css */.AH)("width:100%;height:164px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:",_/* .spacing["8"] */.YK["8"],";border:1px dashed ",_/* .colorTokens.stroke.border */.I6.stroke.border,";border-radius:",_/* .borderRadius["8"] */.Vq["8"],";background-color:",_/* .colorTokens.background.status.warning */.I6.background.status.warning,";",r&&(0,u/* .css */.AH)(z(),_/* .colorTokens.bg.white */.I6.bg.white))},infoTexts:/*#__PURE__*/(0,u/* .css */.AH)(y/* .typography.tiny */.I.tiny(),";color:",_/* .colorTokens.text.subdued */.I6.text.subdued,";"),warningText:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",_/* .spacing["4"] */.YK["4"],";",y/* .typography.caption */.I.caption(),";color:",_/* .colorTokens.text.warning */.I6.text.warning,";"),selectFromSettingsButton:/*#__PURE__*/(0,u/* .css */.AH)("background:",_/* .colorTokens.bg.white */.I6.bg.white,";"),urlData:/*#__PURE__*/(0,u/* .css */.AH)(y/* .typography.caption */.I.caption(),";",H/* .styleUtils.display.flex */.x.display.flex("column"),";padding:",_/* .spacing["8"] */.YK["8"]," ",_/* .spacing["12"] */.YK["12"],";gap:",_/* .spacing["8"] */.YK["8"],";word-break:break-all;"),previewWrapper:/*#__PURE__*/(0,u/* .css */.AH)("width:100%;height:100%;border:1px solid ",_/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",_/* .borderRadius["8"] */.Vq["8"],";overflow:hidden;background-color:",_/* .colorTokens.bg.white */.I6.bg.white,";"),videoInfoWrapper:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";justify-content:space-between;align-items:center;gap:",_/* .spacing["20"] */.YK["20"],";padding:",_/* .spacing["8"] */.YK["8"]," ",_/* .spacing["12"] */.YK["12"],";"),videoInfoCard:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",_/* .spacing["8"] */.YK["8"],";svg{flex-shrink:0;color:",_/* .colorTokens.icon.hover */.I6.icon.hover,";}"),videoInfo:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",_/* .spacing["4"] */.YK["4"],";"),videoInfoTitle:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";",y/* .typography.caption */.I.caption("medium"),"    word-break:break-all;"),imagePreview:e=>{var t=e.hasImageInput;return/*#__PURE__*/(0,u/* .css */.AH)("width:100%;max-height:168px;position:relative;overflow:hidden;background-color:",_/* .colorTokens.background["default"] */.I6.background["default"],";",!t&&(0,u/* .css */.AH)(U(),H/* .styleUtils.overflowYAuto */.x.overflowYAuto),";scrollbar-gutter:auto;&:hover{[data-hover-buttons-wrapper]{opacity:1;}}")},duration:/*#__PURE__*/(0,u/* .css */.AH)(y/* .typography.tiny */.I.tiny(),";position:absolute;bottom:",_/* .spacing["12"] */.YK["12"],";right:",_/* .spacing["12"] */.YK["12"],";background-color:rgba(0,0,0,0.5);color:",_/* .colorTokens.text.white */.I6.text.white,";padding:",_/* .spacing["4"] */.YK["4"]," ",_/* .spacing["8"] */.YK["8"],";border-radius:",_/* .borderRadius["6"] */.Vq["6"],";pointer-events:none;"),thumbImage:/*#__PURE__*/(0,u/* .css */.AH)("border-radius:0;border:none;"),urlButton:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.resetButton */.x.resetButton,";",y/* .typography.small */.I.small("medium"),";color:",_/* .colorTokens.text.brand */.I6.text.brand,";border-radius:",_/* .borderRadius["2"] */.Vq["2"],";padding:0 ",_/* .spacing["4"] */.YK["4"],";margin-bottom:",_/* .spacing["8"] */.YK["8"],";&:focus,&:active,&:hover{background:none;color:",_/* .colorTokens.text.brand */.I6.text.brand,";}&:focus-visible{outline:2px solid ",_/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}"),actionButtons:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";gap:",_/* .spacing["4"] */.YK["4"],";"),popover:/*#__PURE__*/(0,u/* .css */.AH)("position:absolute;width:100%;z-index:",_/* .zIndex.dropdown */.fE.dropdown,";background-color:",_/* .colorTokens.bg.white */.I6.bg.white,";border-radius:",_/* .borderRadius.card */.Vq.card,";box-shadow:",_/* .shadow.popover */.r7.popover,";"),popoverContent:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",_/* .spacing["12"] */.YK["12"],";padding:",_/* .spacing["16"] */.YK["16"],";"),popoverButtonWrapper:/*#__PURE__*/(0,u/* .css */.AH)(H/* .styleUtils.display.flex */.x.display.flex(),";gap:",_/* .spacing["8"] */.YK["8"],";justify-content:flex-end;")}},15004(e,t,r){/* import */var n=r(17190);/* import */var a=r(86686);/* import */var o=r(87385);/* import */var i=r(52639);/* import */var l=r(41594);/* import */var s=r(42771);/* import */var d=r(12470);/* import */var c=r(18853);/* import */var u=/*#__PURE__*/r.n(c);/* import */var p=r(47918);/* import */var f=r(25074);/* import */var v=r(56705);/* import */var h=r(46225);/* import */var g=r(90453);/* import */var m=r(54184);/* import */var b=r(88325);/* import */var _=r(56949);/* import */var y=r(17944);/* import */var w=r(19448);/* import */var x=r(3311);/* import */var A=r(74412);/* import */var Y=r(19393);/* import */var k=r(13448);/* import */var I=r(3013);/* import */var D=r(59189);/* import */var C=r(52874);/* import */var S=r(55051);/* import */var M=r(17064);/* import */var E=r(42263);function T(){var e=(0,o._)(["\n      overflow: hidden;\n      border-radius: ",";\n    "]);T=function t(){return e};return e}function H(){var e=(0,o._)(["\n      .wp-editor-container {\n        border-color: "," !important;\n      }\n    "]);H=function t(){return e};return e}var F;var O={kirki:"kirkiColorized",elementor:"elementorColorized",gutenberg:"gutenbergColorized",divi:"diviColorized"};var N=!!A/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var K=(F=A/* .tutorConfig.settings */.P.settings)===null||F===void 0?void 0:F.chatgpt_key_exist;var P=e=>{var t=e.editorUsed,r=e.onBackToWPEditorClick,o=e.onCustomEditorButtonClick;var s=(0,y/* .useModal */.h)().showModal;var c=(0,a._)((0,l.useState)(""),2),u=c[0],v=c[1];return/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:R.editorOverlay,children:[/*#__PURE__*/(0,i/* .jsx */.Y)(D/* ["default"] */.A,{when:t.name!=="gutenberg",children:/*#__PURE__*/(0,i/* .jsx */.Y)(f/* ["default"] */.A,{variant:"tertiary",size:"small",buttonCss:R.editWithButton,icon:/*#__PURE__*/(0,i/* .jsx */.Y)(h/* ["default"] */.A,{name:"arrowLeft",height:24,width:24}),loading:u==="back_to",onClick:()=>(0,n._)(function*(){var e=(yield s({component:_/* ["default"] */.A,props:{title:(0,d.__)("Back to WordPress Editor","tutor"),description:/*#__PURE__*/(0,i/* .jsx */.Y)(p/* ["default"] */.A,{type:"warning",icon:"warning",children:(0,d.__)("Warning: Switching to the WordPress default editor may cause issues with your current layout, design, and content.","tutor")}),confirmButtonText:(0,d.__)("Confirm","tutor"),confirmButtonVariant:"primary"},depthIndex:k/* .zIndex.highest */.fE.highest})).action;if(e==="CONFIRM"){try{v("back_to");yield r===null||r===void 0?void 0:r(t.name)}finally{v("")}}})(),children:(0,d.__)("Back to WordPress Editor","tutor")})}),/*#__PURE__*/(0,i/* .jsx */.Y)(f/* ["default"] */.A,{variant:"tertiary",size:"small",buttonCss:R.editWithButton,loading:u==="edit_with",icon:O[t.name]&&/*#__PURE__*/(0,i/* .jsx */.Y)(h/* ["default"] */.A,{name:O[t.name],height:24,width:24}),onClick:()=>(0,n._)(function*(){try{v("edit_with");yield o===null||o===void 0?void 0:o(t);window.location.href=t.link}finally{v("")}})(),children:/* translators: %s is the editor name */(0,d.sprintf)((0,d.__)("Edit with %s","tutor"),t===null||t===void 0?void 0:t.label)})]})};var W=e=>{var t=e.label,r=e.field,o=e.fieldState,s=e.disabled,c=e.readOnly,u=e.loading,p=e.placeholder,f=e.helpText,_=e.onChange,T=e.generateWithAi,H=T===void 0?false:T,F=e.onClickAiButton,W=e.hasCustomEditorSupport,L=W===void 0?false:W,B=e.isMinimal,z=B===void 0?false:B,U=e.hideMediaButtons,j=U===void 0?false:U,q=e.hideQuickTags,V=q===void 0?false:q,G=e.editors,Q=G===void 0?[]:G,$=e.editorUsed,Z=$===void 0?{name:"classic",label:"Classic Editor",link:""}:$,X=e.isMagicAi,J=X===void 0?false:X,ee=e.autoFocus,et=ee===void 0?false:ee,er=e.onCustomEditorButtonClick,en=e.onBackToWPEditorClick,ea=e.onFullScreenChange,eo=e.min_height,ei=e.max_height,el=e.toolbar1,es=e.toolbar2;var ed,ec,eu,ep,ef;var ev=(0,y/* .useModal */.h)().showModal;var eh=((ed=A/* .tutorConfig.settings */.P.settings)===null||ed===void 0?void 0:ed.hide_admin_bar_for_users)==="off";var eg=(eu=A/* .tutorConfig.current_user */.P.current_user)===null||eu===void 0?void 0:(ec=eu.roles)===null||ec===void 0?void 0:ec.includes(Y/* .TutorRoles.ADMINISTRATOR */.gt.ADMINISTRATOR);var em=(ef=A/* .tutorConfig.current_user */.P.current_user)===null||ef===void 0?void 0:(ep=ef.roles)===null||ep===void 0?void 0:ep.includes(Y/* .TutorRoles.TUTOR_INSTRUCTOR */.gt.TUTOR_INSTRUCTOR);var eb=(0,a._)((0,l.useState)(null),2),e_=eb[0],ey=eb[1];var ew=Q.filter(e=>eg||em&&eh||e.name==="kirki");var ex=L&&ew.length>0;var eA=ex&&Z.name!=="classic";var eY=()=>{if(!N){ev({component:w/* ["default"] */.A,props:{image:S,image2x:M}})}else if(!K){ev({component:x/* ["default"] */.A,props:{image:S,image2x:M}})}else{ev({component:b/* ["default"] */.A,isMagicAi:true,props:{title:(0,d.__)("AI Studio","tutor"),icon:/*#__PURE__*/(0,i/* .jsx */.Y)(h/* ["default"] */.A,{name:"magicAiColorize",width:24,height:24}),characters:1e3,field:r,fieldState:o,is_html:true}});F===null||F===void 0?void 0:F()}};var ek=/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:R.editorLabel,children:[/*#__PURE__*/(0,i/* .jsxs */.FD)("span",{css:R.labelWithAi,children:[t,/*#__PURE__*/(0,i/* .jsx */.Y)(D/* ["default"] */.A,{when:H,children:/*#__PURE__*/(0,i/* .jsx */.Y)("button",{type:"button",css:R.aiButton,onClick:eY,children:/*#__PURE__*/(0,i/* .jsx */.Y)(h/* ["default"] */.A,{name:"magicAiColorize",width:32,height:32})})})]}),/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:R.editorsButtonWrapper,children:[/*#__PURE__*/(0,i/* .jsx */.Y)("span",{children:(0,d.__)("Edit with","tutor")}),/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:R.customEditorButtons,children:/*#__PURE__*/(0,i/* .jsx */.Y)(I/* ["default"] */.A,{each:ew,children:e=>/*#__PURE__*/(0,i/* .jsx */.Y)(g/* ["default"] */.A,{content:e.label,delay:200,children:/*#__PURE__*/(0,i/* .jsxs */.FD)("button",{type:"button",css:R.customEditorButton,disabled:e_===e.name,onClick:()=>(0,n._)(function*(){try{ey(e.name);yield er===null||er===void 0?void 0:er(e);window.location.href=e.link}finally{ey(null)}})(),children:[/*#__PURE__*/(0,i/* .jsx */.Y)(D/* ["default"] */.A,{when:e_===e.name,children:/*#__PURE__*/(0,i/* .jsx */.Y)(v/* .LoadingOverlay */.p8,{})}),/*#__PURE__*/(0,i/* .jsx */.Y)(h/* ["default"] */.A,{name:O[e.name],height:24,width:24})]})},e.name)})})]})]});return/*#__PURE__*/(0,i/* .jsx */.Y)(E/* ["default"] */.A,{label:ex?ek:t,field:r,fieldState:o,disabled:s,readOnly:c,placeholder:p,helpText:f,isMagicAi:J,generateWithAi:!ex&&H,onClickAiButton:eY,replaceEntireLabel:ex,children:()=>{var e;if(u){return/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:C/* .styleUtils.flexCenter */.x.flexCenter(),children:/*#__PURE__*/(0,i/* .jsx */.Y)(v/* ["default"] */.Ay,{size:20,color:k/* .colorTokens.icon["default"] */.I6.icon["default"]})})}return/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:R.wrapper({isOverlayVisible:eA,hasError:!!(o===null||o===void 0?void 0:o.error)}),children:[/*#__PURE__*/(0,i/* .jsx */.Y)(D/* ["default"] */.A,{when:eA,children:/*#__PURE__*/(0,i/* .jsx */.Y)(P,{editorUsed:Z,onBackToWPEditorClick:en,onCustomEditorButtonClick:er})}),/*#__PURE__*/(0,i/* .jsx */.Y)(m/* ["default"] */.A,{value:(e=r.value)!==null&&e!==void 0?e:"",onChange:e=>{r.onChange(e);if(_){_(e)}},isMinimal:z,hideMediaButtons:j,hideQuickTags:V,autoFocus:et,onFullScreenChange:ea,readonly:c,min_height:eo,max_height:ei,toolbar1:el,toolbar2:es})]})}})};/* export default */const L=W;var R={wrapper:e=>{var t=e.isOverlayVisible,r=t===void 0?false:t,n=e.hasError,a=n===void 0?false:n;return/*#__PURE__*/(0,s/* .css */.AH)("position:relative;",r&&(0,s/* .css */.AH)(T(),k/* .borderRadius["6"] */.Vq["6"])," ",a&&(0,s/* .css */.AH)(H(),k/* .colorTokens.stroke.danger */.I6.stroke.danger))},editorLabel:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;width:100%;align-items:center;justify-content:space-between;"),aiButton:/*#__PURE__*/(0,s/* .css */.AH)(C/* .styleUtils.resetButton */.x.resetButton,";",C/* .styleUtils.flexCenter */.x.flexCenter(),";width:32px;height:32px;border-radius:",k/* .borderRadius["4"] */.Vq["4"],";:disabled{cursor:not-allowed;}&:focus-visible{outline:2px solid ",k/* .colorTokens.stroke.brand */.I6.stroke.brand,";}"),labelWithAi:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",k/* .spacing["4"] */.YK["4"],";"),editorsButtonWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",k/* .spacing["8"] */.YK["8"],";color:",k/* .colorTokens.text.hints */.I6.text.hints,";"),customEditorButtons:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",k/* .spacing["4"] */.YK["4"],";"),customEditorButton:/*#__PURE__*/(0,s/* .css */.AH)(C/* .styleUtils.resetButton */.x.resetButton,"    display:flex;align-items:center;justify-content:center;position:relative;border-radius:",k/* .borderRadius.circle */.Vq.circle,";&:focus-visible{outline:2px solid ",k/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}"),editorOverlay:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;height:100%;width:100%;",C/* .styleUtils.flexCenter */.x.flexCenter(),";gap:",k/* .spacing["8"] */.YK["8"],";background-color:",u()(k/* .colorTokens.background.modal */.I6.background.modal,.6),";border-radius:",k/* .borderRadius["6"] */.Vq["6"],";z-index:",k/* .zIndex.positive */.fE.positive,";backdrop-filter:blur(8px);"),editWithButton:/*#__PURE__*/(0,s/* .css */.AH)("background:",k/* .colorTokens.action.secondary["default"] */.I6.action.secondary["default"],";color:",k/* .colorTokens.text.primary */.I6.text.primary,";box-shadow:inset 0 -1px 0 0 ",u()("#1112133D",.24),",0 1px 0 0 ",u()("#1112133D",.8),";")};r.d(t,{},{A:L})},21055(e,t,r){/* import */var n=r(86686);/* import */var a=r(52639);/* import */var o=r(41594);/* import */var i=/*#__PURE__*/r.n(o);/* import */var l=r(42771);/* import */var s=r(13448);/* import */var d=r(67035);var c=/*#__PURE__*/(i()).forwardRef((e,t)=>{var r=e.src,i=e.width,l=e.height,s=e.brushSize,c=e.trackStack,p=e.pointer,f=e.setTrackStack,v=e.setPointer;var h=(0,n._)((0,o.useState)(false),2),g=h[0],m=h[1];var b=(0,n._)((0,o.useState)({x:0,y:0}),2),_=b[0],y=b[1];var w=(0,o.useRef)(null);var x=e=>{var r=(0,d/* .getCanvas */.dX)(t),n=r.canvas,a=r.context;if(!n||!a){return}var o=n.getBoundingClientRect();var i=(e.clientX-o.left)*(n.width/o.width);var l=(e.clientY-o.top)*(n.height/o.height);a.globalCompositeOperation="destination-out";a.beginPath();a.moveTo(i,l);m(true);y({x:i,y:l})};var A=e=>{var r=(0,d/* .getCanvas */.dX)(t),n=r.canvas,a=r.context;if(!n||!a||!w.current){return}var o=n.getBoundingClientRect();var i={x:(e.clientX-o.left)*(n.width/o.width),y:(e.clientY-o.top)*(n.height/o.height)};if(g){(0,d/* .drawPath */.kd)(a,i)}w.current.style.left="".concat(i.x,"px");w.current.style.top="".concat(i.y,"px")};var Y=e=>{var r=(0,d/* .getCanvas */.dX)(t),n=r.canvas,a=r.context;if(!a||!n){return}m(false);a.closePath();var o=n.getBoundingClientRect();var i={x:(e.clientX-o.left)*(n.width/o.width),y:(e.clientY-o.top)*(n.height/o.height)};// Check if the mouse is just clicked but not drag for drawing a path, then draw a circle
if((0,d/* .calculateCartesianDistance */.KG)(_,i)===0){(0,d/* .drawPath */.kd)(a,{x:i.x+1,y:i.y+1})}f(e=>{var t=e.slice(0,p);return[...t,a.getImageData(0,0,1024,1024)]});v(e=>e+1)};var k=()=>{var e=(0,d/* .getCanvas */.dX)(t),n=e.canvas,a=e.context;if(!n||!a){return}var o=new Image;o.src=r;o.onload=()=>{a.clearRect(0,0,n.width,n.height);var e=o.width/o.height;var t=n.width/n.height;var r;var i;if(t>e){i=n.height;r=n.height*e}else{r=n.width;i=n.width/e}var l=(n.width-r)/2;var s=(n.height-i)/2;a.drawImage(o,l,s,r,i);if(c.length===0){f([a.getImageData(0,0,n.width,n.height)])}};a.lineJoin="round";a.lineCap="round"};var I=()=>{if(!w.current){return}document.body.style.cursor="none";w.current.style.display="block"};var D=()=>{if(!w.current){return}document.body.style.cursor="auto";w.current.style.display="none"};(0,o.useEffect)(()=>{k();// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:u.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("canvas",{ref:t,width:i,height:l,onMouseDown:x,onMouseMove:A,onMouseUp:Y,onMouseEnter:I,onMouseLeave:D}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{ref:w,css:u.customCursor(s)})]})});var u={wrapper:/*#__PURE__*/(0,l/* .css */.AH)("position:relative;"),customCursor:e=>/*#__PURE__*/(0,l/* .css */.AH)("position:absolute;width:",e,"px;height:",e,"px;border-radius:",s/* .borderRadius.circle */.Vq.circle,";background:linear-gradient(\n      73.09deg,rgba(255,150,69,0.4) 18.05%,rgba(255,100,113,0.4) 30.25%,rgba(207,110,189,0.4) 55.42%,rgba(164,119,209,0.4) 71.66%,rgba(62,100,222,0.4) 97.9%\n    );border:3px solid ",s/* .colorTokens.stroke.white */.I6.stroke.white,";pointer-events:none;transform:translate(-50%,-50%);z-index:",s/* .zIndex.highest */.fE.highest,";display:none;")};r.d(t,{},{f:c})},54449(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(86686);/* import */var i=r(52639);/* import */var l=r(41594);/* import */var s=/*#__PURE__*/r.n(l);/* import */var d=r(4688);/* import */var c=r(12470);/* import */var u=r(34092);var p=[(0,c.__)("A serene classroom setting with books and a chalkboard","tutor"),(0,c.__)("An abstract representation of innovation and creativity","tutor"),(0,c.__)("A vibrant workspace with a laptop and coffee cup","tutor"),(0,c.__)("A modern design with digital learning icons","tutor"),(0,c.__)("A futuristic cityscape with a glowing pathway","tutor"),(0,c.__)("A peaceful nature scene with soft colors","tutor"),(0,c.__)("A professional boardroom with sleek visuals","tutor"),(0,c.__)("A stack of books with warm, inviting lighting","tutor"),(0,c.__)("A dynamic collage of technology and education themes","tutor"),(0,c.__)("A bold and minimalistic design with striking colors","tutor")];// eslint-disable-next-line @typescript-eslint/no-explicit-any
var f=/*#__PURE__*/(s()).createContext(null);var v=()=>{var e=(0,l.useContext)(f);if(!e){throw new Error("useMagicImageGeneration must be used within MagicImageGenerationProvider.")}return e};var h=e=>{var t=e.children,r=e.field,s=e.fieldState,c=e.onCloseModal;var p=(0,u/* .useFormWithGlobalError */.p)({defaultValues:{prompt:"",style:"none"}});var v=(0,o._)((0,l.useState)("generation"),2),h=v[0],g=v[1];var m=(0,o._)((0,l.useState)(""),2),b=m[0],_=m[1];var y=(0,o._)((0,l.useState)([null,null,null,null]),2),w=y[0],x=y[1];var A=(0,l.useCallback)(e=>{g(e)},[]);return/*#__PURE__*/(0,i/* .jsx */.Y)(f.Provider,{value:{state:h,onDropdownMenuChange:A,images:w,setImages:x,currentImage:b,setCurrentImage:_,field:r,fieldState:s,onCloseModal:c},children:/*#__PURE__*/(0,i/* .jsx */.Y)(d/* .FormProvider */.Op,(0,a._)((0,n._)({},p),{children:t}))})};r.d(t,{},{A6:v,co:h,i3:p})},15296(e,t,r){/* import */var n=r(17190);/* import */var a=r(73229);/* import */var o=r(65880);/* import */var i=r(86686);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(4688);/* import */var c=r(42771);/* import */var u=r(12470);/* import */var p=r(78353);/* import */var f=r(46225);/* import */var v=r(40925);/* import */var h=r(89665);/* import */var g=r(74054);/* import */var m=r(13448);/* import */var b=r(81547);/* import */var _=r(3013);/* import */var y=r(59189);/* import */var w=r(97200);/* import */var x=r(52874);/* import */var A=r(49842);/* import */var Y=r(13190);/* import */var k=r(22286);/* import */var I=r(43623);/* import */var D=r(71801);/* import */var C=r(64613);/* import */var S=r(36265);/* import */var M=r(47035);/* import */var E=r(50861);/* import */var T=r(92895);/* import */var H=r(47719);/* import */var F=r(26371);/* import */var O=r(8031);/* import */var N=r(54449);/* import */var K=r(9815);/* import */var P=r(76657);var W=[{label:(0,u.__)("None","tutor"),value:"none",image:E},{label:(0,u.__)("Photo","tutor"),value:"photo",image:H},{label:(0,u.__)("Neon","tutor"),value:"neon",image:M},{label:(0,u.__)("3D","tutor"),value:"3d",image:Y},{label:(0,u.__)("Painting","tutor"),value:"painting",image:T},{label:(0,u.__)("Sketch","tutor"),value:"sketch",image:O},{label:(0,u.__)("Concept","tutor"),value:"concept_art",image:I},{label:(0,u.__)("Illustration","tutor"),value:"illustration",image:S},{label:(0,u.__)("Dreamy","tutor"),value:"dreamy",image:D},{label:(0,u.__)("Filmic","tutor"),value:"filmic",image:C},{label:(0,u.__)("Retro","tutor"),value:"retrowave",image:F},{label:(0,u.__)("Black & White","tutor"),value:"black-and-white",image:k}];var L=()=>{var e=(0,d/* .useForm */.mN)({defaultValues:{style:"none",prompt:""}});var t=(0,N/* .useMagicImageGeneration */.A6)(),r=t.images,c=t.setImages;var m=(0,w/* .useMagicImageGenerationMutation */.R8)();var b=(0,v/* .useToast */.d)().showToast;var x=(0,i._)((0,s.useState)(r.every(e=>e===null)),2),Y=x[0],k=x[1];var I=(0,i._)((0,s.useState)([false,false,false,false]),2),D=I[0],C=I[1];var S=e.watch("style");var M=e.watch("prompt");var E=!S||!M;var T=r.some(A/* .isDefined */.O9);(0,s.useEffect)(()=>{if(m.isError){b({type:"danger",message:m.error.response.data.message})}// eslint-disable-next-line react-hooks/exhaustive-deps
},[m.isError]);(0,s.useEffect)(()=>{e.setFocus("prompt");// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);return/*#__PURE__*/(0,l/* .jsxs */.FD)("form",{css:P/* .magicAIStyles.wrapper */.C.wrapper,onSubmit:e.handleSubmit(e=>(0,n._)(function*(){C([true,true,true,true]);k(false);try{yield Promise.all(Array.from({length:4}).map((t,r)=>{return m.mutateAsync(e).then(e=>{c(t=>{var n,a,o,i;var l=[...t];var s=(a=e.data.data)===null||a===void 0?void 0:(n=a[0])===null||n===void 0?void 0:n.b64_json;var d=(i=e.data.data)===null||i===void 0?void 0:(o=i[0])===null||o===void 0?void 0:o.url;var c=Boolean(s&&s!=="data:image/png;base64,"&&s.trim()!=="");var u=c?s:d!==null&&d!==void 0?d:null;if(u&&!u.startsWith("data:")&&!u.startsWith("http://")&&!u.startsWith("https://")){u="data:image/png;base64,".concat(u)}l[r]=u;return l});C(e=>{var t=[...e];t[r]=false;return t})}).catch(e=>{C(e=>{var t=[...e];t[r]=false;return t});throw e})}))}catch(e){C([false,false,false,false]);k(true)}})()),children:[/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:P/* .magicAIStyles.left */.C.left,children:/*#__PURE__*/(0,l/* .jsx */.Y)(y/* ["default"] */.A,{when:!Y,fallback:/*#__PURE__*/(0,l/* .jsx */.Y)(f/* ["default"] */.A,{name:"magicAiPlaceholder",width:72,height:72}),children:/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:R.images,children:/*#__PURE__*/(0,l/* .jsx */.Y)(_/* ["default"] */.A,{each:r,children:(e,t)=>{return/*#__PURE__*/(0,l/* .jsx */.Y)(K/* .AiImageItem */.z,{src:e,loading:D[t],index:t},t)}})})})}),/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:P/* .magicAIStyles.right */.C.right,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:R.fields,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:R.promptWrapper,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(d/* .Controller */.xI,{control:e.control,name:"prompt",render:e=>/*#__PURE__*/(0,l/* .jsx */.Y)(g/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,u.__)("Visualize Your Course","tutor"),placeholder:(0,u.__)("Describe the image you want for your course thumbnail","tutor"),rows:4,isMagicAi:true,disabled:m.isPending,enableResize:false}))}),/*#__PURE__*/(0,l/* .jsxs */.FD)("button",{type:"button",css:R.inspireButton,onClick:()=>{var t=N/* .inspirationPrompts.length */.i3.length;var r=Math.floor(Math.random()*t);e.reset((0,o._)((0,a._)({},e.getValues()),{prompt:N/* .inspirationPrompts */.i3[r]}))},disabled:m.isPending,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(f/* ["default"] */.A,{name:"bulbLine"}),(0,u.__)("Inspire Me","tutor")]})]}),/*#__PURE__*/(0,l/* .jsx */.Y)(d/* .Controller */.xI,{control:e.control,name:"style",render:e=>/*#__PURE__*/(0,l/* .jsx */.Y)(h/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,u.__)("Styles","tutor"),options:W,disabled:m.isPending}))})]}),/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:P/* .magicAIStyles.rightFooter */.C.rightFooter,children:/*#__PURE__*/(0,l/* .jsxs */.FD)(p/* ["default"] */.A,{type:"submit",disabled:m.isPending||E,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(f/* ["default"] */.A,{name:T?"reload":"magicAi",width:24,height:24}),T?(0,u.__)("Generate Again","tutor"):(0,u.__)("Generate Now","tutor")]})})]})]})};var R={images:/*#__PURE__*/(0,c/* .css */.AH)("display:grid;grid-template-columns:repeat(2,minmax(150px,1fr));grid-template-rows:repeat(2,minmax(150px,1fr));gap:",m/* .spacing["12"] */.YK["12"],";align-self:start;padding:",m/* .spacing["24"] */.YK["24"],";width:100%;height:100%;> div{aspect-ratio:1 / 1;}"),fields:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;flex-direction:column;gap:",m/* .spacing["12"] */.YK["12"],";"),promptWrapper:/*#__PURE__*/(0,c/* .css */.AH)("position:relative;textarea{padding-bottom:",m/* .spacing["40"] */.YK["40"]," !important;}"),inspireButton:/*#__PURE__*/(0,c/* .css */.AH)(x/* .styleUtils.resetButton */.x.resetButton,";",b/* .typography.small */.I.small(),";position:absolute;height:28px;bottom:",m/* .spacing["12"] */.YK["12"],";left:",m/* .spacing["12"] */.YK["12"],";border:1px solid ",m/* .colorTokens.stroke.brand */.I6.stroke.brand,";border-radius:",m/* .borderRadius["4"] */.Vq["4"],";display:flex;align-items:center;gap:",m/* .spacing["4"] */.YK["4"],";color:",m/* .colorTokens.text.brand */.I6.text.brand,";padding-inline:",m/* .spacing["12"] */.YK["12"],";background-color:",m/* .colorTokens.background.white */.I6.background.white,";&:hover{background-color:",m/* .colorTokens.background.brand */.I6.background.brand,";color:",m/* .colorTokens.text.white */.I6.text.white,";}&:focus-visible{outline:2px solid ",m/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}&:disabled{background-color:",m/* .colorTokens.background.disable */.I6.background.disable,";color:",m/* .colorTokens.text.disable */.I6.text.disable,";}")};r.d(t,{},{u:L})},9815(e,t,r){/* import */var n=r(17190);/* import */var a=r(86686);/* import */var o=r(87385);/* import */var i=r(52639);/* import */var l=r(41594);/* import */var s=r(42771);/* import */var d=r(12470);/* import */var c=r(78353);/* import */var u=r(46225);/* import */var p=r(13448);/* import */var f=r(81547);/* import */var v=r(3013);/* import */var h=r(31569);/* import */var g=r(21678);/* import */var m=r(97200);/* import */var b=r(67035);/* import */var _=r(52874);/* import */var y=r(77794);/* import */var w=r(54449);function x(){var e=(0,o._)(["\n      background-position: top left;\n    "]);x=function t(){return e};return e}function A(){var e=(0,o._)(["\n      background-position: top right;\n      animation-delay: 0.5s;\n    "]);A=function t(){return e};return e}function Y(){var e=(0,o._)(["\n      background-position: bottom left;\n      animation-delay: 1.5s;\n    "]);Y=function t(){return e};return e}function k(){var e=(0,o._)(["\n      background-position: bottom right;\n      animation-delay: 1s;\n    "]);k=function t(){return e};return e}function I(){var e=(0,o._)(["\n      outline-color: ",";\n\n      [data-actions] {\n        opacity: 1;\n      }\n    "]);I=function t(){return e};return e}var D=[{label:(0,d.__)("Magic Fill","tutor"),value:"magic-fill",icon:/*#__PURE__*/(0,i/* .jsx */.Y)(u/* ["default"] */.A,{name:"magicWand",width:24,height:24})},// @TODO: will be implemented in the future
// {
//   label: __('Object eraser', __TUTOR_TEXT_DOMAIN__),
//   value: 'magic-erase',
//   icon: <SVGIcon name="eraser" width={24} height={24} />,
// },
// {
//   label: __('Variations', __TUTOR_TEXT_DOMAIN__),
//   value: 'variations',
//   icon: <SVGIcon name="reload" width={24} height={24} />,
// },
{label:(0,d.__)("Download","tutor"),value:"download",icon:/*#__PURE__*/(0,i/* .jsx */.Y)(u/* ["default"] */.A,{name:"download",width:24,height:24})}];var C=e=>{var t=e.src,r=e.loading,o=e.index;var s=(0,l.useRef)(null);var p=(0,a._)((0,l.useState)(false),2),f=p[0],_=p[1];var x=(0,w/* .useMagicImageGeneration */.A6)(),A=x.onDropdownMenuChange,Y=x.setCurrentImage,k=x.onCloseModal,I=x.field;var C=(0,m/* .useStoreAIGeneratedImageMutation */.ah)();if(r||!t){return/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:M.loader(o+1)})}return/*#__PURE__*/(0,i/* .jsxs */.FD)(i/* .Fragment */.FK,{children:[/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{css:M.image({isActive:C.isPending}),children:[/*#__PURE__*/(0,i/* .jsx */.Y)("img",{src:t,alt:(0,d.__)("Generated Image","tutor")}),/*#__PURE__*/(0,i/* .jsxs */.FD)("div",{"data-actions":true,children:[/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:M.useButton,children:/*#__PURE__*/(0,i/* .jsxs */.FD)(c/* ["default"] */.A,{variant:"primary",disabled:C.isPending,onClick:()=>(0,n._)(function*(){if(!t){return}var e=yield C.mutateAsync({image:t});if(e.data){I.onChange(e.data);k()}})(),loading:C.isPending,children:[/*#__PURE__*/(0,i/* .jsx */.Y)(u/* ["default"] */.A,{name:"download",width:24,height:24}),(0,d.__)("Use This","tutor")]})}),/*#__PURE__*/(0,i/* .jsx */.Y)(c/* ["default"] */.A,{variant:"primary",size:"icon",css:M.threeDots,ref:s,onClick:()=>_(true),children:/*#__PURE__*/(0,i/* .jsx */.Y)(u/* ["default"] */.A,{name:"threeDotsVertical",width:24,height:24})})]})]}),/*#__PURE__*/(0,i/* .jsx */.Y)(g/* ["default"] */.A,{triggerRef:s,isOpen:f,arrow:true,closePopover:()=>{_(false)},animationType:h/* .AnimationType.slideDown */.J6.slideDown,maxWidth:"160px",children:/*#__PURE__*/(0,i/* .jsx */.Y)("div",{css:M.dropdownOptions,children:/*#__PURE__*/(0,i/* .jsx */.Y)(v/* ["default"] */.A,{each:D,children:(e,r)=>/*#__PURE__*/(0,i/* .jsxs */.FD)("button",{type:"button",css:M.dropdownItem,onClick:()=>{switch(e.value){case"magic-fill":{Y(t);A(e.value);break}case"download":{var r="".concat((0,y/* .nanoid */.Ak)(),".png");(0,b/* .downloadBase64Image */.JD)(t,r);break}default:break}_(false)},children:[e.icon,e.label]},r)})})})]})};var S=/*#__PURE__*/(0,s/* .keyframes */.i7)("		0%{opacity:0.3;}25%{opacity:0.5;}50%{opacity:0.7;}75%{opacity:0.5;}100%{opacity:0.3;}");var M={loader:e=>/*#__PURE__*/(0,s/* .css */.AH)("border-radius:",p/* .borderRadius["12"] */.Vq["12"],";background:linear-gradient(\n      73.09deg,#ff9645 18.05%,#ff6471 30.25%,#cf6ebd 55.42%,#a477d1 71.66%,#3e64de 97.9%\n    );position:relative;width:100%;height:100%;background-size:612px 612px;opacity:0.3;transition:opacity 0.5s ease;animation:",S," 2s linear infinite;",e===1&&(0,s/* .css */.AH)(x())," ",e===2&&(0,s/* .css */.AH)(A()),"		",e===3&&(0,s/* .css */.AH)(Y()),"		",e===4&&(0,s/* .css */.AH)(k())),image:e=>{var t=e.isActive;return/*#__PURE__*/(0,s/* .css */.AH)("width:100%;height:100%;overflow:hidden;border-radius:",p/* .borderRadius["12"] */.Vq["12"],";position:relative;outline:2px solid transparent;outline-offset:2px;transition:border-radius 0.3s ease;[data-actions]{opacity:0;transition:opacity 0.3s ease;}img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;}",t&&(0,s/* .css */.AH)(I(),p/* .colorTokens.stroke.brand */.I6.stroke.brand),"    &:hover,&:focus-within{outline-color:",p/* .colorTokens.stroke.brand */.I6.stroke.brand,";[data-actions]{opacity:1;}}")},threeDots:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;top:",p/* .spacing["8"] */.YK["8"],";right:",p/* .spacing["8"] */.YK["8"],";border-radius:",p/* .borderRadius["4"] */.Vq["4"],";"),useButton:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;left:50%;bottom:",p/* .spacing["12"] */.YK["12"],";transform:translateX(-50%);button{display:inline-flex;align-items:center;gap:",p/* .spacing["4"] */.YK["4"],";}"),dropdownOptions:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;padding-block:",p/* .spacing["8"] */.YK["8"],";"),dropdownItem:/*#__PURE__*/(0,s/* .css */.AH)(f/* .typography.small */.I.small(),";",_/* .styleUtils.resetButton */.x.resetButton,";height:40px;display:flex;gap:",p/* .spacing["10"] */.YK["10"],";align-items:center;transition:background-color 0.3s ease;color:",p/* .colorTokens.text.title */.I6.text.title,";padding-inline:",p/* .spacing["8"] */.YK["8"],";cursor:pointer;svg{color:",p/* .colorTokens.icon["default"] */.I6.icon["default"],";}&:hover{background-color:",p/* .colorTokens.background.hover */.I6.background.hover,";}")};r.d(t,{},{z:C})},72283(e,t,r){/* import */var n=r(17190);/* import */var a=r(73229);/* import */var o=r(65880);/* import */var i=r(86686);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=r(4688);/* import */var c=r(42771);/* import */var u=r(12470);/* import */var p=r(78353);/* import */var f=r(94361);/* import */var v=r(46225);/* import */var h=r(15314);/* import */var g=r(74054);/* import */var m=r(13448);/* import */var b=r(81547);/* import */var _=r(59189);/* import */var y=r(44486);/* import */var w=r(34092);/* import */var x=r(97200);/* import */var A=r(67035);/* import */var Y=r(52874);/* import */var k=r(77794);/* import */var I=r(21055);/* import */var D=r(54449);/* import */var C=r(76657);var S=620;var M=620;var E=()=>{var e=(0,w/* .useFormWithGlobalError */.p)({defaultValues:{brush_size:40,prompt:""}});var t=(0,x/* .useMagicFillImageMutation */.wt)();var r=(0,s.useRef)(null);var m=(0,D/* .useMagicImageGeneration */.A6)(),b=m.onDropdownMenuChange,Y=m.currentImage,E=m.field,T=m.onCloseModal;var H=(0,x/* .useStoreAIGeneratedImageMutation */.ah)();var O=(0,y/* .useDebounce */.d)(e.watch("brush_size",40));var N=(0,i._)((0,s.useState)([]),2),K=N[0],P=N[1];var W=(0,i._)((0,s.useState)(1),2),L=W[0],R=W[1];var B=(0,s.useCallback)((e,t)=>{var n;var a=(n=r.current)===null||n===void 0?void 0:n.getContext("2d");if(!a){return}for(var o of t.slice(0,e)){a.putImageData(o,0,0)}},[]);(0,s.useEffect)(()=>{var e;var t=(e=r.current)===null||e===void 0?void 0:e.getContext("2d");if(!t){return}t.lineWidth=O},[O]);(0,s.useEffect)(()=>{var e=e=>{if(e.metaKey){if(e.shiftKey&&e.key.toUpperCase()==="Z"){B(L+1,K);R(e=>Math.min(e+1,K.length));return}if(e.key.toUpperCase()==="Z"){B(L-1,K);R(e=>Math.max(e-1,1));return}}};window.addEventListener("keydown",e);return()=>{window.removeEventListener("keydown",e)}},[L,K,B]);if(!Y){return null}return/*#__PURE__*/(0,l/* .jsxs */.FD)("form",{css:C/* .magicAIStyles.wrapper */.C.wrapper,onSubmit:e.handleSubmit(e=>(0,n._)(function*(){var n=r.current;var a=n===null||n===void 0?void 0:n.getContext("2d");if(!n||!a){return}var o={prompt:e.prompt,image:(0,A/* .getImageData */.M5)(n)};var i=yield t.mutateAsync(o);if(i){var l=new Image;l.onload=()=>{n.width=S;n.height=M;a.drawImage(l,0,0,n.width,n.height);a.lineWidth=O;a.lineJoin="round";a.lineCap="round"};l.src=i}})()),children:[/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:C/* .magicAIStyles.left */.C.left,children:/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.leftWrapper,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.actionBar,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.backButtonWrapper,children:[/*#__PURE__*/(0,l/* .jsx */.Y)("button",{type:"button",css:F.backButton,onClick:()=>b("generation"),children:/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{name:"arrowLeft"})}),(0,u.__)("Magic Fill","tutor")]}),/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.actions,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(p/* ["default"] */.A,{variant:"ghost",disabled:K.length===0,onClick:()=>{B(1,K);P(K.slice(0,1));R(1)},children:(0,u.__)("Revert to Original","tutor")}),/*#__PURE__*/(0,l/* .jsx */.Y)(f/* .Separator */.w,{variant:"vertical",css:/*#__PURE__*/(0,c/* .css */.AH)("min-height:16px;")}),/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.undoRedo,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(p/* ["default"] */.A,{variant:"ghost",size:"icon",disabled:L<=1,onClick:()=>{B(L-1,K);R(e=>Math.max(e-1,1))},children:/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{name:"undo",width:20,height:20})}),/*#__PURE__*/(0,l/* .jsx */.Y)(p/* ["default"] */.A,{variant:"ghost",size:"icon",disabled:L===K.length,onClick:()=>{B(L+1,K);R(e=>Math.min(e+1,K.length))},children:/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{name:"redo",width:20,height:20})})]})]})]}),/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.canvasAndLoading,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(I/* .DrawingCanvas */.f,{ref:r,width:S,height:M,src:Y,brushSize:O,trackStack:K,pointer:L,setTrackStack:P,setPointer:R}),/*#__PURE__*/(0,l/* .jsx */.Y)(_/* ["default"] */.A,{when:t.isPending,children:/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:F.loading})})]}),/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:F.footerActions,children:/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:F.footerActionsLeft,children:/*#__PURE__*/(0,l/* .jsx */.Y)(p/* ["default"] */.A,{variant:"secondary",onClick:()=>{var e="".concat((0,k/* .nanoid */.Ak)(),".png");var t=(0,A/* .getCanvas */.dX)(r).canvas;if(!t)return;(0,A/* .downloadBase64Image */.JD)((0,A/* .getImageData */.M5)(t),e)},children:/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{name:"download",width:24,height:24})})})})]})}),/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:C/* .magicAIStyles.right */.C.right,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.fields,children:[/*#__PURE__*/(0,l/* .jsx */.Y)(d/* .Controller */.xI,{control:e.control,name:"brush_size",render:e=>/*#__PURE__*/(0,l/* .jsx */.Y)(h/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:"Brush Size",min:1,max:100,isMagicAi:true,hasBorder:true}))}),/*#__PURE__*/(0,l/* .jsx */.Y)(d/* .Controller */.xI,{control:e.control,name:"prompt",render:e=>/*#__PURE__*/(0,l/* .jsx */.Y)(g/* ["default"] */.A,(0,o._)((0,a._)({},e),{label:(0,u.__)("Describe the Fill","tutor"),placeholder:(0,u.__)("Write 5 words to describe...","tutor"),rows:4,isMagicAi:true}))})]}),/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:[C/* .magicAIStyles.rightFooter */.C.rightFooter,/*#__PURE__*/(0,c/* .css */.AH)("margin-top:auto;")],children:/*#__PURE__*/(0,l/* .jsxs */.FD)("div",{css:F.footerButtons,children:[/*#__PURE__*/(0,l/* .jsxs */.FD)(p/* ["default"] */.A,{type:"submit",disabled:t.isPending||!e.watch("prompt"),children:[/*#__PURE__*/(0,l/* .jsx */.Y)(v/* ["default"] */.A,{name:"magicWand",width:24,height:24}),(0,u.__)("Generative Erase","tutor")]}),/*#__PURE__*/(0,l/* .jsx */.Y)(p/* ["default"] */.A,{variant:"primary_outline",disabled:t.isPending,loading:H.isPending,onClick:()=>(0,n._)(function*(){var e=(0,A/* .getCanvas */.dX)(r).canvas;if(!e)return;var t=yield H.mutateAsync({image:(0,A/* .getImageData */.M5)(e)});if(t.data){E.onChange(t.data);T()}})(),children:(0,u.__)("Use Image","tutor")})]})})]})]})};/* export default */const T=E;var H={loading:/*#__PURE__*/(0,c/* .keyframes */.i7)("0%{opacity:0;}50%{opacity:0.6;}100%{opacity:0;}"),walker:/*#__PURE__*/(0,c/* .keyframes */.i7)("0%{left:0%;}100%{left:100%;}")};var F={canvasAndLoading:/*#__PURE__*/(0,c/* .css */.AH)("position:relative;z-index:",m/* .zIndex.positive */.fE.positive,";"),loading:/*#__PURE__*/(0,c/* .css */.AH)("position:absolute;top:0;left:0;width:100%;height:100%;background:",m/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1,";opacity:0.6;transition:0.5s ease opacity;animation:",H.loading," 1s linear infinite;z-index:0;&::before{content:'';position:absolute;top:0;left:0;width:200px;height:100%;background:linear-gradient(\n        270deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.6) 51.13%,rgba(255,255,255,0) 100%\n      );animation:",H.walker," 1s linear infinite;}"),actionBar:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;"),fields:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;flex-direction:column;gap:",m/* .spacing["12"] */.YK["12"],";"),leftWrapper:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;flex-direction:column;gap:",m/* .spacing["8"] */.YK["8"],";padding-block:",m/* .spacing["16"] */.YK["16"],";"),footerButtons:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;flex-direction:column;gap:",m/* .spacing["8"] */.YK["8"],";"),footerActions:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;justify-content:space-between;"),footerActionsLeft:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;gap:",m/* .spacing["12"] */.YK["12"],";"),actions:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;gap:",m/* .spacing["16"] */.YK["16"],";"),undoRedo:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;gap:",m/* .spacing["12"] */.YK["12"],";"),backButtonWrapper:/*#__PURE__*/(0,c/* .css */.AH)("display:flex;align-items:center;gap:",m/* .spacing["8"] */.YK["8"],";",b/* .typography.body */.I.body("medium"),";color:",m/* .colorTokens.text.title */.I6.text.title,";"),backButton:/*#__PURE__*/(0,c/* .css */.AH)(Y/* .styleUtils.resetButton */.x.resetButton,";width:24px;height:24px;border-radius:",m/* .borderRadius["4"] */.Vq["4"],";border:1px solid ",m/* .colorTokens.stroke["default"] */.I6.stroke["default"],";display:flex;align-items:center;justify-content:center;"),image:/*#__PURE__*/(0,c/* .css */.AH)("width:492px;height:498px;position:relative;img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;}"),canvasWrapper:/*#__PURE__*/(0,c/* .css */.AH)("position:relative;"),customCursor:e=>/*#__PURE__*/(0,c/* .css */.AH)("position:absolute;width:",e,"px;height:",e,"px;border-radius:",m/* .borderRadius.circle */.Vq.circle,";background:linear-gradient(\n      73.09deg,rgba(255,150,69,0.4) 18.05%,rgba(255,100,113,0.4) 30.25%,rgba(207,110,189,0.4) 55.42%,rgba(164,119,209,0.4) 71.66%,rgba(62,100,222,0.4) 97.9%\n    );border:3px solid ",m/* .colorTokens.stroke.white */.I6.stroke.white,";pointer-events:none;transform:translate(-50%,-50%);z-index:",m/* .zIndex.highest */.fE.highest,";display:none;")};r.d(t,{},{A:T})},76657(e,t,r){/* import */var n=r(42771);/* import */var a=r(13448);var o={wrapper:/*#__PURE__*/(0,n/* .css */.AH)("min-width:1000px;display:grid;grid-template-columns:1fr 330px;",a/* .Breakpoint.tablet */.EA.tablet,"{min-width:auto;grid-template-columns:1fr;width:100%;}"),left:/*#__PURE__*/(0,n/* .css */.AH)("display:flex;justify-content:center;align-items:center;background-color:#f7f7f7;z-index:",a/* .zIndex.level */.fE.level,";"),right:/*#__PURE__*/(0,n/* .css */.AH)("padding:",a/* .spacing["20"] */.YK["20"],";display:flex;flex-direction:column;align-items:space-between;z-index:",a/* .zIndex.positive */.fE.positive,";"),rightFooter:/*#__PURE__*/(0,n/* .css */.AH)("display:flex;flex-direction:column;gap:",a/* .spacing["8"] */.YK["8"],";margin-top:auto;padding-top:80px;")};r.d(t,{},{C:o})},76023(e,t,r){/* import */var n=r(52639);/* import */var a=r(54449);/* import */var o=r(15296);/* import */var i=r(72283);/* import */var l=r(4429);function s(){var e=(0,a/* .useMagicImageGeneration */.A6)().state;switch(e){case"generation":return/*#__PURE__*/(0,n/* .jsx */.Y)(o/* .ImageGeneration */.u,{});case"magic-fill":return/*#__PURE__*/(0,n/* .jsx */.Y)(i/* ["default"] */.A,{});default:return null}}var d=e=>{var t=e.title,r=e.icon,o=e.closeModal,i=e.field,d=e.fieldState;return/*#__PURE__*/(0,n/* .jsx */.Y)(l/* ["default"] */.A,{onClose:o,title:t,icon:r,maxWidth:1e3,children:/*#__PURE__*/(0,n/* .jsx */.Y)(a/* .MagicImageGenerationProvider */.co,{field:i,fieldState:d,onCloseModal:o,children:/*#__PURE__*/(0,n/* .jsx */.Y)(s,{})})})};/* export default */const c=d;r.d(t,{},{A:c})},37547(e,t,r){/* import */var n=r(87385);/* import */var a=r(52639);/* import */var o=r(42771);/* import */var i=r(46225);/* import */var l=r(27246);/* import */var s=r(75823);/* import */var d=r(19393);/* import */var c=r(13448);/* import */var u=r(81547);/* import */var p=r(59189);/* import */var f=r(5387);/* import */var v=r(52874);function h(){var e=(0,n._)(["\n      max-width: 100vw;\n      width: 100vw;\n      height: 100vh;\n      margin-top: ",";\n    "]);h=function t(){return e};return e}function g(){var e=(0,n._)(["\n      height: calc(100% - ","px);\n    "]);g=function t(){return e};return e}var m=e=>{var t=e.children,r=e.onClose,n=e.title,o=e.subtitle,d=e.icon,c=e.headerChildren,u=e.entireHeader,v=e.actions,h=e.maxWidth,g=h===void 0?1218:h,m=e.blurTriggerElement,b=m===void 0?true:m,y=e.fullScreen,w=y===void 0?false:y;(0,f/* .useScrollLock */.K$)();return/*#__PURE__*/(0,a/* .jsx */.Y)(s/* ["default"] */.A,{blurPrevious:b,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:_.container({maxWidth:g,isFullScreen:w}),children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:_.header({hasHeaderChildren:!!c}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:u,fallback:/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:_.headerContent,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:_.iconWithTitle,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:d,children:d}),/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:n,children:/*#__PURE__*/(0,a/* .jsx */.Y)("h6",{css:_.title,title:typeof n==="string"?n:"",children:n})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:o,children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:_.subtitle,children:o})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:_.headerChildren,children:/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:c,children:c})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:_.actionsWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(p/* ["default"] */.A,{when:v,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",css:_.closeButton,onClick:r,children:/*#__PURE__*/(0,a/* .jsx */.Y)(i/* ["default"] */.A,{name:"times",width:14,height:14})}),children:v})})]}),children:u})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:_.content({isFullScreen:w}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(l/* ["default"] */.A,{children:t})})]})})};/* export default */const b=m;var _={container:e=>{var t=e.maxWidth,r=e.isFullScreen;return/*#__PURE__*/(0,o/* .css */.AH)("position:relative;background:",c/* .colorTokens.background.white */.I6.background.white,";margin:",d/* .modal.MARGIN_TOP */.yl.MARGIN_TOP,"px auto ",c/* .spacing["24"] */.YK["24"],";height:100%;max-width:",t,"px;box-shadow:",c/* .shadow.modal */.r7.modal,";border-radius:",c/* .borderRadius["10"] */.Vq["10"],";overflow:hidden;bottom:0;z-index:",c/* .zIndex.modal */.fE.modal,";width:100%;",r&&(0,o/* .css */.AH)(h(),d/* .WP_ADMIN_BAR_HEIGHT */.I4)," ",c/* .Breakpoint.smallTablet */.EA.smallTablet,"{width:90%;}")},header:e=>{var t=e.hasHeaderChildren;return/*#__PURE__*/(0,o/* .css */.AH)("display:grid;grid-template-columns:",t?"1fr auto 1fr":"1fr auto auto",";gap:",c/* .spacing["8"] */.YK["8"],";align-items:center;width:100%;height:",d/* .modal.HEADER_HEIGHT */.yl.HEADER_HEIGHT,"px;background:",c/* .colorTokens.background.white */.I6.background.white,";border-bottom:1px solid ",c/* .colorTokens.stroke.divider */.I6.stroke.divider,";position:sticky;")},headerContent:/*#__PURE__*/(0,o/* .css */.AH)("place-self:center start;display:inline-flex;align-items:center;gap:",c/* .spacing["12"] */.YK["12"],";padding-left:",c/* .spacing["24"] */.YK["24"],";",c/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding-left:",c/* .spacing["16"] */.YK["16"],";}"),headerChildren:/*#__PURE__*/(0,o/* .css */.AH)("place-self:center center;"),iconWithTitle:/*#__PURE__*/(0,o/* .css */.AH)("display:inline-flex;align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";flex-shrink:0;color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";"),title:/*#__PURE__*/(0,o/* .css */.AH)(u/* .typography.heading6 */.I.heading6("medium"),";color:",c/* .colorTokens.text.title */.I6.text.title,";text-transform:none;letter-spacing:normal;"),subtitle:/*#__PURE__*/(0,o/* .css */.AH)(v/* .styleUtils.text.ellipsis */.x.text.ellipsis(1)," ",u/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";padding-left:",c/* .spacing["12"] */.YK["12"],";border-left:1px solid ",c/* .colorTokens.icon.hints */.I6.icon.hints,";"),actionsWrapper:/*#__PURE__*/(0,o/* .css */.AH)("place-self:center end;display:inline-flex;gap:",c/* .spacing["16"] */.YK["16"],";padding-right:",c/* .spacing["24"] */.YK["24"],";",c/* .Breakpoint.smallMobile */.EA.smallMobile,"{padding-right:",c/* .spacing["16"] */.YK["16"],";}"),closeButton:/*#__PURE__*/(0,o/* .css */.AH)(v/* .styleUtils.resetButton */.x.resetButton,";display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:",c/* .borderRadius.circle */.Vq.circle,";background:",c/* .colorTokens.background.white */.I6.background.white,";&:focus,&:active,&:hover{background:",c/* .colorTokens.background.white */.I6.background.white,";}svg{color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";transition:color 0.3s ease-in-out;}:hover{svg{color:",c/* .colorTokens.icon.hover */.I6.icon.hover,";}}:focus{box-shadow:",c/* .shadow.focus */.r7.focus,";}"),content:e=>{var t=e.isFullScreen;return/*#__PURE__*/(0,o/* .css */.AH)("height:calc(100% - ",d/* .modal.HEADER_HEIGHT */.yl.HEADER_HEIGHT+d/* .modal.MARGIN_TOP */.yl.MARGIN_TOP,"px);background-color:",c/* .colorTokens.surface.courseBuilder */.I6.surface.courseBuilder,";overflow-x:hidden;",v/* .styleUtils.overflowYAuto */.x.overflowYAuto," ",t&&(0,o/* .css */.AH)(g(),d/* .modal.HEADER_HEIGHT */.yl.HEADER_HEIGHT))}};r.d(t,{},{A:b})},44486(e,t,r){/* import */var n=r(86686);/* import */var a=r(41594);var o=function e(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:300;var r=(0,n._)((0,a.useState)(e),2),o=r[0],i=r[1];(0,a.useEffect)(()=>{var r=setTimeout(()=>{i(e)},t);return()=>{clearTimeout(r)}},[e,t]);return o};r.d(t,{},{d:o})},43642(e,t,r){/* import */var n=r(73229);/* import */var a=r(86686);/* import */var o=r(41594);/* import */var i=r(49842);var l={defaultValue:false};var s=e=>{var t=(0,o.useRef)(null);var r=(0,n._)({},l,e);var s=(0,a._)((0,o.useState)(r.defaultValue),2),d=s[0],c=s[1];(0,o.useEffect)(()=>{if(!(0,i/* .isDefined */.O9)(t.current)){return}if(t.current.scrollHeight<=t.current.clientHeight){c(false);return}var e=e=>{var t=e.target;if(t.scrollTop+t.clientHeight>=t.scrollHeight){c(false);return}c(t.scrollTop>=0)};t.current.addEventListener("scroll",e);return()=>{var r;(r=t.current)===null||r===void 0?void 0:r.removeEventListener("scroll",e)};// eslint-disable-next-line react-hooks/exhaustive-deps
},[t.current]);return{ref:t,isScrolling:d}};r.d(t,{},{$:s})},87752(e,t,r){/* import */var n=r(86686);/* import */var a=r(41594);var o="data-tutor-motion";var i=()=>{if(typeof document==="undefined"){return null}return document.documentElement.getAttribute(o)};var l=()=>{if(typeof window==="undefined"||!window.matchMedia){return false}return window.matchMedia("(prefers-reduced-motion: reduce)").matches};var s=()=>{var e=i();// Explicit override always wins.
if(e==="reduce")return true;// 'auto' (or unset) defers to the OS/browser setting.
return l()};/**
 * Resolves whether motion should be reduced, honoring:
 * - data-tutor-motion="reduce" on <html>  -> always reduce
 * - data-tutor-motion="auto" (or absent)  -> defer to prefers-reduced-motion
 */var d=()=>{var e=(0,n._)((0,a.useState)(s),2),t=e[0],r=e[1];(0,a.useEffect)(()=>{if(typeof window==="undefined"||!window.matchMedia){return}var e=window.matchMedia("(prefers-reduced-motion: reduce)");var t=()=>r(s());t();e.addEventListener("change",t);// In case data-tutor-motion is toggled at runtime (e.g. a settings panel)
var n=new MutationObserver(t);n.observe(document.documentElement,{attributes:true,attributeFilter:[o]});return()=>{e.removeEventListener("change",t);n.disconnect()}},[]);return t};r.d(t,{},{j:d})},75532(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(86686);/* import */var i=r(41594);/* import */var l=r(12470);/* import */var s=r(40925);var d=e=>{var t=e.options,r=t===void 0?{}:t,d=e.onChange,c=e.initialFiles;var u=(0,s/* .useToast */.d)().showToast;var p=(0,i.useMemo)(()=>c?Array.isArray(c)?c:[c]:[],[c]);var f=(0,i.useMemo)(()=>(0,a._)((0,n._)({},r,r.type?{library:{type:r.type}}:{}),{multiple:r.multiple?r.multiple===true?"add":r.multiple:false}),[r]);var v=(0,o._)((0,i.useState)(p),2),h=v[0],g=v[1];(0,i.useEffect)(()=>{if(p&&!h.length){g(p)}},[h,p]);var m=(0,i.useCallback)(()=>{var e;if(!((e=window.wp)===null||e===void 0?void 0:e.media)){// eslint-disable-next-line no-console
console.error("WordPress media library is not available");return}var t=window.wp.media(f);t.on("close",()=>{if(t.$el){t.$el.parent().parent().remove()}});t.on("open",()=>{var e=t.state().get("selection");t.$el.attr("data-focus-trap","true");e.reset();h.forEach(t=>{var r=window.wp.media.attachment(t.id);if(r){r.fetch();e.add(r)}})});t.on("select",()=>{var e=t.state().get("selection").toJSON();var r=new Set(e.map(e=>e.id));var n=h.filter(e=>r.has(e.id));var a=e.reduce((e,t)=>{if(n.some(e=>e.id===t.id)){return e}if(f.maxFileSize&&t.filesizeInBytes>f.maxFileSize){u({// translators: %s is the file title
message:(0,l.sprintf)((0,l.__)("%s size exceeds the maximum allowed size","tutor"),t.title),type:"danger"});return e}var r={id:t.id,title:t.title,url:t.url,name:t.title,size:t.filesizeHumanReadable,size_bytes:t.filesizeInBytes,ext:t.filename.split(".").pop()||""};e.push(r);return e},[]);var o=f.multiple?[...n,...a]:a.slice(0,1);if(f.maxFiles&&o.length>f.maxFiles){u({// translators: %d is the maximum number of files allowed.
message:(0,l.sprintf)((0,l.__)("Cannot select more than %d files","tutor"),f.maxFiles),type:"warning"});return}g(o);d===null||d===void 0?void 0:d(f.multiple?o:o[0]||null);t.close()});t.open()},[f,d,h,u]);var b=(0,i.useCallback)(()=>{g([]);d===null||d===void 0?void 0:d(f.multiple?[]:null)},[f.multiple,d]);return{openMediaLibrary:m,existingFiles:h,resetFiles:b}};/* export default */const c=d;r.d(t,{},{A:c})},88893(e,t,r){/* import */var n=r(86686);/* import */var a=r(87385);/* import */var o=r(52639);/* import */var i=r(41594);/* import */var l=r(42771);/* import */var s=r(13448);/* import */var d=r(52874);function c(){var e=(0,a._)(["\n      flex-direction: column;\n      align-items: start;\n      box-shadow: none;\n    "]);c=function t(){return e};return e}function u(){var e=(0,a._)(["\n      width: 3px;\n      height: ","px;\n      top: ","px;\n      bottom: auto;\n      border-radius: 0 "," "," 0;\n    "]);u=function t(){return e};return e}function p(){var e=(0,a._)(["\n      width: 100%;\n      border-bottom: 1px solid ",";\n      justify-content: flex-start;\n\n      &:hover,\n      &:focus,\n      &:active {\n        border-bottom: 1px solid ",";\n      }\n    "]);p=function t(){return e};return e}function f(){var e=(0,a._)(["\n      &,\n      &:hover,\n      &:focus,\n      &:active {\n        background-color: ",";\n        color: ",";\n      }\n\n      & > span {\n        color: ",";\n      }\n\n      & > svg {\n        color: ",";\n      }\n    "]);f=function t(){return e};return e}var v=e=>{var t=e.activeTab,r=e.onChange,a=e.tabList,l=e.orientation,s=l===void 0?"horizontal":l,d=e.disabled,c=d===void 0?false:d,u=e.wrapperCss;var p=(0,i.useRef)(a.map(()=>/*#__PURE__*/(0,i.createRef)()));var f=(0,n._)((0,i.useState)(),2),v=f[0],h=f[1];(0,i.useEffect)(()=>{var e=a.reduce((e,t,r)=>{var n,a,o,i;var l=p.current[r];var s={width:((n=l.current)===null||n===void 0?void 0:n.offsetWidth)||0,height:((a=l.current)===null||a===void 0?void 0:a.offsetHeight)||0,left:((o=l.current)===null||o===void 0?void 0:o.offsetLeft)||0,top:((i=l.current)===null||i===void 0?void 0:i.offsetTop)||0};e[t.value]=s;return e},{});h(e)},[a]);return/*#__PURE__*/(0,o/* .jsxs */.FD)("div",{css:g.container,children:[/*#__PURE__*/(0,o/* .jsx */.Y)("div",{css:[g.wrapper(s),u],role:"tablist",children:a.map((e,n)=>{return/*#__PURE__*/(0,o/* .jsxs */.FD)("button",{onClick:()=>{r(e.value)},css:g.tabButton({isActive:t===e.value,orientation:s}),disabled:c||e.disabled,type:"button",role:"tab","aria-selected":t===e.value?"true":"false",ref:p.current[n],children:[e.icon,e.label,e.count!==undefined&&/*#__PURE__*/(0,o/* .jsxs */.FD)("span",{children:[" (",e.count<10&&e.count>0?"0".concat(e.count):e.count,")"]}),e.activeBadge&&/*#__PURE__*/(0,o/* .jsx */.Y)("span",{css:g.activeBadge})]},n)})}),/*#__PURE__*/(0,o/* .jsx */.Y)("span",{css:g.indicator((v===null||v===void 0?void 0:v[t])||{width:0,height:0,left:0,top:0},s)})]})};/* export default */const h=v;var g={container:/*#__PURE__*/(0,l/* .css */.AH)("position:relative;width:100%;"),wrapper:e=>/*#__PURE__*/(0,l/* .css */.AH)("width:100%;display:flex;justify-items:left;align-items:center;flex-wrap:wrap;box-shadow:",s/* .shadow.tabs */.r7.tabs,";",e==="vertical"&&(0,l/* .css */.AH)(c())),indicator:(e,t)=>/*#__PURE__*/(0,l/* .css */.AH)("width:",e.width,"px;height:3px;position:absolute;left:",e.left,"px;bottom:0;background:",s/* .colorTokens.brand.blue */.I6.brand.blue,";border-radius:",s/* .borderRadius["4"] */.Vq["4"]," ",s/* .borderRadius["4"] */.Vq["4"]," 0 0;transition:all 0.3s cubic-bezier(0.4,0,0.2,1) 0ms;:dir(rtl){left:auto;right:",e.left,"px;}",t==="vertical"&&(0,l/* .css */.AH)(u(),e.height,e.top,s/* .borderRadius["4"] */.Vq["4"],s/* .borderRadius["4"] */.Vq["4"])),tabButton:e=>{var t=e.isActive,r=e.orientation;return/*#__PURE__*/(0,l/* .css */.AH)(d/* .styleUtils.resetButton */.x.resetButton,";font-size:",s/* .fontSize["15"] */.J["15"],";line-height:",s/* .lineHeight["20"] */.K_["20"],";display:flex;justify-content:center;align-items:center;gap:",s/* .spacing["6"] */.YK["6"],";padding:",s/* .spacing["12"] */.YK["12"]," ",s/* .spacing["20"] */.YK["20"],";color:",s/* .colorTokens.text.subdued */.I6.text.subdued,";min-width:130px;position:relative;transition:color 0.3s ease-in-out;border-radius:0px;&:hover,&:focus,&:active{background-color:transparent;color:",s/* .colorTokens.text.subdued */.I6.text.subdued,";box-shadow:none;}& > svg{color:",s/* .colorTokens.icon["default"] */.I6.icon["default"],";}",r==="vertical"&&(0,l/* .css */.AH)(p(),s/* .colorTokens.stroke.border */.I6.stroke.border,s/* .colorTokens.stroke.border */.I6.stroke.border)," ",t&&(0,l/* .css */.AH)(f(),s/* .colorTokens.background.white */.I6.background.white,s/* .colorTokens.text.primary */.I6.text.primary,s/* .colorTokens.text.subdued */.I6.text.subdued,s/* .colorTokens.icon.brand */.I6.icon.brand),"    &:disabled{color:",s/* .colorTokens.text.disable */.I6.text.disable,";&::before{background:",s/* .colorTokens.text.disable */.I6.text.disable,";}}&:focus-visible{outline:2px solid ",s/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:-2px;border-radius:",s/* .borderRadius["4"] */.Vq["4"],";}")},activeBadge:/*#__PURE__*/(0,l/* .css */.AH)("display:inline-block;height:8px;width:8px;border-radius:",s/* .borderRadius.circle */.Vq.circle,";background-color:",s/* .colorTokens.color.success["80"] */.I6.color.success["80"],";")};r.d(t,{},{A:h})},98005(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7084);/* import */var i=r(87385);/* import */var l=r(52639);/* import */var s=r(41594);/* import */var d=/*#__PURE__*/r.n(s);/* import */var c=r(42771);/* import */var u=r(18853);/* import */var p=/*#__PURE__*/r.n(u);/* import */var f=r(46225);/* import */var v=r(13448);/* import */var h=r(81547);/* import */var g=r(31569);/* import */var m=r(84206);/* import */var b=r(52874);/* import */var _=r(21678);function y(){var e=(0,i._)(["\n      padding-block: ",";\n    "]);y=function t(){return e};return e}function w(){var e=(0,i._)(["\n      padding: "," ",";\n      ",";\n    "]);w=function t(){return e};return e}function x(){var e=(0,i._)(["\n      color: ",";\n      svg {\n        color: ",";\n      }\n\n      &:hover:not(:disabled) {\n        color: ",";\n        background-color: ",";\n\n        svg {\n          color: ",";\n        }\n      }\n\n      &:active {\n        color: ",";\n        background-color: ",";\n\n        svg {\n          color: ",";\n        }\n      }\n    "]);x=function t(){return e};return e}function A(){var e=(0,i._)(["\n      background-color: ",";\n      svg {\n        color: ",";\n      }\n    "]);A=function t(){return e};return e}function Y(){var e=(0,i._)(["\n      background-color: ",";\n      :hover {\n        background-color: ",";\n        svg {\n          color: ",";\n        }\n      }\n    "]);Y=function t(){return e};return e}var k=e=>{var t=e.text,r=e.icon,i=e.onClick,s=e.onClosePopover,d=e.isTrash,c=d===void 0?false:d,u=e.size,p=u===void 0?"medium":u,f=e.buttonCss,v=e.disabled,h=(0,o._)(e,["text","icon","onClick","onClosePopover","isTrash","size","buttonCss","disabled"]);return/*#__PURE__*/(0,l/* .jsxs */.FD)("button",(0,a._)((0,n._)({type:"button",css:[C.option({isTrash:c,size:p}),f],onClick:e=>{if(i){i(e)}if(s){s()}},disabled:v},h),{children:[r&&r,/*#__PURE__*/(0,l/* .jsx */.Y)("span",{children:t})]}))};var I=e=>{var t=e.onClick,r=e.isOpen,i=e.disabled,c=i===void 0?false:i,u=e.closePopover,p=e.placement,v=p===void 0?m/* .POPOVER_PLACEMENTS.BOTTOM_RIGHT */.zA.BOTTOM_RIGHT:p,h=e.children,b=e.animationType,y=b===void 0?g/* .AnimationType.slideLeft */.J6.slideLeft:b,w=e.dotsOrientation,x=w===void 0?"horizontal":w,A=e.maxWidth,Y=A===void 0?"148px":A,k=e.isInverse,I=k===void 0?false:k,D=e.arrow,S=D===void 0?false:D,M=e.size,E=M===void 0?"medium":M,T=e.closeOnEscape,H=T===void 0?true:T,F=e.wrapperCss,O=(0,o._)(e,["onClick","isOpen","disabled","closePopover","placement","children","animationType","dotsOrientation","maxWidth","isInverse","arrow","size","closeOnEscape","wrapperCss"]);var N=(0,s.useRef)(null);return/*#__PURE__*/(0,l/* .jsxs */.FD)(l/* .Fragment */.FK,{children:[/*#__PURE__*/(0,l/* .jsx */.Y)("button",(0,a._)((0,n._)({type:"button",ref:N,onClick:t,css:[C.button({isOpen:r,isInverse:I,isDisabled:c}),F],disabled:c},O),{children:/*#__PURE__*/(0,l/* .jsx */.Y)(f/* ["default"] */.A,{name:x==="horizontal"?"threeDots":"threeDotsVertical",width:32,height:32})})),/*#__PURE__*/(0,l/* .jsx */.Y)(_/* ["default"] */.A,{gap:13,maxWidth:Y,placement:v,triggerRef:N,isOpen:r,closePopover:u,animationType:y,arrow:S,closeOnEscape:H,children:/*#__PURE__*/(0,l/* .jsx */.Y)("div",{css:C.wrapper({size:E}),children:d().Children.map(h,e=>{if(/*#__PURE__*/(d()).isValidElement(e)){var t={size:E};return/*#__PURE__*/(d()).cloneElement(e,t)}return e})})})]})};I.Option=k;/* export default */const D=I;var C={wrapper:e=>{var t=e.size,r=t===void 0?"medium":t;return/*#__PURE__*/(0,c/* .css */.AH)("padding-block:",v/* .spacing["8"] */.YK["8"],";position:relative;",r==="small"&&(0,c/* .css */.AH)(y(),v/* .spacing["4"] */.YK["4"]))},option:e=>{var t=e.isTrash,r=t===void 0?false:t,n=e.size,a=n===void 0?"medium":n;return/*#__PURE__*/(0,c/* .css */.AH)(b/* .styleUtils.resetButton */.x.resetButton,";",h/* .typography.body */.I.body(),";width:100%;padding:",v/* .spacing["10"] */.YK["10"]," ",v/* .spacing["20"] */.YK["20"],";transition:background-color 0.3s ease-in-out;cursor:pointer;display:flex;align-items:center;gap:",v/* .spacing["8"] */.YK["8"],";&:focus,&:active,&:hover{background:none;color:",v/* .colorTokens.text.primary */.I6.text.primary,";}svg{flex-shrink:0;color:",v/* .colorTokens.icon["default"] */.I6.icon["default"],";}",a==="small"&&(0,c/* .css */.AH)(w(),v/* .spacing["8"] */.YK["8"],v/* .spacing["16"] */.YK["16"],h/* .typography.small */.I.small("medium")),":hover:not(:disabled){background-color:",v/* .colorTokens.background.hover */.I6.background.hover,";color:",v/* .colorTokens.text.title */.I6.text.title,";svg{color:",v/* .colorTokens.icon.hover */.I6.icon.hover,";filter:grayscale(0%);}}:disabled{cursor:not-allowed;color:",v/* .colorTokens.text.disable */.I6.text.disable,";svg{color:",v/* .colorTokens.icon.disable.background */.I6.icon.disable.background,";}}",r&&(0,c/* .css */.AH)(x(),v/* .colorTokens.text.error */.I6.text.error,v/* .colorTokens.icon.error */.I6.icon.error,v/* .colorTokens.text.error */.I6.text.error,p()(v/* .colorTokens.bg.error */.I6.bg.error,.1),v/* .colorTokens.icon.error */.I6.icon.error,v/* .colorTokens.text.error */.I6.text.error,v/* .colorTokens.color.danger["40"] */.I6.color.danger["40"],v/* .colorTokens.icon.error */.I6.icon.error),":focus-visible{outline:2px solid ",v/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:-4px;border-radius:",v/* .borderRadius.input */.Vq.input,";}")},button:e=>{var t=e.isOpen,r=t===void 0?false:t,n=e.isInverse,a=n===void 0?false:n,o=e.isDisabled,i=o===void 0?false:o;return/*#__PURE__*/(0,c/* .css */.AH)(b/* .styleUtils.resetButton */.x.resetButton,";width:32px;height:32px;border-radius:",v/* .borderRadius.circle */.Vq.circle,";display:flex;justify-content:center;align-items:center;transition:background-color 0.3s ease-in-out;svg{color:",v/* .colorTokens.icon["default"] */.I6.icon["default"],";flex-shrink:0;}:hover{background-color:",v/* .colorTokens.background.hover */.I6.background.hover,";svg{color:",v/* .colorTokens.icon["default"] */.I6.icon["default"],";}}&:focus,&:active{background:none;}&:focus-visible{outline:2px solid ",v/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}",r&&(0,c/* .css */.AH)(A(),v/* .colorTokens.background.hover */.I6.background.hover,v/* .colorTokens.icon.brand */.I6.icon.brand)," ",a&&(0,c/* .css */.AH)(Y(),v/* .colorTokens.background.white */.I6.background.white,v/* .colorTokens.background.white */.I6.background.white,!i&&v/* .colorTokens.icon.brand */.I6.icon.brand),":disabled{cursor:not-allowed;}")}};r.d(t,{},{A:D})},68677(e,t,r){/* import */var n=r(73229);/* import */var a=r(37586);/* import */var o=r(19005);/* import */var i=r(32047);/* import */var l=r(77239);/* import */var s=r(94812);var d=e=>{return l/* .wpAjaxInstance.get */.b.get(s/* ["default"].GET_COURSE_LIST */.A.GET_COURSE_LIST,{params:e})};var c=e=>{var t=e.params,r=e.isEnabled;return(0,a/* .useQuery */.I)({queryKey:["PrerequisiteCourses",t],queryFn:()=>d((0,n._)({exclude:t.exclude,limit:t.limit,offset:t.offset,filter:t.filter},t.post_status&&{post_status:t.post_status})).then(e=>e.data),placeholderData:o/* .keepPreviousData */.rX,enabled:r})};var u=e=>{var t=e.courseId,r=e.builder;return l/* .wpAjaxInstance.post */.b.post(s/* ["default"].TUTOR_UNLINK_PAGE_BUILDER */.A.TUTOR_UNLINK_PAGE_BUILDER,{course_id:t,builder:r})};var p=()=>{return(0,i/* .useMutation */.n)({mutationFn:u})};var f=e=>{return wpAjaxInstance.get(endpoints.BUNDLE_LIST,{params:e})};var v=e=>{var t=e.params,r=e.isEnabled;return useQuery({queryKey:["PrerequisiteCourses",t],queryFn:()=>f(_object_spread({exclude:t.exclude,limit:t.limit,offset:t.offset,filter:t.filter},t.post_status&&{post_status:t.post_status})).then(e=>e.data),placeholderData:keepPreviousData,enabled:r})};r.d(t,{},{TM:c,gr:p})},66317(e,t,r){/* import */var n=r(73229);/* import */var a=r(65880);/* import */var o=r(7697);/* import */var i=r(905);var l=e=>(0,i/* .defaultAnimateLayoutChanges */.uU)((0,a._)((0,n._)({},e),{wasDragging:true}));var s={droppable:{strategy:o/* .MeasuringStrategy.Always */.Pf.Always}};r.d(t,{},{J:l,s:s})},67035(e,t,r){/* import */var n=r(17190);function a(e,t){e.lineTo(t.x,t.y);e.stroke()}function o(e,t){var r=t.x-e.x;var n=t.y-e.y;return Math.sqrt(r*r+n*n)}function i(e){var t=atob(e.split(",")[1]);var r=e.split(",")[0].split(":")[1].split(";")[0];var n=new ArrayBuffer(t.length);var a=new Uint8Array(n);for(var o=0;o<t.length;o++){a[o]=t.charCodeAt(o)}return new Blob([n],{type:r})}function l(e,t){return(0,n._)(function*(){if(e.startsWith("http://")||e.startsWith("https://")){try{var r=yield fetch(e);var n=yield r.blob();var a=document.createElement("a");a.href=URL.createObjectURL(n);a.download=t;document.body.appendChild(a);a.click();document.body.removeChild(a);return}catch(e){// Fallback to base64 processing if fetch fails
}}var o=i(e);var l=document.createElement("a");l.href=URL.createObjectURL(o);l.download=t;document.body.appendChild(l);l.click();document.body.removeChild(l)})()}function s(e,t){var r=document.createElement("canvas");r.width=1024;r.height=1024;var n=r.getContext("2d");n===null||n===void 0?void 0:n.putImageData(e,0,0);n===null||n===void 0?void 0:n.drawImage(r,0,0,1024,1024);return new Promise(e=>{r.toBlob(r=>{if(!r){e(null);return}e(new File([r],t,{type:"image/png"}))})})}var d=e=>{if(e&&typeof e!=="function"&&e.current){var t=e.current;var r=t.getContext("2d");return{canvas:t,context:r}}return{canvas:null,context:null}};var c=e=>{return e.toDataURL("image/png")};r.d(t,{},{JD:l,KG:o,M5:c,dX:d,kd:a})},38130(){/**
 * The symbol to access the `TZDate`'s function to construct a new instance from
 * the provided value. It helps date-fns to inherit the time zone.
 */const e=Symbol.for("constructDateFrom")},37877(e,t,r){/* import */var n=r(28092);/* import */var a=r(34882);class o extends a/* .TZDateMini */.q{//#region static
static tz(e,...t){return t.length?new o(...t,e):new o(Date.now(),e)}//#endregion
//#region representation
toISOString(){const[e,t,r]=this.tzComponents();const n=`${e}${t}:${r}`;return this.internal.toISOString().slice(0,-1)+n}toString(){// "Tue Aug 13 2024 07:50:19 GMT+0800 (Singapore Standard Time)";
return`${this.toDateString()} ${this.toTimeString()}`}toDateString(){// toUTCString returns RFC 7231 ("Mon, 12 Aug 2024 23:36:08 GMT")
const[e,t,r,n]=this.internal.toUTCString().split(" ");// "Tue Aug 13 2024"
return`${e?.slice(0,-1)} ${r} ${t} ${n}`}toTimeString(){// toUTCString returns RFC 7231 ("Mon, 12 Aug 2024 23:36:08 GMT")
const e=this.internal.toUTCString().split(" ")[4];const[t,r,a]=this.tzComponents();// "07:42:23 GMT+0800 (Singapore Standard Time)"
return`${e} GMT${t}${r}${a} (${(0,n/* .tzName */.K)(this.timeZone,this)})`}toLocaleString(e,t){return Date.prototype.toLocaleString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}toLocaleDateString(e,t){return Date.prototype.toLocaleDateString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}toLocaleTimeString(e,t){return Date.prototype.toLocaleTimeString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}//#endregion
//#region private
tzComponents(){const e=this.getTimezoneOffset();const t=e>0?"-":"+";const r=String(Math.floor(Math.abs(e)/60)).padStart(2,"0");const n=String(Math.abs(e)%60).padStart(2,"0");return[t,r,n]}//#endregion
withTimeZone(e){return new o(+this,e)}//#region date-fns integration
[Symbol.for("constructDateFrom")](e){return new o(+new Date(e),this.timeZone)}}r.d(t,{},{B:o})},34882(e,t,r){/* import */var n=r(56996);// TZDate stores time in two `Date` objects because native `Date` can only
// expose local fields in the system time zone.
//
// The external date (`this`) stores the real timestamp. It is the value used by
// `getTime()`, `valueOf()`, UTC getters/setters, comparisons, and arithmetic.
// Its local getters are not used for target-zone fields because they would read
// the timestamp through the system time zone.
//
// The internal date (`this.internal`) stores the target-zone wall-clock fields.
// We read and write those fields through UTC getters/setters so the host system
// time zone cannot reinterpret them. For example, `getHours()` returns
// `internal.getUTCHours()`, and `setHours()` writes `internal.setUTCHours(...)`.
//
// Syncing moves data between the two representations:
//
// - `syncToInternal` starts from the external timestamp and rebuilds internal
//   wall-clock fields using `this.timeZone` offset.
//
// - `syncFromInternal` starts from internal wall-clock fields, writes them into
//   the external date, then adjusts that timestamp for the system/target offset
//   difference and DST edge cases.
//
// The public TZDate value is the combination of both: external is the instant,
// internal is the wall-clock view of that instant in `this.timeZone`.
class a extends Date{//#region static
constructor(...e){super();// Time zone string is always the last string argument unless date string
// is passed (as a single argument).
if(e.length>1&&typeof e[e.length-1]==="string"){this.timeZone=e.pop()}this.internal=new Date;// Validate the time zone by checking its offset.
if(isNaN((0,n/* .tzOffset */.Y)(this.timeZone,this))){this.setTime(NaN)}else{if(!e.length){// No arguments passed: use current time
this.setTime(Date.now())}else if(typeof e[0]==="number"&&(e.length===1||e.length===2&&typeof e[1]!=="number")){// Timestamp passed: use it as is
this.setTime(e[0])}else if(typeof e[0]==="string"){// `Date` string passed: parse it as external date
this.setTime(+new Date(e[0]))}else if(e[0]instanceof Date){// `Date` passed: use its timestamp
this.setTime(+e[0])}else{// `Date` values passed:
// Set it as external date.
this.setTime(+new Date(...e));// Adjust internal and external dates considering that we might have
// landed on the DST hour.
s(this,e)}}}static tz(e,...t){return t.length?new a(...t,e):new a(Date.now(),e)}//#endregion
//#region time zone
withTimeZone(e){return new a(+this,e)}getTimezoneOffset(){const e=-(0,n/* .tzOffset */.Y)(this.timeZone,this);// Remove the seconds offset using `Math.floor` for negative UTC time zones
// and `Math.ceil` for positive UTC time zones.
return e>0?Math.floor(e):Math.ceil(e)}//#endregion
//#region time
setTime(e){// Use the native `setTime` to the external date time.
Date.prototype.setTime.apply(this,arguments);// Then apply it to the internal date adjusting to the timezone offset.
i(this);return+this}//#endregion
//#region date-fns integration
[Symbol.for("constructDateFrom")](e){return new a(+new Date(e),this.timeZone)}}// Assign getters and setters
const o=/^(get|set)(?!UTC)/;Object.getOwnPropertyNames(Date.prototype).forEach(e=>{if(!o.test(e))return;const t=e.replace(o,"$1UTC");// Filter out methods without UTC counterparts
if(!a.prototype[t])return;if(e.startsWith("get")){// Delegate to internal date's UTC method
a.prototype[e]=function(){return this.internal[t]()}}else{// Assign regular setter
a.prototype[e]=function(){Date.prototype[t].apply(this.internal,arguments);l(this);return+this};// Assign UTC setter
a.prototype[t]=function(){Date.prototype[t].apply(this,arguments);i(this);return+this}}});/**
 * @internal
 * Function syncs time to internal date, applying the current time zone offset.
 *
 * @param {Date} date - `Date` to sync
 */function i(e){// Start internal from the same real timestamp as external.
e.internal.setTime(+e);// Shift internal by the target offset so its UTC fields become the target-zone
// wall-clock fields for the external timestamp.
//
//   o internal UTC fields: 2024-02-11 00:00
//   |
//   | + Asia/Singapore offset (+08:00)
//   v
//   x internal UTC fields: 2024-02-11 08:00
//
e.internal.setUTCSeconds(e.internal.getUTCSeconds()-// Round after converting minutes to seconds to avoid fractional offset
// precision errors from historical offsets.
Math.round(-(0,n/* .tzOffset */.Y)(e.timeZone,e)*60))}/**
 * @internal
 * Function syncs internal wall-clock fields into the external date.
 *
 * @param {Date} date - The date to sync
 */function l(e){// Copy target-zone wall-clock fields from internal into external using native
// local setters. At this point external holds the right field values but they
// are interpreted in the system time zone; `adjustToSystemTZ` fixes that.
Date.prototype.setFullYear.call(e,e.internal.getUTCFullYear(),e.internal.getUTCMonth(),e.internal.getUTCDate());Date.prototype.setHours.call(e,e.internal.getUTCHours(),e.internal.getUTCMinutes(),e.internal.getUTCSeconds(),e.internal.getUTCMilliseconds());// Now we have to adjust the date to the system time zone
s(e)}/**
 * @internal
 * Function adjusts the date to the system time zone. It uses the time zone
 * differences to calculate the offset and adjust the date.
 *
 * We use it when constructing `TZDate` and syncing the external date from
 * the internal one.
 *
 * @param {TZDate} date - `TZDate` to adjust.
 */function s(e,t){// Keep the intended target-zone wall-clock value before native Date/system
// time zone normalization can move it. Later corrections compare against this
// value to distinguish intended DST normalization from accidental drift.
const r=Array.isArray(t)?d(t):+e.internal;//#region Initial offset calculation
// Current target time zone offset at the native timestamp. It may include
// historical offset seconds, which we preserve for the seconds adjustment.
const a=(0,n/* .tzOffset */.Y)(e.timeZone,e);// Minute-precision target offset used by minute-based timestamp adjustments.
// Historical offsets can contain seconds, so we strip the fractional minute
// here and handle remaining seconds in the seconds adjustment below.
const o=a>0?Math.floor(a):Math.ceil(a);//#endregion
//#region System DST adjustment
// Native `Date` may normalize the requested wall time when the system time
// zone skips that hour for DST.
//
// We compare the system wall-clock hour represented by the external date with
// the wall-clock hour stored in the internal date. If they differ, the next
// offset-diff calculation may need the previous system offset, because the
// current external timestamp is already after the system DST jump.
// Previous-hour reference used to detect whether the system offset changed
// immediately before the current native timestamp.
const l=new Date(+e);// Use UTC math so subtracting one hour cannot be normalized back into the
// same missing local DST hour.
l.setUTCHours(l.getUTCHours()-1);// Current system offset at the native timestamp.
const s=-new Date(+e).getTimezoneOffset();// System offset one real hour before the native timestamp.
const u=-new Date(+l).getTimezoneOffset();// Non-zero when the system offset changed between `prevHour` and `date`.
const p=s-u;// System offset to use in the later system-target offset difference.
// Defaults to the current system offset and switches to the previous offset
// only when native `Date` normalized a missing system wall time.
let f=s;if(p&&s!==o){// System wall-clock hour represented by the current external timestamp.
const r=Date.prototype.getHours.apply(e);// Target wall-clock hour currently stored in internal fields. Constructors
// get it from arguments because internal may have already been synced from
// the normalized external timestamp; setters get it directly from internal.
const a=Array.isArray(t)?t[3]||0:e.internal.getUTCHours();if(r!==a){// Check whether using the current system offset would keep the target
// offset unchanged. If so, the only DST jump we crossed is the system
// one, so the diff should use the pre-DST system offset.
const t=new Date(+e);// Difference that the later offset-diff step would apply with the
// current system offset.
const r=s-o;if(r)t.setUTCMinutes(t.getUTCMinutes()+r);// Target offset after applying the current system offset difference.
const a=(0,n/* .tzOffset */.Y)(e.timeZone,t);// Target offset without historical seconds, matching `offset`.
const i=a>0?Math.floor(a):Math.ceil(a);if(i===o)f=u}}//#endregion
//#region System diff adjustment
// Move external from the system-zone interpretation of internal fields toward
// the timestamp that represents those fields in the target time zone.
//
// At this point native `Date` has treated the internal wall-clock fields as if
// they belonged to the system zone. The system-target offset difference moves
// external by the distance between that system interpretation and the target
// interpretation.
// Difference between the system offset selected above and the minute-precision
// target offset. Positive values move external forward; negative values move
// it backward.
const v=f-o;if(v)// Apply the system-target minute difference to external. Internal is
// rebuilt from the final external timestamp after all adjustments are
// complete.
//
//   o  external as target: 2023-01-31 23:00
//   |
//   |  add `offsetDiff`
//   v
//   x  external as target: 2023-02-01 12:00
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+v);//#endregion
//#region Seconds system diff adjustment
// Historical time zone offsets can include seconds, but the minute-based
// offset adjustment above intentionally used minute precision.
//
// This adjustment applies the remaining seconds difference to external. For
// example, historical Singapore used UTC+06:55:25, while ISO formatting shows
// only `+06:55`; without the seconds correction, setter paths keep the wrong
// wall-clock seconds.
// Clone external as a native `Date` so we can inspect how the system time zone
// represents the same timestamp.
const h=new Date(+e);// Zero UTC seconds before reading system seconds. Any remaining local seconds
// then come from the system time zone offset rather than from the timestamp's
// own seconds value.
h.setUTCSeconds(0);// Seconds part contributed by the system time zone offset. Negative offsets
// need wrapping because `Date#getSeconds()` returns values in the 0..59 range.
const g=s>0?h.getSeconds():(h.getSeconds()-60)%60;// Seconds part contributed by the target time zone offset.
const m=Math.round(-((0,n/* .tzOffset */.Y)(e.timeZone,e)*60))%60;if(m||g)// Apply the remaining second-level system-target difference to external.
//
//   o  external as Asia/Singapore: 1900-01-01 00:00:56
//   |
//   |  + `secondsOffset`
//   |  + `systemSecondsOffset`
//   v
//   x  external as Asia/Singapore: 1900-01-01 00:00:31
//
Date.prototype.setUTCSeconds.call(e,Date.prototype.getUTCSeconds.call(e)+m+g);//#endregion
//#region Post-adjustment DST fix
// The first system-target offset move can cross a target-zone DST boundary.
//
// When that happens, the target offset at the new external timestamp differs
// from the target offset used for `offsetDiff`. We compare the original move
// with the move that would be calculated at the new timestamp, then apply the
// difference to external.
// Target offset at the current external timestamp, including historical
// seconds for the later seconds adjustment.
const b=(0,n/* .tzOffset */.Y)(e.timeZone,e);// Minute-precision target offset at the current external timestamp.
const _=b>0?Math.floor(b):Math.ceil(b);// System offset at the current external timestamp.
const y=-new Date(+e).getTimezoneOffset();// System-target offset difference at the current external timestamp.
const w=y-_;// Whether the target offset changed after the first offset move.
const x=_!==o;// Difference between the current offset move and the move already applied.
const A=w-v;// If the first offset move already normalized a target DST gap forward, the
// generic post-DST correction below would undo that valid normalization. This
// happens, for example, with America/New_York 02:00 during spring-forward when
// the system zone also changes offset around the same instant.
const Y=_-o;// Candidate timestamp that would represent the requested wall-clock time with
// the post-transition target offset. If it still does not round-trip to the
// requested wall-clock fields, the requested time is inside a target DST gap.
const k=r-_*60*1e3;// Only positive target offset shifts are spring-forward gaps. Negative shifts
// are fall-back overlaps and still need the regular post-adjustment path.
const I=Y>0&&c(e)-r===Y*60*1e3&&c(e,k)!==r;if(x&&A&&!I){// Apply the target-DST correction to external. In the backward-crossing case
// shown here, this lands on an intermediate value that needs `offsetChange`
// below.
//
//   o  external as America/New_York: 2023-03-12 03:00 EDT
//   |
//   |  + `postDiff`
//   v
//   x  external as America/New_York: 2023-03-12 01:00 EST
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+A);// Target offset after applying `postDiff`. It may change again if the
// correction itself crosses a target-zone DST boundary.
const t=(0,n/* .tzOffset */.Y)(e.timeZone,e);// Minute-precision target offset after applying `postDiff`.
const r=t>0?Math.floor(t):Math.ceil(t);// Offset change caused by the `postDiff` move itself.
const a=_-r;// If the correction moved external backward across the target DST boundary,
// apply the boundary change so external lands on the valid target-zone
// timestamp. Forward crossings are already normalized by native Date, and
// applying this correction there would undo the valid post-DST result.
if(a&&A<0){// Apply the second target-DST correction to external.
//
//   o  external as America/New_York: 2023-03-12 01:00 EST
//   |
//   |  + `offsetChange`
//   v
//   x  external as America/New_York: 2023-03-12 03:00 EDT
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+a)}}//#endregion
// Rebuild internal wall-clock fields from the final external timestamp.
i(e);// Native Date can normalize historical system offsets with minute and second
// precision before we adjust to the target time zone. Correct only small
// historical drift so DST gap normalization (usually one hour) remains intact.
const D=t?r:r+m*1e3;const C=D-+e.internal;if(C&&Math.abs(C)<30*60*1e3){Date.prototype.setTime.call(e,+e+C);i(e)}}function d(e){// Mirror Date's date-value constructor defaults while preserving explicit
// `undefined` behavior. Missing month/day default, but passed `undefined`
// should remain invalid just like `Date.UTC(year, undefined, ...)`.
return Date.UTC(e[0],e.length>1?e[1]:0,e.length>2?e[2]:1,...e.slice(3))}function c(e,t){// Compute the target-zone wall-clock representation for a timestamp without
// mutating the TZDate. This mirrors syncToInternal for temporary checks.
const r=new Date(t??+e);r.setUTCSeconds(r.getUTCSeconds()-Math.round(-(0,n/* .tzOffset */.Y)(e.timeZone,r)*60));return+r}r.d(t,{},{q:a})},60692(e,t,r){/* import */var n=r(38130);/* import */var a=r(37877);/* import */var o=r(34882);/* import */var i=r(11659);r.d(t,{BB:()=>/* reexport safe */a.B})},11659(e,t,r){/* import */var n=r(37877);/**
 * The function creates accepts a time zone and returns a function that creates
 * a new `TZDate` instance in the time zone from the provided value. Use it to
 * provide the context for the date-fns functions, via the `in` option.
 *
 * @param timeZone - Time zone name (IANA or UTC offset)
 *
 * @returns Function that creates a new `TZDate` instance in the time zone
 */const a=e=>t=>TZDate.tz(e,+new Date(t))},28092(e,t,r){/**
 * Time zone name format.
 *//**
 * The function returns the time zone name for the given date in the specified
 * time zone.
 *
 * It uses the `Intl.DateTimeFormat` API and by default outputs the time zone
 * name in a long format, e.g. "Pacific Standard Time" or
 * "Singapore Standard Time".
 *
 * It is possible to specify the format as the third argument using one of the following options
 *
 * - "short": e.g. "EDT" or "GMT+8".
 * - "long": e.g. "Eastern Daylight Time".
 * - "shortGeneric": e.g. "ET" or "Singapore Time".
 * - "longGeneric": e.g. "Eastern Time" or "Singapore Standard Time".
 *
 * These options correspond to TR35 tokens `z..zzz`, `zzzz`, `v`, and `vvvv` respectively: https://www.unicode.org/reports/tr35/tr35-dates.html#dfst-zone
 *
 * @param timeZone - Time zone name (IANA or UTC offset)
 * @param date - Date object to get the time zone name for
 * @param format - Optional format of the time zone name. Defaults to "long". Can be "short", "long", "shortGeneric", or "longGeneric".
 *
 * @returns Time zone name (e.g. "Singapore Standard Time")
 */function n(e,t,r="long"){return new Intl.DateTimeFormat("en-US",{// Enforces engine to render the time. Without the option JavaScriptCore omits it.
hour:"numeric",timeZone:e,timeZoneName:r}).format(t).split(/\s/g)// Format.JS uses non-breaking spaces
.slice(2)// Skip the hour and AM/PM parts
.join(" ")}r.d(t,{},{K:n})},56996(e,t,r){const n={};const a={};/**
 * The function returns UTC offset in minutes for the given date in specified
 * time zone.
 *
 * Unlike `Date.prototype.getTimezoneOffset`, this function returns the value
 * mirrored to the sign of the offset in the time zone. For Asia/Singapore
 * (UTC+8), `tzOffset` returns `480`, while `getTimezoneOffset` returns `-480`.
 *
 * It uses `Intl.DateTimeFormat` internally to access otherwise unavailable
 * runtime's time zone data, and falls back to basic manual parsing if Intl API
 * is not supported (e.g., older Node.js versions, React Native's Hermes, etc.).
 *
 * @param timeZone - Time zone name (IANA or UTC offset).
 * @param date - Date to check the offset for.
 *
 * @returns UTC offset in minutes (e.g., `480` for date in UTC+8).
 */function o(e,t){try{// Create `Intl.DateTimeFormat` with `"longOffset"` that gives us consistent
// date strings like `"5/19/2026, GMT-08:00"`.
const r=n[e]||=new Intl.DateTimeFormat("en-US",{timeZone:e,timeZoneName:"longOffset"}).format;// Get `"-08:00"`.
const o=r(t).split("GMT")[1];// Avoid parsing the same offset string.
if(o in a)return a[o];// Calculate offset from `["-08", "00"]` and cache it.
return l(o,o.split(":"))}catch{// Fallback to manual parsing if the runtime doesn't support
// `±HH:MM/±HHMM/±HH`. See: https://github.com/nodejs/node/issues/53419.
if(e in a)return a[e];const t=e?.match(i);if(t)return l(e,t.slice(1));return NaN}}const i=/([+-]\d\d):?(\d\d)?/;function l(e,t){const r=+(t[0]||0);const n=+(t[1]||0);// Convert seconds to minutes by dividing by 60 to keep the function return in minutes.
const o=+(t[2]||0)/60;return a[e]=r*60+n>0?r*60+n+o:r*60-n-o}r.d(t,{},{Y:o})},93908(e,t,r){/* import */var n=r(41594);/* import */var a=r(73276);/* import */var o=r(92965);"use client";// src/useIsFetching.ts
function i(e,t){const r=(0,o/* .useQueryClient */.jE)(t);const i=r.getQueryCache();return n.useSyncExternalStore(n.useCallback(e=>i.subscribe(a/* .notifyManager.batchCalls */.j.batchCalls(e)),[i]),()=>r.isFetching(e),()=>r.isFetching(e))}//# sourceMappingURL=useIsFetching.js.map
r.d(t,{},{C:i})},80107(e,t,r){/* import */var n=r(78605);function a(e,t){const[r,a]=(0,n/* .normalizeDates */.x)(e,t.start,t.end);return{start:r,end:a}}r.d(t,{},{P:a})},92576(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link addDays} function options.
 *//**
 * @name addDays
 * @category Day Helpers
 * @summary Add the specified number of days to the given date.
 *
 * @description
 * Add the specified number of days to the given date.
 *
 * **You don't need date-fns\***:
 *
 * Temporal has a built-in `add` method on all its classes:
 *
 * - [`Temporal.Instant.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/add)
 * - [`Temporal.PlainDate.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add)
 * - [`Temporal.PlainDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/add)
 * - [`Temporal.PlainTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/add)
 * - [`Temporal.PlainYearMonth.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/add)
 * - [`Temporal.ZonedDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param amount - The amount of days to be added.
 * @param options - An object with options
 *
 * @returns The new date with the days added
 *
 * @example
 * // Add 10 days to 1 September 2014:
 * const result = addDays(new Date(2014, 8, 1), 10)
 * //=> Thu Sep 11 2014 00:00:00
 *
 * @example
 * // Using Temporal:
 * // Add 10 days to 1 September 2014:
 * Temporal.PlainDate.from("2014-09-01").add({ days: 10 }).toString();
 * //=> "2014-09-11"
 */function o(e,t,r){const o=(0,a/* .toDate */.a)(e,r?.in);if(isNaN(t))return(0,n/* .constructFrom */.w)(r?.in||e,NaN);// If 0 days, no-op to avoid changing times in the hour before end of DST
if(!t)return o;o.setDate(o.getDate()+t);return o}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{f:o})},70956(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link addMonths} function options.
 *//**
 * @name addMonths
 * @category Month Helpers
 * @summary Add the specified number of months to the given date.
 *
 * @description
 * Add the specified number of months to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param amount - The amount of months to be added.
 * @param options - The options object
 *
 * @returns The new date with the months added
 *
 * @example
 * // Add 5 months to 1 September 2014:
 * const result = addMonths(new Date(2014, 8, 1), 5)
 * //=> Sun Feb 01 2015 00:00:00
 *
 * // Add one month to 30 January 2023:
 * const result = addMonths(new Date(2023, 0, 30), 1)
 * //=> Tue Feb 28 2023 00:00:00
 */function o(e,t,r){const o=(0,a/* .toDate */.a)(e,r?.in);if(isNaN(t))return(0,n/* .constructFrom */.w)(r?.in||e,NaN);if(!t){// If 0 months, no-op to avoid changing times in the hour before end of DST
return o}const i=o.getDate();// The JS Date object supports date math by accepting out-of-bounds values for
// month, day, etc. For example, new Date(2020, 0, 0) returns 31 Dec 2019 and
// new Date(2020, 13, 1) returns 1 Feb 2021.  This is *almost* the behavior we
// want except that dates will wrap around the end of a month, meaning that
// new Date(2020, 13, 31) will return 3 Mar 2021 not 28 Feb 2021 as desired. So
// we'll default to the end of the desired month by adding 1 to the desired
// month and using a date of 0 to back up one day to the end of the desired
// month.
const l=(0,n/* .constructFrom */.w)(r?.in||e,o.getTime());l.setMonth(o.getMonth()+t+1,0);const s=l.getDate();if(i>=s){// If we're already at the end of the month, then this is the correct date
// and we're done.
return l}else{// Otherwise, we now know that setting the original day-of-month value won't
// cause an overflow, so set the desired day-of-month. Note that we can't
// just set the date of `endOfDesiredMonth` because that object may have had
// its time changed in the unusual case where where a DST transition was on
// the last day of the month and its local time was in the hour skipped or
// repeated next to a DST transition.  So we use `date` instead which is
// guaranteed to still have the original time.
o.setFullYear(l.getFullYear(),l.getMonth(),i);return o}}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{P:o})},36774(e,t,r){/* import */var n=r(92576);/**
 * The {@link addWeeks} function options.
 *//**
 * @name addWeeks
 * @category Week Helpers
 * @summary Add the specified number of weeks to the given date.
 *
 * @description
 * Add the specified number of weeks to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param amount - The amount of weeks to be added.
 * @param options - An object with options
 *
 * @returns The new date with the weeks added
 *
 * @example
 * // Add 4 weeks to 1 September 2014:
 * const result = addWeeks(new Date(2014, 8, 1), 4)
 * //=> Mon Sep 29 2014 00:00:00
 */function a(e,t,r){return(0,n/* .addDays */.f)(e,t*7,r)}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{J:a})},7521(e,t,r){/* import */var n=r(70956);/**
 * The {@link addYears} function options.
 *//**
 * @name addYears
 * @category Year Helpers
 * @summary Add the specified number of years to the given date.
 *
 * @description
 * Add the specified number of years to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type.
 *
 * @param date - The date to be changed
 * @param amount - The amount of years to be added.
 * @param options - The options
 *
 * @returns The new date with the years added
 *
 * @example
 * // Add 5 years to 1 September 2014:
 * const result = addYears(new Date(2014, 8, 1), 5)
 * //=> Sun Sep 01 2019 00:00:00
 */function a(e,t,r){return(0,n/* .addMonths */.P)(e,t*12,r)}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{e:a})},28891(e,t,r){/* import */var n=r(78605);/**
 * The {@link differenceInCalendarMonths} function options.
 *//**
 * @name differenceInCalendarMonths
 * @category Month Helpers
 * @summary Get the number of calendar months between the given dates.
 *
 * @description
 * Get the number of calendar months between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options
 *
 * @returns The number of calendar months
 *
 * @example
 * // How many calendar months are between 31 January 2014 and 1 September 2014?
 * const result = differenceInCalendarMonths(
 *   new Date(2014, 8, 1),
 *   new Date(2014, 0, 31)
 * )
 * //=> 8
 */function a(e,t,r){const[a,o]=(0,n/* .normalizeDates */.x)(r?.in,e,t);const i=a.getFullYear()-o.getFullYear();const l=a.getMonth()-o.getMonth();return i*12+l}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{U:a})},51903(e,t,r){/* import */var n=r(80107);/* import */var a=r(44818);/* import */var o=r(51581);/**
 * The {@link eachMinuteOfInterval} function options.
 *//**
 * The {@link eachMinuteOfInterval} function result type. It resolves the proper data type.
 * It uses the first argument date object type, starting from the date argument,
 * then the start interval date, and finally the end interval date. If
 * a context function is passed, it uses the context function return type.
 *//**
 * @name eachMinuteOfInterval
 * @category Interval Helpers
 * @summary Return the array of minutes within the specified time interval.
 *
 * @description
 * Returns the array of minutes within the specified time interval.
 *
 * @typeParam IntervalType - Interval type.
 * @typeParam Options - Options type.
 *
 * @param interval - The interval.
 * @param options - An object with options.
 *
 * @returns The array with starts of minutes from the minute of the interval start to the minute of the interval end
 *
 * @example
 * // Each minute between 14 October 2020, 13:00 and 14 October 2020, 13:03
 * const result = eachMinuteOfInterval({
 *   start: new Date(2014, 9, 14, 13),
 *   end: new Date(2014, 9, 14, 13, 3)
 * })
 * //=> [
 * //   Wed Oct 14 2014 13:00:00,
 * //   Wed Oct 14 2014 13:01:00,
 * //   Wed Oct 14 2014 13:02:00,
 * //   Wed Oct 14 2014 13:03:00
 * // ]
 */function i(e,t){const{start:r,end:i}=(0,n/* .normalizeInterval */.P)(t?.in,e);// Set to the start of the minute
r.setSeconds(0,0);let l=+r>+i;const s=l?+r:+i;let d=l?i:r;let c=t?.step??1;if(!c)return[];if(c<0){c=-c;l=!l}const u=[];while(+d<=s){u.push((0,o/* .constructFrom */.w)(r,d));d=(0,a/* .addMinutes */.z)(d,c)}return l?u.reverse():u}// Fallback for modularized imports:
/* unused export default */var l=/* unused pure expression or super */null&&i;r.d(t,{},{G:i})},73645(e,t,r){/* import */var n=r(80107);/* import */var a=r(51581);/**
 * The {@link eachMonthOfInterval} function options.
 *//**
 * The {@link eachMonthOfInterval} function result type. It resolves the proper data type.
 *//**
 * @name eachMonthOfInterval
 * @category Interval Helpers
 * @summary Return the array of months within the specified time interval.
 *
 * @description
 * Return the array of months within the specified time interval.
 *
 * @typeParam IntervalType - Interval type.
 * @typeParam Options - Options type.
 *
 * @param interval - The interval.
 * @param options - An object with options.
 *
 * @returns The array with starts of months from the month of the interval start to the month of the interval end
 *
 * @example
 * // Each month between 6 February 2014 and 10 August 2014:
 * const result = eachMonthOfInterval({
 *   start: new Date(2014, 1, 6),
 *   end: new Date(2014, 7, 10)
 * })
 * //=> [
 * //   Sat Feb 01 2014 00:00:00,
 * //   Sat Mar 01 2014 00:00:00,
 * //   Tue Apr 01 2014 00:00:00,
 * //   Thu May 01 2014 00:00:00,
 * //   Sun Jun 01 2014 00:00:00,
 * //   Tue Jul 01 2014 00:00:00,
 * //   Fri Aug 01 2014 00:00:00
 * // ]
 */function o(e,t){const{start:r,end:o}=(0,n/* .normalizeInterval */.P)(t?.in,e);let i=+r>+o;const l=i?+r:+o;const s=i?o:r;s.setHours(0,0,0,0);s.setDate(1);let d=t?.step??1;if(!d)return[];if(d<0){d=-d;i=!i}const c=[];while(+s<=l){c.push((0,a/* .constructFrom */.w)(r,s));s.setMonth(s.getMonth()+d)}return i?c.reverse():c}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{i:o})},53218(e,t,r){/* import */var n=r(80107);/* import */var a=r(51581);/**
 * The {@link eachYearOfInterval} function options.
 *//**
 * The {@link eachYearOfInterval} function result type. It resolves the proper data type.
 * It uses the first argument date object type, starting from the date argument,
 * then the start interval date, and finally the end interval date. If
 * a context function is passed, it uses the context function return type.
 *//**
 * @name eachYearOfInterval
 * @category Interval Helpers
 * @summary Return the array of yearly timestamps within the specified time interval.
 *
 * @description
 * Return the array of yearly timestamps within the specified time interval.
 *
 * @typeParam IntervalType - Interval type.
 * @typeParam Options - Options type.
 *
 * @param interval - The interval.
 * @param options - An object with options.
 *
 * @returns The array with starts of yearly timestamps from the month of the interval start to the month of the interval end
 *
 * @example
 * // Each year between 6 February 2014 and 10 August 2017:
 * const result = eachYearOfInterval({
 *   start: new Date(2014, 1, 6),
 *   end: new Date(2017, 7, 10)
 * })
 * //=> [
 * //   Wed Jan 01 2014 00:00:00,
 * //   Thu Jan 01 2015 00:00:00,
 * //   Fri Jan 01 2016 00:00:00,
 * //   Sun Jan 01 2017 00:00:00
 * // ]
 */function o(e,t){const{start:r,end:o}=(0,n/* .normalizeInterval */.P)(t?.in,e);let i=+r>+o;const l=i?+r:+o;const s=i?o:r;s.setHours(0,0,0,0);s.setMonth(0,1);let d=t?.step??1;if(!d)return[];if(d<0){d=-d;i=!i}const c=[];while(+s<=l){c.push((0,a/* .constructFrom */.w)(r,s));s.setFullYear(s.getFullYear()+d)}return i?c.reverse():c}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{z:o})},43935(e,t,r){/* import */var n=r(56316);/**
 * The {@link endOfISOWeek} function options.
 *//**
 * @name endOfISOWeek
 * @category ISO Week Helpers
 * @summary Return the end of an ISO week for the given date.
 *
 * @description
 * Return the end of an ISO week for the given date.
 * The result will be in the local timezone.
 *
 * ISO week-numbering year: http://en.wikipedia.org/wiki/ISO_week_date
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of an ISO week
 *
 * @example
 * // The end of an ISO week for 2 September 2014 11:55:00:
 * const result = endOfISOWeek(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Sun Sep 07 2014 23:59:59.999
 */function a(e,t){return(0,n/* .endOfWeek */.$)(e,{...t,weekStartsOn:1})}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{g:a})},712(e,t,r){/* import */var n=r(9067);/**
 * The {@link endOfMonth} function options.
 *//**
 * @name endOfMonth
 * @category Month Helpers
 * @summary Return the end of a month for the given date.
 *
 * @description
 * Return the end of a month for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of a month
 *
 * @example
 * // The end of a month for 2 September 2014 11:55:00:
 * const result = endOfMonth(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 30 2014 23:59:59.999
 */function a(e,t){const r=(0,n/* .toDate */.a)(e,t?.in);const a=r.getMonth();r.setFullYear(r.getFullYear(),a+1,0);r.setHours(23,59,59,999);return r}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{p:a})},56316(e,t,r){/* import */var n=r(88296);/* import */var a=r(9067);/**
 * The {@link endOfWeek} function options.
 *//**
 * @name endOfWeek
 * @category Week Helpers
 * @summary Return the end of a week for the given date.
 *
 * @description
 * Return the end of a week for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of a week
 *
 * @example
 * // The end of a week for 2 September 2014 11:55:00:
 * const result = endOfWeek(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Sat Sep 06 2014 23:59:59.999
 *
 * @example
 * // If the week starts on Monday, the end of the week for 2 September 2014 11:55:00:
 * const result = endOfWeek(new Date(2014, 8, 2, 11, 55, 0), { weekStartsOn: 1 })
 * //=> Sun Sep 07 2014 23:59:59.999
 */function o(e,t){const r=(0,n/* .getDefaultOptions */.q)();const o=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0;const i=(0,a/* .toDate */.a)(e,t?.in);const l=i.getDay();const s=(l<o?-7:0)+6-(l-o);i.setDate(i.getDate()+s);i.setHours(23,59,59,999);return i}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{$:o})},79893(e,t,r){/* import */var n=r(9067);/**
 * The {@link endOfYear} function options.
 *//**
 * @name endOfYear
 * @category Year Helpers
 * @summary Return the end of a year for the given date.
 *
 * @description
 * Return the end of a year for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - The options
 *
 * @returns The end of a year
 *
 * @example
 * // The end of a year for 2 September 2014 11:55:00:
 * const result = endOfYear(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Wed Dec 31 2014 23:59:59.999
 */function a(e,t){const r=(0,n/* .toDate */.a)(e,t?.in);const a=r.getFullYear();r.setFullYear(a+1,0,0);r.setHours(23,59,59,999);return r}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{Q:a})},99484(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link getDaysInMonth} function options.
 *//**
 * @name getDaysInMonth
 * @category Month Helpers
 * @summary Get the number of days in a month of the given date.
 *
 * @description
 * Get the number of days in a month of the given date, considering the context if provided.
 *
 * @param date - The given date
 * @param options - An object with options
 *
 * @returns The number of days in a month
 *
 * @example
 * // How many days are in February 2000?
 * const result = getDaysInMonth(new Date(2000, 1))
 * //=> 29
 */function o(e,t){const r=(0,a/* .toDate */.a)(e,t?.in);const o=r.getFullYear();const i=r.getMonth();const l=(0,n/* .constructFrom */.w)(r,0);l.setFullYear(o,i+1,0);l.setHours(0,0,0,0);return l.getDate()}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{P:o})},29668(e,t,r){/* import */var n=r(9067);/**
 * The {@link getMonth} function options.
 *//**
 * @name getMonth
 * @category Month Helpers
 * @summary Get the month of the given date.
 *
 * @description
 * Get the month of the given date.
 *
 * @param date - The given date
 * @param options - An object with options
 *
 * @returns The month index (0-11)
 *
 * @example
 * // Which month is 29 February 2012?
 * const result = getMonth(new Date(2012, 1, 29))
 * //=> 1
 */function a(e,t){return(0,n/* .toDate */.a)(e,t?.in).getMonth()}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{t:a})},2641(e,t,r){/* import */var n=r(9067);/**
 * The {@link getYear} function options.
 *//**
 * @name getYear
 * @category Year Helpers
 * @summary Get the year of the given date.
 *
 * @description
 * Get the year of the given date.
 *
 * @param date - The given date
 * @param options - An object with options
 *
 * @returns The year
 *
 * @example
 * // Which year is 2 July 2014?
 * const result = getYear(new Date(2014, 6, 2))
 * //=> 2014
 */function a(e,t){return(0,n/* .toDate */.a)(e,t?.in).getFullYear()}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{C:a})},23438(e,t,r){/* import */var n=r(9067);/**
 * @name isAfter
 * @category Common Helpers
 * @summary Is the first date after the second one?
 *
 * @description
 * Is the first date after the second one?
 *
 * @param date - The date that should be after the other one to return true
 * @param dateToCompare - The date to compare with
 *
 * @returns The first date is after the second date
 *
 * @example
 * // Is 10 July 1989 after 11 February 1987?
 * const result = isAfter(new Date(1989, 6, 10), new Date(1987, 1, 11))
 * //=> true
 */function a(e,t){return+(0,n/* .toDate */.a)(e)>+(0,n/* .toDate */.a)(t)}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{d:a})},31120(e,t,r){/* import */var n=r(78605);/* import */var a=r(46779);/**
 * The {@link isSameDay} function options.
 *//**
 * @name isSameDay
 * @category Day Helpers
 * @summary Are the given dates in the same day (and year and month)?
 *
 * @description
 * Are the given dates in the same day (and year and month)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same day (and year and month)
 *
 * @example
 * // Are 4 September 06:00:00 and 4 September 18:00:00 in the same day?
 * const result = isSameDay(new Date(2014, 8, 4, 6, 0), new Date(2014, 8, 4, 18, 0))
 * //=> true
 *
 * @example
 * // Are 4 September and 4 October in the same day?
 * const result = isSameDay(new Date(2014, 8, 4), new Date(2014, 9, 4))
 * //=> false
 *
 * @example
 * // Are 4 September, 2014 and 4 September, 2015 in the same day?
 * const result = isSameDay(new Date(2014, 8, 4), new Date(2015, 8, 4))
 * //=> false
 */function o(e,t,r){const[o,i]=(0,n/* .normalizeDates */.x)(r?.in,e,t);return+(0,a/* .startOfDay */.o)(o)===+(0,a/* .startOfDay */.o)(i)}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{r:o})},7864(e,t,r){/* import */var n=r(78605);/**
 * The {@link isSameMonth} function options.
 *//**
 * @name isSameMonth
 * @category Month Helpers
 * @summary Are the given dates in the same month (and year)?
 *
 * @description
 * Are the given dates in the same month (and year)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same month (and year)
 *
 * @example
 * // Are 2 September 2014 and 25 September 2014 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2014, 8, 25))
 * //=> true
 *
 * @example
 * // Are 2 September 2014 and 25 September 2015 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2015, 8, 25))
 * //=> false
 */function a(e,t,r){const[a,o]=(0,n/* .normalizeDates */.x)(r?.in,e,t);return a.getFullYear()===o.getFullYear()&&a.getMonth()===o.getMonth()}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{t:a})},89989(e,t,r){/* import */var n=r(78605);/**
 * The {@link isSameYear} function options.
 *//**
 * @name isSameYear
 * @category Year Helpers
 * @summary Are the given dates in the same year?
 *
 * @description
 * Are the given dates in the same year?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same year
 *
 * @example
 * // Are 2 September 2014 and 25 September 2014 in the same year?
 * const result = isSameYear(new Date(2014, 8, 2), new Date(2014, 8, 25))
 * //=> true
 */function a(e,t,r){const[a,o]=(0,n/* .normalizeDates */.x)(r?.in,e,t);return a.getFullYear()===o.getFullYear()}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{s:a})},50414(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link max} function options.
 *//**
 * @name max
 * @category Common Helpers
 * @summary Return the latest of the given dates.
 *
 * @description
 * Return the latest of the given dates.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param dates - The dates to compare
 *
 * @returns The latest of the dates
 *
 * @example
 * // Which of these dates is the latest?
 * const result = max([
 *   new Date(1989, 6, 10),
 *   new Date(1987, 1, 11),
 *   new Date(1995, 6, 2),
 *   new Date(1990, 0, 1)
 * ])
 * //=> Sun Jul 02 1995 00:00:00
 */function o(e,t){let r;let o=t?.in;e.forEach(e=>{// Use the first date object as the context function
if(!o&&typeof e==="object")o=n/* .constructFrom.bind */.w.bind(null,e);const t=(0,a/* .toDate */.a)(e,o);if(!r||r<t||isNaN(+t))r=t});return(0,n/* .constructFrom */.w)(o,r||NaN)}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{T:o})},19632(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link min} function options.
 *//**
 * @name min
 * @category Common Helpers
 * @summary Returns the earliest of the given dates.
 *
 * @description
 * Returns the earliest of the given dates.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param dates - The dates to compare
 *
 * @returns The earliest of the dates
 *
 * @example
 * // Which of these dates is the earliest?
 * const result = min([
 *   new Date(1989, 6, 10),
 *   new Date(1987, 1, 11),
 *   new Date(1995, 6, 2),
 *   new Date(1990, 0, 1)
 * ])
 * //=> Wed Feb 11 1987 00:00:00
 */function o(e,t){let r;let o=t?.in;e.forEach(e=>{// Use the first date object as the context function
if(!o&&typeof e==="object")o=n/* .constructFrom.bind */.w.bind(null,e);const t=(0,a/* .toDate */.a)(e,o);if(!r||r>t||isNaN(+t))r=t});return(0,n/* .constructFrom */.w)(o,r||NaN)}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{j:o})},33769(e,t,r){/* import */var n=r(9067);/**
 * The {@link setHours} function options.
 *//**
 * @name setHours
 * @category Hour Helpers
 * @summary Set the hours to the given date.
 *
 * @description
 * Set the hours to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param hours - The hours of the new date
 * @param options - An object with options
 *
 * @returns The new date with the hours set
 *
 * @example
 * // Set 4 hours to 1 September 2014 11:30:00:
 * const result = setHours(new Date(2014, 8, 1, 11, 30), 4)
 * //=> Mon Sep 01 2014 04:30:00
 */function a(e,t,r){const a=(0,n/* .toDate */.a)(e,r?.in);a.setHours(t);return a}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{a:a})},59203(e,t,r){/* import */var n=r(9067);/**
 * The {@link setMinutes} function options.
 *//**
 * @name setMinutes
 * @category Minute Helpers
 * @summary Set the minutes to the given date.
 *
 * @description
 * Set the minutes to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows using extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, returned from the context function, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param minutes - The minutes of the new date
 * @param options - An object with options
 *
 * @returns The new date with the minutes set
 *
 * @example
 * // Set 45 minutes to 1 September 2014 11:30:40:
 * const result = setMinutes(new Date(2014, 8, 1, 11, 30, 40), 45)
 * //=> Mon Sep 01 2014 11:45:40
 */function a(e,t,r){const a=(0,n/* .toDate */.a)(e,r?.in);a.setMinutes(t);return a}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{g:a})},39520(e,t,r){/* import */var n=r(51581);/* import */var a=r(99484);/* import */var o=r(9067);/**
 * The {@link setMonth} function options.
 *//**
 * @name setMonth
 * @category Month Helpers
 * @summary Set the month to the given date.
 *
 * @description
 * Set the month to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param month - The month index to set (0-11)
 * @param options - The options
 *
 * @returns The new date with the month set
 *
 * @example
 * // Set February to 1 September 2014:
 * const result = setMonth(new Date(2014, 8, 1), 1)
 * //=> Sat Feb 01 2014 00:00:00
 */function i(e,t,r){const i=(0,o/* .toDate */.a)(e,r?.in);const l=i.getFullYear();const s=i.getDate();const d=(0,n/* .constructFrom */.w)(r?.in||e,0);d.setFullYear(l,t,15);d.setHours(0,0,0,0);const c=(0,a/* .getDaysInMonth */.P)(d);// Set the earlier date, allows to wrap Jan 31 to Feb 28
i.setMonth(t,Math.min(s,c));return i}// Fallback for modularized imports:
/* unused export default */var l=/* unused pure expression or super */null&&i;r.d(t,{},{Z:i})},37933(e,t,r){/* import */var n=r(51581);/* import */var a=r(9067);/**
 * The {@link setYear} function options.
 *//**
 * @name setYear
 * @category Year Helpers
 * @summary Set the year to the given date.
 *
 * @description
 * Set the year to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param year - The year of the new date
 * @param options - An object with options.
 *
 * @returns The new date with the year set
 *
 * @example
 * // Set year 2013 to 1 September 2014:
 * const result = setYear(new Date(2014, 8, 1), 2013)
 * //=> Sun Sep 01 2013 00:00:00
 */function o(e,t,r){const o=(0,a/* .toDate */.a)(e,r?.in);// Check if date is Invalid Date because Date.prototype.setFullYear ignores the value of Invalid Date
if(isNaN(+o))return(0,n/* .constructFrom */.w)(r?.in||e,NaN);o.setFullYear(t);return o}// Fallback for modularized imports:
/* unused export default */var i=/* unused pure expression or super */null&&o;r.d(t,{},{i:o})},727(e,t,r){/* import */var n=r(9067);/**
 * The {@link startOfMonth} function options.
 *//**
 * @name startOfMonth
 * @category Month Helpers
 * @summary Return the start of a month for the given date.
 *
 * @description
 * Return the start of a month for the given date. The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments.
 * Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed,
 * or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The start of a month
 *
 * @example
 * // The start of a month for 2 September 2014 11:55:00:
 * const result = startOfMonth(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Mon Sep 01 2014 00:00:00
 */function a(e,t){const r=(0,n/* .toDate */.a)(e,t?.in);r.setDate(1);r.setHours(0,0,0,0);return r}// Fallback for modularized imports:
/* unused export default */var o=/* unused pure expression or super */null&&a;r.d(t,{},{w:a})},40304(e,t,r){/* import */var n=r(41594);/* import */var a=r(72193);/* import */var o=r(67052);/* import */var i=r(97314);/* import */var l=r(59569);/* import */var s=r(13186);/* import */var d=r(62299);/* import */var c=r(59901);/* import */var u=r(33741);/* import */var p=r(86029);/* import */var f=r(48862);/* import */var v=r(38362);/* import */var h=r(11149);/* import */var g=r(19373);/* import */var m=r(55861);/* import */var b=r(52092);/* import */var _=r(84305);/* import */var y=r(41241);/* import */var w=r(79383);/* import */var x=r(46927);/* import */var A=r(36777);/* import */var Y=r(6440);/* import */var k=r(61046);/* import */var I=r(27298);/* import */var D=r(47686);/**
 * Renders the DayPicker calendar component.
 *
 * @param initialProps - The props for the DayPicker component.
 * @returns The rendered DayPicker component.
 * @group DayPicker
 * @see https://daypicker.dev
 */function C(e){let t=e;const r=t.timeZone;if(r){t={...e,timeZone:r};if(t.today){t.today=(0,I/* .toTimeZone */.v)(t.today,r)}if(t.month){t.month=(0,I/* .toTimeZone */.v)(t.month,r)}if(t.defaultMonth){t.defaultMonth=(0,I/* .toTimeZone */.v)(t.defaultMonth,r)}if(t.startMonth){t.startMonth=(0,I/* .toTimeZone */.v)(t.startMonth,r)}if(t.endMonth){t.endMonth=(0,I/* .toTimeZone */.v)(t.endMonth,r)}if(t.mode==="single"&&t.selected){t.selected=(0,I/* .toTimeZone */.v)(t.selected,r)}else if(t.mode==="multiple"&&t.selected){t.selected=t.selected?.map(e=>(0,I/* .toTimeZone */.v)(e,r))}else if(t.mode==="range"&&t.selected){t.selected={from:t.selected.from?(0,I/* .toTimeZone */.v)(t.selected.from,r):t.selected.from,to:t.selected.to?(0,I/* .toTimeZone */.v)(t.selected.to,r):t.selected.to}}if(t.disabled!==undefined){t.disabled=(0,Y/* .convertMatchersToTimeZone */.t)(t.disabled,r)}if(t.hidden!==undefined){t.hidden=(0,Y/* .convertMatchersToTimeZone */.t)(t.hidden,r)}if(t.modifiers){const e={};Object.keys(t.modifiers).forEach(n=>{e[n]=(0,Y/* .convertMatchersToTimeZone */.t)(t.modifiers?.[n],r)});t.modifiers=e}}const{components:C,formatters:S,labels:M,dateLib:E,locale:T,classNames:H}=(0,n.useMemo)(()=>{const e={...a/* .enUS */.c,...t.locale};const r=t.broadcastCalendar?1:t.weekStartsOn;const n=t.noonSafe&&t.timeZone?(0,m/* .createNoonOverrides */.I)(t.timeZone,{weekStartsOn:r,locale:e}):undefined;const i=t.dateLib&&n?{...n,...t.dateLib}:t.dateLib??n;const l=new o/* .DateLib */.i0({locale:e,weekStartsOn:r,firstWeekContainsDate:t.firstWeekContainsDate,useAdditionalWeekYearTokens:t.useAdditionalWeekYearTokens,useAdditionalDayOfYearTokens:t.useAdditionalDayOfYearTokens,timeZone:t.timeZone,numerals:t.numerals},i);return{dateLib:l,components:(0,s/* .getComponents */.P)(t.components),formatters:(0,u/* .getFormatters */.G)(t.formatters),labels:(0,p/* .getLabels */.I)(t.labels,l.options),locale:e,classNames:{...(0,c/* .getDefaultClassNames */.a)(),...t.classNames}}},[t.locale,t.broadcastCalendar,t.weekStartsOn,t.firstWeekContainsDate,t.useAdditionalWeekYearTokens,t.useAdditionalDayOfYearTokens,t.timeZone,t.numerals,t.dateLib,t.noonSafe,t.components,t.formatters,t.labels,t.classNames]);if(!t.today){t={...t,today:E.today()}}const{captionLayout:F,mode:O,navLayout:N,numberOfMonths:K=1,onDayBlur:P,onDayClick:W,onDayFocus:L,onDayKeyDown:R,onDayMouseEnter:B,onDayMouseLeave:z,onNextClick:U,onPrevClick:j,showWeekNumber:q,styles:V}=t;const{formatCaption:G,formatDay:Q,formatMonthDropdown:$,formatWeekNumber:Z,formatWeekNumberHeader:X,formatWeekdayName:J,formatYearDropdown:ee}=S;const et=(0,y/* .useCalendar */._)(t,E);const{days:er,months:en,navStart:ea,navEnd:eo,previousMonth:ei,nextMonth:el,goToMonth:es}=et;const ed=(0,i/* .createGetModifiers */.x)(er,t,ea,eo,E);const{isSelected:ec,select:eu,selected:ep}=(0,A/* .useSelection */.C)(t,E)??{};const{blur:ef,focused:ev,isFocusTarget:eh,moveFocus:eg,setFocused:em}=(0,x/* .useFocus */.i)(t,et,ed,ec??(()=>false),E);const{labelDayButton:eb,labelGridcell:e_,labelGrid:ey,labelMonthDropdown:ew,labelNav:ex,labelPrevious:eA,labelNext:eY,labelWeekday:ek,labelWeekNumber:eI,labelWeekNumberHeader:eD,labelYearDropdown:eC}=M;const eS=(0,n.useMemo)(()=>(0,h/* .getWeekdays */.c)(E,t.ISOWeek,t.broadcastCalendar,t.today),[E,t.ISOWeek,t.broadcastCalendar,t.today]);const eM=O!==undefined||W!==undefined;const eE=(0,n.useCallback)(()=>{if(!ei)return;es(ei);j?.(ei)},[ei,es,j]);const eT=(0,n.useCallback)(()=>{if(!el)return;es(el);U?.(el)},[es,el,U]);const eH=(0,n.useCallback)((e,t)=>r=>{r.preventDefault();r.stopPropagation();em(e);if(t.disabled){return}eu?.(e.date,t,r);W?.(e.date,t,r)},[eu,W,em]);const eF=(0,n.useCallback)((e,t)=>r=>{em(e);L?.(e.date,t,r)},[L,em]);const eO=(0,n.useCallback)((e,t)=>r=>{ef();P?.(e.date,t,r)},[ef,P]);const eN=(0,n.useCallback)((e,r)=>n=>{const a={ArrowLeft:[n.shiftKey?"month":"day",t.dir==="rtl"?"after":"before"],ArrowRight:[n.shiftKey?"month":"day",t.dir==="rtl"?"before":"after"],ArrowDown:[n.shiftKey?"year":"week","after"],ArrowUp:[n.shiftKey?"year":"week","before"],PageUp:[n.shiftKey?"year":"month","before"],PageDown:[n.shiftKey?"year":"month","after"],Home:["startOfWeek","before"],End:["endOfWeek","after"]};if(a[n.key]){n.preventDefault();n.stopPropagation();const[e,t]=a[n.key];eg(e,t)}R?.(e.date,r,n)},[eg,R,t.dir]);const eK=(0,n.useCallback)((e,t)=>r=>{B?.(e.date,t,r)},[B]);const eP=(0,n.useCallback)((e,t)=>r=>{z?.(e.date,t,r)},[z]);const eW=(0,n.useCallback)(e=>t=>{const r=Number(t.target.value);const n=E.setMonth(E.startOfMonth(e),r);es(n)},[E,es]);const eL=(0,n.useCallback)(e=>t=>{const r=Number(t.target.value);const n=E.setYear(E.startOfMonth(e),r);es(n)},[E,es]);const{className:eR,style:eB}=(0,n.useMemo)(()=>({className:[H[b.UI.Root],t.className].filter(Boolean).join(" "),style:{...V?.[b.UI.Root],...t.style}}),[H,t.className,t.style,V]);const ez=(0,d/* .getDataAttributes */.C)(t);const eU=(0,n.useRef)(null);(0,_/* .useAnimation */.s)(eU,Boolean(t.animate),{classNames:H,months:en,focused:ev,dateLib:E});const ej={dayPickerProps:t,selected:ep,select:eu,isSelected:ec,months:en,nextMonth:el,previousMonth:ei,goToMonth:es,getModifiers:ed,components:C,classNames:H,styles:V,labels:M,formatters:S};return n.createElement(w/* .dayPickerContext.Provider */.S.Provider,{value:ej},n.createElement(C.Root,{rootRef:t.animate?eU:undefined,className:eR,style:eB,dir:t.dir,id:t.id,lang:t.lang??T.code,nonce:t.nonce,title:t.title,role:t.role,"aria-label":t["aria-label"],"aria-labelledby":t["aria-labelledby"],...ez},n.createElement(C.Months,{className:H[b.UI.Months],style:V?.[b.UI.Months]},!t.hideNavigation&&!N&&n.createElement(C.Nav,{"data-animated-nav":t.animate?"true":undefined,className:H[b.UI.Nav],style:V?.[b.UI.Nav],"aria-label":ex(),onPreviousClick:eE,onNextClick:eT,previousMonth:ei,nextMonth:el}),en.map((e,r)=>{return n.createElement(C.Month,{"data-animated-month":t.animate?"true":undefined,className:H[b.UI.Month],style:V?.[b.UI.Month],// biome-ignore lint/suspicious/noArrayIndexKey: breaks animation
key:r,displayIndex:r,calendarMonth:e},N==="around"&&!t.hideNavigation&&r===0&&n.createElement(C.PreviousMonthButton,{type:"button",className:H[b.UI.PreviousMonthButton],tabIndex:ei?undefined:-1,"aria-disabled":ei?undefined:true,"aria-label":eA(ei),onClick:eE,"data-animated-button":t.animate?"true":undefined},n.createElement(C.Chevron,{disabled:ei?undefined:true,className:H[b.UI.Chevron],orientation:t.dir==="rtl"?"right":"left"})),n.createElement(C.MonthCaption,{"data-animated-caption":t.animate?"true":undefined,className:H[b.UI.MonthCaption],style:V?.[b.UI.MonthCaption],calendarMonth:e,displayIndex:r},F?.startsWith("dropdown")?n.createElement(C.DropdownNav,{className:H[b.UI.Dropdowns],style:V?.[b.UI.Dropdowns]},(()=>{const r=F==="dropdown"||F==="dropdown-months"?n.createElement(C.MonthsDropdown,{key:"month",className:H[b.UI.MonthsDropdown],"aria-label":ew(),classNames:H,components:C,disabled:Boolean(t.disableNavigation),onChange:eW(e.date),options:(0,f/* .getMonthOptions */.L)(e.date,ea,eo,S,E),style:V?.[b.UI.Dropdown],value:E.getMonth(e.date)}):n.createElement("span",{key:"month"},$(e.date,E));const a=F==="dropdown"||F==="dropdown-years"?n.createElement(C.YearsDropdown,{key:"year",className:H[b.UI.YearsDropdown],"aria-label":eC(E.options),classNames:H,components:C,disabled:Boolean(t.disableNavigation),onChange:eL(e.date),options:(0,g/* .getYearOptions */.g)(ea,eo,S,E,Boolean(t.reverseYears)),style:V?.[b.UI.Dropdown],value:E.getYear(e.date)}):n.createElement("span",{key:"year"},ee(e.date,E));const o=E.getMonthYearOrder()==="year-first"?[a,r]:[r,a];return o})(),n.createElement("span",{role:"status","aria-live":"polite",style:{border:0,clip:"rect(0 0 0 0)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap",wordWrap:"normal"}},G(e.date,E.options,E))):n.createElement(C.CaptionLabel,{className:H[b.UI.CaptionLabel],role:"status","aria-live":"polite"},G(e.date,E.options,E))),N==="around"&&!t.hideNavigation&&r===K-1&&n.createElement(C.NextMonthButton,{type:"button",className:H[b.UI.NextMonthButton],tabIndex:el?undefined:-1,"aria-disabled":el?undefined:true,"aria-label":eY(el),onClick:eT,"data-animated-button":t.animate?"true":undefined},n.createElement(C.Chevron,{disabled:el?undefined:true,className:H[b.UI.Chevron],orientation:t.dir==="rtl"?"left":"right"})),r===K-1&&N==="after"&&!t.hideNavigation&&n.createElement(C.Nav,{"data-animated-nav":t.animate?"true":undefined,className:H[b.UI.Nav],style:V?.[b.UI.Nav],"aria-label":ex(),onPreviousClick:eE,onNextClick:eT,previousMonth:ei,nextMonth:el}),n.createElement(C.MonthGrid,{role:"grid","aria-multiselectable":O==="multiple"||O==="range","aria-label":ey(e.date,E.options,E)||undefined,className:H[b.UI.MonthGrid],style:V?.[b.UI.MonthGrid]},!t.hideWeekdays&&n.createElement(C.Weekdays,{"data-animated-weekdays":t.animate?"true":undefined,className:H[b.UI.Weekdays],style:V?.[b.UI.Weekdays]},q&&n.createElement(C.WeekNumberHeader,{"aria-label":eD(E.options),className:H[b.UI.WeekNumberHeader],style:V?.[b.UI.WeekNumberHeader],scope:"col"},X()),eS.map(e=>n.createElement(C.Weekday,{"aria-label":ek(e,E.options,E),className:H[b.UI.Weekday],key:String(e),style:V?.[b.UI.Weekday],scope:"col"},J(e,E.options,E)))),n.createElement(C.Weeks,{"data-animated-weeks":t.animate?"true":undefined,className:H[b.UI.Weeks],style:V?.[b.UI.Weeks]},e.weeks.map(e=>{return n.createElement(C.Week,{className:H[b.UI.Week],key:e.weekNumber,style:V?.[b.UI.Week],week:e},q&&n.createElement(C.WeekNumber,{week:e,style:V?.[b.UI.WeekNumber],"aria-label":eI(e.weekNumber,{locale:T}),className:H[b.UI.WeekNumber],scope:"row",role:"rowheader"},Z(e.weekNumber,E)),e.days.map(e=>{const{date:r}=e;const a=ed(e);a[b/* .DayFlag.focused */.pL.focused]=!a.hidden&&Boolean(ev?.isEqualTo(e));a[b/* .SelectionState.selected */.wc.selected]=ec?.(r)||a.selected;if((0,D/* .isDateRange */.oM)(ep)){// add range modifiers
const{from:e,to:t}=ep;a[b/* .SelectionState.range_start */.wc.range_start]=Boolean(e&&t&&E.isSameDay(r,e));a[b/* .SelectionState.range_end */.wc.range_end]=Boolean(e&&t&&E.isSameDay(r,t));a[b/* .SelectionState.range_middle */.wc.range_middle]=(0,k/* .rangeIncludesDate */.R)(ep,r,true,E)}const o=(0,v/* .getStyleForModifiers */.J)(a,V,t.modifiersStyles);const i=(0,l/* .getClassNamesForModifiers */.k)(a,H,t.modifiersClassNames);const s=!eM&&!a.hidden?e_(r,a,E.options,E):undefined;return n.createElement(C.Day,{key:`${e.isoDate}_${e.displayMonthId}`,day:e,modifiers:a,className:i.join(" "),style:o,role:"gridcell","aria-selected":a.selected||undefined,"aria-label":s,"data-day":e.isoDate,"data-month":e.outside?e.dateMonthId:undefined,"data-selected":a.selected||undefined,"data-disabled":a.disabled||undefined,"data-hidden":a.hidden||undefined,"data-outside":e.outside||undefined,"data-focused":a.focused||undefined,"data-today":a.today||undefined},!a.hidden&&eM?n.createElement(C.DayButton,{className:H[b.UI.DayButton],style:V?.[b.UI.DayButton],type:"button",day:e,modifiers:a,disabled:!a.focused&&a.disabled||undefined,"aria-disabled":a.focused&&a.disabled||undefined,tabIndex:eh(e)?0:-1,"aria-label":eb(r,a,E.options,E),onClick:eH(e,a),onBlur:eO(e,a),onFocus:eF(e,a),onKeyDown:eN(e,a),onMouseEnter:eK(e,a),onMouseLeave:eP(e,a)},Q(r,E.options,E)):!a.hidden&&Q(e.date,E.options,E))}))}))))})),t.footer&&n.createElement(C.Footer,{className:H[b.UI.Footer],style:V?.[b.UI.Footer],role:"status","aria-live":"polite"},t.footer)))}r.d(t,{},{h:C})},52092(e,t,r){/**
 * Enum representing the UI elements composing DayPicker. These elements are
 * mapped to {@link CustomComponents}, {@link ClassNames}, and {@link Styles}.
 *
 * Some elements are extended by flags and modifiers.
 */var n;(function(e){/** The root component displaying the months and the navigation bar. */e["Root"]="root";/** The Chevron SVG element used by navigation buttons and dropdowns. */e["Chevron"]="chevron";/**
     * The grid cell with the day's date. Extended by {@link DayFlag} and
     * {@link SelectionState}.
     */e["Day"]="day";/** The button containing the formatted day's date, inside the grid cell. */e["DayButton"]="day_button";/** The caption label of the month (when not showing the dropdown navigation). */e["CaptionLabel"]="caption_label";/** The container of the dropdown navigation (when enabled). */e["Dropdowns"]="dropdowns";/** The dropdown element to select for years and months. */e["Dropdown"]="dropdown";/** The container element of the dropdown. */e["DropdownRoot"]="dropdown_root";/** The root element of the footer. */e["Footer"]="footer";/** The month grid. */e["MonthGrid"]="month_grid";/** Contains the dropdown navigation or the caption label. */e["MonthCaption"]="month_caption";/** The dropdown with the months. */e["MonthsDropdown"]="months_dropdown";/** Wrapper of the month grid. */e["Month"]="month";/** The container of the displayed months. */e["Months"]="months";/** The navigation bar with the previous and next buttons. */e["Nav"]="nav";/**
     * The next month button in the navigation. *
     *
     * @since 9.1.0
     */e["NextMonthButton"]="button_next";/**
     * The previous month button in the navigation.
     *
     * @since 9.1.0
     */e["PreviousMonthButton"]="button_previous";/** The row containing the week. */e["Week"]="week";/** The group of row weeks in a month (`tbody`). */e["Weeks"]="weeks";/** The column header with the weekday. */e["Weekday"]="weekday";/** The row grouping the weekdays in the column headers. */e["Weekdays"]="weekdays";/** The cell containing the week number. */e["WeekNumber"]="week_number";/** The cell header of the week numbers column. */e["WeekNumberHeader"]="week_number_header";/** The dropdown with the years. */e["YearsDropdown"]="years_dropdown"})(n||(n={}));/** Enum representing flags for the {@link UI | UI.Day} element. */var a;(function(e){/** The day is disabled. */e["disabled"]="disabled";/** The day is hidden. */e["hidden"]="hidden";/** The day is outside the current month. */e["outside"]="outside";/** The day is focused. */e["focused"]="focused";/** The day is today. */e["today"]="today"})(a||(a={}));/**
 * Enum representing selection states that can be applied to the
 * {@link UI | UI.Day} element in selection mode.
 */var o;(function(e){/** The day is at the end of a selected range. */e["range_end"]="range_end";/** The day is at the middle of a selected range. */e["range_middle"]="range_middle";/** The day is at the start of a selected range. */e["range_start"]="range_start";/** The day is selected. */e["selected"]="selected"})(o||(o={}));/**
 * Enum representing different animation states for transitioning between
 * months.
 */var i;(function(e){/** The entering weeks when they appear before the exiting month. */e["weeks_before_enter"]="weeks_before_enter";/** The exiting weeks when they disappear before the entering month. */e["weeks_before_exit"]="weeks_before_exit";/** The entering weeks when they appear after the exiting month. */e["weeks_after_enter"]="weeks_after_enter";/** The exiting weeks when they disappear after the entering month. */e["weeks_after_exit"]="weeks_after_exit";/** The entering caption when it appears after the exiting month. */e["caption_after_enter"]="caption_after_enter";/** The exiting caption when it disappears after the entering month. */e["caption_after_exit"]="caption_after_exit";/** The entering caption when it appears before the exiting month. */e["caption_before_enter"]="caption_before_enter";/** The exiting caption when it disappears before the entering month. */e["caption_before_exit"]="caption_before_exit"})(i||(i={}));r.d(t,{UI:()=>n,X5:()=>i,pL:()=>a,wc:()=>o})},23151(e,t,r){/* import */var n=r(67052);/**
 * Represents a day displayed in the calendar.
 *
 * In DayPicker, a `CalendarDay` is a wrapper around a `Date` object that
 * provides additional information about the day, such as whether it belongs to
 * the displayed month.
 */class a{constructor(e,t,r=n/* .defaultDateLib */.VA){this.date=e;this.displayMonth=t;this.outside=Boolean(t&&!r.isSameMonth(e,t));this.dateLib=r;this.isoDate=r.format(e,"yyyy-MM-dd");this.displayMonthId=r.format(t,"yyyy-MM");this.dateMonthId=r.format(e,"yyyy-MM")}/**
     * Checks if this day is equal to another `CalendarDay`, considering both the
     * date and the displayed month.
     *
     * @param day The `CalendarDay` to compare with.
     * @returns `true` if the days are equal, otherwise `false`.
     */isEqualTo(e){return this.dateLib.isSameDay(e.date,this.date)&&this.dateLib.isSameMonth(e.displayMonth,this.displayMonth)}}r.d(t,{},{P:a})},22435(e,t,r){/**
 * Represents a month in a calendar year.
 *
 * A `CalendarMonth` contains the weeks within the month and the date of the
 * month.
 */class n{constructor(e,t){this.date=e;this.weeks=t}}r.d(t,{},{j:n})},59777(e,t,r){/**
 * Represents a week in a calendar month.
 *
 * A `CalendarWeek` contains the days within the week and the week number.
 */class n{constructor(e,t){this.days=t;this.weekNumber=e}}r.d(t,{},{j:n})},67052(e,t,r){/* import */var n=r(60692);/* import */var a=r(92576);/* import */var o=r(70956);/* import */var i=r(36774);/* import */var l=r(7521);/* import */var s=r(29371);/* import */var d=r(28891);/* import */var c=r(73645);/* import */var u=r(53218);/* import */var p=r(43935);/* import */var f=r(712);/* import */var v=r(56316);/* import */var h=r(79893);/* import */var g=r(90929);/* import */var m=r(82411);/* import */var b=r(29668);/* import */var _=r(2641);/* import */var y=r(37400);/* import */var w=r(23438);/* import */var x=r(25365);/* import */var A=r(10974);/* import */var Y=r(31120);/* import */var k=r(7864);/* import */var I=r(89989);/* import */var D=r(50414);/* import */var C=r(19632);/* import */var S=r(39520);/* import */var M=r(37933);/* import */var E=r(46779);/* import */var T=r(99404);/* import */var H=r(727);/* import */var F=r(42725);/* import */var O=r(62040);/* import */var N=r(13563);/* import */var K=r(40180);/* import */var P=r(72193);/**
 * A wrapper class around [date-fns](http://date-fns.org) that provides utility
 * methods for date manipulation and formatting.
 *
 * @since 9.2.0
 * @example
 *   const dateLib = new DateLib({ locale: es });
 *   const newDate = dateLib.addDays(new Date(), 5);
 */class W{/**
     * Creates an instance of `DateLib`.
     *
     * @param options Configuration options for the date library.
     * @param overrides Custom overrides for the date library functions.
     */constructor(e,t){/**
         * Reference to the built-in Date constructor.
         *
         * @deprecated Use `newDate()` or `today()`.
         */this.Date=Date;/**
         * Creates a new `Date` object representing today's date.
         *
         * @since 9.5.0
         * @returns A `Date` object for today's date.
         */this.today=()=>{if(this.overrides?.today){return this.overrides.today()}if(this.options.timeZone){return n/* .TZDate.tz */.BB.tz(this.options.timeZone)}return new this.Date};/**
         * Creates a new `Date` object with the specified year, month, and day.
         *
         * @since 9.5.0
         * @param year The year.
         * @param monthIndex The month (0-11).
         * @param date The day of the month.
         * @returns A new `Date` object.
         */this.newDate=(e,t,r)=>{if(this.overrides?.newDate){return this.overrides.newDate(e,t,r)}if(this.options.timeZone){return new n/* .TZDate */.BB(e,t,r,this.options.timeZone)}return new Date(e,t,r)};/**
         * Adds the specified number of days to the given date.
         *
         * @param date The date to add days to.
         * @param amount The number of days to add.
         * @returns The new date with the days added.
         */this.addDays=(e,t)=>{return this.overrides?.addDays?this.overrides.addDays(e,t):(0,a/* .addDays */.f)(e,t)};/**
         * Adds the specified number of months to the given date.
         *
         * @param date The date to add months to.
         * @param amount The number of months to add.
         * @returns The new date with the months added.
         */this.addMonths=(e,t)=>{return this.overrides?.addMonths?this.overrides.addMonths(e,t):(0,o/* .addMonths */.P)(e,t)};/**
         * Adds the specified number of weeks to the given date.
         *
         * @param date The date to add weeks to.
         * @param amount The number of weeks to add.
         * @returns The new date with the weeks added.
         */this.addWeeks=(e,t)=>{return this.overrides?.addWeeks?this.overrides.addWeeks(e,t):(0,i/* .addWeeks */.J)(e,t)};/**
         * Adds the specified number of years to the given date.
         *
         * @param date The date to add years to.
         * @param amount The number of years to add.
         * @returns The new date with the years added.
         */this.addYears=(e,t)=>{return this.overrides?.addYears?this.overrides.addYears(e,t):(0,l/* .addYears */.e)(e,t)};/**
         * Returns the number of calendar days between the given dates.
         *
         * @param dateLeft The later date.
         * @param dateRight The earlier date.
         * @returns The number of calendar days between the dates.
         */this.differenceInCalendarDays=(e,t)=>{return this.overrides?.differenceInCalendarDays?this.overrides.differenceInCalendarDays(e,t):(0,s/* .differenceInCalendarDays */.m)(e,t)};/**
         * Returns the number of calendar months between the given dates.
         *
         * @param dateLeft The later date.
         * @param dateRight The earlier date.
         * @returns The number of calendar months between the dates.
         */this.differenceInCalendarMonths=(e,t)=>{return this.overrides?.differenceInCalendarMonths?this.overrides.differenceInCalendarMonths(e,t):(0,d/* .differenceInCalendarMonths */.U)(e,t)};/**
         * Returns the months between the given dates.
         *
         * @param interval The interval to get the months for.
         */this.eachMonthOfInterval=e=>{return this.overrides?.eachMonthOfInterval?this.overrides.eachMonthOfInterval(e):(0,c/* .eachMonthOfInterval */.i)(e)};/**
         * Returns the years between the given dates.
         *
         * @since 9.11.1
         * @param interval The interval to get the years for.
         * @returns The array of years in the interval.
         */this.eachYearOfInterval=e=>{const t=this.overrides?.eachYearOfInterval?this.overrides.eachYearOfInterval(e):(0,u/* .eachYearOfInterval */.z)(e);// Remove duplicates that may happen across DST transitions (e.g., "America/Sao_Paulo")
// See https://github.com/date-fns/tz/issues/72
const r=new Set(t.map(e=>this.getYear(e)));if(r.size===t.length){// No duplicates, return as is
return t}// Rebuild the array to ensure one date per year
const n=[];r.forEach(e=>{n.push(new Date(e,0,1))});return n};/**
         * Returns the end of the broadcast week for the given date.
         *
         * @param date The original date.
         * @returns The end of the broadcast week.
         */this.endOfBroadcastWeek=e=>{return this.overrides?.endOfBroadcastWeek?this.overrides.endOfBroadcastWeek(e):(0,N/* .endOfBroadcastWeek */.O)(e,this)};/**
         * Returns the end of the ISO week for the given date.
         *
         * @param date The original date.
         * @returns The end of the ISO week.
         */this.endOfISOWeek=e=>{return this.overrides?.endOfISOWeek?this.overrides.endOfISOWeek(e):(0,p/* .endOfISOWeek */.g)(e)};/**
         * Returns the end of the month for the given date.
         *
         * @param date The original date.
         * @returns The end of the month.
         */this.endOfMonth=e=>{return this.overrides?.endOfMonth?this.overrides.endOfMonth(e):(0,f/* .endOfMonth */.p)(e)};/**
         * Returns the end of the week for the given date.
         *
         * @param date The original date.
         * @returns The end of the week.
         */this.endOfWeek=(e,t)=>{return this.overrides?.endOfWeek?this.overrides.endOfWeek(e,t):(0,v/* .endOfWeek */.$)(e,this.options)};/**
         * Returns the end of the year for the given date.
         *
         * @param date The original date.
         * @returns The end of the year.
         */this.endOfYear=e=>{return this.overrides?.endOfYear?this.overrides.endOfYear(e):(0,h/* .endOfYear */.Q)(e)};/**
         * Formats the given date using the specified format string.
         *
         * @param date The date to format.
         * @param formatStr The format string.
         * @returns The formatted date string.
         */this.format=(e,t,r)=>{const n=this.overrides?.format?this.overrides.format(e,t,this.options):(0,g/* .format */.GP)(e,t,this.options);if(this.options.numerals&&this.options.numerals!=="latn"){return this.replaceDigits(n)}return n};/**
         * Returns the ISO week number for the given date.
         *
         * @param date The date to get the ISO week number for.
         * @returns The ISO week number.
         */this.getISOWeek=e=>{return this.overrides?.getISOWeek?this.overrides.getISOWeek(e):(0,m/* .getISOWeek */.s)(e)};/**
         * Returns the month of the given date.
         *
         * @param date The date to get the month for.
         * @returns The month.
         */this.getMonth=(e,t)=>{return this.overrides?.getMonth?this.overrides.getMonth(e,this.options):(0,b/* .getMonth */.t)(e,this.options)};/**
         * Returns the year of the given date.
         *
         * @param date The date to get the year for.
         * @returns The year.
         */this.getYear=(e,t)=>{return this.overrides?.getYear?this.overrides.getYear(e,this.options):(0,_/* .getYear */.C)(e,this.options)};/**
         * Returns the local week number for the given date.
         *
         * @param date The date to get the week number for.
         * @returns The week number.
         */this.getWeek=(e,t)=>{return this.overrides?.getWeek?this.overrides.getWeek(e,this.options):(0,y/* .getWeek */.N)(e,this.options)};/**
         * Checks if the first date is after the second date.
         *
         * @param date The date to compare.
         * @param dateToCompare The date to compare with.
         * @returns True if the first date is after the second date.
         */this.isAfter=(e,t)=>{return this.overrides?.isAfter?this.overrides.isAfter(e,t):(0,w/* .isAfter */.d)(e,t)};/**
         * Checks if the first date is before the second date.
         *
         * @param date The date to compare.
         * @param dateToCompare The date to compare with.
         * @returns True if the first date is before the second date.
         */this.isBefore=(e,t)=>{return this.overrides?.isBefore?this.overrides.isBefore(e,t):(0,x/* .isBefore */.Y)(e,t)};/**
         * Checks if the given value is a Date object.
         *
         * @param value The value to check.
         * @returns True if the value is a Date object.
         */this.isDate=e=>{return this.overrides?.isDate?this.overrides.isDate(e):(0,A/* .isDate */.$)(e)};/**
         * Checks if the given dates are on the same day.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are on the same day.
         */this.isSameDay=(e,t)=>{return this.overrides?.isSameDay?this.overrides.isSameDay(e,t):(0,Y/* .isSameDay */.r)(e,t)};/**
         * Checks if the given dates are in the same month.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are in the same month.
         */this.isSameMonth=(e,t)=>{return this.overrides?.isSameMonth?this.overrides.isSameMonth(e,t):(0,k/* .isSameMonth */.t)(e,t)};/**
         * Checks if the given dates are in the same year.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are in the same year.
         */this.isSameYear=(e,t)=>{return this.overrides?.isSameYear?this.overrides.isSameYear(e,t):(0,I/* .isSameYear */.s)(e,t)};/**
         * Returns the latest date in the given array of dates.
         *
         * @param dates The array of dates to compare.
         * @returns The latest date.
         */this.max=e=>{return this.overrides?.max?this.overrides.max(e):(0,D/* .max */.T)(e)};/**
         * Returns the earliest date in the given array of dates.
         *
         * @param dates The array of dates to compare.
         * @returns The earliest date.
         */this.min=e=>{return this.overrides?.min?this.overrides.min(e):(0,C/* .min */.j)(e)};/**
         * Sets the month of the given date.
         *
         * @param date The date to set the month on.
         * @param month The month to set (0-11).
         * @returns The new date with the month set.
         */this.setMonth=(e,t)=>{return this.overrides?.setMonth?this.overrides.setMonth(e,t):(0,S/* .setMonth */.Z)(e,t)};/**
         * Sets the year of the given date.
         *
         * @param date The date to set the year on.
         * @param year The year to set.
         * @returns The new date with the year set.
         */this.setYear=(e,t)=>{return this.overrides?.setYear?this.overrides.setYear(e,t):(0,M/* .setYear */.i)(e,t)};/**
         * Returns the start of the broadcast week for the given date.
         *
         * @param date The original date.
         * @returns The start of the broadcast week.
         */this.startOfBroadcastWeek=(e,t)=>{return this.overrides?.startOfBroadcastWeek?this.overrides.startOfBroadcastWeek(e,this):(0,K/* .startOfBroadcastWeek */.l)(e,this)};/**
         * Returns the start of the day for the given date.
         *
         * @param date The original date.
         * @returns The start of the day.
         */this.startOfDay=e=>{return this.overrides?.startOfDay?this.overrides.startOfDay(e):(0,E/* .startOfDay */.o)(e)};/**
         * Returns the start of the ISO week for the given date.
         *
         * @param date The original date.
         * @returns The start of the ISO week.
         */this.startOfISOWeek=e=>{return this.overrides?.startOfISOWeek?this.overrides.startOfISOWeek(e):(0,T/* .startOfISOWeek */.b)(e)};/**
         * Returns the start of the month for the given date.
         *
         * @param date The original date.
         * @returns The start of the month.
         */this.startOfMonth=e=>{return this.overrides?.startOfMonth?this.overrides.startOfMonth(e):(0,H/* .startOfMonth */.w)(e)};/**
         * Returns the start of the week for the given date.
         *
         * @param date The original date.
         * @returns The start of the week.
         */this.startOfWeek=(e,t)=>{return this.overrides?.startOfWeek?this.overrides.startOfWeek(e,this.options):(0,F/* .startOfWeek */.k)(e,this.options)};/**
         * Returns the start of the year for the given date.
         *
         * @param date The original date.
         * @returns The start of the year.
         */this.startOfYear=e=>{return this.overrides?.startOfYear?this.overrides.startOfYear(e):(0,O/* .startOfYear */.D)(e)};this.options={locale:P/* .enUS */.c,...e};this.overrides=t}/**
     * Generates a mapping of Arabic digits (0-9) to the target numbering system
     * digits.
     *
     * @since 9.5.0
     * @returns A record mapping Arabic digits to the target numerals.
     */getDigitMap(){const{numerals:e="latn"}=this.options;// Use Intl.NumberFormat to create a formatter with the specified numbering system
const t=new Intl.NumberFormat("en-US",{numberingSystem:e});// Map Arabic digits (0-9) to the target numerals
const r={};for(let e=0;e<10;e++){r[e.toString()]=t.format(e)}return r}/**
     * Replaces Arabic digits in a string with the target numbering system digits.
     *
     * @since 9.5.0
     * @param input The string containing Arabic digits.
     * @returns The string with digits replaced.
     */replaceDigits(e){const t=this.getDigitMap();return e.replace(/\d/g,e=>t[e]||e)}/**
     * Formats a number using the configured numbering system.
     *
     * @since 9.5.0
     * @param value The number to format.
     * @returns The formatted number as a string.
     */formatNumber(e){return this.replaceDigits(e.toString())}/**
     * Returns the preferred ordering for month and year labels for the current
     * locale.
     */getMonthYearOrder(){const e=this.options.locale?.code;if(!e){return"month-first"}return W.yearFirstLocales.has(e)?"year-first":"month-first"}/**
     * Formats the month/year pair respecting locale conventions.
     *
     * @since 9.11.0
     */formatMonthYear(e){const{locale:t,timeZone:r,numerals:n}=this.options;const a=t?.code;if(a&&W.yearFirstLocales.has(a)){try{const t=new Intl.DateTimeFormat(a,{month:"long",year:"numeric",timeZone:r,numberingSystem:n});const o=t.format(e);return o}catch{// Fallback to date-fns formatting below.
}}const o=this.getMonthYearOrder()==="year-first"?"y LLLL":"LLLL y";return this.format(e,o)}}W.yearFirstLocales=new Set(["eu","hu","ja","ja-Hira","ja-JP","ko","ko-KR","lt","lt-LT","lv","lv-LV","mn","mn-MN","zh","zh-CN","zh-HK","zh-TW"]);/** The default locale (English). *//**
 * The default date library with English locale.
 *
 * @since 9.2.0
 */const L=new W;/**
 * @ignore
 * @deprecated Use `defaultDateLib`.
 */const R=/* unused pure expression or super */null&&L;r.d(t,{},{VA:L,i0:W})},52425(e,t,r){/* import */var n=r(41594);/**
 * Render the button elements in the calendar.
 *
 * @private
 * @deprecated Use `PreviousMonthButton` or `@link NextMonthButton` instead.
 */function a(e){return n.createElement("button",{...e})}r.d(t,{},{$:a})},55193(e,t,r){/* import */var n=r(41594);/**
 * Render the label in the month caption.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("span",{...e})}r.d(t,{},{$:a})},48762(e,t,r){/* import */var n=r(41594);/**
 * Render the chevron icon used in the navigation buttons and dropdowns.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{size:t=24,orientation:r="left",className:a}=e;return(// biome-ignore lint/a11y/noSvgWithoutTitle: handled by the parent component
n.createElement("svg",{className:a,width:t,height:t,viewBox:"0 0 24 24"},r==="up"&&n.createElement("polygon",{points:"6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28"}),r==="down"&&n.createElement("polygon",{points:"6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72"}),r==="left"&&n.createElement("polygon",{points:"16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20"}),r==="right"&&n.createElement("polygon",{points:"8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20"})))}r.d(t,{},{c:a})},45883(e,t,r){/* import */var n=r(41594);/**
 * Render a grid cell for a specific day in the calendar.
 *
 * Handles interaction and focus for the day. If you only need to change the
 * content of the day cell, consider swapping the `DayButton` component
 * instead.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{day:t,modifiers:r,...a}=e;return n.createElement("td",{...a})}r.d(t,{},{L:a})},3463(e,t,r){/* import */var n=r(41594);/**
 * Render a button for a specific day in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{day:t,modifiers:r,...a}=e;const o=n.useRef(null);n.useEffect(()=>{if(r.focused)o.current?.focus()},[r.focused]);return n.createElement("button",{ref:o,...a})}r.d(t,{},{x:a})},42932(e,t,r){/* import */var n=r(41594);/* import */var a=r(52092);/**
 * Render a dropdown component for navigation in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function o(e){const{options:t,className:r,components:o,classNames:i,...l}=e;const s=[i[a.UI.Dropdown],r].join(" ");const d=t?.find(({value:e})=>e===l.value);return n.createElement("span",{"data-disabled":l.disabled,className:i[a.UI.DropdownRoot]},n.createElement(o.Select,{className:s,...l},t?.map(({value:e,label:t,disabled:r})=>n.createElement(o.Option,{key:e,value:e,disabled:r},t))),n.createElement("span",{className:i[a.UI.CaptionLabel],"aria-hidden":true},d?.label,n.createElement(o.Chevron,{orientation:"down",size:18,className:i[a.UI.Chevron]})))}r.d(t,{},{m:o})},58399(e,t,r){/* import */var n=r(41594);/**
 * Render the navigation dropdowns for the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("div",{...e})}r.d(t,{},{z:a})},6290(e,t,r){/* import */var n=r(41594);/**
 * Render the footer of the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("div",{...e})}r.d(t,{},{w:a})},69143(e,t,r){/* import */var n=r(41594);/**
 * Render the grid with the weekday header row and the weeks for a specific
 * month.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{calendarMonth:t,displayIndex:r,...a}=e;return n.createElement("div",{...a},e.children)}r.d(t,{},{f:a})},16157(e,t,r){/* import */var n=r(41594);/**
 * Render the caption for a month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{calendarMonth:t,displayIndex:r,...a}=e;return n.createElement("div",{...a})}r.d(t,{},{P:a})},36919(e,t,r){/* import */var n=r(41594);/**
 * Render the grid of days for a specific month.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("table",{...e})}r.d(t,{},{D:a})},17346(e,t,r){/* import */var n=r(41594);/**
 * Render a container wrapping the month grids.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("div",{...e})}r.d(t,{},{i:a})},44163(e,t,r){/* import */var n=r(41594);/* import */var a=r(79383);/**
 * Render a dropdown to navigate between months in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function o(e){const{components:t}=(0,a/* .useDayPicker */.w)();return n.createElement(t.Dropdown,{...e})}r.d(t,{},{l:o})},40732(e,t,r){/* import */var n=r(41594);/* import */var a=r(52092);/* import */var o=r(79383);/**
 * Render the navigation toolbar with buttons to navigate between months.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function i(e){const{onPreviousClick:t,onNextClick:r,previousMonth:i,nextMonth:l,...s}=e;const{components:d,classNames:c,labels:{labelPrevious:u,labelNext:p}}=(0,o/* .useDayPicker */.w)();const f=(0,n.useCallback)(e=>{if(l){r?.(e)}},[l,r]);const v=(0,n.useCallback)(e=>{if(i){t?.(e)}},[i,t]);return n.createElement("nav",{...s},n.createElement(d.PreviousMonthButton,{type:"button",className:c[a.UI.PreviousMonthButton],tabIndex:i?undefined:-1,"aria-disabled":i?undefined:true,"aria-label":u(i),onClick:v},n.createElement(d.Chevron,{disabled:i?undefined:true,className:c[a.UI.Chevron],orientation:"left"})),n.createElement(d.NextMonthButton,{type:"button",className:c[a.UI.NextMonthButton],tabIndex:l?undefined:-1,"aria-disabled":l?undefined:true,"aria-label":p(l),onClick:f},n.createElement(d.Chevron,{disabled:l?undefined:true,orientation:"right",className:c[a.UI.Chevron]})))}r.d(t,{},{s:i})},53380(e,t,r){/* import */var n=r(41594);/* import */var a=r(79383);/**
 * Render the button to navigate to the next month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function o(e){const{components:t}=(0,a/* .useDayPicker */.w)();return n.createElement(t.Button,{...e})}r.d(t,{},{i:o})},46224(e,t,r){/* import */var n=r(41594);/**
 * Render an `option` element.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("option",{...e})}r.d(t,{},{c:a})},51916(e,t,r){/* import */var n=r(41594);/* import */var a=r(79383);/**
 * Render the button to navigate to the previous month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function o(e){const{components:t}=(0,a/* .useDayPicker */.w)();return n.createElement(t.Button,{...e})}r.d(t,{},{u:o})},52573(e,t,r){/* import */var n=r(41594);/**
 * Render the root element of the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{rootRef:t,...r}=e;return n.createElement("div",{...r,ref:t})}r.d(t,{},{b:a})},17593(e,t,r){/* import */var n=r(41594);/**
 * Render a `select` element.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("select",{...e})}r.d(t,{},{l:a})},44549(e,t,r){/* import */var n=r(41594);/**
 * Render a table row representing a week in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{week:t,...r}=e;return n.createElement("tr",{...r})}r.d(t,{},{j:a})},34396(e,t,r){/* import */var n=r(41594);/**
 * Render a table cell displaying the number of the week.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){const{week:t,...r}=e;return n.createElement("th",{...r})}r.d(t,{},{u:a})},96297(e,t,r){/* import */var n=r(41594);/**
 * Render the header cell for the week numbers column.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("th",{...e})}r.d(t,{},{t:a})},89967(e,t,r){/* import */var n=r(41594);/**
 * Render a table header cell with the name of a weekday (e.g., "Mo", "Tu").
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("th",{...e})}r.d(t,{},{B:a})},80842(e,t,r){/* import */var n=r(41594);/**
 * Render the table row containing the weekday names.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("thead",{"aria-hidden":true},n.createElement("tr",{...e}))}r.d(t,{},{S:a})},4464(e,t,r){/* import */var n=r(41594);/**
 * Render the container for the weeks in the month grid.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function a(e){return n.createElement("tbody",{...e})}r.d(t,{},{m:a})},7382(e,t,r){/* import */var n=r(41594);/* import */var a=r(79383);/**
 * Render a dropdown to navigate between years in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function o(e){const{components:t}=(0,a/* .useDayPicker */.w)();return n.createElement(t.Dropdown,{...e})}r.d(t,{},{w:o})},87347(e,t,r){r.r(t);/* import */var n=r(52425);/* import */var a=r(55193);/* import */var o=r(48762);/* import */var i=r(45883);/* import */var l=r(3463);/* import */var s=r(42932);/* import */var d=r(58399);/* import */var c=r(6290);/* import */var u=r(69143);/* import */var p=r(16157);/* import */var f=r(36919);/* import */var v=r(17346);/* import */var h=r(44163);/* import */var g=r(40732);/* import */var m=r(53380);/* import */var b=r(46224);/* import */var _=r(51916);/* import */var y=r(52573);/* import */var w=r(17593);/* import */var x=r(44549);/* import */var A=r(89967);/* import */var Y=r(80842);/* import */var k=r(34396);/* import */var I=r(96297);/* import */var D=r(4464);/* import */var C=r(7382);r.d(t,{Button:()=>/* reexport safe */n.$,CaptionLabel:()=>/* reexport safe */a.$,Chevron:()=>/* reexport safe */o.c,Day:()=>/* reexport safe */i.L,DayButton:()=>/* reexport safe */l.x,Dropdown:()=>/* reexport safe */s.m,DropdownNav:()=>/* reexport safe */d.z,Footer:()=>/* reexport safe */c.w,Month:()=>/* reexport safe */u.f,MonthCaption:()=>/* reexport safe */p.P,MonthGrid:()=>/* reexport safe */f.D,Months:()=>/* reexport safe */v.i,MonthsDropdown:()=>/* reexport safe */h.l,Nav:()=>/* reexport safe */g.s,NextMonthButton:()=>/* reexport safe */m.i,Option:()=>/* reexport safe */b.c,PreviousMonthButton:()=>/* reexport safe */_.u,Root:()=>/* reexport safe */y.b,Select:()=>/* reexport safe */w.l,Week:()=>/* reexport safe */x.j,WeekNumber:()=>/* reexport safe */k.u,WeekNumberHeader:()=>/* reexport safe */I.t,Weekday:()=>/* reexport safe */A.B,Weekdays:()=>/* reexport safe */Y.S,Weeks:()=>/* reexport safe */D.m,YearsDropdown:()=>/* reexport safe */C.w})},95409(e,t,r){/* import */var n=r(67052);/**
 * Formats the caption of the month.
 *
 * @defaultValue Locale-specific month/year order (e.g., "November 2022").
 * @param month The date representing the month.
 * @param options Configuration options for the date library.
 * @param dateLib The date library to use for formatting. If not provided, a new
 *   instance is created.
 * @returns The formatted caption as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t,r){const a=r??new n/* .DateLib */.i0(t);return a.formatMonthYear(e)}/**
 * @private
 * @deprecated Use {@link formatCaption} instead.
 * @group Formatters
 */const o=a;r.d(t,{},{G:o,w:a})},17209(e,t,r){/* import */var n=r(67052);/**
 * Formats the day date shown in the day cell.
 *
 * @defaultValue `d` (e.g., "1").
 * @param date The date to format.
 * @param options Configuration options for the date library.
 * @param dateLib The date library to use for formatting. If not provided, a new
 *   instance is created.
 * @returns The formatted day as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t,r){return(r??new n/* .DateLib */.i0(t)).format(e,"d")}r.d(t,{},{i:a})},95704(e,t,r){/* import */var n=r(67052);/**
 * Formats the month for the dropdown option label.
 *
 * @defaultValue The localized full month name.
 * @param month The date representing the month.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted month name as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t=n/* .defaultDateLib */.VA){return t.format(e,"LLLL")}r.d(t,{},{Z:a})},78666(e,t,r){/* import */var n=r(67052);/**
 * Formats the week number.
 *
 * @defaultValue The week number as a string, with a leading zero for single-digit numbers.
 * @param weekNumber The week number to format.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted week number as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t=n/* .defaultDateLib */.VA){if(e<10){return t.formatNumber(`0${e.toLocaleString()}`)}return t.formatNumber(`${e.toLocaleString()}`)}r.d(t,{},{n:a})},75427(e,t,r){/**
 * Formats the header for the week number column.
 *
 * @defaultValue An empty string `""`.
 * @returns The formatted week number header as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function n(){return``}r.d(t,{},{U:n})},59410(e,t,r){/* import */var n=r(67052);/**
 * Formats the name of a weekday to be displayed in the weekdays header.
 *
 * @defaultValue `cccccc` (e.g., "Mo" for Monday).
 * @param weekday The date representing the weekday.
 * @param options Configuration options for the date library.
 * @param dateLib The date library to use for formatting. If not provided, a new
 *   instance is created.
 * @returns The formatted weekday name as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t,r){return(r??new n/* .DateLib */.i0(t)).format(e,"cccccc")}r.d(t,{},{Z:a})},97663(e,t,r){/* import */var n=r(67052);/**
 * Formats the year for the dropdown option label.
 *
 * @param year The year to format.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted year as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function a(e,t=n/* .defaultDateLib */.VA){return t.format(e,"yyyy")}/**
 * @private
 * @deprecated Use `formatYearDropdown` instead.
 * @group Formatters
 */const o=a;r.d(t,{},{D:o,e:a})},57450(e,t,r){r.r(t);/* import */var n=r(95409);/* import */var a=r(17209);/* import */var o=r(95704);/* import */var i=r(59410);/* import */var l=r(78666);/* import */var s=r(75427);/* import */var d=r(97663);r.d(t,{formatCaption:()=>/* reexport safe */n.w,formatDay:()=>/* reexport safe */a.i,formatMonthCaption:()=>/* reexport safe */n.G,formatMonthDropdown:()=>/* reexport safe */o.Z,formatWeekNumber:()=>/* reexport safe */l.n,formatWeekNumberHeader:()=>/* reexport safe */s.U,formatWeekdayName:()=>/* reexport safe */i.Z,formatYearCaption:()=>/* reexport safe */d.D,formatYearDropdown:()=>/* reexport safe */d.e})},81693(e,t,r){/* import */var n=r(52092);var a;(function(e){e[e["Today"]=0]="Today";e[e["Selected"]=1]="Selected";e[e["LastFocused"]=2]="LastFocused";e[e["FocusedModifier"]=3]="FocusedModifier"})(a||(a={}));/**
 * Determines if a day is focusable based on its modifiers.
 *
 * A day is considered focusable if it is not disabled, hidden, or outside the
 * displayed month.
 *
 * @param modifiers The modifiers applied to the day.
 * @returns `true` if the day is focusable, otherwise `false`.
 */function o(e){return!e[n/* .DayFlag.disabled */.pL.disabled]&&!e[n/* .DayFlag.hidden */.pL.hidden]&&!e[n/* .DayFlag.outside */.pL.outside]}/**
 * Calculates the focus target day based on priority.
 *
 * This function determines the day that should receive focus in the calendar,
 * prioritizing days with specific modifiers (e.g., "focused", "today") or
 * selection states.
 *
 * @param days The array of `CalendarDay` objects to evaluate.
 * @param getModifiers A function to retrieve the modifiers for a given day.
 * @param isSelected A function to determine if a day is selected.
 * @param lastFocused The last focused day, if any.
 * @returns The `CalendarDay` that should receive focus, or `undefined` if no
 *   focusable day is found.
 */function i(e,t,r,i){let l;let s=-1;for(const d of e){const e=t(d);if(o(e)){if(e[n/* .DayFlag.focused */.pL.focused]&&s<a.FocusedModifier){l=d;s=a.FocusedModifier}else if(i?.isEqualTo(d)&&s<a.LastFocused){l=d;s=a.LastFocused}else if(r(d.date)&&s<a.Selected){l=d;s=a.Selected}else if(e[n/* .DayFlag.today */.pL.today]&&s<a.Today){l=d;s=a.Today}}}if(!l){// Return the first day that is focusable
l=e.find(e=>o(t(e)))}return l}r.d(t,{},{A:i})},97314(e,t,r){/* import */var n=r(52092);/* import */var a=r(45285);/**
 * Creates a function to retrieve the modifiers for a given day.
 *
 * This function calculates both internal and custom modifiers for each day
 * based on the provided calendar days and DayPicker props.
 *
 * @private
 * @param days The array of `CalendarDay` objects to process.
 * @param props The DayPicker props, including modifiers and configuration
 *   options.
 * @param dateLib The date library to use for date manipulation.
 * @returns A function that retrieves the modifiers for a given `CalendarDay`.
 */function o(e,t,r,o,i){const{disabled:l,hidden:s,modifiers:d,showOutsideDays:c,broadcastCalendar:u,today:p=i.today()}=t;const{isSameDay:f,isSameMonth:v,startOfMonth:h,isBefore:g,endOfMonth:m,isAfter:b}=i;const _=r&&h(r);const y=o&&m(o);const w={[n/* .DayFlag.focused */.pL.focused]:[],[n/* .DayFlag.outside */.pL.outside]:[],[n/* .DayFlag.disabled */.pL.disabled]:[],[n/* .DayFlag.hidden */.pL.hidden]:[],[n/* .DayFlag.today */.pL.today]:[]};const x={};for(const t of e){const{date:e,displayMonth:r}=t;const n=Boolean(r&&!v(e,r));const o=Boolean(_&&g(e,_));const h=Boolean(y&&b(e,y));const m=Boolean(l&&(0,a/* .dateMatchModifiers */.k)(e,l,i));const A=Boolean(s&&(0,a/* .dateMatchModifiers */.k)(e,s,i))||o||h||// Broadcast calendar will show outside days as default
!u&&!c&&n||u&&c===false&&n;const Y=f(e,p);if(n)w.outside.push(t);if(m)w.disabled.push(t);if(A)w.hidden.push(t);if(Y)w.today.push(t);// Add custom modifiers
if(d){Object.keys(d).forEach(r=>{const n=d?.[r];const o=n?(0,a/* .dateMatchModifiers */.k)(e,n,i):false;if(!o)return;if(x[r]){x[r].push(t)}else{x[r]=[t]}})}}return e=>{// Initialize all the modifiers to false
const t={[n/* .DayFlag.focused */.pL.focused]:false,[n/* .DayFlag.disabled */.pL.disabled]:false,[n/* .DayFlag.hidden */.pL.hidden]:false,[n/* .DayFlag.outside */.pL.outside]:false,[n/* .DayFlag.today */.pL.today]:false};const r={};// Find the modifiers for the given day
for(const r in w){const n=w[r];t[r]=n.some(t=>t===e)}for(const t in x){r[t]=x[t].some(t=>t===e)}return{...t,// custom modifiers should override all the previous ones
...r}}}r.d(t,{},{x:o})},13563(e,t,r){/* import */var n=r(49955);/* import */var a=r(40180);/**
 * Returns the end date of the week in the broadcast calendar.
 *
 * The broadcast week ends on the last day of the last broadcast week for the
 * given date.
 *
 * @since 9.4.0
 * @param date The date for which to calculate the end of the broadcast week.
 * @param dateLib The date library to use for date manipulation.
 * @returns The end date of the broadcast week.
 */function o(e,t){const r=(0,a/* .startOfBroadcastWeek */.l)(e,t);const o=(0,n/* .getBroadcastWeeksInMonth */.I)(e,t);const i=t.addDays(r,o*7-1);return i}r.d(t,{},{O:o})},49955(e,t,r){const n=5;const a=4;/**
 * Returns the number of weeks to display in the broadcast calendar for a given
 * month.
 *
 * The broadcast calendar may have either 4 or 5 weeks in a month, depending on
 * the start and end dates of the broadcast weeks.
 *
 * @since 9.4.0
 * @param month The month for which to calculate the number of weeks.
 * @param dateLib The date library to use for date manipulation.
 * @returns The number of weeks in the broadcast calendar (4 or 5).
 */function o(e,t){// Get the first day of the month
const r=t.startOfMonth(e);// Get the day of the week for the first day of the month (1-7, where 1 is Monday)
const o=r.getDay()>0?r.getDay():7;const i=t.addDays(e,-o+1);const l=t.addDays(i,n*7-1);const s=t.getMonth(e)===t.getMonth(l)?n:a;return s}r.d(t,{},{I:o})},59569(e,t,r){/* import */var n=r(52092);/**
 * Returns the class names for a day based on its modifiers.
 *
 * This function combines the base class name for the day with any class names
 * associated with active modifiers.
 *
 * @param modifiers The modifiers applied to the day.
 * @param classNames The base class names for the calendar elements.
 * @param modifiersClassNames The class names associated with specific
 *   modifiers.
 * @returns An array of class names for the day.
 */function a(e,t,r={}){const o=Object.entries(e).filter(([,e])=>e===true).reduce((e,[a])=>{if(r[a]){e.push(r[a])}else if(t[n/* .DayFlag */.pL[a]]){e.push(t[n/* .DayFlag */.pL[a]])}else if(t[n/* .SelectionState */.wc[a]]){e.push(t[n/* .SelectionState */.wc[a]])}return e},[t[n.UI.Day]]);return o}r.d(t,{},{k:a})},13186(e,t,r){/* import */var n=r(87347);/**
 * Merges custom components from the props with the default components.
 *
 * This function ensures that any custom components provided in the props
 * override the default components.
 *
 * @param customComponents The custom components provided in the DayPicker
 *   props.
 * @returns An object containing the merged components.
 */function a(e){return{...n,...e}}r.d(t,{},{P:a})},62299(e,t,r){/**
 * Extracts `data-` attributes from the DayPicker props.
 *
 * This function collects all `data-` attributes from the props and adds
 * additional attributes based on the DayPicker configuration.
 *
 * @param props The DayPicker props.
 * @returns An object containing the `data-` attributes.
 */function n(e){const t={"data-mode":e.mode??undefined,"data-required":"required"in e?e.required:undefined,"data-multiple-months":e.numberOfMonths&&e.numberOfMonths>1||undefined,"data-week-numbers":e.showWeekNumber||undefined,"data-broadcast-calendar":e.broadcastCalendar||undefined,"data-nav-layout":e.navLayout||undefined};Object.entries(e).forEach(([e,r])=>{if(e.startsWith("data-")){t[e]=r}});return t}r.d(t,{},{C:n})},57873(e,t,r){/**
 * Returns all the dates to display in the calendar.
 *
 * This function calculates the range of dates to display based on the provided
 * display months, constraints, and calendar configuration.
 *
 * @param displayMonths The months to display in the calendar.
 * @param maxDate The maximum date to include in the range.
 * @param props The DayPicker props, including calendar configuration options.
 * @param dateLib The date library to use for date manipulation.
 * @returns An array of dates to display in the calendar.
 */function n(e,t,r,n){const a=e[0];const o=e[e.length-1];const{ISOWeek:i,fixedWeeks:l,broadcastCalendar:s}=r??{};const{addDays:d,differenceInCalendarDays:c,differenceInCalendarMonths:u,endOfBroadcastWeek:p,endOfISOWeek:f,endOfMonth:v,endOfWeek:h,isAfter:g,startOfBroadcastWeek:m,startOfISOWeek:b,startOfWeek:_}=n;const y=s?m(a,n):i?b(a):_(a);const w=s?p(o):i?f(v(o)):h(v(o));// If maxDate is set, clamp the grid to the end of that week.
const x=t&&(s?p(t):i?f(t):h(t));// Pick the earliest week end between the displayed months and the constraint.
const A=x&&g(w,x)?x:w;const Y=c(A,y);const k=u(o,a)+1;const I=[];for(let e=0;e<=Y;e++){const t=d(y,e);I.push(t)}// If fixed weeks is enabled, add the extra dates to the array
const D=s?35:42;const C=D*k;if(l&&I.length<C){const e=C-I.length;for(let t=0;t<e;t++){const e=d(I[I.length-1],1);I.push(e)}}return I}r.d(t,{},{Y:n})},86509(e,t,r){/**
 * Returns all the days belonging to the calendar by merging the days in the
 * weeks for each month.
 *
 * @param calendarMonths The array of calendar months.
 * @returns An array of `CalendarDay` objects representing all the days in the
 *   calendar.
 */function n(e){const t=[];return e.reduce((e,r)=>{const n=r.weeks.reduce((e,t)=>{return e.concat(t.days.slice())},t.slice());return e.concat(n.slice())},t.slice())}r.d(t,{},{_:n})},59901(e,t,r){/* import */var n=r(52092);/**
 * Returns the default class names for the UI elements.
 *
 * This function generates a mapping of default class names for various UI
 * elements, day flags, selection states, and animations.
 *
 * @returns An object containing the default class names.
 * @group Utilities
 */function a(){const e={};for(const t in n.UI){e[n.UI[t]]=`rdp-${n.UI[t]}`}for(const t in n/* .DayFlag */.pL){e[n/* .DayFlag */.pL[t]]=`rdp-${n/* .DayFlag */.pL[t]}`}for(const t in n/* .SelectionState */.wc){e[n/* .SelectionState */.wc[t]]=`rdp-${n/* .SelectionState */.wc[t]}`}for(const t in n/* .Animation */.X5){e[n/* .Animation */.X5[t]]=`rdp-${n/* .Animation */.X5[t]}`}return e}r.d(t,{},{a:a})},29797(e,t,r){/**
 * Returns the months to display in the calendar.
 *
 * @param firstDisplayedMonth The first month currently displayed in the
 *   calendar.
 * @param calendarEndMonth The latest month the user can navigate to.
 * @param props The DayPicker props, including `numberOfMonths`.
 * @param dateLib The date library to use for date manipulation.
 * @returns An array of dates representing the months to display.
 */function n(e,t,r,n){const{numberOfMonths:a=1}=r;const o=[];for(let r=0;r<a;r++){const a=n.addMonths(e,r);if(t&&a>t){break}o.push(a)}return o}r.d(t,{},{o:n})},7104(e,t,r){/**
 * Calculates the next date that should be focused in the calendar.
 *
 * This function determines the next focusable date based on the movement
 * direction, constraints, and calendar configuration.
 *
 * @param moveBy The unit of movement (e.g., "day", "week").
 * @param moveDir The direction of movement ("before" or "after").
 * @param refDate The reference date from which to calculate the next focusable
 *   date.
 * @param navStart The earliest date the user can navigate to.
 * @param navEnd The latest date the user can navigate to.
 * @param props The DayPicker props, including calendar configuration options.
 * @param dateLib The date library to use for date manipulation.
 * @returns The next focusable date.
 */function n(e,t,r,n,a,o,i){const{ISOWeek:l,broadcastCalendar:s}=o;const{addDays:d,addMonths:c,addWeeks:u,addYears:p,endOfBroadcastWeek:f,endOfISOWeek:v,endOfWeek:h,max:g,min:m,startOfBroadcastWeek:b,startOfISOWeek:_,startOfWeek:y}=i;const w={day:d,week:u,month:c,year:p,startOfWeek:e=>s?b(e,i):l?_(e):y(e),endOfWeek:e=>s?f(e):l?v(e):h(e)};let x=w[e](r,t==="after"?1:-1);if(t==="before"&&n){x=g([n,x])}else if(t==="after"&&a){x=m([a,x])}return x}r.d(t,{},{l:n})},33741(e,t,r){/* import */var n=r(57450);/**
 * Merges custom formatters from the props with the default formatters.
 *
 * @param customFormatters The custom formatters provided in the DayPicker
 *   props.
 * @returns The merged formatters object.
 */function a(e){if(e?.formatMonthCaption&&!e.formatCaption){e.formatCaption=e.formatMonthCaption}if(e?.formatYearCaption&&!e.formatYearDropdown){e.formatYearDropdown=e.formatYearCaption}return{...n,...e}}r.d(t,{},{G:a})},59924(e,t,r){/**
 * Determines the initial month to display in the calendar based on the provided
 * props.
 *
 * This function calculates the starting month, considering constraints such as
 * `startMonth`, `endMonth`, and the number of months to display.
 *
 * @param props The DayPicker props, including navigation and date constraints.
 * @param dateLib The date library to use for date manipulation.
 * @returns The initial month to display.
 */function n(e,t,r,n){const{month:a,defaultMonth:o,today:i=n.today(),numberOfMonths:l=1}=e;let s=a||o||i;const{differenceInCalendarMonths:d,addMonths:c,startOfMonth:u}=n;if(r&&d(r,s)<l-1){const e=-1*(l-1);s=c(r,e)}if(t&&d(s,t)<0){s=t}return u(s)}r.d(t,{},{Z:n})},86029(e,t,r){/* import */var n=r(36242);/* import */var a=r(31564);/* import */var o=r(72641);/* import */var i=r(19069);/* import */var l=r(43769);/* import */var s=r(99685);/* import */var d=r(37892);/* import */var c=r(35532);/* import */var u=r(34096);/* import */var p=r(11347);/* import */var f=r(94888);/* import */var v=r(33196);const h=(e,t,r)=>{if(t)return t;if(r){return typeof r==="function"?r:(...e)=>r}return e};/**
 * Merges custom labels from the props with the default labels.
 *
 * When available, uses the locale-provided translation for `labelNext`.
 *
 * @param customLabels The custom labels provided in the DayPicker props.
 * @param options Options from the date library, used to resolve locale
 *   translations.
 * @returns The merged labels object with locale-aware defaults.
 */function g(e,t){const r=t.locale?.labels??{};return{...n,...e??{},labelDayButton:h(a/* .labelDayButton */.n,e?.labelDayButton,r.labelDayButton),labelMonthDropdown:h(o/* .labelMonthDropdown */.a,e?.labelMonthDropdown,r.labelMonthDropdown),labelNext:h(i/* .labelNext */.s,e?.labelNext,r.labelNext),labelPrevious:h(l/* .labelPrevious */.o,e?.labelPrevious,r.labelPrevious),labelWeekNumber:h(s/* .labelWeekNumber */.k,e?.labelWeekNumber,r.labelWeekNumber),labelYearDropdown:h(d/* .labelYearDropdown */.n,e?.labelYearDropdown,r.labelYearDropdown),labelGrid:h(c/* .labelGrid */.b,e?.labelGrid,r.labelGrid),labelGridcell:h(u/* .labelGridcell */.P,e?.labelGridcell,r.labelGridcell),labelNav:h(p/* .labelNav */.y,e?.labelNav,r.labelNav),labelWeekNumberHeader:h(f/* .labelWeekNumberHeader */.N,e?.labelWeekNumberHeader,r.labelWeekNumberHeader),labelWeekday:h(v/* .labelWeekday */.n,e?.labelWeekday,r.labelWeekday)}}r.d(t,{},{I:g})},48862(e,t,r){/**
 * Returns the months to show in the dropdown.
 *
 * This function generates a list of months for the current year, formatted
 * using the provided formatter, and determines whether each month should be
 * disabled based on the navigation range.
 *
 * @param displayMonth The currently displayed month.
 * @param navStart The start date for navigation.
 * @param navEnd The end date for navigation.
 * @param formatters The formatters to use for formatting the month labels.
 * @param dateLib The date library to use for date manipulation.
 * @returns An array of dropdown options representing the months, or `undefined`
 *   if no months are available.
 */function n(e,t,r,n,a){const{startOfMonth:o,startOfYear:i,endOfYear:l,eachMonthOfInterval:s,getMonth:d}=a;const c=s({start:i(e),end:l(e)});const u=c.map(e=>{const i=n.formatMonthDropdown(e,a);const l=d(e);const s=t&&e<o(t)||r&&e>o(r)||false;return{value:l,label:i,disabled:s}});return u}r.d(t,{},{L:n})},53453(e,t,r){/* import */var n=r(23151);/* import */var a=r(59777);/* import */var o=r(22435);/**
 * Returns the months to display in the calendar.
 *
 * This function generates `CalendarMonth` objects for each month to be
 * displayed, including their weeks and days, based on the provided display
 * months and dates.
 *
 * @param displayMonths The months (as dates) to display in the calendar.
 * @param dates The dates to display in the calendar.
 * @param props Options from the DayPicker props context.
 * @param dateLib The date library to use for date manipulation.
 * @returns An array of `CalendarMonth` objects representing the months to
 *   display.
 */function i(e,t,r,i){const{addDays:l,endOfBroadcastWeek:s,endOfISOWeek:d,endOfMonth:c,endOfWeek:u,getISOWeek:p,getWeek:f,startOfBroadcastWeek:v,startOfISOWeek:h,startOfWeek:g}=i;const m=e.reduce((e,m)=>{const b=r.broadcastCalendar?v(m,i):r.ISOWeek?h(m):g(m);const _=r.broadcastCalendar?s(m):r.ISOWeek?d(c(m)):u(c(m));/** The dates to display in the month. */const y=t.filter(e=>{return e>=b&&e<=_});const w=r.broadcastCalendar?35:42;if(r.fixedWeeks&&y.length<w){const e=t.filter(e=>{const t=w-y.length;return e>_&&e<=l(_,t)});y.push(...e)}const x=y.reduce((e,t)=>{const o=r.ISOWeek?p(t):f(t);const l=e.find(e=>e.weekNumber===o);const s=new n/* .CalendarDay */.P(t,m,i);if(!l){e.push(new a/* .CalendarWeek */.j(o,[s]))}else{l.days.push(s)}return e},[]);const A=new o/* .CalendarMonth */.j(m,x);e.push(A);return e},[]);if(!r.reverseMonths){return m}else{return m.reverse()}}r.d(t,{},{S:i})},92771(e,t,r){/**
 * Returns the start and end months for calendar navigation.
 *
 * @param props The DayPicker props, including navigation and layout options.
 * @param dateLib The date library to use for date manipulation.
 * @returns A tuple containing the start and end months for navigation.
 */function n(e,t){let{startMonth:r,endMonth:n}=e;const{startOfYear:a,startOfDay:o,startOfMonth:i,endOfMonth:l,addYears:s,endOfYear:d,newDate:c,today:u}=t;// Handle deprecated code
const{fromYear:p,toYear:f,fromMonth:v,toMonth:h}=e;if(!r&&v){r=v}if(!r&&p){r=t.newDate(p,0,1)}if(!n&&h){n=h}if(!n&&f){n=c(f,11,31)}const g=e.captionLayout==="dropdown"||e.captionLayout==="dropdown-years";if(r){r=i(r)}else if(p){r=c(p,0,1)}else if(!r&&g){r=a(s(e.today??u(),-100))}if(n){n=l(n)}else if(f){n=c(f,11,31)}else if(!n&&g){n=d(e.today??u())}return[r?o(r):r,n?o(n):n]}r.d(t,{},{J:n})},98223(e,t,r){/* import */var n=r(23151);/* import */var a=r(45285);/* import */var o=r(7104);/**
 * Determines the next focusable day in the calendar.
 *
 * This function recursively calculates the next focusable day based on the
 * movement direction and modifiers applied to the days.
 *
 * @param moveBy The unit of movement (e.g., "day", "week").
 * @param moveDir The direction of movement ("before" or "after").
 * @param refDay The currently focused day.
 * @param calendarStartMonth The earliest month the user can navigate to.
 * @param calendarEndMonth The latest month the user can navigate to.
 * @param props The DayPicker props, including modifiers and configuration
 *   options.
 * @param dateLib The date library to use for date manipulation.
 * @param attempt The current recursion attempt (used to limit recursion depth).
 * @returns The next focusable day, or `undefined` if no focusable day is found.
 */function i(e,t,r,l,s,d,c,u=0){if(u>365){// Limit the recursion to 365 attempts
return undefined}const p=(0,o/* .getFocusableDate */.l)(e,t,r.date,l,s,d,c);const f=Boolean(d.disabled&&(0,a/* .dateMatchModifiers */.k)(p,d.disabled,c));const v=Boolean(d.hidden&&(0,a/* .dateMatchModifiers */.k)(p,d.hidden,c));const h=p;const g=new n/* .CalendarDay */.P(p,h,c);if(!f&&!v){return g}// Recursively attempt to find the next focusable date
return i(e,t,g,l,s,d,c,u+1)}r.d(t,{},{O:i})},77625(e,t,r){/**
 * Returns the next month the user can navigate to, based on the given options.
 *
 * The next month is not always the next calendar month:
 *
 * - If it is after the `calendarEndMonth`, it returns `undefined`.
 * - If paged navigation is enabled, it skips forward by the number of displayed
 *   months.
 *
 * @param firstDisplayedMonth The first month currently displayed in the
 *   calendar.
 * @param calendarEndMonth The latest month the user can navigate to.
 * @param options Navigation options, including `numberOfMonths` and
 *   `pagedNavigation`.
 * @param dateLib The date library to use for date manipulation.
 * @returns The next month, or `undefined` if navigation is not possible.
 */function n(e,t,r,n){if(r.disableNavigation){return undefined}const{pagedNavigation:a,numberOfMonths:o=1}=r;const{startOfMonth:i,addMonths:l,differenceInCalendarMonths:s}=n;const d=a?o:1;const c=i(e);if(!t){return l(c,d)}const u=s(t,e);if(u<o){return undefined}return l(c,d)}r.d(t,{},{Q:n})},27841(e,t,r){/**
 * Returns the previous month the user can navigate to, based on the given
 * options.
 *
 * The previous month is not always the previous calendar month:
 *
 * - If it is before the `calendarStartMonth`, it returns `undefined`.
 * - If paged navigation is enabled, it skips back by the number of displayed
 *   months.
 *
 * @param firstDisplayedMonth The first month currently displayed in the
 *   calendar.
 * @param calendarStartMonth The earliest month the user can navigate to.
 * @param options Navigation options, including `numberOfMonths` and
 *   `pagedNavigation`.
 * @param dateLib The date library to use for date manipulation.
 * @returns The previous month, or `undefined` if navigation is not possible.
 */function n(e,t,r,n){if(r.disableNavigation){return undefined}const{pagedNavigation:a,numberOfMonths:o}=r;const{startOfMonth:i,addMonths:l,differenceInCalendarMonths:s}=n;const d=a?o??1:1;const c=i(e);if(!t){return l(c,-d)}const u=s(c,t);if(u<=0){return undefined}return l(c,-d)}r.d(t,{},{E:n})},38362(e,t,r){/* import */var n=r(52092);/**
 * Returns the computed style for a day based on its modifiers.
 *
 * This function merges the base styles for the day with any styles associated
 * with active modifiers.
 *
 * @param dayModifiers The modifiers applied to the day.
 * @param styles The base styles for the calendar elements.
 * @param modifiersStyles The styles associated with specific modifiers.
 * @returns The computed style for the day.
 */function a(e,t={},r={}){let o={...t?.[n.UI.Day]};Object.entries(e).filter(([,e])=>e===true).forEach(([e])=>{o={...o,...r?.[e]}});return o}r.d(t,{},{J:a})},11149(e,t,r){/**
 * Generates a series of 7 days, starting from the beginning of the week, to use
 * for formatting weekday names (e.g., Monday, Tuesday, etc.).
 *
 * @param dateLib The date library to use for date manipulation.
 * @param ISOWeek Whether to use ISO week numbering (weeks start on Monday).
 * @param broadcastCalendar Whether to use the broadcast calendar (weeks start
 *   on Monday, but may include adjustments for broadcast-specific rules).
 * @returns An array of 7 dates representing the weekdays.
 */function n(e,t,r,n){const a=n??e.today();const o=r?e.startOfBroadcastWeek(a,e):t?e.startOfISOWeek(a):e.startOfWeek(a);const i=[];for(let t=0;t<7;t++){const r=e.addDays(o,t);i.push(r)}return i}r.d(t,{},{c:n})},79749(e,t,r){/**
 * Returns an array of calendar weeks from an array of calendar months.
 *
 * @param months The array of calendar months.
 * @returns An array of calendar weeks.
 */function n(e){const t=[];return e.reduce((e,t)=>{return e.concat(t.weeks.slice())},t.slice())}r.d(t,{},{C:n})},19373(e,t,r){/**
 * Returns the years to display in the dropdown.
 *
 * This function generates a list of years between the navigation start and end
 * dates, formatted using the provided formatter.
 *
 * @param navStart The start date for navigation.
 * @param navEnd The end date for navigation.
 * @param formatters The formatters to use for formatting the year labels.
 * @param dateLib The date library to use for date manipulation.
 * @param reverse If true, reverses the order of the years (descending).
 * @returns An array of dropdown options representing the years, or `undefined`
 *   if `navStart` or `navEnd` is not provided.
 */function n(e,t,r,a,o=false){if(!e)return undefined;if(!t)return undefined;const{startOfYear:i,endOfYear:l,eachYearOfInterval:s,getYear:d}=a;const c=i(e);const u=l(t);const p=s({start:c,end:u});if(o)p.reverse();return p.map(e=>{const t=r.formatYearDropdown(e,a);return{value:d(e),label:t,disabled:false}})}r.d(t,{},{g:n})},40180(e,t,r){/**
 * Returns the start date of the week in the broadcast calendar.
 *
 * The broadcast week starts on Monday. If the first day of the month is not a
 * Monday, this function calculates the previous Monday as the start of the
 * broadcast week.
 *
 * @since 9.4.0
 * @param date The date for which to calculate the start of the broadcast week.
 * @param dateLib The date library to use for date manipulation.
 * @returns The start date of the broadcast week.
 */function n(e,t){const r=t.startOfMonth(e);const n=r.getDay();if(n===1){return r}else if(n===0){return t.addDays(r,-1*6)}else{return t.addDays(r,-1*(n-1))}}r.d(t,{},{l:n})},93426(e,t,r){/* import */var n=r(41594);/**
 * A custom hook for managing both controlled and uncontrolled component states.
 *
 * This hook allows a component to support both controlled and uncontrolled
 * states by determining whether the `controlledValue` is provided. If it is
 * undefined, the hook falls back to using the internal state.
 *
 * @example
 *   // Uncontrolled usage
 *   const [value, setValue] = useControlledValue(0, undefined);
 *
 *   // Controlled usage
 *   const [value, setValue] = useControlledValue(0, props.value);
 *
 * @template T - The type of the value.
 * @param defaultValue The initial value for the uncontrolled state.
 * @param controlledValue The value for the controlled state. If undefined, the
 *   component will use the uncontrolled state.
 * @returns A tuple where the first element is the current value (either
 *   controlled or uncontrolled) and the second element is a setter function to
 *   update the value.
 */function a(e,t){const[r,a]=(0,n.useState)(e);const o=t===undefined?r:t;return[o,a]}r.d(t,{},{j:a})},36242(e,t,r){r.r(t);/* import */var n=r(31564);/* import */var a=r(35532);/* import */var o=r(34096);/* import */var i=r(72641);/* import */var l=r(11347);/* import */var s=r(19069);/* import */var d=r(43769);/* import */var c=r(33196);/* import */var u=r(99685);/* import */var p=r(94888);/* import */var f=r(37892);r.d(t,{labelCaption:()=>/* reexport safe */a.t,labelDay:()=>/* reexport safe */n.Z,labelDayButton:()=>/* reexport safe */n.n,labelGrid:()=>/* reexport safe */a.b,labelGridcell:()=>/* reexport safe */o.P,labelMonthDropdown:()=>/* reexport safe */i.a,labelNav:()=>/* reexport safe */l.y,labelNext:()=>/* reexport safe */s.s,labelPrevious:()=>/* reexport safe */d.o,labelWeekNumber:()=>/* reexport safe */u.k,labelWeekNumberHeader:()=>/* reexport safe */p.N,labelWeekday:()=>/* reexport safe */c.n,labelYearDropdown:()=>/* reexport safe */f.n})},31564(e,t,r){/* import */var n=r(67052);/**
 * Generates the ARIA label for a day button.
 *
 * Use the `modifiers` argument to provide additional context for the label,
 * such as indicating if the day is "today" or "selected."
 *
 * @defaultValue The formatted date.
 * @param date - The date to format.
 * @param modifiers - The modifiers providing context for the day.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The ARIA label for the day button.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function a(e,t,r,a){let o=(a??new n/* .DateLib */.i0(r)).format(e,"PPPP");if(t.today)o=`Today, ${o}`;if(t.selected)o=`${o}, selected`;return o}/**
 * @ignore
 * @deprecated Use `labelDayButton` instead.
 */const o=a;r.d(t,{},{Z:o,n:a})},35532(e,t,r){/* import */var n=r(67052);/**
 * Generates the ARIA label for the month grid, which is announced when entering
 * the grid.
 *
 * @defaultValue Locale-specific month/year order (e.g., "November 2022").
 * @param date - The date representing the month.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The ARIA label for the month grid.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function a(e,t,r){const a=r??new n/* .DateLib */.i0(t);return a.formatMonthYear(e)}/**
 * @ignore
 * @deprecated Use {@link labelGrid} instead.
 */const o=a;r.d(t,{},{b:a,t:o})},34096(e,t,r){/* import */var n=r(67052);/**
 * Generates the label for a day grid cell when the calendar is not interactive.
 *
 * @param date - The date to format.
 * @param modifiers - Optional modifiers providing context for the day.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The label for the day grid cell.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function a(e,t,r,a){let o=(a??new n/* .DateLib */.i0(r)).format(e,"PPPP");if(t?.today){o=`Today, ${o}`}return o}r.d(t,{},{P:a})},72641(e,t,r){/**
 * Generates the ARIA label for the months dropdown.
 *
 * @defaultValue `"Choose the Month"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the months dropdown.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(e){return"Choose the Month"}r.d(t,{},{a:n})},11347(e,t,r){/**
 * Generates the ARIA label for the navigation toolbar.
 *
 * @defaultValue `""`
 * @returns The ARIA label for the navigation toolbar.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(){return""}r.d(t,{},{y:n})},19069(e,t,r){const n="Go to the Next Month";/**
 * Generates the ARIA label for the "next month" button.
 *
 * @defaultValue `"Go to the Next Month"`
 * @param month - The date representing the next month, or `undefined` if there
 *   is no next month.
 * @returns The ARIA label for the "next month" button.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function a(e,t){return n}r.d(t,{},{s:a})},43769(e,t,r){/**
 * Generates the ARIA label for the "previous month" button.
 *
 * @defaultValue `"Go to the Previous Month"`
 * @param month - The date representing the previous month, or `undefined` if
 *   there is no previous month.
 * @returns The ARIA label for the "previous month" button.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(e){return"Go to the Previous Month"}r.d(t,{},{o:n})},99685(e,t,r){/**
 * Generates the ARIA label for the week number cell (the first cell in a row).
 *
 * @defaultValue `Week ${weekNumber}`
 * @param weekNumber - The number of the week.
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the week number cell.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(e,t){return`Week ${e}`}r.d(t,{},{k:n})},94888(e,t,r){/**
 * Generates the ARIA label for the week number header element.
 *
 * @defaultValue `"Week Number"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the week number header.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(e){return"Week Number"}r.d(t,{},{N:n})},33196(e,t,r){/* import */var n=r(67052);/**
 * Generates the ARIA label for a weekday column header.
 *
 * @defaultValue `"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"`
 * @param date - The date representing the weekday.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The ARIA label for the weekday column header.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function a(e,t,r){return(r??new n/* .DateLib */.i0(t)).format(e,"cccc")}r.d(t,{},{n:a})},37892(e,t,r){/**
 * Generates the ARIA label for the years dropdown.
 *
 * @defaultValue `"Choose the Year"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the years dropdown.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function n(e){return"Choose the Year"}r.d(t,{},{n:n})},72193(e,t,r){/* import */var n=r(90929);/* import */var a=r(90033);/** English (United States) locale extended with DayPicker-specific translations. */const o={...a/* .enUS */.c,labels:{labelDayButton:(e,t,r,o)=>{let i;if(o&&typeof o.format==="function"){i=o.format.bind(o)}else{i=(e,t)=>(0,n/* .format */.GP)(e,t,{locale:a/* .enUS */.c,...r})}let l=i(e,"PPPP");if(t.today)l=`Today, ${l}`;if(t.selected)l=`${l}, selected`;return l},labelMonthDropdown:"Choose the Month",labelNext:"Go to the Next Month",labelPrevious:"Go to the Previous Month",labelWeekNumber:e=>`Week ${e}`,labelYearDropdown:"Choose the Year",labelGrid:(e,t,r)=>{let o;if(r&&typeof r.format==="function"){o=r.format.bind(r)}else{o=(e,r)=>(0,n/* .format */.GP)(e,r,{locale:a/* .enUS */.c,...t})}return o(e,"LLLL yyyy")},labelGridcell:(e,t,r,o)=>{let i;if(o&&typeof o.format==="function"){i=o.format.bind(o)}else{i=(e,t)=>(0,n/* .format */.GP)(e,t,{locale:a/* .enUS */.c,...r})}let l=i(e,"PPPP");if(t?.today){l=`Today, ${l}`}return l},labelNav:"Navigation bar",labelWeekNumberHeader:"Week Number",labelWeekday:(e,t,r)=>{let o;if(r&&typeof r.format==="function"){o=r.format.bind(r)}else{o=(e,r)=>(0,n/* .format */.GP)(e,r,{locale:a/* .enUS */.c,...t})}return o(e,"cccc")}}};r.d(t,{},{c:o})},55861(e,t,r){/* import */var n=r(60692);/* import */var a=r(37400);/* import */var o=r(82411);/* import */var i=r(29371);/* import */var l=r(28891);/**
 * Creates `dateLib` overrides that keep all calendar math at noon in the target
 * time zone. This avoids second-level offset changes (e.g., historical zones
 * with +03:41:12) from pushing dates backward across midnight.
 */function s(e,t={}){const{weekStartsOn:r,locale:d}=t;const c=r??d?.options?.weekStartsOn??0;// Keep all internal math anchored at noon in the target zone to avoid
// historical second-level offsets from crossing midnight.
const u=t=>{const r=typeof t==="number"||typeof t==="string"?new Date(t):t;return new n/* .TZDate */.BB(r.getFullYear(),r.getMonth(),r.getDate(),12,0,0,e)};// Convert a value into a host `Date` that represents the same calendar day
// as the target-zone noon. This is useful for helpers (e.g., date-fns week
// utilities) that expect local `Date` instances rather than `TZDate`s.
const p=e=>{const t=u(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate(),0,0,0,0)};return{today:()=>{return u(n/* .TZDate.tz */.BB.tz(e))},newDate:(t,r,a)=>{return new n/* .TZDate */.BB(t,r,a,12,0,0,e)},startOfDay:e=>{return u(e)},startOfWeek:(e,t)=>{const r=u(e);const n=t?.weekStartsOn??c;const a=(r.getDay()-n+7)%7;r.setDate(r.getDate()-a);return r},startOfISOWeek:e=>{const t=u(e);const r=(t.getDay()-1+7)%7;t.setDate(t.getDate()-r);return t},startOfMonth:e=>{const t=u(e);t.setDate(1);return t},startOfYear:e=>{const t=u(e);t.setMonth(0,1);return t},endOfWeek:(e,t)=>{const r=u(e);const n=t?.weekStartsOn??c;const a=(n+6)%7;const o=(a-r.getDay()+7)%7;r.setDate(r.getDate()+o);return r},endOfISOWeek:e=>{const t=u(e);const r=(7-t.getDay())%7;t.setDate(t.getDate()+r);return t},endOfMonth:e=>{const t=u(e);t.setMonth(t.getMonth()+1,0);return t},endOfYear:e=>{const t=u(e);t.setMonth(11,31);return t},eachMonthOfInterval:t=>{const r=u(t.start);const a=u(t.end);const o=[];const i=new n/* .TZDate */.BB(r.getFullYear(),r.getMonth(),1,12,0,0,e);const l=a.getFullYear()*12+a.getMonth();while(i.getFullYear()*12+i.getMonth()<=l){o.push(new n/* .TZDate */.BB(i,e));i.setMonth(i.getMonth()+1,1)}return o},// Normalize to noon once before arithmetic (avoid DST/midnight edge cases),
// mutate the same TZDate, and return it.
addDays:(e,t)=>{const r=u(e);r.setDate(r.getDate()+t);return r},addWeeks:(e,t)=>{const r=u(e);r.setDate(r.getDate()+t*7);return r},addMonths:(e,t)=>{const r=u(e);r.setMonth(r.getMonth()+t);return r},addYears:(e,t)=>{const r=u(e);r.setFullYear(r.getFullYear()+t);return r},eachYearOfInterval:t=>{const r=u(t.start);const a=u(t.end);const o=[];const i=new n/* .TZDate */.BB(r.getFullYear(),0,1,12,0,0,e);while(i.getFullYear()<=a.getFullYear()){o.push(new n/* .TZDate */.BB(i,e));i.setFullYear(i.getFullYear()+1,0,1)}return o},getWeek:(e,t)=>{const r=p(e);return(0,a/* .getWeek */.N)(r,{weekStartsOn:t?.weekStartsOn??c,firstWeekContainsDate:t?.firstWeekContainsDate??d?.options?.firstWeekContainsDate??1})},getISOWeek:e=>{const t=p(e);return(0,o/* .getISOWeek */.s)(t)},differenceInCalendarDays:(e,t)=>{const r=p(e);const n=p(t);return(0,i/* .differenceInCalendarDays */.m)(r,n)},differenceInCalendarMonths:(e,t)=>{const r=p(e);const n=p(t);return(0,l/* .differenceInCalendarMonths */.U)(r,n)}}}r.d(t,{},{I:s})},62405(e,t,r){/* import */var n=r(93426);/**
 * Hook to manage multiple-date selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected dates, a function to select dates,
 *   and a function to check if a date is selected.
 */function a(e,t){const{selected:r,required:a,onSelect:o}=e;const[i,l]=(0,n/* .useControlledValue */.j)(r,o?r:undefined);const s=!o?i:r;const{isSameDay:d}=t;const c=e=>{return s?.some(t=>d(t,e))??false};const{min:u,max:p}=e;const f=(e,t,r)=>{let n=[...s??[]];if(c(e)){if(s?.length===u){// Min value reached, do nothing
return}if(a&&s?.length===1){// Required value already selected do nothing
return}n=s?.filter(t=>!d(t,e))}else{if(s?.length===p){// Max value reached, reset the selection to date
n=[e]}else{// Add the date to the selection
n=[...n,e]}}if(!o){l(n)}o?.(n,e,t,r);return n};return{selected:s,select:f,isSelected:c}}r.d(t,{},{N:a})},98925(e,t,r){/* import */var n=r(93426);/* import */var a=r(83579);/* import */var o=r(30946);/* import */var i=r(61046);/**
 * Hook to manage range selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected range, a function to select a
 *   range, and a function to check if a date is within the range.
 */function l(e,t){const{disabled:r,excludeDisabled:l,resetOnSelect:s,selected:d,required:c,onSelect:u}=e;const[p,f]=(0,n/* .useControlledValue */.j)(d,u?d:undefined);const v=!u?p:d;const h=e=>v&&(0,i/* .rangeIncludesDate */.R)(v,e,false,t);const g=(n,i,d)=>{const{min:p,max:h}=e;let g;if(n){const e=v?.from;const r=v?.to;const o=!!e&&!!r;const i=!!e&&!!r&&t.isSameDay(e,r)&&t.isSameDay(n,e);if(s&&(o||!v?.from)){if(!c&&i){g=undefined}else{g={from:n,to:undefined}}}else{g=(0,a/* .addToRange */.M)(n,v,p,h,c,t)}}if(l&&r&&g?.from&&g.to){if((0,o/* .rangeContainsModifiers */.P)({from:g.from,to:g.to},r,t)){// if a disabled days is found, the range is reset
g.from=n;g.to=undefined}}if(!u){f(g)}u?.(g,n,i,d);return g};return{selected:v,select:g,isSelected:h}}r.d(t,{},{f:l})},58698(e,t,r){/* import */var n=r(93426);/**
 * Hook to manage single-date selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected date, a function to select a date,
 *   and a function to check if a date is selected.
 */function a(e,t){const{selected:r,required:a,onSelect:o}=e;const[i,l]=(0,n/* .useControlledValue */.j)(r,o?r:undefined);const s=!o?i:r;const{isSameDay:d}=t;const c=e=>{return s?d(s,e):false};const u=(e,t,r)=>{let n=e;if(!a&&s&&s&&d(e,s)){// If the date is the same, clear the selection.
n=undefined}if(!o){l(n)}if(a){o?.(n,e,t,r)}else{o?.(n,e,t,r)}return n};return{selected:s,select:u,isSelected:c}}r.d(t,{},{G:a})},84305(e,t,r){/* import */var n=r(41594);/* import */var a=r(52092);const o=e=>{if(e instanceof HTMLElement)return e;return null};const i=e=>[...e.querySelectorAll("[data-animated-month]")??[]];const l=e=>o(e.querySelector("[data-animated-month]"));const s=e=>o(e.querySelector("[data-animated-caption]"));const d=e=>o(e.querySelector("[data-animated-weeks]"));const c=e=>o(e.querySelector("[data-animated-nav]"));const u=e=>o(e.querySelector("[data-animated-weekdays]"));/**
 * Handles animations for transitioning between months in the DayPicker
 * component.
 *
 * @private
 * @param rootElRef - A reference to the root element of the DayPicker
 *   component.
 * @param enabled - Whether animations are enabled.
 * @param options - Configuration options for the animation, including class
 *   names, months, focused day, and the date utility library.
 */function p(e,t,{classNames:r,months:o,focused:f,dateLib:v}){const h=(0,n.useRef)(null);const g=(0,n.useRef)(o);const m=(0,n.useRef)(false);(0,n.useLayoutEffect)(()=>{// get previous months before updating the previous months ref
const n=g.current;// update previous months ref for next effect trigger
g.current=o;if(!t||!e.current||// safety check because the ref can be set to anything by consumers
!(e.current instanceof HTMLElement)||// validation required for the animation to work as expected
o.length===0||n.length===0||o.length!==n.length){return}const p=v.isSameMonth(o[0].date,n[0].date);const b=v.isAfter(o[0].date,n[0].date);const _=b?r[a/* .Animation.caption_after_enter */.X5.caption_after_enter]:r[a/* .Animation.caption_before_enter */.X5.caption_before_enter];const y=b?r[a/* .Animation.weeks_after_enter */.X5.weeks_after_enter]:r[a/* .Animation.weeks_before_enter */.X5.weeks_before_enter];// get previous root element snapshot before updating the snapshot ref
const w=h.current;// update snapshot for next effect trigger
const x=e.current.cloneNode(true);if(x instanceof HTMLElement){// if this effect is triggered while animating, we need to clean up the new root snapshot
// to put it in the same state as when not animating, to correctly animate the next month change
const e=i(x);e.forEach(e=>{if(!(e instanceof HTMLElement))return;// remove the old month snapshots from the new root snapshot
const t=l(e);if(t&&e.contains(t)){e.removeChild(t)}// remove animation classes from the new month snapshots
const r=s(e);if(r){r.classList.remove(_)}const n=d(e);if(n){n.classList.remove(y)}});h.current=x}else{h.current=null}if(m.current||p||// skip animation if a day is focused because it can cause issues to the animation and is better for a11y
f){return}const A=w instanceof HTMLElement?i(w):[];const Y=i(e.current);if(Y?.every(e=>e instanceof HTMLElement)&&A&&A.every(e=>e instanceof HTMLElement)){m.current=true;const t=[];// set isolation to isolate to isolate the stacking context during animation
e.current.style.isolation="isolate";// set z-index to 1 to ensure the nav is clickable over the other elements being animated
const n=c(e.current);if(n){n.style.zIndex="1"}Y.forEach((o,i)=>{const l=A[i];if(!l){return}// animate new displayed month
o.style.position="relative";o.style.overflow="hidden";const c=s(o);if(c){c.classList.add(_)}const p=d(o);if(p){p.classList.add(y)}// animate new displayed month end
const f=()=>{m.current=false;if(e.current){e.current.style.isolation=""}if(n){n.style.zIndex=""}if(c){c.classList.remove(_)}if(p){p.classList.remove(y)}o.style.position="";o.style.overflow="";if(o.contains(l)){o.removeChild(l)}};t.push(f);// animate old displayed month
l.style.pointerEvents="none";l.style.position="absolute";l.style.overflow="hidden";l.setAttribute("aria-hidden","true");// hide the weekdays container of the old month and only the new one
const v=u(l);if(v){v.style.opacity="0"}const h=s(l);if(h){h.classList.add(b?r[a/* .Animation.caption_before_exit */.X5.caption_before_exit]:r[a/* .Animation.caption_after_exit */.X5.caption_after_exit]);h.addEventListener("animationend",f)}const g=d(l);if(g){g.classList.add(b?r[a/* .Animation.weeks_before_exit */.X5.weeks_before_exit]:r[a/* .Animation.weeks_after_exit */.X5.weeks_after_exit])}o.insertBefore(l,o.firstChild)})}})}r.d(t,{},{s:p})},41241(e,t,r){/* import */var n=r(41594);/* import */var a=r(57873);/* import */var o=r(86509);/* import */var i=r(29797);/* import */var l=r(59924);/* import */var s=r(53453);/* import */var d=r(92771);/* import */var c=r(77625);/* import */var u=r(27841);/* import */var p=r(79749);/* import */var f=r(93426);/**
 * Provides the calendar object to work with the calendar in custom components.
 *
 * @private
 * @param props - The DayPicker props related to calendar configuration.
 * @param dateLib - The date utility library instance.
 * @returns The calendar object containing displayed days, weeks, months, and
 *   navigation methods.
 */function v(e,t){const[r,v]=(0,d/* .getNavMonths */.J)(e,t);const{startOfMonth:h,endOfMonth:g}=t;const m=(0,l/* .getInitialMonth */.Z)(e,r,v,t);const[b,_]=(0,f/* .useControlledValue */.j)(m,// initialMonth is always computed from props.month if provided
e.month?m:undefined);// biome-ignore lint/correctness/useExhaustiveDependencies: change the initial month when the time zone changes.
(0,n.useEffect)(()=>{const n=(0,l/* .getInitialMonth */.Z)(e,r,v,t);_(n)},[e.timeZone]);/** The months displayed in the calendar. */// biome-ignore lint/correctness/useExhaustiveDependencies: We want to recompute only when specific props change.
const{months:y,weeks:w,days:x,previousMonth:A,nextMonth:Y}=(0,n.useMemo)(()=>{const n=(0,i/* .getDisplayMonths */.o)(b,v,{numberOfMonths:e.numberOfMonths},t);const l=(0,a/* .getDates */.Y)(n,e.endMonth?g(e.endMonth):undefined,{ISOWeek:e.ISOWeek,fixedWeeks:e.fixedWeeks,broadcastCalendar:e.broadcastCalendar},t);const d=(0,s/* .getMonths */.S)(n,l,{broadcastCalendar:e.broadcastCalendar,fixedWeeks:e.fixedWeeks,ISOWeek:e.ISOWeek,reverseMonths:e.reverseMonths},t);const f=(0,p/* .getWeeks */.C)(d);const h=(0,o/* .getDays */._)(d);const m=(0,u/* .getPreviousMonth */.E)(b,r,e,t);const _=(0,c/* .getNextMonth */.Q)(b,v,e,t);return{months:d,weeks:f,days:h,previousMonth:m,nextMonth:_}},[t,b.getTime(),v?.getTime(),r?.getTime(),e.disableNavigation,e.broadcastCalendar,e.endMonth?.getTime(),e.fixedWeeks,e.ISOWeek,e.numberOfMonths,e.pagedNavigation,e.reverseMonths]);const{disableNavigation:k,onMonthChange:I}=e;const D=e=>w.some(t=>t.days.some(t=>t.isEqualTo(e)));const C=e=>{if(k){return}let t=h(e);// if month is before start, use the first month instead
if(r&&t<h(r)){t=h(r)}// if month is after endMonth, use the last month instead
if(v&&t>h(v)){t=h(v)}_(t);I?.(t)};const S=e=>{// is this check necessary?
if(D(e)){return}C(e.date)};const M={months:y,weeks:w,days:x,navStart:r,navEnd:v,previousMonth:A,nextMonth:Y,goToMonth:C,goToDay:S};return M}r.d(t,{},{_:v})},79383(e,t,r){/* import */var n=r(41594);/** @ignore */const a=(0,n.createContext)(undefined);/**
 * Provides access to the DayPicker context, which includes properties and
 * methods to interact with the DayPicker component. This hook must be used
 * within a custom component.
 *
 * @template T - Use this type to refine the returned context type with a
 *   specific selection mode.
 * @returns The context to work with DayPicker.
 * @throws {Error} If the hook is used outside of a DayPicker provider.
 * @group Hooks
 * @see https://daypicker.dev/guides/custom-components
 */function o(){const e=(0,n.useContext)(a);if(e===undefined){throw new Error("useDayPicker() must be used within a custom component.")}return e}r.d(t,{},{S:a,w:o})},46927(e,t,r){/* import */var n=r(41594);/* import */var a=r(81693);/* import */var o=r(98223);/**
 * Manages focus behavior for the DayPicker component, including setting,
 * moving, and blurring focus on calendar days.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param calendar - The calendar object containing the displayed days and
 *   months.
 * @param getModifiers - A function to retrieve modifiers for a given day.
 * @param isSelected - A function to check if a date is selected.
 * @param dateLib - The date utility library instance.
 * @returns An object containing focus-related methods and the currently focused
 *   day.
 */function i(e,t,r,i,l){const{autoFocus:s}=e;const[d,c]=(0,n.useState)();const u=(0,a/* .calculateFocusTarget */.A)(t.days,r,i||(()=>false),d);const[p,f]=(0,n.useState)(s?u:undefined);const v=()=>{c(p);f(undefined)};const h=(r,n)=>{if(!p)return;const a=(0,o/* .getNextFocus */.O)(r,n,p,t.navStart,t.navEnd,e,l);if(!a)return;if(e.disableNavigation){const e=t.days.some(e=>e.isEqualTo(a));if(!e){return}}t.goToDay(a);f(a)};const g=e=>{return Boolean(u?.isEqualTo(e))};const m={isFocusTarget:g,setFocused:f,focused:p,blur:v,moveFocus:h};return m}r.d(t,{},{i:i})},36777(e,t,r){/* import */var n=r(62405);/* import */var a=r(98925);/* import */var o=r(58698);/**
 * Determines the appropriate selection hook to use based on the selection mode
 * and returns the corresponding selection object.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns The selection object for the specified mode, or `undefined` if no
 *   mode is set.
 */function i(e,t){const r=(0,o/* .useSingle */.G)(e,t);const i=(0,n/* .useMulti */.N)(e,t);const l=(0,a/* .useRange */.f)(e,t);switch(e.mode){case"single":return r;case"multiple":return i;case"range":return l;default:return undefined}}r.d(t,{},{C:i})},83579(e,t,r){/* import */var n=r(67052);/**
 * Adds a date to an existing range, considering constraints like minimum and
 * maximum range size.
 *
 * @param date - The date to add to the range.
 * @param initialRange - The initial range to which the date will be added.
 * @param min - The minimum number of days in the range.
 * @param max - The maximum number of days in the range.
 * @param required - Whether the range must always include at least one date.
 * @param dateLib - The date utility library instance.
 * @returns The updated date range, or `undefined` if the range is cleared.
 * @group Utilities
 */function a(e,t,r=0,o=0,i=false,l=n/* .defaultDateLib */.VA){const{from:s,to:d}=t||{};const{isSameDay:c,isAfter:u,isBefore:p}=l;let f;if(!s&&!d){// the range is empty, add the date
f={from:e,to:r>0?undefined:e}}else if(s&&!d){// adding date to an incomplete range
if(c(s,e)){// adding a date equal to the start of the range
if(r===0){f={from:s,to:e}}else if(i){f={from:s,to:undefined}}else{f=undefined}}else if(p(e,s)){// adding a date before the start of the range
f={from:e,to:s}}else{// adding a date after the start of the range
f={from:s,to:e}}}else if(s&&d){// adding date to a complete range
if(c(s,e)&&c(d,e)){// adding a date that is equal to both start and end of the range
if(i){f={from:s,to:d}}else{f=undefined}}else if(c(s,e)){// adding a date equal to the the start of the range
f={from:s,to:r>0?undefined:e}}else if(c(d,e)){// adding a dare equal to the end of the range
f={from:e,to:r>0?undefined:e}}else if(p(e,s)){// adding a date before the start of the range
f={from:e,to:d}}else if(u(e,s)){// adding a date after the start of the range
f={from:s,to:e}}else if(u(e,d)){// adding a date after the end of the range
f={from:s,to:e}}else{throw new Error("Invalid range")}}// check for min / max
if(f?.from&&f?.to){const t=l.differenceInCalendarDays(f.to,f.from);if(o>0&&t>o){f={from:e,to:undefined}}else if(r>1&&t<r){f={from:e,to:undefined}}}return f}r.d(t,{},{M:a})},6440(e,t,r){/* import */var n=r(60692);/* import */var a=r(27298);/* import */var o=r(47686);function i(e,t,r){if(!r)return(0,a/* .toTimeZone */.v)(e,t);const o=(0,a/* .toTimeZone */.v)(e,t);const i=new n/* .TZDate */.BB(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0,t);return new Date(i.getTime())}function l(e,t,r){if(typeof e==="boolean"||typeof e==="function"){return e}if(e instanceof Date){return i(e,t,r)}if(Array.isArray(e)){return e.map(e=>e instanceof Date?i(e,t,r):e)}if((0,o/* .isDateRange */.oM)(e)){return{...e,from:e.from?(0,a/* .toTimeZone */.v)(e.from,t):e.from,to:e.to?(0,a/* .toTimeZone */.v)(e.to,t):e.to}}if((0,o/* .isDateInterval */.m4)(e)){return{before:i(e.before,t,r),after:i(e.after,t,r)}}if((0,o/* .isDateAfterType */.RE)(e)){return{after:i(e.after,t,r)}}if((0,o/* .isDateBeforeType */.Ue)(e)){return{before:i(e.before,t,r)}}return e}/**
 * Convert any {@link Matcher} or array of matchers to the specified time zone.
 *
 * @param matchers - The matcher or matchers to convert.
 * @param timeZone - The target IANA time zone.
 * @returns The converted matcher(s).
 * @group Utilities
 */function s(e,t,r){if(!e){return e}if(Array.isArray(e)){return e.map(e=>l(e,t,r))}return l(e,t,r)}r.d(t,{},{t:s})},45285(e,t,r){/* import */var n=r(67052);/* import */var a=r(61046);/* import */var o=r(47686);/**
 * Checks if a given date matches at least one of the specified {@link Matcher}.
 *
 * @param date - The date to check.
 * @param matchers - The matchers to check against.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the date matches any of the matchers, otherwise `false`.
 * @group Utilities
 */function i(e,t,r=n/* .defaultDateLib */.VA){const l=!Array.isArray(t)?[t]:t;const{isSameDay:s,differenceInCalendarDays:d,isAfter:c}=r;return l.some(t=>{if(typeof t==="boolean"){return t}if(r.isDate(t)){return s(e,t)}if((0,o/* .isDatesArray */.Hg)(t,r)){return t.some(t=>s(e,t))}if((0,o/* .isDateRange */.oM)(t)){return(0,a/* .rangeIncludesDate */.R)(t,e,false,r)}if((0,o/* .isDayOfWeekType */.OE)(t)){if(!Array.isArray(t.dayOfWeek)){return t.dayOfWeek===e.getDay()}return t.dayOfWeek.includes(e.getDay())}if((0,o/* .isDateInterval */.m4)(t)){const r=d(t.before,e);const n=d(t.after,e);const a=r>0;const o=n<0;const i=c(t.before,t.after);if(i){return o&&a}else{return a||o}}if((0,o/* .isDateAfterType */.RE)(t)){return d(e,t.after)>0}if((0,o/* .isDateBeforeType */.Ue)(t)){return d(t.before,e)>0}if(typeof t==="function"){return t(e)}return false})}/**
 * @private
 * @deprecated Use {@link dateMatchModifiers} instead.
 */const l=/* unused pure expression or super */null&&i;r.d(t,{},{k:i})},84443(e,t,r){/* import */var n=r(67052);/**
 * Checks if a date range contains one or more specified days of the week.
 *
 * @since 9.2.2
 * @param range - The date range to check.
 * @param dayOfWeek - The day(s) of the week to check for (`0-6`, where `0` is
 *   Sunday).
 * @param dateLib - The date utility library instance.
 * @returns `true` if the range contains the specified day(s) of the week,
 *   otherwise `false`.
 * @group Utilities
 */function a(e,t,r=n/* .defaultDateLib */.VA){const o=!Array.isArray(t)?[t]:t;let i=e.from;const l=r.differenceInCalendarDays(e.to,e.from);// iterate at maximum one week or the total days if the range is shorter than one week
const s=Math.min(l,6);for(let e=0;e<=s;e++){if(o.includes(i.getDay())){return true}i=r.addDays(i,1)}return false}r.d(t,{},{g:a})},30946(e,t,r){/* import */var n=r(67052);/* import */var a=r(45285);/* import */var o=r(84443);/* import */var i=r(61046);/* import */var l=r(24955);/* import */var s=r(47686);/**
 * Checks if a date range contains dates that match the given modifiers.
 *
 * @since 9.2.2
 * @param range - The date range to check.
 * @param modifiers - The modifiers to match against.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the range contains matching dates, otherwise `false`.
 * @group Utilities
 */function d(e,t,r=n/* .defaultDateLib */.VA){const c=Array.isArray(t)?t:[t];// Defer function matchers evaluation as they are the least performant.
const u=c.filter(e=>typeof e!=="function");const p=u.some(t=>{if(typeof t==="boolean")return t;if(r.isDate(t)){return(0,i/* .rangeIncludesDate */.R)(e,t,false,r)}if((0,s/* .isDatesArray */.Hg)(t,r)){return t.some(t=>(0,i/* .rangeIncludesDate */.R)(e,t,false,r))}if((0,s/* .isDateRange */.oM)(t)){if(t.from&&t.to){return(0,l/* .rangeOverlaps */.G)(e,{from:t.from,to:t.to},r)}return false}if((0,s/* .isDayOfWeekType */.OE)(t)){return(0,o/* .rangeContainsDayOfWeek */.g)(e,t.dayOfWeek,r)}if((0,s/* .isDateInterval */.m4)(t)){const n=r.isAfter(t.before,t.after);if(n){return(0,l/* .rangeOverlaps */.G)(e,{from:r.addDays(t.after,1),to:r.addDays(t.before,-1)},r)}return(0,a/* .dateMatchModifiers */.k)(e.from,t,r)||(0,a/* .dateMatchModifiers */.k)(e.to,t,r)}if((0,s/* .isDateAfterType */.RE)(t)||(0,s/* .isDateBeforeType */.Ue)(t)){return(0,a/* .dateMatchModifiers */.k)(e.from,t,r)||(0,a/* .dateMatchModifiers */.k)(e.to,t,r)}return false});if(p){return true}const f=c.filter(e=>typeof e==="function");if(f.length){let t=e.from;const n=r.differenceInCalendarDays(e.to,e.from);for(let e=0;e<=n;e++){if(f.some(e=>e(t))){return true}t=r.addDays(t,1)}}return false}r.d(t,{},{P:d})},61046(e,t,r){/* import */var n=r(67052);/**
 * Checks if a given date is within a specified date range.
 *
 * @since 9.0.0
 * @param range - The date range to check against.
 * @param date - The date to check.
 * @param excludeEnds - If `true`, the range's start and end dates are excluded.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the date is within the range, otherwise `false`.
 * @group Utilities
 */function a(e,t,r=false,o=n/* .defaultDateLib */.VA){let{from:i,to:l}=e;const{differenceInCalendarDays:s,isSameDay:d}=o;if(i&&l){const e=s(l,i)<0;if(e){[i,l]=[l,i]}const n=s(t,i)>=(r?1:0)&&s(l,t)>=(r?1:0);return n}if(!r&&l){return d(l,t)}if(!r&&i){return d(i,t)}return false}/**
 * @private
 * @deprecated Use {@link rangeIncludesDate} instead.
 */const o=(e,t)=>a(e,t,false,defaultDateLib);r.d(t,{},{R:a})},24955(e,t,r){/* import */var n=r(67052);/* import */var a=r(61046);/**
 * Determines if two date ranges overlap.
 *
 * @since 9.2.2
 * @param rangeLeft - The first date range.
 * @param rangeRight - The second date range.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the ranges overlap, otherwise `false`.
 * @group Utilities
 */function o(e,t,r=n/* .defaultDateLib */.VA){return(0,a/* .rangeIncludesDate */.R)(e,t.from,false,r)||(0,a/* .rangeIncludesDate */.R)(e,t.to,false,r)||(0,a/* .rangeIncludesDate */.R)(t,e.from,false,r)||(0,a/* .rangeIncludesDate */.R)(t,e.to,false,r)}r.d(t,{},{G:o})},27298(e,t,r){/* import */var n=r(60692);/**
 * Convert a {@link Date} or {@link TZDate} instance to the given time zone.
 * Reuses the same instance when it is already a {@link TZDate} using the target
 * time zone to avoid extra allocations.
 */function a(e,t){if(e instanceof n/* .TZDate */.BB&&e.timeZone===t){return e}return new n/* .TZDate */.BB(e,t)}r.d(t,{},{v:a})},47686(e,t,r){/**
 * Checks if the given value is of type {@link DateInterval}.
 *
 * @param matcher - The value to check.
 * @returns `true` if the value is a {@link DateInterval}, otherwise `false`.
 * @group Utilities
 */function n(e){return Boolean(e&&typeof e==="object"&&"before"in e&&"after"in e)}/**
 * Checks if the given value is of type {@link DateRange}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateRange}, otherwise `false`.
 * @group Utilities
 */function a(e){return Boolean(e&&typeof e==="object"&&"from"in e)}/**
 * Checks if the given value is of type {@link DateAfter}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateAfter}, otherwise `false`.
 * @group Utilities
 */function o(e){return Boolean(e&&typeof e==="object"&&"after"in e)}/**
 * Checks if the given value is of type {@link DateBefore}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateBefore}, otherwise `false`.
 * @group Utilities
 */function i(e){return Boolean(e&&typeof e==="object"&&"before"in e)}/**
 * Checks if the given value is of type {@link DayOfWeek}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DayOfWeek}, otherwise `false`.
 * @group Utilities
 */function l(e){return Boolean(e&&typeof e==="object"&&"dayOfWeek"in e)}/**
 * Checks if the given value is an array of valid dates.
 *
 * @private
 * @param value - The value to check.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the value is an array of valid dates, otherwise `false`.
 */function s(e,t){return Array.isArray(e)&&e.every(t.isDate)}r.d(t,{},{Hg:s,OE:l,RE:o,Ue:i,m4:n,oM:a})}}]);